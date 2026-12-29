/* الفك ثلاثي الأبعاد: WebGL2 مباشرة، من غير مكتبات. المقاسات بالمليمتر.
   الأسنان واللثة محسوبة بمعادلات هنا، والظلال الناعمة محسوبة مسبقًا في jaw3d-ao.js
   (ملف js وليس bin: برامج التحميل مثل IDM تخطف ملفات bin فلا يظهر الفك).
   أي تعديل في الشكل (buildModel) لازم بعده: node tools/bake-ao.mjs */

/* ---------- الشكل ---------- */
const { sin, cos, abs, min, max, pow, exp, hypot, sign, PI, sqrt, atan2 } = Math;
const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const spow = (x, p) => sign(x) * pow(abs(x), p);

// w عرض، d عمق، h ارتفاع التاج، tilt ميل للخارج، cusps: [u, v, ارتفاع]
const UP = [
  { k: "inc", w: 8.6, d: 7.0, h: 10.8, tilt: .17 },
  { k: "inc", w: 6.7, d: 6.2, h: 9.5, tilt: .16, soft: 1 },
  { k: "can", w: 7.7, d: 8.0, h: 10.6, tilt: .08 },
  { k: "pre", w: 7.1, d: 9.1, h: 8.6, tilt: .03, cusps: [[.02, .5, 1.25], [.1, -.5, .75]] },
  { k: "pre", w: 6.9, d: 9.0, h: 8.0, tilt: .02, cusps: [[0, .5, 1.0], [.08, -.5, .85]] },
  { k: "mol", w: 10.4, d: 11.2, h: 7.6, tilt: .02, cusps: [[.46, .52, 1.05], [-.42, .5, .95], [.34, -.48, 1.15], [-.56, -.5, .5]] },
  { k: "mol", w: 9.8, d: 11.0, h: 7.2, tilt: .04, cusps: [[.46, .52, 1.0], [-.42, .5, .8], [.3, -.48, 1.0], [-.56, -.46, .3]] },
  { k: "mol", w: 8.6, d: 10.0, h: 6.6, tilt: .06, cusps: [[.44, .48, .8], [-.4, .46, .6], [0, -.48, .75]] }
];
const LOW = [
  { k: "inc", w: 5.4, d: 6.0, h: 9.3, tilt: .15 },
  { k: "inc", w: 6.0, d: 6.3, h: 9.5, tilt: .13 },
  { k: "can", w: 6.9, d: 7.6, h: 10.9, tilt: .05 },
  { k: "pre", w: 7.0, d: 7.7, h: 8.8, tilt: -.05, cusps: [[0, .32, 1.35], [.05, -.5, .2]] },
  { k: "pre", w: 7.2, d: 8.3, h: 8.2, tilt: -.08, cusps: [[0, .44, 1.0], [.32, -.52, .5], [-.36, -.52, .35]] },
  { k: "mol", w: 11.2, d: 10.5, h: 7.6, tilt: -.1, cusps: [[.52, .5, .95], [-.06, .54, .9], [-.62, .34, .5], [.42, -.52, 1.05], [-.4, -.52, 1.0]] },
  { k: "mol", w: 10.5, d: 10.1, h: 7.2, tilt: -.12, cusps: [[.46, .5, .9], [-.44, .5, .85], [.44, -.5, .95], [-.44, -.5, .9]] },
  { k: "mol", w: 9.6, d: 9.4, h: 6.6, tilt: -.14, cusps: [[.44, .46, .7], [-.42, .46, .6], [.42, -.48, .75], [-.4, -.46, .55]] }
];
export const OCC = 10.6; // مستوى الإطباق في إحداثيات كل فك (الأسنان لأعلى)

// الشبكة: مصفوفة حلقات × زوايا، والـ normals من الشبكة نفسها
function gridMesh(rows, cols, fn, { wrapU = false, extra } = {}) {
  const n = rows * cols, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), aux = new Float32Array(n * 2);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const o = r * cols + c, p = fn(r, c);
    pos.set(p.slice(0, 3), o * 3); aux[o * 2] = p[3] ?? 0; aux[o * 2 + 1] = p[4] ?? 0;
  }
  const idx = [];
  const C = wrapU ? cols : cols - 1;
  for (let r = 0; r < rows - 1; r++) for (let c = 0; c < C; c++) {
    const a = r * cols + c, b = r * cols + (c + 1) % cols, d = a + cols, e = b + cols;
    idx.push(a, d, b, b, d, e);
  }
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3];
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (const q of [a, b, c]) { nor[q] += nx; nor[q + 1] += ny; nor[q + 2] += nz; }
  }
  for (let i = 0; i < nor.length; i += 3) { const l = hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; nor[i] /= l; nor[i + 1] /= l; nor[i + 2] /= l; }
  if (extra) extra(pos, nor, aux);
  return { pos, nor, aux, idx: new Uint32Array(idx), ao: new Uint8Array(n).fill(255) };
}

function toothMesh(s) {
  const back = s.k === "pre" || s.k === "mol", COLS = back ? 60 : 52, { w, d, h } = s;
  const hb = back ? h * .42 : h * .3, m = back ? 3.3 : s.k === "can" ? 3.7 : s.soft ? 3.6 : 5.2;
  const k = pow(2, -1 / m), prof = [];
  for (const y of [-6, -4, -2.4, -1.2, -.4, .3, 1, 1.8]) if (y < hb - .5) prof.push([y, null]);
  for (let i = 0; i <= 13; i++) { const yn = k * i / 13; prof.push([hb + (h - hb) * yn, pow(1 - pow(yn, m), 1 / m)]); }
  const CAP = back ? 24 : 13;
  for (let i = 1; i <= CAP; i++) { const r = k * (1 - i / CAP); prof.push([hb + (h - hb) * pow(1 - pow(r, m), 1 / m), max(r, 1e-3)]); }

  const surf = (r, c) => {
    let [y, rho] = prof[r]; const a = c / COLS * 2 * PI, yn = clamp(y / h);
    if (rho === null) rho = y >= 0 ? 1 - .085 * pow(1 - y / hb, 2) : .915 + y * .045;
    const n = s.k === "inc" ? 2.8 : s.k === "can" ? 2.25 : s.k === "pre" ? 2.35 : 2.85;
    let u = spow(cos(a), 2 / n) * rho, v = spow(sin(a), 2 / n) * rho, x, z, fis = 0;
    if (!back) {
      const inc = s.k === "inc", t = clamp(y / h, -.6, 1);
      const fx = inc ? .83 + .17 * ss(-.05, .72, t) : .84 + .16 * ss(-.05, .55, t);
      // الوجه الأمامي شبه مستوٍ، والخلفي مقعّر حتى الحافة
      const zl = d / 2 * (.8 + .2 * ss(-.1, .32, t)) - (inc ? 1.0 : 1.5) * t * abs(t);
      const thick = d * (inc ? .27 + .73 * pow(1 - max(t, 0), 1.3) : .42 + .58 * pow(1 - max(t, 0), 1.35)) * (t < 0 ? 1 + t * .25 : 1);
      x = u * w / 2 * fx * (inc ? 1.1 : 1.07); z = zl - thick / 2 + v * thick / 2;
      const front = ss(-.1, .5, v), mid = ss(.18, .45, t) * (1 - ss(.86, 1, t));
      if (inc) z -= front * mid * .24 * (exp(-pow((u - .3) / .13, 2)) + exp(-pow((u + .3) / .13, 2)));
      else { z += front * mid * .4 * (exp(-pow(u / .34, 2)) - .3); y -= 2.15 * pow(abs(u), 1.35) * ss(.45, 1, t) * (u > 0 ? 1.12 : .95); }
      if (inc) y -= ss(.8, 1, t) * (.5 * pow(max(0, u), 2.2) + .18 * pow(max(0, -u), 3)); // الركن البعيد أكثر استدارة
      if (s.soft) y -= ss(.7, 1, t) * .55 * pow(abs(u), 2);
    } else {
      const fz = 1 - .13 * yn * yn;
      // أخدود رأسي على وجهي الضرس
      if (s.k === "mol") v *= 1 - .055 * exp(-pow((u + .02) / .12, 2)) * ss(.35, .85, yn) * ss(.5, 1, rho);
      x = u * w / 2 * (.97 - .02 * yn); z = v * d / 2 * fz;
      const wt = ss(0, .3, 1 - rho) * ss(.55, .9, yn), rim = ss(.0, .14, 1 - rho) * ss(.5, .85, yn);
      // كل حدبة مخروط ناعم، والتقاء المخاريط هو الشقوق الطبيعية
      let acc = 0, h1 = -9, h2 = -9; const K = 13;
      s.cusps.forEach(([cu, cv, ch], i) => {
        const du = -u - cu, dv = v - cv, q = hypot(du, dv * .95), th = atan2(dv, du);
        const slope = (s.k === "pre" ? 2.15 : 2.5) * (1 + .13 * cos(3 * th + i * 1.7) + .06 * cos(5 * th + i));
        const H = ch - slope * (sqrt(q * q + .02) - .14);
        acc += exp(K * H); if (H > h1) { h2 = h1; h1 = H; } else if (H > h2) h2 = H;
      });
      const C = Math.log(acc) / K;
      fis = exp(-(h1 - h2) / .2) * wt * ss(.75, -.2, h1); // خط الشق نفسه
      y += mix(0, clamp(C, -2.1, 1.4), wt * .55 + rim * .45) - fis * .3;
    }
    // ميل السن حول خط اللثة
    const ct = cos(s.tilt), st = sin(s.tilt);
    return [x, y * ct - z * st * .6, z * ct + y * st, clamp(y / h, -.6, 1.2), fis];
  };
  return gridMesh(prof.length, COLS, surf, { wrapU: true });
}

function arch(a, b, specs) {
  const at = t => t <= PI / 2 ? [a * sin(t), b * cos(t) - b, cos(t) / a, sin(t) / b] : [a, -b - (t - PI / 2) * b, 0, 1];
  const N = 2400, T = PI / 2 + .45, tab = [[0, 0]]; let L = 0, [px, pz] = at(0);
  for (let i = 1; i <= N; i++) { const t = T * i / N, [x, z] = at(t); L += hypot(x - px, z - pz); tab.push([L, t]); px = x; pz = z; }
  const point = S => { // نقطة واتجاه للخارج عند مسافة S (سالب = الجهة الأخرى)
    const q = abs(S); let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; tab[m][0] < q ? lo = m : hi = m; }
    const f = (q - tab[lo][0]) / (tab[hi][0] - tab[lo][0]), t = mix(tab[lo][1], tab[hi][1], f), sg = S < 0 ? -1 : 1;
    let x, z, nx, nz;
    if (t <= PI / 2) { x = a * sin(t); z = b * cos(t) - b; nx = b * sin(t); nz = a * cos(t); } else { x = a; z = -b - (t - PI / 2) * b; nx = 1; nz = 0; }
    const l = hypot(nx, nz); return { x: x * sg, z, nx: nx / l * sg, nz: nz / l };
  };
  let s = 0; const teeth = specs.map(sp => { const c = s + sp.w / 2; s += sp.w + .06; return { s: c, w: sp.w, d: sp.d, base: OCC - sp.h, ...point(c) }; });
  return { point, teeth, end: s };
}

function gumMesh(ar, up, pk = 1) { // pk: ارتفاع اللثة بين الأسنان
  const ROWS = 260, COLS = 44, E = ar.end + 3.4, T = ar.teeth;
  const info = S => { // أقرب سن، وموضعنا داخله، ومقاسات متدرجة بين الأسنان
    const q = abs(S); let i = 0; while (i < 7 && q > T[i].s + T[i].w / 2) i++;
    const p = clamp((q - T[i].s) / (T[i].w / 2), -1, 1), j = clamp(p > 0 ? i + 1 : i - 1, 0, 7), f = abs(p) / 2;
    const e = f * f * 4 * .5;
    return { p, i, d: mix(T[i].d, T[j].d, e), base: mix(T[i].base, T[j].base, e) };
  };
  return gridMesh(ROWS, COLS, (r, c) => {
    // صفوف أكثر عند الحدود بين الأسنان
    const S = -E + 2 * E * r / (ROWS - 1), { p, i, d, base } = info(S), P = ar.point(S), a = c / COLS * 2 * PI;
    const last = i === 7 && p >= 1, e = clamp((abs(S) - (E - 6)) / 6), cap = sqrt(max(0, 1 - e * e));
    const pap = last ? 0 : pow(abs(p), 2.6) * (i < 2 ? 4.3 : i < 3 ? 3.9 : i < 5 ? 3.1 : 2.3) * pk * (i === 7 && p > 0 ? 0 : 1);
    const mid = i < 3 ? .35 : .15;
    const cs = cos(a), sn = sin(a), top = sn > 0, crest = base + .75 + pap * mix(.45, 1, ss(-.5, .4, cs)) - mid * pk * (1 - p * p), bottom = mix(up ? -9.2 : -10, up ? -6.2 : -7.4, ss(0, .8, abs(S) / E));
    const yc = base - 5.2, H = top ? crest - yc : yc - bottom;
    // بروز الجذور بين انخفاضات ناعمة، ثم استدارة للداخل عند القاعدة
    const root = (.5 + .5 * cos(p * PI)) * (last ? 0 : i === 2 ? 1.25 : i < 2 ? .85 : .7) * ss(.75, -.1, sn) * ss(-1, -.55, sn);
    const W = d / 2 + 1.05 + root * (cs > 0 ? 1 : .3) + (top ? 0 : .9 * sin(-sn * PI) * (cs > 0 ? 1 : .5));
    const n = top ? 3.1 : 2.7, off = spow(cs, 2 / n) * W * mix(.55, 1, cap), y = yc + spow(sn, 2 / n) * H * (top ? mix(.55, 1, cap) : mix(.7, 1, cap));
    const roll = top ? .32 * exp(-pow((abs(cs) - .8) / .16, 2)) * (1 - .5 * abs(p)) : 0; // حافة اللثة الحرة
    return [P.x + P.nx * off, y + roll, P.z + P.nz * off, clamp((y - bottom) / (OCC - bottom)), p];
  }, { wrapU: true });
}

function palateMesh(ar) {
  const R = 70, C = 60, E = ar.end + 1;
  return gridMesh(R, C, (r, c) => {
    const S = max(.02, E * pow(r / (R - 1), .8)), P = ar.point(S), lam = 1 - 2 * c / (C - 1), inset = 2.4;
    const xi = max(0, P.x - P.nx * inset), zi = P.z - P.nz * inset, f = r / (R - 1);
    const vault = 9.6 * ss(0, .62, f) * pow(1 - pow(abs(lam), 2.3), .75);
    // ثنيات سقف الحلق الأمامية والخط الأوسط
    const ru = .2 * sin(f * 62 + abs(lam) * 5) * ss(.12, .2, f) * (1 - ss(.36, .5, f)) * ss(.05, .16, abs(lam)) * (1 - ss(.6, .85, abs(lam)));
    const raphe = .35 * exp(-pow(lam * xi / 1.1, 2)) * ss(.08, .2, f);
    return [lam * xi, -1.2 - vault + ru + raphe, zi - (1 - lam * lam) * 1.2 * (1 - f), .3, 0];
  });
}

function implantMesh() { // زرعة: برغي مسنن ثم دعامة
  const pr = [[-10.5, .05], [-10.4, 1.0], [-10, 1.35]];
  for (let y = -9.6; y < -.9; y += .16) { const f = (y / .95) % 1, q = abs(f + .5) * 2; pr.push([y, 1.5 + .035 * (y + 10) + .42 * pow(1 - q, .7)]); }
  pr.push([-.9, 2.15], [-.2, 2.15], [0, 2.1], [.05, 1.75], [.5, 1.7], [.9, 2.3], [1.3, 2.45], [4.6, 1.75], [4.9, 1.6], [5, 1.2], [5, .55], [4.3, .5], [4.3, .02]);
  return gridMesh(pr.length, 40, (r, c) => { const a = c / 40 * 2 * PI; return [cos(a) * pr[r][1], pr[r][0], sin(a) * pr[r][1], pr[r][0] / 5, 0]; }, { wrapU: true });
}

export function buildModel() {
  const mk = (specs, a, b, up) => {
    const ar = arch(a, b, specs);
    return { arch: ar, teeth: specs.map(toothMesh), gum: gumMesh(ar, up), palate: up ? palateMesh(ar) : null };
  };
  return { up: mk(UP, 31.5, 49, true), low: mk(LOW, 29.6, 47.5, false), implant: implantMesh() };
}
// السن في إحداثيات الفك: عمود لكل محور (side = 1 يمين المرآة، -1 يسارها)
export function toothMat(t, side) {
  return [t.nz * side, 0, -t.nx, 0, 0, 1, 0, 0, t.nx * side, 0, t.nz, 0, t.x * side, t.base, t.z, 1];
}
export const meshList = M => [...M.up.teeth, M.up.gum, M.up.palate, ...M.low.teeth, M.low.gum];

/* ---------- مصفوفات ---------- */
const I4 = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[r + 4] * b[c * 4 + 1] + a[r + 8] * b[c * 4 + 2] + a[r + 12] * b[c * 4 + 3]; return o; };
const mt = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const rx = a => [1, 0, 0, 0, 0, cos(a), sin(a), 0, 0, -sin(a), cos(a), 0, 0, 0, 0, 1];
const ry = a => [cos(a), 0, -sin(a), 0, 0, 1, 0, 0, sin(a), 0, cos(a), 0, 0, 0, 0, 1];
const ms = (x, y, z) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
const mp = (m, p) => [0, 1, 2].map(i => m[i] * p[0] + m[i + 4] * p[1] + m[i + 8] * p[2] + m[i + 12]);
const norm = v => { const l = hypot(...v); return v.map(x => x / l); };

/* ---------- الخامات ---------- */
// تأثيرات مشاهد العلاج (jaw3d-care.js). تُضاف فقط لفك قسم العلاجات، فلا تُبطئ فك لوحة التحكم. uT موضع أو تقدم من 0 إلى 1
const CARE_TOOTH = `
  if(uFx==10){float w=smoothstep(-1.4,1.4,vW.x-uT);alb=mix(mix(alb,vec3(.95,.94,.915),.75*uK),alb*vec3(.93,.70,.36)*mix(1.,.86+.2*ns(vO*.8+7.),.8),w*uK);em+=vec3(.40,.66,1.)*uK*exp(-sq((vW.x-uT)/1.7))*.55;}
  if(uFx==11){float w=smoothstep(-1.2,1.2,vW.x-uT),b=ns(vO*vec3(1.,1.3,1.)+3.)*.65+ns(vO*2.7)*.35;float c=smoothstep(.44,.20,h-.42*(b-.42))*w*uK;alb=mix(alb,alb*vec3(.97,.84,.58),.6*w*uK);alb=mix(alb,mix(vec3(.68,.52,.24),vec3(.36,.23,.09),smoothstep(.45,.75,b)),c*.94);n=normalize(n+c*.5*(vec3(ns(vO*3.1),ns(vO*3.1+7.),ns(vO*3.1+17.))-.5));gl*=1.-c*.8;em+=vec3(.55,.75,1.)*uK*exp(-sq((vW.x-uT)/1.3))*.35;}
  if(uFx==12){float d=length((vO-uFp)*vec3(1.,.8,1.))/uSz.z+.32*(ns(vO*1.6)-.5),c=smoothstep(1.,.88,d),cl=smoothstep(.22,.48,uT),f=smoothstep(.55,.88,uT),fi=smoothstep(.0,.10,d-(1.12-1.3*f));
   vec3 ho=mix(mix(vec3(.045,.022,.013),vec3(.34,.19,.085),smoothstep(.4,.95,d)),mix(vec3(.50,.31,.14),vec3(.84,.66,.42),smoothstep(.1,.95,d)),cl);
   alb=mix(alb,mix(ho,alb*1.04,fi),c);ao*=1.-.5*c*(1.-fi)*smoothstep(1.,.3,d);gl*=1.-c*(1.-fi)*.9;alb*=1.-.25*(1.-cl)*smoothstep(1.35,1.,d)*(1.-c);em+=vec3(.16,.42,1.)*c*exp(-sq((uT-.92)/.035))*.9;}
  if(uFx==13){float y=vO.y,tp=uSz.y*.46,x=abs(vO.x+.25*sin(y*.35)),hw=y>0.?1.55*sqrt(max(0.,1.-y*y/(tp*tp))):mix(1.45,.34,pow(clamp(-y/8.6,0.,1.),.8));float m=smoothstep(.22,-.14,x-hw)*smoothstep(-.4,.4,vO.z)*smoothstep(-9.3,-8.5,y),rim=smoothstep(.75,.1,x-hw)*smoothstep(-.4,.4,vO.z)*smoothstep(tp+.6,tp-.4,y);
   float cl=smoothstep(-.4,.4,y-mix(tp+1.,-12.,smoothstep(.26,.56,uT))),fi=smoothstep(.4,-.4,y-mix(-12.,tp+1.,smoothstep(.62,.9,uT)));vec3 nv=vec3(.78,.05,.045),emp=vec3(.24,.13,.075),gp=vec3(.95,.50,.36);
   alb=mix(alb,vec3(.88,.80,.66),.45);alb=mix(alb,alb*.80,rim*(1.-m));alb=mix(alb,mix(mix(nv,emp,cl),gp,fi),m);gl*=1.-m*.7;em+=vec3(1.,.05,.03)*m*(1.-cl)*(1.-fi)*(.30+.14*sin(uT*75.));em+=vec3(1.,.10,.05)*(1.-m)*exp(-max(x-hw,0.)*1.1)*(1.-cl)*.16*smoothstep(-.4,.4,vO.z);}
  if(uFx==14){float lim=uFp.y+1.5*(ns(vO*.62+2.)-.5)+.8*(ns(vO*1.9)-.5)+.26*vO.x;if(vO.y>lim)discard;float e=smoothstep(1.3,.0,lim-vO.y);if(bk>.5){alb=vec3(.70,.50,.27);ao=.72;gl=.15;}else alb=mix(alb,vec3(.50,.33,.16),e*.55);}
  if(uFx==15){alb=mix(vec3(.90,.74,.50),vec3(.80,.60,.36),ns(vO*.9));gl*=.45;}
  if(uFx==16){if(vO.z<uFp.z||vO.y<uFp.y)discard;alb=mix(alb,vec3(.945,.93,.895),.8);if(bk>.5)alb=vec3(.86,.85,.82);}
  if(uFx==17){float a=1.-smoothstep(.40,.56,uT),w=exp(-sq((fract(uT*4.6)*1.9-.45-h)*4.));alb=mix(alb,vec3(.58,.82,1.),a*.75);em+=vec3(.16,.58,1.)*a*(w*1.15+.12);float y=mix(-.2,1.3,smoothstep(.44,.84,uT)),g=exp(-sq((y-h)*6.))*step(.44,uT)*step(uT,.86),q=smoothstep(.04,-.04,h-y)*step(.44,uT);alb=mix(alb,vec3(.93,.91,.87),q*.45);em+=vec3(1.,.93,.75)*g*.5;gl*=1.+q*.35;}
  if(uFx==18){if(vO.y<uFp.y)discard;alb=mix(alb,vec3(.945,.94,.915),.72);}
  if(uFx==19){if(vO.y<uFp.y)discard;if(bk>.5){alb=vec3(.80,.76,.70);gl=.2;}}
  if(uFx==20){float y=vO.y,x=vO.x,ax=abs(x),f=clamp((1.-y)/10.,0.,1.),fr=smoothstep(-.3,.6,vO.z);if(y<max(uFp.y+.9*(ns(vO*.8)-.5),uFp.x>1.5?mix(-.1,-2.9,smoothstep(.5,3.2,ax)):-99.))discard;
   float ca=y<1.?abs(ax-2.6-2.2*sin(2.356*pow(f,.9)))-mix(.66,.24,f):9.;vec2 q=abs(vec2(x,y-1.5-.09*x*x))-vec2(2.5,.55);float pu=smoothstep(.24,-.2,min(ca,length(max(q,0.))+min(max(q.x,q.y),0.)-.75))*fr*smoothstep(-8.7,-7.6,y);
   alb=mix(mix(alb,vec3(.86,.74,.57),.7),mix(alb,vec3(.945,.935,.905),.78),smoothstep(-.6,1.,y));alb=mix(alb,vec3(.80,.27,.24),pu*mix(.55,.20+.5*uT,smoothstep(-1.,.5,y)));
   float lo=mix(6.3,4.5,uAx.x),r=mix(1.5,2.6,uAx.x)*mix(1.,.66,smoothstep(lo,8.2,y)),d=length(vec2(x-.7,min(y-lo,0.)))/r+.62*(ns(vO*.95+3.)-.5)+.2*(ns(vO*2.6)-.5),c=smoothstep(1.,.86,d)*fr,fi=smoothstep(.35,-.35,y-mix(lo-r-.5,9.6,uAx.z));
   vec3 ho=mix(mix(vec3(.045,.022,.013),vec3(.34,.19,.085),smoothstep(.35,.95,d)),mix(vec3(.62,.42,.22),vec3(.88,.72,.50),smoothstep(.1,.95,d)),uAx.y);
   alb*=1.-.28*(1.-uAx.y)*smoothstep(1.4,1.,d)*(1.-c)*fr;alb=mix(alb,mix(ho,vec3(.95,.94,.915),fi*step(.001,uAx.z)),c);gl*=1.-c*(1.-fi)*.9;ao*=1.-.4*c*(1.-fi)*smoothstep(1.,.3,d);
   em+=vec3(1.,.05,.03)*uT*pu*(.55+.2*sin(uAx.x*40.));em+=vec3(1.,.09,.05)*uT*fr*.26*smoothstep(4.,-5.,y);if(bk>.5){alb=vec3(.74,.46,.38);gl=.2;}}
  if(uFx==21){if(vO.y<uFp.y+.5*(ns(vO*.8)-.5))discard;alb=mix(alb,mix(vec3(.87,.75,.57),vec3(.93,.90,.84),smoothstep(-.4,1.2,vO.y)),.75*max(uK,smoothstep(.8,-.4,vO.y)));if(bk>.5){alb=vec3(.74,.42,.36);gl=.2;}em+=vec3(1.,.10,.06)*uT*(.07+.35*pow(1.-clamp(dot(n,v),0.,1.),2.));}`;
const CARE_GUM = `
  if(uFx==8){vec2 q=vO.xz-uFp.xz;float s=dot(q,vec2(uAx.z,-uAx.x)),t=dot(q,uAx.xz),e=length(vec2(s/uSz.x,(vO.y-uFp.y+uSz.z)/uSz.y));e=pow(pow(abs(s/uSz.x),3.)+pow(abs((vO.y-uFp.y+uSz.z)/uSz.y),3.),1./3.);if(t>-.2&&e<uK)discard;alb=mix(alb,alb*vec3(.80,.62,.62),smoothstep(uK+.09,uK,e)*step(-.2,t)*uK);}
  if(uFx==9){float w=smoothstep(-1.2,1.2,vW.x-uT);alb=mix(alb,vec3(.62,.05,.06),uK*w*smoothstep(.60,.92,h)*.75);gl*=1.+w*.5;}`;
const CARE_BONE = `
  float d=vX.x,a=ns(vO*1.55),b=ns(vO*3.4+5.),po=smoothstep(.50,.34,a*.6+b*.4);
  alb=mix(vec3(.93,.80,.60),vec3(.62,.40,.24),po*.85);alb=mix(vec3(.95,.87,.72),alb,smoothstep(3.1,4.2,d+.7*a));alb=mix(vec3(.80,.30,.28),alb,smoothstep(1.9,2.3,d+.35*b));
  wrap=vec3(.45,.35,.28);gl=.12;ao=mix(.92,.70,po);sh=1.;
  if(uFx==20){vec3 q=(vO-uFp)/uSz.xyx;float e=length(q)+.05*(a-.5);alb=mix(alb,vec3(.97,.90,.78),.75*uK*exp(-sq((e-1.09)/.07)));alb=mix(alb,vec3(.70,.33,.30)*(.8+.3*b),smoothstep(1.03,.93,e)*uK);em+=vec3(1.,.06,.03)*uT*.8*exp(-pow(max(e-.9,0.)/.45,2.));}`;
const CARE_GLASS = `
 {if(vO.y<.7)discard;if(dot(n,v)<0.)n=-n;float f=pow(1.-clamp(dot(n,v),0.,1.),2.);vec3 e=env(reflect(-v,n),.03);vec3 c=e*(.16+.6*f)+vec3(.55,.85,1.)*(.55+.6*f);float a=clamp(.13+.6*f+.10*dot(e,vec3(.33)),0.,.9)*uK;o=vec4(tone(c)*a,a);return;}`;
const VS = `#version 300 es
layout(location=0) in vec3 P;layout(location=1) in vec3 N;layout(location=2) in vec2 X;layout(location=3) in float A;
uniform mat4 uM,uV,uP,uL;out vec3 vP,vN,vO,vW;out vec2 vX;out float vA;out vec4 vL;
void main(){vec4 w=uM*vec4(P,1.);vec4 v=uV*w;vP=v.xyz;vW=w.xyz;vN=mat3(uV)*mat3(uM)*N;vO=P;vX=X;vA=A;vL=uL*vec4(w.xyz+normalize(mat3(uM)*N)*.35,1.);gl_Position=uP*v;}`;
const FS = (mat, care) => `#version 300 es
#define MAT ${mat}
#define CARE ${care ? 1 : 0}
precision highp float;precision highp sampler2DShadow;precision mediump sampler3D;
in vec3 vP,vN,vO,vW;in vec2 vX;in float vA;in vec4 vL;out vec4 o;
uniform sampler2DShadow uS;uniform sampler3D uN;uniform vec3 uKey,uAc,uFp,uAx;uniform vec4 uSz;uniform int uFx;uniform float uSel,uHov,uK,uT,uGl,uIn,uShOn;
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(uN,(i+f+.5)/32.).r;}
// pow(سالب، 2.) غير معرّف في GLSL ويظهر بقعًا سوداء على بعض الموبايلات: نستخدم sq، ونحصر 1.-dot بين 0 و1
float sq(float x){return x*x;}
// استوديو تصوير: سوفت بوكس علوي، وشريط ضوء جانبي، وإضاءة خلفية
float box(vec3 d,vec3 c,vec3 u,vec2 s,float r){float f=dot(d,c);if(f<=0.)return 0.;vec3 v=cross(c,u);vec2 q=abs(vec2(dot(d,u),dot(d,v))/f);vec2 e=smoothstep(s+r,s-r*.6,q);return e.x*e.y;}
vec3 env(vec3 d,float r){
 vec3 c=mix(vec3(.10,.095,.10),vec3(.42,.47,.53),smoothstep(-.7,.9,d.y));
 c+=vec3(1.,.97,.92)*4.6*box(d,normalize(vec3(-.42,.78,.5)),normalize(vec3(.88,.47,0.)),vec2(.42,.26),.10+r);
 c+=vec3(.86,.93,1.)*2.6*box(d,normalize(vec3(.9,.12,.42)),normalize(vec3(-.42,0.,.9)),vec2(.13,.75),.08+r);
 c+=vec3(.9,.95,1.)*.55*smoothstep(.15,.95,dot(d,normalize(vec3(.25,.5,-.85))));return c;}
float shade(){if(uShOn<.5)return 1.;vec3 p=vL.xyz/vL.w*.5+.5;if(any(lessThan(p.xy,vec2(0)))||any(greaterThan(p.xy,vec2(1))))return 1.;float s=0.;
 float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.28;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
 for(int i=0;i<9;i++){float f=(float(i)+.5)/9.;float t=float(i)*2.4;s+=texture(uS,vec3(p.xy+R*vec2(cos(t),sin(t))*sqrt(f)*.0055,p.z-.0022));}return s/9.;}
vec3 tone(vec3 x){x*=uIn;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
void main(){
 vec3 n=normalize(vN),v=normalize(-vP);float bk=0.;
#if MAT==3
${CARE_GLASS}
#endif
#if MAT!=2
if(dot(n,v)<-.3){n=-n;bk=1.;}else if(dot(n,v)<0.)n=normalize(n-v*dot(n,v)*1.02);
#endif
 float ao=vA,sh=shade(),h=vX.x;vec3 alb,em=vec3(0);float f0=.06,rough=.03,gl=1.;vec3 wrap;
 
#if MAT==0
 // المينا
  float body=smoothstep(-.05,.42,h),edge=smoothstep(.62,1.04,h);
  alb=mix(vec3(.80,.66,.47),vec3(.905,.845,.745),body);alb=mix(alb,vec3(.86,.865,.85),edge*uSz.w);
  alb*=.975+.05*ns(vO*vec3(1.7,.35,1.7));
  float cav=smoothstep(.75,.25,ao);alb*=mix(vec3(1.),vec3(.93,.80,.62),cav*.55);float fi=smoothstep(.12,.95,vX.y);alb*=mix(vec3(1.),vec3(.62,.44,.28),fi*.8);gl*=1.-fi*.6;
  wrap=vec3(.42,.32,.24);sh=mix(.30,1.,sh);
  n=normalize(n+.018*(vec3(ns(vO*2.3),ns(vO*2.3+9.),ns(vO*2.3+19.))-.5));
  float k=uK;
  if(uFx==1){float p=.62+.38*sin(uT*4.4);float r=exp(-max(h,0.)*1.7);alb=mix(alb,vec3(.74,.045,.03),k*(.70+.30*r)*(.74+.26*p));gl*=1.-.45*k;em+=vec3(1.,.03,.01)*k*p*(r*.30+.02);}
  if(uFx==2){float w=exp(-sq((fract(uT*.42)*1.9-.45-h)*4.2));alb=mix(alb,vec3(.70,.88,1.),k*.5);em+=vec3(.20,.62,1.)*k*(w*.8+.07);}
  if(uFx==3){float y=vO.y;float z=(abs(fract(y*.27+.1)-.5)*1.3-.33+1.1*(ns(vec3(y*.9,1.,3.))-.5)+.3*(ns(vec3(y*3.1,5.,3.))-.5))*uSz.x*.2+(uSz.y-y)*.10;float d=abs(vO.x-z),lim=uSz.y*(1.-.95*clamp(uT*1.1,0.,1.));float c=smoothstep(.17,.05,d)*smoothstep(lim-.4,lim+.4,y);alb=mix(alb,vec3(.10,.05,.03),c*k);ao*=1.-c*k*.6;gl*=1.-c*k;alb*=1.-k*.18*smoothstep(1.3,.1,d)*smoothstep(lim-.4,lim+.4,y);}
  if(uFx==4){float m=ns(vO*.55+4.)*.6+ns(vO*1.4)*.4;alb=mix(alb,mix(vec3(.72,.52,.24),vec3(.42,.26,.11),smoothstep(.45,.75,m)),k*(.72+.2*(1.-body)));}
  if(uFx==5){float d=length((vO-uFp)*vec3(1.,.8,1.))/uSz.z+.32*(ns(vO*1.6)-.5);float c=smoothstep(1.,.86,d);alb=mix(alb,mix(vec3(.05,.025,.015),vec3(.36,.20,.09),smoothstep(.45,.95,d)),c*k);gl*=1.-c*k*.9;ao*=1.-.4*c*k;alb*=1.-.25*k*smoothstep(1.35,1.,d)*(1.-c);}
#if CARE
${CARE_TOOTH}
#endif
  alb=mix(alb,alb*mix(vec3(1.),uAc*1.3+.3,.42),max(uSel*(uFx==0?1.:0.),uHov*.4));

#elif MAT==1
 // اللثة
  float m=ns(vW*.55),f=ns(vW*3.1);
  alb=mix(vec3(.62,.19,.185),vec3(.76,.315,.29),smoothstep(.35,.9,h));alb*=.96+.08*m;
  alb=mix(alb,vec3(.80,.40,.37),.25*f*smoothstep(.45,.8,h));wrap=vec3(.52,.20,.17);
  vec3 q=vW*1.9;float b=ns(q);n=normalize(n+.16*(vec3(ns(q+vec3(.35,0,0)),ns(q+vec3(0,.35,0)),ns(q+vec3(0,0,.35)))-b)*smoothstep(1.,.5,abs(vX.y)));
  rough=.12;f0=.036*(1.-bk);if(bk>0.){alb=vec3(.60,.22,.21);ao=.75;}float d=length(vW-uFp);
  if(uFx==1){float p=.62+.38*sin(uT*4.4);em+=vec3(.95,.05,.03)*uK*p*exp(-d*d/52.)*.8;}
  if(uFx==6){float g=exp(-d*d/46.);float t=smoothstep(.45,.70,ns(vW*1.1+vec3(0,uT*.12,0))+g*.35);alb=mix(alb,vec3(.42,.012,.018),uK*g*(.55+.45*t));gl+=uK*g*1.6;}
#if CARE
${CARE_GUM}
#endif

#elif MAT==4
${CARE_BONE}
#else
 alb=vec3(.60,.62,.66);wrap=vec3(0);rough=.12;
#endif

 float nl=dot(n,uKey);vec3 dif=clamp((nl+wrap)/(1.+wrap),0.,1.);
 vec3 shc=mix(pow(vec3(sh),1.-wrap*.9)*(1.)+wrap*.25*(1.-sh),vec3(1.),0.);
 vec3 aoc=ao/max(1.-alb*(1.-ao)*.75,.2);
 vec3 irr=vec3(1.,.965,.92)*2.05*dif*min(shc,1.);
 
#if MAT==1
 irr+=vec3(.62,.50,.46)*.42*(1.-.55*sh);
#endif
 irr+=vec3(.60,.585,.58)*(.66+.44*n.y)*aoc+vec3(.62,.70,.80)*.42*max(dot(n,normalize(vec3(.85,.1,.5))),0.)*aoc+vec3(.36,.35,.36)*max(n.z,0.)*aoc;
 irr*=mix(vec3(1.),aoc,.55);
 float nv=clamp(dot(n,v),0.,1.),fr=f0+(1.-f0)*pow(1.-nv,5.)*.42;vec3 r=reflect(-v,n);
 float so=clamp(pow(nv+ao,2.)-1.+ao,0.,1.);
 vec3 c;

#if MAT==2
 vec3 e=env(r,rough);c=vec3(.80,.83,.88)*e*.8*mix(.5,1.,sh)+vec3(.10,.11,.13);
#else
 c=alb*irr*.62;vec3 sp=env(r,rough)*fr*gl*so*mix(.45,1.,sh);
#if MAT==0
 sp+=env(r,.55)*f0*.35*ao;float rim=pow(1.-nv,2.6)*smoothstep(.35,1.,h);c+=vec3(.55,.68,.80)*rim*.14*ao;c+=uAc*uSel*(pow(1.-nv,1.7)*1.25+.05)*(uFx==0?1.:uFx==1?.0:.4);c+=uAc*uHov*pow(1.-nv,2.)*.5;c+=vec3(1.,.98,.94)*uGl*.35;
#endif
  c+=sp;
#endif

 o=vec4(tone(c+em*.75),1.);}`;
const DVS = `#version 300 es
layout(location=0) in vec3 P;uniform mat4 uM,uA;void main(){gl_Position=uA*uM*vec4(P,1.);}`;
const DFS = `#version 300 es
precision mediump float;uniform vec4 uC;out vec4 o;void main(){o=uC;}`;

/* ---------- العرض ---------- */
export const FX = { "ألم": 1, "ألم أثناء ظهوره": 1, "حساسية من الساخن والبارد": 2, "كسر": 3, "تغيّر في اللون": 4, "سقوط الحشو": 5, "نزيف من اللثة": 6, "سن مفقود": 7 };

let model; // الفك الثاني يستخدم نفس الشكل المحسوب
// لون العيادة (--blue) بقيم خطية، وأفتح درجة منه حتى يظهر على السن
export function accentOf(at) {
  const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }), i = document.createElement("i");
  i.style.color = "var(--blue)"; at.append(i); c.fillStyle = getComputedStyle(i).color; i.remove(); c.fillRect(0, 0, 1, 1);
  const v = [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).map(x => (x / 255) ** 2.2), m = Math.max(...v, .02), a = v.map(x => x / m);
  return a[0] === 1 && a[2] < .6 ? [.1, .8, .78] : a; // الذهبي والبني يجعلان السن يبدو مصفرًا
}

export async function mountJaw(canvas, { accent = [.14, .26, .79], onPick = () => {}, onHover = () => {}, onLost = () => {}, care = null, onProgress = () => {} } = {}) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!gl) throw Error("no webgl2");
  const T0 = performance.now(), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const aoData = import("./jaw3d-ao.js").then(m => Uint8Array.from(atob(m.default), c => c.charCodeAt(0))).catch(() => null);
  const prog = (v, f) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); }
    gl.linkProgram(p); return p;
  };
  const base = (care ? [0, 1, 2, 3, 4] : [0, 1, 2]).map(m => prog(VS, FS(m, care))), flat = prog(DVS, DFS);
  const par = gl.getExtension("KHR_parallel_shader_compile");
  const uni = p => {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p) + gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join("\n"));
    const o = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; o[n] = gl.getUniformLocation(p, n); } return o;
  };
  await new Promise(r => setTimeout(r)); // نسيب الصفحة تتنفس بين الخطوات الثقيلة
  const M = model ||= buildModel();
  await new Promise(r => setTimeout(r));
  const list = meshList(M), total = list.reduce((s, m) => s + m.pos.length / 3, 0); let ao = await aoData, off = 0;
  if (!ao || ao.length !== total) { console.warn("jaw3d: no baked shading"); ao = new Uint8Array(total).fill(215); } // يظهر الفك بدون الظلال الناعمة
  for (const m of list) { const n = m.pos.length / 3; m.ao = ao.subarray(off, off + n); off += n; }
  const gpu = m => {
    const va = gl.createVertexArray(), vb = [0, 1, 2, 3].map(() => gl.createBuffer()); gl.bindVertexArray(va);
    [[m.pos, 3, gl.FLOAT], [m.nor, 3, gl.FLOAT], [m.aux, 2, gl.FLOAT], [m.ao, 1, gl.UNSIGNED_BYTE]].forEach(([d, n, t], i) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, vb[i]); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, t !== gl.FLOAT, 0, 0);
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null); return { va, n: m.idx.length, update: (...d) => d.forEach((x, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, vb[i]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, x); }) };
  };
  // ننتظر تجهيز الإضاءة على كارت الشاشة من غير ما الصفحة تقف
  const linked = async ps => { if (par) for (const p of ps) while (!gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 30)); };
  await linked([...base, flat]);
  const F = uni(flat), plain = [base, base.map(uni)];
  let staged = care ? plain : null; // برامج مشاهد العلاج
  const nTex = gl.createTexture(), nd = new Uint8Array(32768); let sd = 7;
  for (let i = 0; i < nd.length; i++) { sd = (sd * 1103515245 + 12345) & 0x7fffffff; nd[i] = sd >> 16 & 255; }
  gl.bindTexture(gl.TEXTURE_3D, nTex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, 32, 32, 32, 0, gl.RED, gl.UNSIGNED_BYTE, nd);
  gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const teeth = [];
  for (const [jaw, specs] of [["up", UP], ["low", LOW]]) M[jaw].teeth.forEach((m, i) => {
    const g = gpu(m), s = specs[i], t = M[jaw].arch.teeth[i], back = i > 2;
    for (const side of [1, -1]) teeth.push({ g, s, i, jaw, side, back, num: (jaw === "up" ? (side > 0 ? 1 : 2) : (side > 0 ? 4 : 3)) * 10 + i + 1, mat: toothMat(t, side), ang: atan2(t.nx * side, t.nz), pos: [t.x * side, t.base + s.h * .6, t.z], hov: 0, sel: 0 });
  });
  const gums = { up: [gpu(M.up.gum), gpu(M.up.palate)], low: [gpu(M.low.gum)] }, screw = gpu(M.implant);

  // خريطة الظل
  const SH = 1024, sTex = gl.createTexture(), sFb = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, sTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SH, SH, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindFramebuffer(gl.FRAMEBUFFER, sFb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, sTex, 0); gl.drawBuffers([gl.NONE]);
  // إطار اختيار السن: كل سن بلون رقمه
  const PK = 256, pFb = gl.createFramebuffer(), pTex = gl.createTexture(), pD = gl.createRenderbuffer();
  gl.bindTexture(gl.TEXTURE_2D, pTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, PK, PK, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.bindRenderbuffer(gl.RENDERBUFFER, pD); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, PK, PK);
  gl.bindFramebuffer(gl.FRAMEBUFFER, pFb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, pTex, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, pD);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.enable(gl.DEPTH_TEST);

  /* ---- الحالة: cur يلحق tgt بنعومة ---- */
  const OPEN = .5, HOME = { yaw: -.34, pitch: .17, open: OPEN, zoom: 1, px: 0, py: 0, pz: 0, au: 0, al: 0, cx: 1 };
  const cur = { yaw: calm ? HOME.yaw : -1.15, pitch: calm ? HOME.pitch : .05, open: calm ? OPEN : 0, zoom: calm ? 1 : .86, px: 0, py: 0, pz: 0, au: 0, al: 0, cx: 1 }, tgt = { ...cur };
  let tx = null, tp = 0, play = false; // مشهد العلاج وتقدمه
  let sel = null, hov = null, fx = 0, fxT = 0, fxK = 0, busy = false, t0 = 0, last = 0, clock = 0, idle = !calm && !care, vyaw = 0, dirty = true, visible = true, raf = 0, dpr = min(devicePixelRatio || 1, 2), slow = 0, fast = 0, dead = false, W = 1, Hh = 1, tReady = 0, tFirst = 0;
  const KEY = norm([-.42, .78, .5]);
  const jawMat = (jaw, o, away = 0) => {
    const hinge = [0, 17, -64], a = jaw === "up" ? -o * .36 : o * .64;
    const base = jaw === "up" ? mul(mt(0, OCC + .2 - 1.1, 0), ms(1, -1, 1)) : mt(0, -OCC - .2 + .5, -2.6);
    return mul(mt(0, (jaw === "up" ? 70 : -70) * away, 0), mul(mt(...hinge), mul(rx(a), mul(mt(-hinge[0], -hinge[1], -hinge[2]), base))));
  };
  const build = c => c({ M, teeth, gpu, gridMesh, clamp, mix, ss, mul, mt, ms, rx, ry, mp, jawMat, gumMesh });
  let scenes = care ? build(care) : null;
  const lift = t => { // حركة السن المختار، ومراحل الزرعة
    let y = t.sel * (fx === 7 ? 0 : .9), s = 1;
    if (fx === 7 && t === sel) {
      const a = ss(0, .75, fxT), b = ss(2.35, 3.35, fxT);
      if (b > 0) { y = 17 * (1 - b); s = 1; } else { y = a * 17; s = 1 - ss(.45, .8, fxT); }
      if (fxT > .8 && fxT < 2.35) s = 0;
    }
    return { y, s };
  };
  const frame = () => {
    const J = { up: jawMat("up", cur.open, cur.au), low: jawMat("low", cur.open, cur.al) };
    const fov = .46, asp = W / Hh, th = Math.tan(fov / 2), dist = max(45.5 / (th * asp), 40.5 / th) / cur.zoom;
    const sway = idle ? sin(clock * .55) * .16 : 0;
    const rot = mul(rx(cur.pitch), mul(ry(cur.yaw + sway), mt(-cur.px, 4 * cur.open / OPEN - cur.py, 23 - cur.pz)));
    const sy = sin(cur.yaw + sway), V = mul(mt(cur.cx * 7.5 * sy / sqrt(sy * sy + .04), 0, -dist), rot), n = max(5, dist - 90), f = dist + 100;
    const P = [1 / (th * asp), 0, 0, 0, 0, 1 / th, 0, 0, 0, 0, (n + f) / (n - f), -1, 0, 0, 2 * n * f / (n - f), 0];
    // الضوء ثابت مع الكاميرا، فاللمعة تتحرك على الأسنان مع اللف
    const z = KEY, x = norm([z[2], 0, -z[0]]), y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], e = 1 / 58;
    const L = mul([x[0] * e, y[0] * e, -z[0] * e, 0, x[1] * e, y[1] * e, -z[1] * e, 0, x[2] * e, y[2] * e, -z[2] * e, 0, 0, 0, 0, 1], rot);
    return { J, V, P, L, VP: mul(P, V) };
  };
  const scene = J => { // مشهد علاج: السادس في كل عنصر هو قيم الخامة الخاصة به
    const out = [], fix = new Map(), gum = {};
    const o = { screw, tooth: (n, u) => fix.set(n, u), gum: (j, u) => { gum[j] = u; }, add: (g, j, m, mat, u) => { if (!u.hide) out.push([g, m ? mul(J[j], m) : J[j], mat, u.on || null, j, u]); } };
    tx.scene(tp, o);
    for (const j of ["up", "low"]) gums[j].forEach((g, i) => out.push([!i && gum[j]?.mesh || g, J[j], 1, null, j, gum[j]]));
    for (const t of teeth) { const u = fix.get(t.num); if (!u?.hide) out.push([t.g, mul(J[t.jaw], u?.m ? mul(t.mat, u.m) : t.mat), 0, t, t.jaw, u]); }
    return out;
  };
  const items = J => { // كل ما يُرسم: [شبكة، مصفوفة، خامة، سن]
    if (tx) return scene(J);
    const out = [];
    for (const j of ["up", "low"]) for (const g of gums[j]) out.push([g, J[j], 1, null, j]);
    for (const t of teeth) { const { y, s } = lift(t); if (s > .01) out.push([t.g, mul(mul(J[t.jaw], t.mat), mul(mt(0, y, 0), ms(s, s, s))), 0, t, t.jaw]); }
    if (fx === 7 && sel && fxT > .8) {
      const k = ss(.9, 2.2, fxT), r = min(1, sel.s.w / 8.4), up = 1 - k;
      out.push([screw, mul(mul(J[sel.jaw], sel.mat), mul(mt(0, 1 + 24 * up, 0), mul(ry(-up * 22), ms(r, 1, r)))), 2, null, sel.jaw]);
    }
    return out;
  };
  const drawFlat = (list, A, ids) => {
    gl.useProgram(flat); gl.uniformMatrix4fv(F.uA, false, A);
    for (const [g, m, , t] of list) { gl.uniformMatrix4fv(F.uM, false, m); if (ids) gl.uniform4f(F.uC, t ? t.num / 255 : 0, 0, 0, 1); gl.bindVertexArray(g.va); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0); }
  };
  const careDraw = (U, g, mat, t, u = {}) => {
    gl.uniform1i(U.uFx, u.fx || 0); gl.uniform1f(U.uK, u.k ?? 0); gl.uniform1f(U.uT, u.t || 0); gl.uniform1f(U.uShOn, u.flat ? 0 : 1); gl.uniform1f(U.uGl, u.glint || 0);
    gl.uniform3fv(U.uFp, u.fp || [0, 0, 0]); gl.uniform3fv(U.uAx, u.ax || [0, 0, 1]); gl.uniform4fv(U.uSz, u.sz || (t ? [t.s.w, t.s.h, 1, t.back ? .35 : 1] : [1, 1, 1, 1]));
    gl.bindVertexArray(g.va); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0);
  };
  const draw = () => {
    const c = frame(), list = items(c.J);
    gl.bindFramebuffer(gl.FRAMEBUFFER, sFb); gl.viewport(0, 0, SH, SH); gl.clear(gl.DEPTH_BUFFER_BIT); drawFlat(tx ? list.filter(x => x[2] !== 3) : list, c.L);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_3D, nTex); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sTex);
    const [mats, US] = tx ? staged : plain; let U, was = -1;
    list.sort((p, q) => p[2] - q[2]);
    const glass = list.filter(x => x[2] === 3); // القالب الشفاف: العمق أولًا، حتى لا تتراكم الشفافية بين سن وأخرى
    for (const [g, m, mat, t, j, u] of [...list, ...glass]) {
      const on = t && t === sel;
      if (mat !== was) {
        was = mat; U = US[mat]; gl.useProgram(mats[mat]); gl.uniformMatrix4fv(U.uV, false, c.V); gl.uniformMatrix4fv(U.uP, false, c.P); gl.uniformMatrix4fv(U.uL, false, c.L);
        gl.uniform3fv(U.uKey, KEY); gl.uniform3fv(U.uAc, accent); gl.uniform1i(U.uS, 0); gl.uniform1i(U.uN, 1); gl.uniform1f(U.uIn, .92); gl.uniform1f(U.uShOn, 1); gl.uniform1f(U.uT, fxT); gl.uniform1f(U.uK, fxK);
      }
      gl.uniformMatrix4fv(U.uM, false, m);
      if (tx) {
        if (mat === 3) glass.n = (glass.n || 0) + 1;
        const depth = mat === 3 && glass.n <= glass.length, blend = mat === 3 && !depth;
        if (depth) gl.colorMask(false, false, false, false); if (blend) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL); }
        careDraw(U, g, mat, t, u);
        if (depth) gl.colorMask(true, true, true, true); if (blend) { gl.disable(gl.BLEND); gl.depthFunc(gl.LESS); } continue;
      }
      gl.uniform1f(U.uSel, t ? t.sel : 0); gl.uniform1f(U.uHov, t && !on ? t.hov : 0);
      // لمعة تمر على الأسنان بعد الفتح
      gl.uniform1f(U.uGl, t && !calm ? exp(-pow((clock - 1.7 - (t.i * -t.side + 7) * .055) / .13, 2)) : 0);
      if (mat === 0) {
        gl.uniform1i(U.uFx, on && fx < 6 ? fx : 0); gl.uniform4f(U.uSz, t.s.w, t.s.h, t.back ? min(t.s.w, t.s.d) * .3 : t.s.w * .24, t.back ? .35 : 1);
        if (t.back) gl.uniform3f(U.uFp, 0, t.s.h - .8, 0); else gl.uniform3f(U.uFp, t.s.w * .24, t.s.h * .62, t.s.d * .42);
      } else {
        const near = mat === 1 && sel && sel.jaw === j && (fx === 1 || fx === 6);
        gl.uniform1i(U.uFx, near ? fx : 0); if (near) gl.uniform3fv(U.uFp, mp(mul(c.J[j], sel.mat), [0, .8, sel.s.d * .42]));
      }
      gl.bindVertexArray(g.va); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0);
    }
    gl.bindVertexArray(null);
  };
  const pickAt = (x, y, tol) => {
    const c = frame(), list = items(c.J), r = canvas.getBoundingClientRect(), px = (x - r.left) / r.width * PK, py = (1 - (y - r.top) / r.height) * PK;
    gl.bindFramebuffer(gl.FRAMEBUFFER, pFb); gl.viewport(0, 0, PK, PK); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); drawFlat(list, c.VP, true);
    const R = max(0, Math.round(tol * PK / r.width)), n = 2 * R + 1, b = new Uint8Array(n * n * 4), x0 = Math.floor(px) - R, y0 = Math.floor(py) - R;
    gl.readPixels(x0, y0, n, n, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    let best = null, bd = 1e9;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const id = b[(j * n + i) * 4]; if (id) { const d = (i - R) ** 2 + (j - R) ** 2; if (d < bd) { bd = d; best = id; } } }
    return best && teeth.find(t => t.num === best);
  };

  const size = () => {
    const r = canvas.getBoundingClientRect(); W = max(1, r.width); Hh = max(1, r.height);
    const w = Math.round(W * dpr), h = Math.round(Hh * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } dirty = true; kick();
  };
  const step = now => {
    raf = 0; if (dead || !visible) { last = 0; return; }
    const raw = last ? (now - last) / 1000 : .016, dt = min(raw, .05); last = now; clock += dt;
    if (!t0 && !calm) { t0 = 1; Object.assign(tgt, tx ? tx.cam : HOME); }
    let mv = 0; const k = 1 - exp(-dt * (clock < 2.6 && !sel ? 2.3 : 4.6));
    if (abs(vyaw) > .0004 && !busy) { tgt.yaw += vyaw; vyaw *= exp(-dt * 4); mv = 1; }
    for (const p in cur) { const d = tgt[p] - cur[p]; if (abs(d) > .0004) { cur[p] = calm ? tgt[p] : cur[p] + d * k; mv = 1; } }
    for (const t of teeth) for (const [p, g] of [["sel", t === sel ? 1 : 0], ["hov", t === hov ? 1 : 0]]) { const d = g - t[p]; if (abs(d) > .004) { t[p] += d * (calm ? 1 : 1 - exp(-dt * 11)); mv = 1; } else t[p] = g; }
    if (fx) { if (fxK < 1) { fxK = calm ? 1 : min(1, fxK + dt * 3); mv = 1; } if (calm) fxT = max(fxT, 4); else fxT += dt; if (!calm && (fx < 3 || fx === 6 || fxT < 4)) mv = 1; }
    if (tx && play) { tp = min(1, tp + dt / tx.dur); if (tp === 1) play = false; onProgress(tp); mv = 1; }
    if (idle && clock > 60 && !sel) { tgt.yaw = cur.yaw += sin(clock * .55) * .16; idle = false; } // نوفر البطارية بعد فترة
    if (idle || (clock < 3.2 && !care)) mv = calm ? mv : 1;
    if (mv || dirty) { dirty = false; draw(); if (!tFirst) { gl.finish(); tFirst = Math.round(performance.now() - T0); } }
    // جهاز بطيء: نقلل الدقة بدل ما الحركة تقطّع
    if (mv && raw < .2 && clock > .6) { raw > .034 ? slow++ : fast++; if (slow + fast > 40) { if (slow > 24 && dpr > 1) { dpr = max(1, dpr * .72); size(); } slow = fast = 0; } }
    if (mv || busy) kick(); else last = 0;
  };
  function kick() { if (!raf && !dead && visible) raf = requestAnimationFrame(step); }

  /* ---- اللمس والماوس ---- */
  const stopIdle = () => { if (idle) { const s = sin(clock * .55) * .16; cur.yaw += s; tgt.yaw = cur.yaw; idle = false; } };
  let down = null;
  canvas.addEventListener("pointerdown", e => { if (e.button) return; stopIdle(); down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: 0, mouse: e.pointerType === "mouse" }; vyaw = 0; });
  addEventListener("pointermove", e => {
    if (!down) return;
    const dx = e.clientX - down.lx, dy = e.clientY - down.ly; down.lx = e.clientX; down.ly = e.clientY; down.moved = max(down.moved, hypot(e.clientX - down.x, e.clientY - down.y));
    if (down.moved < 6) return;
    busy = true; const s = 2.6 / W; tgt.yaw = clamp(tgt.yaw + dx * s, -2.6, 2.6); cur.yaw = mix(cur.yaw, tgt.yaw, .6); vyaw = dx * s * .35;
    tgt.pitch = clamp(tgt.pitch + dy * s * (down.mouse ? 1 : .8), -.95, 1.15); kick();
  }, { passive: true });
  const up = e => { if (!down) return; const d = down; down = null; busy = false; if (e.type === "pointerup" && d.moved < 9 && !care && !tx) { const t = pickAt(e.clientX, e.clientY, d.mouse ? 10 : 22); if (t) { select(t.num); onPick(t.num); } } kick(); };
  addEventListener("pointerup", up); addEventListener("pointercancel", up);
  canvas.addEventListener("pointermove", e => { if (down || care || tx || e.pointerType !== "mouse") return; const t = pickAt(e.clientX, e.clientY, 0) || null; if (t !== hov) { hov = t; canvas.style.cursor = t ? "pointer" : "grab"; onHover(t && t.num); kick(); } });
  canvas.addEventListener("pointerleave", () => { if (hov) { hov = null; onHover(null); kick(); } });

  function aim(t) { // الكاميرا تلف وتقرب من السن
    const low = t.jaw === "low", p = mp(jawMat(t.jaw, OPEN), t.pos), z = t.back ? 1.5 : 1.42;
    Object.assign(tgt, { yaw: clamp(-t.ang * (t.back ? .5 : .75), -1, 1), pitch: low ? (t.back ? .62 : .3) : (t.back ? -.5 : -.06), open: OPEN, zoom: z, px: p[0] * .62, py: (p[1] + 4) * .6, pz: (p[2] + 23) * .5, au: low && t.back ? 1 : 0, al: !low && t.back ? 1 : 0, cx: 0 });
  }
  function select(num) { stopIdle(); tx = null; dirty = true; sel = teeth.find(t => t.num === num) || null; fx = 0; fxK = 0; fxT = 0; vyaw = 0; if (sel) aim(sel); else Object.assign(tgt, HOME); kick(); }
  const api = {
    select,
    effect(name) { fx = FX[name] || 0; fxK = 0; fxT = 0; kick(); },
    view(v) { stopIdle(); Object.assign(tgt, HOME, v === "up" ? { pitch: -.8, yaw: 0, zoom: 1.2, py: 21, al: 1 } : v === "low" ? { pitch: .92, yaw: 0, zoom: 1.16, py: -9, au: 1 } : v === "smile" ? { yaw: 0, pitch: .05, zoom: 1.28, open: .2, pz: 9 } : {}); vyaw = 0; kick(); },
    hover(num) { hov = teeth.find(t => t.num === num) || null; kick(); },
    stats: () => ({ ready: tReady, first: tFirst, dpr, W, Hh, visible, clock }), cur, tgt,
    async care(c) { const ps = [0, 1, 2, 3, 4].map(m => prog(VS, FS(m, true))); await linked(ps); staged = [ps, ps.map(uni)]; api.scenes = scenes = build(c); },
    // مشاهد العلاج: play من البداية، أو seek لموضع محدد من 0 إلى 1. hold: يقف عند المشكلة قبل العلاج
    treat(k, hold) { stopIdle(); sel = hov = null; fx = 0; tx = scenes?.[k] || null; tp = calm && !hold ? 1 : 0; play = !calm && !hold && !!tx; vyaw = 0; Object.assign(tgt, HOME, tx?.cam); onProgress(tp); dirty = true; kick(); return !!tx; },
    seek(p) { play = false; tp = clamp(p); dirty = true; kick(); },
    snap() { Object.assign(cur, tgt); draw(); }, // رسم فوري بدون حركة
    scenes,
    destroy() { dead = true; }
  };
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); dead = true; onLost(); });
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(canvas);
  tReady = Math.round(performance.now() - T0);
  size();
  return api;
}
