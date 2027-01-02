/* Variant C: direction. Poses, gestures (they end where the next one can start) and the director.
   All positions of hands and feet are in the actor's own units: [forward, up is negative], origin on the floor. */
(function () {
  const K = window.KIT, R = window.RIG, A = R.Actor.prototype;
  const POSE = {
    EASY: { hip: [0, -417], pel: -2, sp: -1, ch: 2, hd: 0, fF: [26, 0, 0], fB: [-26, 0, 0], hF: ["s", 0, 0], hB: ["s", 0, 0], wF: 0, wB: 0, tilt: 0, sh: 0 },
    COUNTER: { hip: [-4, -414], pel: 4, sp: 5, ch: 9, hd: 2, fF: [30, 0, 0], fB: [-34, 0, 0], hF: ["g", 176, -490], hB: ["g", 150, -488], wF: -25, wB: -20, tilt: 0, sh: 0 },
    AT_MOUTH: { hF: ["b", 92, -56], wF: 0, tilt: -30, hd: -9, ch: -3, sp: 0 },
    CHEST: { hF: ["b", 128, 34], wF: -12, tilt: 0 },
    CARRY: { hF: ["b", 156, 66], wF: -18, hB: ["s", 0, 0], sp: -2, ch: -2, hd: 1, tilt: 0 },
    READY: { hip: [95, -416], pel: 0, sp: 2, ch: 4, hd: 2, fF: [116, 0, 0], fB: [72, 0, 0], hF: ["s", 0, 0], hB: ["s", 0, 0], wF: 0, wB: 0, tilt: 0, sh: 0 },
    SEAT: { hip: [0, -262], pel: -5, sp: -2, ch: 5, hd: 1, fF: [176, 0, 0], fB: [138, 0, 0], hF: ["g", 190, -374], hB: ["g", 168, -372], wF: -22, wB: -18, tilt: 0, sh: 0 },
    TIRED: { sp: 7, ch: 13, hd: 9, sh: -6 },
  };
  const P = (...a) => Object.assign({}, ...a.map(x => typeof x === "string" ? POSE[x] : x));

  Object.assign(A, {
    /* a cut: be there, facing dir, in this pose (names of POSE and/or channels) */
    at(t, x, dir, ...pose) { return this.put(t, x, dir).cut(t, P(...(pose.length ? pose : ["EASY"]))); },
    pose(t, d, ...pose) { return this.key(t, d, P(...pose)); },
    nod(t, n = 1, d = 9, base = 0) { for (let i = 0; i < n; i++) this.key(t + i * .36, .17, { hd: base + d }, "sine.out").key(t + i * .36 + .17, .19, { hd: base }, "sine.inOut"); return this; },
    /* from READY (in front of the chair, same x as the seat) to SEAT: 1.25 s */
    sit(t) { return this.key(t, .3, { hip: [70, -392], pel: 16, sp: 22, ch: 30, hd: 12, hB: ["b", 60, 190], hF: ["b", 90, 170] }, "sine.inOut")
      .key(t + .22, .48, { hip: [0, -254], pel: 2, sp: 18, ch: 24, hd: 4, fF: [176, 0, 0], fB: [138, 0, 0] }, "sine.inOut").key(t + .66, .24, { hip: [0, -267], pel: -6, sp: 4, ch: 8 }, "sine.inOut")
      .key(t + .84, .4, { hip: [0, -262], pel: -5, sp: -3, ch: 4, hd: 0 }, "sine.inOut").key(t + .7, .5, { hF: POSE.SEAT.hF, hB: POSE.SEAT.hB, wF: -22, wB: -18 }, "sine.inOut"); },
    /* hand to a point of the ground plane, closes on it; swaps the thing on the table (off) with the one in the hand (on) */
    take(t, x, y, on, off, d = .42) { const k = Math.max(0, (x - 176) / 70); this.key(t, d, { hF: ["g", x, y], sp: 6 + 9 * k, ch: 10 + 12 * k, hd: 4 + 4 * k, tilt: 0 }, "power2.inOut").hand(t + d, "grip"); if (on) K.show(on, t + d + .04); if (off) K.show(off, t + d + .04, false); return this; },
    drop(t, x, y, off, on, d = .42) { this.take(t, x, y, null, null, d).hand(t + d + .06, "open"); if (off) K.show(off, t + d + .04, false); if (on) K.show(on, t + d + .04); return this; },
    /* brings what the hand holds to the mouth, tips it, back to the chest: 1.7 s */
    sip(t) { return this.key(t, .6, P("AT_MOUTH"), "power2.inOut").key(t + .62, .5, { tilt: -48, hd: -15, ch: -6 }).key(t + 1.2, .5, P("CHEST", { hd: 2, ch: 3 })); },
    bite(t) { return this.key(t, .5, P("AT_MOUTH", { tilt: -10, hd: 2, ch: 4 }), "power2.inOut").nod(t + .55, 2, 5, 2).key(t + 1.15, .5, P("CHEST", { hd: 2, ch: 3 })); },
    point(t, x = 212, y = -92) { return this.key(t, .36, { hF: ["b", 104, 40], sp: -3, ch: -4, hd: -2 }, "sine.inOut").hand(t + .2, "point").key(t + .36, .4, { hF: ["b", x, y], wF: 0, sp: 4, ch: 8, hd: -7 }, "back.out(1.4)"); },
    wave(t, n = 2) { this.hand(t, "open").key(t, .4, { hF: ["b", 120, -110], wF: -30, hd: -5 }, "sine.inOut"); for (let i = 0; i < n; i++) this.key(t + .4 + i * .36, .18, { hF: ["b", 150, -104], wF: -10 }).key(t + .58 + i * .36, .18, { hF: ["b", 112, -112], wF: -36 }); return this; },
    shrug(t) { return this.key(t, .5, { hF: ["b", 176, 40], wF: -38, hB: ["b", 140, 80], wB: -30, sh: 15, hd: -5, sp: 4, ch: 7 }, "sine.inOut").key(t + .8, .5, { sh: 0, hd: 0 }); },
    down(t, d = .45) { return this.hand(t, "open").key(t, d, { hF: ["s", 0, 0], hB: ["s", 0, 0], wF: 0, wB: 0, sh: 0, tilt: 0 }); },
    think(t) { return this.key(t, .34, { hF: ["b", 150, 70] }, "sine.inOut").key(t + .22, .5, { hF: ["b", 76, -58], wF: 15, sp: 5, ch: 9, hd: -8 }, "sine.inOut"); },
    look(t, hd, d = .4) { return this.key(t, d, { hd, ch: -hd * -.2 }); },
    surprise(t) { return this.key(t, .24, { sp: -8, ch: -10, hd: -6, sh: 14 }, "sine.out").key(t + .3, .45, { sp: 2, ch: 5, hd: 2, sh: 3 }); },
    laugh(t, n = 3) { this.key(t, .25, { hd: -9, ch: -4 }); for (let i = 0; i < n; i++) this.key(t + .2 + i * .24, .12, { sh: 11 }).key(t + .32 + i * .24, .12, { sh: 0 }); return this.key(t + .3 + n * .24, .35, { hd: 0, ch: 4 }); },
    /* talking with the front hand, the Italian way; ends with the hand at the chest */
    talk(t, d = 1.6) { const n = Math.max(1, Math.round(d / .55)); this.hand(t, "open"); for (let i = 0; i < n; i++) this.key(t + i * .55, .5, i % 2 ? { hF: ["b", 118, 20], wF: -20, hd: -3, ch: 4 } : { hF: ["b", 156, -22], wF: -48, hd: 5, ch: 8 }, "sine.inOut"); return this; },
    /* body at the counter, hands on it */
    counter(t, d = .5) { return this.key(t, d, P("COUNTER")); },
    /* bends forward and lowers the tray (id "tray", cup "<tray>C") on a table; then the cup on the table shows: 1.3 s */
    serve(t, tray, cupId) { this.key(t, .42, { hip: [-14, -404], pel: 10, sp: 17, ch: 25, hd: 12, hF: ["g", 190, -452], hB: ["g", 200, -500] }, "power2.inOut").hand(t + .18, "open"); K.show(tray + "C", t + .44, false); K.show(cupId, t + .44); K.from(cupId, { y: -112 }, { y: 0 }, t + .44, .28, "sine.inOut");
      return this.key(t + .44, .28, { hB: ["g", 206, -398], sp: 20, ch: 29 }).key(t + .78, .5, P("EASY", "CARRY", { hd: 6 })); },
  });

  /* camera: [x, zoom] keeps the floor at the same height; [x, y, zoom] is free */
  const Z = (c) => c.length === 3 ? c : [c[0], 1300 - 130 / c[1], c[1]];
  const start = (tl, TM, pills) => {
    K.begin(tl); const B = Object.fromEntries(TM.beats.map(b => [b.id, b])), n = TM.beats.length, tr = (h) => h * 30;
    const need = (id) => { if (!B[id]) throw new Error("no beat " + id); return B[id]; };
    return { K, R, POSE, P, total: TM.total, beats: TM.beats,
      t: (beat, line = 0, d = 0) => need(beat).lines[line].t + d, s: (beat) => need(beat).start,
      hide: (...ids) => ids.forEach(i => gsap.set(document.getElementById(i), { opacity: 0 })),
      /* scene n is on stage from a to b */
      scene(i, a, b) { const e = document.getElementById("sc" + i); if (a <= 0) gsap.set(e, { autoAlpha: 1 }); else tl.set(e, { autoAlpha: 1 }, a); if (b) tl.set(e, { autoAlpha: 0 }, b); K.steamAll("sc" + i, a, Math.min(b || TM.total, TM.total) - .1); },
      on: (id, a, b) => { R.stage(id, a, b === undefined ? TM.total : b); return R.actor(id); },
      set: (i, c) => K.camSet("cam" + i, Z(c)), cam: (i, from, to, t, d, ease = "sine.inOut") => K.cam("cam" + i, Z(from), Z(to), t, d, ease),
      wipe: (...ts) => ts.forEach(t => tl.fromTo("#wipe", { x: 1500 }, { x: -1900, duration: .5, ease: "power1.inOut", immediateRender: false }, t - .25)),
      pill(text, a, b) { const e = pills(text); tl.fromTo(e, { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: .35, ease: "back.out(1.8)", immediateRender: false }, a + .2); tl.set(e, { opacity: 0 }, b); },
      fade: (id, a, b, t, d = .6) => K.from(id, { opacity: a }, { opacity: b }, t, d, "none"),
      /* clock hands: hours as numbers, 8.5 = half past eight; d = 0 sets them */
      clock(id, from, to, t, d = 0, ease = "power1.inOut") { [["_h", tr], ["_m", h => h * 360]].forEach(([k, f]) => { const e = document.getElementById(id + k); if (!d) { (t <= 0 ? gsap : tl).set(e, { rotation: f(to), svgOrigin: "0 0" }, t <= 0 ? undefined : t); } else tl.fromTo(e, { rotation: f(from), svgOrigin: "0 0" }, { rotation: f(to), svgOrigin: "0 0", duration: d, ease, immediateRender: false }, t); }); },
      pigeons: (ids, a, b) => ids.forEach((id, i) => { for (let t = a + i * .31; t < b - .4; t += .95) tl.fromTo("#" + id, { rotation: 0, svgOrigin: "0 0" }, { rotation: 16, duration: .14, svgOrigin: "0 0", yoyo: true, repeat: 1, immediateRender: false }, t); }),
      finish: () => R.attach(tl, TM.total) };
  };
  window.STAGE = { POSE, P, start };
})();
