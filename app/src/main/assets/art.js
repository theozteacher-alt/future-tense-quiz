// Gerçekçi vektör çizim yardımcıları (insan, eşyalar, hareketler) – Resim Tasviri bölümü için
const ART = (() => {
  const R = Math.PI / 180;
  const f = n => Math.round(n * 10) / 10;
  let gid = 0;

  // SMIL hareketleri
  const rot = (vals, cx, cy, dur, begin = 0) =>
    `<animateTransform attributeName="transform" type="rotate" values="${vals.map(v => `${v} ${f(cx)} ${f(cy)}`).join(";")}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" calcMode="spline" keySplines="${vals.slice(1).map(() => ".45 0 .55 1").join(";")}"/>`;
  const mov = (vals, dur, begin = 0) =>
    `<animateTransform attributeName="transform" type="translate" values="${vals.map(v => v.join(" ")).join(";")}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`;
  const fade = (vals, dur, begin = 0) => `<animate attributeName="opacity" values="${vals.join(";")}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`;

  // İki parçalı uzuv: omuz/kalça -> hedef (el/ayak), dirsek yönü bend (+1/-1)
  function ik(sx, sy, tx, ty, L1, L2, bend) {
    let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy);
    const max = L1 + L2 - 0.5;
    if (d > max) { tx = sx + dx / d * max; ty = sy + dy / d * max; d = max; }
    const a = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
    const t = Math.atan2(ty - sy, tx - sx) + bend * a;
    return [sx + L1 * Math.cos(t), sy + L1 * Math.sin(t), tx, ty];
  }
  function limb(sx, sy, tx, ty, L1, L2, bend, w, c1, c2, endEl, anim) {
    const [ex, ey, hx, hy] = ik(sx, sy, tx, ty, L1, L2, bend);
    return `<g>${anim || ""}<path d="M${f(sx)} ${f(sy)}L${f(ex)} ${f(ey)}" stroke="${c1}" stroke-width="${w}" stroke-linecap="round"/>` +
      `<path d="M${f(ex)} ${f(ey)}L${f(hx)} ${f(hy)}" stroke="${c2}" stroke-width="${w - 1.5}" stroke-linecap="round"/>${endEl(hx, hy)}</g>`;
  }

  // İnsan: ayak ortası (x,y), s ölçek. o: skin, hair, hairC, top, bottom, shoe, pose{...}, extra
  function person(o) {
    const s = o.s || 1, skin = o.skin || "#e8b48a", top = o.top || "#3b6fb6", bot = o.bottom || "#2d3446";
    const sleeve = o.short ? skin : top, shoe = o.shoe || "#222";
    const sitting = o.pose && o.pose.sit;
    const p = Object.assign(sitting ? { hl: [-18, -50], hr: [18, -50], fl: [-13, 0], fr: [13, 0], lean: 0 } : { hl: [-21, -80], hr: [21, -80], fl: [-9, 0], fr: [9, 0], lean: 0 }, o.pose || {});
    const sit = p.sit ? 34 : 0; // oturunca kalça aşağı iner
    const hipY = -80 + sit, shY = -128 + sit, headY = -150 + sit;
    const hand = c => (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="${c}"/>`;
    const foot = (x, y) => `<ellipse cx="${f(x)}" cy="${f(y - 2)}" rx="9" ry="4.5" fill="${shoe}"/>`;
    const A = p.anim || {};
    // bacaklar
    let legs = "";
    [["l", -8, p.fl, 1], ["r", 8, p.fr, -1]].forEach(([k, hx, ft, b]) => {
      const an = A.legs ? rot(k === "l" ? [-A.legs, A.legs, -A.legs] : [A.legs, -A.legs, A.legs], hx, hipY, A.legDur || .7) : "";
      legs += limb(hx, hipY, ft[0], ft[1], sitting ? 16 : 42, sitting ? 34 : 42, p.legBend ? p.legBend * b : (sitting ? b : b * .2), 13, bot, bot, foot, an);
    });
    // kollar
    let arms = "";
    [["l", -17, p.hl, -1], ["r", 17, p.hr, 1]].forEach(([k, sx, t, b]) => {
      let an = "";
      if (A[k]) an = rot([0, A[k], 0], sx, shY + 3, A.dur || 1.2, A.begin || 0);
      if (A.swing) an = rot(k === "l" ? [A.swing, -A.swing, A.swing] : [-A.swing, A.swing, -A.swing], sx, shY + 3, A.legDur || .7);
      arms += limb(sx, shY + 3, t[0], t[1], 27, 26, (p[k + "Bend"] ?? b) * 1, 10, top, sleeve, hand(skin), an);
    });
    // saç
    const hc = o.hairC || "#3a2416";
    const hairs = {
      short: `<path d="M-14 ${headY - 2}q0-17 14-17t14 17q-4-8-14-8t-14 8z" fill="${hc}"/>`,
      long: `<path d="M-15 ${headY + 22}V${headY - 2}q0-17 15-17t15 17v24q-3 2-6 0v-18q-9-6-18 0v18q-3 2-6 0z" fill="${hc}"/>`,
      bun: `<circle cx="0" cy="${headY - 19}" r="7" fill="${hc}"/><path d="M-14 ${headY - 1}q0-17 14-17t14 17q-4-7-14-7t-14 7z" fill="${hc}"/>`,
      bald: `<path d="M-14 ${headY + 2}q-1-6 2-9M14 ${headY + 2}q1-6-2-9" stroke="${hc}" stroke-width="4" fill="none"/>`,
      cap: `<path d="M-14 ${headY - 4}q0-15 14-15t14 15z" fill="${hc}"/><path d="M0 ${headY - 6}h22" stroke="${hc}" stroke-width="4" stroke-linecap="round"/>`,
      helmet: `<path d="M-16 ${headY - 3}q0-19 16-19t16 19z" fill="#f3c316"/><path d="M-18 ${headY - 3}h36" stroke="#d9a90e" stroke-width="3"/>`,
      scarf: `<path d="M-17 ${headY + 20}q-2-40 17-40t17 40q-4 6-8 2q2-14-9-14t-9 14q-4 4-8-2z" fill="${hc}"/>`
    };
    const face = o.back ? "" :
      `<circle cx="-5" cy="${headY + 1}" r="1.7" fill="#2b1a12"/><circle cx="5" cy="${headY + 1}" r="1.7" fill="#2b1a12"/>` +
      `<path d="M-4 ${headY + 7}q4 ${o.smile === false ? 0 : 3} 8 0" stroke="#8a4a3a" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
      (o.glasses ? `<g fill="none" stroke="#333" stroke-width="1.4"><circle cx="-5" cy="${headY + 1}" r="4.5"/><circle cx="5" cy="${headY + 1}" r="4.5"/><path d="M-.5 ${headY + 1}h1"/></g>` : "") +
      (o.beard ? `<path d="M-11 ${headY + 4}q11 18 22 0q-2 8-11 9q-9-1-11-9z" fill="${o.beard}"/>` : "");
    const head = `<rect x="-4.5" y="${headY + 10}" width="9" height="10" fill="${skin}"/>` +
      `<circle cx="0" cy="${headY}" r="14" fill="${skin}"/><circle cx="-13.5" cy="${headY + 2}" r="3" fill="${skin}"/><circle cx="13.5" cy="${headY + 2}" r="3" fill="${skin}"/>` +
      face + (hairs[o.hair || "short"] || "");
    const torso = `<rect x="-17" y="${shY - 4}" width="34" height="${hipY - shY + 8}" rx="11" fill="${top}"/>` +
      `<rect x="3" y="${shY - 2}" width="14" height="${hipY - shY + 4}" rx="7" fill="#000" opacity=".1"/>` +
      (o.dress ? `<path d="M-17 ${hipY - 8}L-24 ${hipY + 30}H24L17 ${hipY - 8}z" fill="${top}"/>` : "");
    const upper = `<g transform="rotate(${p.lean} 0 ${hipY})">${A.body ? rot([0, A.body, 0], 0, hipY, A.bodyDur || 2) : ""}${arms.split("<!--front-->")[0]}${torso}${head}${o.held || ""}</g>`;
    const tf = `translate(${f(o.x)} ${f(o.y)}) scale(${o.flip ? -s : s} ${s})`;
    return `<g transform="${tf}"><ellipse cx="0" cy="0" rx="26" ry="5" fill="#000" opacity=".18"/>${o.moveX ? "" : ""}${p.sit ? "" : legs}${upper}${p.sit ? legs : ""}${o.front || ""}</g>`;
  }

  // ---------- Eşyalar ----------
  const desk = (x, y, w = 150, h = 46) => `<g><rect x="${x}" y="${y}" width="${w}" height="10" rx="2" fill="#9c6b3f"/><rect x="${x + 6}" y="${y + 10}" width="${w - 12}" height="${h}" fill="#7f5530"/><rect x="${x + 6}" y="${y + 10}" width="${w - 12}" height="6" fill="#000" opacity=".15"/></g>`;
  const chair = (x, y) => `<g fill="#3d4a5c"><rect x="${x - 18}" y="${y - 62}" width="36" height="34" rx="4"/><rect x="${x - 20}" y="${y - 32}" width="40" height="7" rx="2"/><rect x="${x - 17}" y="${y - 26}" width="4" height="26"/><rect x="${x + 13}" y="${y - 26}" width="4" height="26"/></g>`;
  const laptop = (x, y) => `<g><path d="M${x - 26} ${y}l6-34h40l6 34z" fill="#6d7480"/><path d="M${x - 17} ${y - 4}l4-26h30l4 26z" fill="#9fd3ff">${fade([1, .8, 1], 3)}</path><rect x="${x - 32}" y="${y}" width="64" height="5" rx="2" fill="#4b5059"/></g>`;
  const book = (x, y, c = "#c0392b", open = false) => open
    ? `<g><path d="M${x - 18} ${y}q9-5 18 0q9-5 18 0v-20q-9-5-18 0q-9-5-18 0z" fill="#fff" stroke="#bbb"/><path d="M${x} ${y}v-20" stroke="#bbb"/><path d="M${x - 14} ${y - 14}h10M${x - 14} ${y - 9}h10M${x + 4} ${y - 14}h10M${x + 4} ${y - 9}h10" stroke="#999" stroke-width="1"/></g>`
    : `<rect x="${x}" y="${y}" width="12" height="40" rx="1.5" fill="${c}"/>`;
  const tree = (x, y, h = 150, c = "#3f8f3a") => `<g><rect x="${x - 7}" y="${y - h * .45}" width="14" height="${h * .45}" fill="#6b4a2b"/><g>${rot([-1.5, 1.5, -1.5], x, y - h * .4, 5)}<ellipse cx="${x}" cy="${y - h * .62}" rx="${h * .34}" ry="${h * .3}" fill="${c}"/><ellipse cx="${x - h * .17}" cy="${y - h * .52}" rx="${h * .2}" ry="${h * .17}" fill="${c}" opacity=".85"/><ellipse cx="${x + h * .12}" cy="${y - h * .78}" rx="${h * .18}" ry="${h * .14}" fill="#fff" opacity=".08"/></g></g>`;
  const cloud = (x, y, sc = 1, dur = 60) => `<g opacity=".95">${mov([[-40, 0], [40, 0], [-40, 0]], dur)}<g transform="translate(${x} ${y}) scale(${sc})" fill="#fff"><ellipse cx="0" cy="0" rx="40" ry="16"/><ellipse cx="-20" cy="-8" rx="20" ry="14"/><ellipse cx="14" cy="-12" rx="24" ry="17"/></g></g>`;
  const bird = (x, y, dur = 9, b = 0) => `<g>${mov([[x, y], [x + 260, y - 30], [x + 520, y + 10]], dur, b)}<path d="M-8 0q4-5 8 0q4-5 8 0" stroke="#333" stroke-width="2" fill="none">` +
    `<animate attributeName="d" values="M-8 0q4-5 8 0q4-5 8 0;M-8 -3q4 4 8 3q4 -1 8 -3;M-8 0q4-5 8 0q4-5 8 0" dur=".5s" repeatCount="indefinite"/></path></g>`;
  const rain = (x, y, w, h) => { let s = `<g stroke="#cfe3f5" stroke-width="1.6" opacity=".9"><clipPath id="rc${++gid}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#rc${gid})">`;
    for (let i = 0; i < 18; i++) { const rx = x + (i * 37) % w, ry = y + (i * 53) % h; s += `<path d="M${rx} ${ry}l-4 14">${mov([[0, -h], [0, h]], .7 + (i % 4) * .1, -(i % 7) * .1)}</path>`; } return s + "</g></g>"; };
  const sun = (x, y, r = 34) => `<g><g>${rot([0, 360], x, y, 40)}${Array.from({ length: 12 }, (_, i) => `<path d="M${x} ${y - r - 8}v-14" stroke="#ffd24a" stroke-width="4" stroke-linecap="round" transform="rotate(${i * 30} ${x} ${y})"/>`).join("")}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd24a"/><circle cx="${x}" cy="${y}" r="${r + 14}" fill="#ffd24a" opacity=".2">${fade([.15, .35, .15], 3)}</circle></g>`;
  const steam = (x, y) => [0, 1, 2].map(i => `<path d="M${x + i * 8 - 8} ${y}q-6-10 0-20q6-10 0-20" stroke="#fff" stroke-width="3" fill="none" opacity="0" stroke-linecap="round">${mov([[0, 0], [0, -18]], 2.4, i * .8)}${fade([0, .7, 0], 2.4, i * .8)}</path>`).join("");
  const smoke = (x, y) => [0, 1, 2, 3].map(i => `<circle cx="${x}" cy="${y}" r="${10 + i * 3}" fill="#8a8f96" opacity="0">${mov([[0, 0], [30, -90]], 5, i * 1.25)}${fade([0, .55, 0], 5, i * 1.25)}<animate attributeName="r" values="8;26" dur="5s" begin="${i * 1.25}s" repeatCount="indefinite"/></circle>`).join("");
  const grad = (id, stops, vertical = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;

  return { person, desk, chair, laptop, book, tree, cloud, bird, rain, sun, steam, smoke, grad, rot, mov, fade, f };
})();
