{
const SUBJ = window.ASIGNATURAS || [];
// Color de cada asignatura (tarjetas de la portada)
const SUBJC = { psicobiologia: "#c2416b", motivacion: "#d9731a", investigacion: "#0f8f6e", datos: "#7a4fc4" };
// Carpetas de la portada: copian la estructura de OneDrive (Psicologia → año → cuatrimestre → asignatura).
// Las asignaturas anuales están sueltas dentro de su año en OneDrive; aquí van en «Anuales».
// Para una asignatura nueva con contenido, pon su id (el de data/<id>.js) en su sitio. Las que no tienen id salen como «sin contenido todavía».
// Créditos ECTS: 6 por asignatura salvo las anuales (cr: 9). Cada curso son 60 y el grado 240.
const CARPETAS = [
  { id: "c1", n: "1º curso", sub: [
    { id: "c1q1", n: "1º cuatrimestre", a: [{ id: "investigacion", n: "Fundamentos de la investigación" }, { id: "datos", n: "Introducción al análisis de datos" }, { id: "motivacion", n: "Psicología de la motivación" }] },
    { id: "c1q2", n: "2º cuatrimestre", a: [{ n: "Historia de la psicología", ap: "2025-26" }, { n: "Psicología de la atención" }, { n: "Psicología de la emoción", ap: "2025-26" }, { n: "Psicología del aprendizaje" }] },
    { id: "c1an", n: "Anuales", a: [{ id: "psicobiologia", n: "Fundamentos de Psicobiología", cr: 9 }, { n: "Psicología social", cr: 9 }] }
  ] },
  { id: "c2", n: "2º curso", sub: [
    { id: "c2q1", n: "1º cuatrimestre", a: [{ n: "Diseño de investigación y análisis de datos" }, { n: "Psicología de la memoria" }, { n: "Psicología fisiológica" }] },
    { id: "c2q2", n: "2º cuatrimestre", a: [{ n: "Psicología de la percepción" }, { n: "Psicología de las diferencias individuales" }, { n: "Psicología del pensamiento" }, { n: "Psicometría" }] },
    { id: "c2an", n: "Anuales", a: [{ n: "Psicología del desarrollo I", cr: 9 }, { n: "Psicopatología", cr: 9 }] }
  ] },
  { id: "c3", n: "3º curso", sub: [
    { id: "c3q1", n: "1º cuatrimestre", a: [{ n: "Evaluación psicológica" }, { n: "Psicofarmacología" }, { n: "Psicología de grupos" }, { n: "Psicología del desarrollo II" }] },
    { id: "c3q2", n: "2º cuatrimestre", a: [{ n: "Neuropsicología del desarrollo" }, { n: "Psicología de la educación" }, { n: "Psicología de la personalidad" }, { n: "Psicología de las organizaciones" }, { n: "Técnicas de intervención cognitivo-conductuales" }] }
  ] },
  { id: "c4", n: "4º curso", sub: [] }
];
const BRANCH = ["#6d3bd0", "#e0483a", "#0f8f86", "#c26a00", "#2b6fd6", "#b8327a", "#4f7a12", "#7a5c3a", "#0e7490", "#a1338f"];
const GROUPC = { "Evolución": "#0f8f86", "Sistema nervioso": "#e0483a", "Psicología": "#6d3bd0", "Aprendizaje": "#c26a00", "Psicobiología": "#b8327a", "Genética": "#2b6fd6", "Conducta": "#b8327a", "Molecular": "#e0483a", "Definición": "#b8327a", "Enfoques": "#e0483a", "Ciencia": "#0f8f86", "Psicología básica": "#c26a00", "Filosofía": "#2b6fd6", "Fisiología": "#e0483a", "Investigación": "#0f8f86", "Activación": "#e0483a", "Proceso": "#2b6fd6", "Motivos": "#b8327a", "Hambre": "#c26a00", "Sed": "#2b6fd6", "Sueño": "#6d3bd0", "Necesidades": "#0f8f86", "Logro": "#c26a00", "Poder": "#e0483a", "Afiliación": "#b8327a" };

const app = document.getElementById("app");
const hdr = document.getElementById("hdr");
const crumb = document.getElementById("crumb");
// Modo claro u oscuro: «auto» sigue al móvil; el botón ☀️/🌙 lo fija a mano.
const TEMAS = { auto: "🌗", light: "☀️", dark: "🌙" }, TNOM = { auto: "Automático (como el móvil)", light: "Modo claro", dark: "Modo oscuro" };
function ponTema(t) {
  if (t === "auto") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
  const b = document.getElementById("tema"); if (b) { b.textContent = TEMAS[t]; b.title = b.ariaLabel = TNOM[t] + ". Toca para cambiar"; }
  try { localStorage.setItem("pe:tema", JSON.stringify(t)); } catch {}
}
document.getElementById("tema")?.addEventListener("click", () => { const o = ["auto", "light", "dark"], t = JSON.parse(localStorage.getItem("pe:tema") || '"auto"'); ponTema(o[(o.indexOf(t) + 1) % 3]); });
try { ponTema(JSON.parse(localStorage.getItem("pe:tema") || '"auto"')); } catch { ponTema("auto"); }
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
const TST = window.TESTS || {};
const EJ = window.EJERCICIOS || {};

function route() {
  const h = location.hash.slice(1);
  const p = h.match(/^([a-z]+)-(acum|notas)$/);
  if (p) { const s = SUBJ.find(x => x.id === p[1]); return s ? { s, pag: p[2] } : { home: true }; }
  const m = h.match(/^([a-z]+)-(\d+)-(mapa|linea|resumen|test|ejercicios)$/);
  if (!m) return { home: true };
  const s = SUBJ.find(x => x.id === m[1]);
  const t = s && s.temas.find(x => x.n === +m[2]);
  return t ? { s, t, v: m[3] } : { home: true };
}

function render() {
  const r = route();
  if (lectorParar && !(r.v === "resumen")) lectorParar();
  sel = null;
  if (r.home) { home(); return pintaInstalar(); }
  app.onclick = null;
  if (r.pag === "acum") return acumulativo(r.s);
  if (r.pag === "notas") return misNotas(r.s);
  tema(r.s, r.t, r.v);
}

const CONSEJOS = [{"t": "💡 Consejo del día", "p": "Antes de releer el resumen, intenta contar el tema de memoria. Recordar cuesta más que releer, y por eso se te queda mejor."}, {"t": "💪 Ánimo", "p": "No hace falta que hoy sea un día perfecto. Basta con que sea un día en que estudiaste algo."}, {"t": "💡 Consejo del día", "p": "Haz un test antes de sentirte preparado. Los fallos te dicen qué repasar, y la explicación de cada error te enseña más que una relectura."}, {"t": "💪 Ánimo", "p": "Cada pregunta que fallas hoy es una que ya no fallarás en el examen."}, {"t": "💡 Consejo del día", "p": "Reparte el repaso: un poco hoy, otro poco dentro de tres días y otro dentro de una semana. Funciona mejor que una sesión larga de golpe."}, {"t": "💪 Ánimo", "p": "Ya llevas varias asignaturas aprobadas. Esta también va a caer."}, {"t": "💡 Consejo del día", "p": "Estudia en bloques de 25-50 minutos con 5-10 de descanso. En el descanso, nada de móvil: levántate y muévete."}, {"t": "💪 Ánimo", "p": "Lo difícil de hoy es lo fácil de la semana que viene."}, {"t": "💡 Consejo del día", "p": "Mezcla temas en el test. Si eliges varios temas, tu cabeza practica también saber de qué tema es cada pregunta, como en el examen."}, {"t": "💪 Ánimo", "p": "Constancia antes que intensidad: una hora todos los días gana a seis horas un domingo."}, {"t": "💡 Consejo del día", "p": "Explícale un concepto en voz alta a alguien (o a la pared). Si te atascas, ya sabes qué repasar."}, {"t": "💪 Ánimo", "p": "No compares tu capítulo 3 con el capítulo 20 de otro. Vas a tu ritmo y vas bien."}, {"t": "💡 Consejo del día", "p": "Dormir bien es parte del estudio: mientras duermes, el cerebro consolida lo que aprendiste ese día."}, {"t": "💪 Ánimo", "p": "Has elegido estudiar Psicología mientras haces mil cosas más. Eso ya dice mucho de ti."}, {"t": "💡 Consejo del día", "p": "En el examen, si dudas entre dos opciones, busca la palabra que hace falsa a una («siempre», «nunca», «solo»)."}, {"t": "💪 Ánimo", "p": "Un tema terminado es un tema que ya no pesa. Hoy toca quitarte otro peso de encima."}, {"t": "💡 Consejo del día", "p": "Recuerda cómo puntúa la UNED: cada error resta. Si no tienes ni idea, deja la pregunta en blanco. Si puedes descartar una opción, arriesga."}, {"t": "💪 Ánimo", "p": "El cansancio de hoy es la tranquilidad del día del examen."}, {"t": "💡 Consejo del día", "p": "Abre el mapa mental y, sin mirar las ramas, intenta decir qué hay en cada una. Luego compruébalo."}, {"t": "💪 Ánimo", "p": "Nadie se lo sabe todo. Aprobar es saber lo suficiente, y eso se consigue tema a tema."}, {"t": "💡 Consejo del día", "p": "Apunta en un papel los autores y fechas que más fallas y repásalos cinco minutos antes de dormir."}, {"t": "💪 Ánimo", "p": "Empezar es lo que más cuesta. Abre un tema y haz cinco preguntas: lo demás vendrá solo."}, {"t": "💡 Consejo del día", "p": "Estudia siempre en el mismo sitio y quita el móvil de la mesa. Tu cabeza aprende que ese sitio es para concentrarse."}, {"t": "💪 Ánimo", "p": "Cada día que estudias, el examen se hace un poco más pequeño."}, {"t": "💡 Consejo del día", "p": "Une lo nuevo con algo que ya sabes o con un ejemplo de tu vida. Lo que tiene sentido se recuerda mucho mejor."}, {"t": "💪 Ánimo", "p": "Un mal día de estudio no estropea nada. Mañana se vuelve a empezar."}, {"t": "💡 Consejo del día", "p": "En Análisis de Datos, haz los ejercicios con lápiz antes de mirar la solución. Las fórmulas se aprenden usándolas."}, {"t": "💪 Ánimo", "p": "Piensa en cómo te vas a sentir cuando veas la nota. Hoy trabajas para ese momento."}, {"t": "💡 Consejo del día", "p": "Termina cada sesión escribiendo en una frase lo más importante que has aprendido."}, {"t": "💪 Ánimo", "p": "No estudias solo para un examen: estás construyendo la base del psicólogo que vas a ser."}, {"t": "💡 Consejo del día", "p": "Bebe agua y muévete un poco entre bloques. Un paseo de diez minutos despeja más que un café."}, {"t": "💪 Ánimo", "p": "Lo estás haciendo mejor de lo que crees. Mira cuántos test llevas hechos."}];
// Un consejo distinto cada día (el mismo durante todo el día).
const delDia = () => { const d = new Date(), n = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5)); return CONSEJOS[n % CONSEJOS.length]; };

function home() {
  hdr.classList.remove("inner");
  crumb.textContent = "Mapas, líneas de tiempo y resúmenes";
  document.title = "Psicoestudio";
  app.innerHTML = `
  <section class="hero">
    ${(d => `<h2>${d.t}</h2><p>${d.p}</p>`)(delDia())}
  </section>
  <div class="carpetas">${carpetasHTML()}</div>
  <div class="pager"><button id="progreso">📄 Resumen de progreso (PDF)</button><button id="refresh">↻ Actualizar contenido</button><button id="install" hidden>📲 Instalar app</button></div>
  <p class="note" id="installhint" hidden>Para instalarla: menú ⋮ de Chrome → «Instalar aplicación» o «Añadir a pantalla de inicio».</p>
  <p class="note">Si no ves un tema nuevo, toca «Actualizar contenido»: borra la copia guardada y descarga la última versión.</p>`;
}

// ---------- iconos de curso (libro → pluma → tintero → birrete) ----------
// Iconos de curso con volumen: degradados, sombras y objetos inclinados.
// p = prefijo de ids, para que varios SVG en la misma página no choquen.
const ico_D = p => `<defs>
 <linearGradient id="${p}pg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffdf7"/><stop offset=".85" stop-color="#f3ead6"/><stop offset="1" stop-color="#d9ccb0"/></linearGradient>
 <linearGradient id="${p}pg2" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fffdf7"/><stop offset=".85" stop-color="#efe5cf"/><stop offset="1" stop-color="#cdbf9f"/></linearGradient>
 <linearGradient id="${p}cv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f69b0"/><stop offset="1" stop-color="#123266"/></linearGradient>
 <linearGradient id="${p}cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4a66"/><stop offset=".5" stop-color="#1b2436"/><stop offset="1" stop-color="#0b1020"/></linearGradient>
 <linearGradient id="${p}ck" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0e1424"/><stop offset=".5" stop-color="#2a3550"/><stop offset="1" stop-color="#0e1424"/></linearGradient>
 <linearGradient id="${p}au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#c98a12"/></linearGradient>
 <linearGradient id="${p}fe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e9eef6"/><stop offset="1" stop-color="#b9c6d8"/></linearGradient>
 <linearGradient id="${p}gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d1b3a"/><stop offset=".35" stop-color="#3b5f99"/><stop offset=".55" stop-color="#9fbbe3"/><stop offset=".7" stop-color="#2b4a80"/><stop offset="1" stop-color="#0d1b3a"/></linearGradient>
 <linearGradient id="${p}pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e6"/><stop offset=".5" stop-color="#f6e3b5"/><stop offset="1" stop-color="#d9b870"/></linearGradient>
 <radialGradient id="${p}se" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#e46a8f"/><stop offset="1" stop-color="#8e1d44"/></radialGradient>
 <linearGradient id="${p}pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4e6c4"/><stop offset=".55" stop-color="#ead2a0"/><stop offset="1" stop-color="#d8b47a"/></linearGradient>
 <radialGradient id="${p}vg" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#7a4a12" stop-opacity="0"/><stop offset=".85" stop-color="#7a4a12" stop-opacity=".28"/><stop offset="1" stop-color="#5a320a" stop-opacity=".6"/></radialGradient>
 <radialGradient id="${p}st" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9a6a2a" stop-opacity="0"/><stop offset=".75" stop-color="#9a6a2a" stop-opacity=".12"/><stop offset=".92" stop-color="#7a4a12" stop-opacity=".22"/><stop offset="1" stop-color="#7a4a12" stop-opacity="0"/></radialGradient>
 <filter id="${p}nz" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .27  0 0 0 0 .08  0 0 0 .55 -.18"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <filter id="${p}fb" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .5" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .33  0 0 0 0 .12  0 0 0 .35 -.12"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <linearGradient id="${p}gu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b5a3a" stop-opacity="0"/><stop offset="1" stop-color="#6b5a3a" stop-opacity=".28"/></linearGradient>
 <linearGradient id="${p}gu2" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#6b5a3a" stop-opacity="0"/><stop offset="1" stop-color="#6b5a3a" stop-opacity=".28"/></linearGradient>
 <linearGradient id="${p}hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <filter id="${p}sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="1.5" dy="3" stdDeviation="2" flood-color="#0b1a36" flood-opacity=".35"/></filter>
</defs>`;
const ico_book = p => `<g filter="url(#${p}sh)">
 <path d="M4 20 32 24 60 20v30L32 55 4 50z" fill="url(#${p}cv)"/>
 <path d="M7 17c9-3 17-2 25 3v31c-8-4-16-5-25-2z" fill="url(#${p}pg)" stroke="#a8946a" stroke-width=".8"/>
 <path d="M57 17c-9-3-17-2-25 3v31c8-4 16-5 25-2z" fill="url(#${p}pg2)" stroke="#a8946a" stroke-width=".8"/>
 <path d="M6 48c9-2.5 17-1.5 26 3.5M58 48c-9-2.5-17-1.5-26 3.5" stroke="#cdbb92" stroke-width="1" fill="none"/>
 <g stroke="#8d9bb5" stroke-width="1.3" stroke-linecap="round" fill="none" opacity=".8">
  <path d="M11 25c5-1.2 10-.8 16 1.2M11 30c5-1.2 10-.8 16 1.2M11 35c5-1.2 10-.8 16 1.2M11 40c5-1.2 8-.9 12 .4"/>
  <path d="M37 26.2c6-2 11-2.4 16-1.2M37 31.2c6-2 11-2.4 16-1.2M37 36.2c6-2 11-2.4 16-1.2M41 41c4-1.3 8-1.4 12-.6"/></g>
 <path d="M22 18.5c4 .8 7 2 10 3.5v29.5c-3-1.6-6-2.8-10-3.6z" fill="url(#${p}gu)"/>
 <path d="M42 18.5c-4 .8-7 2-10 3.5v29.5c3-1.6 6-2.8 10-3.6z" fill="url(#${p}gu2)"/>
 <path d="M5.5 49.5c9-2.3 17.5-1.3 26.5 3.6M58.5 49.5c-9-2.3-17.5-1.3-26.5 3.6M5 51c9-2.2 18-1.2 27 3.6M59 51c-9-2.2-18-1.2-27 3.6" stroke="#e8dcc0" stroke-width=".8" fill="none"/>
 <path d="M32 20v31" stroke="#b8a37a" stroke-width="1.2"/>
 <path d="M44 18.5c0 0 0 10 0 13l2.2-2 2.2 2.4v-13.6" fill="#c2416b"/></g>`;
const ico_cap = p => `<g filter="url(#${p}sh)">
 <path d="M17 29v12c0 4.5 6.8 8 15 8s15-3.5 15-8V29z" fill="url(#${p}ck)"/>
 <ellipse cx="32" cy="41" rx="15" ry="4" fill="none" stroke="#3a4a66" stroke-width=".8" opacity=".6"/>
 <path d="M32 11 3 24.5 32 38l29-13.5z" fill="url(#${p}cb)"/>
 <path d="M3 24.5 32 38l29-13.5v2L32 40 3 26.5z" fill="#070b16"/>
 <path d="M32 11 3 24.5 32 38" fill="none" stroke="#56688c" stroke-width=".8" opacity=".7"/>
 <path d="M32 11 3 24.5 18 31.5 44 17z" fill="url(#${p}hi)"/>
 <ellipse cx="32" cy="24.5" rx="3" ry="1.6" fill="url(#${p}au)"/>
 <path d="M32 24.5c8 1 16 3 20.5 5.5V44" stroke="url(#${p}au)" stroke-width="1.8" fill="none" stroke-linecap="round"/>
 <path d="M50 43h5l1.5 9h-8z" fill="url(#${p}au)"/><path d="M50.5 46v6M52.5 46v6M54.5 46v6" stroke="#a46f0d" stroke-width=".7"/></g>`;
const ico_feather = p => `<g filter="url(#${p}sh)">
 <path d="M26 44C30 30 39 15 57 5c-1 15-10 29-26 39z" fill="url(#${p}fe)" stroke="#8b9ab3" stroke-width=".8"/>
 <path d="M28 44C34 31 43 19 55 8" stroke="#7d8aa3" stroke-width="1.2" fill="none"/>
 <g stroke="#b5c1d4" stroke-width=".7" fill="none"><path d="M33 34l-4-3M37 28l-5-3M41 22l-4-4M45 17l-3-4M38 32l3 3M42 26l4 2M46 20l4 1"/></g>
 <path d="M27.5 42 24 52" stroke="#3a3a3a" stroke-width="1.6" stroke-linecap="round"/></g>`;
const ico_well = p => `<g filter="url(#${p}sh)">
 <path d="M13 46c0-2 4-3 11-3s11 1 11 3l2 10c0 2.5-5.5 4-13 4s-13-1.5-13-4z" fill="url(#${p}gl)"/>
 <ellipse cx="24" cy="46" rx="11" ry="2.6" fill="#0a1226"/>
 <path d="M16 49c1 3 1 6 0 9" stroke="#fff" stroke-width="1.3" opacity=".5" fill="none" stroke-linecap="round"/></g>`;
const ico_quill = p => ico_well(p) + ico_feather(p);
const ico_diploma = p => `<g filter="url(#${p}sh)">
 <rect x="8" y="23" width="48" height="15" rx="7.5" fill="url(#${p}pa)" stroke="#b58d3c" stroke-width=".9"/>
 <ellipse cx="12" cy="30.5" rx="4" ry="7.5" fill="#f7e7bd" stroke="#b58d3c" stroke-width=".9"/>
 <path d="M12 26.5c1.5 1 1.5 7 0 8" stroke="#c9a55a" stroke-width=".9" fill="none"/>
 <path d="M33 23v15" stroke="#a8204d" stroke-width="5"/>
 <path d="M31 43l-2.5 10 4.5-3 3.5 3.5L35 43" fill="#a8204d"/>
 <circle cx="33" cy="42" r="6" fill="url(#${p}se)"/><circle cx="33" cy="42" r="3.6" fill="none" stroke="#f3b6c8" stroke-width=".8"/></g>`;
const ico_fondo = p => `<rect x="1" y="1" width="62" height="62" rx="13" fill="url(#${p}pp)"/>
 <rect x="1" y="1" width="62" height="62" rx="13" fill="#000" filter="url(#${p}fb)"/>
 <rect x="1" y="1" width="62" height="62" rx="13" fill="#000" filter="url(#${p}nz)"/>
 <ellipse cx="47" cy="14" rx="9" ry="7" fill="url(#${p}st)"/><ellipse cx="14" cy="50" rx="7" ry="5.5" fill="url(#${p}st)"/>
 <rect x="1" y="1" width="62" height="62" rx="13" fill="url(#${p}vg)"/>
 <rect x="1.4" y="1.4" width="61.2" height="61.2" rx="12.6" fill="none" stroke="#8a5a1c" stroke-opacity=".45" stroke-width=".8"/>`;
// «fuera» se dibuja sin recortar: la pluma puede salirse del marco.
const ico_svg = (p, inner, fuera = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" overflow="visible">${ico_D(p)}<clipPath id="${p}cl"><rect x="1" y="1" width="62" height="62" rx="13"/></clipPath>${ico_fondo(p)}<g clip-path="url(#${p}cl)"><g transform="translate(5.5 5.5) scale(.83)">${inner}</g></g><g transform="translate(5.5 5.5) scale(.83)">${fuera}</g></svg>`;
const ico_tilt = (deg, inner, cx = 32, cy = 32) => `<g transform="rotate(${deg} ${cx} ${cy})">${inner}</g>`;
const ico_at = (tx, ty, s, inner) => `<g transform="translate(${tx} ${ty}) scale(${s})">${inner}</g>`;
const ico_cal = (p, inner) => ico_svg(p, `<g filter="url(#${p}sh)" transform="rotate(-6 32 32)"><rect x="7" y="10" width="50" height="46" rx="8" fill="#fff"/><path d="M7 18a8 8 0 0 1 8-8h34a8 8 0 0 1 8 8v6H7z" fill="url(#${p}cv)"/><rect x="7" y="10" width="50" height="46" rx="8" fill="none" stroke="#123266" stroke-width="1.2"/><rect x="17" y="5" width="5" height="11" rx="2.5" fill="#9aa7bd"/><rect x="42" y="5" width="5" height="11" rx="2.5" fill="#9aa7bd"/>${inner}</g>`);
const ICOS = {
  c1: p => ico_svg(p, ico_tilt(-10, ico_at(3.5, 3, .89, ico_book(p)))),
  c2: p => ico_svg(p, ico_tilt(-8, ico_at(1, 12, .8, ico_book(p))) + ico_at(9, 1, .8, ico_tilt(8, ico_feather(p)))),
  c3: p => ico_svg(p, ico_tilt(-8, ico_at(1, 20, .8, ico_book(p))), ico_at(36, -6, .6, ico_quill(p))),
  c4: p => ico_svg(p, ico_tilt(-8, ico_at(1, 20, .8, ico_book(p))), ico_at(36, -6, .6, ico_quill(p)) + ico_tilt(-14, ico_at(-7, -4, .78, ico_cap(p)), 20, 18)),
  q1: p => ico_cal(p, `<text x="32" y="48" font-family="Figtree,Arial" font-weight="800" font-size="21" text-anchor="middle" fill="#163a78">1º</text>`),
  q2: p => ico_cal(p, `<text x="32" y="48" font-family="Figtree,Arial" font-weight="800" font-size="21" text-anchor="middle" fill="#163a78">2º</text>`),
  an: p => ico_cal(p, `<path d="M32 30a9 9 0 1 1-8.6 6.4" fill="none" stroke="#163a78" stroke-width="3.2" stroke-linecap="round"/><path d="M19 33.5l4.5 4.5 4.6-3.8" fill="none" stroke="#163a78" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`)
};
let icoN = 0;
// Iconos de curso: fotos libres de Pixabay en img/cursos/curso1..4.png (la copia privada puede cambiar la carpeta con ICONOS_FOTO).
const icono = id => { if (/^c\d$/.test(id)) return `<img class="foto" src="${window.ICONOS_FOTO || "img/cursos"}/curso${id[1]}.png" alt="">`; return icono_svg(id); };
const icono_svg = id => { const k = /^c\d$/.test(id) ? id : id.endsWith("q1") ? "q1" : id.endsWith("q2") ? "q2" : id.endsWith("an") ? "an" : "c1"; return ICOS[k]("i" + (icoN++) + "_"); };

// ---------- carpetas de la portada ----------
const abiertas = () => store.get("abiertas", null);
const tieneContenido = c => (c.sub || [c]).some(q => (q.a || []).some(x => x.id && SUBJ.some(s => s.id === x.id)));
function abierta(id, porDefecto = false) { const a = abiertas(); return a ? a.includes(id) : porDefecto; }
function tarjeta(s) {
  return `
      <details class="subj" data-f="s-${s.id}" style="--sc:${SUBJC[s.id] || "#1d4b8f"}"${abierta("s-" + s.id) ? " open" : ""}>
        <summary><div class="shead"><h3>${esc(s.nombre)}</h3><span class="medias">${(m => m == null ? "" : `<span class="media${notaCls(m)}" title="Media de tus test de varios temas"><small>Varios temas</small>${fmt(m)}<small>${plural(notasVarios(s).length, "test", "test")}</small></span>`)(media(notasVarios(s).map(r => r.n)))}${(m => m == null ? "" : `<span class="media${notaCls(m)}" title="Media de todos tus test de la asignatura"><small>Media</small>${fmt(m)}<small>${plural(notasAsig(s).length, "test", "test")}</small></span>`)(mediaAsig(s))}</span></div>
        <p class="meta">${s.temas.length} temas preparados</p></summary>
        <div class="sbody">
        ${s.temas.map(t => `
          <div class="tema" data-tn="${t.n}">${(m => m == null ? "" : `<span class="tmedia${notaCls(m)}" title="Media de tus test de este tema">Media ${fmt(m)} · ${plural(notasTema(s.id, t.n).length, "test", "test")}</span>`)(mediaTema(s.id, t.n))}
            <button class="num" data-go="${s.id}-${t.n}-${t.mapa ? "mapa" : "test"}" aria-label="Abrir tema ${t.n}">${t.n}</button>
            <span class="tcab" role="button" tabindex="0" aria-expanded="false"><b>${esc(t.titulo)}</b><span class="tdesc">${esc(t.resumen)}</span>
              <span class="go3">
                ${t.mapa ? `<button data-go="${s.id}-${t.n}-mapa">Mapa mental</button>` : ""}
                ${t.linea && t.linea.length ? `<button data-go="${s.id}-${t.n}-linea">Línea de tiempo</button>` : ""}
                ${RES[s.id + "-" + t.n] ? `<button data-go="${s.id}-${t.n}-resumen">Resumen</button>` : ""}
                ${EJ[s.id + "-" + t.n] ? `<button data-go="${s.id}-${t.n}-ejercicios">Ejercicios</button>` : ""}
                ${TST[s.id + "-" + t.n] ? `<button data-go="${s.id}-${t.n}-test">Test</button>` : ""}
              </span>
            </span>
          </div>`).join("")}
        <div class="sfoot">
          ${temasConTest(s).length > 1 ? `<button class="tomap" data-go="${s.id}-acum">Test acumulativo</button>` : ""}
          <button class="tomap alt" data-go="${s.id}-notas">Mis notas y Psicomagnum</button>
        </div>
        </div>
      </details>`;
}
const crAprobados = c => c.sub.flatMap(q => q.a).filter(x => x.ap).reduce((t, x) => t + (x.cr || 6), 0);
const barraPct = p => { const r = Math.round(p); return `<span class="pct" title="${r} % aprobado"><span class="pbar"><i style="width:${Math.min(100, p)}%"></i></span><b>${r} %</b></span>`; };
function carpetasHTML() {
  const puestas = new Set(CARPETAS.flatMap(c => c.sub.flatMap(q => q.a.map(x => x.id).filter(Boolean))));
  const otras = SUBJ.filter(s => !puestas.has(s.id));
  const asig = x => { const s = x.id && SUBJ.find(y => y.id === x.id); return s ? tarjeta(s) : x.ap ? aprobadaHTML(x) : `<div class="vacia-asig">${esc(x.n)}<small>sin contenido todavía</small></div>`; };
  const cuenta = l => { const n = l.filter(x => x.id && SUBJ.some(s => s.id === x.id)).length, ap = l.filter(x => x.ap).length; return `${plural(l.length, "asignatura", "asignaturas")}${n ? ` · ${n} con temas` : ""}${ap ? ` · ${plural(ap, "aprobada", "aprobadas")}` : ""}`; };
  const carpeta = (id, nombre, info, cuerpo, nivel, porDefecto, pct) => `
    <details class="fold f${nivel}" data-f="${id}"${abierta(id, porDefecto) ? " open" : ""}>
      <summary><span class="ico" aria-hidden="true">${icono(id)}</span><span class="fn">${esc(nombre)}${pct == null ? "" : barraPct(pct)}</span><span class="fi">${info}</span></summary>
      <div class="fbody">${cuerpo}</div>
    </details>`;
  const tot = CARPETAS.reduce((t, c) => t + crAprobados(c), 0);
  return `<div class="grado"><span>Grado aprobado</span>${barraPct(tot / (60 * CARPETAS.length) * 100)}<small>${tot} de ${60 * CARPETAS.length} cr.</small></div>`
    + CARPETAS.map(c => carpeta(c.id, c.n, c.sub.length ? cuenta(c.sub.flatMap(q => q.a)) : "vacía",
      c.sub.length ? c.sub.map(q => carpeta(q.id, q.n, cuenta(q.a), `<div class="subjects">${q.a.map(asig).join("")}</div>`, 2, tieneContenido(q))).join("") : `<p class="note">Todavía no hay asignaturas de este curso en OneDrive.</p>`,
      1, tieneContenido(c), crAprobados(c) / 60 * 100)).join("")
    + (otras.length ? carpeta("otras", "Otras asignaturas", plural(otras.length, "asignatura", "asignaturas"), `<div class="subjects">${otras.map(tarjeta).join("")}</div>`, 1, true) : "");
}
// ---------- asignaturas ya aprobadas ----------
// La nota no va en el código (el repositorio es público): sale de privado.js, que solo existe en la copia de Claude,
// o de la que Edu escriba en su dispositivo.
const calif = n => n >= 9 ? "Sobresaliente" : n >= 7 ? "Notable" : n >= 5 ? "Aprobado" : "Suspenso";
const notaFinal = nombre => { const p = (window.NOTAS_FINALES || {})[nombre]; return p != null ? p : store.get("final:" + nombre, null); };
function aprobadaHTML(x) {
  const n = notaFinal(x.n);
  return `<div class="aprobada" data-ap="${esc(x.n)}">
    <span class="tick" aria-hidden="true">✓</span>
    <span class="an"><b>${esc(x.n)}</b><small>Aprobada · curso ${esc(x.ap)}</small></span>
    ${n != null ? `<span class="anota" title="Nota final"><small>${calif(n)}</small>${String(n).replace(".", ",")}</span>` : `<button class="tomap alt" data-apnota>Añadir mi nota</button>`}
  </div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-apnota]"); if (!b) return;
  const box = b.closest(".aprobada");
  b.outerHTML = `<span class="apform"><input type="text" inputmode="decimal" placeholder="p. ej. 7,5" aria-label="Nota final"><button class="tomap" data-apok>Guardar</button></span>`;
  box.querySelector("input").focus();
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-apok]"); if (!b) return;
  const box = b.closest(".aprobada"), v = parseFloat(String(box.querySelector("input").value).replace(",", "."));
  if (!(v >= 0 && v <= 10)) { box.querySelector("input").focus(); return; }
  store.set("final:" + box.dataset.ap, Math.round(v * 100) / 100);
  box.outerHTML = aprobadaHTML({ n: box.dataset.ap, ap: box.querySelector("small").textContent.replace(/.*curso /, "") });
});
// Recuerda qué carpetas y asignaturas dejaste abiertas.
document.addEventListener("toggle", e => {
  const d = e.target; if (!(d instanceof HTMLDetailsElement) || !d.dataset.f) return;
  const set = new Set(abiertas() || [...document.querySelectorAll("details[data-f][open]")].map(x => x.dataset.f));
  d.open ? set.add(d.dataset.f) : set.delete(d.dataset.f);
  store.set("abiertas", [...set]);
}, true);

// ---------- tema ----------
function tema(s, t, v) {
  // Un tema puede tener solo test (sin mapa todavía): si la vista pedida no existe, abre el test.
  if (!t.mapa && (v === "mapa" || (v === "linea" && !(t.linea && t.linea.length)) || (v === "resumen" && !RES[s.id + "-" + t.n]) || (v === "ejercicios" && !EJ[s.id + "-" + t.n]))) v = "test";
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
      ${t.mapa ? `<button role="tab" aria-selected="${v === "mapa"}" data-go="${s.id}-${t.n}-mapa">Mapa mental</button>` : ""}
      ${t.linea && t.linea.length ? `<button role="tab" aria-selected="${v === "linea"}" data-go="${s.id}-${t.n}-linea">Línea de tiempo</button>` : ""}
      ${RES[s.id + "-" + t.n] ? `<button role="tab" aria-selected="${v === "resumen"}" data-go="${s.id}-${t.n}-resumen">Resumen</button>` : ""}
      ${EJ[s.id + "-" + t.n] ? `<button role="tab" aria-selected="${v === "ejercicios"}" data-go="${s.id}-${t.n}-ejercicios">Ejercicios</button>` : ""}
      ${TST[s.id + "-" + t.n] ? `<button role="tab" aria-selected="${v === "test"}" data-go="${s.id}-${t.n}-test">Test</button>` : ""}
    </div>
  </div>
  <div id="view"></div>
  ${v !== "test" ? `<div class="finbar"><button class="tomap alt" id="arriba">⬆ Volver arriba</button>${TST[s.id + "-" + t.n] ? `<button class="tomap" data-go="${s.id}-${t.n}-test">📝 Hacer el test del tema ${t.n}</button>` : ""}</div>` : ""}
  <nav class="pager">
    ${prev ? `<button data-go="${s.id}-${prev.n}-${v}">← Tema ${prev.n}: ${esc(prev.titulo)}</button>` : "<span></span>"}
    ${next ? `<button data-go="${s.id}-${next.n}-${v}">Tema ${next.n}: ${esc(next.titulo)} →</button>` : ""}
  </nav>`;
  const view = document.getElementById("view");
  scrollTo(0, 0);
  if (v === "mapa") mapa(view, s, t);
  else if (v === "resumen" && RES[s.id + "-" + t.n]) resumen(view, s, t, RES[s.id + "-" + t.n]);
  else if (v === "test" && TST[s.id + "-" + t.n]) test(view, s, t, TST[s.id + "-" + t.n]);
  else if (v === "ejercicios" && EJ[s.id + "-" + t.n]) ejercicios(view, s, t, EJ[s.id + "-" + t.n]);
  else if (t.linea && t.linea.length) linea(view, s, t);
  else if (t.mapa) mapa(view, s, t);
  else if (TST[s.id + "-" + t.n]) test(view, s, t, TST[s.id + "-" + t.n]);
}

// ---------- mapa mental ----------
// Explicaciones del porqué (data/<asig>-porque.js): window.PORQUE[huella del enunciado] = {c: por qué la correcta, m: {índice: por qué falla esa opción}}.
const huella = s => { let h = 5381; for (const c of String(s).replace(/\s+/g, " ").trim()) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36); };
const porque = x => (window.PORQUE || {})[huella(x.q + "|" + x.o.join("|"))];
const esReal = x => /^\*\*Examen de /.test(x.e || "");
function openKey(s, t) { return `open2:${s.id}-${t.n}`; }

function mapa(view, s, t) {
  const NA = s.marca || "A", NL = s.marcaLarga || "de los apuntes de clase", BASE = s.fuente || "de las diapositivas";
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
    <span class="legend"><span class="nes">${esc(NA)}</span> ${s.marcaLarga ? esc(NL) : "apuntes de clase"} · <span class="amp">amp.</span> ampliación</span>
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
        <button class="lab" data-sel="${p}">${esc(n.t)}${depth > 0 ? (n.x ? ' <span class="amp">amp.</span>' : n.n ? ` <span class="nes">${esc(NA)}</span>` : "") : ""}</button>
        ${has ? `<button class="tog" data-tog="${p}" aria-expanded="${isOpen}" aria-label="${isOpen ? "Cerrar" : "Abrir"} ${esc(n.t)}">${isOpen ? "−" : "+"}</button>` : ""}
      </div>
      ${has && isOpen ? `<ul class="kids">${kids}</ul>` : ""}
    </li>`;
  }
  function draw() {
    tree.innerHTML = nodeHTML(t.mapa, "0", 0, "#1d4b8f");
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
      <p>${n.x ? '<span class="amp">ampliación · ${s.fuente ? "no viene en el manual" : "no viene ni en las diapositivas ni en los apuntes"}</span>' : n.n ? `<span class="nes">${esc(NL)}</span>` : `<span class="dia">${esc(BASE)}</span>`}</p>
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
const md = s => esc(s).replace(/@\{(.+?)\}/g, '<span class="au">$1</span>').replace(/«([^«»]+?)»/g, '<q class="def">$1</q>').replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1<i>$2</i>").replace(/__(.+?)__/g, '<em class="sec">$1</em>').replace(/_\{(.+?)\}/g, "<sub>$1</sub>").replace(/\^\{(.+?)\}/g, "<sup>$1</sup>");

// ---------- niveles de color en los resúmenes ----------
// Rojo (b) = clave: lo que aparece en «Lo esencial», «Para el examen» o en los conceptos de la sección.
// Azul (em.sec) = secundario: el resto de negritas. Naranja = autor y año. Morado = definición literal «…».
const AUTOR = /^(?:[A-ZÁÉÍÓÚÑ][\p{L}'’\-]+\.?(?: (?:y|e|&amp;|de|von|van|del|et al\.) ?| |, )?){1,4}\s?(?:\(|, )(?:1[5-9]|20)\d\d[a-z]?\)?$/u;
const normT = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/<[^>]+>/g, "").replace(/[^a-z0-9ñ ]+/g, " ").replace(/\s+/g, " ").trim();
function clavesDe(r) {
  const txt = [...(r.clave || []), ...(r.examen || [])].join(" ");
  const set = new Set([...txt.matchAll(/\*\*(.+?)\*\*/g)].map(m => normT(m[1])).filter(x => x.length >= 3));
  r.secciones.forEach(x => (x.k || []).forEach(k => k.split(/[\/:;,()]| y | o /).map(normT).filter(z => z.length >= 3).forEach(z => set.add(z))));
  return [...set];
}
const esClave = (t, imp) => { const n = normT(t); if (n.length < 3) return false; return imp.some(k => k === n || (k.length >= 5 && n.includes(k)) || (n.length >= 5 && k.includes(n))); };
const niveles = (html, imp) => html.replace(/<b>(.+?)<\/b>/g, (m, t) => AUTOR.test(t.trim()) ? `<span class="au">${t.replace(/\((\d{4}[a-z]?)\)/, ", $1").replace(/ ,/, ",")}</span>` : esClave(t, imp) ? m : `<em class="sec">${t}</em>`);
const autoresDe = x => { const t = JSON.stringify(x.p); return [...new Set([...[...t.matchAll(/@\{(.+?)\}/g)].map(m => m[1]), ...[...t.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1].trim()).filter(a => AUTOR.test(a)).map(a => a.replace(/ ?\((\d{4}[a-z]?)\)/, ", $1"))])]; };
// Columna de la derecha (en el móvil va debajo del texto): autores, conceptos que caen, ojo y enlaces al manual.
function lateral(x) {
  const au = autoresDe(x);
  const caja = au.length || x.k || x.ojo || (x.ref || []).length;
  if (!caja) return "";
  return `<aside class="rlat">
    ${x.ojo ? `<div class="lbox ojo2"><p class="lt">⚠️ Ojo</p><p>${md(x.ojo)}</p></div>` : ""}
    ${x.k ? `<div class="lbox"><p class="lt">🔑 Conceptos que caen</p><ol class="lk">${x.k.map(k => `<li>${esc(k)}</li>`).join("")}</ol></div>` : ""}
    ${au.length ? `<div class="lbox"><p class="lt">👤 Autores</p><div class="lchips">${au.map(a => `<span class="au">${esc(a)}</span>`).join("")}</div></div>` : ""}
    ${(x.ref || []).map(f => `<a class="aref" href="${esc(f.u)}" target="_blank" rel="noopener">📎 Ver la imagen original · ${esc(f.t)}</a>`).join("")}
  </aside>`;
}
// Apartados con el título (t) y el número (n) del manual; h es la idea clave. Sin t (formato antiguo) se numera por orden y se titula con h.
const numAp = (x, i) => x.t === undefined ? String(i + 1) : x.n || "";
const titAp = x => x.t === undefined ? x.h : x.t;
const subAp = q => { const [n, tt] = q.sub; return n
  ? `<div class="sub" data-voz="Apartado ${esc(n)}. ${esc(tt)}."><h4${n.split(".").length > 3 ? ' class="hondo"' : ""}><span class="n">${esc(n)}</span><span>${esc(tt)}</span></h4>${q.h ? `<p class="idea">${md(q.h)}</p>` : ""}</div>`
  : `<div class="sub suelto" data-voz="${esc(tt)}."><h5>${esc(tt)}</h5></div>`; };
function resumen(view, s, t, r) {
  const imp = clavesDe(r);
  view.innerHTML = `
  <div class="res">
    <div class="buscar" role="search">
      <div class="bfila">
        <span class="lupa" aria-hidden="true">🔍</span>
        <input id="bq" type="search" placeholder="Buscar una palabra en este resumen" autocomplete="off" enterkeyhint="search" aria-label="Buscar en el resumen">
        <span class="bcnt" id="bcnt" aria-live="polite"></span>
        <button id="bprev" aria-label="Anterior" disabled>▲</button><button id="bnext" aria-label="Siguiente" disabled>▼</button>
        <button id="blist" aria-label="Ver la lista de resultados" aria-expanded="false" disabled>☰</button>
      </div>
      <ol class="blista" id="blista" hidden></ol>
    </div>
    <div class="leyenda" aria-hidden="true"><b>Clave</b><em class="sec">Secundario</em><span class="au">Autor, año</span><q class="def">Definición</q></div>
    <section class="esencial">
      <h3>Lo esencial del tema</h3>
      <ul>${r.clave.map(c => `<li>${md(c)}</li>`).join("")}</ul>
    </section>
    <nav class="toc scroll" aria-label="Apartados">
      ${r.secciones.map((x, i) => `<a href="#${s.id}-${t.n}-resumen" data-jump="r${i}">${numAp(x, i) ? numAp(x, i) + ". " : ""}${esc(titAp(x))}</a>`).join("")}
    </nav>
    ${s.id === "psicobiologia" && r.secciones[0].t !== undefined ? `<p class="avnum">Los títulos y su orden son los del manual. Como el manual no numera sus apartados, el número solo indica el orden.</p>` : ""}
    ${r.secciones.map((x, i) => `${(x.g || []).map(([n, tt]) => `<h3 class="grupo"><span class="n">${esc(n)}</span><span>${esc(tt)}</span></h3>`).join("")}
      <section class="rs" id="r${i}"><div class="rmain">
        <h3 data-tit="${esc(titAp(x))}">${numAp(x, i) ? `<span class="n">${esc(numAp(x, i))}</span>` : ""}<span>${esc(titAp(x))}</span></h3>
        ${x.t !== undefined && x.h ? `<p class="idea">${md(x.h)}</p>` : ""}
        ${x.p.map((q, k) => typeof q === "string" ? `<p${k === 0 ? ' class="lead"' : ""}>${niveles(md(q), imp)}</p>` : q.sub ? subAp(q) : bloque(q, imp)).join("")}
        ${(x.fig || []).map(f => `<figure class="esq"><a href="${esc(f)}" target="_blank" rel="noopener"><img src="${esc(f)}" alt="Esquema: ${esc(titAp(x))}" loading="lazy"></a><figcaption>Toca el esquema para verlo en grande</figcaption></figure>`).join("")}
        </div>${lateral(x)}
        <div class="rfoot">
          ${x.m ? `<button class="tomap" data-map="${esc(x.m)}">Ver en el mapa mental →</button>` : ""}
        </div>
      </section>`).join("")}
    <section class="examen">
      <h3>Para el examen</h3>
      <ul>${r.examen.map(c => `<li>${md(c)}</li>`).join("")}</ul>
    </section>
    <p class="note">${esc(s.nota || "Resumen redactado a partir de las diapositivas y de los apuntes de clase.")}</p>
  </div>`;
  view.addEventListener("click", e => {
    const j = e.target.closest("[data-jump]"), m = e.target.closest("[data-map]");
    if (j) { e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView({ block: "start", behavior: "smooth" }); }
    if (m) { pendingSel = m.dataset.map; location.hash = `${s.id}-${t.n}-mapa`; }
  });
  buscador(view);
  lector(view, `${s.id}-${t.n}`);
}

// ---------- lector en voz alta (Web Speech API del propio móvil) ----------
// Lee el resumen apartado a apartado; recuerda voz, velocidad y por dónde ibas.
const SIGLAS = [[/\bVVII\b/g, "variables independientes"], [/\bVI\b/g, "variable independiente"], [/\bVD\b/g, "variable dependiente"], [/\bVE\b/g, "variable extraña"],
  [/\bLB\b/g, "línea base"], [/\bp\. ?ej\./g, "por ejemplo"], [/\bEj\.:?/g, "Ejemplo:"], [/\bene\. (\d{4})/g, "enero de $1"], [/\bfeb\. (\d{4})/g, "febrero de $1"],
  [/\bsep\. (\d{4})/g, "septiembre de $1"], [/\bpág\./g, "página"], [/\bvs\.?/g, "frente a"], [/ ?→ ?/g, ": "], [/≠/g, " distinto de "], [/[«»]/g, ""], [/[⚠️💡🔑👤📎📗📝]/gu, ""]];
const habla = t => SIGLAS.reduce((a, [r, v]) => a.replace(r, v), t).replace(/\s+/g, " ").trim();
function trozos(t) { // frases de ≤ 220 caracteres (algunas voces cortan las largas)
  const out = []; let cur = "";
  for (const f of t.match(/[^.;:!?]+[.;:!?]*\s*/g) || [t]) {
    if ((cur + f).length > 220 && cur) { out.push(cur); cur = ""; }
    cur += f;
  }
  if (cur.trim()) out.push(cur);
  return out;
}
let lectorParar = null;
function lector(view, clave) {
  lectorParar?.();
  const ss = window.speechSynthesis;
  if (!ss || !window.SpeechSynthesisUtterance) return;
  const secs = [...view.querySelectorAll(".rs")], numSec = x => x.querySelector("h3 .n")?.textContent || "";
  const unidades = []; // {el, sec, txt}
  secs.forEach((sec, i) => {
    const h = sec.querySelector("h3");
    unidades.push({ el: h, sec: i, txt: numSec(sec) ? `Apartado ${numSec(sec)}. ${h.dataset.tit}` : h.dataset.tit });
    sec.querySelectorAll(".rmain > p, .rmain > .sub, .rmain > .caja, .rmain > .vs, .rmain > .flujo, .rmain > .dtab, .rmain > .ejr, .rmain > .fml").forEach(el => {
      let t = el.matches(".sub") ? el.dataset.voz + " " + (el.querySelector(".idea")?.textContent || "")
        : el.matches(".flujo") ? [...el.querySelectorAll(".fp")].map(x => x.textContent).join(". Después: ")
        : el.matches(".vs") ? [...el.querySelectorAll(".vsc")].map(c => [...c.children].map(x => x.textContent).join(". ")).join(". En cambio, ")
        : el.matches(".dtab") ? [...el.querySelectorAll("tr")].map(tr => [...tr.children].map(x => x.textContent).join(", ")).join(". ")
        : el.textContent;
      if (t.trim()) unidades.push({ el, sec: i, txt: t });
    });
  });
  if (!unidades.length) return;
  const bar = document.createElement("div");
  bar.className = "lector"; bar.innerHTML = `
    <button class="lbig" id="lplay" aria-label="Escuchar">🔊 Escuchar</button>
    <button id="lprev" aria-label="Párrafo anterior">⏮</button><button id="lnext" aria-label="Párrafo siguiente">⏭</button><button id="lstop" aria-label="Parar">⏹</button>
    <button id="lconf" aria-label="Voz y velocidad" aria-expanded="false">⚙️</button>
    <div class="lconf" hidden>
      <label>Empezar en <select id="lsec">${secs.map((x, i) => `<option value="${i}">${numSec(x) ? numSec(x) + ". " : ""}${esc(x.querySelector("h3").dataset.tit.slice(0, 60))}</option>`).join("")}</select></label>
      <label>Voz <select id="lvoz"></select></label>
      <label>Velocidad <select id="lvel">${[0.8, 0.9, 1, 1.1, 1.2, 1.35, 1.5].map(v => `<option value="${v}">${String(v).replace(".", ",")}×</option>`).join("")}</select></label>
      <p class="lnota">Mantiene la pantalla encendida mientras lee: baja el brillo y bloquea los toques si lo llevas en el bolsillo.</p>
    </div>`;
  bar.hidden = true;
  document.body.appendChild(bar);
  const btn = document.getElementById("audio");
  btn.hidden = false; btn.setAttribute("aria-expanded", "false"); btn.classList.remove("abierto", "on");
  btn.onclick = () => { bar.hidden = !bar.hidden; btn.setAttribute("aria-expanded", String(!bar.hidden)); btn.classList.toggle("abierto", !bar.hidden); };
  const $ = id => bar.querySelector(id), play = $("#lplay"), lvoz = $("#lvoz"), lvel = $("#lvel"), lsec = $("#lsec");
  const pos = store.get("lee:" + clave, 0);
  let i = Math.min(pos, unidades.length - 1), k = 0, on = false, wake = null, gen = 0;
  lvel.value = store.get("vel", 1); lsec.value = unidades[i].sec;
  const voces = () => {
    const vs = ss.getVoices().filter(v => /^es/i.test(v.lang)).sort((a, b) => (b.lang === "es-ES") - (a.lang === "es-ES"));
    const g = store.get("voz", "");
    lvoz.innerHTML = vs.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name.replace(/Microsoft |Google |Online \(Natural\)/g, ""))} · ${esc(v.lang)}</option>`).join("") || `<option value="">Voz del sistema</option>`;
    if (vs.some(v => v.voiceURI === g)) lvoz.value = g;
  };
  voces(); ss.addEventListener?.("voiceschanged", voces);
  const marca = () => {
    view.querySelectorAll(".leyendo").forEach(x => x.classList.remove("leyendo"));
    unidades[i]?.el.classList.add("leyendo");
  };
  const pantalla = async on => {
    try { if (on && !wake && navigator.wakeLock) wake = await navigator.wakeLock.request("screen"); if (!on && wake) { wake.release(); wake = null; } } catch {}
  };
  const habla1 = () => {
    if (!on) return;
    if (i >= unidades.length) { parar(); i = 0; store.set("lee:" + clave, 0); play.textContent = "🔊 Escuchar"; return; }
    const partes = trozos(habla(unidades[i].txt));
    if (k === 0) { marca(); unidades[i].el.scrollIntoView({ block: "center", behavior: "smooth" }); store.set("lee:" + clave, i); lsec.value = unidades[i].sec; }
    if (k >= partes.length) { i++; k = 0; return habla1(); }
    const u = new SpeechSynthesisUtterance(partes[k]), v = ss.getVoices().find(x => x.voiceURI === lvoz.value);
    if (v) u.voice = v; u.lang = v?.lang || "es-ES"; u.rate = +lvel.value;
    const g = gen;
    u.onend = () => { if (g !== gen) return; k++; habla1(); };
    u.onerror = e => { if (g !== gen || e.error === "interrupted" || e.error === "canceled") return; k++; habla1(); };
    ss.speak(u);
  };
  const empezar = () => { gen++; ss.cancel(); on = true; btn.classList.add("on"); play.textContent = "⏸ Pausa"; pantalla(true); habla1(); };
  const parar = () => { gen++; on = false; btn.classList.remove("on"); ss.cancel(); play.textContent = "▶️ Seguir"; pantalla(false); };
  const salta = d => { i = Math.max(0, Math.min(unidades.length - 1, i + d)); k = 0; marca(); if (on) empezar(); else { unidades[i].el.scrollIntoView({ block: "center", behavior: "smooth" }); store.set("lee:" + clave, i); } };
  play.onclick = () => on ? parar() : empezar();
  $("#lprev").onclick = () => salta(-1);
  $("#lnext").onclick = () => salta(1);
  $("#lstop").onclick = () => { parar(); i = 0; k = 0; store.set("lee:" + clave, 0); play.textContent = "🔊 Escuchar"; view.querySelectorAll(".leyendo").forEach(x => x.classList.remove("leyendo")); };
  $("#lconf").onclick = e => { const c = bar.querySelector(".lconf"); c.hidden = !c.hidden; e.currentTarget.setAttribute("aria-expanded", String(!c.hidden)); };
  lvoz.onchange = () => { store.set("voz", lvoz.value); if (on) empezar(); };
  lvel.onchange = () => { store.set("vel", +lvel.value); if (on) empezar(); };
  lsec.onchange = () => { i = unidades.findIndex(u => u.sec === +lsec.value); k = 0; marca(); if (on) empezar(); else { unidades[i].el.scrollIntoView({ block: "center", behavior: "smooth" }); store.set("lee:" + clave, i); } };
  document.addEventListener("visibilitychange", () => { if (on && document.visibilityState === "visible") pantalla(true); });
  if (i > 0) play.textContent = "▶️ Seguir";
  lectorParar = () => { gen++; on = false; ss.cancel(); pantalla(false); bar.remove(); btn.hidden = true; btn.onclick = null; lectorParar = null; };
}

// ---------- buscador de palabras dentro del resumen ----------
// Sin distinguir mayúsculas ni tildes: «genetica» encuentra «Genética».
const plano = c => c.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")[0] || c;
function buscador(view) {
  const caja = view.querySelector(".buscar"), inp = view.querySelector("#bq"), cnt = view.querySelector("#bcnt");
  const bprev = view.querySelector("#bprev"), bnext = view.querySelector("#bnext"), blist = view.querySelector("#blist"), lista = view.querySelector("#blista");
  const zona = view.querySelector(".res");
  let marcas = [], cur = -1, tmo = null;
  const ajusta = () => document.documentElement.style.setProperty("--hh", hdr.offsetHeight + "px");
  ajusta(); addEventListener("resize", ajusta);

  const limpia = () => {
    zona.querySelectorAll("mark.hit").forEach(mk => { const p = mk.parentNode; p.replaceChild(document.createTextNode(mk.textContent), mk); p.normalize(); });
    marcas = []; cur = -1;
  };
  const textos = () => {
    const out = [], w = document.createTreeWalker(zona, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest(".buscar, .toc, button, script, style, svg") || !n.nodeValue.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  };
  const busca = q => {
    limpia();
    const qq = Array.prototype.map.call(q.trim(), plano).join("");
    lista.innerHTML = "";
    if (qq.length < 2) { pinta(); return; }
    for (const nodo of textos()) {
      const txt = nodo.nodeValue, pl = Array.prototype.map.call(txt, plano).join("");
      if (pl.length !== txt.length) continue;
      const pos = []; let i = pl.indexOf(qq);
      while (i >= 0) { pos.push(i); i = pl.indexOf(qq, i + qq.length); }
      if (!pos.length) continue;
      const frag = document.createDocumentFragment(); let last = 0;
      for (const p of pos) {
        if (p > last) frag.append(txt.slice(last, p));
        const mk = document.createElement("mark"); mk.className = "hit"; mk.textContent = txt.slice(p, p + qq.length);
        frag.append(mk); last = p + qq.length;
      }
      if (last < txt.length) frag.append(txt.slice(last));
      const enCaja = nodo.parentNode; enCaja.replaceChild(frag, nodo);
    }
    marcas = [...zona.querySelectorAll("mark.hit")];
    lista.innerHTML = marcas.map((mk, i) => {
      const sec = mk.closest(".rs, .esencial, .examen");
      const nom = sec?.classList.contains("esencial") ? "Lo esencial" : sec?.classList.contains("examen") ? "Para el examen" : (sec?.querySelector("h3")?.textContent || "").replace(/^(\d+)/, "$1. ");
      const bloque = mk.closest("p, li, figcaption, .kw span, h3, h4, h5") || mk.parentElement;
      const t = bloque.textContent, off = textoAntes(bloque, mk);
      const a = Math.max(0, off - 45), b = Math.min(t.length, off + mk.textContent.length + 45);
      return `<li><button data-hit="${i}"><small>${esc(nom)}</small>${a > 0 ? "…" : ""}${esc(t.slice(a, off))}<mark>${esc(t.substr(off, mk.textContent.length))}</mark>${esc(t.slice(off + mk.textContent.length, b))}${b < t.length ? "…" : ""}</button></li>`;
    }).join("");
    if (marcas.length) ir(0, false); else pinta();
  };
  const textoAntes = (bloque, mk) => { const r = document.createRange(); r.setStart(bloque, 0); r.setEndBefore(mk); return r.toString().length; };
  const pinta = () => {
    const q = inp.value.trim();
    cnt.textContent = !q || [...q].length < 2 ? "" : marcas.length ? `${cur + 1} de ${marcas.length}` : "No aparece";
    bprev.disabled = bnext.disabled = blist.disabled = marcas.length === 0;
    if (!marcas.length) { lista.hidden = true; blist.setAttribute("aria-expanded", "false"); }
    caja.classList.toggle("vacia", !!q && [...q].length >= 2 && !marcas.length);
  };
  const ir = (i, mover = true) => {
    if (!marcas.length) return;
    marcas[cur]?.classList.remove("cur");
    cur = (i + marcas.length) % marcas.length;
    marcas[cur].classList.add("cur");
    if (mover) {
      const y = marcas[cur].getBoundingClientRect().top + scrollY - (hdr.offsetHeight + caja.offsetHeight + 24);
      scrollTo({ top: y, behavior: "smooth" });
    }
    pinta();
  };
  inp.addEventListener("input", () => { clearTimeout(tmo); tmo = setTimeout(() => busca(inp.value), 220); });
  inp.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); clearTimeout(tmo); if (!marcas.length || inp.dataset.q !== inp.value) { inp.dataset.q = inp.value; busca(inp.value); ir(0); } else ir(cur + (e.shiftKey ? -1 : 1)); }
    if (e.key === "Escape") { inp.value = ""; busca(""); }
  });
  inp.addEventListener("search", () => { if (!inp.value) busca(""); });
  bnext.onclick = () => ir(cur + 1);
  bprev.onclick = () => ir(cur - 1);
  blist.onclick = () => { lista.hidden = !lista.hidden; blist.setAttribute("aria-expanded", String(!lista.hidden)); };
  lista.onclick = e => { const b = e.target.closest("[data-hit]"); if (!b) return; lista.hidden = true; blist.setAttribute("aria-expanded", "false"); ir(+b.dataset.hit); };
}

// ---------- test ----------
// Corrección inmediata. Nota con la fórmula de la UNED: aciertos − errores/(opciones − 1), sobre 10.
const mezcla = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

// ---------- notas ----------
// Guardadas en el dispositivo: { "<asig>-<tema>": [...], "<asig>-acum": [...] }
// Cada nota: n (sobre 10), q (preguntas), d (fecha), src ("app" o "psicomagnum"), t (temas, solo en acumulativos).
const notas = () => store.get("notas", {});
const guardaNota = (key, r) => { const all = notas(); (all[key] = all[key] || []).push(r); store.set("notas", all); };
const fmt = n => n.toFixed(2).replace(".", ",");
const media = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const hoy = () => new Date().toISOString().slice(0, 10);
const notasTema = (sid, n) => notas()[sid + "-" + n] || [];
// Las notas de tema con v:1 salen de un test de varios temas: cuentan en la media del tema, pero no se suman otra vez en la de la asignatura (ya está la nota global del test).
const notasAsig = s => [...s.temas.flatMap(t => notasTema(s.id, t.n).filter(r => !r.v)), ...(notas()[s.id + "-acum"] || [])];
const notasVarios = s => notas()[s.id + "-acum"] || [];
const mediaTema = (sid, n) => media(notasTema(sid, n).map(r => r.n));
const mediaAsig = s => media(notasAsig(s).map(r => r.n));
const notaCls = n => n == null ? "" : n >= 5 ? " aprob" : " susp";
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;

// ---------- test ----------
// Corrección inmediata. Nota con la fórmula de la UNED: aciertos − errores/(opciones − 1), sobre 10.
function test(view, s, t, banco) {
  const cfgTema = () => ({
    key: s.id + "-" + t.n, banco, titulo: "Test de práctica",
    intro: n => `Este tema tiene ${n} preguntas. Elige cuántas quieres hacer; salen al azar cada vez. Todas son preguntas reales de exámenes oficiales. Al terminar verás tu nota y se guardará para la media del tema.`,
    hist: notasTema(s.id, t.n), etiqueta: "del tema"
  });
  const todos = temasConTest(s);
  if (todos.length < 2) return prueba(view, cfgTema());
  // Selector de temas: por defecto solo este tema; si se marcan más, es un acumulativo (cuenta en «Acumulativos»).
  let sel = new Set([t.n]);
  view.innerHTML = `
  <section class="rs setup" id="tsel">
    <h3>¿De qué temas?</h3>
    <div class="tchips">${todos.map(x => `<label class="tchip"><input type="checkbox" value="${x.n}"${x.n === t.n ? " checked" : ""}><span>Tema ${x.n}</span></label>`).join("")}</div>
    <p class="note" id="tselnota"></p>
  </section>
  <div id="tv"></div>`;
  const caja = view.querySelector("#tsel"), sub = view.querySelector("#tv"), nota = view.querySelector("#tselnota");
  const lanza = () => {
    const ns = todos.map(x => x.n).filter(n => sel.has(n));
    const alEmpezar = () => caja.hidden = true, alElegir = () => caja.hidden = false;
    if (ns.length === 1 && ns[0] === t.n) {
      nota.textContent = "Marca otros temas si quieres mezclarlos en el mismo test.";
      return prueba(sub, { ...cfgTema(), alEmpezar, alElegir });
    }
    const b = sinRepetir(ns.flatMap(n => TST[s.id + "-" + n].map(q => ({ ...q, tema: n }))));
    const nom = ns.join(", ");
    nota.textContent = ns.length > 1 ? "Con varios temas tendrás dos notas: la global (media de la asignatura, «Varios temas») y la de las preguntas de cada tema (media de ese tema)." : "";
    prueba(sub, {
      key: ns.length > 1 ? s.id + "-acum" : s.id + "-" + ns[0], banco: b, temas: ns.length > 1 ? ns : undefined,
      titulo: ns.length > 1 ? `Temas ${nom}` : `Test del tema ${nom}`,
      intro: n => `Hay ${n} preguntas ${ns.length > 1 ? "de los temas " + nom : "del tema " + nom}. Elige cuántas quieres; salen mezcladas al azar.`,
      hist: ns.length > 1 ? (notas()[s.id + "-acum"] || []) : notasTema(s.id, ns[0]), etiqueta: ns.length > 1 ? "de los acumulativos" : "del tema",
      alEmpezar, alElegir
    });
  };
  caja.onchange = e => {
    const i = e.target.closest("input"); if (!i) return;
    i.checked ? sel.add(+i.value) : sel.delete(+i.value);
    if (!sel.size) { sel.add(+i.value); i.checked = true; }
    lanza();
  };
  lanza();
}

function prueba(view, cfg) {
  const { key, banco, temas } = cfg;
  const N = banco.length;
  const opciones = [...new Set([10, 20, 30, 40, N].filter(x => x <= N))];
  let ultima = store.get("tnum:" + key, Math.min(20, N));

  const elegir = () => {
    cfg.alElegir?.();
    const prev = cfg.hist;
    view.innerHTML = `
    <div class="res tst">
      <section class="esencial">
        <h3>${esc(cfg.titulo)} · ¿cuántas preguntas?</h3>
        <p>${cfg.intro(N)}</p>
      </section>
      <section class="rs setup">
        <div class="nums">${opciones.map(x => `<button class="numq" data-n="${x}">${x === N ? `Todas (${N})` : x}</button>`).join("")}</div>
        <label class="otro">Otro número: <input type="number" id="nq" min="1" max="${N}" value="${Math.min(ultima, N)}" inputmode="numeric"> <button class="tomap" id="go">Empezar</button></label>
        ${prev.length ? `<p class="hist">Media ${cfg.etiqueta}: <b class="nota${notaCls(media(prev.map(r => r.n)))}">${fmt(media(prev.map(r => r.n)))}</b> · ${plural(prev.length, "test hecho", "test hechos")}. Últimas notas: ${prev.slice(-5).map(r => `<span class="nota${notaCls(r.n)}">${fmt(r.n)}</span>`).join(" ")}</p>` : ""}
      </section>
    </div>`;
    view.onclick = e => {
      const b = e.target.closest(".numq");
      if (b) return empezar(+b.dataset.n);
      if (e.target.closest("#go")) return empezar(Math.max(1, Math.min(N, parseInt(document.getElementById("nq").value) || ultima)));
    };
  };

  const empezar = cuantas => {
    cfg.alEmpezar?.();
    ultima = cuantas; store.set("tnum:" + key, cuantas);
    // Las preguntas reales de examen mantienen el orden de sus opciones (hay respuestas tipo «A y B son correctas»).
    const qs = mezcla(banco).slice(0, cuantas).map(x => ({ ...x, ord: esReal(x) ? x.o.map((_, i) => i) : mezcla(x.o.map((_, i) => i)) }));
    const resp = new Array(qs.length).fill(null);
    let cerrado = false;
    const nota = () => {
      const ok = resp.filter((r, i) => r != null && r === qs[i].a).length;
      const ko = resp.filter((r, i) => r != null && r !== qs[i].a).length;
      // Cada pregunta descuenta según sus propias opciones (3 en el examen; por si alguna tuviera 4).
      const resta = resp.reduce((acc, r, i) => acc + (r != null && r !== qs[i].a ? 1 / (qs[i].o.length - 1) : 0), 0);
      const pts = Math.max(0, (ok - resta) / qs.length * 10);
      return { ok, ko, bl: qs.length - ok - ko, pts };
    };
    const marcador = () => { const r = nota(); return `<b>${r.ok}</b> aciertos · <b>${r.ko}</b> errores · ${r.bl} sin responder`; };
    view.innerHTML = `
    <div class="res tst">
      <section class="esencial">
        <h3>${esc(cfg.titulo)} · ${qs.length} preguntas</h3>
        <p>Toca una opción y verás al momento si es correcta y por qué. La nota descuenta como en el examen: cada error resta ${qs[0].o.length === 3 ? "la mitad" : "un tercio"} de un acierto. Las preguntas sin responder ni suman ni restan.</p>
        <p class="score" id="score1">${marcador()}</p>
      </section>
      ${qs.map((x, i) => `
        <section class="rs q" id="q${i}">
          <h3><span class="n">${i + 1}</span>${esc(x.q)}${x.tema ? ` <span class="qt">${x.tema === "PEC" ? "Caso práctico (simulación)" : "Tema " + x.tema}</span>` : ""}</h3>
          ${x.tab ? `<div class="qtab">${x.tab}</div>` : ""}${(x.img || []).map(src => `<img class="qimg" src="${esc(src)}" alt="Figura del enunciado" loading="lazy">`).join("")}
          <div class="opts">${x.ord.map((k, j) => `<button class="opt" data-q="${i}" data-k="${k}"><span class="l">${"abcd"[j]}</span>${esc(x.o[k])}</button>`).join("")}</div>
          <p class="exp" hidden></p>
        </section>`).join("")}
      <section class="examen" id="fin">
        <h3>Resultado</h3>
        <p class="score" id="score2">${marcador()}</p>
        <div id="final"><button class="tomap" id="terminar">Terminar y ver mi nota</button></div>
      </section>
      <p class="note">${qs.some(x => x.tema === "PEC") ? "Las preguntas de los temas son literales de exámenes oficiales de la UNED. Las del caso práctico son una simulación hecha sobre el artículo de la PEC de este curso, imitando las preguntas «DISEÑO» de exámenes anteriores." : qs.every(esReal) ? "Preguntas literales de exámenes oficiales de la UNED, con la convocatoria de cada una. La respuesta correcta es la de la plantilla publicada en PsicotestUNED." : "Preguntas de práctica redactadas a partir del manual, los conocimientos mínimos y lo que más cae en los exámenes oficiales."}</p>
    </div>`;
    const terminar = () => {
      if (cerrado) return; cerrado = true;
      const r = nota();
      const reg = { n: Math.round(r.pts * 100) / 100, q: qs.length, d: hoy(), src: "app" };
      if (temas) reg.t = temas;
      guardaNota(key, reg);
      // Test de varios temas: además, una nota por tema con sus preguntas, para la media de cada tema.
      const porTema = {};
      if (temas && temas.length > 1) {
        qs.forEach((x, i) => { if (typeof x.tema !== "number") return; (porTema[x.tema] = porTema[x.tema] || []).push(i); });
        const sid = key.replace(/-acum$/, "");
        for (const [tn, idx] of Object.entries(porTema)) {
          const ok = idx.filter(i => resp[i] != null && resp[i] === qs[i].a).length;
          const resta = idx.reduce((a, i) => a + (resp[i] != null && resp[i] !== qs[i].a ? 1 / (qs[i].o.length - 1) : 0), 0);
          porTema[tn] = Math.max(0, (ok - resta) / idx.length * 10);
          guardaNota(sid + "-" + tn, { n: Math.round(porTema[tn] * 100) / 100, q: idx.length, d: hoy(), src: "app", v: 1 });
        }
      }
      cfg.hist = notas()[key] || [];
      const m = media(cfg.hist.map(x => x.n));
      view.querySelectorAll(".opt").forEach(o => o.disabled = true);
      document.getElementById("final").innerHTML = `
        <div class="bignota${notaCls(r.pts)}"><span>Tu nota</span><b>${fmt(r.pts)}</b><small>sobre 10</small></div>
        <p>${r.ok} aciertos, ${r.ko} errores y ${r.bl} sin responder de ${qs.length} preguntas. Media ${cfg.etiqueta}: <b>${fmt(m)}</b> (${plural(cfg.hist.length, "test", "test")}).</p>
        ${Object.keys(porTema).length ? `<p>Nota por tema (cuenta en la media de cada tema): ${Object.entries(porTema).map(([tn, n]) => `<span class="nota${notaCls(n)}">Tema ${tn}: <b>${fmt(n)}</b></span>`).join(" · ")}</p>` : ""}
        <button class="tomap" id="again">↻ Otro test igual (${qs.length} preguntas)</button> <button class="tomap alt" id="cambiar">Cambiar nº de preguntas</button>`;
      document.getElementById("fin").scrollIntoView({ block: "start", behavior: "smooth" });
    };
    view.onclick = e => {
      if (e.target.closest("#again")) { empezar(cuantas); scrollTo(0, 0); return; }
      if (e.target.closest("#cambiar")) { elegir(); scrollTo(0, 0); return; }
      if (e.target.closest("#terminar")) { terminar(); return; }
      const b = e.target.closest(".opt"); if (!b || cerrado) return;
      const i = +b.dataset.q, k = +b.dataset.k, x = qs[i];
      if (resp[i] != null) return;
      resp[i] = k;
      const sec = document.getElementById("q" + i);
      sec.querySelectorAll(".opt").forEach(o => {
        const kk = +o.dataset.k; o.disabled = true;
        if (kk === x.a) o.classList.add("ok"); else if (kk === k) o.classList.add("ko");
      });
      const ex = sec.querySelector(".exp");
      ex.hidden = false;
      const pq = porque(x);
      ex.innerHTML = `<b>${k === x.a ? "✓ Correcta." : "✗ Incorrecta. La buena es: " + esc(x.o[x.a].replace(/[.\s]+$/, "")) + "."}</b>`
        + (pq && k !== x.a && pq.m?.[k] ? `<p class="pq mal">❌ <b>Por qué falla tu respuesta:</b> ${md(pq.m[k])}</p>` : "")
        + (pq?.c ? `<p class="pq">✅ <b>Por qué es la correcta:</b> ${md(pq.c)}</p>` : "")
        + `<p class="pqref">${md(x.e || "")}</p>`;
      ex.className = "exp " + (k === x.a ? "bien" : "mal");
      document.getElementById("score1").innerHTML = document.getElementById("score2").innerHTML = marcador();
      if (resp.every(r => r != null)) terminar();
    };
  };
  elegir();
}

// ---------- páginas de asignatura: test acumulativo y notas ----------
function cabAsig(s, que) {
  hdr.classList.add("inner");
  crumb.textContent = `${s.corto || s.nombre} · ${que}`;
  document.title = `${que} · ${s.nombre} · Psicoestudio`;
  scrollTo(0, 0);
}
// Algunas preguntas de examen están en dos temas: en un test de varios temas salen una sola vez.
const sinRepetir = qs => { const vistas = new Set(); return qs.filter(q => { const k = q.q + "|" + q.o.join("|"); if (vistas.has(k)) return false; vistas.add(k); return true; }); };
const temasConTest = s => s.temas.filter(t => TST[s.id + "-" + t.n]);

function acumulativo(s) {
  cabAsig(s, "Test acumulativo");
  const todos = temasConTest(s);
  // Caso práctico (p. ej. la PEC del curso): TST["<id>-pec"], con su título en TST["<id>-pec-titulo"]
  const pec = TST[s.id + "-pec"] ? { qs: TST[s.id + "-pec"], titulo: TST[s.id + "-pec-titulo"] || "PEC" } : null;
  const valido = n => n === "pec" ? !!pec : todos.some(t => t.n === n);
  let marcados = new Set(store.get("acumsel:" + s.id, todos.map(t => t.n)).filter(valido));
  if (!marcados.size) marcados = new Set(todos.map(t => t.n));
  app.innerHTML = `
  <div class="thead" style="--sc:${SUBJC[s.id] || "#1d4b8f"}">
    <div style="flex:1 1 420px">
      <span class="k">${esc(s.nombre)}</span>
      <h2>Test acumulativo</h2>
      <p>Marca los temas que ya has estudiado. Las preguntas se mezclan de todos ellos. La nota cuenta en la media de la asignatura.</p>
    </div>
  </div>
  <section class="rs setup">
    <div class="temasel">${todos.map(t => `<label class="chk"><input type="checkbox" value="${t.n}"${marcados.has(t.n) ? " checked" : ""}> <b>Tema ${t.n}</b> ${esc(t.titulo)} <small>(${TST[s.id + "-" + t.n].length})</small></label>`).join("")}${pec ? `<label class="chk"><input type="checkbox" value="pec"${marcados.has("pec") ? " checked" : ""}> <b>Caso práctico</b> ${esc(pec.titulo)} <small>(${pec.qs.length})</small></label>` : ""}</div>
    <p><button class="tomap alt" id="todos">Marcar todos</button> <button class="tomap" id="seguir">Continuar →</button></p>
  </section>
  <div id="view"></div>`;
  const view = document.getElementById("view");
  const lee = () => [...app.querySelectorAll(".temasel input:checked")].map(i => i.value === "pec" ? "pec" : +i.value);
  app.querySelector("#todos").onclick = () => app.querySelectorAll(".temasel input").forEach(i => i.checked = true);
  app.querySelector("#seguir").onclick = () => {
    const sel = lee();
    if (!sel.length) { view.innerHTML = `<p class="note">Marca al menos un tema.</p>`; return; }
    store.set("acumsel:" + s.id, sel);
    const banco = sinRepetir(sel.flatMap(n => n === "pec" ? pec.qs.map(q => ({ ...q, tema: "PEC" })) : TST[s.id + "-" + n].map(q => ({ ...q, tema: n }))));
    const nom = sel.map(n => n === "pec" ? "caso práctico" : n).join(", ");
    prueba(view, {
      key: s.id + "-acum", banco, temas: sel, titulo: `Acumulativo (temas ${nom})`,
      intro: n => `Hay ${n} preguntas de los temas ${nom}. Elige cuántas quieres; salen mezcladas al azar.`,
      hist: notas()[s.id + "-acum"] || [], etiqueta: "de los acumulativos"
    });
    view.scrollIntoView({ block: "start", behavior: "smooth" });
  };
}

function misNotas(s) {
  cabAsig(s, "Mis notas");
  const pinta = () => {
    const all = notas();
    const filas = [...s.temas.map(t => ({ key: s.id + "-" + t.n, nom: `Tema ${t.n}: ${t.titulo}` })), { key: s.id + "-acum", nom: "Acumulativos (varios temas)" }];
    const tot = notasAsig(s), m = mediaAsig(s);
    const psm = tot.filter(r => r.src === "psicomagnum").length;
    app.innerHTML = `
    <div class="thead">
      <div style="flex:1 1 420px">
        <span class="k">${esc(s.nombre)}</span>
        <h2>Mis notas</h2>
        <p>${tot.length ? `Media total <b class="nota${notaCls(m)}">${fmt(m)}</b> · ${plural(tot.length, "test hecho", "test hechos")} (${tot.length - psm} en la app, ${psm} de Psicomagnum).` : "Aún no hay notas en esta asignatura."}</p>
      </div>
    </div>
    <section class="rs psm">
      <h3>Añadir una nota de Psicomagnum</h3>
      <div class="psmf">
        <label>Tema <select id="pt">${s.temas.map(t => `<option value="${t.n}">Tema ${t.n}</option>`).join("")}<option value="acum">Varios temas</option></select></label>
        <label>Nota (0-10) <input id="pn" type="text" inputmode="decimal" placeholder="p. ej. 7,5"></label>
        <label>Preguntas <input id="pq" type="number" min="1" inputmode="numeric" placeholder="opcional"></label>
        <label>Fecha <input id="pd" type="date" value="${hoy()}"></label>
        <button class="tomap" id="padd">Añadir</button>
      </div>
      <p class="note" id="pmsg"></p>
    </section>
    <table class="ntab">
      <thead><tr><th>Tema</th><th>Test</th><th>Media</th><th>Notas</th></tr></thead>
      <tbody>${filas.map(f => { const a = all[f.key] || [], mm = media(a.map(r => r.n)); return `
        <tr><td>${esc(f.nom)}</td><td class="c">${a.length}</td><td class="c">${mm == null ? "—" : `<b class="nota${notaCls(mm)}">${fmt(mm)}</b>`}</td>
        <td>${a.map((r, i) => `<span class="ch${notaCls(r.n)}" title="${esc(r.d)}${r.q ? " · " + r.q + " preguntas" : ""}${r.t ? " · temas " + r.t.join(", ") : ""}">${fmt(r.n)}${r.src === "psicomagnum" ? " <i>PM</i>" : ""}${r.v ? " <i>VT</i>" : ""}<button data-del="${f.key}|${i}" aria-label="Borrar esta nota">×</button></span>`).join("")}</td></tr>`; }).join("")}</tbody>
    </table>
    <p class="note">PM = nota de Psicomagnum. VT = nota de las preguntas de ese tema dentro de un test de varios temas (cuenta en la media del tema, no se suma otra vez en la de la asignatura). Las notas se guardan en este dispositivo. Toca × para borrar una nota.</p>`;
  };
  pinta();
  app.onclick = e => {
    if (e.target.closest("#padd")) {
      const n = parseFloat(String(document.getElementById("pn").value).replace(",", "."));
      const msg = document.getElementById("pmsg");
      if (!(n >= 0 && n <= 10)) { msg.textContent = "Escribe una nota entre 0 y 10."; return; }
      const tv = document.getElementById("pt").value, q = parseInt(document.getElementById("pq").value);
      const reg = { n: Math.round(n * 100) / 100, d: document.getElementById("pd").value || hoy(), src: "psicomagnum" };
      if (q > 0) reg.q = q;
      guardaNota(s.id + "-" + tv, reg);
      pinta();
      document.getElementById("pmsg").textContent = `Añadida: ${fmt(reg.n)} en ${tv === "acum" ? "varios temas" : "el tema " + tv}.`;
      return;
    }
    const d = e.target.closest("[data-del]");
    if (d) {
      const [k, i] = d.dataset.del.split("|"); const all = notas();
      (all[k] || []).splice(+i, 1); if (all[k] && !all[k].length) delete all[k];
      store.set("notas", all); pinta();
    }
  };
}

// ---------- línea de tiempo ----------
function linea(view, s, t) {
  groupOff = new Set();
  const ev = [...t.linea].sort((a, b) => a.y - b.y);
  const groups = [...new Set(ev.map(e => e.g))];
  const max = ev[ev.length - 1].y, min = t.escalaDesde ?? ev[0].y;
  const pct = y => Math.max(0, (y - min) / Math.max(1, max - min));
  const step = max - min > 300 ? 100 : max - min > 120 ? 50 : 20;
  const ticks = []; for (let y = Math.ceil(min / step) * step; y <= max; y += step) ticks.push(y);

  view.innerHTML = `
  <div class="bar" id="gbar">
    ${groups.map(g => `<button class="chip" data-g="${esc(g)}" aria-pressed="${!groupOff.has(g)}" style="--gc:${GROUPC[g] || "#6d3bd0"}"><span class="dot" style="display:inline-block;--bc:${GROUPC[g] || "#6d3bd0"};margin-right:6px"></span>${esc(g)}</button>`).join("")}
    <span class="legend"><span class="nes">${esc(s.marca || "Apuntes")}</span> ${esc(s.marcaLarga || "de los apuntes de clase")} · <span class="amp">ampliación</span> fecha o dato añadido</span>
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
          <span class="g">${esc(e.g)}</span> ${e.n ? `<span class="nes">${esc(s.marca || "Apuntes")}</span>` : ""} ${e.x ? '<span class="amp">ampliación</span>' : ""}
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
  if (e.target.closest("#arriba")) { scrollTo(0, 0); return; }
  const go = e.target.closest("[data-go]");
  if (go) { location.hash = go.dataset.go; return; }
  // En la tarjeta de la asignatura, tocar un tema despliega solo ese (los demás quedan con el título).
  const tema = e.target.closest(".subj .tema");
  if (tema) {
    const abrir = !tema.classList.contains("open");
    tema.closest(".sbody").querySelectorAll(".tema.open").forEach(x => { x.classList.remove("open"); x.querySelector(".tcab")?.setAttribute("aria-expanded", "false"); });
    if (abrir) { tema.classList.add("open"); tema.querySelector(".tcab")?.setAttribute("aria-expanded", "true"); }
  }
});
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("tcab")) { e.preventDefault(); e.target.click(); } });
document.getElementById("back").addEventListener("click", () => { location.hash = "inicio"; });
async function actualizar(btn) {
  if (btn) { btn.disabled = true; btn.textContent = "Actualizando…"; }
  try { if (self.caches) for (const k of await caches.keys()) await caches.delete(k); } catch {}
  try { if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch {}
  // El navegador guarda los .js unos minutos aunque no haya service worker: los pedimos de nuevo saltándonos esa caché.
  try { await Promise.all([...document.scripts].map(x => x.src).filter(Boolean).concat(["index.html", "sw.js"]).map(u => fetch(u, { cache: "reload" }).catch(() => {}))); } catch {}
  const u = new URL(location.href); u.searchParams.set("v", Date.now()); location.replace(u.toString());
}
document.addEventListener("click", e => { const b = e.target.closest("#refresh"); if (b) actualizar(b); });
document.addEventListener("click", e => { if (e.target.closest("#progreso")) descargaProgreso(); });

// ---------- resumen de progreso en PDF ----------
// Solo lee las notas guardadas (pe:notas); no cambia nada. PDF hecho a mano (Helvetica, WinAnsi), sin librerías.
const fechaES = d => d ? d.slice(0, 10).split("-").reverse().join("/") : "";
function lineasProgreso() {
  const L = [], all = notas(), hoyD = hoy();
  const hace = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
  const ahora = new Date();
  L.push(["h1", "Psicoestudio - Resumen de progreso"]);
  L.push(["p", `Generado el ${fechaES(hoyD)} a las ${ahora.toTimeString().slice(0, 5)}. Notas sobre 10 (fórmula UNED). PM = nota de Psicomagnum.`]);
  const asigs = SUBJ.filter(s => s.temas && s.temas.length);
  const todas = asigs.flatMap(s => notasAsig(s));
  const sem = todas.filter(r => (r.d || "") >= hace(6)).length, mes = todas.filter(r => (r.d || "") >= hace(29)).length;
  L.push(["p", `En total: ${plural(todas.length, "test", "test")}${todas.length ? `, media ${fmt(media(todas.map(r => r.n)))}` : ""}. Últimos 7 días: ${sem}. Últimos 30 días: ${mes}.`]);
  for (const s of asigs) {
    const tot = notasAsig(s), m = mediaAsig(s), psm = tot.filter(r => r.src === "psicomagnum").length;
    const ult = tot.map(r => r.d || "").sort().pop();
    L.push(["h2", s.nombre]);
    L.push(["p", tot.length ? `Media ${fmt(m)} · ${plural(tot.length, "test", "test")} (${tot.length - psm} en la app, ${psm} de Psicomagnum) · último el ${fechaES(ult)}.` : "Aún no hay ningún test hecho."]);
    const sin = [];
    const filas = [...s.temas.map(t => ({ k: s.id + "-" + t.n, nom: `Tema ${t.n}: ${t.titulo}`, n: t.n })), { k: s.id + "-acum", nom: "Acumulativos (varios temas)" }];
    for (const f of filas) {
      const a = (all[f.k] || []).slice().sort((x, y) => (x.d || "").localeCompare(y.d || ""));
      if (!a.length) { if (f.n != null) sin.push(f.n); continue; }
      const mm = media(a.map(r => r.n)), ap = a.filter(r => r.n >= 5).length;
      L.push(["h3", `${f.nom}`]);
      L.push(["p", `${plural(a.length, "test", "test")} · media ${fmt(mm)} · ${plural(ap, "aprobado", "aprobados")} · mejor ${fmt(Math.max(...a.map(r => r.n)))} · último el ${fechaES(a[a.length - 1].d)}`]);
      L.push(["n", a.map(r => `${fechaES(r.d)}: ${fmt(r.n)}${r.q ? ` (${r.q} preg.)` : ""}${r.src === "psicomagnum" ? " PM" : ""}${r.v ? " (de varios temas)" : ""}${r.t ? ` [temas ${r.t.join(", ")}]` : ""}`).join("   ·   ")]);
    }
    if (sin.length) L.push(["p", `Temas sin ningún test todavía: ${sin.join(", ")}.`]);
  }
  return L;
}
function pdfDe(L) {
  const W = 595, H = 842, M = 50, enc = t => { let o = ""; for (const ch of t) { const c = ch.codePointAt(0); const x = { 8212: 151, 8211: 150, 8220: 147, 8221: 148, 8216: 145, 8217: 146, 8226: 149, 8230: 133, 8364: 128 }[c] ?? (c < 256 ? c : 63); o += x === 40 || x === 41 || x === 92 ? "\\" + String.fromCharCode(x) : String.fromCharCode(x); } return o; };
  const est = { h1: [2, 17, 26], h2: [2, 13, 24], h3: [2, 10.5, 16], p: [1, 10, 14], n: [1, 9, 12.5] };
  const anchoC = (t, sz) => t.length * sz * 0.5;
  const pags = []; let ops = [], y = H - M;
  const nueva = () => { pags.push(ops); ops = []; y = H - M; };
  for (const [tipo, txt] of L) {
    const [f, sz, lh] = est[tipo];
    if (tipo === "h2") y -= 8; if (tipo === "h3") y -= 3;
    const pal = txt.split(" "), filas = []; let cur = "";
    const max = W - 2 * M - (tipo === "n" ? 14 : 0);
    for (const w of pal) { const t = cur ? cur + " " + w : w; if (anchoC(t, sz) > max && cur) { filas.push(cur); cur = w; } else cur = t; }
    if (cur) filas.push(cur);
    if (tipo === "h2" && y - lh * 3 < M) nueva();
    for (const r of filas) {
      if (y - lh < M) nueva();
      y -= lh;
      const color = tipo === "h1" || tipo === "h2" ? "0.08 0.25 0.55 rg" : tipo === "n" ? "0.3 0.3 0.3 rg" : "0 0 0 rg";
      ops.push(`BT ${color} /F${f} ${sz} Tf ${M + (tipo === "n" ? 14 : 0)} ${y.toFixed(1)} Td (${enc(r)}) Tj ET`);
    }
    if (tipo === "h2") ops.push(`0.08 0.25 0.55 RG 0.8 w ${M} ${(y - 4).toFixed(1)} m ${W - M} ${(y - 4).toFixed(1)} l S`), y -= 6;
  }
  nueva();
  const obj = [], n = pags.length;
  obj[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  obj[2] = `<< /Type /Pages /Kids [${pags.map((_, i) => `${5 + 2 * i} 0 R`).join(" ")}] /Count ${n} >>`;
  obj[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  obj[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  pags.forEach((o, i) => {
    const pie = `BT 0.5 0.5 0.5 rg /F1 8 Tf ${M} 28 Td (${enc(`Psicoestudio · página ${i + 1} de ${n}`)}) Tj ET`;
    const c = [...o, pie].join("\n");
    obj[5 + 2 * i] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + 2 * i} 0 R >>`;
    obj[6 + 2 * i] = `<< /Length ${c.length} >>\nstream\n${c}\nendstream`;
  });
  let out = "%PDF-1.4\n", xref = [];
  for (let i = 1; i < obj.length; i++) { xref[i] = out.length; out += `${i} 0 obj\n${obj[i]}\nendobj\n`; }
  const xs = out.length;
  out += `xref\n0 ${obj.length}\n0000000000 65535 f \n` + xref.slice(1).map(p => String(p).padStart(10, "0") + " 00000 n \n").join("") + `trailer\n<< /Size ${obj.length} /Root 1 0 R >>\nstartxref\n${xs}\n%%EOF`;
  const b = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) b[i] = out.charCodeAt(i) & 255;
  return new Blob([b], { type: "application/pdf" });
}
function descargaProgreso() {
  const blob = pdfDe(lineasProgreso()), url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = `psicoestudio-progreso-${hoy()}.pdf`;
  document.body.appendChild(a); a.click(); a.remove();
  // Dentro de la copia de Claude (marco) la descarga puede estar bloqueada: se abre además en otra pestaña.
  if (window.top !== window) { try { window.open(url, "_blank"); } catch (e) {} }
  setTimeout(() => URL.revokeObjectURL(url), 120000);
}
let installEv = null;
const enIframe = (() => { try { return self !== top; } catch { return true; } })();
const instalada = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone;
function pintaInstalar() {
  const b = document.getElementById("install"), h = document.getElementById("installhint");
  if (!b) return;
  b.hidden = !installEv;
  if (h) h.hidden = !!installEv || enIframe || instalada();
}
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEv = e; pintaInstalar(); });
addEventListener("appinstalled", () => { installEv = null; pintaInstalar(); });
document.addEventListener("click", async e => {
  if (!e.target.closest("#install") || !installEv) return;
  installEv.prompt(); try { await installEv.userChoice; } catch {}
  installEv = null; pintaInstalar();
});
addEventListener("hashchange", render);
render();
pintaInstalar();

// ---------- bloques de resumen: tablas, gráficas, fórmulas y ejemplos resueltos ----------
function nf(v) { return typeof v === "number" ? String(Math.round(v * 10000) / 10000).replace(".", ",").replace("-", "−") : String(v); }
function bloque(q, imp = []) {
  const m = x => niveles(md(x), imp);
  if (q.tabla) return tablaHTML(q.tabla);
  if (q.vs) return `<div class="vs">${q.vs.map(c => `<div class="vsc" style="--c:${esc(c.c || "#2b6fd6")}"><p class="vst">${md(c.t)}</p><ul>${c.l.map(x => `<li>${m(x)}</li>`).join("")}</ul></div>`).join("")}</div>`;
  if (q.pasos) return `<div class="flujo">${q.pasos.map((x, i) => `${i ? '<span class="fl" aria-hidden="true">→</span>' : ""}<span class="fp">${m(x)}</span>`).join("")}</div>`;
  if (q.clave) return `<div class="caja"><span class="ci" aria-hidden="true">💡</span><p>${m(q.clave)}</p></div>`;
  if (q.ojo) return `<div class="caja aviso"><span class="ci" aria-hidden="true">⚠️</span><p>${m(q.ojo)}</p></div>`;
  if (q.graf) return grafHTML(q.graf);
  if (q.f) return `<div class="fml">${md(q.f)}${q.fd ? `<small>${md(q.fd)}</small>` : ""}</div>`;
  if (q.ej) return `<div class="ejr"><p class="ejt">✏️ ${md(q.ej.t || "Ejemplo")}</p>${q.ej.d ? `<p>${md(q.ej.d)}</p>` : ""}${q.ej.tabla ? tablaHTML(q.ej.tabla) : ""}${q.ej.graf ? grafHTML(q.ej.graf) : ""}${q.ej.pasos ? `<ol>${q.ej.pasos.map(x => `<li>${md(x)}</li>`).join("")}</ol>` : ""}${q.ej.sol ? `<p class="ejs">${md(q.ej.sol)}</p>` : ""}</div>`;
  return "";
}
function tablaHTML(tb) {
  return `<figure class="dtab"><div class="scroll"><table>
    ${tb.cab ? `<thead><tr>${tb.cab.map(c => `<th>${md(c)}</th>`).join("")}</tr></thead>` : ""}
    <tbody>${tb.filas.map(f => `<tr>${f.map(c => `<td>${md(nf(c))}</td>`).join("")}</tr>`).join("")}</tbody>
    ${tb.pie ? `<tfoot><tr>${tb.pie.map(c => `<td>${md(nf(c))}</td>`).join("")}</tr></tfoot>` : ""}
  </table></div>${tb.cap ? `<figcaption>${md(tb.cap)}</figcaption>` : ""}</figure>`;
}
function lgam(z) {
  const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z);
  z -= 1; let x = c[0]; for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
  const t = z + g + 0.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}
function dens(g, x) {
  const k = g.gl || 1, k2 = g.gl2 || 1;
  if (g.f === "t") return Math.exp(lgam((k + 1) / 2) - lgam(k / 2) - 0.5 * Math.log(k * Math.PI) - (k + 1) / 2 * Math.log(1 + x * x / k));
  if (g.f === "chi2") return x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - lgam(k / 2));
  if (g.f === "F") return x <= 0 ? 0 : Math.exp(lgam((k + k2) / 2) - lgam(k / 2) - lgam(k2 / 2) + (k / 2) * Math.log(k / k2) + (k / 2 - 1) * Math.log(x) - ((k + k2) / 2) * Math.log(1 + k * x / k2));
  const mu = g.mu ?? 0, sd = g.sd ?? 1, z = (x - mu) / sd;
  return Math.exp(-z * z / 2) / (sd * Math.sqrt(2 * Math.PI));
}
function ticks(lo, hi, n = 5) {
  const r = hi - lo || 1, p = Math.pow(10, Math.floor(Math.log10(r / n))), st = [1, 2, 2.5, 5, 10].map(m => m * p).find(m => r / m <= n) || 10 * p;
  const out = []; for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function grafHTML(g) {
  const W = 600, H = 290, L = 54, R = 14, T = 14, B = 46, w = W - L - R, h = H - T - B;
  let xs = [], ys = [], body = "", xlab = null;
  const cat = g.tipo === "barras" && g.x.some(v => typeof v !== "number");
  if (g.tipo === "barras") { ys = g.y; xs = cat ? [0, g.x.length] : [Math.min(...g.x) - 0.5, Math.max(...g.x) + 0.5]; }
  else if (g.tipo === "hist") { xs = [g.lim[0], g.lim[g.lim.length - 1]]; ys = g.y; }
  else if (g.tipo === "linea") { xs = [Math.min(...g.x), Math.max(...g.x)]; ys = g.y; }
  else if (g.tipo === "disp") { xs = g.p.map(p => p[0]); ys = g.p.map(p => p[1]); }
  else if (g.tipo === "curva") {
    const a = g.desde ?? (g.f === "chi2" || g.f === "F" ? 0 : (g.mu ?? 0) - 3.5 * (g.sd ?? 1)), b = g.hasta ?? (g.f === "chi2" ? Math.max(10, (g.gl || 1) * 3) : g.f === "F" ? 5 : (g.mu ?? 0) + 3.5 * (g.sd ?? 1));
    xs = [a, b]; const pts = []; for (let i = 0; i <= 240; i++) { const x = a + (b - a) * i / 240; pts.push([x, dens(g, x)]); }
    g._pts = pts; ys = pts.map(p => p[1]); ys.push(0);
  }
  else if (g.tipo === "caja") { xs = g.eje || [g.min, g.max]; ys = [0, 1]; }
  let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = g.tipo === "disp" ? Math.min(...ys) : 0, y1 = Math.max(...ys);
  if (g.tipo === "disp") { const dx = (x1 - x0) * 0.08 || 1, dy = (y1 - y0) * 0.1 || 1; x0 -= dx; x1 += dx; y0 -= dy; y1 += dy; }
  else y1 *= 1.1;
  if (g.ymax) y1 = g.ymax;
  const X = v => L + (v - x0) / (x1 - x0) * w, Y = v => T + h - (v - y0) / (y1 - y0) * h;
  // ejes y rejilla
  let ax = "";
  if (g.tipo !== "caja" && g.tipo !== "curva") ticks(y0, y1).forEach(v => { ax += `<line class="grid" x1="${L}" x2="${L + w}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${nf(v)}</text>`; });
  if (cat) g.x.forEach((v, i) => { ax += `<text x="${X(i + 0.5)}" y="${T + h + 18}" text-anchor="middle">${esc(v)}</text>`; });
  else if (g.tipo === "barras") g.x.forEach(v => { ax += `<text x="${X(v)}" y="${T + h + 18}" text-anchor="middle">${nf(v)}</text>`; });
  else if (g.tipo === "hist") g.lim.forEach(v => { ax += `<text x="${X(v)}" y="${T + h + 18}" text-anchor="middle">${nf(v)}</text>`; });
  else (g.xt || ticks(x0, x1, 7)).forEach(v => { ax += `<line class="tk" x1="${X(v)}" x2="${X(v)}" y1="${T + h}" y2="${T + h + 5}"/><text x="${X(v)}" y="${T + h + 18}" text-anchor="middle">${nf(v)}</text>`; });
  ax += `<line class="ax" x1="${L}" x2="${L + w}" y1="${T + h}" y2="${T + h}"/>`;
  if (g.tipo !== "caja" && g.tipo !== "curva") ax += `<line class="ax" x1="${L}" x2="${L}" y1="${T}" y2="${T + h}"/>`;
  if (g.tx) ax += `<text class="lab" x="${L + w / 2}" y="${H - 6}" text-anchor="middle">${esc(g.tx)}</text>`;
  if (g.ty) ax += `<text class="lab" transform="translate(13 ${T + h / 2}) rotate(-90)" text-anchor="middle">${esc(g.ty)}</text>`;
  // marcas de datos
  if (g.tipo === "barras") {
    const bw = cat ? w / g.x.length * 0.6 : Math.min(w / (x1 - x0) * (g.fino ? 0.12 : 0.6), 60);
    g.y.forEach((v, i) => { const cx = cat ? X(i + 0.5) : X(g.x[i]); body += `<rect class="bar" x="${cx - bw / 2}" y="${Y(v)}" width="${bw}" height="${Y(0) - Y(v)}"/>${g.val !== false ? `<text class="val" x="${cx}" y="${Y(v) - 5}" text-anchor="middle">${nf(v)}</text>` : ""}`; });
  } else if (g.tipo === "hist") {
    g.y.forEach((v, i) => { body += `<rect class="bar hist" x="${X(g.lim[i])}" y="${Y(v)}" width="${X(g.lim[i + 1]) - X(g.lim[i])}" height="${Y(0) - Y(v)}"/><text class="val" x="${(X(g.lim[i]) + X(g.lim[i + 1])) / 2}" y="${Y(v) - 5}" text-anchor="middle">${nf(v)}</text>`; });
    if (g.poli) { const pm = g.y.map((v, i) => [(g.lim[i] + g.lim[i + 1]) / 2, v]); body += `<polyline class="ln" points="${pm.map(p => `${X(p[0])},${Y(p[1])}`).join(" ")}"/>${pm.map(p => `<circle class="pt" cx="${X(p[0])}" cy="${Y(p[1])}" r="4"/>`).join("")}`; }
  } else if (g.tipo === "linea") {
    body += `<polyline class="ln" points="${g.x.map((x, i) => `${X(x)},${Y(g.y[i])}`).join(" ")}"/>${g.x.map((x, i) => `<circle class="pt" cx="${X(x)}" cy="${Y(g.y[i])}" r="4"/>`).join("")}`;
  } else if (g.tipo === "disp") {
    if (g.recta) { const [a, b] = g.recta; body += `<line class="ln" x1="${X(x0)}" y1="${Y(a + b * x0)}" x2="${X(x1)}" y2="${Y(a + b * x1)}"/>`; }
    body += g.p.map(p => `<circle class="pt" cx="${X(p[0])}" cy="${Y(p[1])}" r="5"/>`).join("");
  } else if (g.tipo === "curva") {
    (g.sombra || []).forEach(([a, b]) => { const pp = g._pts.filter(p => p[0] >= a && p[0] <= b); if (pp.length) body += `<polygon class="area" points="${X(pp[0][0])},${Y(0)} ${pp.map(p => `${X(p[0])},${Y(p[1])}`).join(" ")} ${X(pp[pp.length - 1][0])},${Y(0)}"/>`; });
    body += `<polyline class="ln" points="${g._pts.map(p => `${X(p[0])},${Y(p[1])}`).join(" ")}"/>`;
    (g.marcas || []).forEach(m => { body += `<line class="mk" x1="${X(m.x)}" x2="${X(m.x)}" y1="${T + h}" y2="${T + 8}"/>${m.t ? `<text class="val" x="${X(m.x)}" y="${T + 6}" text-anchor="middle">${esc(m.t)}</text>` : ""}`; });
    (g.textos || []).forEach(m => { body += `<text class="val" x="${X(m.x)}" y="${Y(m.y ?? (y1 * 0.35))}" text-anchor="middle">${esc(m.t)}</text>`; });
  } else if (g.tipo === "caja") {
    const yc = T + h / 2, bh = 60;
    body += `<line class="ln" x1="${X(g.min)}" x2="${X(g.q1)}" y1="${yc}" y2="${yc}"/><line class="ln" x1="${X(g.q3)}" x2="${X(g.max)}" y1="${yc}" y2="${yc}"/>
      <line class="ln" x1="${X(g.min)}" x2="${X(g.min)}" y1="${yc - 15}" y2="${yc + 15}"/><line class="ln" x1="${X(g.max)}" x2="${X(g.max)}" y1="${yc - 15}" y2="${yc + 15}"/>
      <rect class="bar" x="${X(g.q1)}" y="${yc - bh / 2}" width="${X(g.q3) - X(g.q1)}" height="${bh}"/><line class="mk" x1="${X(g.md)}" x2="${X(g.md)}" y1="${yc - bh / 2}" y2="${yc + bh / 2}"/>
      ${[["Mín", g.min], ["Q₁", g.q1], ["Md", g.md], ["Q₃", g.q3], ["Máx", g.max]].map(([t, v]) => `<text class="val" x="${X(v)}" y="${yc - bh / 2 - 8}" text-anchor="middle">${t}</text>`).join("")}
      ${(g.atip || []).map(v => `<circle class="pt" cx="${X(v)}" cy="${yc}" r="5"/>`).join("")}`;
  }
  return `<figure class="graf"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(g.cap || "Gráfico")}">${ax}${body}</svg>${g.cap ? `<figcaption>${md(g.cap)}</figcaption>` : ""}</figure>`;
}

// ---------- ejercicios de práctica (de fácil a difícil) ----------
function ejercicios(view, s, t, lista) {
  const NIV = ["", "Nivel 1 · Básico", "Nivel 2 · Intermedio", "Nivel 3 · Tipo examen"];
  const key = `ej:${s.id}-${t.n}`;
  let hechos = new Set(store.get(key, []));
  const num = v => { const x = parseFloat(String(v).trim().replace(/\s/g, "").replace("−", "-").replace(",", ".")); return isNaN(x) ? null : x; };
  const pinta = () => {
    view.innerHTML = `
    <div class="res ejs">
      <section class="esencial">
        <h3>Ejercicios de práctica</h3>
        <p>Van de fácil a difícil y siguen el orden del tema. Escribe el resultado (con coma o con punto) y pulsa «Comprobar». Si te atascas, pide una pista; y si no sale, mira la solución paso a paso. Son ejercicios para entender el tema, no preguntas de examen: esas están en la pestaña Test.</p>
        <p class="eprog"><b>${hechos.size}</b> de ${lista.length} resueltos <button class="mini" id="ejreset">Empezar de cero</button></p>
      </section>
      ${lista.map((x, i) => `
      ${i === 0 || lista[i - 1].niv !== x.niv ? `<h3 class="nivh">${NIV[x.niv] || ""}</h3>` : ""}
      <article class="ej${hechos.has(i) ? " ok" : ""}" data-i="${i}">
        <h4><span>Ejercicio ${i + 1}</span>${x.tit ? ` · ${esc(x.tit)}` : ""}<span class="tick">${hechos.has(i) ? "✓" : ""}</span></h4>
        ${(Array.isArray(x.q) ? x.q : [x.q]).map(q => `<p>${md(q)}</p>`).join("")}
        ${x.tabla ? tablaHTML(x.tabla) : ""}${x.graf ? grafHTML(x.graf) : ""}
        ${x.o ? `<div class="eopc">${x.o.map((o, k) => `<button class="opt" data-k="${k}">${md(o)}</button>`).join("")}</div>`
        : `<div class="eresp">${(Array.isArray(x.r) ? x.r : [x.r]).map((r, k) => `<label>${x.rl ? md(x.rl[k]) + " " : ""}<input inputmode="decimal" data-k="${k}" autocomplete="off" aria-label="Tu resultado"></label>`).join("")}<button class="chk">Comprobar</button></div>`}
        <p class="efb" aria-live="polite"></p>
        <div class="eacc">${x.pistas && x.pistas.length ? `<button class="mini pista" data-p="0">💡 Pista</button>` : ""}<button class="mini versol">Ver la solución paso a paso</button></div>
        <ol class="epist"></ol>
        <div class="esol" hidden><ol>${(x.sol || []).map(p => `<li>${md(p)}</li>`).join("")}</ol></div>
      </article>`).join("")}
    </div>`;
  };
  pinta();
  const marca = (i, ok) => { if (ok) { hechos.add(i); store.set(key, [...hechos]); const a = view.querySelector(`.ej[data-i="${i}"]`); a.classList.add("ok"); a.querySelector(".tick").textContent = "✓"; view.querySelector(".eprog b").textContent = hechos.size; } };
  view.onclick = e => {
    const a = e.target.closest(".ej"), i = a ? +a.dataset.i : -1, x = lista[i];
    if (e.target.id === "ejreset") { hechos = new Set(); store.set(key, []); return pinta(); }
    if (!a) return;
    const fb = a.querySelector(".efb");
    if (e.target.closest(".opt")) {
      const k = +e.target.closest(".opt").dataset.k, ok = k === x.a;
      a.querySelectorAll(".opt").forEach((b, j) => { b.classList.toggle("bien", j === x.a && ok); b.classList.toggle("mal", j === k && !ok); });
      fb.innerHTML = ok ? `✅ ¡Bien! ${x.exp ? md(x.exp) : ""}` : "❌ No es esa. Prueba otra vez o pide una pista.";
      fb.className = "efb " + (ok ? "bien" : "mal"); marca(i, ok);
    } else if (e.target.closest(".chk")) {
      const rs = Array.isArray(x.r) ? x.r : [x.r], ins = [...a.querySelectorAll("input")];
      const res = rs.map((r, k) => { const v = num(ins[k].value); const tol = x.tol ?? Math.max(0.011, Math.abs(r) * 0.006); return v != null && Math.abs(v - r) <= tol; });
      const ok = res.every(Boolean), vacio = ins.some(n => num(n.value) == null);
      ins.forEach((n, k) => n.classList.toggle("mal", !res[k] && num(n.value) != null));
      fb.innerHTML = vacio ? "Escribe un número en cada casilla." : ok ? `✅ ¡Correcto! ${x.exp ? md(x.exp) : ""}` : `❌ Todavía no. ${rs.length > 1 ? "Revisa las casillas en rojo. " : ""}Comprueba las operaciones o pide una pista.`;
      fb.className = "efb " + (vacio ? "" : ok ? "bien" : "mal"); marca(i, ok);
    } else if (e.target.closest(".pista")) {
      const b = e.target.closest(".pista"), p = +b.dataset.p;
      a.querySelector(".epist").insertAdjacentHTML("beforeend", `<li>💡 ${md(x.pistas[p])}</li>`);
      if (p + 1 < x.pistas.length) { b.dataset.p = p + 1; b.textContent = `💡 Otra pista (${p + 2}/${x.pistas.length})`; } else b.remove();
    } else if (e.target.closest(".versol")) {
      const so = a.querySelector(".esol"); so.hidden = !so.hidden;
      e.target.textContent = so.hidden ? "Ver la solución paso a paso" : "Ocultar la solución";
    }
  };
  view.onkeydown = e => { if (e.key === "Enter" && e.target.matches(".eresp input")) e.target.closest(".ej").querySelector(".chk").click(); };
}

// App instalable (solo cuando se sirve como web normal; dentro de Claude no hace nada)
if ("serviceWorker" in navigator) {
  try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch {}
}
}
