/* Variant C: places and cast. Every piece returns SVG markup; a story stacks the pieces it needs,
   back to front, in its own scenes.js. World units: the floor is y = 1300, a person is about 800 tall.
   One world holds the bar (x -20..1060), its door (x 1060..1100) and the square outside (x 1100..2450). */
(function () {
  const K = window.KIT, { C, g, cup, coin, table, chair, counter, machine } = K, F = 1300;
  const ST = `stroke="${C.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, FINE = `stroke="${C.roast}" stroke-width="3" stroke-linejoin="round" opacity=".9"`;

  /* ---------- cast: the same people come back in every story ---------- */
  const CAST = {
    sam: { skin: C.skin, shirt: C.terra, shirtD: C.terraD, hair: "#33211a", hairStyle: "bob", pants: "#5b6a73", pantsD: "#465259", bag: C.gold, shoes: C.white },   // the visitor: the viewer
    ada: { shirt: C.white, shirtD: "#eadfcd", hair: "#6b4528", hairStyle: "bun", apron: C.olive, skin: "#d99f74", pants: "#4a3d35", pantsD: "#3b302a", shoes: C.ink, tucked: 1 },   // the barista: the guide
    giulia: { shirt: C.gold, shirtD: "#b97f2b", hair: "#7a3b22", hairStyle: "long", skin: "#e8b891", pants: "#3f4a52", pantsD: "#323b42", shoes: C.terraD },   // the Italian friend
    marco: { shirt: "#5d7486", shirtD: "#4a5f70", hair: "#2b211c", hairStyle: "curly", skin: "#c98d62", pants: C.roast, pantsD: "#54402c", shoes: C.ink },   // a regular
    nino: { shirt: "#8a7a66", shirtD: "#75664f", hair: "#b8b0a6", hairStyle: "short", skin: "#dda67c", pants: "#4b4540", pantsD: "#3b3632", shoes: C.ink },   // an older regular
    old: { shirt: "#8a7a66", shirtD: "#75664f", hair: "#4a3a2c", hairStyle: "short", pants: C.roast, pantsD: "#54402c", shoes: C.ink, skin: C.skin },   // a man of another century
  };
  const wear = (who, o) => Object.assign({}, CAST[who], o);

  /* ---------- small pieces ---------- */
  const shelf = (x, y, w) => `${Array.from({ length: Math.floor(w / 62) }, (_, i) => { const c = [C.olive, C.terra, C.gold, C.roast][(i * 3) % 4], h = 88 + (i * 37) % 46; return `<path d="M${x + 18 + i * 62},${y} v${-h + 30} q0,-10 10,-14 v-28 h16 v28 q10,4 10,14 v${h - 30}z" fill="${c}" ${FINE}/><rect x="${x + 21 + i * 62}" y="${y - h / 2}" width="30" height="22" fill="${C.white}" opacity=".85"/>`; }).join("")}<rect x="${x}" y="${y}" width="${w}" height="16" rx="4" fill="${C.wood}" ${FINE}/>`;
  const win = (x, y, w, h, c) => `<path d="M${x},${y + h} V${y + w / 2} Q${x},${y} ${x + w / 2},${y} Q${x + w},${y} ${x + w},${y + w / 2} V${y + h}Z" fill="${c || "#b7c4c0"}" ${FINE}/><path d="M${x + w / 2},${y} V${y + h} M${x},${y + h * .55} H${x + w}" stroke="${C.roast}" stroke-width="3" opacity=".7"/><rect x="${x - 10}" y="${y + h}" width="${w + 20}" height="12" fill="${C.paper}" ${FINE}/>`;
  const house = (x, w, top, col, n) => `<rect x="${x}" y="${top}" width="${w}" height="${F - top}" fill="${col}" ${FINE}/><path d="M${x - 16},${top} l16,-34 h${w} l16,34z" fill="${C.terra}" ${FINE}/>${Array.from({ length: n }, (_, k) => [0, 1, 2].map(j => top + 70 + j * 230 < F - 220 ? win(x + 46 + k * ((w - 92 - 80) / Math.max(1, n - 1)), top + 70 + j * 230, 80, 140) : "").join("")).join("")}`;
  /* clock: hands <id>_h and <id>_m, moved with S.clock() */
  const clock = (id, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="68" fill="${C.white}" ${ST}/>${[0, 3, 6, 9].map(h => `<path d="M0,-56 v9" transform="rotate(${h * 30})" stroke="${C.roast}" stroke-width="5" stroke-linecap="round"/>`).join("")}<g id="${id}_m"><path d="M0,0 V-46" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/></g><g id="${id}_h"><path d="M0,0 V-31" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/></g><circle r="7" fill="${C.terra}"/></g>`;
  /* sky: a stack of skies, fade the ids <id>_morning, _dusk, _night; sun <id>_sun and moon <id>_moon */
  const DEFS = `<linearGradient id="duskG" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#d98f6e"/><stop offset=".85" stop-color="#f0b47c"/><stop offset="1" stop-color="#fbd79a"/></linearGradient><linearGradient id="mornG" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#cfdcdc"/><stop offset="1" stop-color="#f8e6c4"/></linearGradient>`;
  const skies = (id, x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e9dfcc"/><rect id="${id}_morning" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#mornG)" opacity="0"/><rect id="${id}_dusk" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#duskG)" opacity="0"/><rect id="${id}_night" x="${x}" y="${y}" width="${w}" height="${h}" fill="#33405a" opacity="0"/>`;

  /* ---------- places ---------- */
  const square = (id = "sky") => `${skies(id, -2200, -2600, 6800, 3900)}<g id="${id}_sun"><circle cx="2120" cy="560" r="96" fill="#ffdf9c" ${FINE}/></g>
    <path d="M2380,${F} V250 L2430,90 L2480,250 V${F}Z" fill="#d9bb92" ${FINE}/>${house(1150, 330, 720, "#ecd0a3", 2)}${house(1480, 400, 800, "#e0ae88", 3)}${house(1880, 360, 700, "#efdcb6", 2)}${house(2500, 560, 740, "#e3bd94", 3)}
    <rect x="-2200" y="${F}" width="6800" height="2600" fill="#d9c09a"/>`;
  /* the room of the bar; o.wall = markup on the wall right of the clock (the price list, a window, a poster) */
  const room = (o = {}) => `<rect x="-60" y="-900" width="1160" height="2200" fill="#dcb98b" ${FINE}/><rect x="-20" y="230" width="1080" height="1070" fill="#f1dcba" ${FINE}/><rect x="-18" y="960" width="1076" height="340" fill="#e7c79c"/><path d="M-20,960 H1060" stroke="${C.roast}" stroke-width="5"/><rect x="-60" y="${F}" width="1160" height="1600" fill="#c9a478"/>
    ${shelf(20, 560, 430)}${shelf(20, 710, 430)}${clock(o.clock || "clk", 600, 400)}${o.wall || ""}`;
  const door = () => `<path d="M1100,600 H1330 L1362,700 H1100Z" fill="${C.terra}" ${ST}/><path d="M1150,600 h46 l10,100 h-50z M1244,600 h42 l26,100 h-46z" fill="${C.white}"/><rect x="1060" y="230" width="42" height="1070" fill="#c99c68" ${ST}/>`;
  const barCounter = () => `<g transform="translate(-20 ${F})">${counter(560, 440)}</g>${g(80, F - 444, .8, machine())}`;
  /* a window on the bar wall: shows the time of day (ids <id>_morning.. _night, _sun, _moon) */
  const window_ = (id, x = 790, y = 400, w = 210, h = 330) => `<clipPath id="${id}_c"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath><g clip-path="url(#${id}_c)">${skies(id, x, y, w, h)}<g id="${id}_sun"><circle cx="${x + w * .62}" cy="${y + 90}" r="38" fill="#ffdf9c" ${FINE}/></g><g id="${id}_moon" opacity="0"><path d="M${x + w * .66},${y + 52} a42,42 0 1 0 34,62 a34,34 0 1 1 -34,-62z" fill="#f7ecd2"/></g><path d="M${x},${y + h} v-90 h60 v-40 l30,-24 l30,24 v40 h50 v-26 h50 v116z" fill="#d9a884" ${FINE}/></g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="${C.wood}" stroke-width="18"/><path d="M${x + w / 2},${y} v${h} M${x},${y + h * .5} h${w}" stroke="${C.wood}" stroke-width="9"/><rect x="${x - 22}" y="${y + h}" width="${w + 44}" height="18" rx="6" fill="${C.wood}" ${ST}/>`;
  const priceList = () => `<g transform="translate(890 640)"><g id="lst"><rect x="-150" y="-230" width="300" height="460" rx="14" fill="${C.wood}" ${ST}/><rect x="-130" y="-210" width="260" height="420" rx="6" fill="#42362f" ${ST}/>
    <text x="0" y="-146" text-anchor="middle" class="ser" font-style="italic" font-size="54" fill="${C.hazel}">listino</text><path d="M-100,-118 H100" stroke="${C.crema}" stroke-width="3"/>
    <g id="hl1"><rect x="-118" y="-98" width="236" height="134" rx="12" fill="${C.olive}"/></g><g id="hl2"><rect x="-118" y="58" width="236" height="134" rx="12" fill="${C.terra}"/></g>
    <text x="-100" y="-48" class="ser" font-size="36" fill="${C.white}">al banco</text><g transform="translate(-62 20) scale(.44)">${cup({ steam: false })}</g><text x="96" y="16" text-anchor="end" class="ser" font-size="56" fill="${C.white}">€</text>
    <text x="-100" y="108" class="ser" font-size="36" fill="${C.white}">al tavolo</text><g transform="translate(-62 176) scale(.44)">${cup({ steam: false })}</g><text x="96" y="172" text-anchor="end" class="ser" font-size="56" letter-spacing="-3" fill="${C.white}">€€</text></g></g>`;
  /* night falls indoors: a veil to fade in (id) and two lamps whose light fades in with it (<id>_l) */
  const night = (id) => `<rect id="${id}" x="-20" y="230" width="1080" height="1070" fill="#2b2f45" opacity="0"/>`;
  const lamps = (id) => `<g id="${id}" opacity="0">${[300, 760].map(x => `<path d="M${x - 50},330 L${x - 330},1300 H${x + 330} L${x + 50},330Z" fill="#ffd98a" opacity=".2"/>`).join("")}</g>${[300, 760].map(x => `<path d="M${x},230 v50" stroke="${C.ink}" stroke-width="5"/><path d="M${x - 62},332 Q${x - 54},276 ${x},276 Q${x + 54},276 ${x + 62},332Z" fill="${C.terra}" ${ST}/>`).join("")}`;
  /* a home kitchen (x -60..1140): window, stove at x 250, worktop at y 860 */
  const kitchen = (id = "kw") => `<rect x="-900" y="-1400" width="2900" height="2700" fill="#eeddc0"/><path d="M-900,930 H2000" stroke="${C.roast}" stroke-width="5"/><rect x="-900" y="600" width="1900" height="330" fill="#e2e0d0"/>${Array.from({ length: 19 }, (_, i) => `<path d="M${-900 + i * 100},600 V930" stroke="#cdc9b4" stroke-width="4"/>`).join("")}${[682, 765, 848].map(y => `<path d="M-900,${y} H1000" stroke="#cdc9b4" stroke-width="4"/>`).join("")}<path d="M-900,600 H1000 V930" fill="none" stroke="${C.roast}" stroke-width="4"/>
    <rect x="-900" y="${F}" width="2900" height="1700" fill="#cfa878"/>${window_(id, 420, 240, 260, 300)}${shelf(-40, 480, 330)}
    <rect x="-900" y="870" width="1560" height="430" fill="#9aa37c" ${ST}/>${[-180, 120, 420].map(x => `<rect x="${x}" y="930" width="230" height="330" rx="8" fill="#87916b" ${FINE}/><circle cx="${x + 200}" cy="1085" r="9" fill="${C.gold}"/>`).join("")}<rect x="-900" y="850" width="1590" height="34" rx="8" fill="${C.white}" ${ST}/>
    <rect x="130" y="836" width="260" height="16" rx="6" fill="${C.ink}"/>`;
  /* an empty page of paper with a floor: for history, maps, words */
  const plain = (floor = true) => `<rect x="-800" y="-800" width="2700" height="2900" fill="${C.paper}"/>${floor ? `<rect x="-800" y="${F}" width="2700" height="1500" fill="#dfc49a"/>` : ""}`;
  const svg = (i, inner) => `<svg class="sc" id="sc${i}" viewBox="0 0 1080 1920" width="1080" height="1920">${i ? "" : `<defs>${DEFS}</defs>`}<g id="cam${i}">${inner}</g></svg>`;

  window.CAST = CAST;
  window.SETS = { F, ST, FINE, wear, shelf, win, house, clock, skies, square, room, door, barCounter, window: window_, priceList, night, lamps, kitchen, plain, svg,
    /* puts the scenes in the page, scene 0 first (lowest) */
    mount: (stage, scenes) => { stage.innerHTML = scenes.map((s, i) => svg(i, s)).join(""); } };
})();
