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

  const plate = (inner = "", w = 92) => `<ellipse cx="0" cy="-6" rx="${w}" ry="13" fill="${C.white}" ${L}/><g transform="translate(0 -9)">${inner}</g>`;
  const pastry = (s = .8) => `<g transform="scale(${s})"><g fill="none" stroke="${C.ink}" stroke-width="10" stroke-linejoin="round"><path d="M-74,0 Q-84,-58 -22,-72 Q36,-84 70,-34 Q84,-12 72,0 Q50,-22 18,-20 Q-34,-18 -74,0Z"/></g>${cornetto()}</g>`;
  const panino = () => `<path d="M-78,-34 Q-76,-84 0,-86 Q76,-84 78,-34Z" fill="${C.gold}" ${L}/><path d="M-84,-34 q21,18 42,0 q21,18 42,0 q21,18 42,0 q21,18 42,0 v10 H-84z" fill="${C.olive}" ${L}/><rect x="-78" y="-26" width="156" height="26" rx="12" fill="#c98b35" ${L}/>`;
  const wine = (c = C.terra) => `<path d="M0,-62 V-6" stroke="${C.ink}" stroke-width="9"/><ellipse cx="0" cy="-5" rx="34" ry="8" fill="${C.white}" ${L}/><path d="M-36,-154 H36 Q44,-62 0,-62 Q-44,-62 -36,-154Z" fill="#f4efe4" ${L}/><path d="M-37,-118 H37 Q36,-67 0,-67 Q-36,-67 -37,-118Z" fill="${c}"/>`;
  const tumbler = (c = "#dd8a3c") => `<path d="M-32,-98 H32 L26,0 H-26Z" fill="#f4efe4" ${L}/><path d="M-29,-74 H29 L24,-5 H-24Z" fill="${c}"/><path d="M14,-74 L34,-130" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><rect x="-18" y="-66" width="20" height="20" rx="4" fill="#fff" opacity=".55"/>`;
  const olives = () => `<path d="M-46,-32 H46 Q40,0 0,0 Q-40,0 -46,-32Z" fill="${C.white}" ${L}/>${[-24, 0, 24].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? -44 : -38}" r="13" fill="${C.olive}" ${L}/>`).join("")}`;
  const moka = () => `<path d="M-52,0 L-44,-72 H44 L52,0Z" fill="#cfc8bc" ${L}/><rect x="-46" y="-88" width="92" height="18" rx="6" fill="#a8a196" ${L}/><path d="M-40,-88 L-54,-176 L-74,-186 L-48,-190 H48 L40,-88Z" fill="#dcd6ca" ${L}/><path d="M-50,-190 Q0,-226 50,-190Z" fill="#cfc8bc" ${L}/><circle cx="0" cy="-216" r="11" fill="${C.ink}"/><path d="M46,-178 h34 q14,2 12,16 l-10,56" fill="none" stroke="${C.ink}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  const receipt = () => `<path d="M-34,-92 H34 V0 l-11,-9 l-11,9 l-12,-9 l-11,9 l-12,-9 l-11,9Z" fill="${C.white}" ${L}/><path d="M-20,-72 H20 M-20,-56 H20 M-20,-40 H6" stroke="${C.crema}" stroke-width="5"/>`;
  const newspaper = () => `<path d="M-84,-120 L-4,-104 V6 L-84,-10Z" fill="${C.white}" ${L}/><path d="M76,-120 L-4,-104 V6 L76,-10Z" fill="#efe3d1" ${L}/><path d="M-70,-96 L-18,-86 M-70,-74 L-18,-64 M-70,-52 L-18,-42 M62,-96 L10,-86 M62,-74 L10,-64" stroke="${C.crema}" stroke-width="6"/>`;
  /* a phone with message bubbles: o.msgs = [[text, mine], ...]; each bubble has the id <id>_<n> */
  const phone = (id, o = {}) => `<rect x="-235" y="-430" width="470" height="860" rx="62" fill="${C.ink}"/><rect x="-208" y="-400" width="416" height="800" rx="40" fill="${C.paper}"/><path d="M-208,-300 V-360 Q-208,-400 -168,-400 H168 Q208,-400 208,-360 V-300Z" fill="${C.hazel}"/><text x="0" y="-330" text-anchor="middle" class="ser" font-size="52" fill="${C.espresso}">${o.name || ""}</text>
    ${(o.msgs || []).map(([t, mine], i) => { const ls = [].concat(t), w = Math.max(...ls.map(x => x.length)) * 23 + 64, h = ls.length * 58 + 44, x = mine ? 186 - w : -186, y = (o.ys || [-250, -60, 110])[i]; return `<g id="${id}_${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34" fill="${mine ? C.olive : C.white}" ${L}/>${ls.map((q, k) => `<text x="${x + w / 2}" y="${y + 66 + k * 58}" text-anchor="middle" class="ser" font-size="48" fill="${mine ? C.white : C.espresso}">${q}</text>`).join("")}</g>`; }).join("")}`;

  /* ---------- animation helpers ---------- */
  let tl;
  const E = (id) => { const e = document.getElementById(id); if (!e) throw new Error("no element " + id); return e; };
  const A = {
    C, r, g, steam, cup, cornetto, coin, table, chair, counter, machine, tag, calendar, page, pigeon, plate, pastry, panino, wine, tumbler, olives, moka, receipt, newspaper, phone,
    begin(t) { tl = t; },
    mood(id, m, t) { const b = { happy: ["M26,-28 q12,-9 25,-2", "M28,36 q14,13 30,0"], worried: ["M26,-26 q12,-12 25,-14", "M30,42 q12,-10 26,0"], wow: ["M26,-36 q12,-9 25,-2", "M36,36 q8,12 16,0"], calm: ["M26,-28 q12,-6 25,-1", "M30,37 q12,5 24,0"] }[m]; tl.set(E(id + "_brow"), { attr: { d: b[0] } }, t); tl.set(E(id + "_mouth"), { attr: { d: b[1] } }, t); },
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
      document.getElementById(root).querySelectorAll(".steam").forEach((el) => {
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
