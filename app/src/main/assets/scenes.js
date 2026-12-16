// Resim Tasviri (Present Continuous) – 11. sınıf temalarından gerçekçi, hareketli çizimler
// Her sahne: draw() -> SVG (800x500), items: resimdeki numara konumu (x,y) + EN/TR cümle
const { person: P, desk, laptop, book, tree, cloud, bird, rain, sun, steam, smoke, grad, rot, mov, fade } = ART;
const SK = ["#f1c27d", "#e0ac69", "#c68642", "#ffdbac", "#a86b3c"];

const SCENES = [
  { theme: "Theme 1 · School Life", en: "In the Classroom", tr: "Sınıfta", c: "#1f5fbf",
    draw: () => `<defs>${grad("w1", [[0, "#efe6d2"], [1, "#e0d2b5"]])}${grad("f1", [[0, "#c08f5d"], [1, "#9c6b3f"]])}${grad("g1", [[0, "#7f97ab"], [1, "#c5d2dc"]])}</defs>
      <rect width="800" height="330" fill="url(#w1)"/><rect y="330" width="800" height="170" fill="url(#f1)"/>
      ${[360, 400, 440, 480].map(y => `<path d="M0 ${y}H800" stroke="#000" opacity=".07"/>`).join("")}
      ${[250, 550].map(x => `<rect x="${x - 40}" y="0" width="80" height="10" fill="#ddd"/><ellipse cx="${x}" cy="14" rx="60" ry="10" fill="#fff8d0" opacity=".6">${fade([.4, .7, .4], 3)}</ellipse>`).join("")}
      <rect x="230" y="50" width="340" height="150" rx="4" fill="#2e5945" stroke="#6b4a2b" stroke-width="8"/>
      <g fill="#f4f1e8" font-family="Comic Sans MS, cursive" text-anchor="middle"><text x="400" y="92" font-size="24">Present Continuous</text><text x="400" y="128" font-size="20">am / is / are + V-ing</text><text x="400" y="165" font-size="17" opacity=".85">She is reading a book.</text></g>
      <rect x="640" y="60" width="120" height="150" fill="url(#g1)" stroke="#fff" stroke-width="8"/>${rain(644, 64, 112, 142)}<path d="M700 60v150M640 135h120" stroke="#fff" stroke-width="5"/>
      <circle cx="150" cy="80" r="24" fill="#fff" stroke="#555" stroke-width="3"/><path d="M150 80v-12" stroke="#333" stroke-width="3"/><path d="M150 80h14" stroke="#c0392b" stroke-width="2">${rot([0, 360], 150, 80, 60)}</path>
      <rect x="10" y="140" width="80" height="190" fill="#8a5a33"/>${[160, 222, 284].map(y => `<rect x="10" y="${y + 40}" width="80" height="5" fill="#6b4a2b"/>` + ["#c0392b", "#2980b9", "#27ae60", "#f39c12", "#8e44ad"].map((c, i) => book(16 + i * 14, y, c)).join("")).join("")}
      ${P({ x: 125, y: 345, s: .95, skin: SK[3], hair: "long", hairC: "#6b3e1e", top: "#8e44ad", pose: { hl: [-10, -102], hr: [10, -102], anim: { body: 2, bodyDur: 4 } }, held: book(0, -96, 0, true) })}
      ${P({ x: 610, y: 345, s: 1.15, skin: SK[0], hair: "bun", hairC: "#3a2416", top: "#7a3e65", glasses: true, pose: { hl: [-62, -142], anim: { l: 8, dur: 1.6 } } })}
      ${P({ x: 250, y: 470, skin: SK[1], hair: "long", hairC: "#2b1a12", top: "#e07a5f", pose: { sit: 1, hr: [26, -150], hl: [-14, -70], anim: { r: 12, dur: .9 } } })}
      ${P({ x: 420, y: 470, skin: SK[2], hair: "short", top: "#4a7c59", pose: { sit: 1, hl: [-14, -72], hr: [10, -72], anim: { r: 5, dur: .5 } } })}
      ${P({ x: 568, y: 470, skin: SK[0], hair: "short", hairC: "#7a4b25", top: "#5b6abf", pose: { sit: 1, hl: [-12, -72], hr: [22, -72] } })}
      ${P({ x: 652, y: 470, skin: SK[4], hair: "bun", top: "#f2b134", pose: { sit: 1, hl: [-26, -72], hr: [12, -72], anim: { l: 6, dur: 1.4 } } })}
      ${desk(170, 400, 160, 72)}${desk(350, 400, 140, 72)}${desk(510, 400, 200, 72)}
      <rect x="400" y="392" width="34" height="8" fill="#fff"/><path d="M425 392l10-8" stroke="#333" stroke-width="2"/>${laptop(610, 400)}`,
    items: [
      { x: 610, y: 150, en: "On the right, the teacher is pointing at the board and explaining the lesson.", tr: "Sağda öğretmen tahtayı gösteriyor ve dersi anlatıyor." },
      { x: 250, y: 270, en: "A girl in the front row is raising her hand to ask a question.", tr: "Ön sıradaki bir kız soru sormak için elini kaldırıyor." },
      { x: 420, y: 300, en: "The boy next to her is taking notes in his notebook.", tr: "Onun yanındaki oğlan defterine not alıyor." },
      { x: 640, y: 388, en: "Two students are working on a group project on a laptop.", tr: "İki öğrenci dizüstü bilgisayarda bir grup projesi üzerinde çalışıyor." },
      { x: 125, y: 180, en: "On the left, a student is reading a book next to the bookshelf.", tr: "Solda bir öğrenci kitaplığın yanında kitap okuyor." },
      { x: 735, y: 75, en: "It is raining heavily outside, so the lights are on.", tr: "Dışarıda şiddetli yağmur yağıyor, bu yüzden ışıklar açık." }
    ] },

  { theme: "Theme 2 · Classroom Life & Learning", en: "At the Science Fair", tr: "Bilim Fuarında", c: "#0e7c86",
    draw: () => `<defs>${grad("w2", [[0, "#e4eef1"], [1, "#cddde2"]])}</defs>
      <rect width="800" height="320" fill="url(#w2)"/><rect y="320" width="800" height="180" fill="#b9c3c7"/>
      <rect x="250" y="22" width="300" height="50" rx="6" fill="#c0392b"/><text x="400" y="56" text-anchor="middle" fill="#fff" font-size="26" font-weight="700" font-family="sans-serif">SCIENCE FAIR</text>
      ${[[90, 100], [700, 110]].map(([x, y]) => `<rect x="${x - 45}" y="${y}" width="90" height="120" fill="#fff" stroke="#9bb" stroke-width="3"/><path d="M${x - 30} ${y + 25}h60M${x - 30} ${y + 45}h45M${x - 30} ${y + 65}h55" stroke="#9aa" stroke-width="4"/><rect x="${x - 30}" y="${y + 80}" width="60" height="28" fill="#a7d8de"/>`).join("")}
      ${P({ x: 150, y: 420, s: .95, skin: SK[3], hair: "short", hairC: "#a0522d", top: "#2c82c9", pose: { lean: 22, hl: [-6, -112], hr: [22, -112] } })}
      ${P({ x: 340, y: 420, skin: SK[1], hair: "long", top: "#16a085", glasses: true, pose: { hr: [26, -112], hl: [-20, -95], anim: { r: 10, dur: 1.5 } } })}
      ${P({ x: 420, y: 420, skin: SK[0], hair: "bun", hairC: "#c58c4a", top: "#d35400", glasses: true, pose: { hl: [-24, -112], anim: { l: -8, dur: 1.8 } } })}
      ${P({ x: 545, y: 420, skin: SK[2], hair: "short", top: "#34495e", pose: { hr: [34, -128], anim: { r: 10, dur: 1.3 } } })}
      ${P({ x: 670, y: 420, skin: SK[0], hair: "long", hairC: "#4a2a12", top: "#9b59b6" })}
      ${[[80, 180], [290, 180], [500, 210]].map(([x, w]) => `<rect x="${x}" y="330" width="${w}" height="10" fill="#1f4e79"/><path d="M${x} 340h${w}v80h-${w}z" fill="#2b6cb0"/><path d="M${x} 340h${w}v8h-${w}z" fill="#000" opacity=".15"/>`).join("")}
      <g transform="translate(180 330)"><rect x="-16" y="-6" width="32" height="6" fill="#333"/><path d="M8 -6v-30l-14-22" stroke="#444" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-22" y="-66" width="10" height="16" rx="2" fill="#222" transform="rotate(-35 -17 -58)"/><rect x="-14" y="-26" width="24" height="4" fill="#666"/><ellipse cx="-2" cy="-28" rx="6" ry="2" fill="#7fbf3f"/></g>
      <g transform="translate(380 330)"><rect x="-40" y="-8" width="80" height="8" fill="#8b5a2b"/>${[["#e74c3c", -28], ["#3498db", -8], ["#2ecc71", 12], ["#f1c40f", 30]].map(([c, x]) => `<rect x="${x - 5}" y="-44" width="10" height="38" rx="5" fill="#fff" opacity=".6" stroke="#ccc"/><rect x="${x - 4}" y="-24" width="8" height="18" rx="4" fill="${c}"/><circle cx="${x}" cy="-22" r="2" fill="#fff" opacity="0">${mov([[0, 0], [0, -22]], 1.6, (x + 30) / 40)}${fade([0, .9, 0], 1.6, (x + 30) / 40)}</circle>`).join("")}
        <path d="M54 0l-14-30v-18h12v18l-14 30z" transform="translate(10 0)" fill="#9b59b6" opacity=".7" stroke="#aaa"/></g>
      <g transform="translate(605 330)"><rect x="-22" y="-56" width="44" height="40" rx="6" fill="#95a5a6"/><rect x="-16" y="-84" width="32" height="26" rx="6" fill="#bdc3c7"/>
        <circle cx="-7" cy="-72" r="4" fill="#3ff"><animate attributeName="r" values="4;4;.5;4" keyTimes="0;.85;.92;1" dur="3s" repeatCount="indefinite"/></circle><circle cx="7" cy="-72" r="4" fill="#3ff"><animate attributeName="r" values="4;4;.5;4" keyTimes="0;.85;.92;1" dur="3s" repeatCount="indefinite"/></circle>
        <path d="M0 -84v-10" stroke="#555" stroke-width="2"/><circle cx="0" cy="-96" r="3" fill="#e74c3c">${fade([1, .2, 1], 1)}</circle>
        <g>${rot([10, -50, 10], 22, -48, 2)}<path d="M22 -48h20v18" stroke="#7f8c8d" stroke-width="7" fill="none" stroke-linecap="round"/></g><path d="M-22 -48h-16v16" stroke="#7f8c8d" stroke-width="7" fill="none" stroke-linecap="round"/>
        <rect x="-20" y="-16" width="40" height="12" rx="4" fill="#555"/></g>
      ${P({ x: 570, y: 498, s: 1.15, skin: SK[3], hair: "bald", hairC: "#777", top: "#2d3436", back: true })}
      ${P({ x: 650, y: 498, s: 1.15, skin: SK[1], hair: "bun", hairC: "#222", top: "#6c5ce7", back: true })}
      ${P({ x: 752, y: 490, s: 1.1, skin: SK[0], hair: "short", hairC: "#5a3d22", top: "#27ae60", pose: { hl: [-12, -150], hr: [12, -150] }, held: `<rect x="-17" y="-162" width="34" height="22" rx="4" fill="#222"/><circle cx="0" cy="-151" r="7" fill="#556"/><rect x="8" y="-160" width="6" height="4" fill="#fff">${fade([0, 0, 1, 0], 2.5)}</rect>` })}
      ${P({ x: 52, y: 490, s: 1.12, skin: SK[2], hair: "short", hairC: "#888", top: "#1e272e", glasses: true, pose: { hl: [-10, -104], hr: [10, -104] }, held: `<path d="M-14 -132h28q0 24-14 26q-14-2-14-26z" fill="#f1c40f"/><rect x="-3" y="-108" width="6" height="8" fill="#d4ac0d"/><rect x="-12" y="-101" width="24" height="6" fill="#7f6000"/>` })}`,
    items: [
      { x: 150, y: 250, en: "A boy is looking through a microscope at a tiny leaf.", tr: "Bir oğlan mikroskopla küçük bir yaprağa bakıyor." },
      { x: 380, y: 230, en: "Two girls are wearing goggles and doing a chemistry experiment.", tr: "İki kız koruyucu gözlük takıyor ve bir kimya deneyi yapıyor." },
      { x: 605, y: 200, en: "A team is presenting their robot to the judges.", tr: "Bir takım robotunu jüriye tanıtıyor." },
      { x: 752, y: 290, en: "A proud parent is taking photos of the projects.", tr: "Gururlu bir veli projelerin fotoğraflarını çekiyor." },
      { x: 52, y: 300, en: "The principal is holding the trophy and smiling.", tr: "Müdür kupayı tutuyor ve gülümsüyor." }
    ] },

  { theme: "Theme 3 · Personal Life & Well-Being", en: "A Healthy Morning in the Park", tr: "Parkta Sağlıklı Bir Sabah", c: "#2e8b57",
    draw: () => `<defs>${grad("s3", [[0, "#7fc2f2"], [1, "#e3f3ff"]])}${grad("h3", [[0, "#8cc96b"], [1, "#5e9e43"]])}</defs>
      <rect width="800" height="500" fill="url(#s3)"/>${sun(690, 78)}${cloud(220, 70, 1, 70)}${cloud(470, 110, .7, 50)}
      <path d="M0 250q200-60 400-10t400-20V500H0z" fill="#a7d38a"/><path d="M0 290q300-40 800 0V500H0z" fill="url(#h3)"/>
      <path d="M-20 500q260-150 820-170v40q-520 30-700 130z" fill="#dccaa3"/>
      ${tree(55, 330, 200)}${tree(760, 320, 180, "#4f9a3f")}${bird(-60, 110, 12)}${bird(-140, 140, 14, 3)}
      ${P({ x: 270, y: 380, skin: SK[3], hair: "short", hairC: "#4a3020", top: "#e74c3c", bottom: "#2c3e50", short: true, pose: { hl: [-24, -96], hr: [24, -96], lBend: 1, rBend: -1, anim: { legs: 24, swing: 18, legDur: .55 } } })}
      <path d="M392 432h96l14 14h-124z" fill="#8e44ad"/>
      ${P({ x: 440, y: 440, skin: SK[0], hair: "bun", hairC: "#2b1a12", top: "#f78fb3", pose: { hl: [-8, -196], hr: [8, -196], lBend: 1, rBend: -1, anim: { body: 2, bodyDur: 3 } } })}
      <g><g>${mov([[0, 0], [0, -2], [0, 0]], .5)}
        ${[[565, 372], [645, 372]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="27" fill="none" stroke="#222" stroke-width="5"/><g>${rot([0, 360], x, y, .8)}<path d="M${x - 25} ${y}h50M${x} ${y - 25}v50M${x - 18} ${y - 18}l36 36M${x + 18} ${y - 18}l-36 36" stroke="#999" stroke-width="1.2"/></g>`).join("")}
        <path d="M565 372l30-46h44l6 46M595 326l-8-16M639 326l6-18" stroke="#2980b9" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="578" y="304" width="22" height="6" rx="3" fill="#222"/><path d="M636 306h18" stroke="#222" stroke-width="5" stroke-linecap="round"/>
        ${P({ x: 592, y: 352, s: .9, skin: SK[2], hair: "cap", hairC: "#2c3e50", top: "#27ae60", short: true, pose: { sit: 1, hl: [44, -60], hr: [56, -58], fl: [6, 20], fr: [16, 20], anim: { legs: 14, legDur: .8 } } })}</g></g>
      <g><rect x="95" y="420" width="150" height="10" rx="3" fill="#8b5a2b"/><rect x="95" y="396" width="150" height="8" rx="3" fill="#8b5a2b"/><rect x="105" y="430" width="8" height="34" fill="#555"/><rect x="227" y="430" width="8" height="34" fill="#555"/></g>
      ${P({ x: 175, y: 460, skin: SK[0], hair: "bald", hairC: "#ccc", beard: "#ddd", glasses: true, top: "#8d6e63", pose: { sit: 1, hr: [8, -100], hl: [-16, -48], anim: { r: -6, dur: 3 } }, held: `<rect x="5" y="-118" width="9" height="24" rx="3" fill="#7fd3ff" opacity=".85"/>` })}
      <g>${mov([[0, 0], [30, 0], [0, 0]], 1.6)}<g transform="translate(330 468)"><ellipse cx="0" cy="-26" rx="30" ry="14" fill="#c98b4a"/><circle cx="30" cy="-38" r="13" fill="#c98b4a"/><path d="M36 -46l8-6v12z" fill="#8a5a2b"/><circle cx="34" cy="-40" r="2" fill="#222"/><ellipse cx="44" cy="-35" rx="5" ry="3" fill="#333"/>
        <path d="M-28 -30l-14-10" stroke="#c98b4a" stroke-width="5" stroke-linecap="round">${rot([-20, 20, -20], -28, -30, .3)}</path>
        ${[-18, -6, 10, 20].map((x, i) => `<path d="M${x} -16v16" stroke="#b07a40" stroke-width="5" stroke-linecap="round">${rot(i % 2 ? [25, -25, 25] : [-25, 25, -25], x, -16, .4)}</path>`).join("")}</g></g>
      <circle cx="400" cy="460" r="9" fill="#f1c40f" stroke="#e67e22" stroke-width="2">${mov([[0, 0], [20, -40], [40, 0], [20, -20], [0, 0]], 1.6)}</circle>`,
    items: [
      { x: 690, y: 30, en: "The sun is shining and some birds are flying over the trees.", tr: "Güneş parlıyor ve birkaç kuş ağaçların üzerinde uçuyor." },
      { x: 270, y: 210, en: "A man in a red T-shirt is jogging along the path.", tr: "Kırmızı tişörtlü bir adam patika boyunca koşu yapıyor." },
      { x: 440, y: 220, en: "In the middle, a woman is doing yoga on a purple mat.", tr: "Ortada bir kadın mor bir matın üzerinde yoga yapıyor." },
      { x: 610, y: 225, en: "On the right, a teenager is riding his bike.", tr: "Sağda bir genç bisikletine biniyor." },
      { x: 122, y: 352, en: "An old man is sitting on the bench and drinking water.", tr: "Yaşlı bir adam bankta oturuyor ve su içiyor." },
      { x: 360, y: 405, en: "A dog is running after a ball.", tr: "Bir köpek topun peşinden koşuyor." }
    ] },

  { theme: "Theme 4 · Family Life & Home", en: "An Evening at Home", tr: "Evde Bir Akşam", c: "#c2510f",
    draw: () => `<defs>${grad("w4", [[0, "#f6e3c4"], [1, "#e9cfa6"]])}${grad("n4", [[0, "#0d1b3d"], [1, "#2c4a7a"]])}</defs>
      <rect width="800" height="350" fill="url(#w4)"/><rect y="350" width="800" height="150" fill="#8a5a3b"/><ellipse cx="350" cy="470" rx="170" ry="28" fill="#b03a2e" opacity=".85"/>
      <rect x="320" y="45" width="130" height="130" fill="url(#n4)" stroke="#fff" stroke-width="8"/><circle cx="410" cy="85" r="16" fill="#fdf3c4"/><circle cx="403" cy="80" r="14" fill="#1a2c55"/>${[[340, 70], [365, 120], [430, 140], [350, 150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff">${fade([1, .2, 1], 2 + i * .5)}</circle>`).join("")}<path d="M385 45v130M320 110h130" stroke="#fff" stroke-width="5"/>
      <rect x="20" y="300" width="130" height="60" fill="#5d4037"/><rect x="25" y="200" width="120" height="85" rx="4" fill="#222"/><rect x="31" y="206" width="108" height="73" fill="#4a90c2">${fade([1, .7, 1, .85, 1], 2)}</rect><text x="85" y="250" text-anchor="middle" fill="#fff" font-size="13" font-family="sans-serif" font-weight="700">NEWS</text><rect x="80" y="285" width="10" height="15" fill="#333"/>
      <g><rect x="182" y="350" width="76" height="90" rx="12" fill="#6d4c41"/><rect x="172" y="390" width="22" height="70" rx="8" fill="#5d4037"/><rect x="246" y="390" width="22" height="70" rx="8" fill="#5d4037"/></g>
      ${P({ x: 220, y: 470, skin: SK[3], hair: "bald", hairC: "#bbb", glasses: true, beard: "#e0e0e0", top: "#556b2f", pose: { sit: 1 } })}
      <rect x="270" y="350" width="170" height="70" rx="14" fill="#2f6f73"/>
      ${P({ x: 355, y: 455, skin: SK[0], hair: "scarf", hairC: "#a3476a", top: "#7d5ba6", dress: true, pose: { sit: 1, hl: [-10, -62], hr: [10, -62], anim: { l: 8, r: -8, dur: .7 } }, held: `<path d="M-18 -70l26 14M18 -70l-26 14" stroke="#ccc" stroke-width="2"/><path d="M-6 -58q6 14 12 0" stroke="#e67e22" stroke-width="5" fill="none"/>` })}
      <rect x="262" y="410" width="186" height="45" rx="12" fill="#255a5e"/><circle cx="420" cy="402" r="10" fill="#e67e22"/>
      <g transform="translate(345 478)"><ellipse cx="0" cy="-10" rx="26" ry="12" fill="#e0e0e0">${'<animateTransform attributeName="transform" type="scale" values="1 1;1.04 1.08;1 1" dur="2.4s" repeatCount="indefinite" additive="sum"/>'}</ellipse><circle cx="22" cy="-14" r="10" fill="#e0e0e0"/><path d="M16 -22l3-8 5 6M26 -22l3-8 4 7" fill="#e0e0e0"/><path d="M18 -14h4M25 -14h4" stroke="#555" stroke-width="1.5"/><path d="M-24 -6q-14 6-6 12" stroke="#e0e0e0" stroke-width="5" fill="none"/></g>
      ${P({ x: 505, y: 470, s: .78, skin: SK[1], hair: "short", top: "#e67e22", pose: { sit: 1, hl: [-14, -84], hr: [12, -84], anim: { r: 6, dur: .5 } } })}
      <rect x="455" y="388" width="100" height="8" fill="#a1887f"/><rect x="462" y="396" width="86" height="70" fill="#8d6e63"/><rect x="530" y="352" width="4" height="36" fill="#555"/><path d="M516 352h30l-8-12h-14z" fill="#f1c40f"/><ellipse cx="532" cy="390" rx="30" ry="6" fill="#fff59d" opacity=".5"/><rect x="490" y="382" width="26" height="6" fill="#fff"/>
      ${P({ x: 615, y: 460, skin: SK[2], hair: "short", hairC: "#222", beard: "#2b1a12", top: "#2c3e50", pose: { hl: [-20, -98], hr: [24, -98], anim: { body: 3, bodyDur: 2 } }, held: `<ellipse cx="0" cy="-100" rx="22" ry="5" fill="#fff" stroke="#ccc"/>` })}
      <rect x="565" y="400" width="110" height="9" fill="#795548"/><rect x="572" y="409" width="8" height="55" fill="#5d4037"/><rect x="660" y="409" width="8" height="55" fill="#5d4037"/><ellipse cx="590" cy="397" rx="12" ry="3" fill="#fff"/><ellipse cx="650" cy="397" rx="12" ry="3" fill="#fff"/>
      <rect x="690" y="150" width="110" height="70" fill="#d7ccc8" stroke="#bcaaa4"/>
      ${P({ x: 745, y: 460, skin: SK[1], hair: "scarf", hairC: "#c0392b", top: "#f5b041", pose: { hl: [-20, -104], hr: [-34, -98], lBend: 1, anim: { l: 12, dur: 1.2 } }, held: `<path d="M-22 -100l-6 -26" stroke="#8b5a2b" stroke-width="3"/>` })}
      <rect x="690" y="368" width="110" height="10" fill="#9e9e9e"/><rect x="690" y="378" width="110" height="90" fill="#a1887f"/><path d="M745 378v90" stroke="#795548" stroke-width="2"/>
      <rect x="700" y="346" width="44" height="22" rx="3" fill="#555"/><rect x="704" y="338" width="36" height="8" fill="#777"/>${steam(722, 330)}`,
    items: [
      { x: 760, y: 268, en: "On the right, Mother is cooking soup in the kitchen.", tr: "Sağda annem mutfakta çorba pişiriyor." },
      { x: 615, y: 270, en: "Father is setting the table for dinner.", tr: "Babam akşam yemeği için sofrayı kuruyor." },
      { x: 355, y: 300, en: "Grandma is knitting a scarf on the sofa.", tr: "Büyükannem kanepede atkı örüyor." },
      { x: 220, y: 300, en: "Grandpa is watching the news in his armchair.", tr: "Büyükbabam koltuğunda haberleri izliyor." },
      { x: 505, y: 330, en: "My little brother is doing his homework at his desk.", tr: "Küçük kardeşim masasında ödevini yapıyor." },
      { x: 300, y: 470, en: "The cat is sleeping peacefully on the carpet.", tr: "Kedi halının üzerinde huzurla uyuyor." }
    ] },

  { theme: "Theme 5 · Neighbourhood, City & Social Life", en: "A Busy Street", tr: "Kalabalık Bir Sokak", c: "#7b4bb7",
    draw: () => `<defs>${grad("s5", [[0, "#9ccbf0"], [1, "#e8f2fa"]])}</defs>
      <rect width="800" height="330" fill="url(#s5)"/>${cloud(150, 50, .8, 80)}
      ${[[0, 120, 160, "#b0a8b9"], [600, 140, 140, "#c8b8a6"], [720, 90, 80, "#a3b1bf"]].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${330 - y}" fill="${c}"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${x + 14 + (i % 3) * (w / 3.2)}" y="${y + 18 + Math.floor(i / 3) * 44}" width="${w / 5}" height="26" fill="${i % 4 ? "#dfe9f2" : "#fff3b0"}"/>`).join("")).join("")}
      <rect x="320" y="140" width="190" height="190" fill="#d9c5a7"/>${[180, 230, 280].map(y => `<path d="M320 ${y}h190" stroke="#8d7b63" stroke-width="3"/>`).join("")}${[320, 383, 446, 510].map(x => `<path d="M${x} 140v190" stroke="#8d7b63" stroke-width="3"/>`).join("")}
      <text x="415" y="320" text-anchor="middle" font-size="15" font-weight="700" fill="#5d4c3a" font-family="sans-serif">NEW LIBRARY</text>
      <path d="M540 330V40M540 40H330M540 60l-20-20" stroke="#f39c12" stroke-width="8" fill="none"/><g>${rot([-6, 6, -6], 380, 40, 4)}<path d="M380 40v70" stroke="#555" stroke-width="2"/><rect x="368" y="110" width="24" height="16" fill="#c0392b"/></g>
      ${P({ x: 360, y: 230, s: .62, skin: SK[2], hair: "helmet", top: "#f39c12", pose: { hl: [-24, -118], hr: [24, -118], anim: { body: 6, bodyDur: 1.6 } }, held: `<rect x="-14" y="-128" width="28" height="14" fill="#a0522d"/>` })}
      ${P({ x: 470, y: 280, s: .62, skin: SK[0], hair: "helmet", top: "#f39c12", pose: { hr: [30, -150], anim: { r: 20, dur: .8 } } })}
      <rect y="330" width="800" height="100" fill="#5f6368"/>${[60, 220, 380, 540, 700].map(x => `<rect x="${x}" y="377" width="70" height="6" fill="#fff" opacity=".8"/>`).join("")}<rect y="430" width="800" height="70" fill="#c9c6c0"/><rect y="426" width="800" height="6" fill="#999"/>
      ${P({ x: 255, y: 440, s: .95, skin: SK[1], hair: "long", top: "#16a085", back: true, pose: { lean: -6 } })}
      <g><rect x="20" y="300" width="260" height="110" rx="14" fill="#e74c3c"/><rect x="20" y="380" width="260" height="10" fill="#c0392b"/>${[40, 100, 160].map(x => `<rect x="${x}" y="318" width="48" height="40" rx="4" fill="#bfe3ff"/>`).join("")}<rect x="222" y="318" width="40" height="80" rx="3" fill="#bfe3ff"/><rect x="225" y="320" width="34" height="76" fill="#2c3e50" opacity=".3"/>${[70, 230].map(x => `<circle cx="${x}" cy="412" r="20" fill="#222"/><circle cx="${x}" cy="412" r="8" fill="#888"/>`).join("")}<text x="70" y="398" font-size="13" fill="#fff" font-family="sans-serif" font-weight="700">42</text></g>
      ${P({ x: 300, y: 470, s: .95, skin: SK[3], hair: "short", hairC: "#555", top: "#34495e", pose: { hr: [26, -96] } })}
      <g transform="translate(535 470)"><rect x="-3" y="-190" width="6" height="190" fill="#333"/><rect x="-14" y="-250" width="28" height="70" rx="6" fill="#222"/>
        <circle cy="-236" r="8" fill="#e74c3c"><animate attributeName="opacity" values="1;1;.2;.2;.2;1" dur="6s" repeatCount="indefinite"/></circle><circle cy="-215" r="8" fill="#f1c40f" opacity=".2"><animate attributeName="opacity" values=".2;.2;.2;.2;1;.2" dur="6s" repeatCount="indefinite"/></circle><circle cy="-194" r="8" fill="#2ecc71"><animate attributeName="opacity" values=".2;.2;1;1;.2;.2" dur="6s" repeatCount="indefinite"/></circle></g>
      ${P({ x: 575, y: 478, s: .8, skin: SK[2], hair: "short", top: "#2980b9", bottom: "#555", pose: { hl: [-18, -60], hr: [18, -60] } })}
      ${P({ x: 450, y: 482, skin: SK[0], hair: "cap", hairC: "#e67e22", top: "#e67e22", pose: { hl: [-18, -100], hr: [18, -100], anim: { legs: 12, legDur: .6 } }, held: `<rect x="-22" y="-122" width="44" height="32" fill="#c9a26b" stroke="#a17c4a"/><path d="M-22 -110h44" stroke="#a17c4a"/>` })}
      <g><path d="M620 300h170v-20h-170z" fill="#e74c3c"/>${[620, 654, 688, 722, 756].map((x, i) => `<path d="M${x} 300h34v-20h-34z" fill="${i % 2 ? "#fff" : "#e74c3c"}"/>`).join("")}<rect x="628" y="300" width="5" height="140" fill="#795548"/><rect x="778" y="300" width="5" height="140" fill="#795548"/>
        <rect x="625" y="400" width="160" height="40" fill="#a1887f"/>${[[650, "#e67e22"], [690, "#c0392b"], [730, "#27ae60"], [765, "#f1c40f"]].map(([x, c]) => `<ellipse cx="${x}" cy="398" rx="16" ry="9" fill="${c}"/><circle cx="${x - 6}" cy="393" r="5" fill="${c}"/><circle cx="${x + 6}" cy="393" r="5" fill="${c}"/>`).join("")}</g>
      ${P({ x: 705, y: 485, skin: SK[1], hair: "bun", hairC: "#3a2416", top: "#8e44ad", back: true, pose: { hr: [20, -130], anim: { r: 8, dur: 1.6 } } })}
      ${P({ x: 120, y: 490, skin: SK[4], hair: "cap", hairC: "#555", top: "#ff7f27", pose: { lean: 10, hl: [10, -60], hr: [24, -70], anim: { body: 8, bodyDur: .9 } }, held: `<path d="M18 -70l40 62" stroke="#8b5a2b" stroke-width="4"/><path d="M48 -10l22 8-6 6-20-4z" fill="#d4a017"/>` })}`,
    items: [
      { x: 255, y: 270, en: "Passengers are getting on the bus at the bus stop.", tr: "Yolcular durakta otobüse biniyor." },
      { x: 575, y: 330, en: "A boy is waiting at the traffic lights.", tr: "Bir oğlan trafik ışıklarında bekliyor." },
      { x: 415, y: 150, en: "Workers in yellow helmets are building a new library.", tr: "Sarı baretli işçiler yeni bir kütüphane inşa ediyor." },
      { x: 450, y: 300, en: "A courier is carrying a package to an apartment.", tr: "Bir kurye bir apartmana paket taşıyor." },
      { x: 705, y: 325, en: "A woman is buying fresh vegetables at the market stall.", tr: "Bir kadın pazar tezgâhından taze sebze alıyor." },
      { x: 120, y: 320, en: "A volunteer in an orange vest is sweeping the pavement.", tr: "Turuncu yelekli bir gönüllü kaldırımı süpürüyor." }
    ] },

  { theme: "Theme 6 · Life in the World & Culture", en: "At a Cultural Festival", tr: "Bir Kültür Festivalinde", c: "#b8323e",
    draw: () => `<defs>${grad("s6", [[0, "#ffb88a"], [1, "#ffefd9"]])}</defs>
      <rect width="800" height="500" fill="url(#s6)"/>
      <g fill="#c9a77c"><rect x="590" y="190" width="160" height="110"/><path d="M600 190a70 60 0 0 1 140 0z"/><rect x="560" y="80" width="14" height="220"/><path d="M558 80l9-30 9 30z"/><rect x="766" y="80" width="14" height="220"/><path d="M764 80l9-30 9 30z"/><path d="M660 130v-20" stroke="#c9a77c" stroke-width="3"/></g>
      ${[620, 650, 690, 720].map(x => `<path d="M${x} 300v-40a10 10 0 0 1 20 0v40z" fill="#a8875c"/>`).join("")}
      <path d="M0 40q200 50 400 0t400 0" stroke="#555" fill="none"/>${Array.from({ length: 16 }, (_, i) => { const x = 25 + i * 50, y = 40 + 22 * Math.sin((i / 16) * Math.PI * 2 + 1.2); return `<path d="M${x - 12} ${y}h24l-12 22z" fill="${["#e74c3c", "#f1c40f", "#3498db", "#2ecc71"][i % 4]}">${rot([-8, 8, -8], x, y, 2 + i % 3 * .3)}</path>`; }).join("")}
      <rect y="330" width="800" height="170" fill="#e2c08f"/>
      <rect x="190" y="300" width="300" height="40" fill="#8b5a2b"/><rect x="190" y="296" width="300" height="8" fill="#a0522d"/>
      ${P({ x: 290, y: 300, skin: SK[1], hair: "long", hairC: "#2b1a12", top: "#c0392b", dress: true, pose: { hl: [-40, -170], hr: [40, -130], anim: { l: -14, r: 14, body: 6, bodyDur: 1, dur: 1 } } })}
      ${P({ x: 390, y: 300, skin: SK[2], hair: "short", top: "#2c3e50", bottom: "#111", pose: { hl: [-38, -130], hr: [40, -170], fl: [-16, 0], fr: [14, -10], anim: { l: 14, r: -14, body: -6, bodyDur: 1, dur: 1 } } })}
      ${P({ x: 140, y: 440, skin: SK[3], hair: "cap", hairC: "#8b0000", top: "#f5f5f5", bottom: "#222", pose: { hl: [-30, -92], hr: [30, -110], anim: { r: -25, dur: .45, l: 10 } } })}
      <g transform="translate(140 400)"><ellipse cx="0" cy="-10" rx="34" ry="14" fill="#c0392b"/><rect x="-34" y="-10" width="68" height="36" fill="#d35400"/><ellipse cx="0" cy="26" rx="34" ry="14" fill="#a84300"/><path d="M-34 -6l68 28M-34 22l68-28" stroke="#f1c40f" stroke-width="2"/></g>
      <g><rect x="600" y="340" width="180" height="80" fill="#8d6e63"/><path d="M590 340h200l-14-40h-172z" fill="#16a085"/><text x="690" y="330" text-anchor="middle" fill="#fff" font-size="14" font-weight="700" font-family="sans-serif">LOCAL FOOD</text>${[630, 670, 710, 750].map(x => `<circle cx="${x}" cy="336" r="10" fill="none" stroke="#d4a017" stroke-width="5"/>`).join("")}${steam(690, 330)}</g>
      ${P({ x: 660, y: 480, skin: SK[3], hair: "short", hairC: "#d4a017", top: "#3498db", pose: { hr: [6, -148], anim: { r: -10, dur: 1.4 } }, held: `<circle cx="6" cy="-150" r="8" fill="none" stroke="#d4a017" stroke-width="4"/>` })}
      ${P({ x: 735, y: 480, skin: SK[0], hair: "long", hairC: "#a0522d", top: "#e91e63", pose: { hl: [-8, -146], anim: { l: 8, dur: 1.6 } }, held: `<rect x="-14" y="-152" width="12" height="8" fill="#a0522d"/>` })}
      ${P({ x: 520, y: 470, skin: SK[4], hair: "cap", hairC: "#2c3e50", top: "#9b59b6", back: true, pose: { hl: [-10, -150], hr: [10, -150] }, held: `<rect x="-14" y="-166" width="28" height="18" rx="3" fill="#222"/>` })}
      ${[[330, "#e74c3c", 0], [380, "#3498db", .7]].map(([x, c, b]) => `<g>${mov([[0, 0], [0, -8], [0, 0]], 2.4, b)}<path d="M${x + 14} 380q-6-40 ${x === 330 ? -6 : 6} -80" stroke="#666" fill="none"/><ellipse cx="${x + 14 + (x === 330 ? -6 : 6)}" cy="282" rx="18" ry="22" fill="${c}"/><ellipse cx="${x + 8 + (x === 330 ? -6 : 6)}" cy="274" rx="5" ry="8" fill="#fff" opacity=".4"/></g>`).join("")}
      ${P({ x: 330, y: 490, s: .7, skin: SK[1], hair: "long", top: "#f1c40f", pose: { hr: [20, -150] } })}
      ${P({ x: 380, y: 490, s: .7, skin: SK[0], hair: "short", top: "#1abc9c", pose: { hr: [20, -150] } })}
      ${P({ x: 60, y: 495, s: 1.05, skin: SK[2], hair: "bun", hairC: "#222", top: "#1f6f5c", pose: { hl: [-30, -118], hr: [30, -118], anim: { body: 3, bodyDur: 2 } }, held: `<rect x="-34" y="-140" width="68" height="44" fill="#f5e6c4" stroke="#c9b48a"/><path d="M-34 -126q20 10 40-6t28 8" stroke="#3498db" stroke-width="2" fill="none"/><circle cx="10" cy="-112" r="3" fill="#e74c3c"/>` })}
      ${P({ x: 220, y: 500, s: 1.05, skin: SK[3], hair: "short", hairC: "#888", top: "#95a5a6", back: true })}`,
    items: [
      { x: 340, y: 110, en: "Dancers in traditional costumes are performing a folk dance on the stage.", tr: "Geleneksel kıyafetli dansçılar sahnede halk dansı gösterisi yapıyor." },
      { x: 140, y: 255, en: "A musician is playing the drum next to the stage.", tr: "Bir müzisyen sahnenin yanında davul çalıyor." },
      { x: 700, y: 290, en: "Tourists are tasting local food at a food stall.", tr: "Turistler bir yemek tezgâhında yöresel yemekleri tadıyor." },
      { x: 520, y: 285, en: "A tourist is taking a photo of the historic mosque.", tr: "Bir turist tarihî caminin fotoğrafını çekiyor." },
      { x: 355, y: 245, en: "Two children are holding colourful balloons.", tr: "İki çocuk rengârenk balonlar tutuyor." },
      { x: 60, y: 300, en: "A guide is showing a map to a group of visitors.", tr: "Bir rehber bir grup ziyaretçiye harita gösteriyor." }
    ] },

  { theme: "Theme 7 · Nature & Global Problems", en: "Saving the Beach", tr: "Sahili Kurtarıyoruz", c: "#2f7d32",
    draw: () => `<defs>${grad("s7", [[0, "#8fd0f5"], [1, "#e6f6ff"]])}${grad("sea7", [[0, "#2e86c1"], [1, "#5dade2"]])}${grad("sa7", [[0, "#f5deb3"], [1, "#e8c98e"]])}</defs>
      <rect width="800" height="190" fill="url(#s7)"/>${cloud(300, 50, .9, 70)}
      <g fill="#7f8c8d"><rect x="40" y="120" width="110" height="60"/><rect x="60" y="70" width="16" height="50"/><rect x="100" y="85" width="14" height="35"/></g>${smoke(68, 66)}${smoke(107, 82)}
      <rect y="180" width="800" height="110" fill="url(#sea7)"/>
      ${[0, 1, 2].map(i => `<path d="M-100 ${205 + i * 25}q50-12 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6">${mov([[0, 0], [-100, 0]], 3 + i, 0)}</path>`).join("")}
      <path d="M0 290q200-25 400-5t400-10V500H0z" fill="url(#sa7)"/>
      <path d="M0 288q200-22 400-3t400-10" stroke="#fff" stroke-width="6" fill="none" opacity=".7"><animate attributeName="d" values="M0 288q200-22 400-3t400-10;M0 280q200-22 400-3t400-10;M0 288q200-22 400-3t400-10" dur="3s" repeatCount="indefinite"/></path>
      <g fill="#6e6259"><path d="M640 290l20-55 50-12 40 30 30 37z"/><path d="M700 290l30-30 40 10 20 20z" fill="#5a4e46"/></g>
      ${[[680, 235], [720, 228], [750, 245]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" opacity="0">${mov([[0, 0], [(i - 1) * 14, -30]], 1.5, i * .4)}${fade([0, .9, 0], 1.5, i * .4)}</circle>`).join("")}
      ${bird(-40, 90, 13)}${bird(-120, 120, 15, 4)}
      ${[[150, 450], [260, 470], [110, 485]].map(([x, y], i) => `<rect x="${x}" y="${y - 22}" width="9" height="22" rx="3" fill="#85c1e9" opacity=".85" transform="rotate(${60 + i * 30} ${x} ${y})"/>`).join("")}
      ${P({ x: 175, y: 420, skin: SK[2], hair: "cap", hairC: "#27ae60", top: "#27ae60", pose: { lean: 40, hr: [30, -24], hl: [-30, -60], anim: { r: 12, dur: 1.2 } }, held: `<path d="M-40 -62l-10 40h28z" fill="#ecf0f1" stroke="#bbb"/>` })}
      ${P({ x: 255, y: 440, skin: SK[0], hair: "long", hairC: "#6b3e1e", top: "#27ae60", pose: { lean: 35, hr: [26, -22], anim: { r: -10, dur: 1.4, begin: .4 } } })}
      <g transform="translate(400 470)"><rect x="-24" y="-60" width="48" height="60" rx="4" fill="#27ae60"/><rect x="-28" y="-66" width="56" height="8" rx="3" fill="#1e8449"/><text y="-22" text-anchor="middle" font-size="24" fill="#fff">♻</text></g>
      ${P({ x: 345, y: 475, skin: SK[1], hair: "long", top: "#f39c12", pose: { hr: [52, -86], anim: { r: -14, dur: 1.2 } }, held: `<rect x="44" y="-104" width="8" height="20" rx="3" fill="#85c1e9" transform="rotate(30 48 -94)"/>` })}
      <g>${mov([[0, 0], [-6, -26], [0, 0]], 12)}<g transform="translate(520 340)"><ellipse cx="0" cy="0" rx="28" ry="18" fill="#556b2f"/><path d="M-18 -6q18-18 36 0M-14 6q14 10 28 0" stroke="#3d4f22" stroke-width="2" fill="none"/><ellipse cx="0" cy="-28" rx="9" ry="11" fill="#7d9b4f"/><circle cx="-3" cy="-31" r="1.5" fill="#111"/>
        ${[[-24, -10], [24, -10], [-22, 12], [22, 12]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#7d9b4f">${rot(i % 2 ? [-20, 20, -20] : [20, -20, 20], x, y, 1.4)}</ellipse>`).join("")}</g></g>
      ${P({ x: 650, y: 475, skin: SK[3], hair: "short", top: "#2980b9", pose: { lean: 30, hl: [-24, -40], hr: [20, -40] } })}
      ${P({ x: 735, y: 470, skin: SK[4], hair: "bun", top: "#e74c3c", pose: { hr: [-30, -100], hl: [-16, -98], anim: { body: 4, bodyDur: 2 } }, held: `<path d="M-50 -108h24v20h-24z" fill="#3498db"/><path d="M-50 -100l-14 8" stroke="#3498db" stroke-width="4"/>${[0, 1, 2].map(i => `<circle cx="-66" cy="-90" r="2" fill="#5dade2" opacity="0">${mov([[0, 0], [-4, 30]], .9, i * .3)}${fade([0, 1, 0], .9, i * .3)}</circle>`).join("")}` })}
      <g transform="translate(690 470)"><path d="M0 0v-46" stroke="#6b4a2b" stroke-width="4"/>${[[-12, -40], [12, -46], [-8, -56], [8, -30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="#27ae60" transform="rotate(${x > 0 ? -30 : 30} ${x} ${y})">${rot([-4, 4, -4], 0, 0, 3)}</ellipse>`).join("")}<ellipse cx="0" cy="2" rx="22" ry="6" fill="#8b6a3e"/></g>`,
    items: [
      { x: 215, y: 300, en: "Volunteers are collecting plastic bottles on the beach.", tr: "Gönüllüler sahilde plastik şişe topluyor." },
      { x: 360, y: 300, en: "A girl is throwing a bottle into the recycling bin.", tr: "Bir kız bir şişeyi geri dönüşüm kutusuna atıyor." },
      { x: 520, y: 295, en: "A sea turtle is crawling slowly towards the sea.", tr: "Bir deniz kaplumbağası yavaşça denize doğru sürünüyor." },
      { x: 720, y: 200, en: "The waves are crashing against the rocks.", tr: "Dalgalar kayalara çarpıyor." },
      { x: 95, y: 40, en: "In the background, smoke is rising from a factory.", tr: "Arka planda bir fabrikadan duman yükseliyor." },
      { x: 690, y: 320, en: "Two students are planting a young tree.", tr: "İki öğrenci bir fidan dikiyor." }
    ] },

  { theme: "Theme 8 · Life in the Universe & Future", en: "Life in Space", tr: "Uzayda Hayat", c: "#24316b",
    draw: () => `<defs><radialGradient id="bg8" cx=".7" cy=".3" r=".9"><stop offset="0" stop-color="#26325f"/><stop offset="1" stop-color="#060914"/></radialGradient>
        <radialGradient id="e8" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#5dade2"/><stop offset="1" stop-color="#1a4f8b"/></radialGradient><clipPath id="ec8"><circle cx="140" cy="150" r="90"/></clipPath>
        ${grad("m8", [[0, "#b8b8b8"], [1, "#7d7d7d"]])}</defs>
      <rect width="800" height="500" fill="url(#bg8)"/>
      ${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 137) % 800}" cy="${(i * 89) % 400}" r="${i % 5 ? 1 : 1.8}" fill="#fff">${i % 3 ? "" : fade([1, .2, 1], 2 + i % 4)}</circle>`).join("")}
      <circle cx="140" cy="150" r="90" fill="url(#e8)"/><g clip-path="url(#ec8)" fill="#3f9b4a" opacity=".9"><g>${mov([[-180, 0], [180, 0]], 30)}${[-200, 0, 200].map(o => `<path d="M${80 + o} 110q30-30 60 0t20 50q-30 20-50-10t-30-40z"/><path d="M${170 + o} 170q20-10 40 10t-10 40q-30-10-30-50z"/><ellipse cx="${120 + o}" cy="210" rx="30" ry="14"/>`).join("")}</g></g>
      <circle cx="140" cy="150" r="90" fill="none" stroke="#9fd8ff" stroke-width="6" opacity=".35"/>
      <circle cx="760" cy="60" r="22" fill="#c1440e"/><circle cx="752" cy="54" r="5" fill="#9c3a10"/>
      <g transform="translate(440 90)"><rect x="-40" y="-12" width="80" height="24" rx="8" fill="#d0d3d4"/><rect x="-8" y="-30" width="16" height="60" fill="#aab"/>${[-1, 1].map(sd => `<rect x="${sd > 0 ? 44 : -124}" y="-22" width="80" height="44" fill="#1f3a93" stroke="#8fa3d6" stroke-width="2"/><path d="M${sd > 0 ? 44 : -124} 0h80M${sd > 0 ? 84 : -84} -22v44" stroke="#8fa3d6"/><path d="M${sd * 40} 0h${sd * 4}" stroke="#aab" stroke-width="4"/>`).join("")}</g>
      <g>${mov([[0, 0], [8, -10], [0, 0]], 5)}<g transform="rotate(-12 470 230)">
        ${P({ x: 470, y: 280, s: .8, skin: "#f1c27d", hair: "bald", hairC: "#eee", top: "#f5f6fa", bottom: "#e8e9ef", shoe: "#888", pose: { hl: [-30, -110], hr: [34, -140], fl: [-16, 0], fr: [10, -6], anim: { r: 10, dur: 3 } } })}
        <circle cx="470" cy="160" r="16" fill="#9fd8ff" opacity=".55" stroke="#fff" stroke-width="3"/><rect x="452" y="182" width="36" height="26" rx="5" fill="#dfe4ea"/><path d="M470 182q-20-40-30-60" stroke="#ccc" stroke-width="2" fill="none" stroke-dasharray="4 3"/></g></g>
      <g>${mov([[0, 0], [20, -12], [0, 0]], 6)}<g transform="translate(660 220) rotate(35)"><path d="M0 -60q18 20 18 60v30h-36v-30q0-40 18-60z" fill="#ecf0f1"/><circle cx="0" cy="-14" r="8" fill="#5dade2" stroke="#7f8c8d" stroke-width="2"/><path d="M-18 10l-14 26h14zM18 10l14 26h-14z" fill="#c0392b"/>
        <path d="M-12 30q12 40 24 0z" fill="#f39c12"><animate attributeName="d" values="M-12 30q12 40 24 0z;M-12 30q12 60 24 0z;M-12 30q12 40 24 0z" dur=".25s" repeatCount="indefinite"/></path><path d="M-6 30q6 22 12 0z" fill="#fff59d"/></g></g>
      <g><g>${mov([[0, 0], [900, 260]], 9)}<g transform="translate(-120 -60)"><path d="M0 0l-110 -32" stroke="url(#ct8)" stroke-width="10" stroke-linecap="round" opacity=".7"/><circle r="7" fill="#e8f8ff"/></g></g></g>
      <defs><linearGradient id="ct8" x1="1" x2="0"><stop offset="0" stop-color="#bfefff"/><stop offset="1" stop-color="#bfefff" stop-opacity="0"/></linearGradient></defs>
      <path d="M0 410q200-40 400-10t400-20V500H0z" fill="url(#m8)"/>${[[120, 450, 22], [300, 470, 14], [690, 440, 18]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r / 3}" fill="#666"/>`).join("")}
      <g transform="translate(520 450)"><rect x="-46" y="-34" width="92" height="30" rx="6" fill="#bdc3c7"/><rect x="-40" y="-56" width="50" height="22" fill="#1f3a93"/><rect x="18" y="-50" width="18" height="12" rx="3" fill="#7f8c8d"/><circle cx="30" cy="-44" r="3" fill="#e74c3c">${fade([1, .2, 1], 1)}</circle>
        ${[-32, 0, 32].map(x => `<circle cx="${x}" cy="0" r="11" fill="#2d3436"/><circle cx="${x}" cy="0" r="4" fill="#888"/>`).join("")}
        <g>${rot([0, 35, 0], 46, -24, 3)}<path d="M46 -24l26 18l-4 20" stroke="#95a5a6" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M62 12h14l-3 8h-8z" fill="#7f8c8d"/></g>
        <rect x="60" y="22" width="12" height="8" rx="3" fill="#8e8e8e"/></g>`,
    items: [
      { x: 470, y: 130, en: "An astronaut is floating outside the space station.", tr: "Bir astronot uzay istasyonunun dışında süzülüyor." },
      { x: 700, y: 150, en: "A rocket is flying towards Mars.", tr: "Bir roket Mars'a doğru uçuyor." },
      { x: 520, y: 375, en: "A robot is collecting rock samples on the Moon.", tr: "Bir robot Ay'da kaya örnekleri topluyor." },
      { x: 140, y: 50, en: "In the background, the Earth is turning slowly.", tr: "Arka planda Dünya yavaşça dönüyor." },
      { x: 300, y: 40, en: "A comet is passing across the sky.", tr: "Bir kuyruklu yıldız gökyüzünden geçiyor." }
    ] }
];

// Resim tasvirinde kullanılan kalıplar
const SCENE_TIPS = [
  ["In the picture, I can see ...", "Resimde ... görüyorum."],
  ["There is a man who is ...ing.", "...an bir adam var."],
  ["On the left / On the right, ...", "Solda / Sağda, ..."],
  ["In the middle / In the background, ...", "Ortada / Arka planda, ..."],
  ["He/She is ...ing. They are ...ing.", "O ...yor. Onlar ...yorlar."]
];

const sceneSvg = (s, cls) => `<svg class="${cls}" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${s.draw()}</svg>`;

function scenesHome() {
  stopSpeech();
  appScreen = "scenes";
  setTitle("Resim Tasviri", "Present Continuous · Şimdiki Zaman");
  app.innerHTML = `
    <div class="tp"><b>Şimdiki zaman (Present Continuous):</b> am / is / are + V-ing. Resimde <b>şu anda olanları</b> anlatırken kullanılır.
      <div style="margin-top:6px;color:var(--muted)">She <b>is reading</b>. They <b>are playing</b>. It <b>is raining</b>.</div></div>
    <div class="sc-grid">${SCENES.map((s, i) => `
      <button class="sc-thumb" data-i="${i}" style="--c:${s.c}">${sceneSvg(s, "sc-mini")}
        <b>${esc(s.en)}</b><small>${esc(s.tr)}</small></button>`).join("")}</div>
    <button class="btn ghost" id="back">Ana menüye dön</button>`;
  app.querySelectorAll(".sc-thumb").forEach(b => b.addEventListener("click", () => sceneView(+b.dataset.i)));
  document.getElementById("back").addEventListener("click", home);
  window.scrollTo(0, 0);
}

function sceneView(i) {
  stopSpeech();
  appScreen = "scene";
  const s = SCENES[i];
  setTitle(s.en, s.tr);
  const marks = s.items.map((it, k) => `<button class="sc-it" id="p${k}" data-k="${k}" style="left:${it.x / 8}%;top:${it.y / 5}%">${k + 1}</button>`).join("");
  const items = s.items.map((it, k) => ({ text: it.en, id: "c" + k }));
  app.innerHTML = `
    <div class="sc-theme" style="color:${s.c}">${esc(s.theme)}</div>
    <div class="sc-pic">${sceneSvg(s, "sc-svg")}${marks}</div>
    <div class="muted" style="text-align:center;margin:6px 0 10px">Resimdeki numaralara ya da cümlelere dokun 🔊</div>
    <div class="tools">
      <button class="chip" id="playAll">▶ Hepsini dinle</button>
      <button class="chip ${speechRate < 1 ? "on" : ""}" id="slow">🐢 Yavaş</button>
      <button class="chip ${hideTr ? "on" : ""}" id="hideTr">Türkçeyi gizle</button>
    </div>
    <div id="cards" class="${hideTr ? "hide-tr" : ""}">${s.items.map((it, k) => `
      <div class="mcard ex" id="c${k}" style="--sec:${s.c}"><span class="sc-no">${k + 1}</span>
        <div><button class="say" data-k="${k}"><span class="spk">🔊</span><span>${hl(it.en)}</span></button>
        <div class="mtr">${esc(it.tr)}</div></div></div>`).join("")}</div>
    <div class="tnote"><b>Resim tasvir kalıpları</b>${SCENE_TIPS.map(([e, t]) => `<div class="sc-tip"><button class="mini-spk" data-say="${esc(e.replace(/\.\.\.(ing)?/g, ""))}">🔈</button> ${esc(e)} <span>– ${esc(t)}</span></div>`).join("")}</div>
    <div class="row">
      ${i > 0 ? `<button class="btn ghost" id="prevS">← Önceki</button>` : ""}
      ${i < SCENES.length - 1 ? `<button class="btn" id="nextS" style="background:${s.c}">Sonraki →</button>` : ""}
    </div>
    <button class="btn ghost" id="back">Resimlere dön</button>`;
  const speak = k => { say(s.items[k].en, "c" + k); flash(k); };
  app.querySelectorAll(".say, .sc-it").forEach(b => b.addEventListener("click", () => speak(+b.dataset.k)));
  app.querySelectorAll(".mini-spk").forEach(b => b.addEventListener("click", () => say(b.dataset.say, "")));
  document.getElementById("playAll").addEventListener("click", () => { if (playQueue.length || playingId) { stopSpeech(); return; } playAll(items); });
  document.getElementById("slow").addEventListener("click", e => { speechRate = speechRate < 1 ? 1.0 : 0.7; e.currentTarget.classList.toggle("on", speechRate < 1); });
  document.getElementById("hideTr").addEventListener("click", e => { hideTr = !hideTr; e.currentTarget.classList.toggle("on", hideTr); document.getElementById("cards").classList.toggle("hide-tr", hideTr); });
  const pv = document.getElementById("prevS"); if (pv) pv.addEventListener("click", () => sceneView(i - 1));
  const nx = document.getElementById("nextS"); if (nx) nx.addEventListener("click", () => sceneView(i + 1));
  document.getElementById("back").addEventListener("click", scenesHome);
  window.scrollTo(0, 0);
}

// "is/are ...ing" kısmını renklendir
function hl(en) {
  return esc(en).replace(/\b(am|is|are)( not)? (\w+ing)\b/g, '<b class="pc">$1$2 $3</b>');
}
function flash(k) {
  const el = document.getElementById("p" + k);
  if (!el) return;
  el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
}
const _origStart = window.onTtsStart;
window.onTtsStart = function (id) {
  _origStart(id);
  if (appScreen === "scene" && /^c\d+$/.test(id || "")) flash(+id.slice(1));
};

document.head.insertAdjacentHTML("beforeend", `<style>
  .sc-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:6px}
  .sc-thumb{border:0;background:#fff;border-radius:14px;padding:6px 6px 10px;text-align:left;font-family:inherit;color:var(--ink);cursor:pointer;
    box-shadow:0 1px 3px rgba(0,0,0,.08);border-bottom:4px solid var(--c);display:flex;flex-direction:column;gap:2px;font-size:14px}
  .sc-thumb small{color:var(--muted);font-size:12px}
  .sc-mini{width:100%;aspect-ratio:8/5;border-radius:10px;margin-bottom:6px;display:block}
  .sc-theme{font-weight:700;font-size:13px;margin-bottom:6px}
  .sc-pic{position:relative;width:100%;aspect-ratio:8/5;border-radius:16px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.18)}
  .sc-svg{width:100%;height:100%;display:block}
  .sc-it{position:absolute;transform:translate(-50%,-50%);width:24px;height:24px;border-radius:50%;border:2px solid #fff;background:rgba(92,26,51,.88);
    color:#fff;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.4);font-family:sans-serif;padding:0}
  .sc-it.flash{animation:scf 1.2s ease}
  @keyframes scf{0%{transform:translate(-50%,-50%) scale(1)}30%{transform:translate(-50%,-50%) scale(1.6);background:#f39c12}100%{transform:translate(-50%,-50%) scale(1)}}
  .sc-no{flex:none;width:22px;height:22px;border-radius:50%;background:var(--sec);color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:8px}
  b.pc{color:#1e7a4f}
  .sc-tip{margin-top:6px}.sc-tip span{color:#7a6670}
</style>`);
