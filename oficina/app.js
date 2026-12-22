// Mi Agenda: un calendario principal (por mes) con todo junto y filtros por color:
// Trabajo (azul), Personal (morado) y tu calendario de pareja de Nuestros Planes (naranja).
// Cada actividad tiene hora y duración, avisos al cel y se puede desglosar en fases.
// Además: pendientes y cumpleaños. Mismo Firebase que las otras apps; lo tuyo vive en oficina/{uid}
// y lo de pareja se lee y escribe directo en planes/{espacio}/eventos (así también lo ve la otra persona en Nuestros Planes).

const FB = "https://www.gstatic.com/firebasejs/10.12.2/";
const firebaseConfig = {
  apiKey: "AIzaSyC2j-keohRRLs8dnQk6hQXGT9eItJXmzik",
  authDomain: "personal-75acf.firebaseapp.com",
  projectId: "personal-75acf",
  storageBucket: "personal-75acf.firebasestorage.app",
  messagingSenderId: "12344295289",
  appId: "1:12344295289:web:5b54150483457bb94439a8",
};
const VAPID_KEY = "BBAeJ9V9CTbcTl3AYxrgkdhqwP3SM7l55cJ-TdnDuH2WG11sF5ROXub4S5ZGS7Ys59P5e-ZbdM8_HqGssgGNYBQ";
// La app vive en dos direcciones con los mismos datos: GitHub Pages y Firebase Hosting.
// En la app de inicio del iPhone, Google solo deja entrar en la de Firebase (es el mismo sitio que su pantalla de inicio de sesión).
const ON_GH = /\.github\.io$/.test(location.hostname);
const FB_APP_URL = "https://personal-75acf.firebaseapp.com/oficina/";
const PLANES_URL = ON_GH ? "../planes/" : "https://eliaflores.github.io/Personal/planes/";
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = () => !!(window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const needsMove = () => IS_IOS && isStandalone() && ON_GH;

/* ---------- Iconos (trazo fino) ---------- */
const P = {
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  todo: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1.5S9 9 12 9zm0 0c2-4 6-4 6-1.5S15 9 12 9z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevL: '<path d="M15 6l-6 6 6 6"/>',
  chevR: '<path d="M9 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  out: '<path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  repeat: '<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 0 1-13.7 5.7L4 15.4M4 20v-4.6h4.6"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  note: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h3"/>',
  steps: '<path d="M5 6h3M5 12h3M5 18h3M11 6h8M11 12h8M11 18h8"/>',
  heart: '<path d="M12 20s-7-4.4-9-8.8A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 9 4.2C19 15.6 12 20 12 20z"/>',
};
const I = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || ""}</svg>`;
const GOOGLE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>`;

/* ---------- Categorías y colores ---------- */
const CATS = {
  trabajo: { l: "Trabajo", c: "#2F6FDB" },
  personal: { l: "Personal", c: "#7B4FD6" },
  pareja: { l: "Pareja", c: "#E8762D" },
};
const CAT_KEYS = ["trabajo", "personal", "pareja"];
const DONE_COLOR = "#2E9A5E";   // lo que ya quedó listo se ve en verde
const CANCEL_COLOR = "#D12F2F";   // lo que se canceló se ve tachado y en rojo
const catColor = (k) => (CATS[k] || CATS.trabajo).c;
const catLabel = (k) => (k === "pareja" ? partnerName() : (CATS[k] || CATS.trabajo).l);
const PALETTE = ["#E3B21E", "#3E82E0", "#36A267", "#E07B39", "#9B6BE0", "#E05A8A", "#2FA6A0", "#D9534F", "#8C8C8C"];
const VIVID = {
  "#ffe58a": "#E3B21E", "#afd9ff": "#3E82E0", "#c2eba8": "#36A267", "#ffb8cb": "#E05A8A", "#ffca94": "#E07B39", "#dccbff": "#9B6BE0",
  "#bfe3d6": "#2FA6A0", "#f2c6cf": "#E05A8A", "#d6d0c2": "#8C8C8C",
};
const okHex = (c) => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c);
const vivid = (c, fb = "#8C8C8C") => (okHex(c) ? VIVID[c.toLowerCase()] || c : fb);

/* ---------- Catálogos ---------- */
const DEFAULT_AREAS = [
  { k: "general", l: "General", c: "#E3B21E", space: "trabajo" }, { k: "compras", l: "Compras", c: "#3E82E0", space: "trabajo" }, { k: "juntas", l: "Juntas", c: "#36A267", space: "trabajo" },
  { k: "casa", l: "Casa", c: "#2FA6A0", space: "personal" }, { k: "pagos", l: "Pagos", c: "#E07B39", space: "personal" }, { k: "salud", l: "Salud", c: "#E05A8A", space: "personal" },
];
const REMINDERS = [{ k: "15m", l: "15 min antes" }, { k: "30m", l: "30 min antes" }, { k: "1h", l: "1 hora antes" }, { k: "1d", l: "1 día antes" }];
const DEFAULT_REMIND = ["30m"];
const REPEATS = [{ k: "no", l: "No se repite" }, { k: "laborables", l: "Entre semana" }, { k: "semanal", l: "Cada semana" }, { k: "mensual", l: "Cada mes" }, { k: "anual", l: "Cada año" }];
const DURS = [15, 30, 45, 60, 90, 120, 180, 240];

/* ---------- Utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = (u) => { u = String(u || "").trim(); if (!u) return ""; if (!/^https?:\/\//i.test(u)) u = "https://" + u; try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch (e) { return ""; } };
const pad2 = (n) => String(n).padStart(2, "0");
const isoOf = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const todayISO = () => isoOf(new Date());
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const parse = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (iso, n) => { const d = parse(iso); d.setDate(d.getDate() + n); return isoOf(d); };
const addMonths = (ym, n) => { const [y, m] = ym.split("-").map(Number); const d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; };
const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const weekStart = (iso) => { const d = parse(iso); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return isoOf(d); };
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DIAS3 = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const DIAS1 = ["D", "L", "M", "M", "J", "V", "S"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MES3 = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "");
const fLong = (iso) => { const d = parse(iso); return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? " de " + d.getFullYear() : ""}`; };
const fMed = (iso) => { const d = parse(iso); return `${DIAS3[d.getDay()]} ${d.getDate()} ${MES3[d.getMonth()]}`; };
const fShort = (iso) => `${parse(iso).getDate()} ${MES3[parse(iso).getMonth()]}`;
const toMin = (t) => { if (!t || !/^\d{1,2}:\d{2}$/.test(t)) return null; const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fTime = (t) => { const m = toMin(t); if (m == null) return ""; const h = Math.floor(m / 60), mi = m % 60; return `${h % 12 || 12}:${pad2(mi)} ${h < 12 ? "am" : "pm"}`; };
const fTimeS = (t) => { const m = toMin(t); if (m == null) return ""; const h = Math.floor(m / 60), mi = m % 60; return `${h % 12 || 12}${mi ? ":" + pad2(mi) : ""}${h < 12 ? "am" : "pm"}`; };
const fmtMin = (m) => `${pad2(Math.floor(m / 60))}:${pad2(m % 60)}`;
const fDur = (m) => (!m ? "" : m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60}` : `${m / 60} h`);
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const hashStr = (t) => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return h >>> 0; };
const newId = () => { const a = crypto.getRandomValues(new Uint8Array(14)); return Array.from(a, (b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join(""); };
const deviceTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Mexico_City"; } catch (e) { return "America/Mexico_City"; } };
function localStore(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
const ago = (ms) => { if (!ms) return ""; const s = (Date.now() - ms) / 1000; if (s < 90) return "hace un momento"; if (s < 3600) return `hace ${Math.round(s / 60)} min`; if (s < 86400) return `hace ${Math.round(s / 3600)} h`; return `el ${fMed(isoOf(new Date(ms)))}`; };
const firstName = (s) => String(s || "").trim().split(/\s+/)[0] || "";
const plain = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/* ---------- Repeticiones (igual que en oficina-avisos/logica.js) ---------- */
// "Cada semana" puede ser en varios días (dias: [4, 6] = jueves y sábado; 0 = domingo). Si no dice, el día en que empieza.
// exdates: fechas que se quitaron de la serie ("solo este día").
const dow = (iso) => parse(iso).getDay();
const weekDays = (e) => { const ds = Array.isArray(e.dias) ? e.dias.map(Number).filter((n) => n >= 0 && n <= 6) : []; return ds.length ? ds : [dow(e.date)]; };
const exOf = (e) => (e && (e.repeat || "no") !== "no" && Array.isArray(e.exdates) ? e.exdates : []);
function nextStart(e, from) {
  let d = nextRaw(e, from);
  const ex = exOf(e);
  for (let k = 0; d && ex.length && ex.includes(d) && k < 500; k++) d = nextRaw(e, addDays(d, 1));
  return d;
}
function nextRaw(e, from) {
  if (!e || !ISO.test(e.date || "")) return null;
  const rep = e.repeat || "no";
  const firstOf = (d, ok) => { for (let k = 0; k < 7; k++) { if (ok(dow(d))) return d; d = addDays(d, 1); } return null; };
  if (rep === "semanal") { const ds = weekDays(e); return firstOf(from < e.date ? e.date : from, (w) => ds.includes(w)); }
  if (from <= e.date) return rep === "laborables" ? firstOf(e.date, (w) => w >= 1 && w <= 5) : e.date;
  if (rep === "no") return null;
  if (rep === "laborables") return firstOf(from, (w) => w >= 1 && w <= 5);
  const [, m, d] = e.date.split("-").map(Number);
  let [Y, M] = from.split("-").map(Number);
  for (let k = 0; k < 60; k++) {
    const mm = rep === "anual" ? m : M;
    const cand = new Date(Y, mm - 1, d);
    if (cand.getMonth() === mm - 1) { const iso = isoOf(cand); if (iso >= from) return iso; }
    if (rep === "anual") Y++; else { M++; if (M > 12) { M = 1; Y++; } }
  }
  return null;
}
function occursOn(e, iso) {
  if (!e || !ISO.test(e.date || "") || iso < e.date) return false;
  const rep = e.repeat || "no";
  if (rep === "no") return iso <= (e.endDate && e.endDate > e.date ? e.endDate : e.date);
  return nextStart(e, iso) === iso;
}
function cumpleDate(c, year) {
  const m = Number(c && c.mes), d = Number(c && c.dia);
  if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null;
  return `${year}-${pad2(m)}-${pad2(Math.min(d, new Date(year, m, 0).getDate()))}`;
}
const cumpleOn = (c, iso) => cumpleDate(c, Number(iso.slice(0, 4))) === iso;
const cumpleNext = (c, from) => { const y = Number(from.slice(0, 4)); const a = cumpleDate(c, y); return a && a >= from ? a : cumpleDate(c, y + 1); };
const cumpleAge = (c, iso) => { const y = Number(c && c.anio); return y > 1900 && y <= Number(iso.slice(0, 4)) ? Number(iso.slice(0, 4)) - y : null; };
// Duración en minutos de una actividad (guardada, o calculada con la hora de fin).
const isRepeat = (e) => (e.repeat || "no") !== "no";
// ¿Ya quedó lista? En las que se repiten se marca cada día por separado (hechos: ["2026-12-08", …]).
const evDone = (e, occ) => (isRepeat(e) ? Array.isArray(e.hechos) && e.hechos.includes(occ) : !!e.done);
// ¿Se canceló? (una junta que ya no va). En las que se repiten se cancela cada día por separado (canceladas: [fechas]).
const evCancel = (e, occ) => (isRepeat(e) ? Array.isArray(e.canceladas) && e.canceladas.includes(occ) : !!e.cancelada);
const evDur = (e) => (Number(e.dur) > 0 ? Number(e.dur) : toMin(e.endTime) > toMin(e.time) ? toMin(e.endTime) - toMin(e.time) : null);

/* ---------- Estado ---------- */
const readSet = (k, def) => { try { const v = JSON.parse(localStore(k) || "null"); return new Set(Array.isArray(v) ? v : def); } catch (e) { return new Set(def); } };
const S = {
  authReady: false, user: null, demo: false, error: "",
  prof: null, events: [], todos: [], cumples: [], ext: {},
  pareja: [], couple: null, parejaState: "cargando",   // cargando | ok | sin | error
  sel: todayISO(), month: todayISO().slice(0, 7), calView: localStore("oficina.calView") || "mes",
  show: readSet("agenda.ver", CAT_KEYS),                    // categorías que se ven en el calendario
  extras: readSet("agenda.extras", ["todo", "cumple"]), // también en el calendario
  todoF: "abiertos", todoCat: "todos", todoArea: "", quickCat: "trabajo",
};
let fb = null, unsubs = [], pendingOpen = null;

const spaceOf = (x) => (x && x.space === "personal" ? "personal" : "trabajo");
// De los espacios de Nuestros Planes donde estás, el bueno: el de dos personas y, si hay varios, el más viejo.
const bestSpace = (docs) => docs.slice().sort((a, b) => ((b.data().members || []).length - (a.data().members || []).length) || ((a.data().createdAt || 0) - (b.data().createdAt || 0)))[0];
function partnerName() {
  const c = S.couple;
  if (!c) return CATS.pareja.l;
  const other = (c.members || []).find((u) => u !== me());
  return firstName((c.names || {})[other]) || CATS.pareja.l;
}
const allAreas = () => {
  const list = (Array.isArray(S.prof?.areas) && S.prof.areas.length ? S.prof.areas : DEFAULT_AREAS.filter((a) => a.space === "trabajo")).filter((a) => a && a.k && a.l);
  const fixed = list.map((a) => ({ ...a, space: spaceOf(a), c: vivid(a.c) }));
  return fixed.some((a) => a.space === "personal") ? fixed : [...fixed, ...DEFAULT_AREAS.filter((a) => a.space === "personal")];
};
const areas = (space) => allAreas().filter((a) => !space || a.space === space);
const area = (k) => allAreas().find((a) => a.k === k) || null;
const cals = () => (Array.isArray(S.prof?.cals) ? S.prof.cals : []).filter((c) => c && c.id);
const notionOn = () => !!(S.prof?.notion?.db && S.prof.notion.on !== false);
// Categoría de algo que viene de afuera: lo de Notion trae la suya (columna Calendario); lo demás, la de su calendario.
const extCat = (v, meta) => (v && (v.cat === "trabajo" || v.cat === "personal") ? v.cat : meta.cat);
function extMeta(k) {
  if (k === "notion") return notionOn() ? { name: "Notion", kind: "Notion", cat: S.prof.notion.cat === "trabajo" ? "trabajo" : "personal" } : null;
  const c = cals().find((x) => x.id === k);
  return c && c.on !== false ? { name: c.name || "Calendario", kind: /google/i.test(c.url || "") ? "Google" : /icloud/i.test(c.url || "") ? "Apple" : "Calendario", cat: spaceOf(c) } : null;
}
// Actividades: las mías (oficina/{uid}/eventos) y las de pareja (planes/{espacio}/eventos).
const evSource = (src) => (src === "pareja" ? S.pareja : S.events);
const findEv = (src, id) => evSource(src).find((e) => e.id === id) || null;
const evCat = (src, e) => (src === "pareja" ? "pareja" : spaceOf(e));

/* ---------- Qué hay cada día ---------- */
const byTime = (a, b) => (a.allDay === b.allDay ? (toMin(a.time) ?? -1) - (toMin(b.time) ?? -1) || String(a.title).localeCompare(String(b.title)) : a.allDay ? -1 : 1);
// cats: qué categorías (por omisión, las del filtro). extras: también pendientes y cumpleaños.
function dayItems(iso, { cats = S.show, extras = S.extras } = {}) {
  const out = [];
  for (const src of ["mio", "pareja"]) {
    for (const e of evSource(src)) {
      const cat = evCat(src, e);
      if (!cats.has(cat)) continue;
      if (occursOn(e, iso)) {
        const multi = !isRepeat(e) && e.endDate && e.endDate > e.date;
        const timed = !e.allDay && toMin(e.time) != null && !multi;
        // info: "solo para saber" (sale en el calendario pero no es algo por hacer: no lleva palomita)
        const occ = isRepeat(e) ? iso : e.date, cancel = evCancel(e, occ), info = !!e.info, done = !cancel && !info && evDone(e, occ);
        out.push({ kind: "ev", src, id: e.id, cat, occ, done, cancel, info, color: cancel ? CANCEL_COLOR : done ? DONE_COLOR : catColor(cat), span: multi ? { s: e.date, e: e.endDate } : null,
          title: e.title || "Actividad", time: timed ? e.time : "", dur: timed ? evDur(e) : null, allDay: !timed, place: e.place, repeat: e.repeat, nFases: (e.fases || []).length, nHechas: (e.fases || []).filter((f) => f.done).length });
      }
      for (const f of Array.isArray(e.fases) ? e.fases : []) {
        if (f && f.date === iso) out.push({ kind: "fase", src, id: e.id, fid: f.id, cat, color: f.done ? DONE_COLOR : catColor(cat), title: f.t || "Fase", parent: e.title || "Actividad", evDate: isRepeat(e) ? nextStart(e, iso) || e.date : e.date, time: f.time || "", dur: Number(f.dur) || null, allDay: !f.time, done: !!f.done });
      }
    }
  }
  for (const [k, x] of Object.entries(S.ext)) {
    const meta = extMeta(k);
    if (!meta) continue;
    for (const v of x.events || []) {
      if (!(v.date === iso || (v.endDate && v.date <= iso && iso <= v.endDate))) continue;
      const cat = extCat(v, meta);
      if (!cats.has(cat)) continue;
      const first = v.date === iso, multi = !!(v.endDate && v.endDate > v.date), timed = !v.allDay && first && !multi;
      const d = timed && toMin(v.endTime) > toMin(v.time) ? toMin(v.endTime) - toMin(v.time) : null;
      out.push({ kind: "ext", src: k, id: v.id, cat, color: catColor(cat), span: multi ? { s: v.date, e: v.endDate } : null, title: v.title, time: timed ? v.time : "", dur: d, allDay: !timed, place: v.place, srcKind: meta.kind });
    }
  }
  if (extras.has("todo")) for (const t of S.todos) if (!t.done && t.due === iso && cats.has(spaceOf(t))) out.push({ kind: "todo", id: t.id, cat: spaceOf(t), color: catColor(spaceOf(t)), title: t.t, time: t.time || "", allDay: !t.time });
  if (extras.has("cumple") && cats.has("personal")) for (const c of S.cumples) if (cumpleOn(c, iso)) { const age = cumpleAge(c, iso); out.push({ kind: "cumple", id: c.id, cat: "personal", color: catColor("personal"), title: `Cumpleaños de ${c.name}${age ? ` (${age})` : ""}`, allDay: true }); }
  return out.sort(byTime);
}

/* ---------- Orden y etiquetas ---------- */
function sortTodos(list) {
  const t = todayISO(), grp = (x) => (x.due ? (x.due < t ? 0 : x.due === t ? 1 : 2) : 3);
  return list.slice().sort((a, b) => grp(a) - grp(b) || (b.urgente ? 1 : 0) - (a.urgente ? 1 : 0) || String(a.due || "").localeCompare(String(b.due || "")) || (toMin(a.time) ?? 9999) - (toMin(b.time) ?? 9999) || (a.createdAt || 0) - (b.createdAt || 0));
}
function dueInfo(iso, time) {
  if (!iso) return { t: "", c: "" };
  const d = diffDays(todayISO(), iso), tm = time ? " · " + fTimeS(time) : "";
  if (d < 0) return { t: d === -1 ? "Ayer" : `Hace ${-d} días`, c: "late" };
  if (d === 0) return { t: "Hoy" + tm, c: "today" };
  if (d === 1) return { t: "Mañana" + tm, c: "" };
  if (d < 7) return { t: cap(DIAS3[parse(iso).getDay()]) + tm, c: "" };
  return { t: fShort(iso) + tm, c: "" };
}
function cumpleWhen(c, from = todayISO()) {
  const next = cumpleNext(c, from); if (!next) return { next: null, t: "", d: 9999 };
  const d = diffDays(from, next);
  return { next, d, t: d === 0 ? "Hoy" : d === 1 ? "Mañana" : d < 31 ? `En ${d} días` : fShort(next) };
}

/* ---------- Firebase ---------- */
async function loadFirebase() {
  if (fb) return fb;
  const [A, U, F] = await Promise.all([import(FB + "firebase-app.js"), import(FB + "firebase-auth.js"), import(FB + "firebase-firestore.js")]);
  const fapp = A.initializeApp(firebaseConfig, "oficina");
  const auth = U.getAuth(fapp);
  let db;
  try { db = F.initializeFirestore(fapp, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) }); }
  catch (e) { db = F.initializeFirestore(fapp, {}); }
  fb = { app: fapp, auth, db, U, F };
  return fb;
}
const me = () => S.user?.uid || (S.demo ? "demo" : "");
const colRef = (c) => fb.F.collection(fb.db, "oficina", me(), c);
const docRef = (c, id) => fb.F.doc(fb.db, "oficina", me(), c, id);
const profRef = () => fb.F.doc(fb.db, "oficina", me());
const LISTS = { eventos: "events", pendientes: "todos", cumples: "cumples" };
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
function writeErr(e) { console.error(e); toast(e && e.code === "permission-denied" ? "Firebase no dio permiso: faltan las reglas nuevas." : "No se pudo guardar. Revisa tu internet."); }
// Guarda sin esperar a internet: Firestore lo sube cuando haya conexión.
function put(col, id, data) {
  const now = Date.now(), isNew = !id;
  id = id || newId();
  const rec = clean({ ...data, updatedAt: now, ...(isNew ? { createdAt: now } : {}) });
  if (S.demo) {
    const list = S[LISTS[col]], i = list.findIndex((x) => x.id === id);
    if (i >= 0) list[i] = { ...list[i], ...rec }; else list.push({ id, ...rec });
    demoSave(); schedule();
    return id;
  }
  fb.F.setDoc(docRef(col, id), rec, { merge: true }).catch(writeErr);
  return id;
}
function del(col, id) {
  if (S.demo) { S[LISTS[col]] = S[LISTS[col]].filter((x) => x.id !== id); demoSave(); schedule(); return; }
  const e = col === "eventos" && S.events.find((x) => x.id === id);
  if (e && e.notionId) fb.F.setDoc(docRef("borrados", id), { notionId: e.notionId, at: Date.now() }).catch(() => {});
  fb.F.deleteDoc(docRef(col, id)).catch(writeErr);
}
// Calendario de pareja: se escribe directo en Nuestros Planes (con los mismos campos que usa esa app).
function putPareja(id, data) {
  const now = Date.now();
  const rec = clean({ ...data, updatedAt: now });
  if (S.demo) {
    const i = S.pareja.findIndex((x) => x.id === id);
    let nid = id;
    if (id && i >= 0) S.pareja[i] = { ...S.pareja[i], ...rec }; else S.pareja.push({ id: (nid = newId()), type: "plan", createdBy: "demo", createdAt: now, ...rec });
    demoSave(); schedule(); return nid;
  }
  if (!S.couple) { toast("No encontré tu espacio de Nuestros Planes"); return null; }
  const { F, db } = fb;
  if (id) { F.updateDoc(F.doc(db, "planes", S.couple.id, "eventos", id), rec).catch(writeErr); return id; }
  const ref = F.doc(F.collection(db, "planes", S.couple.id, "eventos"));
  F.setDoc(ref, { type: "plan", planId: null, ...rec, createdBy: me(), createdAt: now }).catch(writeErr);
  return ref.id;
}
function delPareja(id) {
  if (S.demo) { S.pareja = S.pareja.filter((x) => x.id !== id); demoSave(); schedule(); return; }
  if (!S.couple) return;
  fb.F.deleteDoc(fb.F.doc(fb.db, "planes", S.couple.id, "eventos", id)).catch(writeErr);
}
const saveEv = (src, id, data) => (src === "pareja" ? putPareja(id, data) : put("eventos", id, data));
function deepMerge(t, s) { for (const [k, v] of Object.entries(s)) { if (v && typeof v === "object" && !Array.isArray(v) && t[k] && typeof t[k] === "object" && !Array.isArray(t[k])) deepMerge(t[k], v); else t[k] = v; } return t; }
function putProf(patch) {
  if (S.demo) { deepMerge(S.prof, patch); demoSave(); schedule(); return; }
  fb.F.setDoc(profRef(), patch, { merge: true }).catch(writeErr);
}
function stopAll() { unsubs.forEach((u) => { try { u(); } catch (e) {} }); unsubs = []; }
function listen() {
  const { F, db } = fb;
  const fail = (e) => {
    console.error(e);
    S.error = e && e.code === "permission-denied"
      ? "Firebase no dio permiso. En la consola de Firebase → Firestore Database → Rules pega las reglas nuevas (deben incluir “oficina”) y dale Publicar."
      : "No se pudo conectar. Revisa tu internet.";
    render();
  };
  unsubs.push(F.onSnapshot(profRef(), (snap) => {
    if (!snap.exists()) { createProfile(); return; }
    S.prof = snap.data();
    if (S.prof.tz !== deviceTz() && !S._tzFixed) { S._tzFixed = true; putProf({ tz: deviceTz() }); }
    schedule();
  }, fail));
  const sub = (c, set) => unsubs.push(F.onSnapshot(colRef(c), (q) => { set(q.docs.map((d) => ({ id: d.id, ...d.data() }))); schedule(); }, fail));
  sub("eventos", (v) => (S.events = v));
  sub("pendientes", (v) => (S.todos = v));
  sub("cumples", (v) => (S.cumples = v));
  unsubs.push(F.onSnapshot(colRef("externos"), (q) => { S.ext = Object.fromEntries(q.docs.map((d) => [d.id, d.data()])); schedule(); }, () => {}));
  // Avisos: dónde están activados y cuándo revisó el robot por última vez (se ve en Ajustes).
  unsubs.push(F.onSnapshot(colRef("avisos"), (q) => { S.pushDevs = q.docs.map((d) => ({ id: d.id, ...d.data() })); schedule(); }, () => {}));
  unsubs.push(F.onSnapshot(docRef("estado", "avisos"), (d) => { S.robot = d.exists() ? d.data() : {}; schedule(); }, () => {}));
  // Calendario de pareja: el espacio de Nuestros Planes donde estás. Si por error hay más de uno (por ejemplo, uno que
  // se creó sola cuando Planes abrió sin internet), se queda con el de dos personas. Se escucha en vivo, así que una
  // respuesta vacía que sale de la memoria del cel no cuenta: espera a lo que diga el servidor.
  let parSub = null;
  unsubs.push(() => parSub && parSub.off());
  unsubs.push(F.onSnapshot(F.query(F.collection(db, "planes"), F.where("members", "array-contains", me()), F.limit(10)), (q) => {
    if (q.empty) {
      if (q.metadata && q.metadata.fromCache) return;
      if (parSub) { parSub.off(); parSub = null; }
      Object.assign(S, { couple: null, pareja: [], parejaState: "sin" }); schedule(); return;
    }
    const d = bestSpace(q.docs);
    S.couple = { id: d.id, ...d.data() };
    if (parSub && parSub.id === d.id) { schedule(); return; }
    if (parSub) parSub.off();
    parSub = { id: d.id, off: F.onSnapshot(F.collection(db, "planes", d.id, "eventos"), (qs) => { S.pareja = qs.docs.map((x) => ({ id: x.id, ...x.data() })); S.parejaState = "ok"; schedule(); },
      (e) => { console.warn(e); S.parejaState = "error"; schedule(); }) };
  }, (e) => { console.warn(e); S.parejaState = "error"; schedule(); }));
}
function newProfile() {
  return { name: firstName(S.user?.displayName), tz: deviceTz(), areas: DEFAULT_AREAS, cals: [], notion: { db: "", on: false }, feed: { on: false },
    avisos: { resumen: true, hora: "08:00", dias: [1, 2, 3, 4, 5], eventos: true, pendientes: true, cumples: true }, createdAt: Date.now() };
}
function createProfile() { fb.F.setDoc(profRef(), newProfile(), { merge: true }).catch((e) => { S.error = e && e.code === "permission-denied" ? "Firebase no dio permiso. Faltan las reglas nuevas de Firestore (con “oficina”)." : "No se pudo crear tu agenda."; render(); }); }
let raf = 0;
function schedule() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; render(); }); }

/* ---------- Modo demo (sin cuenta: todo se queda en este dispositivo) ---------- */
const DEMO_KEY = "agenda.demo2";
function demoData() {
  const t = todayISO(), d = (n) => addDays(t, n), ws = weekStart(t), now = Date.now(), id = () => newId();
  const mm = Number(t.slice(5, 7)), dd = Number(t.slice(8, 10));
  return {
    prof: { ...newProfile(), name: "", areas: [...DEFAULT_AREAS, { k: "ti", l: "Sistemas", c: "#9B6BE0", space: "trabajo" }],
      cals: [{ id: "cdemo", name: "Personal (Google)", url: "https://calendar.google.com/calendar/ical/demo/basic.ics", on: true, space: "personal" }],
      notion: { db: "https://www.notion.so/demo-0123456789abcdef0123456789abcdef", on: true },
      calStatus: { cdemo: { ok: true, at: now - 6 * 60000, n: 2 } }, notionStatus: { ok: true, at: now - 9 * 60000, traidos: 1 } },
    events: [
      { id: id(), title: "Daily con el equipo", date: ws, time: "09:00", dur: 15, repeat: "laborables", place: "Meet", link: "https://meet.google.com/", remind: ["15m"], hechos: [t] },
      { id: id(), title: "Junta semanal de compras", date: addDays(ws, 1), time: "11:00", dur: 60, repeat: "semanal", place: "Sala 2", canceladas: [addDays(ws, 8)] },
      { id: id(), title: "Revisión de presupuesto", date: t, time: "12:30", dur: 60, place: "Sala de juntas 3", note: "Llevar el comparativo de cotizaciones.", remind: ["30m", "1d"], done: true },
      { id: id(), title: "Congreso de compras", date: d(4), endDate: d(8), allDay: true, place: "Monterrey", remind: ["1d"], info: true },
      { id: id(), title: "Cierre de año", date: d(2), time: "10:00", dur: 120, remind: ["1d"], fasesN: 3, fases: [
        { id: "f1", t: "Juntar facturas", date: d(3), time: "10:00", dur: 60 }, { id: "f2", t: "Conciliar cuentas", date: d(6), time: "11:00", dur: 120 }, { id: "f3", t: "Mandar reporte final", date: d(9), done: false }] },
      { id: id(), title: "Comida con dirección", date: d(4), time: "14:30", dur: 90, place: "La Fonda" },
      { id: id(), title: "Clase de yoga", date: ws, time: "19:00", dur: 60, repeat: "semanal", space: "personal" },
      { id: id(), title: "Pilates", date: ws, time: "08:00", dur: 60, repeat: "semanal", dias: [4, 6], space: "personal", place: "Estudio" },
      { id: id(), title: "Dentista", date: d(1), time: "17:00", dur: 45, space: "personal", place: "Consultorio" },
      { id: id(), title: "Mudanza al depa nuevo", date: d(10), allDay: true, space: "personal", remind: ["1d"], fasesN: 3, fases: [
        { id: "m1", t: "Empacar la cocina", date: d(5), time: "10:00", dur: 180, done: true }, { id: "m2", t: "Contratar camión", date: d(7) }, { id: "m3", t: "Limpieza final", date: d(11), time: "09:00", dur: 120 }] },
    ],
    pareja: [
      { id: id(), title: "Cena de aniversario", type: "aniversario", date: d(3), time: "20:00", endTime: "22:00", place: "Rosetta", createdBy: "otra", remind: ["1d"] },
      { id: id(), title: "Fin de semana en Valle", type: "viaje", date: d(12), endDate: d(13), allDay: true, createdBy: "demo" },
      { id: id(), title: "Cine", type: "plan", date: d(-2), time: "18:00", endTime: "20:30", createdBy: "otra" },
    ],
    todos: [
      { id: id(), t: "Mandar reporte de gastos a contabilidad", due: t, time: "16:00", urgente: true, area: "general", createdAt: now - 5e6 },
      { id: id(), t: "Firmar vacaciones de Ana", due: d(1), area: "general", createdAt: now - 3e6 },
      { id: id(), t: "Preparar presentación del trimestre", area: "juntas", createdAt: now - 1e6 },
      { id: id(), t: "Pagar la luz", due: t, area: "pagos", space: "personal", createdAt: now - 6e6 },
      { id: id(), t: "Comprar regalo de cumpleaños", due: d(4), space: "personal", createdAt: now - 4e5 },
    ],
    cumples: [
      { id: id(), name: "Ana", dia: dd, mes: mm, anio: 1995 },
      { id: id(), name: "Mamá", dia: Math.min(dd + 13, 28), mes: mm, anio: 1966 },
      { id: id(), name: "Luis", dia: 21, mes: (mm % 12) + 1, anio: 1994 },
    ],
    ext: { cdemo: { events: [{ id: "x3", title: "Gym", date: t, time: "19:30", endTime: "20:30" }, { id: "x4", title: "Gym", date: d(2), time: "19:30", endTime: "20:30" }] },
      notion: { events: [{ id: "n1", title: "Revisión de OKRs", date: d(1), time: "16:00", endTime: "17:00", allDay: false, url: "https://www.notion.so/", cat: "trabajo" },
        { id: "n2", title: "Desayuno con Caro", date: d(2), time: "09:30", endTime: "10:30", allDay: false, url: "https://www.notion.so/", cat: "personal" }] } },
  };
}
function demoSave() { if (S.demo) localStore(DEMO_KEY, JSON.stringify({ prof: S.prof, events: S.events, pareja: S.pareja, todos: S.todos, cumples: S.cumples, ext: S.ext })); }
function startDemo() {
  let data = null;
  try { data = JSON.parse(localStore(DEMO_KEY) || "null"); } catch (e) {}
  if (!data || !data.prof) data = demoData();
  Object.assign(S, { demo: true, user: null, prof: data.prof, events: data.events || [], pareja: data.pareja || [], couple: { id: "demo", members: ["demo", "otra"], names: {} }, parejaState: "ok",
    todos: data.todos || [], cumples: data.cumples || [], ext: data.ext || {}, error: "" });
  localStore("oficina.modo", "demo");
  render();
}
function endDemo() { localStore("oficina.modo", null); localStore(DEMO_KEY, null); location.href = location.pathname; }

/* ---------- Rutas ---------- */
const TABS = [
  { k: "calendario", l: "Calendario", i: "cal", add: () => openEvent(null, { date: S.sel }) },
  { k: "pendientes", l: "Pendientes", i: "todo", add: () => openTodo(null, { space: S.todoCat === "personal" ? "personal" : "trabajo" }), count: () => S.todos.filter((t) => !t.done).length },
  { k: "cumples", l: "Cumpleaños", short: "Cumples", i: "gift", add: () => openCumple() },
  { k: "ajustes", l: "Ajustes", i: "gear" },
];
function route() {
  const [v, arg, arg2] = decodeURIComponent(location.hash.slice(1)).split("/");
  if (v === "evento") return { v: "calendario", open: "evento", id: arg };
  if (v === "pendiente") return { v: "pendientes", open: "pendiente", id: arg };
  // Links de las versiones de antes (avisos ya enviados): #inicio, #trabajo/…, #personal/…
  if (v === "trabajo" || v === "personal") return { v: arg === "pendientes" ? "pendientes" : arg === "cumples" ? "cumples" : "calendario" };
  return { v: TABS.some((t) => t.k === v) ? v : "calendario" };
}
const go = (h) => { if (location.hash !== "#" + h) location.hash = h; else render(); };

/* ---------- Pintar ---------- */
// Si algo truena al pintar, se ve el error y cómo repararlo (en vez de una pantalla que no abre).
function render() {
  if (drag && drag.on) { drag.pending = true; return; }
  try { renderApp(); }
  catch (e) {
    console.error(e);
    window.__agendaVivo = true;
    app.innerHTML = `<div class="signin"><div class="err-card"><h2>Algo no salió</h2><p>Hubo un error al mostrar tu agenda. Lo que tienes guardado está bien.</p>
      <p class="err-det">${esc(String((e && e.message) || e))}</p>
      <div class="acts"><button class="btn btn-ink" onclick="__agendaReparar()">Reparar y abrir</button><button class="btn" onclick="location.reload()">Reintentar</button></div></div></div>`;
  }
}
function renderApp() {
  if (S.error) return renderError();
  if (!S.demo && !S.authReady) return;
  if (!S.demo && !S.user) return renderSignIn();
  if (!S.prof) { if (!window.__agendaAtorada) app.innerHTML = `<div class="loading">Abriendo tu agenda…</div>`; return; }
  const r = route(), tab = TABS.find((t) => t.k === r.v) || TABS[0];
  const a = document.activeElement, keep = a && app.contains(a) && a.id ? { id: a.id, v: a.value, s: a.selectionStart, e: a.selectionEnd } : null;
  const content = { calendario: viewCalendario, pendientes: viewTodos, cumples: viewCumples, ajustes: viewAjustes }[tab.k]();
  app.innerHTML = shell(tab, content);
  window.__agendaVivo = true;
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.value = keep.v; el.focus(); try { el.setSelectionRange(keep.s, keep.e); } catch (e) {} } }
  document.title = tab.k === "calendario" ? "Mi Agenda" : `${tab.l} · Mi Agenda`;
  if (r.open && r.id && !pendingOpen) pendingOpen = r;
  if (pendingOpen) tryPendingOpen();
}
function tryPendingOpen() {
  const r = pendingOpen;
  let found = null, src = "mio";
  if (r.open === "evento") {
    if (r.id.startsWith("pareja-")) { src = "pareja"; found = findEv("pareja", r.id.slice(7)); }
    else found = findEv("mio", r.id);
  } else if (r.open === "pendiente") found = S.todos.find((t) => t.id === r.id);
  if (!found) { if (S.demo || (S._loadedAt && Date.now() - S._loadedAt > 5000)) pendingOpen = null; return; }
  pendingOpen = null;
  history.replaceState(null, "", "#" + r.v);
  if (r.open === "evento") { S.sel = nextStart(found, todayISO()) || found.date; S.month = S.sel.slice(0, 7); render(); openEventDetail(src, found.id, S.sel); }
  else if (r.open === "pendiente") { render(); openTodo(found.id); }
}
function avatarHtml() {
  const ph = S.user?.photoURL, n = S.prof?.name || S.user?.displayName || (S.demo ? "Demo" : "");
  return ph ? `<img src="${esc(ph)}" alt="" referrerpolicy="no-referrer">` : esc((n[0] || "?").toUpperCase());
}
function shell(tab, content) {
  const t = todayISO();
  const nav = TABS.map((x) => `<a href="#${x.k}" ${x.k === tab.k ? 'aria-current="page"' : ""}>${I(x.i)}<span>${esc(x.short || x.l)}</span></a>`).join("");
  const navTop = TABS.map((x) => `<a href="#${x.k}" ${x.k === tab.k ? 'aria-current="page"' : ""}>${esc(x.l)}</a>`).join("");
  return `<header class="top"><div class="top-in">
      <a class="brand" href="#calendario">Mi Agenda</a>
      <nav class="nav-top" aria-label="Secciones">${navTop}</nav>
      <div class="grow"></div>
      <span class="today"><span class="long">${esc(cap(fLong(t)))}</span><span class="short">${esc(cap(fMed(t)))}</span></span>
      <button class="avatar" data-go="ajustes" aria-label="Ajustes">${avatarHtml()}</button>
    </div></header>
    <main class="main">${S.demo ? `<div class="demo-note"><span>Estás viendo la demo: lo que cambies se queda solo en este dispositivo.</span><button class="btn btn-sm btn-ink" data-act="demo-exit">${GOOGLE}Entrar con Google</button></div>` : ""}${content}</main>
    <nav class="bottom" aria-label="Secciones">${nav}</nav>
    ${tab.add ? `<button class="fab" data-act="fab" aria-label="Agregar">${I("plus")}</button>` : ""}`;
}

/* ---------- Pedacitos ---------- */
// Qué abre cada cosa al tocarla.
const actAttrs = (x, iso) => (x.kind === "ev" || x.kind === "fase" ? `data-act="ev" data-src="${x.src}" data-id="${esc(x.id)}" data-date="${x.kind === "fase" ? x.evDate : x.occ || iso}"`
  : x.kind === "ext" ? `data-act="ext" data-src="${esc(x.src)}" data-id="${esc(x.id)}"` : x.kind === "todo" ? `data-act="todo" data-id="${esc(x.id)}"`
 : `data-act="cumple" data-id="${esc(x.id)}"`);
function itemRow(x, iso) {
  const t = todayISO(), nm = nowMin();
  const st = toMin(x.time), en = st != null ? st + (x.dur || 30) : null;
  const past = iso === t && st != null && en <= nm && !x.done && !x.cancel, now = iso === t && st != null && st <= nm && nm < en && !x.done && !x.cancel;
  const when = x.span ? `Del ${fShort(x.span.s)} al ${fShort(x.span.e)}` : x.allDay ? "Todo el día" : [fTime(x.time), x.dur ? fDur(x.dur) : ""].filter(Boolean).join(" · ");
  const meta = [x.cancel ? "Cancelada" : x.done ? "Listo" : "", x.kind === "fase" ? `Fase de ${x.parent}` : catLabel(x.cat), when, x.place, x.nFases ? `${x.nHechas}/${x.nFases} fases` : ""].filter(Boolean).join(" · ");
  const side = x.kind === "ext" ? esc(x.srcKind) : x.kind === "todo" ? "Pendiente" : x.kind === "cumple" ? I("gift") : x.kind === "fase" ? I("steps") : x.repeat && x.repeat !== "no" ? I("repeat") : "";
  const can = x.kind === "ev" || x.kind === "fase", soloVer = x.kind === "ev" && x.info && !x.cancel;
  const doneAct = x.kind === "ev" ? `data-act="ev-done" data-src="${x.src}" data-id="${esc(x.id)}" data-date="${x.occ}"` : `data-act="fase-quick" data-src="${x.src}" data-id="${esc(x.id)}" data-fid="${esc(x.fid)}"`;
  const cbHtml = !can ? "" : soloVer ? `<span class="cb-info" title="Solo para saber: no lleva palomita">${I("eye")}</span>` : x.cancel
    ? `<button class="cb no on" data-act="ev-cancel" data-src="${x.src}" data-id="${esc(x.id)}" data-date="${x.occ}" aria-label="Quitar la cancelación" title="Cancelada (toca para quitar)">${I("x")}</button>`
    : `<button class="cb ok ${x.done ? "on" : ""}" ${doneAct} aria-label="${x.done ? "Quitar el listo" : "Marcar como listo"}" title="${x.done ? "Listo (toca para quitar)" : "Marcar como listo"}">${I("check")}</button>`;
  return `<div class="itw ${can ? "chk" : ""}"><button class="it ${past ? "past" : ""} ${now ? "now" : ""} ${x.done ? "done" : ""} ${x.cancel ? "cancel" : ""}" ${actAttrs(x, iso)} style="--c:${x.color}">
    <span class="t">${x.allDay ? "—" : esc(fTimeS(x.time))}</span>
    <span class="x"><b><i class="sq"></i><span>${esc(x.title)}</span></b><small>${esc(meta)}</small></span>
    <span class="side">${side}</span></button>${cbHtml}</div>`;
}
function todoRow(t, { showCat = false } = {}) {
  const di = dueInfo(t.due, t.time), a = area(t.area);
  const meta = [showCat ? `<i class="dot" style="background:${catColor(spaceOf(t))}"></i>${esc(catLabel(spaceOf(t)))}` : "", a ? esc(a.l) : "", t.note ? "Con notas" : ""].filter(Boolean).join(" · ");
  return `<div class="todo ${t.done ? "done" : ""}">
    <button class="cb" data-act="todo-done" data-id="${esc(t.id)}" aria-label="${t.done ? "Marcar como pendiente" : "Marcar como hecho"}">${I("check")}</button>
    <button class="tx" data-act="todo" data-id="${esc(t.id)}"><b>${t.urgente && !t.done ? '<span class="urg">!</span>' : ""}${esc(t.t)}</b>${meta ? `<small>${meta}</small>` : ""}</button>
    <span class="due ${t.done ? "" : di.c}">${t.done ? "Hecho" : esc(di.t)}</span></div>`;
}

/* ---------- Calendario (pantalla principal) ---------- */
// Una semana del mes: una cuadrícula con los días al fondo y las actividades en renglones (carriles) encima.
// Siempre se ven todas: la semana crece según lo que tenga. Lo que dura varios días es una sola barra que cruza
// esos días; si viene de la semana anterior o sigue en la siguiente, su orilla queda recta.
function weekHtml(ws, t) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(ws, i)), we = days[6];
  const spans = new Map(), singles = days.map(() => []);
  days.forEach((iso, c) => {
    for (const x of dayItems(iso)) {
      if (x.span) { const k = `${x.kind}:${x.src}:${x.id}`; if (!spans.has(k)) spans.set(k, { x, s: x.span.s < ws ? ws : x.span.s, e: x.span.e > we ? we : x.span.e }); }
      else singles[c].push({ x, iso });
    }
  });
  const used = days.map(() => new Set()), bars = [], total = days.map((_, c) => singles[c].length);
  [...spans.values()].sort((a, b) => a.s.localeCompare(b.s) || diffDays(b.s, b.e) - diffDays(a.s, a.e)).forEach((sp) => {
    const c0 = diffDays(ws, sp.s), c1 = diffDays(ws, sp.e);
    let lane = 0;
    for (;;) { let free = true; for (let c = c0; c <= c1; c++) if (used[c].has(lane)) free = false; if (free) break; lane++; }
    for (let c = c0; c <= c1; c++) { used[c].add(lane); total[c]++; }
    bars.push({ x: sp.x, iso: sp.x.span.s, c0, c1, lane, span: true, cl: sp.x.span.s < ws, cr: sp.x.span.e > we });
  });
  singles.forEach((list, c) => list.forEach(({ x, iso }) => { let lane = 0; while (used[c].has(lane)) lane++; used[c].add(lane); bars.push({ x, iso, c0: c, c1: c, lane }); }));
  const lanes = Math.max(1, ...bars.map((b) => b.lane + 1));
  const barHtml = (b) => {
    const x = b.x, cls = ["bar", b.span ? "span" : "", b.cl ? "cl" : "", b.cr ? "cr" : "", x.done ? "done" : "", x.cancel ? "cancel" : "", x.kind === "fase" ? "fase" : ""].filter(Boolean).join(" ");
    const dr = x.kind === "ev" || x.kind === "fase" || x.kind === "todo" ? `data-drag="${x.kind}"${x.fid ? ` data-fid="${esc(x.fid)}"` : ""}` : `data-nodrag="${x.kind === "ext" ? esc(x.srcKind || "otro calendario") : x.kind}"`;
    return `<button class="${cls}" ${actAttrs(x, b.iso)} ${dr} style="grid-column:${b.c0 + 1} / ${b.c1 + 2};grid-row:${b.lane + 2};--c:${x.color}" title="${esc(x.title)}"><span>${x.done ? "✓ " : ""}${x.time && !b.span ? `<em>${esc(fTimeS(x.time))}</em> ` : ""}${esc(x.title)}</span></button>`;
  };
  const cells = days.map((iso, c) => `<button class="cell ${iso.slice(0, 7) !== S.month ? "out" : ""} ${iso === t ? "today" : ""} ${iso === S.sel ? "sel" : ""}" data-act="day" data-date="${iso}" style="grid-column:${c + 1}" aria-label="${esc(fLong(iso))}${total[c] ? ", " + plural(total[c], "cosa", "cosas") : ""}"><span class="n">${parse(iso).getDate()}</span></button>`).join("");
  return `<div class="wk" style="grid-template-rows:var(--nh) repeat(${lanes}, var(--lh)) minmax(var(--pb), 1fr)">${cells}${bars.map(barHtml).join("")}</div>`;
}
function viewCalendario() {
  const t = todayISO();
  const [y, m] = S.month.split("-").map(Number);
  const catChips = CAT_KEYS.map((k) => `<button class="cat ${S.show.has(k) ? "" : "off"}" data-act="cat" data-k="${k}" style="--c:${catColor(k)}" aria-pressed="${S.show.has(k)}"><i></i>${esc(catLabel(k))}</button>`).join("");
  const extraChips = [["todo", "Pendientes"], ["cumple", "Cumpleaños"]].map(([k, l]) => `<button class="xtra" data-act="extra" data-k="${k}" aria-pressed="${S.extras.has(k)}">${I("check")}${l}</button>`).join("");
  // Cumpleaños del mes que se está viendo
  const bds = S.cumples.filter((c) => Number(c.mes) === m).map((c) => ({ c, iso: cumpleDate(c, y) })).filter((x) => x.iso).sort((a, b) => a.iso.localeCompare(b.iso));
  const bdBar = `<div class="bdays"><p class="eyebrow">Cumpleaños de ${esc(MESES[m - 1])}</p>${bds.length
    ? bds.map(({ c, iso }) => { const age = cumpleAge(c, iso); return `<button class="bd ${iso === t ? "today" : ""} ${iso < t ? "past" : ""}" data-act="cumple" data-id="${esc(c.id)}"><span class="d">${parse(iso).getDate()}</span><span class="nm">${esc(c.name)}</span>${iso === t ? "<small>hoy</small>" : age ? `<small>${age}</small>` : ""}</button>`; }).join("")
    : `<span class="empty">Nadie este mes.${S.cumples.length ? "" : ` <a class="link" href="#cumples">Agregar cumpleaños</a>`}</span>`}</div>`;
  const head = `<div class="cal-top"><h1 class="display">${cap(MESES[m - 1])} <span class="yr">${y}</span></h1>
      <div class="cal-nav">${S.month !== t.slice(0, 7) ? `<button class="btn btn-sm" data-act="month" data-d="0">Hoy</button>` : ""}<button class="icon-btn" data-act="month" data-d="-1" aria-label="Mes anterior">${I("chevL")}</button><button class="icon-btn" data-act="month" data-d="1" aria-label="Mes siguiente">${I("chevR")}</button>
      <button class="btn btn-ink" data-act="fab">${I("plus")}Actividad</button></div></div>
    <div class="bar"><div class="cats">${catChips}</div><span class="sp"></span><div class="seg"><button data-act="calview" data-v="mes" aria-pressed="${S.calView === "mes"}">Mes</button><button data-act="calview" data-v="agenda" aria-pressed="${S.calView === "agenda"}">Agenda</button></div></div>
    <div class="xtras"><span class="muted">También ver:</span>${extraChips}<span class="sp"></span><span class="legend"><i class="dot" style="background:${DONE_COLOR}"></i>Listo<i class="dot" style="background:${CANCEL_COLOR};margin-left:12px"></i>Cancelada</span></div>
    ${bdBar}`;
  if (S.calView === "agenda") {
    const start = S.month === t.slice(0, 7) ? t : `${S.month}-01`, days = [];
    for (let i = 0; i < 62; i++) { const iso = addDays(start, i), items = dayItems(iso); if (items.length) days.push({ iso, items }); }
    return head + (days.length ? days.map(({ iso, items }) => `<section class="agenda-day"><div class="sub-h"><p class="eyebrow">${iso === t ? "Hoy" : iso === addDays(t, 1) ? "Mañana" : esc(DIAS[parse(iso).getDay()])} · ${parse(iso).getDate()} de ${esc(MESES[parse(iso).getMonth()])}</p></div>${items.map((x) => itemRow(x, iso)).join("")}</section>`).join("")
      : `<p class="none">Nada en estos dos meses con los filtros que elegiste.</p>`);
  }
  const first = weekStart(`${S.month}-01`), weeks = [];
  for (let w = 0; w < 6; w++) { const ws = addDays(first, w * 7); if (w > 0 && ws.slice(0, 7) !== S.month) break; weeks.push(weekHtml(ws, t)); }
  const selItems = dayItems(S.sel);
  return head + `<div class="cal-wrap">
    <div class="cal"><div class="g7 dows">${["lun", "mar", "mié", "jue", "vie", "sáb", "dom"].map((x) => `<div class="dow">${x}</div>`).join("")}</div>${weeks.join("")}</div>
    <section class="day"><p class="eyebrow">${S.sel === t ? "Hoy" : esc(DIAS[parse(S.sel).getDay()])}</p><h2 class="h2" style="margin:4px 0 10px">${parse(S.sel).getDate()} de ${esc(MESES[parse(S.sel).getMonth()])}</h2>
      ${selItems.length ? selItems.map((x) => itemRow(x, S.sel)).join("") : `<p class="none">Nada agendado${S.show.size < 3 ? " con los filtros que elegiste" : ""}.</p>`}
      <div style="border-top:1px solid var(--line);padding-top:12px"><button class="btn btn-sm" data-act="add-ev" data-date="${S.sel}">${I("plus")}Agregar este día</button></div></section>
  </div>`;
}

/* ---------- Pendientes ---------- */
function viewTodos() {
  const t = todayISO();
  const inCat = (x) => S.todoCat === "todos" || spaceOf(x) === S.todoCat;
  const inArea = (x) => !S.todoArea || x.area === S.todoArea;
  const mine = S.todos.filter(inCat);
  const F = {
    abiertos: { l: "Abiertos", f: (x) => !x.done },
    hoy: { l: "Para hoy", f: (x) => !x.done && x.due && x.due <= t },
    semana: { l: "Esta semana", f: (x) => !x.done && x.due && x.due <= addDays(weekStart(t), 6) },
    sinfecha: { l: "Sin fecha", f: (x) => !x.done && !x.due },
    hechos: { l: "Hechos", f: (x) => x.done },
  };
  const cur = F[S.todoF] || F.abiertos;
  const list = mine.filter(cur.f).filter(inArea);
  const myAreas = areas(S.todoCat === "todos" ? null : S.todoCat);
  const qc = S.todoCat === "todos" ? S.quickCat : S.todoCat;
  const head = `<div class="space-h"><h1 class="display">Pendientes</h1><button class="btn btn-ink" data-act="fab">${I("plus")}Pendiente</button></div>
    <div class="bar" style="margin-top:18px"><div class="seg">${[["todos", "Todos"], ["trabajo", "Trabajo"], ["personal", "Personal"]].map(([k, l]) => `<button data-act="todoCat" data-v="${k}" aria-pressed="${S.todoCat === k}">${k !== "todos" ? `<i class="dot" style="background:${catColor(k)};margin-right:6px"></i>` : ""}${l}</button>`).join("")}</div></div>
    <div class="bar"><div class="chips">${Object.entries(F).map(([k, v]) => `<button class="chip" data-act="todoF" data-v="${k}" aria-pressed="${S.todoF === k}">${esc(v.l)} <span class="n">${mine.filter(v.f).filter(inArea).length}</span></button>`).join("")}</div></div>
    ${myAreas.length ? `<div class="chips scroll" style="margin-bottom:18px"><button class="chip" data-act="todoArea" data-v="" aria-pressed="${!S.todoArea}">Todas las áreas</button>${myAreas.map((a) => `<button class="chip" data-act="todoArea" data-v="${esc(a.k)}" aria-pressed="${S.todoArea === a.k}"><i class="dot" style="background:${a.c}"></i>${esc(a.l)}</button>`).join("")}</div>` : ""}`;
  const showCat = S.todoCat === "todos";
  if (S.todoF === "hechos") {
    const done = list.sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0));
    return head + (done.length ? done.map((x) => todoRow(x, { showCat })).join("") + `<p style="margin-top:18px"><button class="btn btn-sm" data-act="clear-done">${I("trash")}Quitar los hechos</button></p>` : `<p class="none">Todavía no tachas nada.</p>`);
  }
  const sorted = sortTodos(list);
  const groups = [
    { l: "Vencidos", items: sorted.filter((x) => x.due && x.due < t), c: "var(--accent)" },
    { l: "Hoy", items: sorted.filter((x) => x.due === t) },
    { l: "Próximos", items: sorted.filter((x) => x.due && x.due > t) },
    { l: "Sin fecha", items: sorted.filter((x) => !x.due) },
  ].filter((g) => g.items.length);
  const addLine = `<form class="add-line" data-form="quick-todo"><span aria-hidden="true">${I("plus")}</span><input id="quickTodo" maxlength="300" placeholder="Agregar pendiente" aria-label="Agregar pendiente" autocomplete="off">
    ${S.todoCat === "todos" ? `<button type="button" class="qcat" data-act="qcat" style="--c:${catColor(qc)}"><i class="dot" style="background:${catColor(qc)}"></i>${esc(catLabel(qc))}</button>` : ""}</form>`;
  return head + addLine + (groups.length ? groups.map((g) => `<div class="sub-h group-h"><p class="eyebrow" ${g.c ? `style="color:${g.c}"` : ""}>${g.l} · ${g.items.length}</p></div>${g.items.map((x) => todoRow(x, { showCat })).join("")}`).join("") : `<p class="none">Nada por aquí.</p>`);
}

/* ---------- Cumpleaños ---------- */
function viewCumples() {
  const t = todayISO();
  const list = S.cumples.map((c) => ({ c, w: cumpleWhen(c, t) })).filter((x) => x.w.next).sort((a, b) => a.w.d - b.w.d);
  const row = ({ c, w }) => {
    const age = cumpleAge(c, w.next);
    return `<button class="bday-row ${w.d === 0 ? "today" : ""}" data-act="cumple" data-id="${esc(c.id)}">
      <span class="d">${parse(w.next).getDate()}<small>${MES3[parse(w.next).getMonth()]}</small></span>
      <span class="x"><b>${esc(c.name)}</b><small>${age ? `Cumple ${age}` : ""}${c.note ? `${age ? " · " : ""}${esc(c.note)}` : ""}</small></span>
      <span class="when">${esc(w.t)}</span></button>`;
  };
  const mes = Number(t.slice(5, 7));
  const thisMonth = list.filter((x) => Number(x.c.mes) === mes && x.w.d < 31), later = list.filter((x) => !thisMonth.includes(x));
  return `<div class="space-h"><h1 class="display">Cumpleaños</h1><button class="btn btn-ink" data-act="fab">${I("plus")}Cumpleaños</button></div>
    <div class="bar" style="margin-top:18px"><span class="muted" style="font-size:14px">Te aviso un día antes y el mismo día. Salen en el calendario como Personal.</span><span class="sp"></span><button class="btn btn-sm" data-act="cumple-bulk">${I("note")}Pegar varios</button></div>
    ${list.length ? `${thisMonth.length ? `<div class="sub-h group-h"><p class="eyebrow">Este mes</p></div>${thisMonth.map(row).join("")}` : ""}
      ${later.length ? `<div class="sub-h group-h"><p class="eyebrow">Después</p></div>${later.map(row).join("")}` : ""}`
      : `<p class="none">Todavía no hay cumpleaños. Agrégalos uno por uno o pega una lista con “Pegar varios”.</p>`}`;
}

/* ---------- Ajustes ---------- */
function viewAjustes() {
  const p = S.prof || {};
  const av = { resumen: true, hora: "08:00", dias: [1, 2, 3, 4, 5], eventos: true, pendientes: true, cumples: true, ...(p.avisos || {}) };
  const theme = document.documentElement.getAttribute("data-theme") || "auto";
  const sw = (act, on, label) => `<label class="sw"><input type="checkbox" data-change="${act}" ${on ? "checked" : ""} aria-label="${esc(label)}"><span></span></label>`;
  const calRows = cals().map((c) => {
    const st = (p.calStatus || {})[c.id];
    const s = !st ? `<span>Esperando la primera lectura.</span>` : st.ok ? `<span class="st-ok">Al día · ${plural(st.n || 0, "evento", "eventos")} · ${esc(ago(st.at))}</span>` : `<span class="st-err">${esc(st.error || "No se pudo leer")}</span>`;
    return `<div class="set-row"><i class="dot" style="background:${catColor(spaceOf(c))};width:10px;height:10px"></i><div class="sx"><b>${esc(c.name || "Calendario")} <span class="muted" style="display:inline;font-weight:400">· ${catLabel(spaceOf(c))}</span></b>${s}</div>
      <button class="icon-btn" data-act="cal-edit" data-id="${esc(c.id)}" aria-label="Editar ${esc(c.name)}">${I("edit")}</button></div>`;
  }).join("");
  const ns = p.notionStatus || {};
  const notionTxt = !notionOn() ? "" : !ns.at ? `<span>Conectando…</span>` : ns.ok ? `<span class="st-ok">Al día · ${plural(ns.traidos || 0, "evento traído", "eventos traídos")} de Notion · ${esc(ago(ns.at))}</span>` : `<span class="st-err">${esc(ns.error || "No se pudo conectar")}</span>`;
  const fst = p.feedStatus || {}, feedOn = !!(p.feed && p.feed.on), webcal = (fst.url || "").replace(/^https:\/\//, "webcal://");
  const areaChips = (space) => `<div class="chips">${areas(space).map((a) => `<button class="chip" data-act="area-edit" data-k="${esc(a.k)}"><i class="dot" style="background:${a.c}"></i>${esc(a.l)}</button>`).join("")}<button class="chip" data-act="area-add" data-space="${space}">${I("plus")}Nueva</button></div>`;
  const pz = S.parejaState === "ok" ? `<span class="st-ok">Conectado con Nuestros Planes · ${plural(S.pareja.length, "evento", "eventos")}</span>`
    : S.parejaState === "sin" ? `<span>No encontré tu espacio en Nuestros Planes. Ábrelo primero en esa app con esta misma cuenta de Google.</span>`
      : S.parejaState === "error" ? `<span class="st-err">No se pudo leer. Revisa que las reglas de Firestore estén publicadas.</span>` : `<span>Buscando…</span>`;
  return `<h1 class="display" style="margin-bottom:22px">Ajustes</h1>
  <div class="settings">
    <section class="set">
      <h2>Tú</h2>
      <div class="field"><span class="fl">¿Cómo te saludo?</span><div style="display:flex;gap:8px"><input class="input" id="setName" maxlength="30" value="${esc(p.name || "")}" placeholder="Tu nombre"><button class="btn btn-ink" data-act="save-name">Guardar</button></div></div>
      <div class="field"><span class="fl">Tema</span><div class="seg">${[["auto", "Automático"], ["claro", "Claro"], ["oscuro", "Oscuro"]].map(([k, l]) => `<button data-act="theme" data-v="${k}" aria-pressed="${theme === k}">${l}</button>`).join("")}</div></div>
      <div class="set-row"><div class="sx"><b>${esc(S.demo ? "Modo demo" : S.user?.email || "")}</b><span>${S.demo ? "Lo que hagas se queda solo en este dispositivo." : "Tus datos solo los ves tú."}</span></div>
        ${S.demo ? `<button class="btn btn-sm btn-ink" data-act="demo-exit">Salir de la demo</button>` : `<button class="btn btn-sm" data-act="signout">${I("out")}Salir</button>`}</div>
    </section>

    <section class="set">
      <h2>Calendario de pareja</h2>
      <p>Tus eventos de Nuestros Planes salen en el calendario en <b style="color:${catColor("pareja")}">naranja</b>. Lo que agendes aquí como “${esc(partnerName())}” se guarda en ese calendario compartido, así que también lo ven en Nuestros Planes.</p>
      <div class="set-row"><i class="dot" style="background:${catColor("pareja")};width:10px;height:10px"></i><div class="sx"><b>Nuestros Planes</b>${pz}</div><a class="btn btn-sm" href="${PLANES_URL}">${I("ext")}Abrir</a></div>
    </section>

    <section class="set">
      <h2>Avisos al cel</h2>
      <p>Te llegan aunque la app esté cerrada. Cada fase avisa igual que su actividad. Pueden llegar unos minutos tarde.</p>
      <div class="set-row"><div class="sx"><b>En este dispositivo</b><span>${esc(pushStateText())}</span></div><button class="btn btn-sm btn-ink" data-act="push">${typeof Notification !== "undefined" && Notification.permission === "granted" && localStore("oficina.push") ? "Probar" : "Activar"}</button></div>
      ${pushDiagRows()}
      <div class="set-row"><div class="sx"><b>Resumen del día</b><span>Actividades, pendientes y cumpleaños de hoy.</span></div>${sw("av-resumen", av.resumen, "Resumen del día")}</div>
      ${av.resumen ? `<div class="set-row"><div class="sx"><b>Hora y días</b><div class="chips" style="margin-top:8px">${[1, 2, 3, 4, 5, 6, 0].map((dd) => `<button class="chip" data-act="av-dia" data-v="${dd}" aria-pressed="${av.dias.includes(dd)}" aria-label="${DIAS[dd]}" style="width:34px;justify-content:center;padding:8px 0">${DIAS1[dd]}</button>`).join("")}</div></div>
        <input class="input" type="time" data-change="av-hora" value="${esc(av.hora)}" style="width:130px" aria-label="Hora del resumen"></div>` : ""}
      <div class="set-row"><div class="sx"><b>Actividades y fases</b><span>Según lo que elijas en cada actividad (por omisión, 30 min antes).</span></div>${sw("av-eventos", av.eventos !== false, "Avisos de actividades")}</div>
      <div class="set-row"><div class="sx"><b>Pendientes con hora</b><span>30 minutos antes.</span></div>${sw("av-pendientes", av.pendientes !== false, "Avisos de pendientes")}</div>
      <div class="set-row"><div class="sx"><b>Cumpleaños</b><span>Un día antes y el mismo día.</span></div>${sw("av-cumples", av.cumples !== false, "Avisos de cumpleaños")}</div>
    </section>

    <section class="set">
      <h2>Áreas</h2>
      <p>Para separar tus pendientes.</p>
      <p class="eyebrow" style="margin:10px 0 8px">Trabajo</p>${areaChips("trabajo")}
      <p class="eyebrow" style="margin:16px 0 8px">Personal</p>${areaChips("personal")}
    </section>

    <section class="set">
      <h2>Calendarios de Apple y Google</h2>
      <p>Tráelos al calendario y elige si cuentan como Trabajo (azul) o Personal (morado).</p>
      ${calRows}
      <div class="set-row"><button class="btn btn-block" data-act="cal-add">${I("plus")}Agregar un calendario</button></div>
      <details class="how"><summary>¿De dónde saco el link?</summary><ol>
        <li><b>Google (también lo que ves en Notion Calendar):</b> calendar.google.com en la compu → ⚙ <i>Configuración</i> → tu calendario → <i>Integrar el calendario</i> → <i>Dirección secreta en formato iCal</i>.</li>
        <li><b>iPhone:</b> app Calendario → <i>Calendarios</i> → <b>ⓘ</b> del calendario → activa <i>Calendario público</i> → <i>Compartir enlace</i> → <i>Copiar</i>.</li>
        <li><b>Mac:</b> Calendario → clic derecho en el calendario → <i>Compartir calendario</i> → <i>Calendario público</i> → copia el link <code>webcal://…</code>.</li>
      </ol>Cualquiera con ese link puede ver ese calendario, así que no lo compartas.</details>
    </section>

    <section class="set">
      <h2>Notion</h2>
      <p>Todo lo que tengas con fecha en tu base de Notion sale en tu calendario como <b style="color:${catColor("personal")}">Personal</b>. Si algo es del trabajo, en Notion ponle <b>Trabajo</b> en su columna <b>Calendario</b>. Tus actividades de trabajo de la app también se copian a esa base; lo personal no.</p>
      ${notionOn() ? `<div class="set-row"><div class="sx"><b>Lo de Notion va a</b><span>Lo que no diga otra cosa en su columna Calendario.</span></div><div class="seg">${["trabajo", "personal"].map((k) => `<button data-act="notion-cat" data-v="${k}" aria-pressed="${(p.notion?.cat === "trabajo" ? "trabajo" : "personal") === k}"><i class="dot" style="background:${catColor(k)};margin-right:6px"></i>${catLabel(k)}</button>`).join("")}</div></div>` : ""}
      ${notionOn() ? `<div class="set-row"><div class="sx"><b>Conectado</b>${notionTxt}</div><button class="btn btn-sm" data-act="notion-off">Desconectar</button></div>` : ""}
      <div class="field"><span class="fl">Link de la base de datos</span><div style="display:flex;gap:8px"><input class="input" id="setNotion" value="${esc(p.notion?.db || "")}" placeholder="https://www.notion.so/…"><button class="btn btn-ink" data-act="notion-save">Guardar</button></div></div>
    </section>

    <section class="set">
      <h2>Ver Mi Agenda en Apple Calendar</h2>
      <p>Un calendario con tus actividades (y sus fases), lo de pareja, pendientes con fecha y cumpleaños, para suscribirte desde el iPhone, la Mac o Google.</p>
      <div class="set-row"><div class="sx"><b>Publicar mi calendario</b>${feedOn ? (fst.url ? `<span class="st-ok">Listo · ${esc(ago(fst.at))}</span>` : fst.error ? `<span class="st-err">${esc(fst.error)}</span>` : `<span>Preparándolo…</span>`) : `<span>Apagado.</span>`}</div>${sw("feed", feedOn, "Publicar mi calendario")}</div>
      ${feedOn && fst.url ? `<div class="copybox"><code>${esc(webcal)}</code><button class="btn btn-sm" data-act="copy" data-v="${esc(webcal)}">${I("copy")}Copiar</button></div>
        <div class="acts" style="margin-top:10px"><a class="btn btn-ink" href="${esc(webcal)}">Suscribirme en este dispositivo</a></div>` : ""}
    </section>

    <section class="set">
      <h2>Tenerla en el cel</h2>
      <p><b>iPhone:</b> ábrela en Safari → Compartir → <i>Agregar a inicio</i> (los avisos en iPhone solo funcionan así).<br><b>Android:</b> Chrome → menú ⋮ → <i>Instalar app</i>.</p>
    </section>
  </div>`;
}

/* ---------- Hojas ---------- */
function openSheet(inner, mount) {
  const root = $("#sheetRoot");
  root.innerHTML = `<div class="sheet-bg" id="sheetBg"><div class="sheet" role="dialog" aria-modal="true">${inner}</div></div>`;
  document.body.style.overflow = "hidden";
  const bg = $("#sheetBg");
  bg.addEventListener("click", (e) => { if (e.target === bg || e.target.closest("[data-close]")) closeSheet(); });
  const sheet = bg.querySelector(".sheet");
  mount && mount(sheet);
  const f = sheet.querySelector("[autofocus]");
  if (f && matchMedia("(hover: hover)").matches) f.focus();
}
function closeSheet() { $("#sheetRoot").innerHTML = ""; document.body.style.overflow = ""; }
const pressed = (root, sel) => $$(sel + '[aria-pressed="true"]', root).map((b) => b.dataset.v);
function wireChips(root, sel, { multi = false, onChange } = {}) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest(sel); if (!b || !root.contains(b) || b.disabled) return;
    if (multi) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
    else $$(sel, root).forEach((x) => x.setAttribute("aria-pressed", x === b));
    onChange && onChange(b.dataset.v);
  });
}
function wireDelete(btn, fn) {
  if (!btn) return;
  let armed = false; const orig = btn.innerHTML;
  btn.addEventListener("click", () => { if (!armed) { armed = true; btn.textContent = "¿Seguro? Toca otra vez"; setTimeout(() => { armed = false; btn.innerHTML = orig; }, 3500); return; } fn(); });
}
const areaChipsHtml = (cur, space) => `<button type="button" class="chip" data-ar data-v="" aria-pressed="${!cur || !areas(space).some((a) => a.k === cur)}">Sin área</button>${areas(space).map((a) => `<button type="button" class="chip" data-ar data-v="${esc(a.k)}" aria-pressed="${cur === a.k}"><i class="dot" style="background:${a.c}"></i>${esc(a.l)}</button>`).join("")}`;
const spaceSeg = (cur) => `<div class="seg">${["trabajo", "personal"].map((k) => `<button type="button" data-sp data-v="${k}" aria-pressed="${cur === k}"><i class="dot" style="background:${catColor(k)};margin-right:6px"></i>${catLabel(k)}</button>`).join("")}</div>`;
function wireSpace(root) {
  wireChips(root, "[data-sp]", { onChange: (sp) => { const box = $("#arBox", root); if (box) box.innerHTML = areaChipsHtml("", sp); } });
  wireChips(root, "[data-ar]");
}

function openChooser() {
  const o = (act, icon, txt, extra = "", hint = "") => `<button data-close data-act="${act}" ${extra}>${I(icon)}${txt}${hint ? `<small>${hint}</small>` : ""}</button>`;
  openSheet(`<div class="hd2"><h2>Agregar</h2><button class="icon-btn" data-close aria-label="Cerrar">${I("x")}</button></div>
    <div class="choose">${o("add-ev", "cal", "Actividad", `data-date="${S.sel}"`, "Trabajo, personal o pareja")}${o("add-todo", "todo", "Pendiente")}${o("add-cumple", "gift", "Cumpleaños")}</div>`);
}

/* Actividad: categoría, fecha, hora y duración, lugar, avisos, repetición, fases y notas. */
const durOptions = (cur) => DURS.map((m) => `<button type="button" class="chip" data-dur data-v="${m}" aria-pressed="${cur === m}">${fDur(m)}</button>`).join("") + `<button type="button" class="chip" data-dur data-v="otra" aria-pressed="${cur === "otra"}">Otra</button>`;
const faseRow = (f, defDate) => `<div class="fase-ed" data-fid="${esc(f.id || newId().slice(0, 8))}" data-done="${f.done ? 1 : ""}">
    <input class="input fn" maxlength="100" placeholder="Fase (ej. Empacar)" value="${esc(f.t || "")}" aria-label="Nombre de la fase">
    <div class="fase-r"><input class="input fd" type="date" value="${esc(f.date || defDate || "")}" aria-label="Fecha de la fase"><input class="input ft" type="time" value="${esc(f.time || "")}" aria-label="Hora de la fase">
      <select class="input fu" aria-label="Duración de la fase"><option value="">Duración</option>${DURS.map((m) => `<option value="${m}" ${Number(f.dur) === m ? "selected" : ""}>${fDur(m)}</option>`).join("")}</select>
      <button type="button" class="icon-btn" data-fdel aria-label="Quitar fase">${I("x")}</button></div></div>`;
function openEvent(id, pre = {}) {
  const src0 = pre.src || "mio";
  const e = id ? findEv(src0, id) : null;
  const cat0 = e ? evCat(src0, e) : pre.cat || (S.show.size === 1 ? [...S.show][0] : "trabajo");
  const v = e ? { ...e } : { title: "", date: pre.date || todayISO(), time: "", allDay: false, place: "", link: "", note: "", remind: DEFAULT_REMIND, repeat: "no", endDate: "", fases: [] };
  const rem = Array.isArray(v.remind) ? v.remind : DEFAULT_REMIND;
  const d0 = evDur(v), durSel = d0 == null ? 60 : DURS.includes(d0) ? d0 : "otra";
  const parejaOk = !!S.couple;
  const dias0 = Array.isArray(v.dias) && v.dias.length ? v.dias.map(Number) : [dow(v.date)];
  const exs0 = exOf(v).slice().sort();
  openSheet(`<h2>${e ? "Editar actividad" : "Nueva actividad"}</h2>
    <div class="field"><div class="seg cat-seg">${CAT_KEYS.map((k) => `<button type="button" data-cat data-v="${k}" aria-pressed="${cat0 === k}" ${k === "pareja" && !parejaOk ? "disabled title=\"No encontré tu espacio de Nuestros Planes\"" : ""} style="--c:${catColor(k)}"><i class="dot" style="background:${catColor(k)};margin-right:6px"></i>${esc(catLabel(k))}</button>`).join("")}</div>
      <p class="preview" id="evCatHint" ${cat0 === "pareja" ? "" : 'style="display:none"'}>Se guarda en su calendario compartido de Nuestros Planes.</p></div>
    <label class="field"><span class="fl">¿Qué es?</span><input class="input" id="evT" maxlength="140" value="${esc(v.title)}" placeholder="Ej. Junta con proveedores" autofocus></label>
    <div class="r2"><label class="field"><span class="fl">Fecha</span><input class="input" type="date" id="evD" value="${esc(v.date)}"></label>
      <div class="field"><span class="fl">Todo el día</span><span class="inline"><span class="muted">Sin hora</span><label class="sw"><input type="checkbox" id="evAll" ${v.allDay ? "checked" : ""}><span></span></label></span></div></div>
    <div id="evTimes" ${v.allDay ? 'style="display:none"' : ""}>
      <label class="field"><span class="fl">Hora</span><input class="input" type="time" id="evS" value="${esc(v.time || "")}" style="max-width:200px"></label>
      <div class="field"><span class="fl">Duración</span><div class="chips">${durOptions(durSel)}</div>
        <label class="inline" id="evOtra" ${durSel === "otra" ? "" : 'style="display:none"'}><span class="muted">Termina a las</span><input class="input" type="time" id="evE" value="${esc(v.endTime || "")}" style="max-width:160px"></label></div>
    </div>
    <label class="field" id="evEndW" ${v.allDay ? "" : 'style="display:none"'}><span class="fl">Hasta (si dura varios días)</span><input class="input" type="date" id="evED" value="${esc(v.endDate || "")}"></label>
    <div class="r2"><label class="field"><span class="fl">Lugar</span><input class="input" id="evP" maxlength="140" value="${esc(v.place || "")}"></label>
      <label class="field"><span class="fl">Link</span><input class="input" id="evL" maxlength="500" inputmode="url" value="${esc(v.link || "")}" placeholder="Meet, Zoom, Teams…"></label></div>
    <div class="field"><span class="fl">Avisarme</span><div class="chips">${REMINDERS.map((r) => `<button type="button" class="chip" data-rem data-v="${r.k}" aria-pressed="${rem.includes(r.k)}">${esc(r.l)}</button>`).join("")}</div></div>
    <div class="field"><span class="fl">En tu lista</span><div class="chips"><button type="button" class="chip" data-info data-v="0" aria-pressed="${!v.info}">Por hacer (con palomita)</button><button type="button" class="chip" data-info data-v="1" aria-pressed="${!!v.info}">${I("eye")}Solo para saber</button></div>
      <p class="preview" style="margin:6px 0 0">Lo que es solo para saber (alguien fuera de la oficina, un evento de la empresa…) sale en el calendario, pero no se tacha ni cuenta como pendiente.</p></div>
    <div class="field"><span class="fl">Se repite</span><div class="chips" id="repBox">${REPEATS.map((r) => `<button type="button" class="chip" data-rep data-v="${r.k}" aria-pressed="${(v.repeat || "no") === r.k}" ${r.k === "laborables" && cat0 === "pareja" ? 'style="display:none"' : ""}>${esc(r.l)}</button>`).join("")}</div></div>
    <div class="field" id="evDiasW" ${(v.repeat || "no") === "semanal" && cat0 !== "pareja" ? "" : 'style="display:none"'}><span class="fl">Qué días</span><div class="chips">${DIAS_ORDEN.map((n) => `<button type="button" class="chip" data-dia data-v="${n}" aria-pressed="${dias0.includes(n)}">${cap(DIAS3[n])}</button>`).join("")}</div></div>
    ${exs0.length ? `<div class="field" id="exW"><span class="fl">Fechas que quitaste de la serie</span><div class="chips">${exs0.map((d) => `<button type="button" class="chip" data-ex data-v="${d}" title="Regresar esta fecha">${esc(cap(fMed(d)))} ${I("x")}</button>`).join("")}</div><p class="preview" style="margin:6px 0 0">Toca una para regresarla a la serie.</p></div>` : ""}
    <div class="field"><span class="fl">Fases</span><p class="preview" style="margin:0 0 8px">Desglosa la actividad en pasos, cada uno con su fecha, hora y duración. Cada fase te avisa igual que la actividad.</p>
      <div id="faList">${(v.fases || []).map((f) => faseRow(f, v.date)).join("")}</div>
      <button type="button" class="btn btn-sm" id="faAdd">${I("plus")}Agregar fase</button></div>
    <label class="field"><span class="fl">Notas</span><textarea class="input" id="evN" maxlength="2000">${esc(v.note || "")}</textarea></label>
    <div class="acts">${e ? `<button class="btn del" id="evDel">${I("trash")}Borrar</button>` : ""}<button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="evOk">Guardar</button></div>`,
  (root) => {
    wireChips(root, "[data-cat]", { onChange: (k) => {
      $("#evCatHint", root).style.display = k === "pareja" ? "" : "none";
      showDias();
      const lab = $('[data-rep][data-v="laborables"]', root);
      lab.style.display = k === "pareja" ? "none" : "";
      if (k === "pareja" && lab.getAttribute("aria-pressed") === "true") { lab.setAttribute("aria-pressed", "false"); $('[data-rep][data-v="semanal"]', root).setAttribute("aria-pressed", "true"); }
    } });
    wireChips(root, "[data-rem]", { multi: true });
    wireChips(root, "[data-info]");
    // "Cada semana": elegir en qué días (en pareja, el mismo día de la semana, como en Nuestros Planes)
    const showDias = () => { $("#evDiasW", root).style.display = pressed(root, "[data-rep]")[0] === "semanal" && pressed(root, "[data-cat]")[0] !== "pareja" ? "" : "none"; };
    let diasTocados = Array.isArray(v.dias) && v.dias.length > 0;
    wireChips(root, "[data-rep]", { onChange: showDias });
    wireChips(root, "[data-dia]", { multi: true, onChange: () => (diasTocados = true) });
    $("#evD", root).addEventListener("change", () => { const d = $("#evD", root).value; if (diasTocados || !ISO.test(d)) return; $$("[data-dia]", root).forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.v) === dow(d)))); });
    root.addEventListener("click", (ev) => { const b = ev.target.closest("[data-ex]"); if (!b) return; b.remove(); if (!$("[data-ex]", root)) $("#exW", root).remove(); toast("La regreso a la serie al guardar"); });
    wireChips(root, "[data-dur]", { onChange: (d) => { $("#evOtra", root).style.display = d === "otra" ? "" : "none"; } });
    const all = $("#evAll", root);
    all.addEventListener("change", () => { $("#evTimes", root).style.display = all.checked ? "none" : ""; $("#evEndW", root).style.display = all.checked ? "" : "none"; });
    const list = $("#faList", root);
    $("#faAdd", root).addEventListener("click", () => { list.insertAdjacentHTML("beforeend", faseRow({}, $("#evD", root).value)); list.lastElementChild.querySelector(".fn").focus(); });
    list.addEventListener("click", (ev) => { const b = ev.target.closest("[data-fdel]"); if (b) b.closest(".fase-ed").remove(); });
    $("#evOk", root).addEventListener("click", () => {
      const title = $("#evT", root).value.trim(), date = $("#evD", root).value;
      if (!title) { $("#evT", root).focus(); toast("Ponle un nombre"); return; }
      if (!ISO.test(date)) { toast("Elige la fecha"); return; }
      const cat = pressed(root, "[data-cat]")[0] || "trabajo";
      const allDay = all.checked, time = allDay ? "" : $("#evS", root).value;
      const ds = pressed(root, "[data-dur]")[0];
      let dur = null, endTime = "";
      if (!allDay && toMin(time) != null) {
        if (ds === "otra") { const en = toMin($("#evE", root).value); if (en > toMin(time)) { dur = en - toMin(time); endTime = $("#evE", root).value; } }
        else { dur = Number(ds) || 60; endTime = fmtMin(Math.min(toMin(time) + dur, 23 * 60 + 59)); }
      }
      const ed = allDay ? $("#evED", root).value : "", link = $("#evL", root).value.trim();
      const fases = $$(".fase-ed", list).map((row) => ({ id: row.dataset.fid, t: row.querySelector(".fn").value.trim(), date: row.querySelector(".fd").value, time: row.querySelector(".ft").value, dur: Number(row.querySelector(".fu").value) || null, done: !!row.dataset.done }))
        .filter((f) => f.t).map((f) => ({ ...f, date: ISO.test(f.date) ? f.date : "", time: ISO.test(f.date) ? f.time : "" }));
      let repeat = pressed(root, "[data-rep]")[0] || "no";
      if (cat === "pareja" && repeat === "laborables") repeat = "semanal";
      let dias = null;
      if (repeat === "semanal" && cat !== "pareja") { const ds = pressed(root, "[data-dia]").map(Number).sort((a, b) => a - b); if (ds.length && !(ds.length === 1 && ds[0] === dow(date))) dias = ds; }
      const exdates = repeat !== "no" ? $$("[data-ex]", root).map((b) => b.dataset.v) : [];
      const rec = { title, date, allDay: allDay || !time, time, endTime, dur, endDate: ed && ed > date ? ed : null, place: $("#evP", root).value.trim(), link: link ? safeUrl(link) : "",
        note: $("#evN", root).value.trim(), remind: pressed(root, "[data-rem]"), repeat, fases, fasesN: fases.length, exdates, info: pressed(root, "[data-info]")[0] === "1" };
      if (cat !== "pareja") rec.dias = dias;
      const origCat = e ? evCat(src0, e) : null;
      if (cat === "pareja") {
        if (e && origCat === "pareja") putPareja(e.id, rec);
        else { putPareja(null, rec); if (e) del("eventos", e.id); }
      } else if (e && origCat === "pareja") { put("eventos", null, { ...rec, endDate: rec.endDate || "", space: cat }); delPareja(e.id); }
      else put("eventos", e ? e.id : null, { ...rec, endDate: rec.endDate || "", space: cat });
      closeSheet(); toast(e ? "Actividad actualizada" : "Agendado");
      S.sel = date; S.month = date.slice(0, 7);
    });
    if (e && isRepeat(e)) $("#evDel", root)?.addEventListener("click", () => openDeleteChoice(src0, e.id, pre.occ || nextStart(e, S.sel) || nextStart(e, todayISO()) || e.date));
    else wireDelete($("#evDel", root), () => { src0 === "pareja" ? delPareja(e.id) : del("eventos", e.id); closeSheet(); toast("Actividad borrada"); });
  });
}
// Borrar una actividad que se repite: solo ese día (queda en exdates) o toda la serie.
function openDeleteChoice(src, id, occ) {
  const e = findEv(src, id);
  if (!e) return;
  openSheet(`<h2>Borrar “${esc(e.title || "Actividad")}”</h2>
    <p class="sub">${esc(repText(e))}. Puedes quitar solo una fecha (las demás siguen) o borrar toda la serie.</p>
    <div class="choose">
      <button id="xOne">${I("cal")}Solo este día<small>${esc(cap(fMed(occ)))}</small></button>
      <button id="xAll" class="danger">${I("trash")}Toda la serie<small>Todas las fechas</small></button>
    </div>
    <div class="acts"><button class="btn" data-close>Cancelar</button></div>`,
  (root) => {
    $("#xOne", root).addEventListener("click", () => { closeSheet(); skipOcc(src, id, occ); });
    wireDelete($("#xAll", root), () => { src === "pareja" ? delPareja(id) : del("eventos", id); closeSheet(); toast("Borré toda la serie"); });
  });
}
function skipOcc(src, id, occ) {
  const e = findEv(src, id);
  if (!e || !ISO.test(occ || "")) return;
  const exdates = [...new Set([...exOf(e), occ])].sort().slice(-300);
  e.exdates = exdates;   // para que se vea al momento
  saveEv(src, id, { exdates });
  toast(`Quité el ${fLong(occ)}; la serie sigue`);
  schedule();
}
// "Cada semana: jueves y sábado"
function repText(e) {
  const r = REPEATS.find((x) => x.k === (e.repeat || "no"));
  if (!r || r.k === "no") return "";
  const ds = (e.repeat === "semanal" ? weekDays(e) : []).slice().sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)).map((n) => DIAS[n]);
  const txt = ds.length > 1 ? `${r.l}: ${ds.slice(0, -1).join(", ")} y ${ds[ds.length - 1]}` : r.l;
  const n = exOf(e).length;
  return txt + (n ? ` (sin ${plural(n, "fecha que quitaste", "fechas que quitaste")})` : "");
}
const DIAS_ORDEN = [1, 2, 3, 4, 5, 6, 0];
function whenText(x, iso) {
  const d = iso || x.date, multi = x.endDate && x.endDate > x.date;
  if (x.allDay || !x.time) return multi ? `Del ${fLong(x.date)} al ${fLong(x.endDate)}` : `${cap(fLong(d))} · todo el día`;
  const dur = evDur(x);
  return `${cap(fLong(d))} · ${fTime(x.time)}${dur ? ` · ${fDur(dur)} (hasta ${fTime(fmtMin(Math.min(toMin(x.time) + dur, 1439)))})` : ""}`;
}
function openEventDetail(src, id, iso) {
  const e = findEv(src, id);
  if (!e) return;
  S.detailIso = iso;
  const cat = evCat(src, e), rep = REPEATS.find((r) => r.k === (e.repeat || "no"));
  const remK = Array.isArray(e.remind) ? e.remind : src === "pareja" ? null : DEFAULT_REMIND;   // sin elegir: 30 min antes (lo de pareja lo avisa Nuestros Planes)
  const rem = remK ? remK.map((k) => REMINDERS.find((r) => r.k === k)?.l || k).filter(Boolean) : null;
  const fases = (Array.isArray(e.fases) ? e.fases : []).slice().sort((a, b) => String(a.date || "9999").localeCompare(String(b.date || "9999")) || (toMin(a.time) ?? 9999) - (toMin(b.time) ?? 9999));
  const hechas = fases.filter((f) => f.done).length;
  const occ = isRepeat(e) ? iso || e.date : e.date, info = !!e.info, cancel = evCancel(e, occ), done = !cancel && !info && evDone(e, occ), rp = isRepeat(e);
  const stAttrs = `data-src="${src}" data-id="${esc(e.id)}" data-date="${occ}"`;
  openSheet(`<div class="hd2"><h2 class="${cancel ? "tachado" : ""}">${esc(e.title)}</h2><button class="icon-btn" data-close aria-label="Cerrar">${I("x")}</button></div>
    <p class="eyebrow" style="color:${catColor(cat)}">${esc(catLabel(cat))}${src === "pareja" ? " · Nuestros Planes" : ""}${cancel ? ` · <span style="color:${CANCEL_COLOR}">Cancelada${rp ? " este día" : ""}</span>` : done ? ` · <span style="color:${DONE_COLOR}">Listo</span>` : ""}</p>
    <div class="st2 ${info ? "st1" : ""}">
      ${info ? "" : `<button class="btn ${done ? "btn-done" : ""}" data-act="ev-done" ${stAttrs}>${I("check")}${done ? "Listo · quitar" : rp ? "Listo este día" : "Marcar como listo"}</button>`}
      <button class="btn ${cancel ? "btn-cancel" : ""}" data-act="ev-cancel" ${stAttrs}>${I("x")}${cancel ? "Cancelada · quitar" : "Se canceló"}</button>
    </div>
    <p class="info-line">${info ? `${I("eye")}<span>Solo para saber: sale en el calendario, sin palomita.</span> <button class="mini-link" data-act="ev-info" ${stAttrs}>Ponerle palomita</button>`
      : `<button class="mini-link" data-act="ev-info" ${stAttrs}>Es solo para saber (quitarle la palomita)</button>`}</p>
    <div class="detail">
      <div class="dl">${I("clock")}<span>${esc(whenText(e, iso))}</span></div>
      ${e.repeat && e.repeat !== "no" ? `<div class="dl">${I("repeat")}<span>${esc(repText(e))}</span></div>` : ""}
      ${e.place ? `<div class="dl">${I("pin")}<span>${esc(e.place)}</span></div>` : ""}
      <div class="dl">${I("bell")}<span>${rem ? (rem.length ? esc(rem.join(", ")) : "Sin avisos") : "Avisos de Nuestros Planes"}</span></div>
      ${e.note ? `<div class="note">${esc(e.note)}</div>` : ""}
    </div>
    ${fases.length ? `<div class="sub-h" style="margin-top:14px"><p class="eyebrow">Fases · ${hechas} de ${fases.length}</p></div>
      <div class="progress"><i style="width:${Math.round((hechas / fases.length) * 100)}%;background:${catColor(cat)}"></i></div>
      ${fases.map((f) => `<div class="todo ${f.done ? "done" : ""}"><button class="cb" data-act="fase-done" data-src="${src}" data-id="${esc(e.id)}" data-fid="${esc(f.id)}" aria-label="${f.done ? "Marcar como pendiente" : "Marcar como hecha"}">${I("check")}</button>
        <span class="tx"><b>${esc(f.t)}</b><small>${esc([f.date ? cap(fMed(f.date)) : "Sin fecha", f.time ? fTime(f.time) : "", f.dur ? fDur(Number(f.dur)) : ""].filter(Boolean).join(" · "))}</small></span><span></span></div>`).join("")}` : ""}
    ${e.link ? `<a class="btn btn-ink btn-block" href="${esc(e.link)}" target="_blank" rel="noopener" style="margin-top:14px">${I("video")}Abrir el link</a>` : ""}
    <div class="acts"><button class="btn" id="dEdit">${I("edit")}Editar</button><a class="btn" href="${esc(gcalUrl(e, iso))}" target="_blank" rel="noopener">${I("ext")}Google</a><button class="btn" id="dIcs">${I("download")}Apple (.ics)</button>
      ${src === "pareja" ? `<a class="btn" href="${PLANES_URL}#evento/${esc(e.id)}">${I("heart")}Nuestros Planes</a>` : ""}
      <button class="btn del" id="dDel">${I("trash")}${isRepeat(e) ? "Borrar…" : "Borrar"}</button></div>`,
  (root) => {
    $("#dEdit", root).addEventListener("click", () => openEvent(e.id, { src, occ }));
    $("#dIcs", root).addEventListener("click", () => downloadIcs(e, iso));
    if (isRepeat(e)) $("#dDel", root).addEventListener("click", () => openDeleteChoice(src, e.id, occ));
    else wireDelete($("#dDel", root), () => { src === "pareja" ? delPareja(e.id) : del("eventos", e.id); closeSheet(); toast("Actividad borrada"); });
  });
}
function toggleFase(src, id, fid, { reopen = true } = {}) {
  const e = findEv(src, id);
  if (!e) return;
  const fases = (e.fases || []).map((f) => (f.id === fid ? { ...f, done: !f.done } : f));
  e.fases = fases;   // para que la hoja se vea al momento
  saveEv(src, id, { fases, fasesN: fases.length });
  if (reopen) openEventDetail(src, id, S.detailIso || S.sel);
  else { toast(fases.find((f) => f.id === fid)?.done ? "Fase lista" : "Fase pendiente otra vez"); schedule(); }
}
// Marcar una actividad como lista (en las que se repiten, solo ese día).
function toggleEvDone(src, id, occ) {
  const e = findEv(src, id);
  if (!e) return;
  let patch, now;
  if (isRepeat(e)) {
    const set = new Set(Array.isArray(e.hechos) ? e.hechos : []); now = !set.has(occ); now ? set.add(occ) : set.delete(occ); patch = { hechos: [...set].sort().slice(-300) };
    if (now && evCancel(e, occ)) patch.canceladas = e.canceladas.filter((x) => x !== occ);
  } else { now = !e.done; patch = { done: now, doneAt: now ? Date.now() : 0 }; if (now && e.cancelada) Object.assign(patch, { cancelada: false, canceladaAt: 0 }); }
  Object.assign(e, patch);   // para que se vea al momento
  saveEv(src, id, patch);
  toast(now ? "¡Listo!" : "Lo regresé a pendiente");
  if ($("#sheetBg")) openEventDetail(src, id, occ); else schedule();
}
// Solo para saber: sale en el calendario pero no es algo por hacer (sin palomita). Aplica a toda la serie.
function toggleEvInfo(src, id, occ) {
  const e = findEv(src, id);
  if (!e) return;
  const patch = { info: !e.info };
  Object.assign(e, patch);
  saveEv(src, id, patch);
  toast(patch.info ? "Listo: sale en el calendario, sin palomita" : "Ahora sí lleva palomita");
  if ($("#sheetBg")) openEventDetail(src, id, occ); else schedule();
}
// Se canceló (por ejemplo, una junta que ya no va): queda tachada y en rojo, y ya no avisa. En las que se repiten, solo ese día.
function toggleEvCancel(src, id, occ) {
  const e = findEv(src, id);
  if (!e) return;
  let patch, now;
  if (isRepeat(e)) {
    const set = new Set(Array.isArray(e.canceladas) ? e.canceladas : []); now = !set.has(occ); now ? set.add(occ) : set.delete(occ); patch = { canceladas: [...set].sort().slice(-300) };
    if (now && evDone(e, occ)) patch.hechos = e.hechos.filter((x) => x !== occ);
  } else { now = !e.cancelada; patch = { cancelada: now, canceladaAt: now ? Date.now() : 0 }; if (now && e.done) Object.assign(patch, { done: false, doneAt: 0 }); }
  Object.assign(e, patch);
  saveEv(src, id, patch);
  toast(now ? (isRepeat(e) ? `Cancelada solo el ${fMed(occ)}; ya no te aviso` : "Cancelada: ya no te aviso") : "Ya no está cancelada");
  if ($("#sheetBg")) openEventDetail(src, id, occ); else schedule();
}
function openExtDetail(src, id) {
  const x = (S.ext[src]?.events || []).find((v) => v.id === id), meta = extMeta(src);
  if (!x || !meta) return;
  openSheet(`<div class="hd2"><h2>${esc(x.title)}</h2><button class="icon-btn" data-close aria-label="Cerrar">${I("x")}</button></div>
    <p class="eyebrow" style="color:${catColor(extCat(x, meta))}">${esc(catLabel(extCat(x, meta)))} · ${esc(meta.name)}</p>
    <div class="detail">
      <div class="dl">${I("clock")}<span>${esc(whenText(x))}</span></div>
      ${x.place ? `<div class="dl">${I("pin")}<span>${esc(x.place)}</span></div>` : ""}
      <div class="dl">${I("cal")}<span>${src === "notion" ? "Se edita en Notion (para moverlo a Trabajo o Personal, cambia su columna Calendario)." : "Se edita en su calendario."}</span></div>
      ${x.note ? `<div class="note">${esc(x.note)}</div>` : ""}
    </div>
    ${x.url ? `<a class="btn btn-ink btn-block" href="${esc(x.url)}" target="_blank" rel="noopener" style="margin-top:10px">${I("ext")}${src === "notion" ? "Abrir en Notion" : "Abrir link"}</a>` : ""}`);
}
function gcalUrl(e, iso) {
  const d = (iso || e.date).replace(/-/g, ""), p = new URLSearchParams({ action: "TEMPLATE", text: e.title || "Actividad" });
  if (e.allDay || !e.time) { const end = e.endDate && e.endDate > e.date ? e.endDate : iso || e.date; p.set("dates", `${d}/${addDays(end, 1).replace(/-/g, "")}`); }
  else { const en = fmtMin(Math.min(toMin(e.time) + (evDur(e) || 60), 1439)); p.set("dates", `${d}T${e.time.replace(":", "")}00/${d}T${en.replace(":", "")}00`); p.set("ctz", deviceTz()); }
  const det = [e.note, e.link].filter(Boolean).join("\n\n");
  if (det) p.set("details", det);
  if (e.place) p.set("location", e.place);
  return "https://calendar.google.com/calendar/render?" + p.toString();
}
function downloadIcs(e, iso) {
  const d = iso || e.date;
  const esc2 = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const utc = (iso2, t) => { const [y, m, dd] = iso2.split("-").map(Number), [h, mi] = t.split(":").map(Number); return new Date(y, m - 1, dd, h, mi).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mi Agenda//ES", "BEGIN:VEVENT", `UID:${e.id}-${d}@mi-oficina`, `DTSTAMP:${utc(todayISO(), "00:00")}`, `SUMMARY:${esc2(e.title)}`];
  if (e.allDay || !e.time) { const end = e.endDate && e.endDate > e.date ? e.endDate : d; L.push(`DTSTART;VALUE=DATE:${d.replace(/-/g, "")}`, `DTEND;VALUE=DATE:${addDays(end, 1).replace(/-/g, "")}`); }
  else L.push(`DTSTART:${utc(d, e.time)}`, `DTEND:${utc(d, fmtMin(Math.min(toMin(e.time) + (evDur(e) || 60), 1439)))}`);
  if (e.place) L.push(`LOCATION:${esc2(e.place)}`);
  const det = [e.note, e.link].filter(Boolean).join("\n\n");
  if (det) L.push(`DESCRIPTION:${esc2(det)}`);
  L.push("END:VEVENT", "END:VCALENDAR");
  const url = URL.createObjectURL(new Blob([L.join("\r\n")], { type: "text/calendar" }));
  const a = document.createElement("a"); a.href = url; a.download = (e.title || "actividad").replace(/[^\w\sáéíóúñü-]/gi, "").slice(0, 40) + ".ics";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function openTodo(id, pre = {}) {
  const t = id ? S.todos.find((x) => x.id === id) : null;
  const v = t ? { ...t, space: spaceOf(t) } : { t: "", due: pre.due || "", time: "", urgente: false, area: "", note: "", space: pre.space || "trabajo" };
  openSheet(`<h2>${t ? "Pendiente" : "Nuevo pendiente"}</h2>
    <div class="field">${spaceSeg(v.space)}</div>
    <label class="field"><span class="fl">¿Qué hay que hacer?</span><textarea class="input big" id="tdT" maxlength="300" autofocus>${esc(v.t)}</textarea></label>
    <div class="r2"><label class="field"><span class="fl">Para cuándo</span><input class="input" type="date" id="tdD" value="${esc(v.due || "")}"></label>
      <label class="field"><span class="fl">Hora (te aviso)</span><input class="input" type="time" id="tdH" value="${esc(v.time || "")}"></label></div>
    <div class="chips" style="margin:-4px 0 6px">${[["Hoy", 0], ["Mañana", 1], ["En una semana", 7]].map(([l, n]) => `<button type="button" class="chip" data-quick="${n}">${l}</button>`).join("")}<button type="button" class="chip" data-quick="">Sin fecha</button></div>
    <div class="inline" style="margin:10px 0">Urgente<label class="sw"><input type="checkbox" id="tdU" ${v.urgente ? "checked" : ""}><span></span></label></div>
    <div class="field"><span class="fl">Área</span><div class="chips" id="arBox">${areaChipsHtml(v.area, v.space)}</div></div>
    <label class="field"><span class="fl">Notas</span><textarea class="input" id="tdN" maxlength="2000">${esc(v.note || "")}</textarea></label>
    <div class="acts">${t ? `<button class="btn del" id="tdDel">${I("trash")}Borrar</button><button class="btn" id="tdDone">${t.done ? "Reabrir" : "Hecho"}</button>` : `<button class="btn" data-close>Cancelar</button>`}<button class="btn btn-ink" id="tdOk">Guardar</button></div>`,
  (root) => {
    wireSpace(root);
    $$("[data-quick]", root).forEach((b) => b.addEventListener("click", () => { $("#tdD", root).value = b.dataset.quick === "" ? "" : addDays(todayISO(), Number(b.dataset.quick)); if (b.dataset.quick === "") $("#tdH", root).value = ""; }));
    const save = (extra = {}) => {
      const txt = $("#tdT", root).value.trim();
      if (!txt) { $("#tdT", root).focus(); toast("Escribe qué hay que hacer"); return false; }
      const due = $("#tdD", root).value;
      put("pendientes", t ? t.id : null, { t: txt, due: ISO.test(due) ? due : "", time: ISO.test(due) ? $("#tdH", root).value : "", urgente: $("#tdU", root).checked, area: pressed(root, "[data-ar]")[0] || "", note: $("#tdN", root).value.trim(), space: pressed(root, "[data-sp]")[0] || "trabajo", ...(t ? {} : { done: false }), ...extra });
      return true;
    };
    $("#tdOk", root).addEventListener("click", () => { if (save()) { closeSheet(); toast(t ? "Pendiente actualizado" : "Pendiente agregado"); } });
    $("#tdDone", root)?.addEventListener("click", () => { if (save({ done: !t.done, doneAt: !t.done ? Date.now() : 0 })) { closeSheet(); toast(t.done ? "Reabierto" : "Hecho"); } });
    wireDelete($("#tdDel", root), () => { del("pendientes", t.id); closeSheet(); toast("Pendiente borrado"); });
    $("#tdT", root).addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !t) { e.preventDefault(); $("#tdOk", root).click(); } });
  });
}
function toggleTodo(id) {
  const t = S.todos.find((x) => x.id === id);
  if (!t) return;
  put("pendientes", id, { done: !t.done, doneAt: !t.done ? Date.now() : 0 });
  toast(t.done ? "Lo regresé a pendientes" : "Hecho");
}


const MES_IDX = (s) => { const x = plain(s).slice(0, 3); return MES3.findIndex((m) => plain(m) === x) + 1; };
// Una línea como "Mamá 8/12/1966", "Ana - 21 de diciembre" o "15 ene Luis".
function parseCumpleLine(line) {
  const s = String(line || "").trim();
  if (!s) return null;
  let m = s.match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})(?:\s*[\/\-.]\s*(\d{2,4}))?/), dia, mes, anio = null, rest;
  if (m) { dia = +m[1]; mes = +m[2]; if (m[3]) anio = m[3].length === 2 ? (Number(m[3]) > 30 ? 1900 : 2000) + Number(m[3]) : +m[3]; rest = s.replace(m[0], " "); }
  else {
    m = s.match(/(\d{1,2})\s*(?:de\s+)?(ene(?:ro)?|feb(?:rero)?|mar(?:zo)?|abr(?:il)?|may(?:o)?|jun(?:io)?|jul(?:io)?|ago(?:sto)?|sep(?:tiembre)?|set(?:iembre)?|oct(?:ubre)?|nov(?:iembre)?|dic(?:iembre)?)\.?(?:\s*(?:de|del)?\s*(\d{4}))?/i);
    if (!m) return null;
    dia = +m[1]; mes = MES_IDX(m[2].replace(/^set/i, "sep")); anio = m[3] ? +m[3] : null; rest = s.replace(m[0], " ");
  }
  if (!(mes >= 1 && mes <= 12 && dia >= 1 && dia <= new Date(2024, mes, 0).getDate())) return null;
  const name = rest.replace(/[-–—:,;·|()]+/g, " ").replace(/\s+/g, " ").trim();
  if (!name) return null;
  const y = new Date().getFullYear();
  return { name: name.slice(0, 60), dia, mes, anio: anio && anio > 1900 && anio <= y ? anio : "" };
}
function openCumple(id) {
  const c = id ? S.cumples.find((x) => x.id === id) : null;
  const v = c ? { ...c } : { name: "", dia: "", mes: "", anio: "", note: "" };
  const nx = c ? cumpleNext(c, todayISO()) : null, age = c && nx ? cumpleAge(c, nx) : null;
  openSheet(`<div class="hd2"><h2>${c ? esc(c.name) : "Nuevo cumpleaños"}</h2><button class="icon-btn" data-close aria-label="Cerrar">${I("x")}</button></div>
    ${c && nx ? `<p class="sub">${esc(cap(fLong(nx)))}${age ? ` · cumple ${age}` : ""}</p>` : ""}
    <label class="field"><span class="fl">¿De quién?</span><input class="input" id="cuN" maxlength="60" value="${esc(v.name)}" autofocus></label>
    <div class="r3"><label class="field"><span class="fl">Día</span><input class="input" id="cuD" type="number" min="1" max="31" inputmode="numeric" value="${esc(v.dia)}"></label>
      <label class="field"><span class="fl">Mes</span><select class="input" id="cuM"><option value="">—</option>${MESES.map((mm, i) => `<option value="${i + 1}" ${Number(v.mes) === i + 1 ? "selected" : ""}>${cap(mm)}</option>`).join("")}</select></label>
      <label class="field"><span class="fl">Año (opcional)</span><input class="input" id="cuA" type="number" min="1900" max="${new Date().getFullYear()}" inputmode="numeric" value="${esc(v.anio || "")}"></label></div>
    <label class="field"><span class="fl">Notas (ideas de regalo, etc.)</span><textarea class="input" id="cuT" maxlength="500">${esc(v.note || "")}</textarea></label>
    <div class="acts">${c ? `<button class="btn del" id="cuDel">${I("trash")}Borrar</button>` : ""}<button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="cuOk">Guardar</button></div>`,
  (root) => {
    $("#cuOk", root).addEventListener("click", () => {
      const name = $("#cuN", root).value.trim(), dia = Number($("#cuD", root).value), mes = Number($("#cuM", root).value), anio = Number($("#cuA", root).value) || "";
      if (!name) { $("#cuN", root).focus(); toast("¿De quién es?"); return; }
      if (!(mes >= 1 && mes <= 12 && dia >= 1 && dia <= new Date(2024, mes, 0).getDate())) { toast("Revisa el día y el mes"); return; }
      put("cumples", c ? c.id : null, { name, dia, mes, anio: anio > 1900 && anio <= new Date().getFullYear() ? anio : "", note: $("#cuT", root).value.trim() });
      closeSheet(); toast("Cumpleaños guardado");
    });
    wireDelete($("#cuDel", root), () => { del("cumples", c.id); closeSheet(); toast("Cumpleaños borrado"); });
  });
}
function openCumplesBulk() {
  openSheet(`<div class="hd2"><h2>Pegar varios cumpleaños</h2><button class="icon-btn" data-close aria-label="Cerrar">${I("x")}</button></div>
    <p class="sub">Uno por renglón, con el nombre y la fecha. El año es opcional.</p>
    <textarea class="input" id="cbT" style="min-height:180px" placeholder="Mamá 8/12/1966&#10;Ana - 21 de diciembre&#10;Luis 3 ene"></textarea>
    <p class="preview" id="cbP">Escribe o pega tu lista.</p>
    <div class="acts"><button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="cbOk" disabled>Agregar</button></div>`,
  (root) => {
    const ta = $("#cbT", root), pv = $("#cbP", root), ok = $("#cbOk", root);
    const isDup = (g) => S.cumples.some((c) => plain(c.name) === plain(g.name) && Number(c.dia) === g.dia && Number(c.mes) === g.mes);
    let good = [];
    const upd = () => {
      const lines = ta.value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      good = []; const bad = [];
      for (const l of lines) { const c = parseCumpleLine(l); if (c) good.push(c); else bad.push(l); }
      const dup = good.filter(isDup).length;
      pv.innerHTML = !lines.length ? "Escribe o pega tu lista." : `Se van a agregar <b>${good.length - dup}</b>${dup ? ` (${dup} ${dup === 1 ? "ya estaba" : "ya estaban"})` : ""}.${bad.length ? ` No entendí ${bad.length === 1 ? "este renglón" : "estos renglones"}: ${bad.slice(0, 3).map((b) => `“${esc(b.slice(0, 40))}”`).join(", ")}${bad.length > 3 ? "…" : ""}` : ""}`;
      ok.disabled = !(good.length - dup);
    };
    ta.addEventListener("input", upd);
    ok.addEventListener("click", () => {
      let n = 0;
      for (const g of good) { if (isDup(g)) continue; put("cumples", null, g); n++; }
      closeSheet(); toast(plural(n, "cumpleaños agregado", "cumpleaños agregados"));
    });
  });
}

function openCal(id) {
  const c = id ? cals().find((x) => x.id === id) : null;
  const v = c ? { ...c, space: spaceOf(c) } : { name: "", url: "", on: true, space: "personal" };
  openSheet(`<h2>${c ? "Calendario" : "Agregar un calendario"}</h2>
    <p class="sub">De Google o iCloud (lo que ves en Notion Calendar), Apple u Outlook.</p>
    <div class="field"><span class="fl">¿Cuenta como?</span>${spaceSeg(v.space)}</div>
    <label class="field"><span class="fl">Nombre</span><input class="input" id="cN" maxlength="40" value="${esc(v.name)}" placeholder="Ej. Mi Google" autofocus></label>
    <label class="field"><span class="fl">Link del calendario</span><input class="input" id="cU" maxlength="1000" inputmode="url" value="${esc(v.url)}" placeholder="https://….ics o webcal://…"></label>
    ${c ? `<div class="inline">Mostrarlo<label class="sw"><input type="checkbox" id="cOn" ${c.on !== false ? "checked" : ""}><span></span></label></div>` : ""}
    <div class="acts">${c ? `<button class="btn del" id="cDel">${I("trash")}Quitar</button>` : ""}<button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="cOk">Guardar</button></div>`,
  (root) => {
    wireChips(root, "[data-sp]");
    $("#cOk", root).addEventListener("click", () => {
      const name = $("#cN", root).value.trim() || "Calendario", url = $("#cU", root).value.trim();
      if (!/^(webcals?|https?):\/\/\S+$/i.test(url)) { toast("Pega el link completo (https://… o webcal://…)"); $("#cU", root).focus(); return; }
      const rec = { id: c ? c.id : "c" + newId().slice(0, 9), name, url, on: c ? $("#cOn", root).checked : true, space: pressed(root, "[data-sp]")[0] || "personal" };
      putProf({ cals: c ? cals().map((x) => (x.id === c.id ? rec : x)) : [...cals(), rec].slice(0, 10) });
      closeSheet(); toast(c ? "Calendario guardado" : "Listo. Sus eventos aparecen cuando se sincronice");
    });
    wireDelete($("#cDel", root), () => { putProf({ cals: cals().filter((x) => x.id !== c.id) }); closeSheet(); toast("Calendario quitado"); });
  });
}
function openArea(k, space) {
  const a = k ? area(k) : null;
  const v = a ? { ...a } : { l: "", c: PALETTE[areas(space).length % PALETTE.length], space: space || "trabajo" };
  openSheet(`<h2>${a ? "Área" : `Nueva área de ${catLabel(v.space).toLowerCase()}`}</h2>
    <label class="field"><span class="fl">Nombre</span><input class="input" id="aN" maxlength="24" value="${esc(v.l)}" autofocus></label>
    <div class="field"><span class="fl">Color</span><div class="colors">${PALETTE.map((x) => `<button type="button" data-col data-v="${x}" style="background:${x}" aria-label="Color" aria-pressed="${x.toLowerCase() === String(v.c).toLowerCase()}"></button>`).join("")}</div></div>
    <div class="acts">${a ? `<button class="btn del" id="aDel">${I("trash")}Borrar</button>` : ""}<button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="aOk">Guardar</button></div>`,
  (root) => {
    wireChips(root, "[data-col]");
    $("#aOk", root).addEventListener("click", () => {
      const l = $("#aN", root).value.trim();
      if (!l) { $("#aN", root).focus(); return; }
      const c = pressed(root, "[data-col]")[0] || v.c, list = allAreas();
      putProf({ areas: a ? list.map((x) => (x.k === a.k ? { ...x, l, c } : x)) : [...list, { k: "a" + newId().slice(0, 7), l, c, space: v.space }].slice(0, 40) });
      closeSheet(); toast("Área guardada");
    });
    wireDelete($("#aDel", root), () => { putProf({ areas: allAreas().filter((x) => x.k !== a.k) }); closeSheet(); toast("Área borrada"); });
  });
}

/* ---------- Avisos (push) ---------- */
function devName(t) {
  const ua = t.device || "";
  const os = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Macintosh/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "Otro";
  const br = /Edg\//.test(ua) ? "Edge" : /CriOS|Chrome\//.test(ua) ? "Chrome" : /Firefox|FxiOS/.test(ua) ? "Firefox" : /Safari/.test(ua) ? "Safari" : "";
  return os === "iPhone" || os === "iPad" ? os + (t.host && /github\.io$/.test(t.host) ? " (dirección vieja)" : "") : os + (br ? " · " + br : "");
}
// Lo que se ve en Ajustes → Avisos: dónde están activados, cuándo revisó el robot y cómo le fue a la prueba.
function pushDiagRows() {
  if (S.demo || !S.user) return "";
  const devs = (S.pushDevs || []).slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)), mine = localStore("oficina.push");
  const devTxt = !S.pushDevs ? "<span>Buscando…</span>" : !devs.length
    ? `<span class="st-err">En ninguno todavía. En tu cel abre la app desde el ícono de la pantalla de inicio y toca Activar.</span>`
    : `<span>${devs.map((d) => esc(devName(d)) + (d.token && d.token === mine ? " · este" : "") + (d.createdAt ? " · desde el " + esc(fMed(isoOf(new Date(d.createdAt)))) : "")).join("<br>")}</span>`;
  const rb = S.robot, at = rb && rb.at;
  const robotTxt = !rb ? "<span>Buscando…</span>" : !at ? "<span>Todavía no revisa con la versión nueva. Espera unos minutos.</span>"
    : Date.now() - at <= 25 * 60000 ? `<span class="st-ok">Revisó ${esc(ago(at))}. Va bien.</span>`
      : `<span class="st-err">Revisó ${esc(ago(at))}. Va muy lento y por eso no te llegan los avisos: falta conectar el reloj (cron-job.org).</span>`;
  const ped = (rb && rb.pruebaPedida) || 0, env = (rb && rb.pruebaEnviada) || 0;
  const pruebaTxt = !ped || Date.now() - ped > 86400000 ? ""
    : ped > env ? `<span>Pedida ${esc(ago(ped))}. Te llega en la siguiente revisión del robot.</span>`
      : rb.pruebaOk ? `<span class="st-ok">Mandada ${esc(ago(env))} a ${rb.pruebaOk} de ${plural(rb.cels || rb.pruebaOk, "dispositivo", "dispositivos")}.</span><span>Si no te salió en el cel, revisa en el iPhone: Configuración → Notificaciones → Mi Agenda → Permitir.</span>`
        : `<span class="st-err">No se pudo mandar a ningún dispositivo. En tu cel vuelve a tocar Activar.</span>`;
  return `<div class="set-row"><div class="sx"><b>Dónde te llegan</b>${devTxt}</div></div>
      <div class="set-row"><div class="sx"><b>Robot de avisos</b>${robotTxt}</div></div>
      ${pruebaTxt ? `<div class="set-row"><div class="sx"><b>Aviso de prueba</b>${pruebaTxt}</div></div>` : ""}`;
}
function pushStateText() {
  if (S.demo) return "En la demo no se mandan avisos. Entra con Google para activarlos.";
  if (!("Notification" in window) || !("serviceWorker" in navigator)) return IS_IOS ? `En iPhone: primero agrega la app a tu pantalla de inicio${ON_GH ? ` desde ${FB_APP_SHORT}` : ""} y ábrela desde ahí.` : "Este navegador no permite avisos.";
  if (Notification.permission === "granted" && localStore("oficina.push")) return "Activados.";
  if (Notification.permission === "denied") return "Bloqueados. Actívalos en los ajustes del cel para esta app.";
  return "Toca Activar para recibir avisos aquí.";
}
async function enablePush() {
  if (S.demo) { toast("En la demo no hay avisos"); return; }
  if (!("Notification" in window) || !("serviceWorker" in navigator)) { toast(pushStateText()); return; }
  try {
    const M = await import(FB + "firebase-messaging.js");
    if (!(await M.isSupported())) { toast("Este navegador no permite avisos con la app cerrada"); return; }
    const perm = await Notification.requestPermission();
    if (perm !== "granted") { toast("No se activaron los avisos"); render(); return; }
    const reg = await navigator.serviceWorker.register("sw.js"); await navigator.serviceWorker.ready;
    const had = localStore("oficina.push") || "";
    const token = await M.getToken(M.getMessaging(fb.app), { vapidKey: VAPID_KEY, serviceWorkerRegistration: reg });
    if (!token) { toast("No se pudo registrar este dispositivo"); return; }
    const tRef = docRef("avisos", "t-" + hashStr(token).toString(36)), info = { token, device: (navigator.userAgent || "").slice(0, 140), host: location.host, app: isStandalone() };
    if (had === token) await fb.F.setDoc(tRef, info, { merge: true });
    else await fb.F.setDoc(tRef, { ...info, createdAt: Date.now() });
    localStore("oficina.push", token);
    // La prueba la manda el robot (igual que los avisos de verdad), así se ve si de verdad llegan.
    await fb.F.setDoc(docRef("estado", "avisos"), { pruebaPedida: Date.now() }, { merge: true });
    toast(had === token ? "Pedí un aviso de prueba: te llega en la siguiente revisión" : "Listo, te avisaré aquí. Te mando una prueba en unos minutos", { ms: 5000 });
    render();
  } catch (e) { console.error(e); toast(e && e.code === "permission-denied" ? "Firebase no dio permiso. Faltan las reglas nuevas." : "No se pudieron activar: " + ((e && (e.code || e.message)) || "error")); }
}

let toastTimer = 0;
// toast("Guardado") o toast("Movido", { undo: () => ..., ms: 6000 })
function toast(msg, o = {}) {
  const root = $("#toastRoot");
  root.innerHTML = `<div class="toast" role="status"><span>${esc(msg)}</span>${o.undo ? `<button type="button" class="toast-btn">Deshacer</button>` : ""}</div>`;
  clearTimeout(toastTimer);
  if (o.undo) root.querySelector(".toast-btn").onclick = () => { clearTimeout(toastTimer); root.innerHTML = ""; o.undo(); };
  toastTimer = setTimeout(() => (root.innerHTML = ""), o.ms || (o.undo ? 7000 : 2600));
}
const saveSet = (k, set) => localStore(k, JSON.stringify([...set]));

/* ---------- Clics (un solo escucha para toda la app) ---------- */
document.addEventListener("click", (ev) => {
  const g = ev.target.closest("[data-go]");
  if (g) { go(g.dataset.go); return; }
  const el = ev.target.closest("[data-act]");
  if (!el) return;
  const d = el.dataset, act = d.act, r = route();
  switch (act) {
    case "fab": { const tab = TABS.find((t) => t.k === r.v) || TABS[0]; tab.add && tab.add(); break; }
    case "add-ev": openEvent(null, { date: d.date || S.sel || todayISO() }); break;
    case "add-todo": openTodo(null, { space: d.space || (S.todoCat === "personal" ? "personal" : "trabajo") }); break;
    case "add-cumple": openCumple(); break;
    case "ev": openEventDetail(d.src || "mio", d.id, d.date); break;
    case "fase-done": toggleFase(d.src || "mio", d.id, d.fid); break;
    case "fase-quick": toggleFase(d.src || "mio", d.id, d.fid, { reopen: false }); break;
    case "ev-done": toggleEvDone(d.src || "mio", d.id, d.date); break;
    case "ev-cancel": toggleEvCancel(d.src || "mio", d.id, d.date); break;
    case "ev-info": toggleEvInfo(d.src || "mio", d.id, d.date); break;
    case "ext": openExtDetail(d.src, d.id); break;
    case "todo": openTodo(d.id); break;
    case "todo-done": toggleTodo(d.id); break;
    case "cumple": openCumple(d.id); break;
    case "cumple-bulk": openCumplesBulk(); break;
    case "cat": { if (S.show.has(d.k)) { if (S.show.size > 1) S.show.delete(d.k); else toast("Deja al menos una categoría"); } else S.show.add(d.k); saveSet("agenda.ver", S.show); render(); break; }
    case "extra": S.extras.has(d.k) ? S.extras.delete(d.k) : S.extras.add(d.k); saveSet("agenda.extras", S.extras); render(); break;
    case "day": S.sel = d.date; if (d.date.slice(0, 7) !== S.month) S.month = d.date.slice(0, 7); render(); if (matchMedia("(max-width: 999px)").matches) $(".day")?.scrollIntoView({ behavior: "smooth", block: "nearest" }); break;
    case "month": S.month = d.d === "0" ? todayISO().slice(0, 7) : addMonths(S.month, Number(d.d)); S.sel = d.d === "0" ? todayISO() : S.month === todayISO().slice(0, 7) ? todayISO() : `${S.month}-01`; render(); break;
    case "calview": S.calView = d.v; localStore("oficina.calView", d.v); render(); break;
    case "todoCat": S.todoCat = d.v; S.todoArea = ""; if (d.v !== "todos") S.quickCat = d.v; render(); break;
    case "qcat": S.quickCat = S.quickCat === "trabajo" ? "personal" : "trabajo"; render(); break;
    case "todoF": S.todoF = d.v; render(); break;
    case "todoArea": S.todoArea = d.v; render(); break;
    case "clear-done": { const done = S.todos.filter((t) => t.done && (S.todoCat === "todos" || spaceOf(t) === S.todoCat)); if (!el.dataset.armed) { el.dataset.armed = "1"; el.textContent = `¿Quitar ${plural(done.length, "pendiente hecho", "pendientes hechos")}? Toca otra vez`; return; } done.forEach((t) => del("pendientes", t.id)); toast("Listo"); break; }
    case "theme": document.documentElement.setAttribute("data-theme", d.v); localStore("oficina.tema", d.v); setThemeColor(); render(); break;
    case "save-name": putProf({ name: $("#setName").value.trim().slice(0, 30) }); toast("Guardado"); break;
    case "push": enablePush(); break;
    case "av-dia": { const cur = new Set((S.prof.avisos && S.prof.avisos.dias) || [1, 2, 3, 4, 5]); const n = Number(d.v); cur.has(n) ? cur.delete(n) : cur.add(n); putProf({ avisos: { dias: [...cur].sort() } }); break; }
    case "cal-add": openCal(); break;
    case "cal-edit": openCal(d.id); break;
    case "area-add": openArea(null, d.space); break;
    case "area-edit": openArea(d.k); break;
    case "notion-save": { const v = $("#setNotion").value.trim(); if (v && !/[0-9a-f]{32}/i.test(v.replace(/-/g, ""))) { toast("Ese link no parece de una base de Notion"); return; } putProf({ notion: { db: v, on: !!v } }); toast(v ? "Guardado. En unos minutos se conecta" : "Notion desconectado"); break; }
    case "notion-off": putProf({ notion: { db: "", on: false } }); toast("Notion desconectado"); break;
    case "notion-cat": putProf({ notion: { cat: d.v } }); toast(`Lo de Notion irá a ${catLabel(d.v)}`); break;
    case "copy": { const ok = d.ok || "Link copiado"; if (navigator.clipboard) navigator.clipboard.writeText(d.v).then(() => toast(ok), () => toast("No se pudo copiar: mantén presionada la dirección")); else toast("Mantén presionada la dirección para copiarla"); break; }
    case "signout": stopAll(); fb.U.signOut(fb.auth); break;
    case "demo-exit": endDemo(); break;
    case "demo": startDemo(); break;
    case "signin": signIn(); break;
  }
});
document.addEventListener("change", (ev) => {
  const el = ev.target.closest("[data-change]");
  if (!el) return;
  const k = el.dataset.change;
  if (k.startsWith("av-")) putProf({ avisos: { [k.slice(3)]: el.type === "checkbox" ? el.checked : el.value } });
  else if (k === "feed") putProf({ feed: { on: el.checked } });
});
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && $("#sheetBg")) closeSheet(); });
document.addEventListener("submit", (ev) => {
  const f = ev.target.closest("[data-form]");
  if (!f) return;
  ev.preventDefault();
  if (f.dataset.form === "quick-todo") {
    const inp = f.querySelector("input"), v = inp.value.trim();
    if (!v) { inp.focus(); return; }
    inp.value = "";
    const space = S.todoCat === "todos" ? S.quickCat : S.todoCat;
    put("pendientes", null, { t: v.slice(0, 300), due: "", time: "", urgente: false, area: "", note: "", done: false, space });
    toast(`Pendiente agregado a ${catLabel(space)}`);
  }
});

/* ---------- Arrastrar barras a otro día (en la compu, con mouse o trackpad) ---------- */
let drag = null, dragEndedAt = 0;   // dragEndedAt: el clic que el navegador manda justo al soltar no debe abrir nada
const canDrag = () => matchMedia("(pointer: fine) and (min-width: 760px)").matches;
// Fecha de la casilla del mes que está bajo el puntero (aunque haya barras encima).
function dateAt(x, y) {
  for (const wk of document.querySelectorAll(".cal .wk")) {
    const r = wk.getBoundingClientRect();
    if (y < r.top || y > r.bottom || x < r.left || x > r.right) continue;
    const c = Math.min(6, Math.max(0, Math.floor(((x - r.left) / r.width) * 7)));
    return wk.querySelectorAll(".cell")[c]?.dataset.date || null;
  }
  return null;
}
// Qué se está moviendo y qué días ocupa.
function dragInfo(b) {
  const k = b.dataset.drag, id = b.dataset.id;
  if (k === "todo") { const t = S.todos.find((x) => x.id === id); return t && t.due ? { k, t, s: t.due, end: t.due } : null; }
  const src = b.dataset.src, e = findEv(src, id);
  if (!e) return null;
  if (k === "fase") { const f = (e.fases || []).find((x) => x.id === b.dataset.fid); return f && f.date ? { k, src, e, f, s: f.date, end: f.date } : null; }
  if (isRepeat(e)) return { k: "serie", src, e, occ: b.dataset.date, s: b.dataset.date, end: b.dataset.date };
  return { k: "ev", src, e, s: e.date, end: e.endDate && e.endDate > e.date ? e.endDate : e.date };
}
function startDrag() {
  const b = drag.bar;
  if (!b.dataset.drag) {
    const why = b.dataset.nodrag;
    toast(why === "cumple" ? "Los cumpleaños no se mueven" : `Esto viene de ${why}: muévelo allá y aquí se actualiza solo`);
    drag.blocked = true; return;
  }
  const info = dragInfo(b);
  if (!info) { drag.blocked = true; return; }
  const r = b.getBoundingClientRect(), g = document.createElement("div");
  g.className = "drag-ghost";
  g.style.cssText = `width:${Math.max(90, Math.min(r.width, 240))}px;--c:${b.style.getPropertyValue("--c")}`;
  g.textContent = b.textContent.trim();
  document.body.appendChild(g);
  Object.assign(drag, { on: true, info, ghost: g, dx: drag.x0 - r.left, dy: drag.y0 - r.top });
  document.body.classList.add("is-dragging");
  getSelection()?.removeAllRanges();
  document.querySelectorAll(".wk .bar[data-drag]").forEach((x) => { if (x.dataset.id === b.dataset.id && x.dataset.drag === b.dataset.drag && (x.dataset.fid || "") === (b.dataset.fid || "")) x.classList.add("dragging"); });
}
function paintDrop() {
  document.querySelectorAll(".cal .cell.drop").forEach((c) => c.classList.remove("drop"));
  if (!drag.to) return;
  const dl = diffDays(drag.from, drag.to), s = addDays(drag.info.s, dl), e = addDays(drag.info.end, dl);
  document.querySelectorAll(".cal .cell").forEach((c) => { if (c.dataset.date >= s && c.dataset.date <= e) c.classList.add("drop"); });
}
function endDrag(d) {
  d.ghost?.remove();
  document.body.classList.remove("is-dragging");
  document.querySelectorAll(".wk .bar.dragging").forEach((x) => x.classList.remove("dragging"));
  document.querySelectorAll(".cal .cell.drop").forEach((c) => c.classList.remove("drop"));
}
document.addEventListener("pointerdown", (ev) => {
  if (ev.button !== 0 || ev.pointerType === "touch" || !canDrag()) return;
  const bar = ev.target.closest(".wk .bar"), from = bar && dateAt(ev.clientX, ev.clientY);
  if (from) drag = { bar, from, to: from, x0: ev.clientX, y0: ev.clientY, on: false };
});
document.addEventListener("pointermove", (ev) => {
  if (!drag || drag.blocked) return;
  if (!drag.on) { if (Math.abs(ev.clientX - drag.x0) + Math.abs(ev.clientY - drag.y0) < 6) return; startDrag(); if (!drag.on) return; }
  ev.preventDefault();
  drag.ghost.style.transform = `translate(${ev.clientX - drag.dx}px, ${ev.clientY - drag.dy}px)`;
  const to = dateAt(ev.clientX, ev.clientY);
  if (to !== drag.to) { drag.to = to; paintDrop(); }
});
document.addEventListener("pointerup", () => {
  const d = drag;
  drag = null;
  if (!d || (!d.on && !d.blocked)) return;
  dragEndedAt = Date.now();   // para que soltar no abra la actividad
  if (!d.on) return;
  endDrag(d);
  if (d.to && d.to !== d.from) dropTo(d.info, diffDays(d.from, d.to), d.to);
  else if (d.pending) render();
});
const cancelDrag = () => { const d = drag; drag = null; if (d && d.on) { endDrag(d); dragEndedAt = Date.now(); if (d.pending) render(); } };
document.addEventListener("pointercancel", cancelDrag);
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && drag && drag.on) cancelDrag(); });
document.addEventListener("click", (ev) => { if (Date.now() - dragEndedAt < 80) { ev.preventDefault(); ev.stopImmediatePropagation(); } }, true);

const applyEv = (src, id, patch) => { const cur = findEv(src, id); if (cur) Object.assign(cur, patch); saveEv(src, id, patch); schedule(); };
function dropTo(info, dl, to) {
  const sh = (iso) => addDays(iso, dl);
  S.sel = to;
  if (info.k === "todo") {
    const id = info.t.id, old = info.t.due, set = (due) => { info.t.due = due; put("pendientes", id, { due }); schedule(); };
    set(sh(old)); toast(`Pendiente movido al ${fLong(sh(old))}`, { undo: () => set(old) }); return;
  }
  const { src, e } = info;
  if (info.k === "fase") {
    const fid = info.f.id, old = info.f.date;
    const set = (date) => { const cur = findEv(src, e.id); if (!cur) return; const fases = (cur.fases || []).map((f) => (f.id === fid ? { ...f, date } : f)); applyEv(src, e.id, { fases, fasesN: fases.length }); };
    set(sh(old)); toast(`Fase movida al ${fLong(sh(old))}`, { undo: () => set(old) }); return;
  }
  if (info.k === "ev") {
    const before = { date: e.date }, after = { date: sh(e.date) };
    if (e.endDate) { before.endDate = e.endDate; after.endDate = sh(e.endDate); }
    applyEv(src, e.id, after); toast(`Movida al ${fLong(after.date)}`, { undo: () => applyEv(src, e.id, before) }); return;
  }
  schedule();
  openMoveChoice(src, e.id, info.occ, to, dl);
}
// Toda la serie se recorre: inicio, días de la semana, fechas quitadas y las ya marcadas como listas.
function seriesShift(src, e, dl) {
  const sh = (iso) => addDays(iso, dl), p = { date: sh(e.date) };
  if (src !== "pareja" && e.repeat === "semanal" && Array.isArray(e.dias) && e.dias.length) p.dias = e.dias.map((d) => (((Number(d) + dl) % 7) + 7) % 7).sort((a, b) => a - b);
  if (exOf(e).length) p.exdates = e.exdates.map(sh);
  if (Array.isArray(e.hechos) && e.hechos.length) p.hechos = e.hechos.map(sh);
  if (Array.isArray(e.canceladas) && e.canceladas.length) p.canceladas = e.canceladas.map(sh);
  return p;
}
function openMoveChoice(src, id, occ, to, dl) {
  const e = findEv(src, id);
  if (!e) return;
  const moved = seriesShift(src, e, dl), before = Object.fromEntries(Object.keys(moved).map((k) => [k, Array.isArray(e[k]) ? e[k].slice() : e[k]]));
  const allTxt = e.repeat === "semanal" ? repText({ ...e, ...moved }).replace(/ \(sin .*\)$/, "") : `Todas las fechas, ${plural(Math.abs(dl), "día", "días")} ${dl > 0 ? "después" : "antes"}`;
  openSheet(`<h2>Mover “${esc(e.title || "Actividad")}”</h2>
    <p class="sub">${esc(repText(e))}. ¿Mueves solo este día o toda la serie?</p>
    <div class="choose">
      <button id="mOne">${I("cal")}Solo este día<small>${esc(cap(fMed(occ)))} → ${esc(fMed(to))}</small></button>
      <button id="mAll">${I("repeat")}Toda la serie<small>${esc(allTxt)}</small></button>
    </div>
    <div class="acts"><button class="btn" data-close>Cancelar</button></div>`,
  (root) => {
    $("#mOne", root).addEventListener("click", () => { closeSheet(); moveOne(src, id, occ, to); });
    $("#mAll", root).addEventListener("click", () => { closeSheet(); applyEv(src, id, moved); toast("Moví toda la serie", { undo: () => applyEv(src, id, before) }); });
  });
}
// Solo una fecha: se quita de la serie y queda una copia suelta en el día nuevo.
function moveOne(src, id, occ, to) {
  const e = findEv(src, id);
  if (!e || !ISO.test(occ || "")) return;
  const oldEx = exOf(e).slice();
  const { id: _id, notionId, createdAt, updatedAt, exdates, hechos, canceladas, cancelada, canceladaAt, dias, done, doneAt, endDate, fases, fasesN, ...rest } = e;
  const copy = { ...rest, date: to, repeat: "no" };
  if (Array.isArray(hechos) && hechos.includes(occ)) Object.assign(copy, { done: true, doneAt: Date.now() });
  if (Array.isArray(canceladas) && canceladas.includes(occ)) Object.assign(copy, { cancelada: true, canceladaAt: Date.now() });
  applyEv(src, id, { exdates: [...new Set([...oldEx, occ])].sort().slice(-300) });
  const nid = saveEv(src, null, copy);
  toast(`Moví solo el ${fMed(occ)} al ${fMed(to)}`, { undo: () => { applyEv(src, id, { exdates: oldEx }); if (nid) (src === "pareja" ? delPareja(nid) : del("eventos", nid)); } });
}

/* ---------- Entrar ---------- */
const FB_APP_SHORT = FB_APP_URL.replace("https://", "").replace(/\/$/, "");
function moveHtml() {
  return `<div class="mover"><b>En la app del iPhone, Google ya no deja entrar desde esta dirección.</b> Ábrela desde su dirección nueva: es la misma agenda, con todo lo tuyo.
    <span class="url">${FB_APP_SHORT}</span>
    <ol><li>Toca <b>Copiar dirección</b>.</li><li>Abre <b>Safari</b> y pégala arriba.</li><li>Toca Compartir → <b>Agregar a inicio</b>.</li><li>Abre la app nueva y entra con Google. Este ícono ya lo puedes borrar.</li></ol>
    <button class="btn btn-ink btn-block" data-act="copy" data-v="${FB_APP_URL}" data-ok="Copiada. Ahora pégala en Safari">Copiar dirección</button></div>`;
}
function renderSignIn() {
  window.__agendaVivo = true;
  const move = needsMove();
  // En Safari del iPhone (sin agregarla a inicio) sí se puede entrar aquí, pero la app de inicio conviene hacerla desde la dirección nueva.
  const tip = IS_IOS && ON_GH && !move ? `<p class="hint" style="margin-top:14px;font-size:13.5px;color:var(--muted)">¿La quieres como app en el iPhone? Agrégala a inicio desde <b>${FB_APP_SHORT}</b> (ahí sí te deja entrar con Google).</p>` : "";
  app.innerHTML = `<div class="signin"><div class="signin-in">
    <h1>Mi Agenda</h1>
    <p>Tu trabajo, tu día a día y tus planes en pareja, en un solo calendario.</p>
    ${move ? moveHtml() : `<ul><li><i class="dot" style="background:${catColor("trabajo")}"></i> Trabajo · <i class="dot" style="background:${catColor("personal")}"></i> Personal · <i class="dot" style="background:${catColor("pareja")}"></i> Pareja</li><li>Actividades con hora, duración y fases</li><li>Pendientes y cumpleaños</li><li>Avisos al cel y resumen del día</li></ul>
    <button class="btn btn-ink btn-block g-btn" data-act="signin" style="min-height:48px">${GOOGLE}Entrar con Google</button>`}
    <button class="btn btn-text btn-block" data-act="demo" style="margin-top:8px">Ver la demo sin cuenta</button>${tip}
  </div></div>`;
}
function authMsg(e) {
  const c = (e && e.code) || "";
  if (c === "auth/unauthorized-domain") return "Falta autorizar este sitio en Firebase → Authentication → Settings → Authorized domains: " + location.hostname;
  if (c === "auth/network-request-failed") return "Sin internet. Vuelve a intentar.";
  if (c === "auth/web-storage-unsupported") return "Este navegador no deja guardar la sesión (¿estás en modo privado?).";
  return `No se pudo iniciar sesión${c ? ` (${c.replace("auth/", "")})` : ""}.`;
}
async function signIn() {
  if (needsMove()) { render(); return; }
  try { await loadFirebase(); } catch (e) { toast("No se pudo cargar Firebase. Revisa tu internet."); return; }
  const provider = new fb.U.GoogleAuthProvider();
  const redirect = () => { localStore("agenda.redir", "1"); provider.setCustomParameters({ prompt: "select_account" }); return fb.U.signInWithRedirect(fb.auth, provider).catch((e) => toast(authMsg(e), { ms: 6000 })); };
  // En la app de inicio del iPhone las ventanitas de Google no regresan a la app: se entra yendo a Google y volviendo.
  if (IS_IOS && isStandalone()) return redirect();
  try { await fb.U.signInWithPopup(fb.auth, provider); }
  catch (e) {
    const c = e && e.code;
    if (c === "auth/popup-blocked" || c === "auth/operation-not-supported-in-this-environment") redirect();
    else if (c !== "auth/popup-closed-by-user" && c !== "auth/cancelled-popup-request") toast(authMsg(e), { ms: 6000 });
  }
}
function renderError() {
  window.__agendaVivo = true;
  app.innerHTML = `<div class="signin"><div class="err-card"><h2>Algo no salió</h2><p>${esc(S.error)}</p>
    <div class="acts"><button class="btn btn-ink" onclick="location.reload()">Reintentar</button>${S.user ? `<button class="btn" data-act="signout">Salir</button>` : ""}</div></div></div>`;
}
function setThemeColor() { requestAnimationFrame(() => { const c = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(); const m = $('meta[name="theme-color"]'); if (m && c) m.setAttribute("content", c); }); }

/* ---------- Arranque ---------- */
window.addEventListener("hashchange", () => { closeSheet(); render(); window.scrollTo(0, 0); });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", setThemeColor);
setThemeColor();
setInterval(() => { const a = document.activeElement; if (!$("#sheetBg") && !(a && a.tagName === "INPUT" && app.contains(a))) render(); }, 60000);
// Atajos de la pantalla de inicio (manifest): ?nuevo=actividad | evento | pendiente | personal | cumple
const nuevo = new URLSearchParams(location.search).get("nuevo");
function openNuevo() {
  if (!nuevo) return;
  history.replaceState(null, "", location.pathname + location.hash);
  setTimeout(() => (nuevo === "evento" || nuevo === "actividad" ? openEvent() : nuevo === "cumple" ? openCumple() : openTodo(null, { space: nuevo === "personal" ? "personal" : "trabajo" })), 50);
}
// Cuando se publica una versión nueva, el service worker nuevo toma el control y la app se recarga sola
// (si hay una hoja abierta, espera a que se cierre para no perder lo que se está escribiendo).
if ("serviceWorker" in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  const reloadWhenFree = () => { if (reloading) return; if ($("#sheetBg")) { setTimeout(reloadWhenFree, 2000); return; } reloading = true; location.reload(); };
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController) reloadWhenFree(); });
  navigator.serviceWorker.register("sw.js").then((reg) => { reg.update && reg.update().catch(() => {}); }).catch(() => {});
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") navigator.serviceWorker.getRegistration().then((r) => r && r.update().catch(() => {})); });
}

if (new URLSearchParams(location.search).has("demo") || localStore("oficina.modo") === "demo") { startDemo(); openNuevo(); }
else {
  loadFirebase().then(({ auth, U }) => {
    // Al volver de Google (entrada por redirección), si algo falló se dice qué.
    if (localStore("agenda.redir")) { localStore("agenda.redir", null); U.getRedirectResult(auth).catch((e) => { console.error(e); toast(authMsg(e), { ms: 8000 }); }); }
    U.onAuthStateChanged(auth, (user) => {
      stopAll();
      Object.assign(S, { authReady: true, user, prof: null, events: [], pareja: [], couple: null, parejaState: "cargando", todos: [], cumples: [], ext: {}, error: "" });
      render();
      if (user) { listen(); S._loadedAt = Date.now(); setTimeout(openNuevo, 600); }
    });
  }).catch((e) => {
    console.error(e);
    S.authReady = true;
    window.__agendaVivo = true;
    app.innerHTML = `<div class="signin"><div class="err-card"><h2>Sin conexión</h2><p>No se pudo cargar Firebase. Revisa tu internet y vuelve a intentar.</p>
      <div class="acts"><button class="btn btn-ink" onclick="location.reload()">Reintentar</button><button class="btn" data-act="demo">Ver la demo</button></div></div></div>`;
  });
}
