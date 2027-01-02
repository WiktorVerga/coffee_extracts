/* Variant C rig: an articulated character. The whole body is a pure function of time,
   so every frame is exact: pelvis, two-part spine, neck, head, hair, and for each limb
   upper part, lower part, hand or foot. Limbs keep their length (two-bone IK), planted feet
   don't slide, and the parts follow each other with a small delay, as in a real body.

   RIG.make(id, look, scale) -> SVG markup          RIG.actor(id) -> the actor's score:
     .put(t, x, dir)            cut: place it there
     .walk(t, dur, x, cycles)   walk to x (feet planted on the ground)
     .turn(t, dir)              turn around
     .key(t, dur, pose, ease)   blend to a pose (only the channels you give change)
     .mood / .blink / .show */
(function () {
  const INK = "#2f2520", L = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const LEG = [192, 192], ARM = [128, 124], SP = [118, 142], ANK = 36, HIP = 420;
  const rad = Math.PI / 180, mix = (a, b, p) => a + (b - a) * p, mix2 = (a, b, p) => [mix(a[0], b[0], p), mix(a[1], b[1], p)];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const up = (o, a, l) => [o[0] + Math.sin(a * rad) * l, o[1] - Math.cos(a * rad) * l];             // a = lean from vertical
  const rot = (v, a) => { const c = Math.cos(a * rad), s = Math.sin(a * rad); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], f = (n) => Math.round(n * 10) / 10;
  const actors = {};

  /* two-bone IK: returns [joint, end]; side = which way the joint points */
  function ik(a, b, l1, l2, side) {
    let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = (l1 + l2) * .998;
    if (d > m) { dx *= m / d; dy *= m / d; d = m; }
    const q = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - q * q)), ux = dx / d, uy = dy / d;
    return [[a[0] + ux * q - uy * h * side, a[1] + uy * q + ux * h * side], [a[0] + dx, a[1] + dy]];
  }
  /* closed smooth shape through points */
  function blob(pts) {
    const n = pts.length; let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
    for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n], k = 1 / 6;
      d += `C${f(p1[0] + (p2[0] - p0[0]) * k)},${f(p1[1] + (p2[1] - p0[1]) * k)} ${f(p2[0] - (p3[0] - p1[0]) * k)},${f(p2[1] - (p3[1] - p1[1]) * k)} ${f(p2[0])},${f(p2[1])}`; }
    return d + "Z";
  }
  /* a limb: one soft tapered tube that bends around the joint instead of breaking */
  function limb(a, j, b, w, soft = .42) {
    const A = mix2(j, a, soft), Bp = mix2(j, b, soft), line = [a, mix2(a, A, .5)], N = 6;
    for (let i = 0; i <= N; i++) { const t = i / N, u = 1 - t; line.push([u * u * A[0] + 2 * u * t * j[0] + t * t * Bp[0], u * u * A[1] + 2 * u * t * j[1] + t * t * Bp[1]]); }
    line.push(mix2(Bp, b, .5), b);
    const n = line.length, lf = [], rt = [];
    line.forEach((p, i) => { const q = line[Math.max(0, i - 1)], r = line[Math.min(n - 1, i + 1)], l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, nx = -(r[1] - q[1]) / l, ny = (r[0] - q[0]) / l, t = i / (n - 1), ww = (t < .5 ? mix(w[0], w[1], t * 2) : mix(w[1], w[2], t * 2 - 1)) / 2;
      lf.push([p[0] + nx * ww, p[1] + ny * ww]); rt.push([p[0] - nx * ww, p[1] - ny * ww]); });
    const dirA = Math.atan2(line[1][1] - a[1], line[1][0] - a[0]), dirB = Math.atan2(b[1] - line[n - 2][1], b[0] - line[n - 2][0]);
    const capA = [a[0] - Math.cos(dirA) * w[0] * .46, a[1] - Math.sin(dirA) * w[0] * .46], capB = [b[0] + Math.cos(dirB) * w[2] * .3, b[1] + Math.sin(dirB) * w[2] * .3];
    return blob([capA, ...lf, capB, ...rt.reverse()]);
  }

  const BASE = { hip: [0, -HIP], pel: 0, sp: 1, ch: 2, hd: 0, fF: [20, 0, 0], fB: [-22, 0, 0], hF: ["s", 0, 0], hB: ["s", 0, 0], wF: 0, wB: 0, tilt: 0, sh: 0 };
  /* how late each part starts after the pelvis (seconds) */
  const LAG = { hip: 0, pel: 0, sp: .035, ch: .07, hd: .12, sh: .05, fF: 0, fB: .03, hF: .02, hB: .05, wF: .07, wB: .1, tilt: .04 };

  class Actor {
    constructor(id, look, s) { Object.assign(this, { id, look, s, keys: [{ t: -9, d: 0, p: BASE, e: (x) => x }], pos: [], hands: [[-9, "open"]], vis: [], el: {}, phase: id.length * 1.7 + id.charCodeAt(0) }); }
    put(t, x, dir) { this.pos.push({ k: "put", t, x, dir }); return this; }
    turn(t, dir, d = .26) { this.pos.push({ k: "turn", t, d, dir }); return this; }
    walk(t, d, x, cyc, o = {}) { this.pos.push(Object.assign({ k: "walk", t, d, x, cyc }, o)); return this; }
    key(t, d, p, e = "sine.inOut") { this.keys.push({ t, d, p, e: gsap.parseEase(e) }); return this; }
    cut(t, p) { return this.key(t, 0, Object.assign({}, BASE, p)); }
    hand(t, m) { this.hands.push([t, m]); return this; }
    done() { this.keys.sort((a, b) => a.t - b.t); this.pos.sort((a, b) => a.t - b.t); this.hands.sort((a, b) => a[0] - b[0]); }

    place(t) {
      let x = 0, dir = 1, w = null;
      for (const k of this.pos) { if (k.t > t) break;
        if (k.k === "put") { x = k.x; dir = k.dir; w = null; }
        else if (k.k === "turn") { const p = clamp((t - k.t) / k.d); dir = mix(dir, k.dir, .5 - .5 * Math.cos(Math.PI * p)); }
        else { const x0 = x, p = clamp((t - k.t + (k.pre || 0)) / k.d), a = Math.min(.22, .28 / k.d);                     // soft start and stop, constant speed between
          const q = p < a ? p * p / (2 * a) : p > 1 - a ? (1 - a) - (1 - p) * (1 - p) / (2 * a) : p - a / 2, r = q / (1 - a);
          x = mix(x0, k.x, r); if (p < 1) w = { D: Math.abs(k.x - x0) / this.s, r, k, amt: smooth(Math.min(p, 1 - p) / (a * 1.1)) }; else w = null; } }
      return { x, dir, w };
    }
    ch(name, t) {
      const lag = LAG[name] || 0; let v = BASE[name];
      for (const k of this.keys) { const q = t - (k.d ? lag : 0); if (k.t > t) break; if (!(name in k.p) || q < k.t) continue; const p = k.d ? k.e(clamp((q - k.t) / k.d)) : 1, b = k.p[name];
        v = Array.isArray(b) ? b.map((n, i) => mix(v[i], n, p)) : mix(v, b, p); }
      return v;
    }
    /* hands live in one of three spaces: "g" ground (holds the counter), "b" body (carries), "s" hangs and swings */
    handAt(name, t, res) {
      const lag = LAG[name]; let v = res(BASE[name]);
      for (const k of this.keys) { const q = t - (k.d ? lag : 0); if (k.t > t) break; if (!(name in k.p) || q < k.t) continue; const raw = k.d ? clamp((q - k.t) / k.d) : 1, p = k.d ? k.e(raw) : 1, b = res(k.p[name]);
        const dx = b[0] - v[0], dy = b[1] - v[1], arc = Math.sin(Math.PI * clamp(p)) * .14; v = [mix(v[0], b[0], p) - dy * arc * -1, mix(v[1], b[1], p) + dx * arc * -1]; }
      return v;
    }
    solve(t) {
      const { x, dir, w } = this.place(t), o = { x, dir }, br = Math.sin((t + this.phase) * 1.9), sway = Math.sin((t + this.phase) * .85);
      let hip = this.ch("hip", t).slice(), pel = this.ch("pel", t), sp = this.ch("sp", t), ch = this.ch("ch", t), hd = this.ch("hd", t), sh = this.ch("sh", t), fF = this.ch("fF", t).slice(), fB = this.ch("fB", t).slice(), swF = 0, swB = 0;
      const standing = clamp((-hip[1] - 300) / 100); hip[0] += sway * 4 * standing; ch += br * .9; sp += sway * .8; hd += sway * 1.1 - br * .5; sh += br * 2.2;
      if (w) {
        const S = w.D / w.k.cyc, A = S * .3, m = w.amt, u = w.r * w.k.cyc + .8, limp = w.k.limp || 0;
        const foot = (ph) => { ph = ((ph % 1) + 1) % 1;
          if (ph < .6) { const q = ph / .6; return [A * (1 - 2 * q), 0, q < .16 ? -20 * (1 - q / .16) : q > .68 ? 40 * smooth((q - .68) / .32) : 0]; }
          const q = (ph - .6) / .4, e = q * q * (3 - 2 * q); return [mix(-A, A, e), -Math.sin(Math.PI * Math.pow(q, .8)) * (30 + S * .05), mix(40, -20, smooth(q * 1.15))]; };
        const a = foot(u), b = foot(u + .5), c = Math.cos(4 * Math.PI * (u - .05)), z = Math.cos(2 * Math.PI * (u - .02));
        fF = fF.map((n, i) => mix(n, [a[0] + 4, a[1], a[2]][i], m)); fB = fB.map((n, i) => mix(n, [b[0] - 4, b[1], b[2]][i], m));
        hip[1] += m * (c * 4 + 3 + limp * 12 * Math.max(0, z)); hip[0] += m * 6; pel += m * (z * 5 + 3); sp += m * (3 - z * 2.5); ch += m * (4 - z * 5); hd += m * (1 + c * 1.6) + limp * m * 5;
        swF = -z * m * (20 + S * .03); swB = z * m * (20 + S * .03);
      }
      const ank = (q) => { const a = q[2]; return a > 0 ? add([q[0] + 46, q[1]], rot([-46, -ANK], a)) : add([q[0] - 22, q[1]], rot([22, -ANK], a)); };
      /* a planted foot pulls the pelvis down: the body rises and falls over the leg, as in a real step */
      const mx = (LEG[0] + LEG[1]) * .992; let low = hip[1];
      [fF, fB].forEach((q) => { const a = ank(q), dx = a[0] - hip[0], on = 1 - clamp(-q[1] / 14); if (on > 0 && Math.abs(dx) < mx) { const y = a[1] - Math.sqrt(mx * mx - dx * dx) - 6; if (y > low) low = mix(low, y, smooth(on)); } }); hip[1] = low;
      const P = hip, W = up(P, sp + pel * .35, SP[0]), T = up(W, ch, SP[1]), N = up(T, mix(ch, hd, .45) + 5, 42); T[1] -= sh * .5;
      const S0 = add(up(W, ch, SP[1] * .8), [2, -sh]);
      const res = (h) => h[0] === "g" ? [h[1], h[2]] : h[0] === "b" ? add(S0, rot([h[1], h[2]], (ch - 2) * .5)) : null;
      const hang = (s) => { const q = s * rad, el = [S0[0] - Math.sin(-q) * ARM[0] - 6, S0[1] + Math.cos(q) * ARM[0]], q2 = (s * .9 + 15 + Math.max(0, s) * .7) * rad; return [el[0] + Math.sin(q2) * ARM[1], el[1] + Math.cos(q2) * ARM[1]]; };
      const hF = this.handAt("hF", t, (h) => h[0] === "s" ? hang(swF) : res(h)), hB = this.handAt("hB", t, (h) => h[0] === "s" ? hang(swB) : res(h));
      const [eF, HF] = ik(S0, hF, ARM[0], ARM[1], 1), [eB, HB] = ik(add(S0, [-6, 2]), hB, ARM[0], ARM[1], 1);
      const hp = (k) => add(P, rot([k, 6], pel)), aF = ank(fF), aB = ank(fB), [kF, AF] = ik(hp(5), aF, LEG[0], LEG[1], -1), [kB, AB] = ik(hp(-5), aB, LEG[0], LEG[1], -1);
      return Object.assign(o, { miss: Math.max(Math.hypot(hF[0] - HF[0], hF[1] - HF[1]), Math.hypot(hB[0] - HB[0], hB[1] - HB[1])), P, W, T, N, S0, pel, sp, ch, hd, eF, HF, eB, HB, kF, AF, kB, AB, aFa: fF[2], aBa: fB[2], hipF: hp(5), hipB: hp(-5), wF: this.ch("wF", t), wB: this.ch("wB", t), tilt: this.ch("tilt", t) });
    }
    draw(t) {
      const E = (n) => this.el[n] || (this.el[n] = document.getElementById(`${this.id}_${n}`)), D = (n, d) => E(n).setAttribute("d", d), M = (n, p, a = 0) => E(n).setAttribute("transform", `translate(${f(p[0])} ${f(p[1])}) rotate(${f(a)})`);
      const s = this.solve(t), back = this.solve(t - .1), k = this.look, dx = (s.dir < 0 ? -1 : 1) * (.6 + .4 * Math.abs(s.dir));   // a turn narrows the body, never to a sliver
      E("pos").setAttribute("transform", `translate(${f(s.x)} 1300) scale(${f(dx * 100) / 100 * this.s} ${this.s})`);
      D("lB", limb(s.hipB, s.kB, s.AB, [74, 62, 44])); D("lF", limb(s.hipF, s.kF, s.AF, [78, 64, 46])); M("sB", s.AB, s.aBa); M("sF", s.AF, s.aFa);
      M("pv", s.P, s.pel);
      /* torso: one skin over pelvis, waist and chest */
      const side = (o, a, w, h = 0) => add(o, rot([w, h], a)), m1 = s.sp + s.pel * .35, hem = k.tucked ? 6 : 34;
      const F = [side(s.P, s.pel, 60, hem), side(s.P, mix(s.pel, m1, .5), 62, -38), side(s.W, mix(m1, s.ch, .3), 60, 14), side(s.W, s.ch, 72, -58), side(s.T, s.ch, 50, 14)], B = [side(s.T, s.ch, -50, 14), side(s.W, s.ch, -70, -62), side(s.W, mix(m1, s.ch, .3), -58, 10), side(s.P, mix(s.pel, m1, .5), -62, -34), side(s.P, s.pel, -60, hem)];
      D("to", blob([...F, side(s.T, s.ch, 0, -6), ...B, side(s.P, s.pel, 0, hem + 10)]));
      D("nk", limb(up(s.T, s.ch, -16), mix2(s.T, s.N, .55), add(s.N, [2, -12]), [46, 42, 40]));
      if (k.bag) { const a = side(s.T, s.ch, -34, 4), b = side(s.W, s.ch, 18, -34), c = side(s.P, s.pel, 46, -6); D("st", `M${f(a[0])},${f(a[1])} Q${f(b[0])},${f(b[1])} ${f(c[0])},${f(c[1])}`); D("st2", `M${f(a[0])},${f(a[1])} Q${f(b[0])},${f(b[1])} ${f(c[0])},${f(c[1])}`); M("bg", side(s.P, s.pel, 40, -8), clamp((back.P[1] - s.P[1]) * 1.2 + (back.pel - s.pel) * 2.5, -16, 16)); }
      if (k.apron) { const kn = Math.max(s.kF[0], s.kB[0]) - s.P[0], kb = Math.min(s.kF[0], s.kB[0]) - s.P[0], h1 = add(s.P, [Math.max(62, kn + 42), 150]), h2 = add(s.P, [Math.min(-46, kb - 30), 146]);
        D("ap", blob([side(s.T, s.ch, 30, 34), side(s.W, s.ch, 71, -50), side(s.W, mix(m1, s.ch, .3), 62, 14), side(s.P, s.pel, 64, 0), mix2(side(s.P, s.pel, 66, 0), h1, .6), h1, mix2(h1, h2, .5).map((n, i) => n + i * 8), h2, side(s.P, s.pel, -56, 10), side(s.W, mix(m1, s.ch, .3), -40, 10), side(s.W, s.ch, 8, -40)])); }
      M("hd", s.N, s.hd); const hv = clamp((back.hd - s.hd) * 1.6 + (back.N[1] - s.N[1]) * .5 + (s.x - back.x) * s.dir * .07, -3, 9); if (E("hb")) E("hb").setAttribute("transform", `rotate(${f(hv)} -20 -120)`);
      D("aF", limb(s.S0, s.eF, s.HF, [60, 50, 38])); D("aB", limb(add(s.S0, [-6, 2]), s.eB, s.HB, [56, 48, 36]));
      const an = (e, h) => Math.atan2(h[1] - e[1], h[0] - e[0]) / rad; let mode = "open"; for (const h of this.hands) if (h[0] <= t) mode = h[1];
      M("hF", s.HF, an(s.eF, s.HF) + s.wF); M("hB", s.HB, an(s.eB, s.HB) + s.wB); E("hFo").setAttribute("opacity", mode === "open" ? 1 : 0); E("hFg").setAttribute("opacity", mode === "grip" ? 1 : 0); E("hFp").setAttribute("opacity", mode === "point" ? 1 : 0);
      const gp = add(s.HF, rot([22, 0], an(s.eF, s.HF) + s.wF)); M("pF", gp, s.tilt);
    }
  }

  const HAIR = {
    bob: (c) => [`<path d="M-50,-22 Q-100,20 -84,80 Q-62,102 -32,82 Q-14,40 2,-34Z" fill="${c}" ${L}/>`, `<path d="M-62,6 Q-96,-94 6,-98 Q78,-96 71,-32 Q36,-58 4,-46 Q-2,-8 -8,26 Q-36,34 -62,6Z" fill="${c}" ${L}/>`],
    short: (c) => ["", `<path d="M-64,26 Q-94,-94 6,-98 Q74,-96 69,-40 Q34,-58 -2,-46 Q-14,-20 -20,8 Q-38,36 -64,26Z" fill="${c}" ${L}/>`],
    long: (c) => [`<path d="M-48,-30 Q-112,20 -98,150 Q-66,176 -30,150 Q-26,60 2,-34Z" fill="${c}" ${L}/>`, `<path d="M-62,20 Q-98,-94 6,-99 Q78,-96 70,-36 Q44,-54 20,-58 Q6,-20 -16,30 Q-40,44 -62,20Z" fill="${c}" ${L}/>`],
    curly: (c) => ["", `<path d="M-62,24 Q-92,6 -80,-22 Q-100,-52 -72,-70 Q-66,-104 -32,-100 Q-6,-124 20,-104 Q54,-112 62,-82 Q84,-66 70,-38 Q50,-36 44,-54 Q24,-40 8,-54 Q-4,-36 -12,-30 Q-10,-2 -24,10 Q-32,36 -62,24Z" fill="${c}" ${L}/>`],
    bun: (c) => [`<circle cx="-64" cy="-82" r="37" fill="${c}" ${L}/>`, `<path d="M-60,34 Q-96,-92 6,-97 Q76,-94 69,-38 Q24,-62 -8,-42 Q-20,0 -30,34 Q-46,42 -60,34Z" fill="${c}" ${L}/>`],
  };
  const hand = (id, n, sk) => `<g id="${id}_${n}"><g id="${id}_${n}o"><path d="M-10,-17 Q12,-22 30,-15 Q46,-10 44,0 Q44,12 26,16 Q6,20 -10,16 Q-18,0 -10,-17Z" fill="${sk}" ${L}/><path d="M6,-15 Q16,-32 26,-26 Q30,-18 20,-8" fill="${sk}" ${L}/></g>
    <g id="${id}_${n}g" opacity="0"><path d="M-10,-17 Q14,-26 30,-16 Q40,-4 34,10 Q20,24 -8,16 Q-18,0 -10,-17Z" fill="${sk}" ${L}/><path d="M12,-4 Q24,-2 33,-4 M10,8 Q20,10 30,8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
    <g id="${id}_${n}p" opacity="0"><path d="M20,-14 L62,-12 Q72,-5 62,2 L24,4Z" fill="${sk}" ${L}/><path d="M-10,-17 Q12,-22 26,-14 Q34,2 24,15 Q6,20 -10,16 Q-18,0 -10,-17Z" fill="${sk}" ${L}/></g></g>`;
  const shoe = (id, n, c) => `<g id="${id}_${n}"><path d="M-26,${ANK} Q-34,2 -20,-14 Q2,-22 18,-10 Q26,8 52,14 Q66,20 62,${ANK}Z" fill="${c}" ${L}/><path d="M-27,${ANK - 9} H63" stroke="${INK}" stroke-width="4"/></g>`;
  function make(id, k, s = .95) {
    actors[id] = new Actor(id, k, s); const P = (n, c) => `<path id="${id}_${n}" fill="${c}" ${L}/>`, h = HAIR[k.hairStyle](k.hair);
    return `<g id="${id}_vis"><g id="${id}_pos">${P("aB", k.shirtD)}${hand(id, "hB", k.skin)}
      ${shoe(id, "sB", k.shoes)}${P("lB", k.pantsD)}${shoe(id, "sF", k.shoes)}${P("lF", k.pants)}<g id="${id}_pv"><ellipse cx="0" cy="-4" rx="58" ry="40" fill="${k.pants}" ${L}/></g>
      ${P("nk", k.skin)}${P("to", k.shirt)}${k.apron ? P("ap", k.apron) : ""}
      ${k.bag ? `<path id="${id}_st" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path id="${id}_st2" fill="none" stroke="${k.bag}" stroke-width="10" stroke-linecap="round"/><g id="${id}_bg"><path d="M-34,-4 H36 Q42,-4 42,6 L38,54 Q36,64 24,64 H-22 Q-34,64 -36,54 L-40,6 Q-40,-4 -34,-4Z" fill="${k.bag}" ${L}/><path d="M-39,8 Q0,42 41,8" fill="none" ${L}/></g>` : ""}
      <g id="${id}_hd"><g transform="translate(0 -76)"><g id="${id}_hb">${h[0]}</g><ellipse cx="6" cy="0" rx="64" ry="74" fill="${k.skin}" ${L}/><path d="M66,-10 q30,18 1,30" fill="${k.skin}" ${L}/>
        <g id="${id}_eye"><ellipse cx="38" cy="-8" rx="6.5" ry="8.5" fill="${INK}"/></g><path id="${id}_brow" d="M26,-28 q12,-9 25,-2" stroke="${k.hair}" stroke-width="6" fill="none" stroke-linecap="round"/><path id="${id}_mouth" d="M28,36 q14,13 30,0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="22" cy="20" r="12" fill="#b9573a" opacity=".28"/>${h[1]}<ellipse cx="-12" cy="8" rx="11" ry="15" fill="${k.skin}" ${L}/></g></g>
      ${P("aF", k.shirtD)}<g id="${id}_pF">${k.prop || ""}</g>${hand(id, "hF", k.skin)}</g></g>`;
  }
  const on = []; // [id, from, to] : draw only while on stage
  window.RIG = { make, Actor, actor: (id) => actors[id], actors, BASE, stages: on, stage(id, a, b) { on.push([id, a, b]); },
    /* one linear tween drives every body: the setter runs on any seek */
    attach(tl, total) { Object.values(actors).forEach(a => a.done()); const draw = (t) => Object.values(actors).forEach((a) => { const o = on.some(([id, f, e]) => id === a.id && t >= f - .005 && t < e + .005); if (o) a.draw(t); if (o !== a.shown) { a.shown = o; document.getElementById(a.id + "_vis").setAttribute("display", o ? "inline" : "none"); } }); let cur = -1; const o = { get t() { return cur; }, set t(v) { cur = v; draw(v); } }; draw(0); tl.fromTo(o, { t: 0 }, { t: total, duration: total, ease: "none", immediateRender: false }, 0); } };
})();
