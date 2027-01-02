/* "The bar, at eight": one bar, one day, one misunderstanding. */
(function () {
  const K = window.KIT, X = window.SETS, R = window.RIG, C = K.C, { ST, FINE, F } = X;
  const inHand = (id, s, y, inner) => `<g id="${id}"><g transform="translate(0 ${y}) scale(${s})">${inner}</g></g>`;
  const cupH = (id, milk) => inHand(id, .74, 24, K.cup({ steam: false, milk }));
  const onBar = (id, x, s, inner) => `<g transform="translate(${x} ${F - 446}) scale(${s})"><g id="${id}">${inner}</g></g>`;
  const NIGHT = X.wear("sam", { shirt: "#3c4a63", shirtD: "#2e3a50", pants: C.ink, pantsD: "#211a16", bag: null, shoes: C.terraD });

  const BAR = `${X.square()}${X.room({ wall: X.window("win", 800, 420, 200, 320) })}${X.night("veil")}${X.lamps("lamp")}${X.door()}
    ${R.make("ada", X.wear("ada", { prop: cupH("adaCup") }))}
    ${X.barCounter()}
    ${onBar("c1", 330, .8, K.cup())}${onBar("c2", 500, .8, K.cup())}
    ${onBar("pl1", 300, .9, K.plate(K.panino()))}${onBar("pl2", 480, .8, K.plate(K.pastry(.75)))}
    ${onBar("w1", 290, .95, K.wine())}${onBar("w2", 380, .95, K.wine("#e9c26a"))}${onBar("ol", 490, .8, K.olives())}
    ${R.make("nino", X.wear("nino", { prop: cupH("ninoCup") }))}
    ${R.make("marco", X.wear("marco", { prop: cupH("marcoCup") + inHand("marcoPan", .62, 34, K.panino()) + inHand("marcoW", .72, 56, K.wine()) }))}
    ${R.make("giulia", X.wear("giulia", { prop: cupH("giuCup", 1) + inHand("giuCor", .62, 30, K.pastry()) + inHand("giuW", .72, 56, K.wine("#e9c26a")) }))}
    ${R.make("sam", X.wear("sam", { prop: cupH("samCup") + inHand("samW", .72, 56, K.wine("#e9c26a")) }))}
    ${R.make("samN", NIGHT)}`;

  const HOOK = `<rect x="-800" y="-800" width="2700" height="2900" fill="#f1dcba"/><rect id="hN" x="-800" y="-800" width="2700" height="2900" fill="#33405a" opacity="0"/>
    <g id="hSun"><circle cx="800" cy="330" r="92" fill="#ffdf9c" ${FINE}/></g><g id="hMoon"><path d="M830,236 a98,98 0 1 0 82,148 a80,80 0 1 1 -82,-148z" fill="#f7ecd2" ${FINE}/></g>
    ${X.clock("big", 800, 740, 2.75)}
    <g transform="translate(300 660) rotate(-5) scale(1.08)"><g id="ph">${K.phone("m", { name: "Giulia", msgs: [[["The bar,", "at 8?"], 0], [["See you there!"], 1]], ys: [-240, -30] })}</g></g>`;

  const ALARM = `<rect x="-800" y="-800" width="2700" height="2900" fill="#3a465e"/><rect id="aM" x="-800" y="-800" width="2700" height="2900" fill="#f3e0ba" opacity="0"/><g id="aSun"><circle cx="540" cy="520" r="330" fill="#ffdf9c" opacity=".9"/></g>
    <rect x="-800" y="1090" width="2700" height="400" fill="${C.wood}" ${ST}/>
    <g transform="translate(540 690)"><g id="al"><rect x="-235" y="-430" width="470" height="860" rx="62" fill="${C.ink}"/><rect x="-208" y="-400" width="416" height="800" rx="40" fill="${C.paper}"/><text x="0" y="-20" text-anchor="middle" class="ser" font-size="170" letter-spacing="-6" fill="${C.espresso}">7:30</text><rect x="-130" y="90" width="260" height="92" rx="46" fill="${C.terra}" ${ST}/><path d="M-26,152 q0,-46 26,-46 q26,0 26,46z M-8,160 h16" fill="${C.white}" stroke="${C.white}" stroke-width="5"/></g></g>
    ${[-1, 1].map(s => `<g id="ring${s}"><path d="M${540 + s * 290},560 q${s * 46},90 0,180 M${540 + s * 350},520 q${s * 70},130 0,260" fill="none" stroke="${C.terra}" stroke-width="14" stroke-linecap="round"/></g>`).join("")}`;

  const front = (x, night) => `<g transform="translate(${x} 0)"><rect x="-190" y="430" width="380" height="870" fill="${night ? "#54607a" : "#ecd0a3"}" ${ST}/><rect x="-160" y="700" width="150" height="600" rx="6" fill="${night ? "#2a2420" : C.olive}" ${ST}/><circle cx="-32" cy="1010" r="9" fill="${C.gold}"/>
      <rect x="20" y="760" width="146" height="270" rx="6" fill="${night ? "#ffcf7d" : "#fff3d6"}" ${ST}/><path d="M-206,620 H206 L226,712 H-226Z" fill="${night ? "#3f3a55" : C.terra}" ${ST}/><rect x="-110" y="490" width="220" height="96" rx="14" fill="${night ? C.ink : C.white}" ${ST}/><text x="0" y="562" text-anchor="middle" class="ser" font-size="76" letter-spacing="8" fill="${night ? "#ffcf7d" : C.terra}">BAR</text>
      <g transform="translate(92 1030) scale(${night ? 1.25 : .95})">${night ? K.tumbler() : K.cup()}</g></g>`;
  const TWO = `<rect x="-800" y="-800" width="2700" height="2900" fill="#f8e6c4"/><rect x="540" y="1300" width="1400" height="900" fill="#d9c09a"/><g id="sunT"><circle cx="890" cy="330" r="90" fill="#ffdf9c" ${FINE}/></g><g id="tR">${front(810, 0)}</g>
    <g id="tL"><rect x="-800" y="-800" width="1340" height="2900" fill="#33405a"/><rect x="-800" y="1300" width="1340" height="900" fill="#272f43"/><path d="M200,270 a70,70 0 1 0 60,106 a58,58 0 1 1 -60,-106z" fill="#f7ecd2"/>${front(270, 1)}</g>`;

  window.buildScenes = (stage) => X.mount(stage, [BAR, HOOK, ALARM, TWO]);

  window.animate = (tl, TM, pills) => {
    const S = window.STAGE.start(tl, TM, pills), { t, s, total } = S, show = K.show;
    const ev = s("evening"), wa = s("waiting"), al = s("alarm"), mo = s("morning"), no = s("noon"), ap = s("aperitivo"), an = s("answer"), two = t("answer", 1) - .1, en = s("end");
    S.scene(1, 0, ev); S.scene(0, ev, al); S.scene(2, al, mo); S.scene(0, mo, two); S.scene(3, two, en); S.scene(0, en);
    S.wipe(ev, wa, al, mo, no, ap, two, en);
    S.hide("adaCup", "ninoCup", "marcoCup", "marcoPan", "marcoW", "giuCup", "giuCor", "giuW", "samCup", "samW", "c1", "c2", "pl1", "pl2", "w1", "w2", "ol", "m_1", "hMoon");
    [["8 PM", ev, wa], ["8 AM", wa, al], ["8 AM", mo, no], ["9 AM", no, t("noon", 1) - .05], ["1 PM", t("noon", 1) - .05, ap], ["7 PM", ap, two], ["8 AM", en, total + 1]].forEach(p => S.pill(...p));
    /* the time of day, all at once: 0 morning, 1 day, 2 dusk, 3 night */
    const hour = (k, at) => { [["morning", 0], ["dusk", 2], ["night", 3]].forEach(([n, i]) => ["sky_", "win_"].forEach(p => tl.set("#" + p + n, { opacity: i === k ? 1 : 0 }, at))); ["sky_sun", "win_sun"].forEach(i => tl.set("#" + i, { opacity: k < 3 ? 1 : 0 }, at)); tl.set("#win_moon", { opacity: k === 3 ? 1 : 0 }, at); tl.set("#veil", { opacity: [0, 0, .16, .42][k] }, at); tl.set("#lamp", { opacity: k > 1 ? 1 : 0 }, at); };
    const only = (at, ...ids) => ["c1", "c2", "pl1", "pl2", "w1", "w2", "ol"].forEach(i => show(i, at, ids.includes(i)));

    /* hook: a message, an answer, twelve hours too many */
    S.set(1, [540, 1060, .97]); K.cam("cam1", [540, 1060, .97], [540, 1050, 1.03], 0, ev + .3, "none");
    S.clock("big", 8, 8, 0); tl.fromTo("#ph", { rotation: -2, svgOrigin: "0 0" }, { rotation: 2, duration: .09, yoyo: true, repeat: 5, ease: "sine.inOut", svgOrigin: "0 0", immediateRender: false }, .1);
    const h2 = t("hook", 1); tl.set("#m_1", { opacity: 1 }, h2 - .75); tl.fromTo("#m_1", { scale: .3, svgOrigin: "180 20" }, { scale: 1, duration: .35, ease: "back.out(2)", svgOrigin: "180 20", immediateRender: false }, h2 - .75);
    S.clock("big", 8, 20, h2 - .1, 1.5, "power2.inOut"); S.fade("hN", 0, 1, h2 + .2, .9); K.from("hSun", { y: 0 }, { y: 420 }, h2 - .1, .9, "power1.in"); tl.set("#hSun", { opacity: 0 }, h2 + .75); show("hMoon", h2 + .7); K.from("hMoon", { y: 300 }, { y: 0 }, h2 + .7, .8, "back.out(1.3)");

    /* eight in the evening */
    const ada = S.on("ada", ev, al); R.stage("ada", mo, two); R.stage("ada", en, total);
    const samN = S.on("samN", ev, wa), sam = S.on("sam", mo, two); R.stage("sam", en, total);
    R.stage("marco", t("noon", 1) - .05, ap); const giu = S.on("giulia", wa, al); R.stage("giulia", mo, no); R.stage("giulia", ap, two); R.stage("giulia", en, total);
    const marco = S.on("marco", mo, no), nino = S.on("nino", mo, no);
    hour(3, ev); S.clock("clk", 20, 20, ev); S.cam(0, [620, .88], [520, .92], ev, wa - ev);
    ada.at(ev, 215, 1, "EASY", { hF: ["b", 130, 26], hB: ["b", 120, 10], hd: 7 }).hand(ev, "grip"); show("adaCup", ev);
    for (let x = ev + .2; x < wa - .4; x += .5) ada.key(x, .25, { hB: ["b", 150, -2], tilt: 9 }, "sine.inOut").key(x + .25, .25, { hB: ["b", 112, 16], tilt: -5 }, "sine.inOut");
    samN.at(ev, 1180, -1, "EASY", { hd: -3 }).walk(ev, 1.9, 700, 2, { pre: .15 }).wave(ev + 1.95, 2); K.mood("samN", "happy", ev);
    const e2 = t("evening", 1); ada.key(e2 - .1, .35, { hd: -6 }); samN.key(ev + 3.15, .4, { hF: ["s", 0, 0], wF: 0 }); K.mood("samN", "wow", e2 + .3); samN.surprise(Math.max(e2 + .25, ev + 3.6)).key(e2 + 1.15, .4, { hd: -12 });

    /* twelve hours before: Giulia, two coffees */
    hour(0, wa); only(wa, "c1", "c2"); show("adaCup", wa, false); S.clock("clk", 8, 8, wa); S.cam(0, [540, .9], [520, .98], wa, al - wa);
    ada.at(wa, 190, 1, "COUNTER", { hF: ["g", 120, -490], hB: ["g", 96, -488], sp: 2, ch: 4 }).hand(wa, "open"); giu.at(wa, 690, -1, "COUNTER", { hd: 0 }); K.mood("giulia", "calm", wa);
    giu.gaze(wa + .7, -16, .5).gaze(wa + 1.7, 2, .45); S.clock("clk", 8, 8.5, t("waiting", 1) - .5, 1.5); giu.key(t("waiting", 1) - .1, .4, { hF: ["b", 130, -6], wF: -40, sh: 12, hd: -12 }, "sine.inOut").key(t("waiting", 1) + .7, .5, { hF: ["g", 176, -490], wF: -25, sh: 0, hd: 9 }); K.mood("giulia", "worried", t("waiting", 1)); ada.gaze(t("waiting", 1) + .2, -7).gaze(t("waiting", 1) + 1.2, 6);
    

    /* the alarm */
    S.set(2, [540, 1060, .97]); K.cam("cam2", [540, 1060, .97], [540, 1060, 1.02], al, mo - al + .3, "none"); K.from("aSun", { y: 900 }, { y: 0 }, al + .1, 1.5, "power2.out"); S.fade("aM", 0, 1, al + .2, 1.2);
    tl.fromTo("#al", { rotation: -3, svgOrigin: "0 400" }, { rotation: 3, duration: .07, yoyo: true, repeat: 23, ease: "sine.inOut", svgOrigin: "0 400", immediateRender: false }, al + .25);
    [-1, 1].forEach(k => tl.fromTo("#ring" + k, { opacity: 1 }, { opacity: .15, duration: .2, yoyo: true, repeat: 9, immediateRender: false }, al + .2));

    /* the morning: everybody, for two minutes */
    hour(0, mo); only(mo, "pl2"); S.clock("clk", 8, 8, mo); S.cam(0, [560, .84], [560, .86], mo, no - mo, "none");
    ada.at(mo, 190, 1, "COUNTER", { hF: ["g", 130, -490], hB: ["g", 100, -488] }).nod(mo + .8, 2, 8);
    giu.at(mo, 395, 1, "EASY", "CHEST", { hB: ["s", 0, 0] }).hand(mo, "grip"); show("giuCup", mo); K.mood("giulia", "happy", mo);
    marco.at(mo, 660, -1, "EASY", "CHEST").hand(mo, "grip"); show("marcoCup", mo); nino.at(mo, 885, -1, "EASY", "CHEST", { sp: 4, ch: 8 }).hand(mo, "grip"); show("ninoCup", mo);
    sam.at(mo, 1240, -1, "EASY").walk(mo + .15, 1.1, 1080, 1); K.mood("sam", "wow", mo + 1.1); sam.gaze(mo + 1.3, -7).gaze(mo + 2.3, 4);
    giu.nod(mo + .5, 2, 7); marco.sip(mo + .5); nino.sip(mo + 1.5); giu.sip(mo + 1.9);
    const m2 = t("morning", 1); show("giuCup", m2 + .55, false); show("giuCor", m2 + .55); show("pl2", m2 + .55, false); giu.take(m2 + .1, 176, -500).bite(m2 + .75);
    marco.key(m2 + .2, .4, { hd: -5 }); marco.laugh(m2 + .55, 2); show("marcoCup", m2 + 1.2, false); show("c2", m2 + 1.2); marco.drop(m2 + .72 + .04, 176, -500).down(m2 + 1.5).turn(m2 + 1.6, 1).walk(m2 + 1.7, 1.5, 1400, 1.75);
    show("ninoCup", m2 + .9, false); nino.down(m2 + .85).turn(m2 + .95, 1).walk(m2 + 1.05, 1.5, 1480, 1.75); ada.wave(m2 + 1.5, 1); sam.gaze(m2 + 1.2, -6).key(m2 + 2.2, .3, { hd: 2 });

    /* lunch: waiting for the night */
    hour(1, no); only(no, "pl1"); show("giuCor", no, false); show("giuCup", no, false); S.cam(0, [520, .9], [500, .96], no, ap - no);
    const n2 = t("noon", 1); S.clock("clk", 9, 13, no + .3, n2 - no - .2); sam.at(no, 690, -1, "COUNTER").gaze(no + .5, -15, .5); K.mood("sam", "calm", no); sam.gaze(n2 - .2, 5, .4);
    ada.at(no, 190, 1, "COUNTER", { hF: ["g", 120, -490], hB: ["g", 96, -488] }); marco.at(n2 - .05, 400, 1, "EASY", "CHEST").hand(n2, "grip"); show("marcoPan", n2 - .05); S.wipe(n2 - .05);
    marco.bite(n2 + .35); K.mood("marco", "happy", n2); ada.point(n2 + .3, 150, 10).key(n2 + 1.35, .5, { hF: ["g", 130, -490], wF: -25, hd: 0 }).hand(n2 + 1.5, "open"); sam.key(n2 + .9, .45, { hd: 8, sp: 7, ch: 12 }); K.mood("sam", "wow", n2 + .8); sam.nod(n2 + 1.5, 1, 7, 2);

    /* toward evening */
    hour(2, ap); only(ap, "w1", "w2", "ol"); show("marcoPan", ap, false); S.clock("clk", 13, 19, ap + .15, 1.3); S.cam(0, [580, .86], [640, .9], ap, two - ap);
    ada.at(ap, 190, 1, "COUNTER", { hF: ["g", 84, -500], hB: ["g", 70, -488] }); sam.at(ap, 690, -1, "COUNTER"); K.mood("sam", "calm", ap); giu.at(ap, 1310, -1, "EASY").walk(ap + .1, 1.3, 1015, 1.25).wave(ap + 1.3, 1); K.mood("giulia", "happy", ap);
    ["w1", "w2"].forEach((w, i) => K.from(w, { y: -120, opacity: 0 }, { y: 0, opacity: 1 }, ap + .5 + i * .25, .35, "power2.in")); ada.key(ap + .4, .4, { hF: ["g", 176, -560], sp: 9, ch: 14 }).key(ap + 1.1, .5, { hF: ["g", 120, -490], sp: 4, ch: 7 });
    sam.gaze(ap + .9, 8); K.mood("sam", "wow", ap + 1.1); const a2 = t("aperitivo", 1);
    sam.take(a2 - .1, 262, -520, "samW", "w2", .45).key(a2 + .45, .5, { hF: ["b", 140, 0], sp: 3, ch: 5, hd: -4, wF: 0 }).turn(a2 + .6, 1).nod(a2 + 1.15, 1, 7); K.mood("sam", "happy", a2);
    giu.down(a2 + .1).nod(a2 + 1.1, 2, 8);

    /* the answer: you got the bar wrong */
    giu.laugh(an + .5, 3); sam.shrug(an + .25); sam.key(an + 1.7, .4, { hF: ["b", 130, 0], hB: ["s", 0, 0], wB: 0, wF: 0, hd: 4 }); giu.nod(an + 1.9, 1, 7); ada.nod(an + 1, 2, 8);
    S.set(3, [540, 1060, .97]); K.cam("cam3", [540, 1060, .97], [540, 1050, 1.01], two, en - two + .3, "none"); const r2 = t("answer", 2);
    gsap.set("#tR", { y: 900 }); K.from("tR", { y: 900 }, { y: 0 }, r2 - .15, .6, "back.out(1.15)"); gsap.set("#sunT", { y: 700 }); K.from("sunT", { y: 700 }, { y: 0 }, r2 + .1, 1, "power2.out"); K.from("tL", { x: -700 }, { x: 0 }, two, .6, "power3.out");

    /* eight, the right one */
    hour(0, en); only(en); ["samW", "giuW"].forEach(i => show(i, en, false)); S.clock("clk", 8, 8, en); S.cam(0, [590, .9], [545, 1.0], en, total - en, "sine.out");
    ada.at(en, 190, 1, "COUNTER", { hF: ["g", 120, -490], hB: ["g", 96, -488] }).nod(en + 1.1, 2, 8);
    giu.at(en, 400, 1, "EASY", "CHEST").hand(en, "grip"); show("giuCup", en); K.mood("giulia", "happy", en); show("c2", en);
    sam.at(en, 1150, -1, "EASY").walk(en, 1.5, 690, 1.75, { pre: .2 }); K.mood("sam", "happy", en); giu.nod(en + 1.2, 1, 9);
    sam.take(en + 1.65, 190, -500, "samCup", "c2").hand(en + 2.05, "grip").key(en + 2.2, .5, { hF: ["b", 140, -6], sp: 2, ch: 4, hd: -3 }); giu.key(en + 2.2, .5, { hF: ["b", 136, -6], hd: -3 });
    sam.sip(en + 3.2); giu.sip(en + 3.35); sam.nod(en + 5.1, 1, 6, 2);
    ["sam", "giulia", "ada", "marco", "samN", "nino"].forEach((p, i) => K.blink(p, Array.from({ length: Math.ceil(total / 2.9) }, (_, k) => .9 + i * .47 + k * 2.9).filter(x => x < total - .3)));
    S.finish();
  };
})();
