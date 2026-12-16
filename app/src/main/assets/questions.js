// Konulara Göre Sorular – uygulamadaki içerikten otomatik oluşturulan soru bankası
// Soru türleri: kelime anlamı, ters anlam, boşluk doldurma, çeviri, dinle-bul, doğru zamanı seç,
// modal boşluğu, resimli soru, düzensiz fiil, hazır (kitap / YDT tarzı) sorular.

const QB = (() => {
  const L = "ABCDE";
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => [...new Set(a)];
  // doğru + 4 çeldirici -> karışık şıklar
  function mk(base, correct, pool) {
    const ds = shuf(uniq(pool.filter(x => x && x !== correct))).slice(0, 4);
    if (ds.length < 3) return null;
    const o = shuf([correct, ...ds]);
    return Object.assign(base, { o, a: o.indexOf(correct) });
  }
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // Zaman/kip değiştirerek yanlış seçenekler üret (Türkçesi verildiği için doğru cevap tektir)
  const SWAPS = [
    [/\bis being\b/, "was being"], [/\bare being\b/, "were being"], [/\bwill have been\b/, "would have been"], [/\bwill have\b/, "had"],
    [/\bwill be\b/, "was"], [/\bwill\b/, "would"], [/\bhas been\b/, "had been"], [/\bhave been\b/, "had been"], [/\bhas\b/, "had"],
    [/\bhave\b/, "had"], [/\bhad\b/, "has"], [/\bis\b/, "was"], [/\bare\b/, "were"], [/\bwas\b/, "is"], [/\bwere\b/, "are"], [/\bam\b/, "was"],
    [/\bdoes\b/, "did"], [/\bdon't\b/, "didn't"], [/\bdoesn't\b/, "didn't"], [/\bdidn't\b/, "doesn't"], [/\bcan\b/, "could"], [/\bcould\b/, "can"],
    [/\bmust\b/, "should"], [/\bshould\b/, "must"], [/\bmight\b/, "must"], [/\bmay\b/, "must"], [/\bwould\b/, "will"],
    [/\bis (\w+ing)\b/, "has been $1"], [/\bare (\w+ing)\b/, "have been $1"], [/\bwas (\w+ing)\b/, "had been $1"], [/\bwill be (\w+ing)\b/, "will have been $1"]
  ];
  function variants(en) {
    const out = [];
    for (const [re, to] of SWAPS) { if (re.test(en)) { const v = en.replace(re, to); if (v !== en) out.push(v); } }
    // iki değişikliği birleştir
    for (let i = 0; i < SWAPS.length && out.length < 6; i++) {
      const [r1, t1] = SWAPS[i]; if (!r1.test(en)) continue;
      const v1 = en.replace(r1, t1);
      for (let j = i + 1; j < SWAPS.length; j++) { const [r2, t2] = SWAPS[j]; if (r2.test(v1)) { const v = v1.replace(r2, t2); if (v !== en && v !== v1) { out.push(v); break; } } }
    }
    return uniq(out);
  }

  // ---- Soru üreticileri ----
  function fromSentence(en, tr, trPool, tag) {
    const qs = [];
    const q1 = mk({ type: "tr", tag, en, prompt: "Bu cümlenin Türkçesi hangisidir?", say: en }, tr, trPool); if (q1) qs.push(q1);
    const q2 = mk({ type: "listen", tag, en, tr, prompt: "🎧 Cümleyi dinle ve Türkçesini seç.", say: en }, tr, trPool); if (q2) qs.push(q2);
    const vs = variants(en);
    if (vs.length >= 3) { const q3 = mk({ type: "gram", tag, tr, prompt: `Türkçesi: <i>“${esc(tr)}”</i><br>Doğru İngilizce cümle hangisidir?`, say: en }, en, vs); if (q3) qs.push(q3); }
    return qs;
  }
  function fromWord(w, sameTheme, tag) {
    const qs = [];
    const trs = sameTheme.map(x => x.tr), words = sameTheme.filter(x => x.k === w.k).map(x => x.w);
    const q1 = mk({ type: "word", tag, prompt: `<b>${esc(w.w)}</b> <i>(${esc(w.k)})</i> kelimesinin Türkçesi nedir?`, say: w.w }, w.tr, trs); if (q1) qs.push(q1);
    const q2 = mk({ type: "word", tag, prompt: `<b>“${esc(w.tr)}”</b> anlamına gelen İngilizce kelime hangisidir?` }, w.w, words.length >= 4 ? words : sameTheme.map(x => x.w)); if (q2) qs.push(q2);
    if (w.ex) {
      const m = w.ex.match(new RegExp("\\b" + reEsc(w.w) + "\\b", "i"));
      if (m) {
        const blank = w.ex.replace(m[0], "-----");
        const q3 = mk({ type: "cloze", tag, prompt: `Boşluğa uygun kelimeyi seç:<br><b>${esc(blank)}</b>`, say: w.ex, en: w.ex }, m[0], words.length >= 4 ? words : sameTheme.map(x => x.w)); if (q3) qs.push(q3);
      }
    }
    return qs;
  }
  function modalBlank(it, sec) {
    const toRe = m => m.replace(/\s*\(.*?\)/g, "").split(" / ")[0].split(/\s+/).map(w => w === "doing" ? "(\\w+ing)" : w === "done" ? "(\\w+)" : reEsc(w)).join("\\s+");
    const fill = (m, v) => m.replace(/\s*\(.*?\)/g, "").split(" / ")[0].replace(/\bdoing\b|\bdone\b/, v);
    const re = new RegExp("\\b" + toRe(it.m) + "\\b", "i"), mm = it.en.match(re);
    if (!mm) return null;
    const verb = mm[1] || null;
    const others = sec.items.map(x => verb ? (/doing|done/.test(x.m) ? fill(x.m, verb) : null) : (/doing|done/.test(x.m) ? null : x.m.replace(/\s*\(.*?\)/g, "").split(" / ")[0]));
    const ans = mm[0];
    const opts = others.filter(Boolean).map(o => o.toLowerCase() === ans.toLowerCase() ? null : (ans[0] === ans[0].toUpperCase() ? o[0].toUpperCase() + o.slice(1) : o));
    return mk({ type: "modal", tag: "Modal", prompt: `Türkçesi: <i>“${esc(it.tr)}”</i><br>Boşluğa uygun ifadeyi seç:<br><b>${esc(it.en.replace(ans, "-----"))}</b>`, say: it.en, en: it.en }, ans, opts);
  }

  // ---- Konular ----
  function build() {
    const topics = [];
    // 1-8. Temalar (Konu Özeti)
    TOPICS.forEach(th => {
      if (!/^Theme \d/.test(th.en)) return;
      const words = [], sents = [];
      th.sections.forEach(s => s.blocks.forEach(b => {
        if (b.t === "w") words.push(b);
        if ((b.t === "ex" || b.t === "ph") && b.en && b.tr) sents.push(b);
      }));
      const trPool = sents.map(x => x.tr);
      const qs = [];
      words.forEach(w => qs.push(...fromWord(w, words, "Kelime")));
      sents.forEach(x => qs.push(...fromSentence(x.en, x.tr, trPool, "Cümle")));
      topics.push({ id: th.en, title: th.en.replace(/^Theme (\d+): /, "Tema $1 · "), sub: th.tr, ic: th.ic, c: th.c, qs });
    });
    // Zamanlar (Tenses): kitap soruları + YDT tarzı + tema zaman cümleleri
    {
      const qs = [];
      QUESTIONS.forEach(q => qs.push({ type: "book", tag: q.s, prompt: esc(q.q), o: q.o, a: q.a, e: q.e, fixed: true }));
      TOPICS.forEach(th => th.sections.forEach(s => s.blocks.forEach(b => { if (b.t === "q") qs.push({ type: "book", tag: "YDT tarzı", prompt: esc(b.q), o: b.o, a: b.a, e: b.e, fixed: true }); })));
      const tenseSents = [];
      TOPICS.forEach(th => th.sections.forEach(s => { if (/tense|present|past|future|perfect|continuous/i.test(s.title)) s.blocks.forEach(b => { if (b.t === "ex") tenseSents.push(b); }); }));
      const trPool = tenseSents.map(x => x.tr);
      tenseSents.forEach(x => { const v = fromSentence(x.en, x.tr, trPool, "Zaman").filter(q => q.type === "gram"); qs.push(...v); });
      topics.unshift({ id: "tenses", title: "Zamanlar (Tenses) · YDT", sub: "Future Tense, Present Tenses, tema cümleleri", ic: "⏳", c: "#5c1a33", qs });
    }
    // Modal Verbs
    {
      const qs = [], all = MODAL_SECTIONS.flatMap(s => s.items), trPool = all.map(x => x.tr);
      MODAL_SECTIONS.forEach(sec => sec.items.forEach(it => {
        const q = modalBlank(it, sec); if (q) qs.push(q);
        qs.push(...fromSentence(it.en, it.tr, trPool, "Modal").filter(q => q.type !== "gram"));
        const qm = mk({ type: "word", tag: "Modal", prompt: `<b>${esc(it.m)}</b> yapısı hangi cümlede kullanılmıştır?` }, it.en, sec.items.map(x => x.en)); if (qm && /doing|done/.test(it.m) === false) qs.push(qm);
      }));
      topics.push({ id: "modals", title: "Modal Verbs", sub: "Modallar ve semi-modallar", ic: "🔊", c: "#1f5fbf", qs });
    }
    // Resim Tasviri (resimli sorular)
    {
      const qs = [], all = SCENES.flatMap(s => s.items), trPool = all.map(x => x.tr);
      SCENES.forEach((s, si) => s.items.forEach((it, k) => {
        const q1 = mk({ type: "pic", tag: "Resim", si, k, prompt: `Resimde <b>${k + 1}</b> numarada ne oluyor?`, say: it.en }, it.en, s.items.map(x => x.en)); if (q1) qs.push(q1);
        const q2 = mk({ type: "pic", tag: "Resim", si, k, prompt: `Resimdeki <b>${k + 1}</b> numaranın Türkçe anlatımı hangisidir?`, say: it.en }, it.tr, s.items.map(x => x.tr)); if (q2) qs.push(q2);
        qs.push(...fromSentence(it.en, it.tr, trPool, "Present Continuous").filter(q => q.type !== "tr"));
      }));
      topics.push({ id: "scenes", title: "Resim Tasviri · Present Continuous", sub: "Resimli sorular", ic: "🖼️", c: "#c2510f", qs });
    }
    // Düzensiz fiiller
    {
      const irr = TOPICS.find(t => /Düzensiz/.test(t.en));
      const rows = [];
      if (irr) irr.sections.forEach(s => s.blocks.forEach(b => { if (b.t === "tb") b.r.slice(1).forEach(r => { rows.push(r.slice(0, 4)); if (r.length >= 8) rows.push(r.slice(4, 8)); }); }));
      const vs = rows.filter(r => r[0] && r[1] && r[2]);
      const qs = [];
      vs.forEach(([v1, v2, v3, tr]) => {
        const a = mk({ type: "irr", tag: "V2", prompt: `<b>${esc(v1)}</b> (${esc(tr)}) fiilinin <b>V2</b> (geçmiş) hâli hangisidir?`, say: v1 }, v2, vs.map(r => r[1])); if (a) qs.push(a);
        const b = mk({ type: "irr", tag: "V3", prompt: `<b>${esc(v1)}</b> (${esc(tr)}) fiilinin <b>V3</b> (past participle) hâli hangisidir?`, say: v1 }, v3, vs.map(r => r[2])); if (b) qs.push(b);
        if (tr) { const c = mk({ type: "irr", tag: "Anlam", prompt: `<b>${esc(v1)} – ${esc(v2)} – ${esc(v3)}</b> fiilinin anlamı nedir?`, say: v1 }, tr, vs.map(r => r[3])); if (c) qs.push(c); }
      });
      topics.push({ id: "irr", title: "Düzensiz Fiiller", sub: "V1 – V2 – V3", ic: "🔤", c: "#6b5b2e", qs });
    }
    return topics;
  }
  let cache = null;
  return { topics: () => cache || (cache = build()), shuf, L };
})();

// ---------- Ekranlar ----------
let qrun = null;

function qbankHome() {
  stopSpeech();
  appScreen = "qbank";
  prog.style.width = "0";
  setTitle("Konulara Göre Sorular", "Her konuda en az 50 soru");
  const T = QB.topics();
  app.innerHTML = `<div class="tp">Bir konu seç, kaç soru çözmek istediğini belirle. Sorular her seferinde karışık gelir.</div>` +
    T.map((t, i) => `<button class="menu-btn" data-i="${i}" style="border-left-color:${t.c}"><span class="ic">${t.ic}</span>
      <span><div class="t">${esc(t.title)}</div><div class="d">${esc(t.sub || "")} · <b>${t.qs.length} soru</b></div></span></button>`).join("") +
    `<button class="btn ghost" id="back">Ana menüye dön</button>`;
  app.querySelectorAll(".menu-btn").forEach(b => b.addEventListener("click", () => qbankPick(+b.dataset.i)));
  document.getElementById("back").addEventListener("click", home);
  window.scrollTo(0, 0);
}

function qbankPick(i) {
  const t = QB.topics()[i];
  appScreen = "qbank";
  setTitle(t.title, `${t.qs.length} soru`);
  const sizes = [20, 50].filter(n => n < t.qs.length);
  app.innerHTML = `<div class="card"><h2>${t.ic} ${esc(t.title)}</h2><div class="muted">${esc(t.sub || "")}</div>
      <p class="tp" style="padding:0;margin:10px 0">Bu konuda <b>${t.qs.length}</b> soru var. Kaç soru çözmek istersin?</p>
      ${sizes.map(n => `<button class="btn" data-n="${n}" style="background:${t.c}">${n} soru</button>`).join("")}
      <button class="btn" data-n="${t.qs.length}" style="background:${t.c}">Hepsi (${t.qs.length} soru)</button></div>
    <button class="btn ghost" id="back">Konulara dön</button>`;
  app.querySelectorAll("[data-n]").forEach(b => b.addEventListener("click", () => {
    const pool = QB.shuf(t.qs).slice(0, +b.dataset.n);
    qrun = { t, list: pool, i: 0, ans: [] };
    qShow();
  }));
  document.getElementById("back").addEventListener("click", qbankHome);
  window.scrollTo(0, 0);
}

function qShow() {
  stopSpeech();
  appScreen = "qrun";
  const q = qrun.list[qrun.i], n = qrun.list.length;
  prog.style.width = (qrun.i / n * 100) + "%";
  setTitle(qrun.t.title, `Soru ${qrun.i + 1} / ${n}`);
  let pic = "";
  if (q.type === "pic") {
    const s = SCENES[q.si], it = s.items[q.k];
    pic = `<div class="sc-pic" style="margin-bottom:12px">${sceneSvg(s, "sc-svg")}<span class="sc-it flash" style="left:${it.x / 8}%;top:${it.y / 5}%;background:#f39c12">${q.k + 1}</span></div>`;
  }
  const enLine = (q.type === "tr" || q.type === "cloze") && q.en && q.type === "tr"
    ? `<button class="say" id="qsay"><span class="spk">🔊</span><span>${esc(q.en)}</span></button>` : "";
  const listen = q.type === "listen" ? `<button class="btn" id="qplay" style="margin:0 0 12px">🔊 Dinle</button>` : (q.say && (q.type === "word" || q.type === "irr") ? `<button class="chip" id="qplay" style="margin-bottom:10px">🔈 Dinle</button>` : "");
  app.innerHTML = `
    <div class="card">
      <div class="meta"><span class="tag">${esc(q.tag || "")}</span><span>${qrun.i + 1} / ${n}</span></div>
      ${pic}
      <div class="q">${q.prompt}</div>
      ${enLine}${listen}
      <div id="opts">${q.o.map((t, k) => `<button class="opt" data-k="${k}"><span class="l">${QB.L[k]})</span><span>${esc(t)}</span></button>`).join("")}</div>
      <div id="fb"></div>
      <button class="btn" id="next" style="display:none">${qrun.i + 1 < n ? "Sonraki soru" : "Sonucu gör"}</button>
    </div>
    <button class="btn ghost" id="quit">Bitir ve konulara dön</button>`;
  const sayIt = () => q.say && say(q.say, "");
  const qs = document.getElementById("qsay"); if (qs) qs.addEventListener("click", sayIt);
  const qp = document.getElementById("qplay"); if (qp) qp.addEventListener("click", sayIt);
  if (q.type === "listen") setTimeout(sayIt, 300);
  app.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => qAnswer(+b.dataset.k)));
  document.getElementById("next").addEventListener("click", () => { qrun.i++; qrun.i < n ? qShow() : qResult(); });
  document.getElementById("quit").addEventListener("click", qbankHome);
  window.scrollTo(0, 0);
}

function qAnswer(k) {
  const q = qrun.list[qrun.i];
  if (qrun.ans[qrun.i] !== undefined) return;
  qrun.ans[qrun.i] = k;
  app.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add("correct"); else if (j === k) b.classList.add("wrong"); });
  const ok = k === q.a;
  let extra = q.e ? esc(q.e) : "";
  if (q.type === "listen") extra = `<b>${esc(q.en)}</b>`;
  if (q.type === "gram" || q.type === "pic" || q.type === "cloze" || q.type === "modal") extra = extra || (q.say ? `🔊 ${esc(q.say)}` : "");
  document.getElementById("fb").innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "Doğru!" : "Yanlış. Doğru cevap: " + QB.L[q.a] + ") " + esc(q.o[q.a])}</b>${extra ? `<span>${extra}</span>` : ""}</div>`;
  if (q.say && q.type !== "listen") say(q.say, "");
  const nb = document.getElementById("next"); nb.style.display = "block"; nb.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function qResult() {
  stopSpeech();
  prog.style.width = "100%";
  const n = qrun.list.length, c = qrun.list.filter((q, i) => qrun.ans[i] === q.a).length;
  const wrong = qrun.list.filter((q, i) => qrun.ans[i] !== undefined && qrun.ans[i] !== q.a);
  setTitle(qrun.t.title, "Sonuç");
  app.innerHTML = `<div class="card"><div class="score"><div class="big">${c} / ${n}</div><div class="pct">%${Math.round(c / n * 100)} başarı</div></div>
      <div class="row">${wrong.length ? `<button class="btn ghost" id="rw">Yanlışları tekrar çöz (${wrong.length})</button>` : ""}<button class="btn" id="again">Yeni test</button></div></div>
    <button class="btn ghost" id="back">Konulara dön</button>`;
  const rw = document.getElementById("rw"); if (rw) rw.addEventListener("click", () => { qrun = { t: qrun.t, list: QB.shuf(wrong), i: 0, ans: [] }; qShow(); });
  document.getElementById("again").addEventListener("click", () => qbankPick(QB.topics().indexOf(qrun.t)));
  document.getElementById("back").addEventListener("click", qbankHome);
  window.scrollTo(0, 0);
}
