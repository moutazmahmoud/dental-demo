/* العلاجات على الفك ثلاثي الأبعاد: كل علاج مشهد يعتمد على رقم واحد p من 0 (قبل) إلى 1 (بعد)،
   فيمكن تشغيله أو سحبه للأمام والخلف. المفاتيح هي نفس أيقونات الخدمات في clinics.js.
   steps: [بداية المرحلة، النص]. شرح مبسط لأي مريض، من غير مدد أو عدد جلسات.
   كل مشهد لازم يوضح مشكلة وعلاجها ونتيجته، ومايكونش مجرد حركة. */
const { sin, cos, max, min, pow, sqrt, hypot, atan2, PI } = Math;

export default function care({ M, teeth, gpu, gridMesh, clamp, mix, ss, mul, mt, ms, rx, ry, mp, jawMat, gumMesh }) {
  const T = n => teeth.find(t => t.num === n);
  const bounce = x => 1 - pow(1 - clamp(x), 3);

  /* ---------- أشكال إضافية ---------- */
  const boxes = list => { // مكعبات بأسطح مستوية: [x, y, z, عرض، ارتفاع، سمك]
    const pos = [], nor = [], idx = [];
    for (const [x, y, z, w, h, d] of list) for (const [ax, s] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]]) {
      const o = pos.length / 3, H = [w / 2, h / 2, d / 2], u = (ax + 1) % 3, v = (ax + 2) % 3;
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const p = [x, y, z], n = [0, 0, 0]; p[ax] += s * H[ax]; p[u] += a * H[u] * (ax === 2 ? .92 : 1); p[v] += b * H[v] * (ax === 2 ? .92 : 1); n[ax] = s; n[u] = a * .28; n[v] = b * .28;
        const l = hypot(...n); pos.push(...p); nor.push(...n.map(q => q / l));
      }
      idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    const n = pos.length / 3; return { pos: new Float32Array(pos), nor: new Float32Array(nor), aux: new Float32Array(n * 2), ao: new Uint8Array(n).fill(255), idx: new Uint32Array(idx) };
  };
  const lazy = f => { let v; return () => v ||= f(); };
  const bracket = lazy(() => gpu(boxes([[0, 0, .15, 3.5, 3.3, .5], [-1.02, 1.0, .85, 1.15, 1.05, 1.0], [1.02, 1.0, .85, 1.15, 1.05, 1.0], [-1.02, -1.0, .85, 1.15, 1.05, 1.0], [1.02, -1.0, .85, 1.15, 1.05, 1.0], [0, 0, .5, 2.9, 2.6, .4]])));
  const root = lazy(() => { // نهاية جذر واحد: تكمل السن من تحت اللثة حتى طرفه
    const { w, d } = T(45).s;
    return gpu(gridMesh(16, 32, (r, c) => { const f = r / 15, a = c / 32 * 2 * PI, k = .33 * sqrt(max(0, 1 - pow(f, 1.9))) + .004; return [cos(a) * w * k, -5.2 - 4.2 * f, sin(a) * d * k, -.35, 0]; }, { wrapU: true }));
  });
  const plates = {};
  const plate = t => plates[t.num] ||= (() => { // مقطع في العظم خلف الزرعة أو الجذر
    const A = M[t.jaw].arch, a = A.teeth[t.i], top = t.mat[13] + .55;
    return gpu(gridMesh(14, 30, (r, c) => { const P = A.point(a.s - 10 + 20 * c / 29), y = top - 10.6 * r / 13; return [P.x * t.side, y, P.z, top - y, 0]; }));
  })();

  const kidGum = lazy(() => { // لثة طفل: أقل بروزًا بين الأسنان، وملساء خلف الضرس الدائم الأول حيث لم تظهر الأضراس بعد
    const { arch, gum } = M.low, cols = gum.ao.length / 260, E = arch.end + 3.4, T6 = arch.teeth[5], end = T6.s + T6.w / 2;
    return gpu({ ...gumMesh(arch, false, .8), ao: gum.ao.map((v, i) => mix(v, 236, ss(end - 1, end + 2, Math.abs(-E + 2 * E * Math.floor(i / cols) / 259)))) });
  });
  const curve = f => 2.6 + 2.2 * sin(2.356 * pow(f, .9)); // جذرا الضرس اللبني يتباعدان حول السن الدائم (نفس المعادلة في jaw3d.js، خامة 20)
  const milkRoots = lazy(() => {
    const one = q => gridMesh(26, 28, (r, c) => { const f = r / 25, a = c / 28 * 2 * PI, k = sqrt(max(0, 1 - pow(f, 3))) + .01; return [q * curve(f) + cos(a) * (2.15 - 1.3 * pow(f, .8)) * k, 1 - 10 * f, sin(a) * (4.3 - 2.7 * pow(f, .7)) * k - .1, -.35, 0]; }, { wrapU: true });
    const [m, n] = [one(-1), one(1)], j = (k, C) => { const o = new C(m[k].length + n[k].length); o.set(m[k]); o.set(k === "idx" ? n[k].map(i => i + m.pos.length / 3) : n[k], m[k].length); return o; };
    return gpu({ pos: j("pos", Float32Array), nor: j("nor", Float32Array), aux: j("aux", Float32Array), ao: j("ao", Uint8Array), idx: j("idx", Uint32Array) });
  });

  // سلك التقويم: أنبوبة تُحسب من مواضع الأقواس مع كل حركة
  const RING = 8, SUB = 7, wires = {};
  const wire = (jaw, pts) => {
    const n = (pts.length - 1) * SUB + 1, N = n * RING, W = wires[jaw] ||= (() => {
      const idx = []; for (let i = 0; i < n - 1; i++) for (let k = 0; k < RING; k++) { const a = i * RING + k, b = i * RING + (k + 1) % RING; idx.push(a, a + RING, b, b, a + RING, b + RING); }
      return gpu({ pos: new Float32Array(N * 3), nor: new Float32Array(N * 3), aux: new Float32Array(N * 2), ao: new Uint8Array(N).fill(255), idx: new Uint32Array(idx) });
    })();
    const at = i => pts[clamp(i, 0, pts.length - 1)], pos = new Float32Array(N * 3), nor = new Float32Array(N * 3);
    for (let i = 0; i < n; i++) {
      const s = min(Math.floor(i / SUB), pts.length - 2), f = i / SUB - s, [a, b, c, d] = [at(s - 1), at(s), at(s + 1), at(s + 2)];
      const q = [0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f));
      const e = [0, 1, 2].map(k => (c[k] - a[k]) + 2 * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f + 3 * (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f), l = hypot(e[0], e[2]) || 1, sx = -e[2] / l, sz = e[0] / l;
      for (let k = 0; k < RING; k++) { const g = k / RING * 2 * PI, cn = cos(g), sn = sin(g), o = (i * RING + k) * 3; nor.set([sx * cn, sn, sz * cn], o); pos.set([q[0] + sx * cn * .3, q[1] + sn * .3, q[2] + sz * cn * .3], o); }
    }
    W.update(pos, nor); return W;
  };

  /* ---------- مواضع على السن ---------- */
  const face = lazy(() => new Map(teeth.map(t => { // نقطة القوس على الوجه الأمامي، وميل السطح عندها
    const m = M[t.jaw].teeth[t.i], y0 = t.s.h * (t.back ? .5 : .47); let b = 0, z = -9;
    for (let i = 0; i < m.pos.length; i += 3) if (Math.abs(m.pos[i]) < .9 && Math.abs(m.pos[i + 1] - y0) < .7 && m.pos[i + 2] > z) { z = m.pos[i + 2]; b = i; }
    return [t.num, { p: [0, m.pos[b + 1], z], a: atan2(m.nor[b + 1], m.nor[b + 2]) }];
  })));
  const outward = t => [t.mat[8], 0, t.mat[10]];
  // كاميرا أمام سن محدد. الفك الآخر يبتعد حتى تظهر الحركة وحدها
  const close = (n, { down = 0, ...o }) => { const t = T(n), p = mp(jawMat(t.jaw, .5), t.pos); return { yaw: -t.ang, pitch: .16, zoom: 1.75, open: .5, px: p[0], py: p[1] + 4 - down, pz: p[2] + 23, cx: 0, au: t.jaw === "low" ? 1 : 0, al: t.jaw === "up" ? 1 : 0, ...o }; };
  const smile = o => ({ yaw: 0, pitch: .05, zoom: 1.28, open: .2, px: 0, py: 0, pz: 9, cx: 1, au: 0, al: 0, ...o });

  /* ---------- أسنان غير منتظمة للتقويم ---------- */
  const BENT = { // دوران، يمين/يسار، أعلى/أسفل، أمام/خلف
    11: [.30, .5, -.3, .9], 12: [-.42, -.6, -1.2, -1.5], 13: [.2, .2, -1.7, 1.7], 14: [-.22, 0, .1, -.4], 15: [.18, 0, -.3, .3], 21: [-.16, .2, -.9, -.3], 22: [.46, -.5, .2, 1.1], 23: [-.25, 0, -1.4, 1.3], 24: [.2, 0, -.2, .3], 25: [-.12, 0, .1, -.3],
    41: [-.36, .4, -.4, .8], 42: [.42, -.5, -1.2, -1.1], 43: [-.24, .2, .3, 1.2], 44: [.2, 0, -.4, -.3], 45: [-.15, 0, 0, .2], 31: [.4, -.3, -1.0, -.8], 32: [-.34, .3, .1, .9], 33: [.26, 0, -.9, .8], 34: [-.2, 0, 0, .4], 35: [.12, 0, -.3, 0]
  };
  const bent = (t, k) => { const b = BENT[t.num]; return b && k > .001 ? mul(mt(b[1] * k, b[2] * k, b[3] * k), ry(b[0] * k)) : null; };
  const front = teeth.filter(t => t.i < 6), row = j => [...front.filter(t => t.jaw === j && t.side < 0).sort((a, b) => b.i - a.i), ...front.filter(t => t.jaw === j && t.side > 0).sort((a, b) => a.i - b.i)];

  return {
    implant: {
      dur: 6.5, cam: close(46, { zoom: 1.95, pitch: .2, down: 4 }),
      steps: [[0, "سن مفقود"], [.16, "تثبيت الزرعة مكان الجذر"], [.62, "تركيب السن الجديد فوقها"], [.94, "سن ثابت بجوار أسنانك"]],
      scene(p, o) {
        const t = T(46), k = ss(.14, .56, p), c = bounce((p - .62) / .3), r = 1.12;
        o.gum(t.jaw, { fx: 8, k: ss(.03, .15, p), fp: [t.mat[12], t.mat[13], t.mat[14]], ax: outward(t), sz: [7.2, 5.3, 4.5, 0] });
        o.add(plate(t), t.jaw, null, 4, { flat: 1, hide: p < .035 });
        o.add(o.screw, t.jaw, mul(t.mat, mul(mt(0, 1.6 + 22 * (1 - k), 0), mul(ry(-(1 - k) * 24), ms(r, .94, r)))), 2, { flat: 1, hide: p < .1 });
        if (c <= 0) o.tooth(t.num, { hide: 1 }); else o.tooth(t.num, { m: mt(0, 17 * (1 - c), 0), fx: 19, fp: [0, .1, 0], k: 1 });
      }
    },
    crown: {
      dur: 5.5, cam: close(46, { pitch: .42, zoom: 1.85 }),
      steps: [[0, "سن مكسور"], [.26, "تجهيز ما بقي من السن"], [.52, "وضع التركيبة فوقه"], [.93, "التركيبة تغطي السن وتحميه"]],
      scene(p, o) {
        const t = T(46), a = ss(.24, .44, p), c = bounce((p - .5) / .36);
        // السن المكسور يصغر إلى دعامة، ثم تنزل التركيبة
        o.tooth(t.num, a < 1 ? { fx: 14, fp: [0, t.s.h * mix(.62, 0, a), 0], k: 1 } : { hide: 1 });
        o.add(t.g, t.jaw, mul(t.mat, ms(.8, mix(.5, .66, a), .8)), 0, { on: t, fx: 15, k: 1 });
        if (c > 0) o.add(t.g, t.jaw, mul(t.mat, mul(mt(0, 17 * (1 - c), 0), ms(1.015, 1.01, 1.015))), 0, { on: t, fx: 19, fp: [0, .15, 0], k: 1, glint: ss(.9, .96, p) * (1 - ss(.96, 1, p)) });
      }
    },
    fill: {
      dur: 5, cam: close(46, { pitch: .86, zoom: 2.15 }),
      steps: [[0, "تسوس في السن"], [.24, "إزالة التسوس"], [.55, "وضع الحشو"], [.94, "حشو بلون السن"]],
      scene(p, o) { const t = T(46); o.tooth(t.num, { fx: 12, k: 1, t: p, fp: [0, t.s.h - .8, 0], sz: [t.s.w, t.s.h, min(t.s.w, t.s.d) * .33, .35] }); }
    },
    root: {
      dur: 6.5, cam: close(45, { pitch: .12, zoom: 2.05, down: 5 }),
      steps: [[0, "التهاب وصل إلى عصب السن"], [.28, "تنظيف القناة من الداخل"], [.62, "حشو القناة وغلقها"], [.94, "السن باقٍ في مكانه"]],
      scene(p, o) {
        const t = T(45), u = { fx: 13, k: 1, t: p, sz: [t.s.w, t.s.h, 0, .35], flat: 1 };
        o.gum(t.jaw, { fx: 8, k: 1, fp: [t.mat[12], t.mat[13], t.mat[14]], ax: outward(t), sz: [5.8, 5.3, 4.6, 0] });
        o.add(plate(t), t.jaw, null, 4, { flat: 1, hide: p < .035 });
        o.tooth(t.num, u); o.add(root(), t.jaw, t.mat, 0, { ...u, on: t });
      }
    },
    brace: {
      dur: 7, cam: smile({ zoom: 1.42, yaw: -.32, open: .14, pitch: .06 }),
      steps: [[0, "أسنان غير منتظمة"], [.12, "تركيب التقويم"], [.36, "تتحرك الأسنان بالتدريج"], [.9, "يُزال التقويم في النهاية"]],
      scene(p, o) {
        const k = 1 - ss(.36, .86, p), off = ss(.9, .99, p), F = face();
        for (const j of ["up", "low"]) {
          const pts = [];
          for (const [n, t] of row(j).entries()) {
            const m = bent(t, k), { p: [, y, z], a } = F.get(t.num), W = m ? mul(t.mat, m) : t.mat; if (m) o.tooth(t.num, { m });
            const on = bounce((p - .10 - n * .012) / .09), s = (t.s.w < 6.5 ? .74 : .9), d = (1 - on) * 9 + off * 14;
            pts.push(mp(W, [0, y, z + .85 * s + d * .9]));
            if (on > 0 && off < 1) o.add(bracket(), j, mul(W, mul(mt(0, y, z + d), mul(rx(-a), ms(s, s * (1 - off), s)))), 2, {});
          }
          if (p > .27 && off < .6) { const w = wire(j, pts); o.add(w, j, null, 2, {}); }
        }
      }
    },
    aligner: {
      dur: 6.5, cam: smile({ zoom: 1.5, yaw: -.3, pitch: -.1, open: .5, al: 1, py: 17 }),
      steps: [[0, "أسنان غير منتظمة"], [.12, "قالب شفاف على مقاس أسنانك"], [.38, "تتحرك الأسنان بالتدريج"], [.92, "تخلعه وقت الأكل بسهولة"]],
      scene(p, o) {
        const k = 1 - ss(.38, .84, p), c = 1 - bounce((p - .12) / .2), out = ss(.9, 1, p), y = c * 20 + out * 16;
        for (const t of row("up")) {
          const m = bent(t, k * .8); if (m) o.tooth(t.num, { m });
          if (p > .1) o.add(t.g, "up", mul(m ? mul(t.mat, m) : t.mat, mul(mt(0, y - .1, 0), ms(1.07, 1.035, 1.1))), 3, { on: t, k: (1 - ss(.75, 1, c)) * (1 - ss(.6, 1, out)), hide: out === 1 });
        }
      }
    },
    veneer: {
      dur: 5.5, cam: smile({ zoom: 1.62, pitch: -.02, py: 17, open: .5, al: 1, pz: 14 }),
      steps: [[0, "لون أو شكل لا يعجبك"], [.2, "قشرة رقيقة على الوجه الأمامي للسن"], [.93, "شكل ولون جديدان لابتسامتك"]],
      scene(p, o) {
        const FLAW = { 11: [.95, .9, .05], 21: [.9, .97, -.06], 12: [.86, .93, .16], 22: [.9, .9, -.12], 13: [.95, .97, 0], 23: [.95, .94, 0], 14: [.96, .97, 0], 24: [.96, .97, 0] };
        teeth.filter(t => t.jaw === "up" && t.i < 4).forEach(t => {
          const f = FLAW[t.num], c = bounce((p - .2 - (t.i * 2 + (t.side < 0 ? 1 : 0)) * .055) / .26);
          o.tooth(t.num, { m: mul(ry(f[2]), ms(f[0], f[1], .93)), fx: 10, k: t.i < 2 ? .8 : .62, t: -99 });
          if (c > 0) o.add(t.g, "up", mul(t.mat, mul(mt(0, 0, 13 * (1 - c)), ms(1.01, 1.005, 1.03))), 0, { on: t, fx: 16, fp: [0, -.5, t.s.k === "pre" ? 1.4 : t.s.d * .02 - 1.2], k: 1, glint: ss(.93, .97, p) * (1 - ss(.97, 1, p)) });
        });
      }
    },
    shine: {
      dur: 4.5, cam: smile({ zoom: 1.46, open: .1, yaw: -.12 }),
      steps: [[0, "أسنان تغيّر لونها"], [.14, "تفتيح اللون"], [.94, "بعد التبييض"]],
      scene(p, o) { const x = mix(38, -38, ss(.12, .92, p)); for (const t of teeth) o.tooth(t.num, { fx: 10, k: 1, t: -x }); }
    },
    clean: {
      dur: 5, cam: smile({ zoom: 1.6, pitch: .26, open: .5, au: 1, py: -6, pz: 14 }),
      steps: [[0, "جير متراكم عند اللثة"], [.14, "إزالة الجير"], [.94, "أسنان أنظف ولثة أهدأ"]],
      scene(p, o) { const x = -mix(34, -34, ss(.12, .92, p)); for (const t of teeth) if (t.jaw === "low") o.tooth(t.num, { fx: 11, k: 1, t: x }); o.gum("low", { fx: 9, k: 1, t: x }); }
    },
    shield: {
      dur: 5.5, cam: close(44, { zoom: 1.7, pitch: .3 }),
      steps: [[0, "البارد يصل إلى عصب السن"], [.42, "علاج الجزء الحساس من السن"], [.9, "حماية من الساخن والبارد"]],
      scene(p, o) { for (const n of [43, 44, 45]) o.tooth(n, { fx: 17, k: 1, t: p }); }
    },
    kid: { // لماذا يُعالج السن اللبني: تحته السن الدائم، وهو يحفظ مكانه حتى يسقط في وقته
      dur: 10, cam: close(45, { pitch: .2, zoom: 2.45, down: 5 }),
      steps: [[0, "تسوس في سن لبني، وتحته السن الدائم"], [.13, "إهماله قد يضر السن الدائم"], [.36, "تنظيف التسوس ووضع الحشو"], [.59, "السن اللبني يحفظ المكان مع نمو طفلك"], [.78, "يسقط في وقته ليظهر السن الدائم"], [.95, "السن الدائم في مكانه"]],
      scene(p, o) {
        const t = T(45), mol = T(46), base = [t.mat[12], t.mat[13], t.mat[14]];
        const grow = ss(.12, .30, p), clean = ss(.37, .47, p), put = ss(.49, .58, p), red = grow * (1 - ss(.37, .45, p));
        o.gum("low", { mesh: kidGum(), fx: 8, k: 1 - ss(.78, .94, p), fp: base, ax: outward(t), sz: [7.6, 5.5, 4.7, 0] });
        for (const n of [37, 38, 47, 48]) o.tooth(n, { hide: 1 });
        o.tooth(46, { fx: 19, fp: [0, .3, 0] });

        // الناب والضاحك الأول يتبدلان أولًا كما يحدث في الفم، على الجهتين
        const MILK = { 3: [0, .8, .82, .84], 4: [mol, .56, .84, .66] };
        for (const [n, at] of [[43, .59], [33, .6], [44, .665], [34, .675]]) {
          const k = T(n), [g, x, y, z] = MILK[n % 10], up = clamp((p - at) / .10), e = bounce((p - at - .035) / .10);
          if (up < 1) o.add((g || k).g, "low", mul(k.mat, mul(mt(0, 25 * up * up, 4 * up), mul(rx(.6 * up), ms(x, y, z)))), 0, { on: g || k, fx: 18, k: 1, fp: [0, .3, 0] });
          const dy = k.s.h * 1.05 * (1 - e); o.tooth(n, e > 0 ? { m: mt(0, -dy, 0), fx: 19, fp: [0, dy + .3, 0] } : { hide: 1 });
        }

        // السن الدائم داخل العظم: تاج فقط، ثم يتكوّن الجذر وهو يصعد
        const r1 = ss(.58, .80, p), r2 = ss(.80, .94, p), sc = mix(.7, 1, ss(.6, .92, p)), y = mix(mix(-9, -5.6, r1), 0, r2), cut = max(-9.6, min(-.5, mix(-.5, -9.6, ss(.62, .96, p)), 9), (-9.9 - y) / sc);
        const G = mul(t.mat, mul(mt(0, y, 0), ms(sc, sc, sc))), u = { fx: 21, k: 1 - .5 * r2, t: red, fp: [0, cut, 0], flat: 1 };
        o.add(plate(t), "low", null, 4, { fx: 20, k: 1 - r2, t: red, fp: [base[0], base[1] + y + 3.4 * sc, base[2]], sz: [3.6 * sc + 1.1, 4.4 * sc + 1.1, 0, 0], flat: 1 });
        o.tooth(t.num, { ...u, m: mul(mt(0, y, 0), ms(sc, sc, sc)) }); if (cut < -5) o.add(root(), "low", G, 0, { ...u, on: t });

        // الضرس اللبني: التسوس، ثم الحشو، ثم تذوب جذوره ويسقط
        const off = clamp((p - .785) / .115);
        if (off < 1) {
          const m = mul(t.mat, mul(mt(-.35, 25 * off * off, 5 * off), mul(rx(.7 * off), ms(.715, .86, .8)))), v = { on: mol, fx: 20, k: 1, t: red, fp: [1, mix(-9.6, -1.3, ss(.60, .79, p)), 0], ax: [grow, clean, put], flat: 1, glint: ss(.56, .58, p) * (1 - ss(.58, .60, p)) * .7 };
          o.add(mol.g, "low", m, 0, { ...v, fp: [2, v.fp[1], 0] }); o.add(milkRoots(), "low", m, 0, v);
        }
      }
    }
  };
}
