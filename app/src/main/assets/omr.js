// Öğretmen Paneli: Optik form (20 soru), cevap anahtarı, kamera ile optik okuma
// Veriler sadece bu telefonda (localStorage) saklanır.

const OMR = (() => {
  // ---- Form ölçüleri (mm, A4) ----
  const W = 210, H = 297, MS = 12;                       // köşe kare boyu
  const MK = [[14, 14], [196, 14], [14, 283], [196, 283]]; // köşe kare merkezleri (TL, TR, BL, BR)
  const ORI = [31, 14];                                   // yön işareti merkezi
  const NQ = 20, OPTS = "ABCDE", R = 4.2;
  const COLX = [48, 128], Y0 = 98, DY = 17, DX = 13;
  const bubble = (q, j) => [COLX[q < 10 ? 0 : 1] + j * DX, Y0 + (q % 10) * DY];

  // ---- Saklama ----
  const LS = {
    get: (k, d) => { try { const v = localStorage.getItem("omr_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem("omr_" + k, JSON.stringify(v)); } catch (e) { } }
  };

  // ---- Form (SVG/HTML) ----
  function formSvg(title, student) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}mm" height="${H}mm" font-family="Arial, sans-serif">
      <rect width="${W}" height="${H}" fill="#fff"/>`;
    MK.forEach(([x, y]) => s += `<rect x="${x - MS / 2}" y="${y - MS / 2}" width="${MS}" height="${MS}" fill="#000"/>`);
    s += `<rect x="${ORI[0] - 3}" y="${ORI[1] - 3}" width="6" height="6" fill="#000"/>`; // yön işareti (sol üst)
    s += `<text x="105" y="24" text-anchor="middle" font-size="7" font-weight="700">İNGİLİZCE OPTİK CEVAP FORMU</text>
      <text x="105" y="32" text-anchor="middle" font-size="5">${esc(title || "Sınav")}</text>
      <g font-size="4.2"><text x="30" y="46">Ad Soyad:</text><text x="52" y="45.5" font-size="5" font-weight="700">${esc(student || "")}</text><path d="M50 47H180" stroke="#000" stroke-width=".3"/>
      <text x="30" y="58">Sınıf:</text><path d="M44 59H95" stroke="#000" stroke-width=".3"/><text x="105" y="58">Numara:</text><path d="M123 59H180" stroke="#000" stroke-width=".3"/></g>
      <g font-size="3.2" fill="#333"><text x="30" y="70">• Cevabını yuvarlağın içini tamamen doldurarak işaretle. Koyu kurşun kalem ya da siyah/mavi tükenmez kalem kullan.</text>
      <text x="30" y="75">• Her soruya yalnızca bir işaret koy. Formu katlama, köşelerdeki siyah karelerin üzerine yazı yazma.</text>
      <text x="30" y="82" font-weight="700">Doğru işaretleme:</text><circle cx="62" cy="80.8" r="2.6" fill="#000"/><text x="70" y="82" font-weight="700">Yanlış:</text><circle cx="84" cy="80.8" r="2.6" fill="none" stroke="#000" stroke-width=".3"/><path d="M82.3 79.1l3.4 3.4M85.7 79.1l-3.4 3.4" stroke="#000" stroke-width=".5"/><circle cx="92" cy="80.8" r="2.6" fill="none" stroke="#000" stroke-width=".3"/><path d="M90.6 80.8l1 1.2 2-2.4" stroke="#000" stroke-width=".5" fill="none"/></g>`;
    [0, 1].forEach(c => s += `<rect x="${COLX[c] - 20}" y="${Y0 - 10}" width="${DX * 4 + 28}" height="${DY * 10 + 3}" rx="3" fill="none" stroke="#999" stroke-width=".3"/>`);
    for (let q = 0; q < NQ; q++) {
      const [x0, y] = bubble(q, 0);
      s += `<text x="${x0 - 9}" y="${y + 1.5}" text-anchor="end" font-size="4.5" font-weight="700">${q + 1}.</text>`;
      for (let j = 0; j < 5; j++) { const [x] = bubble(q, j); s += `<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="#555" stroke-width=".35"/><text x="${x}" y="${y + 1.3}" text-anchor="middle" font-size="3.4" fill="#b5b5b5">${OPTS[j]}</text>`; }
    }
    s += `<text x="105" y="272" text-anchor="middle" font-size="3" fill="#777">İngilizce Gramer uygulaması · Optik form 20 soru</text></svg>`;
    return s;
  }
  function printHtml(title, students) {
    const pages = (students && students.length ? students : [""]).map(n => `<div class="pg">${formSvg(title, n)}</div>`).join("");
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>@page{size:A4;margin:0}html,body{margin:0;padding:0}.pg{width:210mm;height:297mm;page-break-after:always;overflow:hidden}.pg:last-child{page-break-after:auto}svg{display:block}</style></head><body>${pages}</body></html>`;
  }

  // ---- Görüntü işleme ----
  function gray(img) {
    const w = img.width, h = img.height, d = img.data, g = new Uint8Array(w * h);
    for (let i = 0, p = 0; i < g.length; i++, p += 4) g[i] = (d[p] * 77 + d[p + 1] * 150 + d[p + 2] * 29) >> 8;
    return g;
  }
  // uyarlamalı eşikleme (ışık farklarına dayanıklı)
  function binarize(g, w, h, win, c) {
    const I = new Float64Array((w + 1) * (h + 1));
    for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { row += g[y * w + x]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + row; } }
    const b = new Uint8Array(w * h), r = win >> 1;
    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1);
        const sum = I[y1 * (w + 1) + x1] - I[y0 * (w + 1) + x1] - I[y1 * (w + 1) + x0] + I[y0 * (w + 1) + x0];
        const mean = sum / ((x1 - x0) * (y1 - y0));
        b[y * w + x] = g[y * w + x] < mean - c ? 1 : 0;
      }
    }
    return b;
  }
  // köşe karelerini bul: dolu, kareye yakın en büyük 4 leke
  function findMarkers(b, w, h) {
    const seen = new Uint8Array(w * h), comps = [], stack = new Int32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      if (!b[i] || seen[i]) continue;
      let sp = 0, n = 0, minx = w, maxx = 0, miny = h, maxy = 0, sx = 0, sy = 0;
      stack[sp++] = i; seen[i] = 1;
      while (sp) {
        const p = stack[--sp], x = p % w, y = (p / w) | 0;
        n++; sx += x; sy += y; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y;
        if (x > 0 && b[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
        if (x < w - 1 && b[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
        if (y > 0 && b[p - w] && !seen[p - w]) { seen[p - w] = 1; stack[sp++] = p - w; }
        if (y < h - 1 && b[p + w] && !seen[p + w]) { seen[p + w] = 1; stack[sp++] = p + w; }
      }
      const bw = maxx - minx + 1, bh = maxy - miny + 1, fill = n / (bw * bh), ar = bw / bh;
      if (n > 60 && fill > 0.72 && ar > 0.6 && ar < 1.65) comps.push({ n, x: sx / n, y: sy / n });
    }
    if (comps.length < 4) return null;
    comps.sort((a, b) => b.n - a.n);
    const top = comps.slice(0, 4);
    if (top[3].n < top[0].n * 0.35) return null;
    top.sort((a, b) => a.y - b.y);
    const [t1, t2] = top.slice(0, 2).sort((a, b) => a.x - b.x), [b1, b2] = top.slice(2).sort((a, b) => a.x - b.x);
    return [t1, t2, b1, b2];
  }
  // 4 nokta -> perspektif dönüşüm (homografi)
  function homography(src, dst) {
    const A = [], B = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i], [u, v] = dst[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v);
    }
    for (let c = 0; c < 8; c++) {
      let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      [A[c], A[p]] = [A[p], A[c]]; [B[c], B[p]] = [B[p], B[c]];
      for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; B[r] -= f * B[c]; }
    }
    const h = B.map((v, i) => v / A[i][i]);
    return (x, y) => { const z = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / z, (h[3] * x + h[4] * y + h[5]) / z]; };
  }

  // Ana okuma fonksiyonu: canvas -> { marks, H } ya da hata
  function read(canvas) {
    const maxW = 900, sc = Math.min(1, maxW / canvas.width);
    const w = Math.round(canvas.width * sc), h = Math.round(canvas.height * sc);
    const tmp = document.createElement("canvas"); tmp.width = w; tmp.height = h;
    const tc = tmp.getContext("2d"); tc.drawImage(canvas, 0, 0, w, h);
    const g = gray(tc.getImageData(0, 0, w, h));
    const b = binarize(g, w, h, Math.max(31, Math.round(Math.min(w, h) / 7) | 1), 18);
    const m = findMarkers(b, w, h);
    if (!m) return { error: "Köşelerdeki 4 siyah kare bulunamadı. Kağıdın tamamı görünecek şekilde, düz ve aydınlık bir yerde tekrar dene." };
    let map = homography(MK, m.map(c => [c.x, c.y]));
    const darkAt = (mp, x, y) => { const [u, v] = mp(x, y), [u2, v2] = mp(x + 2, y), rp = Math.hypot(u2 - u, v2 - v); let d = 0, t = 0;
      for (let yy = Math.floor(v - rp); yy <= v + rp; yy++) for (let xx = Math.floor(u - rp); xx <= u + rp; xx++) { if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; t++; if (b[yy * w + xx]) d++; } return t ? d / t : 0; };
    if (darkAt(map, ORI[0], ORI[1]) < 0.5) {               // kağıt ters ya da yan tutulmuş olabilir
      const alts = [[3, 2, 1, 0], [2, 0, 3, 1], [1, 3, 0, 2]].map(o => homography(MK, o.map(i => [m[i].x, m[i].y])));
      const best = alts.map(mp => [darkAt(mp, ORI[0], ORI[1]), mp]).sort((a, c) => c[0] - a[0])[0];
      if (best[0] < 0.5) return { error: "Formun yönü anlaşılamadı. Kağıdı düz tutup tekrar dene." };
      map = best[1];
    }
    const fb = binarize(g, w, h, Math.max(15, Math.round(Math.min(w, h) / 25) | 1), 12);
    const marks = [];
    for (let q = 0; q < NQ; q++) {
      const fills = [];
      for (let j = 0; j < 5; j++) {
        const [bx, by] = bubble(q, j), [u, v] = map(bx, by), [u2, v2] = map(bx + R * .62, by);
        const rp = Math.max(2, Math.hypot(u2 - u, v2 - v));
        let dark = 0, tot = 0;
        for (let yy = Math.floor(v - rp); yy <= v + rp; yy++) for (let xx = Math.floor(u - rp); xx <= u + rp; xx++) {
          if (xx < 0 || yy < 0 || xx >= w || yy >= h || (xx - u) ** 2 + (yy - v) ** 2 > rp * rp) continue;
          tot++; if (g[yy * w + xx] < 140 || fb[yy * w + xx]) dark++;
        }
        fills.push(tot ? dark / tot : 0);
      }
      const order = fills.map((f, j) => [f, j]).sort((a, b) => b[0] - a[0]);
      let ans = null, status = "empty";
      if (order[0][0] > 0.42) {
        if (order[1][0] > 0.42 && order[1][0] > order[0][0] * 0.65) status = "multi";
        else { ans = order[0][1]; status = "ok"; }
      }
      marks.push({ ans, status, fills });
    }
    return { marks, map: (x, y) => { const [u, v] = map(x, y); return [u / sc, v / sc]; } };
  }

  return { formSvg, printHtml, read, bubble, NQ, OPTS, R, LS };
})();

// ---------------- Öğretmen paneli ekranları ----------------
function teacherGate() {
  stopSpeech();
  const pin = OMR.LS.get("pin", null);
  appScreen = "tgate";
  setTitle("Öğretmen Paneli", pin ? "PIN gir" : "İlk giriş: PIN belirle");
  app.innerHTML = `<div class="card"><h2>👩‍🏫 Öğretmen Paneli</h2>
      <p class="tp" style="padding:0">${pin ? "Devam etmek için PIN'ini gir." : "Bu bölüm sadece öğretmen içindir. Kendine 4 haneli bir PIN belirle; bir dahaki girişte bu PIN sorulacak."}</p>
      <input id="pin" type="password" inputmode="numeric" maxlength="8" placeholder="PIN" class="inp">
      ${pin ? "" : `<input id="pin2" type="password" inputmode="numeric" maxlength="8" placeholder="PIN (tekrar)" class="inp">`}
      <div id="perr" class="muted" style="color:#b3261e"></div>
      <button class="btn" id="ok">${pin ? "Giriş" : "PIN'i kaydet"}</button></div>
    <button class="btn ghost" id="back">Ana menüye dön</button>`;
  document.getElementById("ok").addEventListener("click", () => {
    const v = document.getElementById("pin").value.trim(), e = document.getElementById("perr");
    if (pin) { if (v === pin) teacherHome(); else e.textContent = "PIN yanlış."; return; }
    if (!/^\d{4,8}$/.test(v)) { e.textContent = "PIN 4-8 rakam olmalı."; return; }
    if (v !== document.getElementById("pin2").value.trim()) { e.textContent = "İki PIN aynı değil."; return; }
    OMR.LS.set("pin", v); teacherHome();
  });
  document.getElementById("back").addEventListener("click", home);
}

function teacherHome() {
  stopSpeech();
  appScreen = "teacher";
  setTitle("Öğretmen Paneli", "Optik form · Cevap anahtarı · Optik okuma");
  const keys = OMR.LS.get("keys", []), act = OMR.LS.get("active", 0), res = OMR.LS.get("results", []);
  const k = keys[act];
  app.innerHTML = `
    <div class="tp">Etkin cevap anahtarı: <b>${k ? esc(k.name) : "yok"}</b>${k ? ` · ${k.key.filter(x => x != null).length}/20 soru` : ""}</div>
    <button class="menu-btn" id="tScan" style="border-left-color:#2e8b57"><span class="ic">📷</span><span><div class="t">Optik Oku</div><div class="d">Formu kamerayla tara, doğru-yanlış-boş sayısını gör.</div></span></button>
    <button class="menu-btn" id="tKeys" style="border-left-color:#c2510f"><span class="ic">🗝️</span><span><div class="t">Cevap Anahtarları</div><div class="d">${keys.length} anahtar kayıtlı. Yeni ekle, düzenle, etkin olanı seç.</div></span></button>
    <button class="menu-btn" id="tPrint" style="border-left-color:#1f5fbf"><span class="ic">🖨️</span><span><div class="t">Optik Formu Yazdır / PDF</div><div class="d">20 soruluk A4 optik form. Yazıcıya gönder ya da PDF olarak kaydet.</div></span></button>
    <button class="menu-btn" id="tRes" style="border-left-color:#7b4bb7"><span class="ic">📊</span><span><div class="t">Sonuçlar</div><div class="d">${res.length} kayıtlı okuma.</div></span></button>
    <button class="btn ghost" id="back">Ana menüye dön</button>`;
  document.getElementById("tScan").addEventListener("click", () => k ? omrScan() : (alert("Önce bir cevap anahtarı ekle."), keyEdit(-1)));
  document.getElementById("tKeys").addEventListener("click", keyList);
  document.getElementById("tPrint").addEventListener("click", printForm);
  document.getElementById("tRes").addEventListener("click", resultList);
  document.getElementById("back").addEventListener("click", home);
  window.scrollTo(0, 0);
}

function keyList() {
  appScreen = "tsub";
  setTitle("Cevap Anahtarları", "Okumada etkin anahtar kullanılır");
  const keys = OMR.LS.get("keys", []), act = OMR.LS.get("active", 0);
  app.innerHTML = (keys.length ? keys.map((k, i) => `<div class="card" style="margin-bottom:10px">
      <b>${esc(k.name)}</b> ${i === act ? '<span class="tag">Etkin</span>' : ""}
      <div class="muted" style="margin:6px 0;letter-spacing:1px">${k.key.map((a, q) => `${q + 1}${a == null ? "–" : OMR.OPTS[a]}`).join(" ")}</div>
      <div class="row"><button class="chip" data-use="${i}">Etkin yap</button><button class="chip" data-ed="${i}">Düzenle</button><button class="chip" data-del="${i}">Sil</button></div></div>`).join("")
    : `<div class="tp">Henüz cevap anahtarı yok.</div>`) +
    `<button class="btn" id="add">+ Yeni cevap anahtarı</button><button class="btn ghost" id="back">Öğretmen paneline dön</button>`;
  app.querySelectorAll("[data-use]").forEach(b => b.addEventListener("click", () => { OMR.LS.set("active", +b.dataset.use); keyList(); }));
  app.querySelectorAll("[data-ed]").forEach(b => b.addEventListener("click", () => keyEdit(+b.dataset.ed)));
  app.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
    if (!confirm("Bu cevap anahtarı silinsin mi?")) return;
    const ks = OMR.LS.get("keys", []); ks.splice(+b.dataset.del, 1); OMR.LS.set("keys", ks); OMR.LS.set("active", 0); keyList();
  }));
  document.getElementById("add").addEventListener("click", () => keyEdit(-1));
  document.getElementById("back").addEventListener("click", teacherHome);
  window.scrollTo(0, 0);
}

function keyEdit(idx) {
  appScreen = "tsub";
  const keys = OMR.LS.get("keys", []);
  const k = idx >= 0 ? JSON.parse(JSON.stringify(keys[idx])) : { name: "Sınav " + (keys.length + 1), key: Array(20).fill(null) };
  setTitle("Cevap Anahtarı", "Her soru için doğru şıkkı işaretle");
  app.innerHTML = `<div class="card"><input id="kname" class="inp" value="${esc(k.name)}" placeholder="Sınav adı">
    ${k.key.map((a, q) => `<div class="krow"><b>${q + 1}.</b>${[0, 1, 2, 3, 4].map(j => `<button class="kb ${a === j ? "on" : ""}" data-q="${q}" data-j="${j}">${OMR.OPTS[j]}</button>`).join("")}</div>`).join("")}
    <div id="kerr" class="muted" style="color:#b3261e;margin-top:8px"></div>
    <button class="btn" id="save">Kaydet</button></div><button class="btn ghost" id="back">Vazgeç</button>`;
  app.querySelectorAll(".kb").forEach(b => b.addEventListener("click", () => {
    const q = +b.dataset.q, j = +b.dataset.j;
    k.key[q] = k.key[q] === j ? null : j;
    app.querySelectorAll(`.kb[data-q="${q}"]`).forEach(x => x.classList.toggle("on", +x.dataset.j === k.key[q]));
  }));
  document.getElementById("save").addEventListener("click", () => {
    k.name = document.getElementById("kname").value.trim() || "Sınav";
    const missing = k.key.map((a, q) => a == null ? q + 1 : null).filter(Boolean);
    if (missing.length && !confirm(`Şu soruların cevabı boş: ${missing.join(", ")}. Boş sorular puanlanmaz. Yine de kaydedilsin mi?`)) return;
    const ks = OMR.LS.get("keys", []);
    if (idx >= 0) ks[idx] = k; else { ks.push(k); OMR.LS.set("active", ks.length - 1); }
    OMR.LS.set("keys", ks); keyList();
  });
  document.getElementById("back").addEventListener("click", keyList);
  window.scrollTo(0, 0);
}

function printForm() {
  appScreen = "tsub";
  setTitle("Optik Formu Yazdır", "20 soru · A4");
  const keys = OMR.LS.get("keys", []), act = OMR.LS.get("active", 0);
  const students = OMR.LS.get("students", []);
  app.innerHTML = `<div class="card"><input id="ftitle" class="inp" value="${esc((keys[act] && keys[act].name) || "İngilizce Sınavı")}" placeholder="Sınav adı (formun üstünde yazar)">
      ${students.length ? `<label class="toggle"><input type="checkbox" id="withNames" checked> Öğrenci adlarıyla (${students.length} form)</label>` : ""}
      <div class="omr-prev">${OMR.formSvg((keys[act] && keys[act].name) || "İngilizce Sınavı", "")}</div>
      <button class="btn" id="go">🖨️ Yazdır / PDF olarak kaydet</button>
      <p class="muted" style="margin-top:8px">Açılan ekranda yazıcını seç ya da "PDF olarak kaydet"i seç.</p></div>
    <button class="btn ghost" id="back">Öğretmen paneline dön</button>`;
  document.getElementById("go").addEventListener("click", () => {
    const t = document.getElementById("ftitle").value.trim() || "İngilizce Sınavı";
    const wn = document.getElementById("withNames");
    const html = OMR.printHtml(t, wn && wn.checked ? students : []);
    const n = native();
    if (n && n.printHtml) n.printHtml(html, "Optik Form - " + t);
    else if (n) alert("Yazdırma için uygulamayı güncellemen gerekiyor. Uygulamayı kapatıp aç ve \"Güncelle\"ye dokun.");
    else { const w = window.open(""); w.document.write(html); w.document.close(); setTimeout(() => w.print(), 400); }
  });
  document.getElementById("back").addEventListener("click", teacherHome);
  window.scrollTo(0, 0);
}

let omrStream = null;
function stopCam() { if (omrStream) { omrStream.getTracks().forEach(t => t.stop()); omrStream = null; } }

function omrScan() {
  stopSpeech();
  appScreen = "tscan";
  const keys = OMR.LS.get("keys", []), k = keys[OMR.LS.get("active", 0)];
  setTitle("Optik Oku", "Anahtar: " + k.name);
  app.innerHTML = `<div class="cam"><video id="vid" playsinline autoplay muted></video><div class="guide"></div></div>
    <div class="muted" style="text-align:center;margin:8px 0">Formun tamamını çerçeveye al. 4 siyah köşe kare görünmeli.</div>
    <button class="btn" id="snap">📸 Tara</button>
    <label class="btn ghost" style="text-align:center">🖼️ Fotoğraftan oku<input type="file" id="file" accept="image/*" hidden></label>
    <div id="omrOut"></div>
    <button class="btn ghost" id="back">Öğretmen paneline dön</button>`;
  const vid = document.getElementById("vid");
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1080 } } })
      .then(s => { omrStream = s; vid.srcObject = s; vid.play(); })
      .catch(() => { document.getElementById("omrOut").innerHTML = `<div class="tnote">Kameraya erişilemedi. Uygulamayı güncelleyip kamera iznini ver ya da "Fotoğraftan oku"yu kullan.</div>`; });
  }
  document.getElementById("snap").addEventListener("click", () => {
    if (!vid.videoWidth) return;
    const c = document.createElement("canvas"); c.width = vid.videoWidth; c.height = vid.videoHeight;
    c.getContext("2d").drawImage(vid, 0, 0); omrShow(c, k);
  });
  document.getElementById("file").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext("2d").drawImage(img, 0, 0); omrShow(c, k); };
    img.src = URL.createObjectURL(f);
  });
  document.getElementById("back").addEventListener("click", () => { stopCam(); teacherHome(); });
}

function omrShow(canvas, k) {
  const out = document.getElementById("omrOut");
  const r = OMR.read(canvas);
  if (r.error) { out.innerHTML = `<div class="fb bad">${esc(r.error)}</div>`; return; }
  let c = 0, wr = 0, em = 0;
  const rows = r.marks.map((m, q) => {
    const key = k.key[q];
    let st;
    if (key == null) st = "skip";
    else if (m.status === "empty") { st = "empty"; em++; }
    else if (m.status === "ok" && m.ans === key) { st = "ok"; c++; }
    else { st = "bad"; wr++; }
    return { q, m, key, st };
  });
  // işaretli görüntü
  const ctx = canvas.getContext("2d"), sc = canvas.width / 1000;
  ctx.lineWidth = Math.max(3, 4 * sc);
  rows.forEach(({ q, m, key, st }) => {
    if (key != null) { const [x, y] = r.map(...OMR.bubble(q, key)); ctx.strokeStyle = "#1e7a4f"; ctx.beginPath(); ctx.arc(x, y, 14 * sc, 0, 7); ctx.stroke(); }
    if (m.ans != null && m.ans !== key) { const [x, y] = r.map(...OMR.bubble(q, m.ans)); ctx.strokeStyle = "#d63031"; ctx.beginPath(); ctx.arc(x, y, 14 * sc, 0, 7); ctx.stroke(); }
  });
  const graded = k.key.filter(x => x != null).length, net = c - wr / 4;
  out.innerHTML = `<div class="card" style="margin-top:12px">
      <div class="omr-score"><div><b style="color:#1e7a4f">${c}</b><span>Doğru</span></div><div><b style="color:#d63031">${wr}</b><span>Yanlış</span></div><div><b style="color:#777">${em}</b><span>Boş</span></div><div><b>${net.toFixed(2)}</b><span>Net</span></div></div>
      <div class="muted" style="text-align:center;margin-bottom:8px">${graded} soru puanlandı · Puan: <b>${graded ? Math.round(c / graded * 100) : 0}</b> / 100</div>
      <img src="${canvas.toDataURL("image/jpeg", .7)}" style="width:100%;border-radius:10px">
      <div class="omr-grid">${rows.map(({ q, m, key, st }) => `<span class="og ${st}"><b>${q + 1}</b> ${m.status === "multi" ? "Çift" : m.ans == null ? "–" : OMR.OPTS[m.ans]}${st === "bad" || st === "empty" ? `<i>→${key == null ? "" : OMR.OPTS[key]}</i>` : ""}</span>`).join("")}</div>
      <input id="sname" class="inp" placeholder="Öğrenci adı (isteğe bağlı)" list="slist"><datalist id="slist">${OMR.LS.get("students", []).map(s => `<option value="${esc(s)}">`).join("")}</datalist>
      <button class="btn" id="saveR">Sonucu kaydet</button></div>`;
  document.getElementById("saveR").addEventListener("click", () => {
    const res = OMR.LS.get("results", []);
    res.unshift({ name: document.getElementById("sname").value.trim() || "İsimsiz", exam: k.name, c, w: wr, e: em, net: +net.toFixed(2), date: new Date().toLocaleString("tr-TR"), ans: r.marks.map(m => m.ans) });
    OMR.LS.set("results", res.slice(0, 500));
    out.innerHTML = `<div class="fb ok"><b>Kaydedildi.</b> Sıradaki formu tarayabilirsin.</div>`;
    window.scrollTo(0, 0);
  });
  out.scrollIntoView({ behavior: "smooth" });
}

function resultList() {
  appScreen = "tsub";
  setTitle("Sonuçlar", "Kayıtlı optik okumalar");
  const res = OMR.LS.get("results", []);
  app.innerHTML = (res.length ? `<div class="tbw"><table class="tt"><tr><th>Öğrenci</th><th>Sınav</th><th>D</th><th>Y</th><th>B</th><th>Net</th></tr>${res.map(r => `<tr><td>${esc(r.name)}<div class="muted">${esc(r.date)}</div></td><td>${esc(r.exam)}</td><td>${r.c}</td><td>${r.w}</td><td>${r.e}</td><td><b>${r.net}</b></td></tr>`).join("")}</table></div>
      <button class="btn ghost" id="clr">Tüm sonuçları sil</button>` : `<div class="tp">Henüz kayıtlı sonuç yok.</div>`) +
    `<button class="btn ghost" id="back">Öğretmen paneline dön</button>`;
  const clr = document.getElementById("clr"); if (clr) clr.addEventListener("click", () => { if (confirm("Tüm sonuçlar silinsin mi?")) { OMR.LS.set("results", []); resultList(); } });
  document.getElementById("back").addEventListener("click", teacherHome);
  window.scrollTo(0, 0);
}

document.head.insertAdjacentHTML("beforeend", `<style>
  .inp{width:100%;font-size:16px;padding:12px;border:1.5px solid var(--line);border-radius:10px;margin:8px 0;font-family:inherit}
  .krow{display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid var(--line)}.krow b{width:28px}
  .kb{flex:1;border:1.5px solid var(--line);background:#fff;border-radius:50%;aspect-ratio:1;max-width:44px;font-weight:700;font-size:15px;color:var(--ink);font-family:inherit}
  .kb.on{background:var(--brand);border-color:var(--brand);color:#fff}
  .omr-prev{border:1px solid var(--line);border-radius:8px;overflow:hidden;margin:8px 0}.omr-prev svg{width:100%;height:auto;display:block}
  .cam{position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:3/4}.cam video{width:100%;height:100%;object-fit:cover}
  .cam .guide{position:absolute;inset:6% 8%;border:2px dashed rgba(255,255,255,.7);border-radius:6px}
  .omr-score{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;margin-bottom:8px}.omr-score b{display:block;font-size:30px}.omr-score span{font-size:12px;color:var(--muted)}
  .omr-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}
  .og{border-radius:8px;padding:6px;font-size:13px;text-align:center;background:#eee}.og.ok{background:var(--ok-bg);color:var(--ok)}.og.bad{background:var(--bad-bg);color:var(--bad)}.og i{font-style:normal;font-size:11px;margin-left:2px}
</style>`);
