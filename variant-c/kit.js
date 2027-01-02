/* Variant C "Scene": drawing and animation kit.
   Everything is drawn in code (SVG) and animated with one paused GSAP timeline,
   so HyperFrames can render any frame. A post's animation only calls this kit. */
(function () {
  const C = {
    ink: "#2f2520", espresso: "#3b312b", roast: "#684f36", crema: "#b39977", hazel: "#EFD6B4", hazel2: "#E4C49B",
    paper: "#F7F1E8", terra: "#b9573a", terraD: "#96432b", olive: "#6d7350", oliveD: "#545a3d", sky: "#dfe3d8",
    skin: "#e2ab83", skinB: "#a66b45", white: "#fffaf2", coffee: "#4a2b1a", gold: "#d79a3c", wood: "#8a5f3c", woodD: "#6d4829",
  };
  const L = `stroke="${"#2f2520"}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const r = (n) => Math.round(n * 100) / 100;

  /* ---------- props (origin = bottom centre) ---------- */
  const g = (x, y, s, inner, id) => `<g transform="translate(${x} ${y}) scale(${s})"><g${id ? ` id="${id}"` : ""}>${inner}</g></g>`;
  const steam = (cls = "") => [-20, 4, 26].map((x, i) =>
    `<path class="steam ${cls}" data-k="${i}" d="M${x},-84 q-16,-26 0,-50 q16,-24 0,-50 q-12,-20 2,-40" fill="none" stroke="${C.white}" stroke-width="8" stroke-linecap="round" opacity="0"/>`).join("");
  const cup = (o = {}) => `${o.steam === false ? "" : steam()}
    <ellipse cx="0" cy="-4" rx="80" ry="13" fill="${C.white}" ${L}/>
    <path d="M40,-58 q40,-6 34,22 q-6,24 -42,18" fill="none" stroke="${C.ink}" stroke-width="20"/><path d="M40,-58 q40,-6 34,22 q-6,24 -42,18" fill="none" stroke="${C.white}" stroke-width="10"/>
    <path d="M-48,-72 L48,-72 Q48,-14 20,-6 L-20,-6 Q-48,-14 -48,-72Z" fill="${C.white}" ${L}/>
    <path d="M14,-72 L48,-72 Q48,-14 20,-6 L2,-6 Q20,-22 14,-72Z" fill="#e6d8c3"/>
    <ellipse cx="0" cy="-72" rx="48" ry="11" fill="#efe3d1" ${L}/><ellipse cx="0" cy="-71" rx="41" ry="8" fill="${o.milk ? C.hazel2 : C.coffee}"/>
    ${o.milk ? `<path d="M-14,-72 q14,-7 28,0 q-14,8 -28,0Z" fill="${C.white}"/>` : `<ellipse cx="-8" cy="-72" rx="22" ry="3.4" fill="#a8703c"/>`}`;
  const cornetto = () => `<path d="M-74,0 Q-84,-58 -22,-72 Q36,-84 70,-34 Q84,-12 72,0 Q50,-22 18,-20 Q-34,-18 -74,0Z" fill="${C.gold}"/>
    <path d="M-46,-54 Q-40,-28 -50,-12 M-14,-73 Q-4,-44 -12,-19 M24,-72 Q28,-46 22,-20 M54,-50 Q50,-32 46,-16" stroke="#a96e22" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const coin = () => `<rect x="-62" y="-28" width="124" height="28" rx="9" fill="${C.gold}" ${L}/><rect x="-62" y="-28" width="124" height="8" rx="4" fill="#edbd68"/>
    <path d="M-40,-15 v11 M-20,-15 v11 M0,-15 v11 M20,-15 v11 M40,-15 v11" stroke="#a96e22" stroke-width="4"/>`;
  const table = (h = 330, w = 300) => `<rect x="-9" y="${-h}" width="18" height="${h}" fill="${C.ink}"/><path d="M-80,0 Q0,-44 80,0" fill="none" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/>
    <rect x="${-w / 2}" y="${-h - 4}" width="${w}" height="24" rx="12" fill="${C.wood}" ${L}/>`;
  const chair = (col = C.olive) => `<path d="M-62,0 L-50,-215 M66,0 L52,-215" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/><path d="M-52,-215 Q-78,-380 -96,-500" fill="none" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/>
    <path d="M-62,-300 Q-84,-400 -94,-490" stroke="${C.ink}" stroke-width="42" stroke-linecap="round" fill="none"/><path d="M-62,-300 Q-84,-400 -94,-490" stroke="${col}" stroke-width="32" stroke-linecap="round" fill="none"/><rect x="-72" y="-232" width="146" height="26" rx="12" fill="${col}" ${L}/>`;
  const counter = (w, h) => `<rect x="0" y="${-h}" width="${w}" height="${h}" fill="${C.wood}" ${L}/>${Array.from({ length: Math.floor(w / 92) }, (_, i) => `<rect x="${i * 92 + 14}" y="${-h + 62}" width="70" height="${h - 92}" rx="6" fill="${C.woodD}"/>`).join("")}
    <rect x="0" y="-26" width="${w}" height="26" fill="${C.ink}"/><rect x="-16" y="${-h - 6}" width="${w + 32}" height="34" rx="8" fill="${C.white}" ${L}/>`;
  const machine = () => `<rect x="-170" y="-40" width="340" height="40" rx="8" fill="${C.ink}"/><rect x="-160" y="-250" width="320" height="130" rx="22" fill="${C.terra}" ${L}/><rect x="-160" y="-160" width="320" height="40" rx="10" fill="${C.terraD}"/>
    <rect x="-140" y="-120" width="280" height="84" fill="#5a4a40" ${L}/><circle cx="-105" cy="-205" r="20" fill="${C.white}"/><path d="M-105,-205 l9,-11" stroke="${C.terraD}" stroke-width="5"/>
    ${[-62, 62].map(x => `<rect x="${x - 34}" y="-126" width="68" height="20" rx="6" fill="#cfc4b5"/><rect x="${x - 8}" y="-110" width="72" height="12" rx="6" fill="${C.ink}"/>`).join("")}
    ${[-90, -40, 10, 60, 105].map(x => `<path d="M${x - 17},-286 h34 l-5,34 h-24z" fill="${C.white}" stroke="${C.ink}" stroke-width="4"/>`).join("")}<rect x="-150" y="-254" width="300" height="8" fill="${C.ink}"/>`;
  const tag = (id, txt, txt2) => `<path d="M0,-92 V-6" stroke="${C.ink}" stroke-width="5"/><g id="${id}"><path d="M-62,10 L0,-22 L62,10 V128 Q62,140 50,140 H-50 Q-62,140 -62,128Z" fill="${C.white}" ${L}/><path d="M-62,10 L0,-22 L62,10 V22 L0,-10 L-62,22Z" fill="${C.terra}"/><circle cx="0" cy="8" r="8" fill="${C.ink}"/>
    <text id="${id}_a" x="0" y="104" text-anchor="middle" class="ser" font-size="84" fill="${C.espresso}">${txt}</text>${txt2 ? `<text id="${id}_b" x="0" y="102" text-anchor="middle" class="ser" font-size="74" letter-spacing="-4" fill="${C.terra}" opacity="0">${txt2}</text>` : ""}</g>`;
  const calendar = (id, label) => `<g id="${id}"><rect x="-210" y="-230" width="420" height="470" rx="26" fill="#d9c5a4"/><rect x="-220" y="-240" width="440" height="470" rx="26" fill="${C.white}" ${L}/><path d="M-220,-130 V-214 Q-220,-240 -194,-240 H194 Q220,-240 220,-214 V-130Z" fill="${C.terra}"/>
    ${[-110, 110].map(x => `<rect x="${x - 12}" y="-278" width="24" height="76" rx="12" fill="${C.ink}"/>`).join("")}<text id="${id}_t" x="0" y="110" text-anchor="middle" class="ser" font-size="172" letter-spacing="-6" fill="${C.espresso}">${label}</text></g>`;
  const page = (id, label) => `<g id="${id}"><path d="M-220,-130 H220 V204 Q220,230 194,230 H-194 Q-220,230 -220,204Z" fill="${C.white}" ${L}/><text x="0" y="110" text-anchor="middle" class="ser" font-size="172" letter-spacing="-6" fill="${C.espresso}">${label}</text></g>`;
  const pigeon = () => `<path d="M-46,-26 Q-20,-58 18,-48 Q30,-78 48,-70 Q60,-62 52,-44 Q40,-8 0,-10 Q-30,-8 -72,-22Z" fill="#8b8a84"/><path d="M52,-62 l16,6 l-15,4z" fill="${C.gold}"/><circle cx="46" cy="-62" r="4" fill="${C.ink}"/><path d="M-6,-10 v12 M10,-10 v12" stroke="${C.terra}" stroke-width="5"/><path d="M-40,-28 Q-10,-46 14,-34 Q0,-18 -40,-20Z" fill="#6f6e69"/>`;

  /* ---------- people ---------- */
  const HAIR = {
    bob: (c) => `<path d="M-58,74 Q-108,-92 6,-96 Q76,-94 70,-34 Q34,-58 2,-44 Q-4,16 -14,74Z" fill="${c}" ${L}/>`,
    short: (c) => `<path d="M-66,18 Q-92,-94 6,-96 Q72,-94 68,-40 Q34,-56 -2,-46 Q-14,-20 -20,8 Q-40,34 -60,40Z" fill="${c}" ${L}/>`,
    bun: (c) => `<circle cx="-62" cy="-78" r="36" fill="${c}" ${L}/><path d="M-62,30 Q-94,-92 6,-94 Q74,-92 68,-38 Q24,-62 -8,-40 Q-20,0 -32,32Z" fill="${c}" ${L}/>`,
  };
  const PO = {
    stand: { hip: [0, -420], lean: 0, kF: [14, -215], fF: [26, -14], kB: [-12, -215], fB: [-28, -14], eF: [24, -150], hF: [52, -36], eB: [-20, -150], hB: [0, -36], head: 0 },
    sit: { hip: [0, -258], lean: -3, kF: [196, -262], fF: [206, -14], kB: [176, -250], fB: [140, -14], eF: [60, -150], hF: [176, -96], eB: [40, -150], hB: [140, -84], head: 0 },
  };
  const pose = (base, over) => Object.assign({}, PO[base] || base, over || {});
  const legD = (h, k, f) => `M${h[0]},${h[1]} L${k[0]},${k[1]} L${f[0]},${f[1] - 10}`;
  const armD = (e, h) => `M0,-262 L${e[0]},${e[1]} L${h[0]},${h[1]}`;
  function person(id, o) {
    const sk = o.skin || C.skin, sh = o.shirt, sd = o.shirtD || sh, pa = o.pants || C.espresso;
    const shoe = (n) => `<path id="${id}_${n}" d="M-26,14 V-14 Q-10,-26 14,-16 Q46,-8 54,14Z" fill="${o.shoes || C.ink}" ${L}/>`;
    return `<g id="${id}">
      <g id="${id}_ub"><path id="${id}_aBo" fill="none" stroke="${C.ink}" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/><path id="${id}_aB" fill="none" stroke="${sd}" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><circle id="${id}_hB" r="26" fill="${sk}" ${L}/><g id="${id}_propB">${o.propB || ""}</g></g>
      <path id="${id}_lBo" fill="none" stroke="${C.ink}" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"/><path id="${id}_lB" fill="none" stroke="${o.pantsD || "#2a211c"}" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/>${shoe("sB")}
      <path id="${id}_lFo" fill="none" stroke="${C.ink}" stroke-width="70" stroke-linecap="round" stroke-linejoin="round"/><path id="${id}_lF" fill="none" stroke="${pa}" stroke-width="60" stroke-linecap="round" stroke-linejoin="round"/>${shoe("sF")}
      <g id="${id}_uf"><path d="M-16,-290 h36 v-60 h-36z" fill="${sk}" ${L}/><path d="M-66,-270 Q-52,-312 0,-312 Q56,-312 68,-266 Q84,-140 62,20 Q0,36 -58,20 Q-82,-140 -66,-270Z" fill="${sh}" ${L}/>
        ${o.apron ? `<path d="M-6,-230 H66 Q78,-120 62,20 L54,150 Q0,166 -60,146 L-58,10 Q-16,-20 -6,-230Z" fill="${o.apron}" ${L}/>` : ""}
        <g id="${id}_hd">${o.hairBack || ""}<ellipse cx="6" cy="0" rx="64" ry="74" fill="${sk}" ${L}/><path d="M66,-10 q30,18 1,30" fill="${sk}" ${L}/>
          <g id="${id}_eye"><ellipse cx="38" cy="-8" rx="6.5" ry="8" fill="${C.ink}"/></g><path id="${id}_brow" d="M26,-28 q12,-9 25,-2" stroke="${o.hair}" stroke-width="6" fill="none" stroke-linecap="round"/>
          <path id="${id}_mouth" d="M28,36 q14,13 30,0" stroke="${C.ink}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="22" cy="20" r="12" fill="${C.terra}" opacity=".28"/>
          ${o.moustache ? `<path d="M30,26 q18,-12 42,2 q-20,14 -42,-2z" fill="${o.hair}"/>` : ""}${HAIR[o.hairStyle](o.hair)}<ellipse cx="-12" cy="8" rx="11" ry="15" fill="${sk}"/></g>
        ${o.bag ? `<path d="M-52,-300 Q10,-200 52,-30" fill="none" stroke="${C.ink}" stroke-width="20"/><path d="M-52,-300 Q10,-200 52,-30" fill="none" stroke="${C.gold}" stroke-width="11"/>` : ""}<path id="${id}_aFo" fill="none" stroke="${C.ink}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path id="${id}_aF" fill="none" stroke="${sd}" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/><g id="${id}_propF">${o.propF || ""}</g><circle id="${id}_hF" r="27" fill="${sk}" ${L}/></g></g>`;
  }

  /* ---------- animation helpers ---------- */
  let tl; const state = {};
  const E = (id) => { const e = document.getElementById(id); if (!e) throw new Error("no element " + id); return e; };
  function parts(id, p) {
    return [[`${id}_lFo`, { attr: { d: legD(p.hip, p.kF, p.fF) } }], [`${id}_lBo`, { attr: { d: legD(p.hip, p.kB, p.fB) } }], [`${id}_aFo`, { attr: { d: armD(p.eF, p.hF) } }], [`${id}_aBo`, { attr: { d: armD(p.eB, p.hB) } }], [`${id}_lF`, { attr: { d: legD(p.hip, p.kF, p.fF) } }], [`${id}_lB`, { attr: { d: legD(p.hip, p.kB, p.fB) } }],
      [`${id}_sF`, { x: p.fF[0], y: p.fF[1] }], [`${id}_sB`, { x: p.fB[0], y: p.fB[1] }],
      [`${id}_aF`, { attr: { d: armD(p.eF, p.hF) } }], [`${id}_aB`, { attr: { d: armD(p.eB, p.hB) } }],
      [`${id}_hF`, { x: p.hF[0], y: p.hF[1] }], [`${id}_hB`, { x: p.hB[0], y: p.hB[1] }], [`${id}_propF`, { x: p.hF[0], y: p.hF[1] }], [`${id}_propB`, { x: p.hB[0], y: p.hB[1] }],
      [`${id}_uf`, { x: p.hip[0], y: p.hip[1], rotation: p.lean, svgOrigin: "0 0" }], [`${id}_ub`, { x: p.hip[0], y: p.hip[1], rotation: p.lean, svgOrigin: "0 0" }],
      [`${id}_hd`, { x: 12, y: -398, rotation: p.head, svgOrigin: "0 40" }]];
  }
  const A = {
    C, r, g, steam, cup, cornetto, coin, table, chair, counter, machine, tag, calendar, page, pigeon, person, pose, PO,
    begin(t) { tl = t; },
    setPose(id, p) { state[id] = p; parts(id, p).forEach(([e, v]) => gsap.set(E(e), v)); },
    to(id, p, t, dur, ease = "power2.inOut") {
      const from = parts(id, state[id]), to = parts(id, p); state[id] = p;
      to.forEach(([e, v], i) => tl.fromTo(E(e), Object.assign({}, from[i][1]), Object.assign({ duration: dur, ease, immediateRender: false }, v), t));
    },
    /* an actor lives in <g id=X_pos><g id=X_dir>…: position and facing in world units */
    actor: (id, o, s = .95) => `<g id="${id}_pos"><g id="${id}_dir"><g transform="scale(${s})">${person(id, o)}</g></g></g>`,
    put(id, x, dir, t) { const v = { x, y: 1300 }; if (t == null) { gsap.set(E(id + "_pos"), v); gsap.set(E(id + "_dir"), { scaleX: dir, svgOrigin: "0 0" }); } else { tl.set(E(id + "_pos"), v, t); tl.set(E(id + "_dir"), { scaleX: dir, svgOrigin: "0 0" }, t); } A.X[id] = x; },
    X: {},
    jump(id, p, t) { state[id] = p; parts(id, p).forEach(([e, v]) => tl.set(E(e), v, t)); },
    go(id, x1, t, dur, steps) { tl.set(E(id + "_dir"), { scaleX: x1 > A.X[id] ? 1 : -1, svgOrigin: "0 0" }, t); A.walk(id, A.X[id], x1, t, dur, steps, {}, E(id + "_pos")); A.X[id] = x1; },
    mood(id, m, t) { const b = { happy: ["M26,-28 q12,-9 25,-2", "M28,36 q14,13 30,0"], worried: ["M26,-26 q12,-12 25,-14", "M30,42 q12,-10 26,0"], wow: ["M26,-36 q12,-9 25,-2", "M36,36 q8,12 16,0"] }[m]; tl.set(E(id + "_brow"), { attr: { d: b[0] } }, t); tl.set(E(id + "_mouth"), { attr: { d: b[1] } }, t); },
    walk(id, x0, x1, t, dur, steps, hold = {}, node) {
      const el = node || E(id), base = state[id], n = steps, d = dur / n;
      tl.fromTo(el, { x: x0 }, { x: x1, duration: dur, ease: "none", immediateRender: false }, t);
      for (let i = 0; i < n; i++) {
        const s = i % 2 ? -1 : 1;
        const a = { kF: [14 + 62 * s, -222], fF: [95 * s, s > 0 ? -14 : -46], kB: [14 - 62 * s, -222], fB: [-95 * s, s > 0 ? -46 : -14], hip: [0, -412] };
        const mid = { kF: [34, -222], fF: [6, s > 0 ? -60 : -14], kB: [34, -222], fB: [6, s > 0 ? -14 : -60], hip: [0, -424] };
        A.to(id, pose(base, Object.assign({}, mid, hold)), t + i * d, d / 2, "sine.in"); A.to(id, pose(base, Object.assign({}, a, hold)), t + (i + .5) * d, d / 2, "sine.out");
      }
      A.to(id, base, t + dur, .25);
    },
    /* camera: [x, y, zoom] = the world point in the middle of the frame (an attribute, so zooming never drifts) */
    camT: (c) => `translate(${r(540 - c[0] * c[2])} ${r(960 - c[1] * c[2])}) scale(${c[2]})`,
    camSet(id, c) { E(id).setAttribute("transform", A.camT(c)); },
    cam(id, f, to, t, dur, ease = "power2.inOut") {
      tl.fromTo(E(id), { attr: { transform: A.camT(f) } }, { attr: { transform: A.camT(to) }, duration: dur, ease, immediateRender: false }, t);
    },
    from(id, a, b, t, dur, ease = "power2.out") { tl.fromTo(E(id), a, Object.assign({ duration: dur, ease, immediateRender: false }, b), t); },
    show(id, t, on = true) { tl.set(E(id), { opacity: on ? 1 : 0 }, t); },
    flipTag(id, t) {
      tl.fromTo(E(id), { scaleX: 1, svgOrigin: "0 0" }, { scaleX: 0, duration: .16, ease: "power2.in", svgOrigin: "0 0", immediateRender: false }, t);
      tl.set(E(id + "_a"), { opacity: 0 }, t + .16); tl.set(E(id + "_b"), { opacity: 1 }, t + .16);
      tl.fromTo(E(id), { scaleX: 0 }, { scaleX: 1, duration: .45, ease: "back.out(2.4)", immediateRender: false }, t + .16);
    },
    swing(id, t, dur, a = 7) { const n = Math.max(1, Math.round(dur / .8)); for (let i = 0; i < n; i++) tl.fromTo(E(id), { rotation: (i % 2 ? a : -a) * (1 - i / n), svgOrigin: "0 -92" }, { rotation: (i % 2 ? -a : a) * (1 - (i + 1) / n), svgOrigin: "0 -92", duration: .8, ease: "sine.inOut", immediateRender: false }, t + i * .8); },
    steamAll(root, t0, t1) {
      document.querySelectorAll(`#${root} .steam`).forEach((el) => {
        const k = +el.dataset.k, d = 2.1;
        for (let t = t0 - k * .7; t < t1; t += d) {
          tl.fromTo(el, { opacity: 0, y: 26 }, { opacity: .75, y: 4, duration: d * .45, ease: "sine.out", immediateRender: false }, Math.max(t, 0));
          tl.fromTo(el, { opacity: .75, y: 4 }, { opacity: 0, y: -26, duration: d * .5, ease: "sine.in", immediateRender: false }, Math.max(t, 0) + d * .45);
        }
      });
    },
    blink(id, times) { times.forEach(t => { tl.set(E(id + "_eye"), { scaleY: .1, svgOrigin: "38 -8" }, t); tl.set(E(id + "_eye"), { scaleY: 1, svgOrigin: "38 -8" }, t + .12); }); },
  };
  gsap.config({ force3D: false }); gsap.defaults({ smoothOrigin: false });
  window.KIT = A;
})();
