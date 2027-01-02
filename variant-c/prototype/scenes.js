/* "The same espresso cost more on Tuesday": one story, one bar, two people. */
(function () {
  const K = window.KIT, R = window.RIG, actor = (id, o, k) => R.make(id, o, k), { C, g, cup, coin, table, chair, counter, machine, tag, calendar, page, pigeon, cam } = K;
  const SAM = { skin: C.skin, shirt: C.terra, shirtD: C.terraD, hair: "#33211a", hairStyle: "bob", pants: "#5b6a73", pantsD: "#465259", bag: C.gold, shoes: C.white };
  const ADA = { shirt: C.white, shirtD: "#eadfcd", hair: "#6b4528", hairStyle: "bun", apron: C.olive, skin: "#d99f74", pants: "#4a3d35", pantsD: "#3b302a", shoes: C.ink, tucked: 1 };
  const OLD = { shirt: "#8a7a66", shirtD: "#75664f", hair: "#4a3a2c", hairStyle: "short", pants: C.roast, pantsD: "#54402c", shoes: C.ink, skin: C.skin };
  const F = 1300, ST = `stroke="${C.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, FINE = `stroke="${C.roast}" stroke-width="3" stroke-linejoin="round" opacity=".9"`;
  const cupIn = `<g transform="translate(0 24) scale(.74)">${cup({ steam: false })}</g>`;
  const trayP = (id) => `<g id="${id}"><rect x="-125" y="-36" width="250" height="16" rx="8" fill="#b9ada0" ${ST}/><g id="${id}C"><g transform="translate(10 -36) scale(.86)">${cup({ steam: false })}</g></g></g>`;
  const shelf = (x, y, w) => `${Array.from({ length: Math.floor(w / 62) }, (_, i) => { const c = [C.olive, C.terra, C.gold, C.roast][(i * 3) % 4], h = 88 + (i * 37) % 46; return `<path d="M${x + 18 + i * 62},${y} v${-h + 30} q0,-10 10,-14 v-28 h16 v28 q10,4 10,14 v${h - 30}z" fill="${c}" ${FINE}/><rect x="${x + 21 + i * 62}" y="${y - h / 2}" width="30" height="22" fill="${C.white}" opacity=".85"/>`; }).join("")}<rect x="${x}" y="${y}" width="${w}" height="16" rx="4" fill="${C.wood}" ${FINE}/>`;
  const win = (x, y, w, h, c) => `<path d="M${x},${y + h} V${y + w / 2} Q${x},${y} ${x + w / 2},${y} Q${x + w},${y} ${x + w},${y + w / 2} V${y + h}Z" fill="${c || "#b7c4c0"}" ${FINE}/><path d="M${x + w / 2},${y} V${y + h} M${x},${y + h * .55} H${x + w}" stroke="${C.roast}" stroke-width="3" opacity=".7"/><rect x="${x - 10}" y="${y + h}" width="${w + 20}" height="12" fill="${C.paper}" ${FINE}/>`;
  const house = (x, w, top, col, n) => `<rect x="${x}" y="${top}" width="${w}" height="${F - top}" fill="${col}" ${FINE}/><path d="M${x - 16},${top} l16,-34 h${w} l16,34z" fill="${C.terra}" ${FINE}/>${Array.from({ length: n }, (_, k) => [0, 1, 2].map(j => top + 70 + j * 230 < F - 220 ? win(x + 46 + k * ((w - 92 - 80) / Math.max(1, n - 1)), top + 70 + j * 230, 80, 140) : "").join("")).join("")}`;
  const board = `<g id="lst"><rect x="-150" y="-230" width="300" height="460" rx="14" fill="${C.wood}" ${ST}/><rect x="-130" y="-210" width="260" height="420" rx="6" fill="#42362f" ${ST}/>
    <text x="0" y="-146" text-anchor="middle" class="ser" font-style="italic" font-size="54" fill="${C.hazel}">listino</text><path d="M-100,-118 H100" stroke="${C.crema}" stroke-width="3"/>
    <g id="hl1"><rect x="-118" y="-98" width="236" height="134" rx="12" fill="${C.olive}"/></g><g id="hl2"><rect x="-118" y="58" width="236" height="134" rx="12" fill="${C.terra}"/></g>
    <text x="-100" y="-48" class="ser" font-size="36" fill="${C.white}">al banco</text><g transform="translate(-62 20) scale(.44)">${cup({ steam: false })}</g><text x="96" y="16" text-anchor="end" class="ser" font-size="56" fill="${C.white}">€</text>
    <text x="-100" y="108" class="ser" font-size="36" fill="${C.white}">al tavolo</text><g transform="translate(-62 176) scale(.44)">${cup({ steam: false })}</g><text x="96" y="172" text-anchor="end" class="ser" font-size="56" letter-spacing="-3" fill="${C.white}">€€</text></g>`;
  const ticket = `<g id="bill"><path d="M-150,-230 H150 V220 l-25,-18 l-25,18 l-25,-18 l-25,18 l-25,-18 l-25,18 l-25,-18 l-25,18 l-25,-18 l-25,18 l-25,-18 l-25,18Z" fill="${C.white}" ${ST}/><text x="0" y="-158" text-anchor="middle" class="ser" font-style="italic" font-size="46" fill="${C.espresso}">il conto</text><path d="M-110,-130 H110 M-110,60 H110" stroke="${C.crema}" stroke-width="4" stroke-dasharray="10 9"/><g transform="translate(-50 26) scale(.95)">${cup({ steam: false })}</g><text x="110" y="8" text-anchor="end" class="ser" font-size="46" fill="${C.espresso}">×1</text><g id="billE"><text x="0" y="158" text-anchor="middle" class="ser" font-size="104" letter-spacing="-5" fill="${C.terra}">€€</text></g></g>`;

  const WORLD = `
    <rect x="-2200" y="-2600" width="6800" height="3900" fill="#e9dfcc"/><rect id="dusk" x="-2200" y="-2600" width="6800" height="3900" fill="url(#duskG)" opacity="0"/>
    <g id="sunG"><circle cx="2120" cy="560" r="96" fill="#ffdf9c" ${FINE}/></g>
    <path d="M2380,${F} V250 L2430,90 L2480,250 V${F}Z" fill="#d9bb92" ${FINE}/>
    ${house(1150, 330, 720, "#ecd0a3", 2)}${house(1480, 400, 800, "#e0ae88", 3)}${house(1880, 360, 700, "#efdcb6", 2)}${house(2500, 560, 740, "#e3bd94", 3)}
    <rect x="-2200" y="${F}" width="6800" height="2600" fill="#d9c09a"/>
    <rect x="-60" y="-900" width="1160" height="2200" fill="#dcb98b" ${FINE}/>
    <rect x="-20" y="230" width="1080" height="1070" fill="#f1dcba" ${FINE}/><rect x="-18" y="960" width="1076" height="340" fill="#e7c79c"/><path d="M-20,960 H1060" stroke="${C.roast}" stroke-width="5"/>
    <rect x="-60" y="${F}" width="1160" height="1600" fill="#c9a478"/>
    ${shelf(20, 560, 430)}${shelf(20, 710, 430)}
    <g transform="translate(600 400)"><circle r="68" fill="${C.white}" ${ST}/><g id="min"><path d="M0,0 V-46" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/></g><path d="M0,0 L26,16" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><circle r="7" fill="${C.terra}"/></g>
    <g transform="translate(890 640)">${board}</g>
    <path d="M1100,600 H1330 L1362,700 H1100Z" fill="${C.terra}" ${ST}/><path d="M1150,600 h46 l10,100 h-50z M1244,600 h42 l26,100 h-46z" fill="${C.white}"/><rect x="1060" y="230" width="42" height="1070" fill="#c99c68" ${ST}/>
    ${actor("ada", Object.assign({}, ADA, { prop: trayP("tray") }))}
    <g id="bar"><g transform="translate(-20 ${F})">${counter(560, 440)}</g>${g(80, F - 444, .8, machine())}</g>
    <g transform="translate(440 ${F - 446}) scale(.92)"><g id="cupC">${cup()}</g></g>
    ${[0, 1, 2].map(i => `<g transform="translate(${514 - i * 4} ${F - 446 - i * 13}) scale(.42)"><g id="pay${i}">${coin()}</g></g>`).join("")}
    <g transform="translate(1905 ${F}) scale(-.95 .95)">${chair(C.olive)}</g>
    ${actor("sam", Object.assign({}, SAM, { prop: `<g id="held">${cupIn}</g>` }))}
    <g transform="translate(1640 ${F})">${table(330, 280)}</g>
    <g transform="translate(1625 ${F - 336}) scale(.92)"><g id="cupT">${cup()}</g></g>
    ${[[1400, 1330, .8], [1500, 1345, .9], [2040, 1335, -.85]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})"><g id="pg_${i}">${pigeon()}</g></g>`).join("")}
    <g transform="translate(1560 620)"><g id="think"><circle cx="210" cy="190" r="12" fill="${C.white}" ${ST}/><circle cx="170" cy="146" r="20" fill="${C.white}" ${ST}/><path d="M-170,60 q-60,-20 -40,-80 q-20,-80 70,-90 q40,-60 120,-36 q90,-30 120,40 q80,10 64,90 q20,70 -70,80 q-60,40 -130,14 q-80,24 -134,-18z" fill="${C.white}" ${ST}/>
      <path d="M-150,10 Q-146,-30 -110,-34 Q-104,-92 -50,-92 Q4,-92 10,-34 Q46,-30 50,10 Q-50,34 -150,10Z" fill="${C.gold}" ${ST}/><path d="M-110,-34 Q-50,-16 10,-34" fill="none" stroke="${C.terra}" stroke-width="16"/><rect x="66" y="-44" width="104" height="74" rx="12" fill="${C.olive}" ${ST}/><circle cx="118" cy="-6" r="24" fill="${C.white}" ${ST}/><rect x="86" y="-60" width="30" height="16" fill="${C.ink}"/></g></g>
    <g transform="translate(1528 742) scale(.88)">${ticket}</g>`;

  const HOOK = `<rect x="-800" y="-800" width="2700" height="2100" fill="#f1dcba"/><rect x="-800" y="1060" width="2700" height="240" fill="${C.wood}" ${ST}/><rect x="-800" y="1040" width="2700" height="40" fill="${C.white}" ${ST}/>
    ${[["A", 285, "€", ""], ["B", 795, "€", "€€"]].map(([k, x, a, b]) => `<g transform="translate(${x} 1052) scale(2.35)">${cup()}</g><g transform="translate(${x} 470) scale(1.3)"><path d="M0,-700 V-50" stroke="${C.ink}" stroke-width="5"/><g id="hk${k}w">${tag("hk" + k, a, b)}</g></g>`).join("")}
    ${[["Mon", 285, C.olive], ["Tue", 795, C.terra]].map(([t, x, c]) => `<g transform="translate(${x} 1180)"><rect x="-90" y="-44" width="180" height="76" rx="38" fill="${c}" ${ST}/><text x="0" y="14" text-anchor="middle" class="ser" font-size="50" fill="${C.white}">${t}</text></g>`).join("")}`;

  const PAST = `<rect x="-800" y="-800" width="2700" height="2100" fill="${C.paper}"/><rect x="-800" y="${F}" width="2700" height="1500" fill="#dfc49a"/>
    <g id="hall"><g transform="translate(540 ${F})" fill="#eadcc4" stroke="${C.crema}" stroke-width="4"><rect x="-430" y="-620" width="860" height="620"/><rect x="-120" y="-820" width="240" height="220"/><path d="M-150,-820 L0,-910 L150,-820Z"/><path d="M0,-910 v-90" stroke-width="8"/><path d="M0,-1000 q40,-14 70,4 q30,14 50,0 v56 q-24,14 -50,0 q-30,-16 -70,-4z" fill="${C.terra}"/><circle cx="0" cy="-710" r="58" fill="${C.paper}"/><path d="M0,-710 v-36 M0,-710 l24,14" stroke-width="8" stroke-linecap="round"/>
      ${[-360, -220, 140, 280].map(x => `<path d="M${x},-330 v-130 q40,-50 80,0 v130z" fill="${C.paper}"/>`).join("")}${[-400, -250, -100, 50, 200, 320].map(x => `<path d="M${x},0 v-190 q40,-60 80,0 v190z" fill="${C.paper}"/>`).join("")}</g></g>
    <g id="p_cnt"><g transform="translate(110 ${F}) scale(1 .66)">${counter(320, 440)}</g></g>
    <g id="p_tab"><g transform="translate(985 ${F}) scale(-.66 .66)">${chair(C.olive)}</g>${actor("sit", SAM, .66)}<g transform="translate(740 ${F}) scale(.75)">${table(330, 300)}</g></g>
    <g id="p_sC"><g transform="translate(270 ${F - 294})">${Array.from({ length: 7 }, (_, i) => `<g transform="translate(${(i * 7) % 5 - 2} ${-i * 29})"><g id="cC${i}">${coin()}</g></g>`).join("")}<g id="p_cupC">${cup()}</g></g></g>
    <g id="p_sT"><g transform="translate(740 ${F - 252})">${Array.from({ length: 13 }, (_, i) => `<g transform="translate(${(i * 7) % 5 - 2} ${-i * 29})"><g id="cT${i}">${coin()}</g></g>`).join("")}<g id="p_cupT">${cup()}</g></g></g>
    <g id="slab"><rect x="70" y="650" width="420" height="62" rx="12" fill="${C.terra}" ${ST}/><text x="280" y="696" text-anchor="middle" class="ser" font-size="44" letter-spacing="6" fill="${C.white}">MAX</text></g>
    ${actor("old", OLD, .66)}
    <g id="cal">${calendar("calB", "1911")}${["1926", "1947", "1963", "1985", "2003", "2026"].map((y, i) => page("pg" + i, y)).join("")}<g id="p90">${page("p90p", "")}<text x="0" y="96" text-anchor="middle" class="ser" font-size="134" letter-spacing="-5" fill="${C.espresso}">1990s</text></g></g>`;

  const svg = (i, inner) => `<svg class="sc" id="sc${i}" viewBox="0 0 1080 1920" width="1080" height="1920"><defs><linearGradient id="duskG" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#d98f6e"/><stop offset=".85" stop-color="#f0b47c"/><stop offset="1" stop-color="#fbd79a"/></linearGradient></defs><g id="cam${i}">${inner}</g></svg>`;
  window.buildScenes = (stage) => { stage.innerHTML = [WORLD, HOOK, PAST].map((s, i) => svg(i, s)).join(""); };

  /* poses: only the channels that matter. "g" = fixed on the ground plane, "b" = carried with the body, "s" = hangs */
  const COUNTER = { hip: [-4, -414], pel: 4, sp: 5, ch: 9, hd: 2, fF: [30, 0, 0], fB: [-34, 0, 0], hF: ["g", 176, -490], hB: ["g", 150, -488], wF: -25, wB: -20, tilt: 0, sh: 0 };
  const EASY = { hip: [0, -417], pel: -2, sp: -1, ch: 2, hd: 0, fF: [26, 0, 0], fB: [-26, 0, 0], hF: ["s", 0, 0], hB: ["s", 0, 0], wF: 0, wB: 0, tilt: 0, sh: 0 };
  const AT_MOUTH = { hF: ["b", 92, -56], wF: 0, tilt: -30, hd: -9, ch: -3, sp: 0 };
  const CHEST = { hF: ["b", 128, 34], wF: -12, tilt: 0 };
  const CARRY = { hF: ["b", 156, 66], wF: -18, hB: ["s", 0, 0], sp: -2, ch: -2, hd: 1, tilt: 0 };
  const READY = { hip: [95, -416], pel: 0, sp: 2, ch: 4, hd: 2, fF: [116, 0, 0], fB: [72, 0, 0], hF: ["s", 0, 0], hB: ["s", 0, 0], wF: 0, wB: 0, tilt: 0, sh: 0 };   // standing in front of the chair
  const SEAT = { hip: [0, -262], pel: -5, sp: -2, ch: 5, hd: 1, fF: [176, 0, 0], fB: [138, 0, 0], hF: ["g", 190, -374], hB: ["g", 168, -372], wF: -22, wB: -18, tilt: 0, sh: 0 };
  /* sitting down takes weight: lean, lower, drop, settle */
  const sit = (a, t) => a.key(t, .3, { hip: [70, -392], pel: 16, sp: 22, ch: 30, hd: 12, hB: ["b", 60, 190], hF: ["b", 90, 170] }, "sine.inOut")
    .key(t + .22, .48, { hip: [0, -254], pel: 2, sp: 18, ch: 24, hd: 4, fF: [176, 0, 0], fB: [138, 0, 0] }, "sine.inOut").key(t + .66, .24, { hip: [0, -267], pel: -6, sp: 4, ch: 8 }, "sine.inOut").key(t + .84, .4, { hip: [0, -262], pel: -5, sp: -3, ch: 4, hd: 0 }, "sine.inOut").key(t + .7, .5, { hF: SEAT.hF, hB: SEAT.hB, wF: -22, wB: -18 }, "sine.inOut");
  const nod = (a, t, n = 1, d = 9, base = 0) => { for (let i = 0; i < n; i++) a.key(t + i * .36, .17, { hd: base + d }, "sine.out").key(t + i * .36 + .17, .19, { hd: base }, "sine.inOut"); return a; };

  window.animate = function (tl, TM, pills) {
    K.begin(tl);
    const B = Object.fromEntries(TM.beats.map(b => [b.id, b])), at = (b, i, d = 0) => B[b].lines[i].t + d, s0 = (b) => B[b].start, total = TM.total;
    const hide = (ids) => gsap.set(ids, { opacity: 0 });
    /* camera: x in the middle of the frame, floor always at the same height */
    const Z = (x, z, fy = 1090) => [x, 1300 - (fy - 960) / z, z];
    const scene = (n, a, b) => { const e = document.getElementById("sc" + n); if (a === 0) gsap.set(e, { autoAlpha: 1 }); else tl.set(e, { autoAlpha: 1 }, a); if (b) tl.set(e, { autoAlpha: 0 }, b); };
    const tMon = s0("monday"), tTue = s0("tuesday"), tBill = s0("bill"), tAsk = s0("ask"), tPast = s0("past"), tAns = s0("answer"), tWed = s0("wednesday");
    scene(1, 0, tMon); scene(0, tMon, tPast); scene(2, tPast, tAns); scene(0, tAns);
    K.steamAll("sc1", 0, tMon); K.steamAll("sc0", tMon, tPast); K.steamAll("sc0", tAns, total - 2); K.steamAll("sc2", tPast + 1, tAns);

    /* hook: two identical cups, two prices */
    K.camSet("cam1", [540, 1060, .97]);
    cam("cam1", [540, 1060, .97], [540, 1045, 1.04], 0, tMon + .3, "none");
    K.swing("hkAw", 0, 3.2, 5); K.flipTag("hkB", 1.9); K.swing("hkBw", 1.95, 2.2, 10);

    /* Monday */
    const ada = R.actor("ada"), sam = R.actor("sam"), old = R.actor("old"), guest = R.actor("sit");
    R.stage("ada", tMon, tPast); R.stage("ada", tAns, total); R.stage("sam", tMon, tPast); R.stage("sam", tAns, total); R.stage("old", tPast, tAns); R.stage("sit", tPast, tAns);
    hide(["#held", "#tray", "#cupT", "#think", "#bill", "#hl1", "#hl2", "#pay0", "#pay1", "#pay2", "#cupC"]);
    K.blink("sam", [tMon + 1, tMon + 3.4, tTue + 1.4, tTue + 4.2, tAsk + 1.5, tAsk + 4.1]); K.blink("ada", [tMon + 2.2, tAsk + 2, tAns + 1]);
    cam("cam0", Z(430, .84), Z(480, .9), tMon, tTue - tMon, "none");
    ada.put(tMon, 190, 1).cut(tMon, Object.assign({}, COUNTER, { hB: ["g", 120, -488], hF: ["g", 130, -492] })).hand(tMon, "grip"); sam.put(tMon, 672, -1).cut(tMon, COUNTER);
    tl.set("#cupC", { opacity: 1, x: -128 }, tMon + .05);
    ada.key(tMon + .3, .5, { hip: [10, -412], sp: 12, ch: 18, hd: 3, hF: ["g", 246, -500] }, "power2.inOut").key(tMon + .98, .55, { hip: [0, -416], sp: 3, ch: 4, hd: 0, hF: ["g", 150, -490] }).hand(tMon + .9, "open"); nod(ada, tMon + 1.5, 1, 8);
    K.from("cupC", { x: -128 }, { x: 52 }, tMon + .33, .5, "power2.inOut");
    sam.key(tMon + .55, .4, { hF: ["g", 190, -500], sp: 8, ch: 12 }).hand(tMon + .95, "grip"); K.show("held", tMon + 1.02); K.show("cupC", tMon + 1.02, false);
    sam.key(tMon + 1.0, .6, AT_MOUTH, "power2.inOut").key(tMon + 1.62, .5, { tilt: -48, hd: -15, ch: -6 }).key(tMon + 2.2, .5, Object.assign({ hd: 2, ch: 3 }, CHEST)); nod(sam, tMon + 2.7, 1, 6);
    const mL = at("monday", 1); tl.fromTo("#min", { rotation: 0, svgOrigin: "0 0" }, { rotation: 360, duration: 1, ease: "power1.inOut", svgOrigin: "0 0", immediateRender: false }, mL - .2);
    sam.key(mL + .1, .45, { hF: ["g", 246, -504], sp: 15, ch: 22, hd: 8, tilt: 0 }, "power2.inOut").hand(mL + .58, "open"); K.show("held", mL + .56, false); tl.set("#cupC", { opacity: 1, x: -22 }, mL + .56);
    sam.key(mL + .6, .24, { hF: ["g", 168, -540], sp: 7, ch: 11, hd: 7 }).key(mL + .84, .25, { hF: ["g", 176, -512] });
    [0, 1, 2].forEach(i => { K.show("pay" + i, mL + .84 + i * .1); K.from("pay" + i, { y: -90 }, { y: 0 }, mL + .84 + i * .1, .16, "power2.in"); });
    sam.key(mL + 1.15, .35, Object.assign({}, EASY, { hF: ["b", 130, -60], hd: -4 })).key(mL + 1.5, .4, { hF: ["s", 0, 0], hd: 0 }).turn(mL + 1.35, 1).walk(mL + 1.45, 1.35, 1230, 1.25); nod(ada, mL + 1.3, 1, 10);

    /* Tuesday: sore feet, the table outside */
    K.show("tray", tTue); K.mood("sam", "worried", tTue);
    sam.put(tTue, 1345, 1).cut(tTue, Object.assign({}, EASY, { sp: 7, ch: 13, hd: 9, sh: -6 })).walk(tTue, 1.5, 1800, 1.5, { limp: 1, pre: .15 });
    ada.put(tTue, 800, 1).cut(tTue, Object.assign({}, EASY, CARRY)).hand(tTue, "open");
    cam("cam0", Z(1560, .88), Z(1700, .88), tTue, 1.6, "sine.inOut"); cam("cam0", Z(1700, .88), Z(1660, .92), tTue + 1.6, tBill - tTue - 1.6, "sine.inOut");
    sam.turn(tTue + 1.34, -1).put(tTue + 1.61, 1890, -1).cut(tTue + 1.61, Object.assign({}, READY, { sp: 7, ch: 13, hd: 9 })); sit(sam, tTue + 1.63); K.mood("sam", "happy", tTue + 2.5); sam.key(tTue + 2.5, .35, { sh: 16, ch: -2, hd: -8 }).key(tTue + 2.85, .5, { sh: -4, ch: 7, hd: 5 }).key(tTue + 3.5, .5, { sh: 0, ch: 4, hd: -5 });
    const tS = at("tuesday", 1); ada.walk(tS - 1.0, 1.75, 1435, 2);
    ada.key(tS + .72, .42, { hip: [-14, -404], pel: 10, sp: 17, ch: 25, hd: 12, hF: ["g", 190, -452], hB: ["g", 200, -500] }, "power2.inOut").hand(tS + .9, "open"); K.show("trayC", tS + 1.16, false); K.show("cupT", tS + 1.16); K.from("cupT", { y: -112 }, { y: 0 }, tS + 1.16, .28, "sine.inOut"); ada.key(tS + 1.16, .28, { hB: ["g", 206, -398], sp: 20, ch: 29 }).key(tS + 1.5, .55, Object.assign({}, EASY, CARRY, { hd: 6 })); nod(sam, tS + 1.5, 2, 8, -5);

    /* the bill */
    cam("cam0", Z(1660, .92), Z(1690, .98), tBill, tAsk - tBill, "sine.inOut"); K.show("tray", tBill + .6, false); ada.turn(tBill - .1, -1).walk(tBill, 1.1, 1000, 1.25);
    const tH = at("bill", 0); K.show("bill", tH + .1); K.from("bill", { y: 900, rotation: 14 }, { y: 0, rotation: -4 }, tH + .1, .6, "back.out(1.3)"); tl.fromTo("#billE", { scale: .3, opacity: 0, svgOrigin: "0 130" }, { scale: 1, opacity: 1, duration: .4, ease: "back.out(3)", svgOrigin: "0 130", immediateRender: false }, tH + 1.15); gsap.set("#billE", { opacity: 0 });
    sam.key(tH + .15, .5, { hF: ["g", 232, -560], hB: ["g", 226, -500], wF: 10, wB: 8, sp: 5, ch: 10, hd: 6 }, "power2.inOut").hand(tH + .55, "grip").key(tH + 1.15, .22, { sp: -8, ch: -10, hd: -6, sh: 14 }, "power2.out").key(tH + 1.4, .4, { sp: 10, ch: 17, hd: 12, sh: 6 }); K.mood("sam", "worried", tH + 1.2);
    const tT = at("bill", 1); K.from("bill", { y: 0, rotation: -4 }, { y: 1000, rotation: -16 }, tT - .1, .4, "power2.in"); tl.fromTo("#think", { opacity: 0, scale: .4, svgOrigin: "230 200" }, { opacity: 1, scale: 1, duration: .45, ease: "back.out(1.7)", svgOrigin: "230 200", immediateRender: false }, tT + .2);
    sam.hand(tT - .1, "open").key(tT - .1, .55, { hF: ["b", 72, -62], hB: ["g", 176, -372], wF: 20, wB: -18, sp: 2, ch: 8, hd: -6, sh: 2 }, "power2.inOut").key(tT + .7, .5, { hd: 3 }).key(tT + 1.2, .5, { hd: -8 });
    K.show("bill", tT + .35, false);

    /* asking Ada */
    [0, 1, 2].forEach(i => K.show("pay" + i, tAsk, false)); K.show("cupT", tAsk, false); K.show("think", tAsk, false); K.show("cupC", tAsk, false); K.show("tray", tAsk, false);
    ada.put(tAsk, 190, 1).cut(tAsk, Object.assign({}, COUNTER, { hF: ["g", 150, -490], hB: ["g", 110, -488], sp: 2, ch: 4 })); sam.put(tAsk, 1030, -1).cut(tAsk, EASY).walk(tAsk, 1.1, 664, 1, { pre: .15 });
    cam("cam0", Z(560, .84), Z(510, .88), tAsk, at("ask", 2) - tAsk - .1, "sine.inOut");
    sam.key(tAsk + .8, .5, { hF: ["b", 176, 40], wF: -38, hB: ["b", 140, 80], wB: -30, sh: 15, hd: -5, sp: 4, ch: 7 }, "sine.inOut").key(tAsk + 1.35, .45, { hF: ["s", 0, 0], hB: ["s", 0, 0], wF: 0, wB: 0, sh: 0, hd: 0 });
    const tP = at("ask", 1); nod(ada, tAsk + .8, 1, 9); ada.key(tP, .36, { hF: ["b", 104, 40], sp: -3, ch: -4, hd: -2 }, "sine.inOut").hand(tP + .3, "point").key(tP + .36, .4, { hF: ["b", 212, -92], wF: 0, sp: 4, ch: 8, hd: -7 }, "back.out(1.4)");
    sam.turn(tP + 1.0, 1, .3).key(tP + .85, .4, { hd: -12, ch: -3, sp: -2 }).key(tP + 1.35, .5, { sp: -1, ch: -1, hd: -10 }); K.mood("sam", "wow", tP + 1.3);
    cam("cam0", Z(510, .88), [890, 752, 1.58], at("ask", 2) - .25, .7, "power3.inOut"); cam("cam0", [890, 752, 1.58], [890, 752, 1.66], at("ask", 2) + .45, tPast - at("ask", 2) - .45, "none");
    sam.key(at("ask", 3), .5, { hd: -4, ch: 0 }).key(at("ask", 4), .5, { hd: 9, ch: 2 }).key(at("ask", 4) + 1, .5, { hd: 2 });
    tl.fromTo("#hl1", { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, at("ask", 3)); tl.fromTo("#hl2", { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, at("ask", 4)); tl.fromTo("#hl1", { opacity: 1 }, { opacity: 0, duration: .25, immediateRender: false }, at("ask", 4));

    /* 1911 */
    const c2 = Z(540, .86); K.camSet("cam2", c2);
    gsap.set("#hall", { y: 1300 }); gsap.set("#p_cnt", { y: 900 }); gsap.set("#p_tab", { x: 1000 }); gsap.set("#slab", { x: -900 }); hide(["#p90", "#p_sT", "#p_sC"]); old.put(tPast, 1260, -1).cut(tPast, EASY); guest.put(tPast, 975, -1).cut(tPast, Object.assign({}, SEAT, { hF: ["g", 190, -392], hB: ["g", 168, -390] }));
    const CAL = (x, y, s) => ({ attr: { transform: `translate(${x} ${y}) scale(${s})` } }); document.getElementById("cal").setAttribute("transform", "translate(540 800) scale(1.3)");
    for (let i = 5; i >= 0; i--) { const t = tPast + .15 + (5 - i) * .17; tl.fromTo("#pg" + i, { y: 0, x: 0, rotation: 0, opacity: 1, svgOrigin: "0 -130" }, { y: -560, x: i % 2 ? 480 : -480, rotation: i % 2 ? 50 : -50, duration: .42, ease: "power2.in", svgOrigin: "0 -130", immediateRender: false }, t); tl.set("#pg" + i, { opacity: 0 }, t + .42); }
    const tC = at("past", 1); tl.fromTo("#cal", CAL(540, 800, 1.3), Object.assign({ duration: .6, ease: "power3.inOut", immediateRender: false }, CAL(905, 452, .44)), tC + .75);
    K.from("hall", { y: 1300 }, { y: 0 }, tC + .8, .6, "back.out(1.1)"); K.from("p_cnt", { y: 900 }, { y: 0 }, tC + 1.0, .5, "back.out(1.2)"); tl.set("#p_sC", { opacity: 1 }, tC + 1.0); K.from("p_sC", { y: 900 }, { y: 0 }, tC + 1.0, .5, "back.out(1.2)"); gsap.set("#p_sC", { y: 900 });
    const cy = (n) => -n * 29;
    for (let i = 0; i < 7; i++) { gsap.set("#cC" + i, { opacity: 0 }); const t = tC + 1.6 + i * .13; K.show("cC" + i, t); K.from("p_cupC", { y: cy(i) }, { y: cy(i + 1) }, t, .12); }
    K.from("slab", { x: -900 }, { x: 0 }, tC + 1.55, .5, "power3.out");
    const bump = (t) => { K.from("slab", { y: 0 }, { y: -22 }, t, .08); K.from("slab", { y: -22 }, { y: 0 }, t + .08, .3, "bounce.out"); tl.fromTo("#p_cupC", { scaleY: 1, svgOrigin: "0 0" }, { scaleY: .76, duration: .08, svgOrigin: "0 0", immediateRender: false }, t); tl.fromTo("#p_cupC", { scaleY: .76, svgOrigin: "0 0" }, { scaleY: 1, duration: .35, ease: "elastic.out(1,.5)", svgOrigin: "0 0", immediateRender: false }, t + .08); }; bump(tC + 2.55); bump(tC + 3.1);
    const tN = at("past", 2); old.walk(tN + .1, 1.75, 545, 2).key(tN + 1.7, .5, { hF: ["g", 165, -462], wF: -24, sp: 5, ch: 8 }, "power2.inOut").key(tN + 2.2, .45, { hd: -13, ch: 2 }); cam("cam2", c2, Z(400, .98), tN + .3, 1.5); 
    /* the table had no cap */
    const tU = s0("table"); cam("cam2", Z(400, .98), c2, tU - .1, .6); K.from("p_tab", { x: 1000 }, { x: 0 }, tU - .05, .55, "power3.out"); tl.set("#p_sT", { opacity: 1 }, tU - .05); K.from("p_sT", { x: 1000 }, { x: 0 }, tU - .05, .55, "power3.out");
    for (let i = 0; i < 13; i++) { gsap.set("#cT" + i, { opacity: 0 }); const t = tU + .7 + i * .11; K.show("cT" + i, t); K.from("p_cupT", { y: cy(i) }, { y: cy(i + 1) }, t, .1); }
    guest.key(tU + .7, 1.5, { hd: -22, ch: -3, sp: -5 }, "sine.inOut"); old.key(tU + .5, .5, { hd: 0, ch: 6 }).key(tU + 1.6, .7, { hd: -12 });
    const tF = at("table", 1); nod(old, tF + 2.3, 1, 8, -12); K.show("p90", tF + .7); K.from("p90", { y: -240 }, { y: 0 }, tF + .7, .22, "power2.in");
    tl.fromTo("#slab", { opacity: 1, rotation: 0, y: 0, svgOrigin: "70 680" }, { opacity: 0, rotation: 18, y: 260, duration: .8, ease: "power2.in", svgOrigin: "70 680", immediateRender: false }, tF + 1.0);
    K.swing2 = 0; [["#p_cupC", 7, 2.3], ["#p_cupT", 13, 2.55]].forEach(([e, n, d]) => tl.fromTo(e, { y: cy(n) }, { y: cy(n) - 34, duration: .16, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, tF + d));

    /* the answer: Ada, the tray, the walk */
    sam.put(tAns, 672, -1).cut(tAns, Object.assign({}, COUNTER, { sh: 14, hF: ["b", 130, 60] })); K.mood("sam", "happy", tAns + .5); ada.put(tAns, 190, 1).cut(tAns, Object.assign({}, COUNTER, { hF: ["g", 150, -490], hB: ["g", 110, -488], sp: 3, ch: 5 })).hand(tAns, "open"); K.show("cupC", tAns); tl.set("#cupC", { x: 20 }, tAns); K.show("hl2", tAns, false);
    const tW = at("answer", 1); cam("cam0", Z(430, .88), Z(450, .92), tAns, tW - tAns - .05, "none");
    ada.key(tAns + .1, .3, { hF: ["b", 170, -10], wF: -40, hd: -6, sp: 6, ch: 9 }, "power2.out").key(tAns + .42, .22, { hF: ["b", 150, 0], hd: 5 }).key(tAns + .64, .22, { hF: ["b", 175, -6], hd: -5 }).key(tAns + .86, .3, { hd: 0 });
    sam.key(tAns + .5, .6, { sh: -5, ch: 4, hd: 6, hF: ["g", 176, -490] }).key(tAns + 1.05, .3, { hd: 0 });
    tl.set("#cupC", { opacity: 0 }, tW - .05); K.show("tray", tW - .05); K.show("trayC", tW - .05);
    ada.put(tW - .05, 745, 1).cut(tW - .05, Object.assign({}, EASY, CARRY)).walk(tW - .05, 3.5, 1435, 3, { pre: .3 }); sam.put(tW - .05, 1890, -1).cut(tW - .05, SEAT).key(tW + 1.6, .6, { hd: -7, ch: 1 }).key(tW + 3.6, .5, { hd: 5, ch: 8, hF: ["g", 214, -380] });
    cam("cam0", Z(1180, .98), Z(1620, .92), tW - .05, 3.3, "sine.inOut");
    ada.key(tW + 3.12, .42, { hip: [-14, -404], pel: 10, sp: 17, ch: 25, hd: 10, hF: ["g", 190, -452], hB: ["g", 200, -500] }, "power2.inOut"); K.show("trayC", tW + 3.56, false); K.show("cupT", tW + 3.56); K.from("cupT", { y: -112 }, { y: 0 }, tW + 3.56, .28, "sine.inOut"); ada.key(tW + 3.56, .28, { hB: ["g", 206, -398], sp: 20, ch: 29 }).key(tW + 3.9, .5, Object.assign({}, EASY, CARRY));

    /* Wednesday */
    sam.put(tWed, 575, 1).cut(tWed, Object.assign({}, EASY, { hd: -4, hB: ["b", 70, 110] })); ada.put(tWed, 190, 1).cut(tWed, Object.assign({}, COUNTER, { hF: ["g", 150, -490], hB: ["g", 110, -488] })); K.show("tray", tWed, false); K.show("cupT", tWed, false);
    const tE = at("wednesday", 1), tG = tE - .05; cam("cam0", Z(700, .92), Z(740, .96), tWed, tE - tWed - .05, "none");
    sam.key(tWed + .1, .34, { hF: ["b", 150, 70] }, "sine.inOut").key(tWed + .32, .5, { hF: ["b", 76, -58], wF: 15, sp: 5, ch: 9, hd: -8 }, "sine.inOut").key(tWed + .8, .4, { hd: 1 }); nod(sam, tWed + 1.3, 2, 9, 0);
    sam.put(tG, 1890, -1).cut(tG, READY); sit(sam, tG - .12); K.show("cupT", tG); tl.set("#cupT", { y: 0 }, tG); K.show("ada_vis", tG, false);
    cam("cam0", Z(1700, .98), Z(1740, .8), tE - .05, total - tE, "sine.out"); K.from("dusk", { opacity: 0 }, { opacity: 1 }, tE - .05, .9, "none"); K.from("sunG", { y: 0 }, { y: 130 }, tE, total - tE, "sine.out");
    sam.key(tE + .95, .4, { hF: ["g", 246, -408], sp: 6, ch: 12, hd: 6, fF: [206, 0, -14] }, "power2.inOut").hand(tE + 1.3, "grip"); K.show("held", tE + 1.36); K.show("cupT", tE + 1.36, false);
    sam.key(tE + 1.38, .6, Object.assign({}, AT_MOUTH, { sp: -5, ch: -3 }), "power2.inOut").key(tE + 2.0, .4, { tilt: -44, hd: -14 }).key(tE + 2.5, .7, Object.assign({}, CHEST, { sp: -9, ch: -6, hd: -3, sh: -5 })); K.blink("sam", [tE + 1.9, tE + 2.0, tE + 2.1]);
    [0, 1, 2].forEach(i => { [[tTue, tAsk], [tW, tWed], [tE, total]].forEach(([a, b]) => { for (let t = a + i * .31; t < b - .4; t += .95) tl.fromTo("#pg_" + i, { rotation: 0, svgOrigin: "0 0" }, { rotation: 16, duration: .14, svgOrigin: "0 0", yoyo: true, repeat: 1, immediateRender: false }, t); }); });

    /* paper wipe between days; the day's name */
    [tMon, tTue, tAsk, tPast, tAns, tW - .05, tWed, tE - .05].forEach((t) => tl.fromTo("#wipe", { x: 1500 }, { x: -1900, duration: .5, ease: "power1.inOut", immediateRender: false }, t - .25));
    [["Monday", tMon, tTue], ["Tuesday", tTue, tAsk], ["Wednesday", tWed, total + 1]].forEach(([d, a, b]) => { const e = pills(d); tl.fromTo(e, { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: .35, ease: "back.out(1.8)", immediateRender: false }, a + .2); tl.set(e, { opacity: 0 }, b); });
    R.attach(tl, total);
  };
})();
