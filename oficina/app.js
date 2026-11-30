// Mi Agenda (antes Mi Oficina): organizador personal para el cel y la compu, con dos espacios:
// Trabajo (calendario, pendientes y requisiciones) y Personal (calendario, pendientes y cumpleaños).
// Mismo proyecto de Firebase que las otras apps; todo se guarda en oficina/{uid} y solo lo ve su dueño.
// Para agregar otra sección a un espacio: súmala a SUBS con su función de vista.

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

/* ---------- Iconos (trazo fino) ---------- */
const P = {
  home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevL: '<path d="M15 6l-6 6 6 6"/>',
  chevR: '<path d="M9 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  out: '<path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  repeat: '<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 0 1-13.7 5.7L4 15.4M4 20v-4.6h4.6"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  note: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h3"/>',
  clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1.5S9 9 12 9zm0 0c2-4 6-4 6-1.5S15 9 12 9z"/>',
};
const I = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || ""}</svg>`;
const GOOGLE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>`;

/* ---------- Colores (solo como puntitos) ---------- */
const PALETTE = ["#E3B21E", "#3E82E0", "#36A267", "#E07B39", "#9B6BE0", "#E05A8A", "#2FA6A0", "#D9534F", "#8C8C8C"];
// Los colores pastel de la versión de corcho se ven como su versión fuerte.
const VIVID = {
  "#ffe58a": "#E3B21E", "#afd9ff": "#3E82E0", "#c2eba8": "#36A267", "#ffb8cb": "#E05A8A", "#ffca94": "#E07B39", "#dccbff": "#9B6BE0",
  "#f4a39a": "#D9534F", "#8ec1f7": "#3E82E0", "#9ad5a6": "#36A267", "#ffd970": "#E3B21E", "#c9a6f5": "#9B6BE0", "#fdb57d": "#E07B39", "#bdb5aa": "#8C8C8C",
  "#ffae70": "#E07B39", "#7fd1c1": "#2FA6A0", "#f7d154": "#E3B21E", "#f2a7d3": "#E05A8A", "#b9b0a3": "#8C8C8C", "#bfe3d6": "#2FA6A0", "#f2c6cf": "#E05A8A", "#d6d0c2": "#8C8C8C",
};
const okHex = (c) => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c);
const vivid = (c, fb = "#8C8C8C") => (okHex(c) ? VIVID[c.toLowerCase()] || c : fb);
const NOTION_COLOR = "#8C8C8C";
const CUMPLE_COLOR = "#E05A8A";
const NO_AREA = "#8C8C8C";

/* ---------- Catálogos ---------- */
const SPACES = { trabajo: { l: "Trabajo", i: "work" }, personal: { l: "Personal", i: "user" } };
const DEFAULT_AREAS = [
  { k: "general", l: "General", c: "#E3B21E", space: "trabajo" }, { k: "compras", l: "Compras", c: "#3E82E0", space: "trabajo" }, { k: "juntas", l: "Juntas", c: "#36A267", space: "trabajo" },
  { k: "casa", l: "Casa", c: "#2FA6A0", space: "personal" }, { k: "pagos", l: "Pagos", c: "#E07B39", space: "personal" }, { k: "salud", l: "Salud", c: "#E05A8A", space: "personal" },
];
const DEFAULT_REGLAS = [{ k: "r1", w: "comida", c: "#E07B39" }, { k: "r2", w: "actividad", c: "#9B6BE0" }];
const REMINDERS = [{ k: "15m", l: "15 min antes" }, { k: "30m", l: "30 min antes" }, { k: "1h", l: "1 hora antes" }, { k: "1d", l: "1 día antes" }];
const DEFAULT_REMIND = ["30m"];
const REPEATS = [{ k: "no", l: "No se repite" }, { k: "laborables", l: "Entre semana" }, { k: "semanal", l: "Cada semana" }, { k: "mensual", l: "Cada mes" }, { k: "anual", l: "Cada año" }];
const ESTADOS = {
  pormeter: { l: "Por meter", next: "metida", nextL: "Ya la metí", c: "#8C8C8C" },
  metida: { l: "Metida", next: "autorizada", nextL: "Autorizada", c: "#3E82E0" },
  autorizada: { l: "Autorizada", next: "recibida", nextL: "Ya llegó", c: "#36A267" },
  recibida: { l: "Recibida", c: "#BDBBB4" },
  rechazada: { l: "Rechazada", next: "metida", nextL: "La volví a meter", c: "#D8431F" },
};
const REQ_FILTERS = [
  { k: "pormeter", l: "Por meter", has: ["pormeter", "rechazada"] }, { k: "metida", l: "Metidas", has: ["metida"] },
  { k: "autorizada", l: "Autorizadas", has: ["autorizada"] }, { k: "recibida", l: "Recibidas", has: ["recibida"] },
];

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
const toMin = (t) => { if (!t || !/^\d{1,2}:\d{2}$/.test(t)) return null; const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fTime = (t) => { const m = toMin(t); if (m == null) return ""; const h = Math.floor(m / 60), mi = m % 60; return `${h % 12 || 12}:${pad2(mi)} ${h < 12 ? "am" : "pm"}`; };
const fTimeS = (t) => { const m = toMin(t); if (m == null) return ""; const h = Math.floor(m / 60), mi = m % 60; return `${h % 12 || 12}${mi ? ":" + pad2(mi) : ""}${h < 12 ? "am" : "pm"}`; };
const fmtMin = (m) => `${pad2(Math.floor(m / 60))}:${pad2(m % 60)}`;
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const mxn = (n) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n || 0);
const num = (v) => { const n = Number(String(v ?? "").replace(/[^\d.]/g, "")); return Number.isFinite(n) ? n : 0; };
const hashStr = (t) => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return h >>> 0; };
const newId = () => { const a = crypto.getRandomValues(new Uint8Array(14)); return Array.from(a, (b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join(""); };
const deviceTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Mexico_City"; } catch (e) { return "America/Mexico_City"; } };
function localStore(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
const ago = (ms) => { if (!ms) return ""; const s = (Date.now() - ms) / 1000; if (s < 90) return "hace un momento"; if (s < 3600) return `hace ${Math.round(s / 60)} min`; if (s < 86400) return `hace ${Math.round(s / 3600)} h`; return `el ${fMed(isoOf(new Date(ms)))}`; };
const firstName = (s) => String(s || "").trim().split(/\s+/)[0] || "";
const plain = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/* ---------- Repeticiones (igual que en oficina-avisos/logica.js) ---------- */
const dow = (iso) => parse(iso).getDay();
function nextStart(e, from) {
  if (!e || !ISO.test(e.date || "")) return null;
  const rep = e.repeat || "no";
  const firstWeekday = (d) => { for (let k = 0; k < 7; k++) { const w = dow(d); if (w >= 1 && w <= 5) return d; d = addDays(d, 1); } return null; };
  if (from <= e.date) return rep === "laborables" ? firstWeekday(e.date) : e.date;
  if (rep === "no") return null;
  if (rep === "laborables") return firstWeekday(from);
  if (rep === "semanal") return addDays(e.date, Math.ceil(diffDays(e.date, from) / 7) * 7);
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
// Cumpleaños: { name, dia, mes, anio? }. El 29 de febrero se festeja el 28 en años no bisiestos.
function cumpleDate(c, year) {
  const m = Number(c && c.mes), d = Number(c && c.dia);
  if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null;
  return `${year}-${pad2(m)}-${pad2(Math.min(d, new Date(year, m, 0).getDate()))}`;
}
const cumpleOn = (c, iso) => cumpleDate(c, Number(iso.slice(0, 4))) === iso;
const cumpleNext = (c, from) => { const y = Number(from.slice(0, 4)); const a = cumpleDate(c, y); return a && a >= from ? a : cumpleDate(c, y + 1); };
const cumpleAge = (c, iso) => { const y = Number(c && c.anio); return y > 1900 && y <= Number(iso.slice(0, 4)) ? Number(iso.slice(0, 4)) - y : null; };

/* ---------- Estado ---------- */
const S = {
  authReady: false, user: null, demo: false, error: "",
  prof: null, events: [], todos: [], reqs: [], cumples: [], ext: {},
  sel: todayISO(), month: todayISO().slice(0, 7), calView: localStore("oficina.calView") || "mes",
  todoF: "abiertos", todoArea: "", reqF: "pormeter",
  hide: new Set((() => { try { return JSON.parse(localStore("oficina.ocultos") || "[]"); } catch (e) { return []; } })()),
};
let fb = null;
let unsubs = [];
let pendingOpen = null;

const spaceOf = (x) => (x && x.space === "personal" ? "personal" : "trabajo");
const allAreas = () => {
  const list = (Array.isArray(S.prof?.areas) && S.prof.areas.length ? S.prof.areas : DEFAULT_AREAS.filter((a) => a.space === "trabajo")).filter((a) => a && a.k && a.l);
  const fixed = list.map((a) => ({ ...a, space: spaceOf(a), c: vivid(a.c) }));
  // Las áreas personales de siempre aparecen hasta que haya alguna personal.
  return fixed.some((a) => a.space === "personal") ? fixed : [...fixed, ...DEFAULT_AREAS.filter((a) => a.space === "personal")];
};
const areas = (space) => allAreas().filter((a) => !space || a.space === space);
const area = (k) => allAreas().find((a) => a.k === k) || null;
const areaColor = (k) => (area(k) ? area(k).c : NO_AREA);
const isOpenReq = (r) => ["pormeter", "rechazada", "", undefined].includes(r.estado);
const cals = () => (Array.isArray(S.prof?.cals) ? S.prof.cals : []).filter((c) => c && c.id);
const notionOn = () => !!(S.prof?.notion?.db && S.prof.notion.on !== false);
function extMeta(k) {
  if (k === "notion") return notionOn() ? { name: "Notion", color: NOTION_COLOR, kind: "Notion", space: "trabajo" } : null;
  const c = cals().find((x) => x.id === k);
  return c && c.on !== false ? { name: c.name || "Calendario", color: vivid(c.color, PALETTE[1]), kind: /google/i.test(c.url || "") ? "Google" : /icloud/i.test(c.url || "") ? "Apple" : "Calendario", space: spaceOf(c) } : null;
}
const reglas = () => (Array.isArray(S.prof?.reglas) ? S.prof.reglas : DEFAULT_REGLAS).filter((r) => r && r.k && r.w && okHex(r.c));
const palabras = (r) => String(r.w).split(",").map((x) => plain(x).trim()).filter(Boolean);
function wordColor(title) { const t = plain(title); for (const r of reglas()) if (palabras(r).some((w) => t.includes(w))) return vivid(r.c); return null; }

/* ---------- Qué hay cada día ---------- */
const byTime = (a, b) => (a.allDay === b.allDay ? (toMin(a.time) ?? -1) - (toMin(b.time) ?? -1) || String(a.title).localeCompare(String(b.title)) : a.allDay ? -1 : 1);
// space: "trabajo" | "personal" | null (los dos). all: ignora lo que se ocultó en el calendario.
function dayItems(iso, { space = null, all = false, only = null } = {}) {
  const hidden = (k) => !all && S.hide.has(k);
  const want = (k) => !only || only.includes(k);
  const inSpace = (x) => !space || spaceOf(x) === space;
  const out = [];
  if (want("ev") && !hidden("app")) for (const e of S.events) if (inSpace(e) && occursOn(e, iso)) {
    const multi = (e.repeat || "no") === "no" && e.endDate && e.endDate > e.date;
    const timed = !e.allDay && toMin(e.time) != null && !multi;
    out.push({ kind: "ev", id: e.id, title: e.title || "Evento", time: timed ? e.time : "", endTime: timed ? e.endTime : "", allDay: !timed, color: wordColor(e.title) || areaColor(e.area), place: e.place, repeat: e.repeat, space: spaceOf(e) });
  }
  if (want("ext")) for (const [k, x] of Object.entries(S.ext)) {
    const meta = extMeta(k);
    if (!meta || hidden("ext:" + k) || (space && meta.space !== space)) continue;
    for (const v of x.events || []) {
      if (!(v.date === iso || (v.endDate && v.date <= iso && iso <= v.endDate))) continue;
      const first = v.date === iso;
      out.push({ kind: "ext", src: k, id: v.id, title: v.title, time: !v.allDay && first ? v.time : "", endTime: !v.allDay && first && !v.endDate ? v.endTime : "", allDay: !!v.allDay || !first, color: wordColor(v.title) || meta.color, place: v.place, srcKind: meta.kind, space: meta.space });
    }
  }
  if (want("todo") && !hidden("todo")) for (const t of S.todos) if (inSpace(t) && !t.done && t.due === iso) out.push({ kind: "todo", id: t.id, title: t.t, time: t.time || "", allDay: !t.time, color: areaColor(t.area), space: spaceOf(t) });
  if (want("req") && !hidden("req") && (!space || space === "trabajo")) for (const r of S.reqs) if (isOpenReq(r) && r.due === iso) out.push({ kind: "req", id: r.id, title: "Meter: " + (r.t || "requisición"), allDay: true, color: ESTADOS.pormeter.c, space: "trabajo" });
  if (want("cumple") && !hidden("cumple") && (!space || space === "personal")) for (const c of S.cumples) if (cumpleOn(c, iso)) {
    const age = cumpleAge(c, iso);
    out.push({ kind: "cumple", id: c.id, title: `Cumpleaños de ${c.name}${age ? ` (${age})` : ""}`, allDay: true, color: CUMPLE_COLOR, space: "personal" });
  }
  return out.sort(byTime);
}
const meetings = (iso, space) => dayItems(iso, { space, all: true, only: ["ev", "ext"] });

/* ---------- Orden y etiquetas ---------- */
function sortTodos(list) {
  const t = todayISO(), grp = (x) => (x.due ? (x.due < t ? 0 : x.due === t ? 1 : 2) : 3);
  return list.slice().sort((a, b) => grp(a) - grp(b) || (b.urgente ? 1 : 0) - (a.urgente ? 1 : 0) || String(a.due || "").localeCompare(String(b.due || "")) || (toMin(a.time) ?? 9999) - (toMin(b.time) ?? 9999) || (a.createdAt || 0) - (b.createdAt || 0));
}
const sortReqs = (list) => list.slice().sort((a, b) => (a.due ? 0 : 1) - (b.due ? 0 : 1) || String(a.due || "").localeCompare(String(b.due || "")) || (b.urgente ? 1 : 0) - (a.urgente ? 1 : 0) || (a.createdAt || 0) - (b.createdAt || 0));
function dueInfo(iso, time) {
  if (!iso) return { t: "", c: "" };
  const d = diffDays(todayISO(), iso), tm = time ? " · " + fTimeS(time) : "";
  if (d < 0) return { t: d === -1 ? "Ayer" : `Hace ${-d} días`, c: "late" };
  if (d === 0) return { t: "Hoy" + tm, c: "today" };
  if (d === 1) return { t: "Mañana" + tm, c: "" };
  if (d < 7) return { t: cap(DIAS3[parse(iso).getDay()]) + tm, c: "" };
  return { t: `${parse(iso).getDate()} ${MES3[parse(iso).getMonth()]}` + tm, c: "" };
}
function reqDue(r) {
  if (!r.due) return { t: "", c: "" };
  const d = diffDays(todayISO(), r.due);
  if (d < 0) return { t: `Atrasada ${-d} d`, c: "late" };
  if (d === 0) return { t: "Meter hoy", c: "today" };
  if (d === 1) return { t: "Mañana", c: "" };
  return { t: `${parse(r.due).getDate()} ${MES3[parse(r.due).getMonth()]}`, c: "" };
}
function cumpleWhen(c, from = todayISO()) {
  const next = cumpleNext(c, from); if (!next) return { next: null, t: "", d: 9999 };
  const d = diffDays(from, next);
  return { next, d, t: d === 0 ? "Hoy" : d === 1 ? "Mañana" : d < 31 ? `En ${d} días` : `${parse(next).getDate()} ${MES3[parse(next).getMonth()]}` };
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
const me = () => S.user?.uid;
const colRef = (c) => fb.F.collection(fb.db, "oficina", me(), c);
const docRef = (c, id) => fb.F.doc(fb.db, "oficina", me(), c, id);
const profRef = () => fb.F.doc(fb.db, "oficina", me());
const LISTS = { eventos: "events", pendientes: "todos", requis: "reqs", cumples: "cumples" };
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
function deepMerge(t, s) { for (const [k, v] of Object.entries(s)) { if (v && typeof v === "object" && !Array.isArray(v) && t[k] && typeof t[k] === "object" && !Array.isArray(t[k])) deepMerge(t[k], v); else t[k] = v; } return t; }
function putProf(patch) {
  if (S.demo) { deepMerge(S.prof, patch); demoSave(); schedule(); return; }
  fb.F.setDoc(profRef(), patch, { merge: true }).catch(writeErr);
}
function stopAll() { unsubs.forEach((u) => { try { u(); } catch (e) {} }); unsubs = []; }
function listen() {
  const { F } = fb;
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
  sub("requis", (v) => (S.reqs = v));
  sub("cumples", (v) => (S.cumples = v));
  unsubs.push(F.onSnapshot(colRef("externos"), (q) => { S.ext = Object.fromEntries(q.docs.map((d) => [d.id, d.data()])); schedule(); }, () => {}));
}
function newProfile() {
  return { name: firstName(S.user?.displayName), tz: deviceTz(), areas: DEFAULT_AREAS, cals: [], notion: { db: "", on: false }, feed: { on: false },
    avisos: { resumen: true, hora: "08:00", dias: [1, 2, 3, 4, 5], eventos: true, pendientes: true, requis: true, cumples: true }, createdAt: Date.now() };
}
function createProfile() { fb.F.setDoc(profRef(), newProfile(), { merge: true }).catch((e) => { S.error = e && e.code === "permission-denied" ? "Firebase no dio permiso. Faltan las reglas nuevas de Firestore (con “oficina”)." : "No se pudo crear tu agenda."; render(); }); }
let raf = 0;
function schedule() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; render(); }); }

/* ---------- Modo demo (sin cuenta: todo se queda en este dispositivo) ---------- */
const DEMO_KEY = "agenda.demo";
function demoData() {
  const t = todayISO(), d = (n) => addDays(t, n), ws = weekStart(t), now = Date.now(), id = () => newId();
  const mm = Number(t.slice(5, 7)), dd = Number(t.slice(8, 10));
  const sameMonth = (n) => { const x = parse(t); x.setDate(Math.min(28, Math.max(1, dd + n))); return x.getDate(); };
  return {
    prof: { ...newProfile(), name: "", areas: [...DEFAULT_AREAS, { k: "ti", l: "Sistemas", c: "#9B6BE0", space: "trabajo" }],
      cals: [{ id: "cdemo", name: "Personal (Apple)", url: "webcal://p01-caldav.icloud.com/published/2/demo", color: "#D9534F", on: true, space: "personal" }],
      notion: { db: "https://www.notion.so/demo-0123456789abcdef0123456789abcdef", on: true },
      calStatus: { cdemo: { ok: true, at: now - 6 * 60000, n: 2 } }, notionStatus: { ok: true, at: now - 9 * 60000, traidos: 1 } },
    events: [
      { id: id(), title: "Daily con el equipo", date: ws, time: "09:00", endTime: "09:15", repeat: "laborables", area: "juntas", place: "Meet", link: "https://meet.google.com/", remind: ["15m"] },
      { id: id(), title: "Junta semanal de compras", date: addDays(ws, 1), time: "11:00", endTime: "12:00", repeat: "semanal", area: "compras", place: "Sala 2" },
      { id: id(), title: "Revisión de presupuesto", date: t, time: "12:30", endTime: "13:30", area: "general", place: "Sala de juntas 3", note: "Llevar el comparativo de cotizaciones." },
      { id: id(), title: "Llamada con proveedor de papelería", date: d(1), time: "10:00", endTime: "10:30", area: "compras" },
      { id: id(), title: "Comida con dirección", date: d(2), time: "14:30", endTime: "16:00", area: "juntas", place: "La Fonda" },
      { id: id(), title: "Cierre de mes", date: d(4), allDay: true, area: "general" },
      { id: id(), title: "Clase de yoga", date: ws, time: "19:00", endTime: "20:00", repeat: "semanal", space: "personal", area: "salud" },
      { id: id(), title: "Comida con amigos", date: d(1), time: "14:00", endTime: "16:00", space: "personal", place: "Coyoacán" },
      { id: id(), title: "Actividad: museo", date: d(5), time: "11:00", endTime: "13:00", space: "personal" },
    ],
    todos: [
      { id: id(), t: "Mandar reporte de gastos a contabilidad", due: t, time: "16:00", urgente: true, area: "general", createdAt: now - 5e6 },
      { id: id(), t: "Llamar a Sistemas por la impresora del piso 3", due: d(-1), area: "ti", createdAt: now - 4e6 },
      { id: id(), t: "Firmar vacaciones de Ana", due: t, area: "general", createdAt: now - 3e6 },
      { id: id(), t: "Actualizar inventario de papelería", due: d(2), area: "compras", createdAt: now - 2e6 },
      { id: id(), t: "Preparar presentación del trimestre", area: "juntas", createdAt: now - 1e6 },
      { id: id(), t: "Pagar la luz", due: t, area: "pagos", space: "personal", createdAt: now - 6e6 },
      { id: id(), t: "Sacar cita con el dentista", due: d(3), area: "salud", space: "personal", createdAt: now - 5e5 },
      { id: id(), t: "Comprar regalo de cumpleaños", due: d(4), space: "personal", createdAt: now - 4e5 },
      { id: id(), t: "Llevar el coche a servicio", area: "casa", space: "personal", createdAt: now - 3e5 },
    ],
    reqs: [
      { id: id(), t: "Tóner HP 85A", qty: "4", unit: "piezas", prov: "Office Depot", monto: 3200, area: "compras", due: t, estado: "pormeter", createdAt: now - 6e6 },
      { id: id(), t: "Proyector para la sala 2", qty: "1", unit: "pieza", prov: "Cyberpuerta", monto: 11500, area: "ti", due: d(1), estado: "rechazada", note: "Pidieron otra cotización.", createdAt: now - 5e6 },
      { id: id(), t: "Sillas ergonómicas", qty: "2", unit: "piezas", prov: "Muebles Ofik", monto: 8900, area: "compras", due: d(3), estado: "pormeter", urgente: true, createdAt: now - 4e6 },
      { id: id(), t: "Licencias de Adobe Acrobat", qty: "5", unit: "licencias", prov: "Adobe", monto: 7450, area: "ti", estado: "metida", folio: "REQ-2026-0412", metidaEl: d(-3), createdAt: now - 7e6 },
      { id: id(), t: "Papel bond carta", qty: "10", unit: "cajas", prov: "Office Depot", monto: 6800, area: "compras", estado: "autorizada", folio: "REQ-2026-0398", metidaEl: d(-8), createdAt: now - 9e6 },
    ],
    cumples: [
      { id: id(), name: "Ana", dia: dd, mes: mm, anio: 1995 },
      { id: id(), name: "Tía Rosa", dia: sameMonth(-5), mes: mm },
      { id: id(), name: "Mamá", dia: 8, mes: (mm % 12) + 1, anio: 1966 },
      { id: id(), name: "Luis", dia: 21, mes: (mm % 12) + 1, anio: 1994 },
      { id: id(), name: "Abuela", dia: 3, mes: ((mm + 1) % 12) + 1 },
    ],
    ext: {
      cdemo: { events: [{ id: "x1", title: "Dentista", date: d(3), time: "18:00", endTime: "19:00", allDay: false, place: "Consultorio" }, { id: "x3", title: "Gym", date: t, time: "19:30", endTime: "20:30" }] },
      notion: { events: [{ id: "n1", title: "Revisión de OKRs", date: d(1), time: "16:00", endTime: "17:00", allDay: false, url: "https://www.notion.so/" }] },
    },
  };
}
function demoSave() { if (S.demo) localStore(DEMO_KEY, JSON.stringify({ prof: S.prof, events: S.events, todos: S.todos, reqs: S.reqs, cumples: S.cumples, ext: S.ext })); }
function startDemo() {
  let data = null;
  try { data = JSON.parse(localStore(DEMO_KEY) || "null"); } catch (e) {}
  if (!data || !data.prof) data = demoData();
  Object.assign(S, { demo: true, user: null, prof: data.prof, events: data.events || [], todos: data.todos || [], reqs: data.reqs || [], cumples: data.cumples || [], ext: data.ext || {}, error: "" });
  localStore("oficina.modo", "demo");
  render();
}
function endDemo() { localStore("oficina.modo", null); localStore(DEMO_KEY, null); location.href = location.pathname; }

/* ---------- Rutas ---------- */
const TABS = [
  { k: "inicio", l: "Inicio", i: "home" },
  { k: "trabajo", l: "Trabajo", i: "work" },
  { k: "personal", l: "Personal", i: "user" },
  { k: "ajustes", l: "Ajustes", i: "gear" },
];
const SUBS = {
  trabajo: [
    { k: "calendario", l: "Calendario", btn: "Evento", view: () => viewCal("trabajo"), add: () => openEvent(null, { date: S.sel, space: "trabajo" }) },
    { k: "pendientes", l: "Pendientes", btn: "Pendiente", view: () => viewTodos("trabajo"), add: () => openTodo(null, { space: "trabajo" }), count: () => S.todos.filter((t) => !t.done && spaceOf(t) === "trabajo").length },
    { k: "requis", l: "Requisiciones", btn: "Requisición", view: viewReqs, add: () => openReq(), count: () => S.reqs.filter(isOpenReq).length },
  ],
  personal: [
    { k: "calendario", l: "Calendario", btn: "Evento", view: () => viewCal("personal"), add: () => openEvent(null, { date: S.sel, space: "personal" }) },
    { k: "pendientes", l: "Pendientes", btn: "Pendiente", view: () => viewTodos("personal"), add: () => openTodo(null, { space: "personal" }), count: () => S.todos.filter((t) => !t.done && spaceOf(t) === "personal").length },
    { k: "cumples", l: "Cumpleaños", btn: "Cumpleaños", view: viewCumples, add: () => openCumple(), count: () => S.cumples.length },
  ],
};
function route() {
  const [v, arg] = decodeURIComponent(location.hash.slice(1)).split("/");
  if (v === "evento") return { v: "trabajo", sub: "calendario", open: "evento", id: arg };
  if (v === "pendiente") return { v: "trabajo", sub: "pendientes", open: "pendiente", id: arg };
  if (v === "requi") return { v: "trabajo", sub: "requis", open: "requi", id: arg };
  // Links de antes (avisos ya enviados): #calendario, #pendientes, #requis
  if (["calendario", "pendientes", "requis"].includes(v)) return { v: "trabajo", sub: v };
  if (v === "cumples") return { v: "personal", sub: "cumples" };
  if (SUBS[v]) return { v, sub: SUBS[v].some((s) => s.k === arg) ? arg : SUBS[v][0].k };
  return { v: TABS.some((t) => t.k === v) ? v : "inicio" };
}
const go = (h) => { if (location.hash !== "#" + h) location.hash = h; else render(); };

/* ---------- Pintar ---------- */
function render() {
  if (S.error) return renderError();
  if (!S.demo && !S.authReady) return;
  if (!S.demo && !S.user) return renderSignIn();
  if (!S.prof) { app.innerHTML = `<div class="loading">Abriendo tu agenda…</div>`; return; }
  const r = route();
  const a = document.activeElement, keep = a && app.contains(a) && a.id ? { id: a.id, v: a.value, s: a.selectionStart, e: a.selectionEnd } : null;
  const content = r.v === "inicio" ? viewInicio() : r.v === "ajustes" ? viewAjustes() : viewSpace(r.v, r.sub);
  app.innerHTML = shell(r, content);
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.value = keep.v; el.focus(); try { el.setSelectionRange(keep.s, keep.e); } catch (e) {} } }
  document.title = r.v === "inicio" ? "Mi Agenda" : `${(TABS.find((t) => t.k === r.v) || {}).l} · Mi Agenda`;
  if (r.open && r.id && !pendingOpen) pendingOpen = r;
  if (pendingOpen) tryPendingOpen();
}
function tryPendingOpen() {
  const r = pendingOpen;
  const found = r.open === "evento" ? S.events.find((e) => e.id === r.id) : r.open === "pendiente" ? S.todos.find((t) => t.id === r.id) : S.reqs.find((q) => q.id === r.id);
  if (!found) { if (S.demo || (S._loadedAt && Date.now() - S._loadedAt > 4000)) pendingOpen = null; return; }
  pendingOpen = null;
  const sp = r.open === "requi" ? "trabajo" : spaceOf(found);
  history.replaceState(null, "", `#${sp}/${r.sub}`);
  if (r.open === "evento") { S.sel = nextStart(found, todayISO()) || found.date; S.month = S.sel.slice(0, 7); render(); openEventDetail(found.id, S.sel); }
  else if (r.open === "pendiente") { render(); openTodo(found.id); }
  else { render(); openReq(found.id); }
}
function avatarHtml() {
  const ph = S.user?.photoURL, n = S.prof?.name || S.user?.displayName || (S.demo ? "Demo" : "");
  return ph ? `<img src="${esc(ph)}" alt="" referrerpolicy="no-referrer">` : esc((n[0] || "?").toUpperCase());
}
function shell(r, content) {
  const t = todayISO();
  const nav = TABS.map((x) => `<a href="#${x.k}" ${x.k === r.v ? 'aria-current="page"' : ""}>${I(x.i)}<span>${esc(x.l)}</span></a>`).join("");
  const navTop = TABS.map((x) => `<a href="#${x.k}" ${x.k === r.v ? 'aria-current="page"' : ""}>${esc(x.l)}</a>`).join("");
  return `<header class="top"><div class="top-in">
      <a class="brand" href="#inicio">Mi Agenda</a>
      <nav class="nav-top" aria-label="Secciones">${navTop}</nav>
      <div class="grow"></div>
      <span class="today"><span class="long">${esc(cap(fLong(t)))}</span><span class="short">${esc(cap(fMed(t)))}</span></span>
      <button class="avatar" data-go="ajustes" aria-label="Ajustes">${avatarHtml()}</button>
    </div></header>
    <main class="main">${S.demo ? `<div class="demo-note"><span>Estás viendo la demo: lo que cambies se queda solo en este dispositivo.</span><button class="btn btn-sm btn-ink" data-act="demo-exit">${GOOGLE}Entrar con Google</button></div>` : ""}${content}</main>
    <nav class="bottom" aria-label="Secciones">${nav}</nav>
    ${r.v !== "ajustes" ? `<button class="fab" data-act="fab" aria-label="Agregar">${I("plus")}</button>` : ""}`;
}

/* ---------- Pedacitos ---------- */
function itemRow(x, iso, { showDay = false } = {}) {
  const t = todayISO(), nm = nowMin();
  const st = toMin(x.time), en = toMin(x.endTime) ?? (st != null ? st + 30 : null);
  const past = iso === t && st != null && en <= nm, now = iso === t && st != null && st <= nm && nm < en;
  const meta = [showDay ? fMed(iso) : "", x.allDay ? "Todo el día" : x.endTime ? `${fTime(x.time)} – ${fTime(x.endTime)}` : fTime(x.time), x.place].filter(Boolean).join(" · ");
  const side = x.kind === "ext" ? esc(x.srcKind) : x.kind === "todo" ? "Pendiente" : x.kind === "req" ? "Requi" : x.kind === "cumple" ? I("gift") : x.repeat && x.repeat !== "no" ? I("repeat") : "";
  const act = x.kind === "ev" ? `data-act="ev" data-id="${esc(x.id)}" data-date="${iso}"` : x.kind === "ext" ? `data-act="ext" data-src="${esc(x.src)}" data-id="${esc(x.id)}"`
    : x.kind === "todo" ? `data-act="todo" data-id="${esc(x.id)}"` : x.kind === "req" ? `data-act="req" data-id="${esc(x.id)}"` : `data-act="cumple" data-id="${esc(x.id)}"`;
  return `<button class="it ${past ? "past" : ""} ${now ? "now" : ""}" ${act}>
    <span class="t">${x.allDay ? "—" : esc(fTimeS(x.time))}</span>
    <span class="x"><b><i class="dot" style="background:${x.color}"></i><span>${esc(x.title)}</span></b><small>${esc(meta)}</small></span>
    <span class="side">${side}</span></button>`;
}
function todoRow(t) {
  const di = dueInfo(t.due, t.time), a = area(t.area);
  const meta = [a ? `<i class="dot" style="background:${a.c}"></i>${esc(a.l)}` : "", t.note ? "Con notas" : ""].filter(Boolean).join(" · ");
  return `<div class="todo ${t.done ? "done" : ""}">
    <button class="cb" data-act="todo-done" data-id="${esc(t.id)}" aria-label="${t.done ? "Marcar como pendiente" : "Marcar como hecho"}">${I("check")}</button>
    <button class="tx" data-act="todo" data-id="${esc(t.id)}"><b>${t.urgente && !t.done ? '<span class="urg">!</span>' : ""}${esc(t.t)}</b>${meta ? `<small>${meta}</small>` : ""}</button>
    <span class="due ${t.done ? "" : di.c}">${t.done ? "Hecho" : esc(di.t)}</span></div>`;
}
function reqRow(r) {
  const est = ESTADOS[r.estado] || ESTADOS.pormeter, d = reqDue(r), a = area(r.area);
  const meta = [r.folio ? `Folio ${r.folio}` : "", r.qty ? `${r.qty} ${r.unit || ""}`.trim() : "", r.prov, r.monto ? mxn(num(r.monto)) : "", a ? a.l : ""].filter(Boolean).join(" · ");
  return `<div class="req">
    ${est.next ? `<button class="cb" data-act="req-next" data-id="${esc(r.id)}" aria-label="${esc(est.nextL)}" title="${esc(est.nextL)}">${I("check")}</button>` : `<span class="cb" style="background:var(--ink);border-color:var(--ink);color:var(--bg)">${I("check")}</span>`}
    <button class="tx" data-act="req" data-id="${esc(r.id)}"><b>${r.urgente && isOpenReq(r) ? '<span class="urg" style="color:var(--accent);font-weight:700">! </span>' : ""}${esc(r.t || "Requisición")}</b>${meta ? `<small>${esc(meta)}</small>` : ""}</button>
    <span class="end">${isOpenReq(r) && d.t ? `<span class="due ${d.c}">${esc(d.t)}</span>` : ""}${(r.estado || "pormeter") !== "pormeter" ? `<span class="state ${esc(r.estado)}"><i class="dot" style="background:${est.c}"></i>${esc(est.l)}</span>` : ""}</span></div>`;
}
const addLine = (space, id) => `<form class="add-line" data-form="quick-todo" data-space="${space}"><span aria-hidden="true">${I("plus")}</span><input id="${id}" maxlength="300" placeholder="Agregar pendiente" aria-label="Agregar pendiente ${SPACES[space].l.toLowerCase()}" autocomplete="off"></form>`;

/* ---------- Inicio ---------- */
function viewInicio() {
  const t = todayISO(), h = new Date().getHours();
  const hi = h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches";
  const name = S.prof?.name || "";
  const d = parse(t), mes = d.getMonth() + 1;
  // Barra de cumpleaños del mes
  const delMes = S.cumples.filter((c) => Number(c.mes) === mes).map((c) => ({ c, iso: cumpleDate(c, d.getFullYear()) })).filter((x) => x.iso).sort((a, b) => a.iso.localeCompare(b.iso));
  let bar;
  if (delMes.length) {
    bar = delMes.map(({ c, iso }) => { const age = cumpleAge(c, iso); return `<button class="bd ${iso === t ? "today" : ""} ${iso < t ? "past" : ""}" data-act="cumple" data-id="${esc(c.id)}"><span class="d">${parse(iso).getDate()}</span><span class="nm">${esc(c.name)}</span>${iso === t ? "<small>hoy</small>" : age ? `<small>${age}</small>` : ""}</button>`; }).join("");
  } else if (S.cumples.length) {
    const next = S.cumples.map((c) => ({ c, w: cumpleWhen(c, t) })).filter((x) => x.w.next).sort((a, b) => a.w.d - b.w.d)[0];
    bar = next ? `<span class="empty">Nadie cumple este mes. El siguiente: <b>${esc(next.c.name)}</b>, ${esc(fMed(next.w.next))}.</span>` : "";
  } else bar = `<span class="empty">Todavía no guardas cumpleaños. <a class="link" href="#personal/cumples">Agregar</a></span>`;

  const panel = (space) => {
    const ev = meetings(t, space);
    const todos = sortTodos(S.todos.filter((x) => !x.done && spaceOf(x) === space));
    const shown = todos.filter((x) => !x.due || x.due <= addDays(t, 7)).slice(0, 5);
    const late = todos.filter((x) => x.due && x.due < t).length;
    const reqOpen = space === "trabajo" ? sortReqs(S.reqs.filter(isOpenReq)) : [];
    const hoyCumplen = space === "personal" ? S.cumples.filter((c) => cumpleOn(c, t)) : [];
    const stat = [plural(ev.length, space === "trabajo" ? "junta" : "evento", space === "trabajo" ? "juntas" : "eventos") + " hoy", plural(todos.length, "pendiente", "pendientes") + (late ? ` (${late} ${late === 1 ? "vencido" : "vencidos"})` : ""), space === "trabajo" ? plural(reqOpen.length, "requi por meter", "requis por meter") : ""].filter(Boolean).join(" · ");
    return `<section class="panel">
      <div class="panel-h"><h2 class="h2">${SPACES[space].l}</h2><a class="link" href="#${space}/${SUBS[space][0].k}">Abrir →</a></div>
      <p class="stat">${esc(stat)}</p>
      ${hoyCumplen.length ? `<div class="sub-h"><p class="eyebrow" style="color:var(--accent)">Cumpleaños hoy</p></div>${hoyCumplen.map((c) => itemRow({ kind: "cumple", id: c.id, title: c.name, allDay: true, color: CUMPLE_COLOR }, t)).join("")}` : ""}
      <div class="sub-h"><p class="eyebrow">Hoy</p><button class="btn btn-text" data-act="add-ev" data-date="${t}" data-space="${space}">+ Evento</button></div>
      ${ev.length ? ev.map((x) => itemRow(x, t)).join("") : `<p class="none">Nada agendado.</p>`}
      <div class="sub-h"><p class="eyebrow">Pendientes</p><a class="link" href="#${space}/pendientes" style="color:var(--muted);font-weight:500">${todos.length > shown.length ? `Ver los ${todos.length}` : "Ver todos"}</a></div>
      ${shown.map((x) => todoRow(x)).join("")}
      ${addLine(space, "quick-" + space)}
      ${space === "trabajo" ? `<div class="sub-h"><p class="eyebrow">Requisiciones por meter</p><a class="link" href="#trabajo/requis" style="color:var(--muted);font-weight:500">Ver todas</a></div>
        ${reqOpen.length ? reqOpen.slice(0, 4).map(reqRow).join("") : `<p class="none">Nada por meter.</p>`}` : ""}
    </section>`;
  };
  const tw = meetings(t, "trabajo").length, tp = S.todos.filter((x) => !x.done && spaceOf(x) === "personal" && x.due && x.due <= t).length;
  const sentence = [tw ? `${plural(tw, "junta", "juntas")} de trabajo` : "", tp ? `${plural(tp, "pendiente personal", "pendientes personales")} para hoy` : ""].filter(Boolean).join(" y ");
  return `<section class="hello">
      <p class="eyebrow">${esc(DIAS[d.getDay()])}</p>
      <h1 class="display">${d.getDate()} de ${esc(MESES[d.getMonth()])}</h1>
      <p class="lead">${hi}${name ? ", " + esc(name) : ""}.${sentence ? ` Hoy tienes ${esc(sentence)}.` : " Día tranquilo."}</p>
    </section>
    <div class="bdays"><p class="eyebrow">Cumpleaños de ${esc(MESES[d.getMonth()])}</p>${bar}</div>
    <div class="spaces">${panel("trabajo")}${panel("personal")}</div>`;
}

/* ---------- Espacios ---------- */
function viewSpace(space, sub) {
  const subs = SUBS[space], cur = subs.find((s) => s.k === sub) || subs[0];
  return `<div class="space-h"><h1 class="display">${SPACES[space].l}</h1><button class="btn btn-ink" data-act="fab">${I("plus")}${esc(cur.btn)}</button></div>
    <nav class="subnav" aria-label="${SPACES[space].l}">${subs.map((s) => { const n = s.count ? s.count() : 0; return `<a href="#${space}/${s.k}" ${s.k === cur.k ? 'aria-current="page"' : ""}>${esc(s.l)}${n ? `<span class="n">${n}</span>` : ""}</a>`; }).join("")}</nav>
    ${cur.view()}`;
}

function viewCal(space) {
  const t = todayISO();
  const sources = [
    { k: "app", l: "Mis eventos", c: "var(--ink)" },
    { k: "todo", l: "Pendientes", c: NO_AREA },
    ...(space === "trabajo" ? [{ k: "req", l: "Requisiciones", c: ESTADOS.pormeter.c }] : [{ k: "cumple", l: "Cumpleaños", c: CUMPLE_COLOR }]),
    ...cals().filter((c) => c.on !== false && spaceOf(c) === space).map((c) => ({ k: "ext:" + c.id, l: c.name || "Calendario", c: vivid(c.color, PALETTE[1]) })),
    ...(space === "trabajo" && notionOn() ? [{ k: "ext:notion", l: "Notion", c: NOTION_COLOR }] : []),
  ];
  const bar = `<div class="bar"><div class="seg"><button data-act="calview" data-v="mes" aria-pressed="${S.calView === "mes"}">Mes</button><button data-act="calview" data-v="agenda" aria-pressed="${S.calView === "agenda"}">Agenda</button></div><span class="sp"></span>
    <div class="chips">${sources.map((s) => `<button class="chip ${S.hide.has(s.k) ? "off" : ""}" data-act="hide" data-k="${esc(s.k)}" aria-label="${S.hide.has(s.k) ? "Mostrar" : "Ocultar"} ${esc(s.l)}"><i class="dot" style="background:${s.c}"></i>${esc(s.l)}</button>`).join("")}</div></div>`;
  if (S.calView === "agenda") {
    const days = [];
    for (let i = 0; i < 60; i++) { const iso = addDays(t, i), items = dayItems(iso, { space }); if (items.length) days.push({ iso, items }); }
    return bar + (days.length ? days.map(({ iso, items }) => `<section class="agenda-day"><div class="sub-h"><p class="eyebrow">${iso === t ? "Hoy" : iso === addDays(t, 1) ? "Mañana" : esc(DIAS[parse(iso).getDay()])} · ${parse(iso).getDate()} de ${esc(MESES[parse(iso).getMonth()])}</p></div>${items.map((x) => itemRow(x, iso)).join("")}</section>`).join("")
      : `<p class="none">Nada en los próximos dos meses.</p>`);
  }
  const [y, m] = S.month.split("-").map(Number);
  const start = weekStart(`${S.month}-01`), cells = [];
  for (let i = 0; i < 42; i++) {
    const iso = addDays(start, i);
    if (i === 35 && iso.slice(0, 7) !== S.month) break;
    const items = dayItems(iso, { space });
    cells.push(`<button class="cell ${iso.slice(0, 7) !== S.month ? "out" : ""} ${iso === t ? "today" : ""} ${iso === S.sel ? "sel" : ""}" data-act="day" data-date="${iso}" aria-label="${esc(fLong(iso))}${items.length ? ", " + plural(items.length, "cosa", "cosas") : ""}">
      <span class="n">${parse(iso).getDate()}</span>
      <span class="dots">${items.slice(0, 4).map((x) => `<i style="background:${x.color}"></i>`).join("")}</span>
      <span class="chs">${items.slice(0, 3).map((x) => `<span class="ch" style="--c:${x.color}">${x.time ? esc(fTimeS(x.time)) + " " : ""}${esc(x.title)}</span>`).join("")}${items.length > 3 ? `<span class="ch more">+${items.length - 3} más</span>` : ""}</span>
    </button>`);
  }
  const selItems = dayItems(S.sel, { space });
  return bar + `<div class="cal-wrap">
    <div class="cal"><div class="cal-h"><h3>${MESES[m - 1]} <small>${y}</small></h3>
      ${S.month !== t.slice(0, 7) ? `<button class="btn btn-sm" data-act="month" data-d="0">Hoy</button>` : ""}
      <button class="icon-btn" data-act="month" data-d="-1" aria-label="Mes anterior">${I("chevL")}</button><button class="icon-btn" data-act="month" data-d="1" aria-label="Mes siguiente">${I("chevR")}</button></div>
      <div class="g7">${["lun", "mar", "mié", "jue", "vie", "sáb", "dom"].map((x) => `<div class="dow">${x}</div>`).join("")}${cells.join("")}</div></div>
    <section class="day"><p class="eyebrow">${S.sel === t ? "Hoy" : esc(DIAS[parse(S.sel).getDay()])}</p><h2 class="h2" style="margin:4px 0 10px">${parse(S.sel).getDate()} de ${esc(MESES[parse(S.sel).getMonth()])}</h2>
      ${selItems.length ? selItems.map((x) => itemRow(x, S.sel)).join("") : `<p class="none">Nada agendado.</p>`}
      <div style="border-top:1px solid var(--line);padding-top:12px"><button class="btn btn-sm" data-act="add-ev" data-date="${S.sel}" data-space="${space}">${I("plus")}Agendar este día</button></div></section>
  </div>`;
}

function viewTodos(space) {
  const t = todayISO();
  const mine = S.todos.filter((x) => spaceOf(x) === space);
  const inArea = (x) => !S.todoArea || x.area === S.todoArea;
  const F = {
    abiertos: { l: "Abiertos", f: (x) => !x.done },
    hoy: { l: "Para hoy", f: (x) => !x.done && x.due && x.due <= t },
    semana: { l: "Esta semana", f: (x) => !x.done && x.due && x.due <= addDays(weekStart(t), 6) },
    sinfecha: { l: "Sin fecha", f: (x) => !x.done && !x.due },
    hechos: { l: "Hechos", f: (x) => x.done },
  };
  const cur = F[S.todoF] || F.abiertos;
  const list = mine.filter(cur.f).filter(inArea);
  const myAreas = areas(space);
  const head = `<div class="bar"><div class="chips">${Object.entries(F).map(([k, v]) => `<button class="chip" data-act="todoF" data-v="${k}" aria-pressed="${S.todoF === k}">${esc(v.l)} <span class="n">${mine.filter(v.f).filter(inArea).length}</span></button>`).join("")}</div></div>
    ${myAreas.length ? `<div class="chips scroll" style="margin-bottom:18px"><button class="chip" data-act="todoArea" data-v="" aria-pressed="${!S.todoArea}">Todas las áreas</button>${myAreas.map((a) => `<button class="chip" data-act="todoArea" data-v="${esc(a.k)}" aria-pressed="${S.todoArea === a.k}"><i class="dot" style="background:${a.c}"></i>${esc(a.l)}</button>`).join("")}</div>` : ""}`;
  if (S.todoF === "hechos") {
    const done = list.sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0));
    return head + (done.length ? done.map((x) => todoRow(x)).join("") + `<p style="margin-top:18px"><button class="btn btn-sm" data-act="clear-done" data-space="${space}">${I("trash")}Quitar los hechos</button></p>` : `<p class="none">Todavía no tachas nada.</p>`);
  }
  const sorted = sortTodos(list);
  const groups = [
    { l: "Vencidos", items: sorted.filter((x) => x.due && x.due < t), c: "var(--accent)" },
    { l: "Hoy", items: sorted.filter((x) => x.due === t) },
    { l: "Próximos", items: sorted.filter((x) => x.due && x.due > t) },
    { l: "Sin fecha", items: sorted.filter((x) => !x.due) },
  ].filter((g) => g.items.length);
  return head + addLine(space, "quick-list-" + space) + (groups.length ? groups.map((g) => `<div class="sub-h group-h"><p class="eyebrow" ${g.c ? `style="color:${g.c}"` : ""}>${g.l} · ${g.items.length}</p></div>${g.items.map((x) => todoRow(x)).join("")}`).join("") : `<p class="none">Nada por aquí.</p>`);
}

function viewReqs() {
  const by = (f) => S.reqs.filter((r) => f.has.includes(r.estado || "pormeter"));
  const open = S.reqs.filter(isOpenReq), total = open.reduce((s, r) => s + num(r.monto), 0);
  const cur = REQ_FILTERS.find((f) => f.k === S.reqF) || REQ_FILTERS[0];
  let list = by(cur);
  list = cur.k === "pormeter" ? sortReqs(list) : cur.k === "recibida" ? list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 30) : list.sort((a, b) => String(b.metidaEl || "").localeCompare(String(a.metidaEl || "")));
  return `<div class="totals"><span><b>${open.length}</b>por meter${total ? ` · ${esc(mxn(total))}` : ""}</span><span><b>${by(REQ_FILTERS[1]).length}</b>metidas</span><span><b>${by(REQ_FILTERS[2]).length}</b>autorizadas</span></div>
    <div class="bar"><div class="chips">${REQ_FILTERS.map((f) => `<button class="chip" data-act="reqF" data-v="${f.k}" aria-pressed="${cur.k === f.k}">${esc(f.l)} <span class="n">${by(f).length}</span></button>`).join("")}</div></div>
    ${list.length ? list.map(reqRow).join("") : `<p class="none">${cur.k === "pormeter" ? "Nada por meter." : "Ninguna."}</p>`}`;
}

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
  return `<div class="bar"><span class="muted" style="font-size:14px">Te aviso un día antes y el mismo día. También salen en tu calendario personal.</span><span class="sp"></span><button class="btn btn-sm" data-act="cumple-bulk">${I("note")}Pegar varios</button></div>
    ${list.length ? `${thisMonth.length ? `<div class="sub-h group-h"><p class="eyebrow">Este mes</p></div>${thisMonth.map(row).join("")}` : ""}
      ${later.length ? `<div class="sub-h group-h"><p class="eyebrow">Después</p></div>${later.map(row).join("")}` : ""}`
      : `<p class="none">Todavía no hay cumpleaños. Agrégalos uno por uno o pega una lista con “Pegar varios”.</p>`}`;
}

/* ---------- Ajustes ---------- */
function viewAjustes() {
  const p = S.prof || {};
  const av = { resumen: true, hora: "08:00", dias: [1, 2, 3, 4, 5], eventos: true, pendientes: true, requis: true, cumples: true, ...(p.avisos || {}) };
  const theme = document.documentElement.getAttribute("data-theme") || "auto";
  const sw = (act, on, label) => `<label class="sw"><input type="checkbox" data-change="${act}" ${on ? "checked" : ""} aria-label="${esc(label)}"><span></span></label>`;
  const calRows = cals().map((c) => {
    const st = (p.calStatus || {})[c.id];
    const s = !st ? `<span>Esperando la primera lectura.</span>` : st.ok ? `<span class="st-ok">Al día · ${plural(st.n || 0, "evento", "eventos")} · ${esc(ago(st.at))}</span>` : `<span class="st-err">${esc(st.error || "No se pudo leer")}</span>`;
    return `<div class="set-row"><i class="dot" style="background:${vivid(c.color, PALETTE[1])};width:10px;height:10px"></i><div class="sx"><b>${esc(c.name || "Calendario")} <span class="muted" style="display:inline;font-weight:400">· ${SPACES[spaceOf(c)].l}</span></b>${s}</div>
      <button class="icon-btn" data-act="cal-edit" data-id="${esc(c.id)}" aria-label="Editar ${esc(c.name)}">${I("edit")}</button></div>`;
  }).join("");
  const ns = p.notionStatus || {};
  const notionTxt = !notionOn() ? "" : !ns.at ? `<span>Conectando…</span>` : ns.ok ? `<span class="st-ok">Al día · ${plural(ns.traidos || 0, "evento traído", "eventos traídos")} de Notion · ${esc(ago(ns.at))}</span>` : `<span class="st-err">${esc(ns.error || "No se pudo conectar")}</span>`;
  const fst = p.feedStatus || {}, feedOn = !!(p.feed && p.feed.on), webcal = (fst.url || "").replace(/^https:\/\//, "webcal://");
  const areaChips = (space) => `<div class="chips">${areas(space).map((a) => `<button class="chip" data-act="area-edit" data-k="${esc(a.k)}"><i class="dot" style="background:${a.c}"></i>${esc(a.l)}</button>`).join("")}<button class="chip" data-act="area-add" data-space="${space}">${I("plus")}Nueva</button></div>`;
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
      <h2>Avisos al cel</h2>
      <p>Te llegan aunque la app esté cerrada. Pueden llegar unos minutos tarde.</p>
      <div class="set-row"><div class="sx"><b>En este dispositivo</b><span>${esc(pushStateText())}</span></div><button class="btn btn-sm btn-ink" data-act="push">${typeof Notification !== "undefined" && Notification.permission === "granted" && localStore("oficina.push") ? "Probar" : "Activar"}</button></div>
      <div class="set-row"><div class="sx"><b>Resumen del día</b><span>Eventos, pendientes, requisiciones y cumpleaños de hoy.</span></div>${sw("av-resumen", av.resumen, "Resumen del día")}</div>
      ${av.resumen ? `<div class="set-row"><div class="sx"><b>Hora y días</b><div class="chips" style="margin-top:8px">${[1, 2, 3, 4, 5, 6, 0].map((dd) => `<button class="chip" data-act="av-dia" data-v="${dd}" aria-pressed="${av.dias.includes(dd)}" aria-label="${DIAS[dd]}" style="width:34px;justify-content:center;padding:8px 0">${DIAS1[dd]}</button>`).join("")}</div></div>
        <input class="input" type="time" data-change="av-hora" value="${esc(av.hora)}" style="width:130px" aria-label="Hora del resumen"></div>` : ""}
      <div class="set-row"><div class="sx"><b>Eventos</b><span>Según lo que elijas en cada uno.</span></div>${sw("av-eventos", av.eventos !== false, "Avisos de eventos")}</div>
      <div class="set-row"><div class="sx"><b>Pendientes con hora</b><span>30 minutos antes.</span></div>${sw("av-pendientes", av.pendientes !== false, "Avisos de pendientes")}</div>
      <div class="set-row"><div class="sx"><b>Requisiciones</b><span>Un día antes de la fecha para meterlas.</span></div>${sw("av-requis", av.requis !== false, "Avisos de requisiciones")}</div>
      <div class="set-row"><div class="sx"><b>Cumpleaños</b><span>Un día antes y el mismo día.</span></div>${sw("av-cumples", av.cumples !== false, "Avisos de cumpleaños")}</div>
    </section>

    <section class="set">
      <h2>Áreas</h2>
      <p>Para separar tus pendientes, requisiciones y eventos.</p>
      <p class="eyebrow" style="margin:10px 0 8px">Trabajo</p>${areaChips("trabajo")}
      <p class="eyebrow" style="margin:16px 0 8px">Personal</p>${areaChips("personal")}
    </section>

    <section class="set">
      <h2>Colores por palabra</h2>
      <p>Si el nombre de un evento dice alguna de estas palabras, sale de ese color.</p>
      <div class="chips">${reglas().map((r) => `<button class="chip" data-act="regla-edit" data-k="${esc(r.k)}"><i class="dot" style="background:${vivid(r.c)}"></i>${esc(r.w)}</button>`).join("")}<button class="chip" data-act="regla-add">${I("plus")}Nueva</button></div>
    </section>

    <section class="set">
      <h2>Calendarios de Apple y Google</h2>
      <p>Tráelos a la app para verlos junto con lo demás. Elige si van a Trabajo o a Personal.</p>
      ${calRows}
      <div class="set-row"><button class="btn btn-block" data-act="cal-add">${I("plus")}Agregar un calendario</button></div>
      <details class="how"><summary>¿De dónde saco el link?</summary><ol>
        <li><b>iPhone:</b> app Calendario → <i>Calendarios</i> → <b>ⓘ</b> del calendario → activa <i>Calendario público</i> → <i>Compartir enlace</i> → <i>Copiar</i>.</li>
        <li><b>Mac:</b> Calendario → clic derecho en el calendario → <i>Compartir calendario</i> → <i>Calendario público</i> → copia el link <code>webcal://…</code>.</li>
        <li><b>Google:</b> calendar.google.com → ⚙ <i>Configuración</i> → tu calendario → <i>Dirección secreta en formato iCal</i>.</li>
      </ol>Cualquiera con ese link puede ver ese calendario, así que no lo compartas.</details>
    </section>

    <section class="set">
      <h2>Notion</h2>
      <p>Tus eventos de <b>trabajo</b> se copian a una base de Notion, y lo que agregues con fecha en esa base aparece en tu calendario de trabajo. Lo personal no se manda.</p>
      ${notionOn() ? `<div class="set-row"><div class="sx"><b>Conectado</b>${notionTxt}</div><button class="btn btn-sm" data-act="notion-off">Desconectar</button></div>` : ""}
      <div class="field"><span class="fl">Link de la base de datos</span><div style="display:flex;gap:8px"><input class="input" id="setNotion" value="${esc(p.notion?.db || "")}" placeholder="https://www.notion.so/…"><button class="btn btn-ink" data-act="notion-save">Guardar</button></div></div>
      <details class="how"><summary>Cómo conectarla</summary><ol>
        <li>En Notion abre la base → <b>•••</b> → <i>Conexiones</i> → agrega la integración “Mi Oficina” (o la de “Nuestros Planes”).</li>
        <li><b>•••</b> → <i>Copiar enlace</i> y pégalo aquí arriba.</li>
      </ol>Lo que creas en la app se edita en la app; lo que creas en Notion se edita en Notion.</details>
    </section>

    <section class="set">
      <h2>Ver Mi Agenda en Apple Calendar</h2>
      <p>Un calendario con tus eventos, pendientes con fecha, requisiciones y cumpleaños, para suscribirte desde el iPhone, la Mac o Google.</p>
      <div class="set-row"><div class="sx"><b>Publicar mi calendario</b>${feedOn ? (fst.url ? `<span class="st-ok">Listo · ${esc(ago(fst.at))}</span>` : fst.error ? `<span class="st-err">${esc(fst.error)}</span>` : `<span>Preparándolo…</span>`) : `<span>Apagado.</span>`}</div>${sw("feed", feedOn, "Publicar mi calendario")}</div>
      ${feedOn && fst.url ? `<div class="copybox"><code>${esc(webcal)}</code><button class="btn btn-sm" data-act="copy" data-v="${esc(webcal)}">${I("copy")}Copiar</button></div>
        <div class="acts" style="margin-top:10px"><a class="btn btn-ink" href="${esc(webcal)}">Suscribirme en este dispositivo</a></div>
        <details class="how"><summary>Otras formas de suscribirte</summary><ol>
          <li><b>iPhone:</b> Ajustes → Calendario → Cuentas → Agregar cuenta → Otra → <i>Agregar calendario suscrito</i>.</li>
          <li><b>Mac:</b> Calendario → Archivo → <i>Nueva suscripción a calendario</i>.</li>
          <li><b>Google:</b> Otros calendarios → + → <i>Desde URL</i> (con <code>https://</code>).</li>
        </ol>Es un link secreto: no lo compartas.</details>` : ""}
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
// Chips de selección dentro de una hoja (funcionan aunque se vuelvan a pintar).
function wireChips(root, sel, { multi = false, onChange } = {}) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest(sel); if (!b || !root.contains(b)) return;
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
const spaceSeg = (cur) => `<div class="seg">${Object.entries(SPACES).map(([k, s]) => `<button type="button" data-sp data-v="${k}" aria-pressed="${cur === k}">${s.l}</button>`).join("")}</div>`;
// Al cambiar de espacio, el área se vuelve a elegir entre las de ese espacio.
function wireSpace(root) {
  wireChips(root, "[data-sp]", { onChange: (sp) => { const box = $("#arBox", root); if (box) box.innerHTML = areaChipsHtml("", sp); } });
  wireChips(root, "[data-ar]");
}

function openChooser() {
  const o = (act, icon, txt, extra = "", hint = "") => `<button data-close data-act="${act}" ${extra}>${I(icon)}${txt}${hint ? `<small>${hint}</small>` : ""}</button>`;
  openSheet(`<div class="hd2"><h2>Agregar</h2><button class="icon-btn" data-close aria-label="Cerrar">${I("x")}</button></div>
    <div class="choose">
      ${o("add-todo", "check", "Pendiente de trabajo", 'data-space="trabajo"')}${o("add-todo", "check", "Pendiente personal", 'data-space="personal"')}
      ${o("add-ev", "cal", "Evento", `data-date="${todayISO()}"`)}${o("add-req", "clip", "Requisición", "", "Trabajo")}${o("add-cumple", "gift", "Cumpleaños", "", "Personal")}
    </div>`);
}

function openEvent(id, pre = {}) {
  const e = id ? S.events.find((x) => x.id === id) : null;
  const v = e ? { ...e, space: spaceOf(e) } : { title: "", date: pre.date || todayISO(), time: "", endTime: "", allDay: false, place: "", link: "", note: "", area: "", remind: DEFAULT_REMIND, repeat: "no", endDate: "", space: pre.space || "trabajo" };
  const rem = Array.isArray(v.remind) ? v.remind : DEFAULT_REMIND;
  openSheet(`<h2>${e ? "Editar evento" : "Nuevo evento"}</h2>
    <div class="field">${spaceSeg(v.space)}</div>
    <label class="field"><span class="fl">¿Qué es?</span><input class="input" id="evT" maxlength="140" value="${esc(v.title)}" placeholder="Ej. Junta con proveedores" autofocus></label>
    <div class="r2"><label class="field"><span class="fl">Fecha</span><input class="input" type="date" id="evD" value="${esc(v.date)}"></label>
      <div class="field"><span class="fl">Todo el día</span><span class="inline"><span class="muted">Sin hora</span><label class="sw"><input type="checkbox" id="evAll" ${v.allDay ? "checked" : ""}><span></span></label></span></div></div>
    <div class="r2" id="evTimes" ${v.allDay ? 'style="display:none"' : ""}><label class="field"><span class="fl">Empieza</span><input class="input" type="time" id="evS" value="${esc(v.time || "")}"></label>
      <label class="field"><span class="fl">Termina</span><input class="input" type="time" id="evE" value="${esc(v.endTime || "")}"></label></div>
    <label class="field" id="evEndW" ${v.allDay ? "" : 'style="display:none"'}><span class="fl">Hasta (si dura varios días)</span><input class="input" type="date" id="evED" value="${esc(v.endDate || "")}"></label>
    <div class="r2"><label class="field"><span class="fl">Lugar</span><input class="input" id="evP" maxlength="140" value="${esc(v.place || "")}"></label>
      <label class="field"><span class="fl">Link de la junta</span><input class="input" id="evL" maxlength="500" inputmode="url" value="${esc(v.link || "")}" placeholder="Meet, Zoom, Teams…"></label></div>
    <div class="field"><span class="fl">Área</span><div class="chips" id="arBox">${areaChipsHtml(v.area, v.space)}</div></div>
    <div class="field"><span class="fl">Avisarme</span><div class="chips">${REMINDERS.map((r) => `<button type="button" class="chip" data-rem data-v="${r.k}" aria-pressed="${rem.includes(r.k)}">${esc(r.l)}</button>`).join("")}</div></div>
    <div class="field"><span class="fl">Se repite</span><div class="chips">${REPEATS.map((r) => `<button type="button" class="chip" data-rep data-v="${r.k}" aria-pressed="${(v.repeat || "no") === r.k}">${esc(r.l)}</button>`).join("")}</div></div>
    <label class="field"><span class="fl">Notas</span><textarea class="input" id="evN" maxlength="2000">${esc(v.note || "")}</textarea></label>
    <div class="acts">${e ? `<button class="btn del" id="evDel">${I("trash")}Borrar</button>` : ""}<button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="evOk">Guardar</button></div>`,
  (root) => {
    wireSpace(root); wireChips(root, "[data-rem]", { multi: true }); wireChips(root, "[data-rep]");
    const all = $("#evAll", root);
    all.addEventListener("change", () => { $("#evTimes", root).style.display = all.checked ? "none" : ""; $("#evEndW", root).style.display = all.checked ? "" : "none"; });
    $("#evS", root).addEventListener("change", () => { const s = toMin($("#evS", root).value), en = $("#evE", root); if (s != null && (!en.value || toMin(en.value) <= s)) en.value = fmtMin(Math.min(s + 60, 23 * 60 + 59)); });
    $("#evOk", root).addEventListener("click", () => {
      const title = $("#evT", root).value.trim(), date = $("#evD", root).value;
      if (!title) { $("#evT", root).focus(); toast("Ponle un nombre"); return; }
      if (!ISO.test(date)) { toast("Elige la fecha"); return; }
      const allDay = all.checked, time = allDay ? "" : $("#evS", root).value, endTime = allDay ? "" : $("#evE", root).value, ed = allDay ? $("#evED", root).value : "", link = $("#evL", root).value.trim();
      put("eventos", e ? e.id : null, { title, date, allDay: allDay || !time, time, endTime: toMin(endTime) > toMin(time) ? endTime : "", endDate: ed && ed > date ? ed : "", place: $("#evP", root).value.trim(),
        link: link ? safeUrl(link) : "", note: $("#evN", root).value.trim(), area: pressed(root, "[data-ar]")[0] || "", remind: pressed(root, "[data-rem]"), repeat: pressed(root, "[data-rep]")[0] || "no", space: pressed(root, "[data-sp]")[0] || "trabajo" });
      closeSheet(); toast(e ? "Evento actualizado" : "Agendado");
      S.sel = date; S.month = date.slice(0, 7);
    });
    wireDelete($("#evDel", root), () => { del("eventos", e.id); closeSheet(); toast("Evento borrado"); });
  });
}
function whenText(x, iso) {
  const d = iso || x.date, multi = x.endDate && x.endDate > x.date;
  if (x.allDay || !x.time) return multi ? `Del ${fLong(x.date)} al ${fLong(x.endDate)}` : `${cap(fLong(d))} · todo el día`;
  return `${cap(fLong(d))} · ${fTime(x.time)}${x.endTime ? " – " + fTime(x.endTime) : ""}`;
}
function openEventDetail(id, iso) {
  const e = S.events.find((x) => x.id === id);
  if (!e) return;
  const a = area(e.area), rep = REPEATS.find((r) => r.k === (e.repeat || "no"));
  const rem = (Array.isArray(e.remind) ? e.remind : DEFAULT_REMIND).map((k) => REMINDERS.find((r) => r.k === k)?.l).filter(Boolean);
  openSheet(`<div class="hd2"><h2>${esc(e.title)}</h2><button class="icon-btn" data-close aria-label="Cerrar">${I("x")}</button></div>
    <p class="eyebrow">${SPACES[spaceOf(e)].l}${a ? ` · ${esc(a.l)}` : ""}</p>
    <div class="detail">
      <div class="dl">${I("clock")}<span>${esc(whenText(e, iso))}</span></div>
      ${e.repeat && e.repeat !== "no" ? `<div class="dl">${I("repeat")}<span>${esc(rep?.l || "")}</span></div>` : ""}
      ${e.place ? `<div class="dl">${I("pin")}<span>${esc(e.place)}</span></div>` : ""}
      <div class="dl">${I("bell")}<span>${rem.length ? esc(rem.join(", ")) : "Sin avisos"}</span></div>
      ${e.note ? `<div class="note">${esc(e.note)}</div>` : ""}
    </div>
    ${e.link ? `<a class="btn btn-ink btn-block" href="${esc(e.link)}" target="_blank" rel="noopener" style="margin-top:10px">${I("video")}Abrir el link de la junta</a>` : ""}
    <div class="acts"><button class="btn" id="dEdit">${I("edit")}Editar</button><a class="btn" href="${esc(gcalUrl(e, iso))}" target="_blank" rel="noopener">${I("ext")}Google Calendar</a><button class="btn" id="dIcs">${I("download")}Apple (.ics)</button></div>`,
  (root) => { $("#dEdit", root).addEventListener("click", () => openEvent(e.id)); $("#dIcs", root).addEventListener("click", () => downloadIcs(e, iso)); });
}
function openExtDetail(src, id) {
  const x = (S.ext[src]?.events || []).find((v) => v.id === id), meta = extMeta(src);
  if (!x || !meta) return;
  openSheet(`<div class="hd2"><h2>${esc(x.title)}</h2><button class="icon-btn" data-close aria-label="Cerrar">${I("x")}</button></div>
    <p class="eyebrow">${esc(meta.name)} · ${SPACES[meta.space].l}</p>
    <div class="detail">
      <div class="dl">${I("clock")}<span>${esc(whenText(x))}</span></div>
      ${x.place ? `<div class="dl">${I("pin")}<span>${esc(x.place)}</span></div>` : ""}
      <div class="dl">${I("cal")}<span>${src === "notion" ? "Se edita en Notion." : "Se edita en su calendario."}</span></div>
      ${x.note ? `<div class="note">${esc(x.note)}</div>` : ""}
    </div>
    ${x.url ? `<a class="btn btn-ink btn-block" href="${esc(x.url)}" target="_blank" rel="noopener" style="margin-top:10px">${I("ext")}${src === "notion" ? "Abrir en Notion" : "Abrir link"}</a>` : ""}`);
}
function gcalUrl(e, iso) {
  const d = (iso || e.date).replace(/-/g, ""), p = new URLSearchParams({ action: "TEMPLATE", text: e.title || "Evento" });
  if (e.allDay || !e.time) { const end = e.endDate && e.endDate > e.date ? e.endDate : iso || e.date; p.set("dates", `${d}/${addDays(end, 1).replace(/-/g, "")}`); }
  else { const s = e.time.replace(":", ""), en = (e.endTime || fmtMin(Math.min(toMin(e.time) + 60, 1439))).replace(":", ""); p.set("dates", `${d}T${s}00/${d}T${en}00`); p.set("ctz", deviceTz()); }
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
  else L.push(`DTSTART:${utc(d, e.time)}`, `DTEND:${utc(d, e.endTime || fmtMin(Math.min(toMin(e.time) + 60, 1439)))}`);
  if (e.place) L.push(`LOCATION:${esc2(e.place)}`);
  const det = [e.note, e.link].filter(Boolean).join("\n\n");
  if (det) L.push(`DESCRIPTION:${esc2(det)}`);
  L.push("END:VEVENT", "END:VCALENDAR");
  const url = URL.createObjectURL(new Blob([L.join("\r\n")], { type: "text/calendar" }));
  const a = document.createElement("a"); a.href = url; a.download = (e.title || "evento").replace(/[^\w\sáéíóúñü-]/gi, "").slice(0, 40) + ".ics";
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

function openReq(id) {
  const r = id ? S.reqs.find((x) => x.id === id) : null;
  const v = r ? { ...r } : { t: "", qty: "", unit: "", prov: "", monto: "", area: "", due: "", urgente: false, estado: "pormeter", folio: "", metidaEl: "", link: "", note: "" };
  openSheet(`<h2>${r ? "Requisición" : "Nueva requisición"}</h2>
    <label class="field"><span class="fl">¿Qué se pide?</span><input class="input" id="rqT" maxlength="160" value="${esc(v.t)}" placeholder="Ej. Tóner HP 85A" autofocus></label>
    <div class="r3"><label class="field"><span class="fl">Cantidad</span><input class="input" id="rqQ" maxlength="20" inputmode="decimal" value="${esc(v.qty || "")}"></label>
      <label class="field"><span class="fl">Unidad</span><input class="input" id="rqU" maxlength="30" value="${esc(v.unit || "")}" placeholder="piezas"></label>
      <label class="field"><span class="fl">Monto aprox.</span><input class="input" id="rqM" maxlength="15" inputmode="decimal" value="${esc(v.monto || "")}" placeholder="$"></label></div>
    <div class="r2"><label class="field"><span class="fl">Proveedor</span><input class="input" id="rqP" maxlength="80" value="${esc(v.prov || "")}"></label>
      <label class="field"><span class="fl">¿Para cuándo meterla?</span><input class="input" type="date" id="rqD" value="${esc(v.due || "")}"></label></div>
    <div class="field"><span class="fl">Área / centro de costos</span><div class="chips">${areaChipsHtml(v.area, "trabajo")}</div></div>
    <div class="inline" style="margin:10px 0">Urgente<label class="sw"><input type="checkbox" id="rqUrg" ${v.urgente ? "checked" : ""}><span></span></label></div>
    <div class="field"><span class="fl">¿Cómo va?</span><div class="chips">${Object.entries(ESTADOS).map(([k, e]) => `<button type="button" class="chip" data-est data-v="${k}" aria-pressed="${(v.estado || "pormeter") === k}"><i class="dot" style="background:${e.c}"></i>${esc(e.l)}</button>`).join("")}</div></div>
    <div class="r2" id="rqFolW" ${(v.estado || "pormeter") === "pormeter" ? 'style="display:none"' : ""}><label class="field"><span class="fl">Folio</span><input class="input" id="rqF" maxlength="40" value="${esc(v.folio || "")}"></label>
      <label class="field"><span class="fl">Se metió el</span><input class="input" type="date" id="rqME" value="${esc(v.metidaEl || "")}"></label></div>
    <label class="field"><span class="fl">Link (cotización, sistema…)</span><input class="input" id="rqL" maxlength="500" inputmode="url" value="${esc(v.link || "")}" placeholder="https://"></label>
    <label class="field"><span class="fl">Notas</span><textarea class="input" id="rqN" maxlength="2000">${esc(v.note || "")}</textarea></label>
    ${v.link ? `<a class="btn btn-block" href="${esc(v.link)}" target="_blank" rel="noopener">${I("ext")}Abrir el link</a>` : ""}
    <div class="acts">${r ? `<button class="btn del" id="rqDel">${I("trash")}Borrar</button>` : ""}<button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="rqOk">Guardar</button></div>`,
  (root) => {
    wireChips(root, "[data-ar]");
    wireChips(root, "[data-est]", { onChange: (k) => { $("#rqFolW", root).style.display = k === "pormeter" ? "none" : ""; if (k !== "pormeter" && !$("#rqME", root).value) $("#rqME", root).value = todayISO(); } });
    $("#rqOk", root).addEventListener("click", () => {
      const t = $("#rqT", root).value.trim();
      if (!t) { $("#rqT", root).focus(); toast("¿Qué se pide?"); return; }
      const due = $("#rqD", root).value, estado = pressed(root, "[data-est]")[0] || "pormeter", link = $("#rqL", root).value.trim();
      put("requis", r ? r.id : null, { t, qty: $("#rqQ", root).value.trim(), unit: $("#rqU", root).value.trim(), monto: num($("#rqM", root).value) || 0, prov: $("#rqP", root).value.trim(),
        due: ISO.test(due) ? due : "", area: pressed(root, "[data-ar]")[0] || "", urgente: $("#rqUrg", root).checked, estado, folio: $("#rqF", root).value.trim(),
        metidaEl: estado === "pormeter" ? "" : $("#rqME", root).value || todayISO(), link: link ? safeUrl(link) : "", note: $("#rqN", root).value.trim() });
      closeSheet(); toast(r ? "Requisición actualizada" : "Requisición anotada");
    });
    wireDelete($("#rqDel", root), () => { del("requis", r.id); closeSheet(); toast("Requisición borrada"); });
  });
}
function reqNext(id) {
  const r = S.reqs.find((x) => x.id === id);
  if (!r) return;
  const est = ESTADOS[r.estado] || ESTADOS.pormeter;
  if (!est.next) return;
  if (est.next === "metida") {
    openSheet(`<h2>Ya la metiste</h2><p class="sub">${esc(r.t)}</p>
      <label class="field"><span class="fl">¿Qué folio le dieron? (opcional)</span><input class="input" id="nfF" maxlength="40" value="${esc(r.folio || "")}" autofocus></label>
      <label class="field"><span class="fl">¿Cuándo?</span><input class="input" type="date" id="nfD" value="${todayISO()}"></label>
      <div class="acts"><button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="nfOk">Listo</button></div>`, (root) => {
      const ok = () => { put("requis", r.id, { estado: "metida", folio: $("#nfF", root).value.trim(), metidaEl: $("#nfD", root).value || todayISO() }); closeSheet(); toast("Marcada como metida"); };
      $("#nfOk", root).addEventListener("click", ok);
      $("#nfF", root).addEventListener("keydown", (e) => { if (e.key === "Enter") ok(); });
    });
    return;
  }
  put("requis", r.id, { estado: est.next });
  toast(est.next === "autorizada" ? "Autorizada" : "Marcada como recibida");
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
  const v = c ? { ...c, space: spaceOf(c), color: vivid(c.color, PALETTE[1]) } : { name: "", url: "", color: PALETTE[(cals().length + 1) % PALETTE.length], on: true, space: "personal" };
  openSheet(`<h2>${c ? "Calendario" : "Agregar un calendario"}</h2>
    <p class="sub">De Apple (calendario público), Google (dirección secreta en formato iCal) u Outlook.</p>
    <div class="field"><span class="fl">¿Dónde se ve?</span>${spaceSeg(v.space)}</div>
    <label class="field"><span class="fl">Nombre</span><input class="input" id="cN" maxlength="40" value="${esc(v.name)}" placeholder="Ej. Familia (Apple)" autofocus></label>
    <label class="field"><span class="fl">Link del calendario</span><input class="input" id="cU" maxlength="1000" inputmode="url" value="${esc(v.url)}" placeholder="webcal://… o https://….ics"></label>
    <div class="field"><span class="fl">Color</span><div class="colors">${PALETTE.map((x) => `<button type="button" data-col data-v="${x}" style="background:${x}" aria-label="Color" aria-pressed="${x.toLowerCase() === v.color.toLowerCase()}"></button>`).join("")}</div></div>
    ${c ? `<div class="inline">Mostrarlo<label class="sw"><input type="checkbox" id="cOn" ${c.on !== false ? "checked" : ""}><span></span></label></div>` : ""}
    <div class="acts">${c ? `<button class="btn del" id="cDel">${I("trash")}Quitar</button>` : ""}<button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="cOk">Guardar</button></div>`,
  (root) => {
    wireChips(root, "[data-col]"); wireChips(root, "[data-sp]");
    $("#cOk", root).addEventListener("click", () => {
      const name = $("#cN", root).value.trim() || "Calendario", url = $("#cU", root).value.trim();
      if (!/^(webcals?|https?):\/\/\S+$/i.test(url)) { toast("Pega el link completo (webcal://… o https://…)"); $("#cU", root).focus(); return; }
      const rec = { id: c ? c.id : "c" + newId().slice(0, 9), name, url, color: pressed(root, "[data-col]")[0] || v.color, on: c ? $("#cOn", root).checked : true, space: pressed(root, "[data-sp]")[0] || "personal" };
      putProf({ cals: c ? cals().map((x) => (x.id === c.id ? rec : x)) : [...cals(), rec].slice(0, 10) });
      closeSheet(); toast(c ? "Calendario guardado" : "Listo. En unos minutos aparecen sus eventos");
    });
    wireDelete($("#cDel", root), () => { putProf({ cals: cals().filter((x) => x.id !== c.id) }); closeSheet(); toast("Calendario quitado"); });
  });
}
function openArea(k, space) {
  const a = k ? area(k) : null;
  const v = a ? { ...a } : { l: "", c: PALETTE[areas(space).length % PALETTE.length], space: space || "trabajo" };
  openSheet(`<h2>${a ? "Área" : `Nueva área de ${SPACES[v.space].l.toLowerCase()}`}</h2>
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
function openRegla(k) {
  const r = k ? reglas().find((x) => x.k === k) : null;
  const v = r ? { ...r, c: vivid(r.c) } : { w: "", c: PALETTE[(reglas().length + 4) % PALETTE.length] };
  openSheet(`<h2>${r ? "Color por palabra" : "Nuevo color por palabra"}</h2>
    <p class="sub">Separa las palabras con comas. No importan mayúsculas ni acentos.</p>
    <label class="field"><span class="fl">Palabras</span><input class="input" id="rgW" maxlength="120" value="${esc(v.w)}" placeholder="Ej. cliente, visita" autofocus></label>
    <div class="field"><span class="fl">Color</span><div class="colors">${PALETTE.map((x) => `<button type="button" data-col data-v="${x}" style="background:${x}" aria-label="Color" aria-pressed="${x.toLowerCase() === String(v.c).toLowerCase()}"></button>`).join("")}</div></div>
    <div class="acts">${r ? `<button class="btn del" id="rgDel">${I("trash")}Borrar</button>` : ""}<button class="btn" data-close>Cancelar</button><button class="btn btn-ink" id="rgOk">Guardar</button></div>`,
  (root) => {
    wireChips(root, "[data-col]");
    $("#rgOk", root).addEventListener("click", () => {
      const w = $("#rgW", root).value.split(",").map((x) => x.trim()).filter(Boolean).join(", ");
      if (!w) { $("#rgW", root).focus(); return; }
      const c = pressed(root, "[data-col]")[0] || v.c, list = reglas();
      putProf({ reglas: r ? list.map((x) => (x.k === r.k ? { ...x, w, c } : x)) : [...list, { k: "r" + newId().slice(0, 7), w, c }].slice(0, 20) });
      closeSheet(); toast("Color guardado");
    });
    wireDelete($("#rgDel", root), () => { putProf({ reglas: reglas().filter((x) => x.k !== r.k) }); closeSheet(); toast("Color quitado"); });
  });
}

/* ---------- Avisos (push) ---------- */
function pushStateText() {
  if (S.demo) return "En la demo no se mandan avisos. Entra con Google para activarlos.";
  if (!("Notification" in window) || !("serviceWorker" in navigator)) return /iPhone|iPad/.test(navigator.userAgent) ? "En iPhone: primero agrega la app a tu pantalla de inicio y ábrela desde ahí." : "Este navegador no permite avisos.";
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
    await fb.F.setDoc(docRef("avisos", "t-" + hashStr(token).toString(36)), { token, device: (navigator.userAgent || "").slice(0, 140), createdAt: Date.now() });
    localStore("oficina.push", token);
    if (had === token) { await reg.showNotification("En 30 min: Junta de compras", { body: "Así se verán tus avisos.", icon: "icon-192.png" }); toast("Te mandé un aviso de prueba"); }
    else toast("Listo, te avisaré aquí");
    render();
  } catch (e) { console.error(e); toast(e && e.code === "permission-denied" ? "Firebase no dio permiso. Faltan las reglas nuevas." : "No se pudieron activar: " + ((e && (e.code || e.message)) || "error")); }
}

let toastTimer = 0;
function toast(msg) { const root = $("#toastRoot"); root.innerHTML = `<div class="toast" role="status">${esc(msg)}</div>`; clearTimeout(toastTimer); toastTimer = setTimeout(() => (root.innerHTML = ""), 2600); }

/* ---------- Clics (un solo escucha para toda la app) ---------- */
document.addEventListener("click", (ev) => {
  const g = ev.target.closest("[data-go]");
  if (g) { go(g.dataset.go); return; }
  const el = ev.target.closest("[data-act]");
  if (!el) return;
  const d = el.dataset, act = d.act, r = route();
  switch (act) {
    case "fab": {
      if (r.v === "inicio") openChooser();
      else if (SUBS[r.v]) (SUBS[r.v].find((s) => s.k === r.sub) || SUBS[r.v][0]).add();
      break;
    }
    case "add-todo": openTodo(null, { space: d.space || (SUBS[r.v] ? r.v : "trabajo") }); break;
    case "add-ev": openEvent(null, { date: d.date || todayISO(), space: d.space || (SUBS[r.v] ? r.v : "trabajo") }); break;
    case "add-req": openReq(); break;
    case "add-cumple": openCumple(); break;
    case "todo": openTodo(d.id); break;
    case "todo-done": toggleTodo(d.id); break;
    case "req": openReq(d.id); break;
    case "req-next": reqNext(d.id); break;
    case "ev": openEventDetail(d.id, d.date); break;
    case "ext": openExtDetail(d.src, d.id); break;
    case "cumple": openCumple(d.id); break;
    case "cumple-bulk": openCumplesBulk(); break;
    case "day": S.sel = d.date; if (d.date.slice(0, 7) !== S.month) S.month = d.date.slice(0, 7); render(); if (matchMedia("(max-width: 999px)").matches) $(".day")?.scrollIntoView({ behavior: "smooth", block: "nearest" }); break;
    case "month": S.month = d.d === "0" ? todayISO().slice(0, 7) : addMonths(S.month, Number(d.d)); if (d.d === "0") S.sel = todayISO(); render(); break;
    case "calview": S.calView = d.v; localStore("oficina.calView", d.v); render(); break;
    case "hide": S.hide.has(d.k) ? S.hide.delete(d.k) : S.hide.add(d.k); localStore("oficina.ocultos", JSON.stringify([...S.hide])); render(); break;
    case "todoF": S.todoF = d.v; render(); break;
    case "todoArea": S.todoArea = d.v; render(); break;
    case "reqF": S.reqF = d.v; render(); break;
    case "clear-done": { const done = S.todos.filter((t) => t.done && spaceOf(t) === d.space); if (!el.dataset.armed) { el.dataset.armed = "1"; el.textContent = `¿Quitar ${plural(done.length, "pendiente hecho", "pendientes hechos")}? Toca otra vez`; return; } done.forEach((t) => del("pendientes", t.id)); toast("Listo"); break; }
    case "theme": document.documentElement.setAttribute("data-theme", d.v); localStore("oficina.tema", d.v); setThemeColor(); render(); break;
    case "save-name": putProf({ name: $("#setName").value.trim().slice(0, 30) }); toast("Guardado"); break;
    case "push": enablePush(); break;
    case "av-dia": { const cur = new Set((S.prof.avisos && S.prof.avisos.dias) || [1, 2, 3, 4, 5]); const n = Number(d.v); cur.has(n) ? cur.delete(n) : cur.add(n); putProf({ avisos: { dias: [...cur].sort() } }); break; }
    case "cal-add": openCal(); break;
    case "cal-edit": openCal(d.id); break;
    case "area-add": openArea(null, d.space); break;
    case "area-edit": openArea(d.k); break;
    case "regla-add": openRegla(); break;
    case "regla-edit": openRegla(d.k); break;
    case "notion-save": { const v = $("#setNotion").value.trim(); if (v && !/[0-9a-f]{32}/i.test(v.replace(/-/g, ""))) { toast("Ese link no parece de una base de Notion"); return; } putProf({ notion: { db: v, on: !!v } }); toast(v ? "Guardado. En unos minutos se conecta" : "Notion desconectado"); break; }
    case "notion-off": putProf({ notion: { db: "", on: false } }); toast("Notion desconectado"); break;
    case "copy": navigator.clipboard?.writeText(d.v).then(() => toast("Link copiado"), () => toast("No se pudo copiar")); break;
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
    put("pendientes", null, { t: v.slice(0, 300), due: "", time: "", urgente: false, area: "", note: "", done: false, space: f.dataset.space === "personal" ? "personal" : "trabajo" });
    toast("Pendiente agregado");
  }
});

/* ---------- Entrar ---------- */
function renderSignIn() {
  app.innerHTML = `<div class="signin"><div class="signin-in">
    <h1>Mi Agenda</h1>
    <p>Tu trabajo y tu día a día en un solo lugar, en el cel y en la compu.</p>
    <ul><li>Trabajo: calendario, pendientes y requisiciones</li><li>Personal: pendientes y cumpleaños</li><li>Apple, Google y Notion</li><li>Avisos al cel y resumen del día</li></ul>
    <button class="btn btn-ink btn-block g-btn" data-act="signin" style="min-height:48px">${GOOGLE}Entrar con Google</button>
    <button class="btn btn-text btn-block" data-act="demo" style="margin-top:8px">Ver la demo sin cuenta</button>
  </div></div>`;
}
async function signIn() {
  try {
    await loadFirebase();
    const provider = new fb.U.GoogleAuthProvider();
    try { await fb.U.signInWithPopup(fb.auth, provider); }
    catch (e) {
      if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) fb.U.signInWithRedirect(fb.auth, provider);
      else if (e && e.code === "auth/unauthorized-domain") toast("Falta autorizar este sitio en Firebase → Authentication → Authorized domains: " + location.hostname);
      else if (e && e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") toast("No se pudo iniciar sesión.");
    }
  } catch (e) { toast("No se pudo cargar Firebase. Revisa tu internet."); }
}
function renderError() {
  app.innerHTML = `<div class="signin"><div class="err-card"><h2>Algo no salió</h2><p>${esc(S.error)}</p>
    <div class="acts"><button class="btn btn-ink" onclick="location.reload()">Reintentar</button>${S.user ? `<button class="btn" data-act="signout">Salir</button>` : ""}</div></div></div>`;
}
function setThemeColor() { requestAnimationFrame(() => { const c = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(); const m = $('meta[name="theme-color"]'); if (m && c) m.setAttribute("content", c); }); }

/* ---------- Arranque ---------- */
window.addEventListener("hashchange", () => { closeSheet(); render(); window.scrollTo(0, 0); });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", setThemeColor);
setThemeColor();
// Repinta cada minuto (para "ahora"), si no hay una hoja abierta ni alguien escribiendo.
setInterval(() => { const a = document.activeElement; if (!$("#sheetBg") && !(a && a.tagName === "INPUT" && app.contains(a))) render(); }, 60000);
// Atajos de la pantalla de inicio (manifest): ?nuevo=pendiente | personal | evento | requisicion | cumple
const nuevo = new URLSearchParams(location.search).get("nuevo");
function openNuevo() {
  if (!nuevo) return;
  history.replaceState(null, "", location.pathname + location.hash);
  setTimeout(() => (nuevo === "evento" ? openEvent() : nuevo === "requisicion" ? openReq() : nuevo === "cumple" ? openCumple() : openTodo(null, { space: nuevo === "personal" ? "personal" : "trabajo" })), 50);
}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

if (new URLSearchParams(location.search).has("demo") || localStore("oficina.modo") === "demo") { startDemo(); openNuevo(); }
else {
  loadFirebase().then(({ auth, U }) => {
    U.onAuthStateChanged(auth, (user) => {
      stopAll();
      Object.assign(S, { authReady: true, user, prof: null, events: [], todos: [], reqs: [], cumples: [], ext: {}, error: "" });
      render();
      if (user) { listen(); S._loadedAt = Date.now(); setTimeout(openNuevo, 600); }
    });
  }).catch((e) => {
    console.error(e);
    S.authReady = true;
    app.innerHTML = `<div class="signin"><div class="err-card"><h2>Sin conexión</h2><p>No se pudo cargar Firebase. Revisa tu internet y vuelve a intentar.</p>
      <div class="acts"><button class="btn btn-ink" onclick="location.reload()">Reintentar</button><button class="btn" data-act="demo">Ver la demo</button></div></div></div>`;
  });
}
