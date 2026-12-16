// Konu Özeti ekranı: temalar, gramer konuları (zaman çizelgesi görselleri), kelimeler, kalıp ifadeler
// Ses fonksiyonları (say, stopSpeech, playAll) ve esc, setTitle index.html'de tanımlı.

// ---- Cümle/kelime için uygun resim (emoji) seçimi ----
const EMOJI = [
  ["exam","📝"],["test","📝"],["school","🏫"],["class","🏫"],["teacher","🧑‍🏫"],["student","🧑‍🎓"],["pupil","🧑‍🎓"],
  ["universit","🎓"],["graduat","🎓"],["librar","📚"],["book","📖"],["read","📖"],["writ","✍️"],["essay","✍️"],["homework","📒"],
  ["lesson","📘"],["course","📘"],["learn","💡"],["idea","💡"],["question","❓"],["answer","✅"],["project","📊"],["science","🔬"],
  ["lab","🧪"],["math","➗"],["language","🗣️"],["speak","🗣️"],["talk","🗣️"],["uniform","👔"],["fair","🏆"],["prize","🏆"],["win","🏆"],
  ["computer","💻"],["online","💻"],["internet","🌐"],["phone","📱"],["app","📱"],["robot","🤖"],["ai ","🤖"],["artificial","🤖"],
  ["sleep","😴"],["tired","😴"],["stress","😣"],["happy","😊"],["smile","😊"],["sad","😢"],["health","💪"],["exercise","🏃"],["run","🏃"],
  ["sport","⚽"],["football","⚽"],["gym","🏋️"],["doctor","🩺"],["hospital","🏥"],["ill","🤒"],["medicine","💊"],["diet","🥗"],["eat","🍽️"],
  ["food","🍲"],["cook","🍳"],["dinner","🍽️"],["breakfast","🥐"],["tea","🍵"],["coffee","☕"],["water","💧"],["drink","🥤"],
  ["family","👨‍👩‍👧"],["mother","👩"],["mom","👩"],["father","👨"],["dad","👨"],["grand","👵"],["parent","👪"],["child","🧒"],["kid","🧒"],
  ["baby","👶"],["brother","👦"],["sister","👧"],["home","🏠"],["house","🏠"],["room","🛋️"],["kitchen","🍳"],["garden","🌷"],["chore","🧹"],
  ["clean","🧹"],["wedding","💍"],["birthday","🎂"],["gift","🎁"],["party","🎉"],["friend","🤝"],["neighbo","🏘️"],["city","🏙️"],["town","🏘️"],
  ["street","🛣️"],["traffic","🚦"],["car","🚗"],["bus","🚌"],["train","🚆"],["plane","✈️"],["flight","✈️"],["airport","✈️"],["travel","🧳"],
  ["trip","🧳"],["holiday","🏖️"],["park","🌳"],["shop","🛍️"],["market","🛒"],["money","💰"],["price","💰"],["bank","🏦"],["job","💼"],
  ["work","💼"],["office","🏢"],["volunteer","🙋"],["help","🤝"],["museum","🏛️"],["history","🏛️"],["ancient","🏺"],["culture","🎭"],
  ["festival","🎪"],["celebrat","🎉"],["tradition","🎎"],["music","🎵"],["song","🎵"],["dance","💃"],["film","🎬"],["movie","🎬"],["art","🎨"],
  ["paint","🎨"],["photo","📷"],["country","🗺️"],["world","🌍"],["global","🌍"],["earth","🌍"],["planet","🪐"],["space","🚀"],["rocket","🚀"],
  ["astronaut","👩‍🚀"],["mars","🔴"],["moon","🌙"],["star","⭐"],["sun","☀️"],["universe","🌌"],["galax","🌌"],["alien","👽"],["telescope","🔭"],
  ["future","🔮"],["wish","🌠"],["dream","💭"],["if ","🤔"],["nature","🌿"],["forest","🌲"],["tree","🌳"],["plant","🌱"],["flower","🌸"],
  ["animal","🐾"],["wildlife","🦁"],["bird","🐦"],["fish","🐟"],["dog","🐕"],["cat","🐈"],["bee","🐝"],["sea","🌊"],["ocean","🌊"],["river","🏞️"],
  ["mountain","⛰️"],["climate","🌡️"],["temperature","🌡️"],["warm","🌡️"],["pollut","🏭"],["factory","🏭"],["plastic","🧴"],["recycl","♻️"],
  ["waste","🗑️"],["rubbish","🗑️"],["energy","⚡"],["electric","⚡"],["solar","☀️"],["wind","🌬️"],["rain","🌧️"],["snow","❄️"],["storm","⛈️"],
  ["flood","🌊"],["fire","🔥"],["earthquake","🏚️"],["disaster","⚠️"],["danger","⚠️"],["poison","☠️"],["save","💚"],["protect","🛡️"],
  ["environment","🌎"],["time","⏰"],["clock","⏰"],["morning","🌅"],["night","🌃"],["week","📅"],["year","📅"],["day","📅"],["news","📰"],
  ["letter","✉️"],["email","📧"],["message","💬"],["call","📞"],["key","🔑"],["door","🚪"],["window","🪟"],["bridge","🌉"],["build","🏗️"]
];
function pickEmoji(text, fallback) {
  const s = " " + String(text).toLowerCase().replace(/[^a-zçğıöşü' ]/g, " ") + " ";
  let best = null, pos = 1e9;
  for (const [k, e] of EMOJI) {
    const i = s.indexOf(k.endsWith(" ") ? " " + k : " " + k);
    if (i >= 0 && i < pos) { pos = i; best = e; }
  }
  return best || fallback;
}

// ---- Zaman çizelgesi görseli (gramer konusu başlığına göre) ----
function timelineFor(title) {
  const t = title.toLowerCase();
  const kinds = [];
  const has = s => t.includes(s);
  if (has("conditional") || has("wish")) return dreamSvg(has("wish") ? "Dilek: gerçekte öyle değil" : "Hayalî durum: şimdi / gelecek");
  if (has("present perfect continuous") || has("perfect vs. present perfect")) { kinds.push(["perfect", "Present Perfect"], ["perfprog", "Present Perfect Continuous"]); }
  else if (has("present perfect")) kinds.push(["perfect", "Present Perfect"]);
  if (has("past perfect")) kinds.push(["pastperf", "Past Perfect"]);
  if (has("simple past") || has("when / while")) kinds.push(["past", "Simple Past"]);
  if (has("past continuous") || has("when / while")) kinds.push(["pastcont", "Past Continuous"]);
  if (has("future continuous")) kinds.push(["futcont", "Future Continuous"]);
  if (has("will") || has("going to") || has("future tenses") || has("for the future")) kinds.push(["future", "Future (will / be going to)"]);
  if (has("mixed present") || (has("simple present") && !has("future"))) kinds.push(["habit", "Simple Present"], ["now", "Present Continuous"]);
  if (!kinds.length) return "";
  return kinds.slice(0, 2).map(([k, label]) => tlSvg(k, label)).join("");
}
function tlSvg(kind, label) {
  const W = 320, y = 46, nowX = 190;
  const P = [];
  const dot = (x, c) => P.push(`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`);
  const cross = (x, c) => P.push(`<path d="M${x-7} ${y-7}l14 14M${x+7} ${y-7}l-14 14" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`);
  const wave = (x1, x2, c) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += 12) d += ` q3 -9 6 0 q3 9 6 0`; P.push(`<path d="${d}" fill="none" stroke="${c}" stroke-width="3.5"/>`); };
  const arc = (x1, x2, c) => P.push(`<path d="M${x1} ${y} Q${(x1+x2)/2} ${y-34} ${x2} ${y}" fill="none" stroke="${c}" stroke-width="3.5" marker-end="url(#ah)"/>`);
  const A = "#e0533d", B = "#1f5fbf", G = "#1e7a4f";
  switch (kind) {
    case "habit": [40, 90, 140, nowX, 240, 290].forEach(x => dot(x, B)); break;
    case "now": wave(nowX - 30, nowX + 30, G); break;
    case "past": cross(90, A); break;
    case "pastcont": wave(50, 150, G); cross(110, A); break;
    case "pastperf": dot(55, A); P.push(`<text x="55" y="${y+26}" font-size="11" text-anchor="middle" fill="#555">1. olay</text>`); cross(130, B); P.push(`<text x="130" y="${y+26}" font-size="11" text-anchor="middle" fill="#555">2. olay</text>`); break;
    case "perfect": arc(70, nowX - 4, A); dot(70, A); break;
    case "perfprog": wave(70, nowX, G); break;
    case "future": cross(260, B); break;
    case "futcont": wave(230, 300, G); break;
  }
  return `<svg class="tl" viewBox="0 0 ${W} 86" role="img" aria-label="${esc(label)} zaman çizelgesi">
    <defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="${A}"/></marker></defs>
    <text x="8" y="14" font-size="12" font-weight="700" fill="#2a1a22">${esc(label)}</text>
    <line x1="14" y1="${y}" x2="${W-14}" y2="${y}" stroke="#bbb" stroke-width="2"/>
    <path d="M${W-14} ${y}l-8 -5v10z" fill="#bbb"/>
    <line x1="${nowX}" y1="${y-16}" x2="${nowX}" y2="${y+16}" stroke="#5c1a33" stroke-width="2" stroke-dasharray="3 3"/>
    <text x="30" y="${y+40}" font-size="11" fill="#777">Geçmiş · Past</text>
    <text x="${nowX}" y="${y+40}" font-size="11" fill="#5c1a33" text-anchor="middle" font-weight="700">Şimdi · Now</text>
    <text x="${W-20}" y="${y+40}" font-size="11" fill="#777" text-anchor="end">Gelecek · Future</text>
    ${P.join("")}
  </svg>`;
}
function dreamSvg(label) {
  return `<svg class="tl" viewBox="0 0 320 86" role="img" aria-label="${esc(label)}">
    <ellipse cx="200" cy="44" rx="100" ry="30" fill="#efe9ff"/><circle cx="92" cy="66" r="9" fill="#efe9ff"/><circle cx="74" cy="78" r="5" fill="#efe9ff"/>
    <text x="200" y="40" font-size="22" text-anchor="middle">🌠 💭</text>
    <text x="200" y="62" font-size="11" text-anchor="middle" fill="#5b3fa0" font-weight="700">${esc(label)}</text>
    <text x="40" y="40" font-size="28">🧒</text></svg>`;
}

// ---- Ekranlar ----
function topicsHome() {
  stopSpeech();
  appScreen = "topics";
  setTitle("Konu Özeti", "11. Sınıf İngilizce · Dil Bölümü");
  app.innerHTML = TOPICS.map((th, i) => `
    <button class="th-card" data-i="${i}" style="--c:${th.c}">
      <span class="th-ic">${th.ic}</span>
      <span class="th-txt"><b>${esc(th.en.replace(/^Theme \d+: /, ""))}</b>
        <small>${esc(th.tr || "")}</small>
        <span class="th-deco">${th.deco}</span></span>
      ${/^Theme (\d+)/.test(th.en) ? `<span class="th-no">${th.en.match(/^Theme (\d+)/)[1]}</span>` : ""}
    </button>`).join("") + `<button class="btn ghost" id="back">Ana menüye dön</button>`;
  app.querySelectorAll(".th-card").forEach(b => b.addEventListener("click", () => themeView(+b.dataset.i, 0)));
  document.getElementById("back").addEventListener("click", home);
  window.scrollTo(0, 0);
}

let curTheme = 0;
function themeView(ti, si) {
  stopSpeech();
  appScreen = "theme";
  curTheme = ti;
  const th = TOPICS[ti];
  const sec = th.sections[si];
  setTitle(th.en.replace(/^Theme \d+: /, ""), th.tr || "");
  const short = s => s.replace(/\s*\(.*$/, "").replace(/^Kelimeler.*/, "📗 Kelimeler").replace(/^Kalıp İfadeler.*/, "💬 Kalıp İfadeler");
  const tabs = th.sections.map((s, k) => `<button data-k="${k}" class="${k === si ? "on" : ""}" style="${k === si ? "background:" + th.c : ""}">${esc(short(s.title) || "Genel")}</button>`).join("");
  const speakItems = [];
  let html = "", qn = 0;
  sec.blocks.forEach((b, k) => {
    const id = "b" + k;
    if (b.t === "p") html += `<p class="tp">${esc(b.x)}</p>`;
    else if (b.t === "h") html += `<h3 class="th3">${esc(b.x)}</h3>`;
    else if (b.t === "note") html += `<div class="tnote">⚠️ <b>Dikkat:</b> ${esc(b.x)}</div>`;
    else if (b.t === "tb") html += `<div class="tbw"><table class="tt">${b.r.map((r, ri) => `<tr>${r.map(c => ri === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    else if (b.t === "ex") {
      speakItems.push({ text: b.en, id });
      html += `<div class="mcard ex" id="${id}" style="--sec:${th.c}"><span class="emo">${pickEmoji(b.en, th.ic)}</span>
        <div><button class="say" data-say="${esc(b.en)}" data-id="${id}"><span class="spk">🔊</span><span>${esc(b.en)}</span></button>
        <div class="mtr">${esc(b.tr)}</div></div></div>`;
    } else if (b.t === "w") {
      speakItems.push({ text: b.w, id });
      html += `<div class="wcard" id="${id}" style="--sec:${th.c}">
        <span class="emo big">${pickEmoji(b.w + " " + b.ex, th.ic)}</span>
        <div class="wb"><button class="say wsay" data-say="${esc(b.w)}" data-id="${id}"><span class="spk">🔊</span><span><b>${esc(b.w)}</b> <i class="wk">${esc(b.k)}</i></span></button>
        <div class="wtr">${esc(b.tr)}</div>
        ${b.ex ? `<button class="say exsay" data-say="${esc(b.ex)}" data-id="${id}"><span class="spk sm">🔈</span><span>${esc(b.ex)}</span></button>` : ""}</div></div>`;
    } else if (b.t === "q") {
      qn = (qn || 0) + 1;
      html += `<div class="qcard" data-a="${b.a}"><div class="qq"><b>${qn}.</b> ${esc(b.q)}</div>
        ${b.o.map((o, j) => `<button class="opt qo" data-j="${j}"><span class="l">${"ABCDE"[j]})</span><span>${esc(o)}</span></button>`).join("")}
        <div class="qfb" hidden></div><div class="qex" hidden>${esc(b.e)}</div></div>`;
    } else if (b.t === "ph") {
      speakItems.push({ text: b.en, id });
      html += `<div class="mcard ex" id="${id}" style="--sec:${th.c}"><span class="emo">💬</span>
        <div><button class="say" data-say="${esc(b.en)}" data-id="${id}"><span class="spk">🔊</span><span>${esc(b.en)}</span></button>
        <div class="mtr">${esc(b.tr)}</div>${b.n ? `<div class="mnote">${esc(b.n)}</div>` : ""}</div></div>`;
    }
  });
  const sub = si === 0 && th.sub && th.sub.length ? `<div class="subs">${th.sub.map(s => `<span>• ${esc(s)}</span>`).join("")}</div>` : "";
  app.innerHTML = `
    <div class="th-banner" style="background:${th.c}"><span class="bi">${th.ic}</span><div><div class="en">${esc(th.en)}</div><div class="tr">${esc(th.tr || "")}</div><div class="bd">${th.deco}</div></div></div>
    ${sub}
    <div class="tabs">${tabs}</div>
    <div class="sec-title" style="color:${th.c}">${esc(sec.title)}</div>
    ${timelineFor(sec.title)}
    ${speakItems.length ? `<div class="tools"><button class="chip" id="playAll">▶ Hepsini dinle</button>
      <button class="chip ${speechRate < 1 ? "on" : ""}" id="slow">🐢 Yavaş</button>
      <button class="chip ${hideTr ? "on" : ""}" id="hideTr">Türkçeyi gizle</button></div>` : ""}
    <div id="cards" class="${hideTr ? "hide-tr" : ""}">${html}</div>
    <div class="row">
      ${si > 0 ? `<button class="btn ghost" id="prevS">← Önceki</button>` : ""}
      ${si < th.sections.length - 1 ? `<button class="btn" id="nextS" style="background:${th.c}">Sonraki →</button>` : ""}
    </div>
    <button class="btn ghost" id="back">Temalara dön</button>`;
  app.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => themeView(ti, +b.dataset.k)));
  const onTab = app.querySelector(".tabs button.on"); if (onTab) onTab.scrollIntoView({ inline: "center", block: "nearest" });
  app.querySelectorAll(".say").forEach(b => b.addEventListener("click", () => say(b.dataset.say, b.dataset.id)));
  const pa = document.getElementById("playAll");
  if (pa) pa.addEventListener("click", () => { if (playQueue.length || playingId) { stopSpeech(); return; } playAll(speakItems); });
  app.querySelectorAll(".qcard").forEach(card => card.querySelectorAll(".qo").forEach(btn => btn.addEventListener("click", () => {
    if (card.dataset.done) return;
    card.dataset.done = 1;
    const a = +card.dataset.a, j = +btn.dataset.j;
    card.querySelectorAll(".qo").forEach((x, k) => { x.disabled = true; if (k === a) x.classList.add("correct"); else if (k === j) x.classList.add("wrong"); });
    const fb = card.querySelector(".qfb"); fb.hidden = false;
    fb.className = "qfb fb " + (j === a ? "ok" : "bad");
    fb.innerHTML = j === a ? "<b>Doğru!</b>" : `<b>Yanlış. Doğru cevap: ${"ABCDE"[a]}</b>`;
    card.querySelector(".qex").hidden = false;
  })));
  const sl = document.getElementById("slow");
  if (sl) sl.addEventListener("click", e => { speechRate = speechRate < 1 ? 1.0 : 0.7; e.currentTarget.classList.toggle("on", speechRate < 1); });
  const ht = document.getElementById("hideTr");
  if (ht) ht.addEventListener("click", e => { hideTr = !hideTr; e.currentTarget.classList.toggle("on", hideTr); document.getElementById("cards").classList.toggle("hide-tr", hideTr); });
  const pv = document.getElementById("prevS"); if (pv) pv.addEventListener("click", () => themeView(ti, si - 1));
  const nx = document.getElementById("nextS"); if (nx) nx.addEventListener("click", () => themeView(ti, si + 1));
  document.getElementById("back").addEventListener("click", topicsHome);
  window.scrollTo(0, 0);
}

// Stil
document.head.insertAdjacentHTML("beforeend", `<style>
  .th-card{background:var(--c);position:relative;display:flex;align-items:center;gap:14px;width:100%;text-align:left;border:0;border-radius:16px;padding:16px;margin-bottom:12px;
    background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 70%,#000));color:#fff;font-family:inherit;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.12)}
  .th-ic{font-size:42px;line-height:1;background:rgba(255,255,255,.18);border-radius:14px;padding:8px}
  .th-txt{display:flex;flex-direction:column;gap:2px;font-size:16px}.th-txt small{opacity:.88;font-size:13px}.th-deco{font-size:18px;margin-top:4px;letter-spacing:4px}
  .th-no{position:absolute;right:14px;top:10px;font-size:28px;font-weight:800;opacity:.25}
  .th-banner{display:flex;gap:14px;align-items:center;color:#fff;border-radius:16px;padding:16px;margin-bottom:10px}
  .th-banner .bi{font-size:52px}.th-banner .en{font-weight:700;font-size:17px}.th-banner .tr{opacity:.9;font-size:13px}.th-banner .bd{font-size:20px;letter-spacing:5px;margin-top:4px}
  .subs{background:#fff;border-radius:12px;padding:10px 12px;margin-bottom:10px;font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:3px}
  .sec-title{font-weight:800;font-size:17px;margin:6px 0 8px}
  .tl{width:100%;background:#fff;border-radius:12px;margin-bottom:10px;padding:4px}
  .tp{background:#fff;border-radius:12px;padding:12px 14px;margin:0 0 10px;line-height:1.5;font-size:15px}
  .th3{font-size:15px;margin:14px 0 8px}
  .tnote{background:#fff4d6;color:#6b4a00;border-radius:12px;padding:10px 12px;margin-bottom:10px;font-size:14px;line-height:1.45}
  .tbw{overflow-x:auto;margin-bottom:10px;border-radius:12px;background:#fff}
  .tt{border-collapse:collapse;font-size:13px;min-width:100%}.tt th{background:var(--brand-soft);color:var(--brand);text-align:left;padding:8px}.tt td{padding:8px;border-top:1px solid var(--line);vertical-align:top}
  .mcard.ex{display:flex;gap:10px;align-items:flex-start}.emo{font-size:28px;line-height:1;flex:none;width:36px;text-align:center;margin-top:4px}.emo.big{font-size:36px;width:44px}
  .wcard{display:flex;gap:10px;background:#fff;border-radius:12px;padding:12px;margin-bottom:10px;border-left:5px solid var(--sec)}
  .wcard.playing{box-shadow:0 0 0 2.5px var(--sec)}.wb{flex:1}.wk{color:var(--muted);font-size:13px}.wtr{color:var(--sec);font-weight:600;margin:0 0 2px 40px;font-size:14px}
  .exsay{font-size:14px;color:var(--muted)}.spk.sm{width:24px;height:24px;font-size:12px;opacity:.85}
  .hide-tr .wtr{display:none}
  .qcard{background:#fff;border-radius:12px;padding:14px;margin-bottom:12px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
  .qq{font-size:15px;line-height:1.5;margin-bottom:10px}.qcard .opt{font-size:14px;padding:10px 12px;margin-bottom:8px}
  .qex{font-size:14px;color:var(--ink);background:var(--brand-soft);border-radius:8px;padding:10px 12px;margin-top:8px;line-height:1.45}
</style>`);
