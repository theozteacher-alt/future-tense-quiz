// Resim Tasviri (Present Continuous) – 11. sınıf temalarından sahneler
// Her sahne: arka plan + numaralı ögeler (e: resim, x/y: konum %, s: boyut) ve her ögeyi anlatan EN/TR cümle.
// deco: sadece süs (konuşmayan) ögeler.
const SCENES = [
  { theme: "Theme 1 · School Life", en: "In the Classroom", tr: "Sınıfta", c: "#1f5fbf",
    bg: "linear-gradient(#fdf6e3 0 62%, #d9b98c 62%)",
    deco: [["🟩", 50, 22, 90], ["🪟", 88, 20, 46], ["📚", 10, 40, 34]],
    items: [
      { e: "🧑‍🏫", x: 50, y: 42, s: 48, en: "The teacher is explaining the lesson on the board.", tr: "Öğretmen tahtada dersi anlatıyor." },
      { e: "🙋‍♀️", x: 22, y: 70, s: 42, en: "A girl is raising her hand to ask a question.", tr: "Bir kız soru sormak için elini kaldırıyor." },
      { e: "✍️", x: 42, y: 80, s: 38, en: "A boy is taking notes in his notebook.", tr: "Bir oğlan defterine not alıyor." },
      { e: "💻", x: 68, y: 78, s: 40, en: "Two students are working on a project on the laptop.", tr: "İki öğrenci dizüstü bilgisayarda bir proje üzerinde çalışıyor." },
      { e: "📖", x: 88, y: 66, s: 36, en: "A student is reading a book in the corner.", tr: "Bir öğrenci köşede kitap okuyor." },
      { e: "🌧️", x: 88, y: 20, s: 30, en: "It is raining outside, so nobody is playing in the schoolyard.", tr: "Dışarıda yağmur yağıyor, bu yüzden okul bahçesinde kimse oynamıyor." }
    ] },
  { theme: "Theme 2 · Classroom Life & Learning", en: "At the Science Fair", tr: "Bilim Fuarında", c: "#0e7c86",
    bg: "linear-gradient(#e8f6f7 0 65%, #b7d9db 65%)",
    deco: [["🎪", 50, 14, 40], ["🧾", 12, 24, 30]],
    items: [
      { e: "🔬", x: 18, y: 58, s: 42, en: "A boy is looking through a microscope.", tr: "Bir oğlan mikroskoptan bakıyor." },
      { e: "🧪", x: 40, y: 72, s: 40, en: "Two girls are doing an experiment.", tr: "İki kız deney yapıyor." },
      { e: "🤖", x: 62, y: 56, s: 46, en: "A team is presenting their robot to the judges.", tr: "Bir takım robotunu jüriye tanıtıyor." },
      { e: "📸", x: 84, y: 36, s: 36, en: "A parent is taking photos of the projects.", tr: "Bir veli projelerin fotoğraflarını çekiyor." },
      { e: "🏆", x: 84, y: 76, s: 38, en: "The principal is holding the trophy and smiling.", tr: "Müdür kupayı tutuyor ve gülümsüyor." }
    ] },
  { theme: "Theme 3 · Personal Life & Well-Being", en: "A Healthy Morning in the Park", tr: "Parkta Sağlıklı Bir Sabah", c: "#2e8b57",
    bg: "linear-gradient(#cfe9ff 0 45%, #9fd48a 45%)",
    deco: [["🌳", 8, 38, 54], ["🌳", 92, 36, 50], ["🪑", 70, 70, 34]],
    items: [
      { e: "☀️", x: 50, y: 14, s: 40, en: "The sun is shining and the birds are singing.", tr: "Güneş parlıyor ve kuşlar ötüyor." },
      { e: "🏃‍♂️", x: 26, y: 56, s: 42, en: "A man is jogging along the path.", tr: "Bir adam patika boyunca koşu yapıyor." },
      { e: "🧘‍♀️", x: 46, y: 76, s: 42, en: "A woman is doing yoga on the grass.", tr: "Bir kadın çimenlerin üzerinde yoga yapıyor." },
      { e: "🚴", x: 76, y: 50, s: 40, en: "A teenager is riding a bike.", tr: "Bir genç bisiklete biniyor." },
      { e: "🧓", x: 70, y: 76, s: 38, en: "An old man is drinking water on the bench.", tr: "Yaşlı bir adam bankta su içiyor." },
      { e: "🐕", x: 16, y: 82, s: 36, en: "A dog is running after a ball.", tr: "Bir köpek topun peşinden koşuyor." }
    ] },
  { theme: "Theme 4 · Family Life & Home", en: "An Evening at Home", tr: "Evde Bir Akşam", c: "#c2510f",
    bg: "linear-gradient(#fff1e0 0 66%, #c9a27a 66%)",
    deco: [["🪟", 50, 18, 44], ["🛋️", 22, 76, 50], ["🌙", 50, 14, 18]],
    items: [
      { e: "👩‍🍳", x: 84, y: 56, s: 46, en: "Mother is cooking dinner in the kitchen.", tr: "Annem mutfakta akşam yemeği pişiriyor." },
      { e: "🍽️", x: 62, y: 74, s: 36, en: "Father is setting the table.", tr: "Babam sofrayı kuruyor." },
      { e: "🧶", x: 22, y: 60, s: 36, en: "Grandma is knitting a scarf on the sofa.", tr: "Büyükannem kanepede atkı örüyor." },
      { e: "📺", x: 12, y: 28, s: 40, en: "Grandpa is watching the news on TV.", tr: "Büyükbabam televizyonda haberleri izliyor." },
      { e: "🧒", x: 42, y: 82, s: 38, en: "My little brother is doing his homework.", tr: "Küçük kardeşim ödevini yapıyor." },
      { e: "🐈", x: 66, y: 30, s: 34, en: "The cat is sleeping next to the window.", tr: "Kedi pencerenin yanında uyuyor." }
    ] },
  { theme: "Theme 5 · Neighbourhood, City & Social Life", en: "A Busy Street", tr: "Kalabalık Bir Sokak", c: "#7b4bb7",
    bg: "linear-gradient(#e6e1f5 0 55%, #9a9aa8 55% 70%, #c9c9d2 70%)",
    deco: [["🏢", 10, 30, 48], ["🏬", 90, 30, 48]],
    items: [
      { e: "🚌", x: 30, y: 62, s: 48, en: "People are getting on the bus.", tr: "İnsanlar otobüse biniyor." },
      { e: "🚦", x: 58, y: 40, s: 36, en: "A boy is waiting at the traffic lights.", tr: "Bir oğlan trafik ışıklarında bekliyor." },
      { e: "🥕", x: 80, y: 80, s: 36, en: "A woman is buying vegetables at the market.", tr: "Bir kadın pazardan sebze alıyor." },
      { e: "👷", x: 50, y: 20, s: 38, en: "Workers are building a new library.", tr: "İşçiler yeni bir kütüphane inşa ediyor." },
      { e: "🧹", x: 16, y: 84, s: 34, en: "A volunteer is cleaning the street.", tr: "Bir gönüllü sokağı temizliyor." },
      { e: "📦", x: 74, y: 56, s: 34, en: "A courier is delivering a package.", tr: "Bir kurye paket teslim ediyor." }
    ] },
  { theme: "Theme 6 · Life in the World & Culture", en: "At a Cultural Festival", tr: "Bir Kültür Festivalinde", c: "#b8323e",
    bg: "linear-gradient(#ffe3d6 0 58%, #e7c08f 58%)",
    deco: [["🎪", 50, 16, 46], ["🚩", 14, 12, 26], ["🚩", 86, 12, 26]],
    items: [
      { e: "💃", x: 40, y: 60, s: 46, en: "Dancers are performing a traditional dance.", tr: "Dansçılar geleneksel bir dans gösterisi yapıyor." },
      { e: "🥁", x: 60, y: 62, s: 38, en: "A man is playing the drum.", tr: "Bir adam davul çalıyor." },
      { e: "🍢", x: 84, y: 76, s: 36, en: "Tourists are tasting local food.", tr: "Turistler yöresel yemekleri tadıyor." },
      { e: "🕌", x: 86, y: 30, s: 40, en: "A tourist is taking a photo of the old mosque.", tr: "Bir turist eski caminin fotoğrafını çekiyor." },
      { e: "🎈", x: 16, y: 44, s: 38, en: "Children are holding colourful balloons.", tr: "Çocuklar rengârenk balonlar tutuyor." },
      { e: "🗺️", x: 18, y: 80, s: 36, en: "A guide is showing the map to a group.", tr: "Bir rehber bir gruba haritayı gösteriyor." }
    ] },
  { theme: "Theme 7 · Nature & Global Problems", en: "Saving the Beach", tr: "Sahili Kurtarıyoruz", c: "#2f7d32",
    bg: "linear-gradient(#cdeffd 0 35%, #4aa3d8 35% 55%, #f3dfa8 55%)",
    deco: [["⛅", 20, 12, 34], ["🌴", 92, 50, 46]],
    items: [
      { e: "🧴", x: 22, y: 70, s: 36, en: "Volunteers are collecting plastic bottles on the beach.", tr: "Gönüllüler sahilde plastik şişe topluyor." },
      { e: "♻️", x: 44, y: 84, s: 36, en: "A girl is putting rubbish into the recycling bin.", tr: "Bir kız çöpleri geri dönüşüm kutusuna atıyor." },
      { e: "🐢", x: 62, y: 62, s: 38, en: "A sea turtle is walking slowly towards the sea.", tr: "Bir deniz kaplumbağası yavaşça denize doğru yürüyor." },
      { e: "🌊", x: 40, y: 44, s: 40, en: "The waves are hitting the rocks.", tr: "Dalgalar kayalara çarpıyor." },
      { e: "🏭", x: 82, y: 22, s: 38, en: "Smoke is rising from a factory in the distance.", tr: "Uzaktaki bir fabrikadan duman yükseliyor." },
      { e: "🌱", x: 76, y: 82, s: 34, en: "Students are planting trees near the coast.", tr: "Öğrenciler kıyının yakınına ağaç dikiyor." }
    ] },
  { theme: "Theme 8 · Life in the Universe & Future", en: "Life in Space", tr: "Uzayda Hayat", c: "#24316b",
    bg: "radial-gradient(circle at 70% 30%, #3a4a9a, #0b1033 70%)",
    deco: [["✨", 12, 14, 22], ["✨", 60, 10, 18], ["⭐", 40, 30, 16], ["✨", 92, 60, 18]],
    items: [
      { e: "👩‍🚀", x: 24, y: 34, s: 46, en: "An astronaut is floating outside the space station.", tr: "Bir astronot uzay istasyonunun dışında süzülüyor." },
      { e: "🚀", x: 70, y: 20, s: 42, en: "A rocket is flying towards Mars.", tr: "Bir roket Mars'a doğru uçuyor." },
      { e: "🔭", x: 16, y: 80, s: 38, en: "A scientist is watching the stars through a telescope.", tr: "Bir bilim insanı teleskopla yıldızları izliyor." },
      { e: "🤖", x: 52, y: 74, s: 40, en: "A robot is collecting rock samples on the Moon.", tr: "Bir robot Ay'da kaya örnekleri topluyor." },
      { e: "☄️", x: 84, y: 56, s: 38, en: "A comet is passing by the Earth.", tr: "Bir kuyruklu yıldız Dünya'nın yanından geçiyor." }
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

function scenesHome() {
  stopSpeech();
  appScreen = "scenes";
  setTitle("Resim Tasviri", "Present Continuous · Şimdiki Zaman");
  app.innerHTML = `
    <div class="tp"><b>Şimdiki zaman (Present Continuous):</b> am / is / are + V-ing. Resimde <b>şu anda olanları</b> anlatırken kullanılır.
      <div style="margin-top:6px;color:var(--muted)">She <b>is reading</b>. They <b>are playing</b>. It <b>is raining</b>.</div></div>
    <div class="sc-grid">${SCENES.map((s, i) => `
      <button class="sc-thumb" data-i="${i}" style="--c:${s.c}">
        <span class="sc-mini" style="background:${s.bg}">${s.items.slice(0, 3).map(it => it.e).join(" ")}</span>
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
  const pic = s.deco.map(([e, x, y, z]) => `<span class="sc-d" style="left:${x}%;top:${y}%;font-size:${z}px">${e}</span>`).join("") +
    s.items.map((it, k) => `<button class="sc-it" id="p${k}" data-k="${k}" style="left:${it.x}%;top:${it.y}%;font-size:${it.s}px">${it.e}<i>${k + 1}</i></button>`).join("");
  const items = s.items.map((it, k) => ({ text: it.en, id: "c" + k }));
  app.innerHTML = `
    <div class="sc-theme" style="color:${s.c}">${esc(s.theme)}</div>
    <div class="sc-pic" style="background:${s.bg}">${pic}</div>
    <div class="muted" style="text-align:center;margin:6px 0 10px">Resimdeki numaralara ya da cümlelere dokun 🔊</div>
    <div class="tools">
      <button class="chip" id="playAll">▶ Hepsini dinle</button>
      <button class="chip ${speechRate < 1 ? "on" : ""}" id="slow">🐢 Yavaş</button>
      <button class="chip ${hideTr ? "on" : ""}" id="hideTr">Türkçeyi gizle</button>
    </div>
    <div id="cards" class="${hideTr ? "hide-tr" : ""}">${s.items.map((it, k) => `
      <div class="mcard ex" id="c${k}" style="--sec:${s.c}"><span class="sc-no">${k + 1}</span><span class="emo">${it.e}</span>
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
// "Hepsini dinle" sırasında resimdeki ögeyi de vurgula
const _origStart = window.onTtsStart;
window.onTtsStart = function (id) {
  _origStart(id);
  if (appScreen === "scene" && /^c\d+$/.test(id || "")) flash(+id.slice(1));
};

document.head.insertAdjacentHTML("beforeend", `<style>
  .sc-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:6px}
  .sc-thumb{border:0;background:#fff;border-radius:14px;padding:8px 8px 10px;text-align:left;font-family:inherit;color:var(--ink);cursor:pointer;
    box-shadow:0 1px 3px rgba(0,0,0,.08);border-bottom:4px solid var(--c);display:flex;flex-direction:column;gap:2px;font-size:14px}
  .sc-thumb small{color:var(--muted);font-size:12px}
  .sc-mini{display:flex;align-items:center;justify-content:center;height:70px;border-radius:10px;font-size:28px;letter-spacing:4px;margin-bottom:6px}
  .sc-theme{font-weight:700;font-size:13px;margin-bottom:6px}
  .sc-pic{position:relative;width:100%;aspect-ratio:4/3;border-radius:16px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.12)}
  .sc-d,.sc-it{position:absolute;transform:translate(-50%,-50%);line-height:1}
  .sc-d{opacity:.9;pointer-events:none}
  .sc-it{border:0;background:transparent;padding:0;cursor:pointer}
  .sc-it i{position:absolute;right:-8px;top:-6px;background:#fff;color:#2a1a22;border-radius:50%;width:18px;height:18px;font-size:11px;font-style:normal;
    font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 2px rgba(0,0,0,.3);font-family:sans-serif}
  .sc-it.flash{animation:scf 1.2s ease}
  @keyframes scf{0%{transform:translate(-50%,-50%) scale(1)}30%{transform:translate(-50%,-50%) scale(1.45);filter:drop-shadow(0 0 8px #fff)}100%{transform:translate(-50%,-50%) scale(1)}}
  .sc-no{flex:none;width:22px;height:22px;border-radius:50%;background:var(--sec);color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:8px}
  b.pc{color:#1e7a4f}
  .sc-tip{margin-top:6px}.sc-tip span{color:#7a6670}
</style>`);
