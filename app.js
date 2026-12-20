{
const SUBJ = window.ASIGNATURAS || [];
const PROX = [
  { nombre: "Motivación", meta: "Próximamente" },
  { nombre: "Fundamentos de investigación", meta: "Próximamente" },
  { nombre: "Análisis de datos", meta: "Próximamente" }
];
const BRANCH = ["#6d3bd0", "#e0483a", "#0f8f86", "#c26a00", "#2b6fd6", "#b8327a", "#4f7a12", "#7a5c3a", "#0e7490", "#a1338f"];
const GROUPC = { "Evolución": "#0f8f86", "Sistema nervioso": "#e0483a", "Psicología": "#6d3bd0", "Aprendizaje": "#c26a00", "Psicobiología": "#b8327a", "Genética": "#2b6fd6", "Conducta": "#b8327a", "Molecular": "#e0483a" };

const app = document.getElementById("app");
const hdr = document.getElementById("hdr");
const crumb = document.getElementById("crumb");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const store = {
  get(k, d) { try { const v = localStorage.getItem("pe:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("pe:" + k, JSON.stringify(v)); } catch {} }
};

let showAmp = store.get("amp", true);
let zoom = store.get("zoom", 1);
let sel = null;          // ruta del nodo seleccionado, p. ej. "0.2.1"
let groupOff = new Set();
let pendingSel = null;   // rama del mapa que hay que abrir al llegar desde el resumen
const RES = window.RESUMENES || {};

function route() {
  const h = location.hash.slice(1);
  const m = h.match(/^([a-z]+)-(\d+)-(mapa|linea|resumen)$/);
  if (!m) return { home: true };
  const s = SUBJ.find(x => x.id === m[1]);
  const t = s && s.temas.find(x => x.n === +m[2]);
  return t ? { s, t, v: m[3] } : { home: true };
}

function render() {
  const r = route();
  sel = null;
  if (r.home) return home();
  tema(r.s, r.t, r.v);
}

function home() {
  hdr.classList.remove("inner");
  crumb.textContent = "Mapas, líneas de tiempo y resúmenes";
  document.title = "Psicoestudio";
  app.innerHTML = `
  <section class="hero">
    <h2>Estudia cada tema como un mapa</h2>
    <p>Despliega las ideas rama a rama, recorre la historia de cada tema en su línea de tiempo y léelo de corrido en su resumen.</p>
  </section>
  <div class="subjects">
    ${SUBJ.map(s => `
      <article class="subj">
        <h3>${esc(s.nombre)}</h3>
        <p class="meta">${s.temas.length} temas preparados</p>
        ${s.temas.map(t => `
          <div class="tema">
            <button class="num" data-go="${s.id}-${t.n}-mapa" aria-label="Abrir tema ${t.n}">${t.n}</button>
            <span><b>${esc(t.titulo)}</b><span>${esc(t.resumen)}</span>
              <span class="go3">
                <button data-go="${s.id}-${t.n}-mapa">Mapa mental</button>
                <button data-go="${s.id}-${t.n}-linea">Línea de tiempo</button>
                ${RES[s.id + "-" + t.n] ? `<button data-go="${s.id}-${t.n}-resumen">Resumen</button>` : ""}
              </span>
            </span>
          </div>`).join("")}
      </article>`).join("")}
    ${PROX.map(p => `<article class="subj off"><h3>${esc(p.nombre)}</h3><p class="meta">${esc(p.meta)}</p></article>`).join("")}
  </div>`;
}

// ---------- tema ----------
function tema(s, t, v) {
  hdr.classList.add("inner");
  crumb.textContent = `${s.corto} · Tema ${t.n}`;
  document.title = `Tema ${t.n}: ${t.titulo} · Psicoestudio`;
  const i = s.temas.indexOf(t), prev = s.temas[i - 1], next = s.temas[i + 1];
  app.innerHTML = `
  <div class="thead">
    <div style="flex:1 1 420px">
      <span class="k">${esc(s.nombre)} · Tema ${t.n}</span>
      <h2>${esc(t.titulo)}</h2>
      <p>${esc(t.resumen)}</p>
    </div>
    <div class="tabs" role="tablist">
      <button role="tab" aria-selected="${v === "mapa"}" data-go="${s.id}-${t.n}-mapa">Mapa mental</button>
      <button role="tab" aria-selected="${v === "linea"}" data-go="${s.id}-${t.n}-linea">Línea de tiempo</button>
      ${RES[s.id + "-" + t.n] ? `<button role="tab" aria-selected="${v === "resumen"}" data-go="${s.id}-${t.n}-resumen">Resumen</button>` : ""}
    </div>
  </div>
  <div id="view"></div>
  <nav class="pager">
    ${prev ? `<button data-go="${s.id}-${prev.n}-${v}">← Tema ${prev.n}: ${esc(prev.titulo)}</button>` : "<span></span>"}
    ${next ? `<button data-go="${s.id}-${next.n}-${v}">Tema ${next.n}: ${esc(next.titulo)} →</button>` : ""}
  </nav>`;
  const view = document.getElementById("view");
  scrollTo(0, 0);
  if (v === "mapa") mapa(view, s, t);
  else if (v === "resumen" && RES[s.id + "-" + t.n]) resumen(view, s, t, RES[s.id + "-" + t.n]);
  else linea(view, t);
}

// ---------- mapa mental ----------
function openKey(s, t) { return `open2:${s.id}-${t.n}`; }

function mapa(view, s, t) {
  const key = openKey(s, t);
  let open = new Set(store.get(key, ["0", "0.0", "0.1", "0.2", "0.3", "0.4", "0.5", "0.6", "0.7", "0.8", "0.9"]));
  const all = [];
  (function walk(n, p) { all.push(p); (n.c || []).forEach((c, i) => walk(c, p + "." + i)); })(t.mapa, "0");
  const find = p => p.split(".").slice(1).reduce((n, i) => n.c[+i], t.mapa);
  const pathNames = p => { const parts = p.split("."), out = []; let n = t.mapa; out.push(n.t); for (const i of parts.slice(1)) { n = n.c[+i]; out.push(n.t); } return out; };

  view.innerHTML = `
  <div class="bar">
    <button class="chip" id="expand">Abrir todo</button>
    <button class="chip" id="collapse">Cerrar todo</button>
    <button class="chip" id="amp" aria-pressed="${showAmp}">Mostrar ampliaciones</button>
    <button class="chip" id="zout" aria-label="Alejar">Zoom −</button>
    <button class="chip" id="zin" aria-label="Acercar">Zoom +</button>
    <span class="legend"><span class="nes">A</span> apuntes de clase · <span class="amp">amp.</span> ampliación</span>
  </div>
  <div class="mapwrap">
    <div class="pane" id="pane">
      <ul class="tree" id="tree" style="padding:0;margin:0"></ul>
    </div>
    <aside class="detail" id="detail" aria-live="polite"></aside>
  </div>`;
  const tree = document.getElementById("tree"), detail = document.getElementById("detail");

  function nodeHTML(n, p, depth, bc) {
    if (n.x && !showAmp) return "";
    const kids = (n.c || []).map((c, i) => nodeHTML(c, p + "." + i, depth + 1, depth === 0 ? BRANCH[i % BRANCH.length] : bc)).join("");
    const has = !!kids, isOpen = open.has(p);
    const cls = `node d${Math.min(depth, 2)}${n.x ? " x" : ""}${sel === p ? " sel" : ""}`;
    return `<li style="--bc:${bc}">
      <div class="${cls}">
        ${depth > 1 && !has ? '<span class="dot"></span>' : ""}
        <button class="lab" data-sel="${p}">${esc(n.t)}${depth > 0 ? (n.x ? ' <span class="amp">amp.</span>' : n.n ? ' <span class="nes">A</span>' : "") : ""}</button>
        ${has ? `<button class="tog" data-tog="${p}" aria-expanded="${isOpen}" aria-label="${isOpen ? "Cerrar" : "Abrir"} ${esc(n.t)}">${isOpen ? "−" : "+"}</button>` : ""}
      </div>
      ${has && isOpen ? `<ul class="kids">${kids}</ul>` : ""}
    </li>`;
  }
  function draw() {
    tree.innerHTML = nodeHTML(t.mapa, "0", 0, "#5b2a86");
    tree.style.zoom = zoom;
    store.set(key, [...open]);
  }
  function showDetail(p) {
    sel = p;
    const n = find(p), names = pathNames(p);
    const kids = (n.c || []).map((c, i) => ({ c, p: p + "." + i })).filter(k => showAmp || !k.c.x);
    detail.innerHTML = `
      <button class="close" id="dclose" aria-label="Cerrar">×</button>
      <p class="path">${names.slice(0, -1).map(esc).join(" › ") || "Tema " + t.n}</p>
      <h3>${esc(n.t)}</h3>
      <p>${n.x ? '<span class="amp">ampliación · no viene ni en las diapositivas ni en los apuntes</span>' : n.n ? '<span class="nes">de los apuntes de clase</span>' : '<span class="dia">de las diapositivas</span>'}</p>
      <p>${esc(n.d || (kids.length ? "Abre esta rama para ver sus ideas." : ""))}</p>
      ${kids.length ? `<p class="path">Contiene</p><div class="sub">${kids.map(k => `<button data-sel="${k.p}">${esc(k.c.t)}</button>`).join("")}</div>` : ""}`;
    detail.classList.add("open");
  }
  function intro() {
    detail.classList.remove("open");
    detail.innerHTML = `<p class="path">Cómo usarlo</p><h3>Toca una idea</h3>
      <p>Toca el texto de cualquier caja para leer aquí su explicación. Usa <b>+</b> y <b>−</b> en cada caja para abrir o cerrar su rama.</p>
      <p>Truco de repaso: cierra todo e intenta decir en voz alta qué hay dentro de cada rama antes de abrirla.</p>`;
  }

  view.addEventListener("click", e => {
    const tg = e.target.closest("[data-tog]"), sl = e.target.closest("[data-sel]");
    if (tg) { const p = tg.dataset.tog; open.has(p) ? open.delete(p) : open.add(p); draw(); }
    else if (sl) {
      const p = sl.dataset.sel;
      // asegura que la rama esté visible
      const parts = p.split("."); for (let k = 1; k < parts.length; k++) open.add(parts.slice(0, k).join("."));
      showDetail(p); draw();
      document.querySelector(`[data-sel="${p}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    }
    else if (e.target.id === "dclose") { detail.classList.remove("open"); sel = null; draw(); }
    else if (e.target.id === "expand") { open = new Set(all); draw(); }
    else if (e.target.id === "collapse") { open = new Set(["0"]); draw(); }
    else if (e.target.id === "amp") { showAmp = !showAmp; store.set("amp", showAmp); e.target.setAttribute("aria-pressed", showAmp); draw(); sel ? showDetail(sel) : intro(); }
    else if (e.target.id === "zin" || e.target.id === "zout") {
      zoom = Math.min(1.6, Math.max(0.5, +(zoom + (e.target.id === "zin" ? 0.1 : -0.1)).toFixed(2)));
      store.set("zoom", zoom); tree.style.zoom = zoom;
    }
  });
  draw(); intro();
  const pane = document.getElementById("pane"), root = tree.querySelector(".d0");
  if (pendingSel) {
    // viene del resumen: abre esa rama, la marca y la muestra
    const p = pendingSel; pendingSel = null;
    const parts = p.split("."); for (let k = 1; k <= parts.length; k++) open.add(parts.slice(0, k).join("."));
    showDetail(p); draw();
    const el = tree.querySelector(`[data-sel="${p}"]`);
    if (el) { pane.scrollTop = el.offsetTop * zoom - pane.clientHeight / 3; pane.scrollLeft = Math.max(0, el.offsetLeft * zoom - 40); }
    pane.scrollIntoView({ block: "start" });
  } else if (root) pane.scrollTop = root.offsetTop * zoom - pane.clientHeight / 2 + 30;
}

// ---------- resumen ----------
// Texto propio: se escapa y luego **negrita** pasa a <b>.
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

function resumen(view, s, t, r) {
  view.innerHTML = `
  <div class="res">
    <section class="esencial">
      <h3>Lo esencial del tema</h3>
      <ul>${r.clave.map(c => `<li>${md(c)}</li>`).join("")}</ul>
    </section>
    <nav class="toc scroll" aria-label="Apartados">
      ${r.secciones.map((x, i) => `<a href="#${s.id}-${t.n}-resumen" data-jump="r${i}">${i + 1}. ${esc(x.h)}</a>`).join("")}
    </nav>
    ${r.secciones.map((x, i) => `
      <section class="rs" id="r${i}">
        <h3><span class="n">${i + 1}</span>${esc(x.h)}</h3>
        ${x.p.map(q => `<p>${md(q)}</p>`).join("")}
        ${x.ojo ? `<p class="ojo"><b>Ojo:</b> ${md(x.ojo)}</p>` : ""}
        <div class="rfoot">
          ${x.k ? `<div class="kw">${x.k.map(k => `<span>${esc(k)}</span>`).join("")}</div>` : ""}
          ${x.m ? `<button class="tomap" data-map="${esc(x.m)}">Ver en el mapa mental →</button>` : ""}
        </div>
      </section>`).join("")}
    <section class="examen">
      <h3>Para el examen</h3>
      <ul>${r.examen.map(c => `<li>${md(c)}</li>`).join("")}</ul>
    </section>
    <p class="note">Resumen redactado a partir de las diapositivas y de los apuntes de clase.</p>
  </div>`;
  view.addEventListener("click", e => {
    const j = e.target.closest("[data-jump]"), m = e.target.closest("[data-map]");
    if (j) { e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView({ block: "start", behavior: "smooth" }); }
    if (m) { pendingSel = m.dataset.map; location.hash = `${s.id}-${t.n}-mapa`; }
  });
}

// ---------- línea de tiempo ----------
function linea(view, t) {
  groupOff = new Set();
  const ev = [...t.linea].sort((a, b) => a.y - b.y);
  const groups = [...new Set(ev.map(e => e.g))];
  const min = ev[0].y, max = ev[ev.length - 1].y;
  const pct = y => ((y - min) / Math.max(1, max - min));
  const ticks = []; for (let y = Math.ceil(min / 20) * 20; y <= max; y += 20) ticks.push(y);

  view.innerHTML = `
  <div class="bar" id="gbar">
    ${groups.map(g => `<button class="chip" data-g="${esc(g)}" aria-pressed="${!groupOff.has(g)}" style="--gc:${GROUPC[g] || "#6d3bd0"}"><span class="dot" style="display:inline-block;--bc:${GROUPC[g] || "#6d3bd0"};margin-right:6px"></span>${esc(g)}</button>`).join("")}
    <span class="legend"><span class="nes">Apuntes</span> de los apuntes de clase · <span class="amp">ampliación</span> fecha o dato añadido</span>
  </div>
  <div class="scale" id="scale"><div class="axis"></div></div>
  <ol class="events" id="evs"></ol>
  <p class="note">Toca un punto de la escala para saltar a ese momento.</p>`;
  const scale = document.getElementById("scale"), list = document.getElementById("evs");

  function draw() {
    const vis = ev.filter(e => !groupOff.has(e.g));
    const at = y => `calc(24px + (100% - 48px) * ${pct(y)})`;
    scale.innerHTML = `<div class="axis"></div>` +
      ticks.map(y => `<span class="tick" style="left:${at(y)}">${y}</span>`).join("") +
      vis.map(e => `<button style="left:${at(e.y)};--gc:${GROUPC[e.g] || "#6d3bd0"}" data-jump="${ev.indexOf(e)}" aria-label="${esc((e.l || e.y) + ": " + e.t)}" title="${esc((e.l || e.y) + ": " + e.t)}"></button>`).join("");
    list.innerHTML = vis.map(e => `
      <li class="ev${e.x ? " x" : ""}" id="ev${ev.indexOf(e)}" style="--gc:${GROUPC[e.g] || "#6d3bd0"}">
        <div class="yr">${esc(e.l || e.y)}</div>
        <div class="pin"></div>
        <div class="box">
          <span class="g">${esc(e.g)}</span> ${e.n ? '<span class="nes">Apuntes</span>' : ""} ${e.x ? '<span class="amp">ampliación</span>' : ""}
          <h4>${esc(e.t)}</h4>
          <p>${esc(e.d)}</p>
        </div>
      </li>`).join("") || `<li class="note">No hay acontecimientos con esos filtros.</li>`;
  }
  view.addEventListener("click", e => {
    const g = e.target.closest("[data-g]"), j = e.target.closest("[data-jump]");
    if (g) { const k = g.dataset.g; groupOff.has(k) ? groupOff.delete(k) : groupOff.add(k); g.setAttribute("aria-pressed", !groupOff.has(k)); draw(); }
    if (j) {
      const el = document.getElementById("ev" + j.dataset.jump);
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      el?.classList.add("flash"); setTimeout(() => el?.classList.remove("flash"), 1400);
    }
  });
  draw();
}

// ---------- navegación ----------
document.addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go) { location.hash = go.dataset.go; }
});
document.getElementById("back").addEventListener("click", () => { location.hash = "inicio"; });
addEventListener("hashchange", render);
render();

// App instalable (solo cuando se sirve como web normal; dentro de Claude no hace nada)
if ("serviceWorker" in navigator) {
  try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch {}
}
}
