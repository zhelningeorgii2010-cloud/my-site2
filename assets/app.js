/* Общий код сайта: рисунки машинок, шапка, подвал и отрисовка страниц. */

// Номера в архиве идут по году выпуска.
MODELS.sort((a, b) => a.year - b.year);

/* Простые рисунки-заглушки вместо фото. Позже их можно заменить своими фотографиями. */
function wheel(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#161616"/><circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="#cfd4da"/><circle cx="${x}" cy="${y}" r="${r * 0.18}" fill="#555"/>`;
}
const GLASS = 'fill="#dbe6ee" opacity=".9"';
const SHAPES = {
  muscle: c => `<path d="M18,74 L24,60 L95,52 L126,32 L196,30 L228,50 L282,56 L290,74 Z" fill="${c}"/><path d="M134,37 L190,35 L210,50 L126,52 Z" ${GLASS}/><path d="M28,62 L282,60" stroke="#fff" stroke-width="3" opacity=".35"/>${wheel(72, 76, 17)}${wheel(238, 76, 17)}`,
  wedge: c => `<path d="M14,76 L40,64 L150,46 L202,37 L252,42 L286,58 L292,76 Z" fill="${c}"/><path d="M152,48 L200,40 L224,47 L170,53 Z" ${GLASS}/><path d="M44,66 L284,62" stroke="#fff" stroke-width="3" opacity=".3"/>${wheel(66, 76, 16)}${wheel(242, 76, 18)}`,
  rod: c => `<rect x="62" y="42" width="44" height="16" rx="3" fill="#bfc5cc"/><rect x="70" y="30" width="8" height="12" fill="#9aa1a8"/><rect x="88" y="30" width="8" height="12" fill="#9aa1a8"/><path d="M40,76 L42,58 L112,56 L120,24 L182,24 L186,56 L262,52 L270,76 Z" fill="${c}"/><path d="M128,30 L174,30 L176,50 L126,50 Z" ${GLASS}/>${wheel(54, 80, 14)}${wheel(228, 74, 24)}`,
  twin: c => `<rect x="56" y="44" width="30" height="16" rx="3" fill="#c8cdd3"/><rect x="92" y="44" width="30" height="16" rx="3" fill="#c8cdd3"/><g fill="#9aa1a8"><rect x="60" y="34" width="8" height="10"/><rect x="74" y="34" width="8" height="10"/><rect x="96" y="34" width="8" height="10"/><rect x="110" y="34" width="8" height="10"/></g><path d="M16,76 L30,60 L140,58 L170,36 L230,36 L262,54 L290,60 L292,76 Z" fill="${c}"/><path d="M176,40 L226,40 L246,54 L166,56 Z" ${GLASS}/><path d="M30,64 L288,64" stroke="#fff" stroke-width="3" opacity=".3"/>${wheel(62, 76, 16)}${wheel(244, 74, 21)}`,
  van: c => `<rect x="70" y="14" width="150" height="8" rx="4" fill="#f4c542"/><rect x="90" y="8" width="130" height="7" rx="3.5" fill="#ef6f3c"/><path d="M18,76 L20,42 L40,24 L252,24 L282,50 L288,76 Z" fill="${c}"/><path d="M48,30 L120,30 L120,48 L36,48 Z M130,30 L200,30 L200,48 L130,48Z M210,30 L248,30 L268,48 L210,48Z" ${GLASS}/>${wheel(66, 78, 17)}${wheel(238, 78, 17)}`,
  bubble: c => `<ellipse cx="160" cy="56" rx="58" ry="26" ${GLASS}/><path d="M16,76 L36,62 L110,58 L210,58 L280,60 L294,76 Z" fill="${c}"/><path d="M40,66 L288,66" stroke="#fff" stroke-width="3" opacity=".3"/>${wheel(70, 76, 16)}${wheel(240, 76, 16)}`,
  funny: c => `<path d="M8,74 L18,62 L120,54 L168,38 L222,38 L250,54 L294,60 L298,74 Z" fill="${c}"/><path d="M176,42 L218,42 L236,54 L166,56 Z" ${GLASS}/><rect x="292" y="66" width="14" height="4" fill="#555"/>${wheel(48, 80, 12)}${wheel(246, 72, 24)}`
};
function carSVG(m, label) {
  const shape = SHAPES[m.shape] || SHAPES.muscle;
  return `<svg viewBox="0 0 310 104" role="img" aria-label="${label || 'Рисунок модели ' + m.name}" xmlns="http://www.w3.org/2000/svg"><ellipse cx="155" cy="96" rx="140" ry="6" fill="#000" opacity=".18"/>${shape(m.color)}</svg>`;
}

const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const num = m => "№ " + String(MODELS.indexOf(m) + 1).padStart(3, "0");
const link = m => `model.html?id=${encodeURIComponent(m.id)}`;
const ERAS = ["1968–1969", "70-е", "80-е", "2000-е"];

/* Шапка и подвал одинаковые на всех страницах */
function chrome(active) {
  const items = [["index.html", "Каталог"], ["timeline.html", "Хронология"], ["designers.html", "Дизайнеры"], ["about.html", "О сайте"]];
  document.getElementById("head").innerHTML = `<div class="wrap">
    <a class="logo" href="index.html"><small>Неофициальный фан-архив</small>Литой архив</a>
    <nav class="site-nav" aria-label="Разделы">${items.map(([h, t]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav></div>`;
  document.getElementById("foot").innerHTML = `<div class="wrap">
    <span>«Литой архив» — фанатский проект. Не связан с Mattel и Hot Wheels; названия моделей принадлежат их владельцам.</span>
    <a href="about.html">О сайте</a></div>`;
}

function card(m) {
  return `<a class="card" href="${link(m)}"><div class="pic">${carSVG(m)}</div>
    <div class="no">${num(m)} · ${m.year}</div><h3>${esc(m.name)}</h3><div class="m">${esc(m.short)}</div></a>`;
}

/* ---------- Каталог ---------- */
function pageCatalog() {
  chrome("index.html");
  const week = Math.floor(Date.now() / (7 * 864e5));
  const f = MODELS[week % MODELS.length];
  const feat = document.getElementById("feat");
  feat.href = link(f);
  feat.innerHTML = `<div class="pic">${carSVG(f)}</div><div class="kicker">Модель недели · ${f.year}</div><h3>${esc(f.name)}</h3><p>${esc(f.lead)}</p>`;

  const params = new URLSearchParams(location.search);
  const state = { q: params.get("q") || "", era: params.get("era") || "", sort: params.get("sort") || "year" };
  const q = document.getElementById("q"), sort = document.getElementById("sort"), chips = document.getElementById("chips");
  q.value = state.q; sort.value = state.sort;
  chips.innerHTML = ["", ...ERAS].map(e => `<button class="chip" type="button" data-era="${e}">${e || "Все"}</button>`).join("");

  function render() {
    chips.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.era === state.era));
    const needle = state.q.trim().toLowerCase();
    let list = MODELS.filter(m => (!state.era || m.era === state.era) &&
      (!needle || [m.name, m.designer, m.kind, m.short, m.year].join(" ").toLowerCase().includes(needle)));
    list.sort(state.sort === "name" ? (a, b) => a.name.localeCompare(b.name)
      : state.sort === "new" ? (a, b) => b.year - a.year : (a, b) => a.year - b.year);
    document.getElementById("count").textContent = `${list.length} из ${MODELS.length}`;
    const out = document.getElementById("list");
    out.className = list.length ? "grid" : "";
    out.innerHTML = list.length ? list.map(card).join("") :
      `<div class="empty"><h3>Ничего не нашлось</h3><p>Попробуйте другое название или год.</p><button class="btn" type="button" id="reset">Сбросить поиск</button></div>`;
    const reset = document.getElementById("reset");
    if (reset) reset.addEventListener("click", () => { state.q = ""; state.era = ""; q.value = ""; sync(); });
  }
  function sync() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q); if (state.era) p.set("era", state.era); if (state.sort !== "year") p.set("sort", state.sort);
    history.replaceState(null, "", p.toString() ? "?" + p : location.pathname);
    render();
  }
  q.addEventListener("input", () => { state.q = q.value; sync(); });
  sort.addEventListener("change", () => { state.sort = sort.value; sync(); });
  chips.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { state.era = b.dataset.era; sync(); } });
  render();
}

/* ---------- Страница модели ---------- */
function pageModel() {
  chrome("");
  const id = new URLSearchParams(location.search).get("id");
  const i = MODELS.findIndex(m => m.id === id);
  const root = document.getElementById("model");
  if (i < 0) {
    document.title = "Модель не найдена — Литой архив";
    root.innerHTML = `<div class="page" style="padding-left:0;padding-right:0"><div class="kicker">Ошибка 404</div><h1>Такой модели нет в архиве</h1><p>Возможно, ссылка устарела. Вернитесь в каталог и найдите модель по названию.</p><a class="btn" href="index.html">Открыть каталог</a></div>`;
    return;
  }
  const m = MODELS[i], prev = MODELS[(i - 1 + MODELS.length) % MODELS.length], next = MODELS[(i + 1) % MODELS.length];
  document.title = `${m.name} (${m.year}) — история модели · Литой архив`;
  document.querySelector('meta[name="description"]').content = `${m.name}, ${m.year}: ${m.lead}`;
  const designerLink = `designers.html#${encodeURIComponent(m.designer)}`;
  root.innerHTML = `<div class="model"><article>
      <nav class="crumbs" aria-label="Навигация"><a href="index.html">Каталог</a> / <a href="index.html?era=${encodeURIComponent(m.era)}">${m.era}</a> / ${esc(m.name)}</nav>
      <div class="kicker">${num(m)} · ${esc(m.kind)} · ${m.year}</div>
      <h1>${esc(m.name)}</h1><p class="lead">${esc(m.lead)}</p>
      <div class="plate"><div>${carSVG(m)}</div></div>
      <div class="prose"><h2>История модели</h2>${m.text.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      ${m.fact ? `<p class="fact"><b>ИНТЕРЕСНЫЙ ФАКТ</b>${esc(m.fact)}</p>` : ""}
      <nav class="pager" aria-label="Соседние модели"><a href="${link(prev)}"><small>← ПРЕДЫДУЩАЯ</small><span>${esc(prev.name)}</span></a><a href="${link(next)}"><small>СЛЕДУЮЩАЯ →</small><span>${esc(next.name)}</span></a></nav>
    </article>
    <aside>
      <div class="box"><h2>Паспорт</h2><dl class="pass"><dt>Год</dt><dd>${m.year}</dd><dt>Дизайн</dt><dd><a href="${designerLink}">${esc(m.designer)}</a></dd><dt>Масштаб</dt><dd>1:64</dd><dt>Тип</dt><dd>${esc(m.kind)}</dd><dt>Эпоха</dt><dd>${m.era}</dd></dl></div>
      <div class="box"><h2>Хронология</h2><div class="tl">${m.history.map(h => `<div><b>${h.y}</b><span>${esc(h.t)}</span></div>`).join("")}</div></div>
    </aside></div>`;
}

function row(m) {
  return `<a class="row" href="${link(m)}"><div class="pic">${carSVG(m)}</div><div><h3>${esc(m.name)}</h3><p>${m.year} · ${esc(m.short)}</p></div></a>`;
}

/* ---------- Хронология ---------- */
function pageTimeline() {
  chrome("timeline.html");
  const years = [...new Set(MODELS.map(m => m.year))].sort((a, b) => a - b);
  document.getElementById("years").innerHTML = years.map(y =>
    `<section class="year"><b>${y}</b><div>${MODELS.filter(m => m.year === y).map(row).join("")}</div></section>`).join("");
}

/* ---------- Дизайнеры ---------- */
function pageDesigners() {
  chrome("designers.html");
  const names = [...new Set(MODELS.map(m => m.designer))].sort((a, b) =>
    MODELS.filter(m => m.designer === b).length - MODELS.filter(m => m.designer === a).length || a.localeCompare(b));
  document.getElementById("people").innerHTML = names.map(n => {
    const list = MODELS.filter(m => m.designer === n);
    return `<section class="designer" id="${esc(n)}"><h2>${esc(n)}</h2><div class="kicker" style="margin-bottom:8px">${list.length} ${list.length === 1 ? "модель" : list.length < 5 ? "модели" : "моделей"}</div>${list.map(row).join("")}</section>`;
  }).join("");
  if (location.hash) { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) el.scrollIntoView(); }
}

function pageAbout() { chrome("about.html"); }

({ catalog: pageCatalog, model: pageModel, timeline: pageTimeline, designers: pageDesigners, about: pageAbout })[document.body.dataset.page]();
