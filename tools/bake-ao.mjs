/* يحسب الظلال الناعمة (ambient occlusion) بتتبع الأشعة ويكتبها في jaw3d-ao.js
   التشغيل: node tools/bake-ao.mjs [عدد الأشعة] */
import { writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { Worker, isMainThread, workerData, parentPort } from "node:worker_threads";
import { buildModel, meshList, toothMat } from "../jaw3d.js";

const RAYS = +(process.argv[2] || 160), REACH = 26;
if (isMainThread) {
  const t0 = Date.now(), M = buildModel(), K = Math.min(6, Math.max(1, availableParallelism() - 2));
  const parts = await Promise.all([...Array(K)].map((_, k) => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: { k, K, RAYS } }).on("message", ok).on("error", no))));
  // كل عامل حسب نقطة من كل K نقاط، بالترتيب
  const need = meshList(M).reduce((s, m) => s + m.pos.length / 3, 0), all = Buffer.alloc(need);
  parts.forEach((p, k) => p.forEach((v, i) => { all[k + i * K] = v; }));
  writeFileSync(new URL("../jaw3d-ao.js", import.meta.url), `/* ملف مولّد من tools/bake-ao.mjs، لا يُعدّل باليد */\nexport default "${all.toString("base64")}";\n`);
  console.log("verts", need, "sec", (Date.now() - t0) / 1000);
} else {
  const T0 = Date.now(), MM = buildModel(), out = []; let count = 0;
  for (const jaw of ["up", "low"]) {
  const M = MM[jaw], T = [];
  const xf = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
  const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const add = (g, m) => { for (let i = 0; i < g.idx.length; i += 3) T.push([0, 1, 2].map(k => { const v = g.idx[i + k] * 3; return xf(m, [g.pos[v], g.pos[v + 1], g.pos[v + 2]]); })); };
  M.teeth.forEach((g, i) => { add(g, toothMat(M.arch.teeth[i], 1)); add(g, toothMat(M.arch.teeth[i], -1)); });
  add(M.gum, I); if (M.palate) add(M.palate, I);
  // BVH
  const n = T.length, V = new Float64Array(n * 9), cen = new Float64Array(n * 3), ord = new Uint32Array(n).map((_, i) => i);
  T.forEach((t, i) => t.forEach((p, k) => p.forEach((x, a) => { V[i * 9 + k * 3 + a] = x; cen[i * 3 + a] += x / 3; })));
  const nodes = [];
  const build = (s, e) => {
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], cl = [1e9, 1e9, 1e9], ch = [-1e9, -1e9, -1e9];
    for (let i = s; i < e; i++) for (let a = 0; a < 3; a++) { const o = ord[i]; for (let k = 0; k < 3; k++) { const x = V[o * 9 + k * 3 + a]; if (x < lo[a]) lo[a] = x; if (x > hi[a]) hi[a] = x; } const c = cen[o * 3 + a]; if (c < cl[a]) cl[a] = c; if (c > ch[a]) ch[a] = c; }
    const id = nodes.push({ lo, hi, s, e, l: -1, r: -1 }) - 1;
    if (e - s > 4) {
      let a = 0; for (let k = 1; k < 3; k++) if (ch[k] - cl[k] > ch[a] - cl[a]) a = k;
      // تقسيم من منتصف المسافة، وأسرع بكثير من الترتيب
      const mid = (cl[a] + ch[a]) / 2; let m = s;
      for (let i = s; i < e; i++) if (cen[ord[i] * 3 + a] < mid) { const o = ord[i]; ord[i] = ord[m]; ord[m++] = o; }
      if (m === s || m === e) m = (s + e) >> 1;
      const L = build(s, m), R = build(m, e); nodes[id].l = L; nodes[id].r = R;
    }
    return id;
  };
  build(0, n);
  const B = new Float32Array(nodes.length * 6), Q = new Int32Array(nodes.length * 4);
  nodes.forEach((N, i) => { B.set([...N.lo.map(x => x - 1e-3), ...N.hi.map(x => x + 1e-3)], i * 6); Q.set([N.s, N.e, N.l, N.r], i * 4); });
  const st = new Int32Array(128);
  const hit = (ox, oy, oz, dx, dy, dz) => {
    let best = REACH, sp = 0; st[sp++] = 0; const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz;
    while (sp) {
      const w = st[--sp], b6 = w * 6, q4 = w * 4;
      let a = (B[b6] - ox) * ix, b = (B[b6 + 3] - ox) * ix, t0 = a < b ? a : b, t1 = a < b ? b : a;
      a = (B[b6 + 1] - oy) * iy; b = (B[b6 + 4] - oy) * iy; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b;
      a = (B[b6 + 2] - oz) * iz; b = (B[b6 + 5] - oz) * iz; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b;
      if (t1 < 0 || t1 < t0 || t0 > best) continue;
      if (Q[q4 + 2] >= 0) { // الأقرب أولًا
        const l = Q[q4 + 2], r = Q[q4 + 3], dl = (B[l * 6] + B[l * 6 + 3]) * dx + (B[l * 6 + 1] + B[l * 6 + 4]) * dy + (B[l * 6 + 2] + B[l * 6 + 5]) * dz, dr = (B[r * 6] + B[r * 6 + 3]) * dx + (B[r * 6 + 1] + B[r * 6 + 4]) * dy + (B[r * 6 + 2] + B[r * 6 + 5]) * dz;
        if (dl < dr) { st[sp++] = r; st[sp++] = l; } else { st[sp++] = l; st[sp++] = r; } continue;
      }
      for (let i = Q[q4]; i < Q[q4 + 1]; i++) {
        const o = ord[i] * 9, ax = V[o], ay = V[o + 1], az = V[o + 2], e1x = V[o + 3] - ax, e1y = V[o + 4] - ay, e1z = V[o + 5] - az, e2x = V[o + 6] - ax, e2y = V[o + 7] - ay, e2z = V[o + 8] - az;
        const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz;
        if (Math.abs(det) < 1e-12) continue; const f = 1 / det, tx = ox - ax, ty = oy - ay, tz = oz - az, u = (tx * px + ty * py + tz * pz) * f; if (u < 0 || u > 1) continue;
        const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (dx * qx + dy * qy + dz * qz) * f; if (v < 0 || u + v > 1) continue;
        const t = (e2x * qx + e2y * qy + e2z * qz) * f; if (t > .02 && t < best) best = t;
      }
    }
    return best;
  };
  if (process.env.T) console.log(jaw, 'bvh ready', Date.now() - T0);
  const dirs = [...Array(workerData.RAYS)].map((_, i, A) => { const r = Math.sqrt((i + .5) / A.length), p = i * 2.399963; return [r * Math.cos(p), r * Math.sin(p), Math.sqrt(1 - r * r)]; });
  const bake = (g, m) => {
    for (let i = 0; i < g.pos.length / 3; i++) {
      if (count++ % workerData.K !== workerData.k) continue;
      const p = xf(m, g.pos.subarray(i * 3, i * 3 + 3)), q = g.nor.subarray(i * 3, i * 3 + 3);
      const N = [m[0] * q[0] + m[4] * q[1] + m[8] * q[2], m[1] * q[0] + m[5] * q[1] + m[9] * q[2], m[2] * q[0] + m[6] * q[1] + m[10] * q[2]];
      const s = N[2] < 0 ? -1 : 1, a = -1 / (s + N[2]), b = N[0] * N[1] * a, X = [1 + s * N[0] * N[0] * a, s * b, -s * N[0]], Y = [b, s + N[1] * N[1] * a, -N[1]];
      const o = p.map((x, k) => x + N[k] * .06); let sum = 0;
      for (const d of dirs) { const t = hit(o[0], o[1], o[2], X[0] * d[0] + Y[0] * d[1] + N[0] * d[2], X[1] * d[0] + Y[1] * d[1] + N[1] * d[2], X[2] * d[0] + Y[2] * d[1] + N[2] * d[2]); sum += Math.pow(t / REACH, .55); }
      out.push(Math.round(255 * sum / dirs.length));
    }
  };
  M.teeth.forEach((g, i) => bake(g, toothMat(M.arch.teeth[i], 1))); bake(M.gum, I); if (M.palate) bake(M.palate, I);
  }
  parentPort.postMessage(out);
}
