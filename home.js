let APPS = [], cat = 'সব', q = '';
const $ = (s) => document.querySelector(s);
const link = (a) => `app.html?id=${encodeURIComponent(a.id)}`;

const S = {
  hero: () => { const h = SITE.hero; return `<section class="wrap hero2"><div class="hero2__t"><h1>${esc(h.title)}</h1><p>${esc(h.text)}</p>
    <div class="hero2__b"><a class="btn" href="${esc(h.primary[1])}">${esc(h.primary[0])}</a><a class="btn ghost" href="${esc(h.secondary[1])}">${esc(h.secondary[0])}</a></div>
    <div class="stats"><div><b>${APPS.length}</b><span>অ্যাপ</span></div><div><b>${new Set(APPS.map((a) => a.category).filter(Boolean)).size}</b><span>ক্যাটাগরি</span></div></div></div>
    <div class="hero"><img src="images/banner.jpg" alt="${esc(SITE.name)}"></div></section>`; },

  categories: () => `<section class="wrap"><h2 class="sec">ক্যাটাগরি</h2><div class="cats">${SITE.categories.map((c) =>
    `<button class="cat" style="--c:${esc(c.color)}" data-c="${esc(c.name)}"><i>${c.emoji}</i><b>${esc(c.name)}</b><span>${APPS.filter((a) => a.category === c.name).length} টি অ্যাপ</span></button>`).join('')}</div></section>`,

  new: () => { const l = [...APPS].sort((a, b) => (b.updated || '').localeCompare(a.updated || '')).slice(0, 8);
    return l.length ? `<section class="wrap"><h2 class="sec">নতুন ও সাম্প্রতিক</h2><div class="rail">${l.map((a) =>
      `<a class="tile" href="${link(a)}">${iconHtml(a, 'ico')}<h3>${esc(a.name)}</h3><span>${esc(a.category || '')}</span></a>`).join('')}</div></section>` : ''; },

  apps: () => `<section class="wrap" id="apps"><h2 class="sec">সব অ্যাপ</h2><div class="tools"><input id="q" type="search" placeholder="অ্যাপের নাম খুঁজুন" aria-label="অ্যাপ খুঁজুন"><div id="chips" class="chips"></div></div>
    <div id="grid" class="grid"></div><p id="empty" class="notfound" hidden>কোনো অ্যাপ পাওয়া যায়নি।</p></section>`,

  why: () => `<section class="band"><div class="wrap"><h2 class="sec">কেন ${esc(SITE.name)}</h2><div class="why">${SITE.why.map((w) =>
    `<div class="wcard"><i>${w.icon}</i><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`).join('')}</div></div></section>`,

  about: () => `<section class="wrap about" id="about"><img src="images/logo.png" alt=""><div><h2 class="sec">${esc(SITE.about.title)}</h2><p>${esc(SITE.about.text)}</p></div></section>`,

  faq: () => `<section class="wrap" id="faq"><h2 class="sec">সাধারণ প্রশ্ন</h2>${SITE.faq.map((f) =>
    `<details class="faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>`
};

function draw() {
  const list = APPS.filter((a) => (cat === 'সব' || a.category === cat) && (!q || (a.name + ' ' + (a.short || '')).toLowerCase().includes(q)));
  $('#empty').hidden = list.length > 0;
  $('#grid').innerHTML = list.map((a) => `<a class="app" href="${link(a)}">${iconHtml(a, 'ico')}<div class="app__t"><h3>${esc(a.name)}</h3><span>${esc(a.category || '')}</span><small>${esc(a.size || '')}</small></div></a>`).join('');
}
function drawChips() {
  const known = SITE.categories.map((c) => [c.name, c.emoji]);
  const extra = [...new Set(APPS.map((a) => a.category).filter((c) => c && !known.some((k) => k[0] === c)))].map((c) => [c, '📦']);
  $('#chips').innerHTML = [['সব', '🏠'], ...known, ...extra].map(([c, e]) => `<button class="chip${c === cat ? ' on' : ''}" data-c="${esc(c)}"><i>${e}</i>${esc(c)}</button>`).join('');
}
function pick(c) { cat = c; if ($('#grid')) { drawChips(); draw(); $('#apps').scrollIntoView({ behavior: 'smooth' }); } }

fetch('apps.json?t=' + Date.now()).then((r) => r.json()).catch(() => []).then((d) => {
  APPS = Array.isArray(d) ? d : [];
  $('#home').innerHTML = SITE.sections.map((k) => (S[k] ? S[k]() : '')).join('');
  if ($('#grid')) {
    drawChips(); draw();
    $('#q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
    $('#chips').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { cat = b.dataset.c; drawChips(); draw(); } });
  }
  document.querySelectorAll('.cat').forEach((b) => b.addEventListener('click', () => pick(b.dataset.c)));
});
