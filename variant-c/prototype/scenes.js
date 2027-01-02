/* "The same espresso cost more on Tuesday": one story, one bar, two people. */
(function () {
  const K = window.KIT, { C, g, cup, coin, table, chair, counter, machine, tag, calendar, page, pigeon, actor, person, pose, cam, PO } = K;
  const SAM = { shirt: C.terra, shirtD: C.terraD, hair: "#33211a", hairStyle: "bob", pants: "#5b6a73", pantsD: "#465259", bag: 1, shoes: C.white };
  const ADA = { shirt: C.white, shirtD: "#eadfcd", hair: "#6b4528", hairStyle: "bun", apron: C.olive, skin: "#d99f74" };
  const OLD = { shirt: "#8a7a66", shirtD: "#75664f", hair: "#4a3a2c", hairStyle: "short", pants: C.roast, pantsD: "#54402c" };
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
    ${actor("ada", Object.assign({}, ADA, { propF: trayP("tray") }))}
    <g id="bar"><g transform="translate(-20 ${F})">${counter(560, 440)}</g>${g(80, F - 444, .8, machine())}</g>
    <g transform="translate(440 ${F - 446}) scale(.92)"><g id="cupC">${cup()}</g></g>
    ${[0, 1, 2].map(i => `<g transform="translate(${515 - i * 9} ${F - 446 - i * 13}) scale(.42)"><g id="pay${i}">${coin()}</g></g>`).join("")}
    <g transform="translate(1905 ${F}) scale(-.95 .95)">${chair(C.olive)}</g>
    ${actor("sam", Object.assign({}, SAM, { propF: `<g id="held">${cupIn}</g>` }))}
    <g transform="translate(1640 ${F})">${table(330, 280)}</g>
    <g transform="translate(1625 ${F - 336}) scale(.92)"><g id="cupT">${cup()}</g></g>
    ${[[1400, 1330, .8], [1500, 1345, .9], [2040, 1335, -.85]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})"><g id="pg_${i}">${pigeon()}</g></g>`).join("")}
    <g transform="translate(1560 620)"><g id="think"><circle cx="210" cy="190" r="12" fill="${C.white}" ${ST}/><circle cx="170" cy="146" r="20" fill="${C.white}" ${ST}/><path d="M-170,60 q-60,-20 -40,-80 q-20,-80 70,-90 q40,-60 120,-36 q90,-30 120,40 q80,10 64,90 q20,70 -70,80 q-60,40 -130,14 q-80,24 -134,-18z" fill="${C.white}" ${ST}/>
      <path d="M-150,10 Q-146,-30 -110,-34 Q-104,-92 -50,-92 Q4,-92 10,-34 Q46,-30 50,10 Q-50,34 -150,10Z" fill="${C.gold}" ${ST}/><path d="M-110,-34 Q-50,-16 10,-34" fill="none" stroke="${C.terra}" stroke-width="16"/><rect x="66" y="-44" width="104" height="74" rx="12" fill="${C.olive}" ${ST}/><circle cx="118" cy="-6" r="24" fill="${C.white}" ${ST}/><rect x="86" y="-60" width="30" height="16" fill="${C.ink}"/></g></g>
    <g transform="translate(1500 700) scale(.92)">${ticket}</g>`;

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

  const STAND = pose("stand", { eF: [60, -140], hF: [150, -95], eB: [50, -150], hB: [160, -88] });
  const IDLE = PO.stand;
  const HOLD = pose("stand", { eF: [70, -140], hF: [150, -215], eB: [30, -150], hB: [90, -70] });
  const SIP = pose("stand", { eF: [120, -215], hF: [104, -338], eB: [30, -150], hB: [90, -70], head: -7 });
  const TRAY = pose("stand", { eF: [60, -150], hF: [150, -190] });
  const SERVE = pose(TRAY, { lean: 12, eF: [90, -160], hF: [175, -150] });
  const GIVE = pose("stand", { lean: 7, eF: [110, -180], hF: [225, -130], eB: [60, -150], hB: [160, -84] });
  const POINT = pose("stand", { lean: 2, eF: [110, -262], hF: [215, -300], eB: [50, -150], hB: [160, -88], head: -3 });
  const PAPER = pose("sit", { eF: [90, -170], hF: [185, -230], head: 4 });
  const SITSIP = pose("sit", { lean: -7, eF: [122, -215], hF: [106, -338], head: -6 });
  const SITHOLD = pose("sit", { lean: -4, eF: [80, -150], hF: [160, -205] });
  const LOOKUP = pose("stand", { head: -9, eF: [30, -150], hF: [60, -40] });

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
    hide(["#held", "#tray", "#cupT", "#think", "#bill", "#hl1", "#hl2", "#pay0", "#pay1", "#pay2", "#cupC"]);
    K.put("ada", 190, 1); K.setPose("ada", STAND); K.put("sam", 690, -1); K.setPose("sam", STAND); K.blink("sam", [tMon + 1, tTue + 1.4, tTue + 4.2, tAsk + 1.5]); K.blink("ada", [tMon + 2.2, tAsk + 2]);
    cam("cam0", Z(430, .84), Z(480, .9), tMon, tTue - tMon, "none");
    tl.set("#cupC", { opacity: 1, x: -110 }, tMon + .2); K.to("ada", GIVE, tMon + .3, .35); K.from("cupC", { x: -110 }, { x: 40 }, tMon + .4, .4); K.to("ada", STAND, tMon + .95, .35);
    K.show("held", tMon + 1.45); K.show("cupC", tMon + 1.45, false); K.to("sam", SIP, tMon + 1.45, .45);
    const mL = at("monday", 1); K.to("sam", STAND, mL - .1, .35); K.show("held", mL + .25, false); tl.set("#cupC", { opacity: 1 }, mL + .25);
    tl.fromTo("#min", { rotation: 0, svgOrigin: "0 0" }, { rotation: 360, duration: 1, ease: "power1.inOut", svgOrigin: "0 0", immediateRender: false }, mL - .2);
    [0, 1, 2].forEach(i => { K.show("pay" + i, mL + .75 + i * .14); K.from("pay" + i, { y: -190 }, { y: 0 }, mL + .75 + i * .14, .2, "power2.in"); });
    K.to("sam", IDLE, mL + 1.15, .2); K.go("sam", 1200, mL + 1.35, 1.25, 4);

    /* Tuesday: sore feet, the table outside */
    K.put("sam", 1360, 1, tTue); hide([]); K.put("ada", 880, 1, tTue); K.jump("ada", TRAY, tTue); K.show("tray", tTue); K.mood("sam", "worried", tTue);
    cam("cam0", Z(1560, .88), Z(1700, .88), tTue, 1.6, "sine.inOut"); cam("cam0", Z(1700, .88), Z(1660, .92), tTue + 1.6, tBill - tTue - 1.6, "sine.inOut");
    K.go("sam", 1890, tTue + .05, 1.5, 4); tl.set("#sam_dir", { scaleX: -1, svgOrigin: "0 0" }, tTue + 1.72); K.to("sam", PO.sit, tTue + 1.8, .4, "power2.in"); K.mood("sam", "happy", tTue + 2.2);
    const tS = at("tuesday", 1); K.go("ada", 1435, tS - .75, 1.5, 5); K.to("ada", SERVE, tS + 1.02, .25); K.show("trayC", tS + 1.27, false); K.show("cupT", tS + 1.27); K.to("ada", TRAY, tS + 1.4, .3);

    /* the bill */
    cam("cam0", Z(1660, .92), Z(1690, .98), tBill, tAsk - tBill, "sine.inOut"); K.put("ada", 900, 1, tBill + .05); K.show("tray", tBill, false); K.show("ada_pos", tBill, false);
    const tH = at("bill", 0); K.show("bill", tH + .1); K.from("bill", { y: 900, rotation: 14 }, { y: 0, rotation: -4 }, tH + .1, .6, "back.out(1.3)"); tl.fromTo("#billE", { scale: .3, opacity: 0, svgOrigin: "0 130" }, { scale: 1, opacity: 1, duration: .4, ease: "back.out(3)", svgOrigin: "0 130", immediateRender: false }, tH + 1.15); gsap.set("#billE", { opacity: 0 });
    K.mood("sam", "worried", tH + 1.2); K.to("sam", PAPER, tH + .5, .45);
    const tT = at("bill", 1); K.from("bill", { y: 0, rotation: -4 }, { y: 1000, rotation: -16 }, tT - .1, .4, "power2.in"); tl.fromTo("#think", { opacity: 0, scale: .4, svgOrigin: "230 200" }, { opacity: 1, scale: 1, duration: .45, ease: "back.out(1.7)", svgOrigin: "230 200", immediateRender: false }, tT + .2); K.to("sam", pose("sit", { eF: [90, -190], hF: [84, -300], head: -4 }), tT + .1, .4);

    K.show("bill", tT + .35, false);
    /* asking Ada */
    K.show("ada_pos", tAsk); K.show("cupT", tAsk, false); K.put("ada", 190, 1, tAsk); K.jump("ada", STAND, tAsk); K.show("think", tAsk, false); K.show("cupC", tAsk, false); [0, 1, 2].forEach(i => K.show("pay" + i, tAsk, false)); K.jump("sam", IDLE, tAsk); K.put("sam", 1010, -1, tAsk);
    cam("cam0", Z(560, .84), Z(510, .88), tAsk, at("ask", 2) - tAsk - .1, "sine.inOut");
    K.go("sam", 700, tAsk + .05, .9, 3); K.to("sam", pose("stand", { eF: [70, -140], hF: [150, -170] }), tAsk + 1, .3);
    const tP = at("ask", 1); K.to("ada", POINT, tP + .25, .35, "back.out(1.6)"); tl.set("#sam_dir", { scaleX: 1, svgOrigin: "0 0" }, tP + 1.15); K.to("sam", LOOKUP, tP + 1.05, .35); K.mood("sam", "wow", tP + 1.3);
    cam("cam0", Z(510, .88), [890, 752, 1.58], at("ask", 2) - .25, .7, "power3.inOut"); cam("cam0", [890, 752, 1.58], [890, 752, 1.66], at("ask", 2) + .45, tPast - at("ask", 2) - .45, "none");
    tl.fromTo("#hl1", { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, at("ask", 3)); tl.fromTo("#hl2", { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, at("ask", 4)); tl.fromTo("#hl1", { opacity: 1 }, { opacity: 0, duration: .25, immediateRender: false }, at("ask", 4));

    /* 1911 */
    const c2 = Z(540, .86); K.camSet("cam2", c2);
    gsap.set("#hall", { y: 1300 }); gsap.set("#p_cnt", { y: 900 }); gsap.set("#p_tab", { x: 1000 }); gsap.set("#slab", { x: -900 }); hide(["#p90", "#p_sT", "#p_sC"]); K.put("old", 1500, -1); K.setPose("old", IDLE); K.put("sit", 975, -1); K.setPose("sit", PO.sit);
    const CAL = (x, y, s) => ({ attr: { transform: `translate(${x} ${y}) scale(${s})` } }); document.getElementById("cal").setAttribute("transform", "translate(540 800) scale(1.3)");
    for (let i = 5; i >= 0; i--) { const t = tPast + .15 + (5 - i) * .17; tl.fromTo("#pg" + i, { y: 0, x: 0, rotation: 0, opacity: 1, svgOrigin: "0 -130" }, { y: -560, x: i % 2 ? 480 : -480, rotation: i % 2 ? 50 : -50, duration: .42, ease: "power2.in", svgOrigin: "0 -130", immediateRender: false }, t); tl.set("#pg" + i, { opacity: 0 }, t + .42); }
    const tC = at("past", 1); tl.fromTo("#cal", CAL(540, 800, 1.3), Object.assign({ duration: .6, ease: "power3.inOut", immediateRender: false }, CAL(905, 452, .44)), tC + .75);
    K.from("hall", { y: 1300 }, { y: 0 }, tC + .8, .6, "back.out(1.1)"); K.from("p_cnt", { y: 900 }, { y: 0 }, tC + 1.0, .5, "back.out(1.2)"); tl.set("#p_sC", { opacity: 1 }, tC + 1.0); K.from("p_sC", { y: 900 }, { y: 0 }, tC + 1.0, .5, "back.out(1.2)"); gsap.set("#p_sC", { y: 900 });
    const cy = (n) => -n * 29;
    for (let i = 0; i < 7; i++) { gsap.set("#cC" + i, { opacity: 0 }); const t = tC + 1.6 + i * .13; K.show("cC" + i, t); K.from("p_cupC", { y: cy(i) }, { y: cy(i + 1) }, t, .12); }
    K.from("slab", { x: -900 }, { x: 0 }, tC + 1.55, .5, "power3.out");
    const bump = (t) => { K.from("slab", { y: 0 }, { y: -22 }, t, .08); K.from("slab", { y: -22 }, { y: 0 }, t + .08, .3, "bounce.out"); tl.fromTo("#p_cupC", { scaleY: 1, svgOrigin: "0 0" }, { scaleY: .76, duration: .08, svgOrigin: "0 0", immediateRender: false }, t); tl.fromTo("#p_cupC", { scaleY: .76, svgOrigin: "0 0" }, { scaleY: 1, duration: .35, ease: "elastic.out(1,.5)", svgOrigin: "0 0", immediateRender: false }, t + .08); }; bump(tC + 2.55); bump(tC + 3.1);
    const tN = at("past", 2); K.go("old", 540, tN + .2, 1.5, 5); K.to("old", STAND, tN + 1.9, .3); cam("cam2", c2, Z(400, .98), tN + .3, 1.5); 
    /* the table had no cap */
    const tU = s0("table"); cam("cam2", Z(400, .98), c2, tU - .1, .6); K.from("p_tab", { x: 1000 }, { x: 0 }, tU - .05, .55, "power3.out"); tl.set("#p_sT", { opacity: 1 }, tU - .05); K.from("p_sT", { x: 1000 }, { x: 0 }, tU - .05, .55, "power3.out");
    for (let i = 0; i < 13; i++) { gsap.set("#cT" + i, { opacity: 0 }); const t = tU + .7 + i * .11; K.show("cT" + i, t); K.from("p_cupT", { y: cy(i) }, { y: cy(i + 1) }, t, .1); }
    const tF = at("table", 1); K.show("p90", tF + .7); K.from("p90", { y: -240 }, { y: 0 }, tF + .7, .22, "power2.in");
    tl.fromTo("#slab", { opacity: 1, rotation: 0, y: 0, svgOrigin: "70 680" }, { opacity: 0, rotation: 18, y: 260, duration: .8, ease: "power2.in", svgOrigin: "70 680", immediateRender: false }, tF + 1.0);
    K.swing2 = 0; [["#p_cupC", 7, 2.3], ["#p_cupT", 13, 2.55]].forEach(([e, n, d]) => tl.fromTo(e, { y: cy(n) }, { y: cy(n) - 34, duration: .16, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, tF + d));

    /* the answer: Ada, the tray, the walk */
    K.put("sam", 700, -1, tAns); K.jump("sam", STAND, tAns); K.mood("sam", "happy", tAns); K.put("ada", 190, 1, tAns); K.jump("ada", STAND, tAns); K.show("cupC", tAns); tl.set("#cupC", { x: 20 }, tAns); K.show("hl2", tAns, false);
    const tW = at("answer", 1); cam("cam0", Z(430, .88), Z(450, .92), tAns, tW - tAns - .05, "none"); K.to("ada", pose(STAND, { head: 7 }), tAns + .5, .2); K.to("ada", STAND, tAns + .8, .25);
    tl.set("#cupC", { opacity: 0 }, tW - .05); K.show("tray", tW - .05); K.show("trayC", tW - .05); K.jump("ada", TRAY, tW - .05); K.put("ada", 1000, 1, tW - .05); K.put("sam", 1890, -1, tW - .05); K.jump("sam", PO.sit, tW - .05);
    cam("cam0", Z(1180, .98), Z(1620, .92), tW - .05, 3.6, "sine.inOut"); K.go("ada", 1435, tW, 3.0, 8); K.to("ada", SERVE, tW + 3.3, .3); K.show("trayC", tW + 3.62, false); K.show("cupT", tW + 3.62); K.to("ada", TRAY, tW + 3.75, .3);

    /* Wednesday */
    K.put("sam", 560, 1, tWed); K.jump("sam", IDLE, tWed); K.put("ada", 190, 1, tWed); K.jump("ada", STAND, tWed); K.show("tray", tWed, false); K.show("cupT", tWed, false);
    const tE = at("wednesday", 1); cam("cam0", Z(700, .92), Z(740, .96), tWed, tE - tWed - .05, "none"); K.to("sam", LOOKUP, tWed + .25, .35); K.to("sam", pose(LOOKUP, { eF: [80, -230], hF: [88, -322] }), tWed + .8, .35);
    K.put("sam", 1890, -1, tE - .05); K.jump("sam", pose("sit", { lean: 5, hip: [0, -330] }), tE - .05); K.show("cupT", tE - .05); K.to("sam", PO.sit, tE, .4, "power2.in"); K.show("ada_pos", tE - .05, false);
    cam("cam0", Z(1700, .98), Z(1740, .76), tE - .05, total - tE, "sine.out"); K.from("dusk", { opacity: 0 }, { opacity: 1 }, tE - .05, .9, "none"); K.from("sunG", { y: 0 }, { y: 130 }, tE, total - tE, "sine.out");
    K.show("held", tE + .85); K.show("cupT", tE + .85, false); K.to("sam", SITSIP, tE + .85, .55); K.to("sam", SITHOLD, tE + 2.1, .55); K.blink("sam", [tE + 1.5]);
    [0, 1, 2].forEach(i => { [[tTue, tAsk], [tW, tWed], [tE, total]].forEach(([a, b]) => { for (let t = a + i * .31; t < b - .4; t += .95) tl.fromTo("#pg_" + i, { rotation: 0, svgOrigin: "0 0" }, { rotation: 16, duration: .14, svgOrigin: "0 0", yoyo: true, repeat: 1, immediateRender: false }, t); }); });

    /* paper wipe between days; the day's name */
    [tMon, tTue, tAsk, tPast, tAns, tW - .05, tWed, tE - .05].forEach((t) => tl.fromTo("#wipe", { x: 1500 }, { x: -1900, duration: .5, ease: "power1.inOut", immediateRender: false }, t - .25));
    [["Monday", tMon, tTue], ["Tuesday", tTue, tAsk], ["Wednesday", tWed, total + 1]].forEach(([d, a, b]) => { const e = pills(d); tl.fromTo(e, { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: .35, ease: "back.out(1.8)", immediateRender: false }, a + .2); tl.set(e, { opacity: 0 }, b); });
  };
})();
