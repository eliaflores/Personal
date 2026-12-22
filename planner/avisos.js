// Avisos al cel: se activan una sola vez por dispositivo y sirven para Dinero y Agenda.
// Dinero los manda push/send.js (lee users/{uid}/items) y Agenda oficina-avisos (lee oficina/{uid}/avisos).
const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
const VAPID_KEY = "BBAeJ9V9CTbcTl3AYxrgkdhqwP3SM7l55cJ-TdnDuH2WG11sF5ROXub4S5ZGS7Ys59P5e-ZbdM8_HqGssgGNYBQ";
const KEY = "planner.push";
const hash = (t) => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const isApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export const soportado = () => "Notification" in window && "serviceWorker" in navigator;
// Token de este dispositivo si los avisos ya están activados aquí ("" si no).
export function token() { try { return soportado() && Notification.permission === "granted" ? localStorage.getItem(KEY) || "" : ""; } catch (e) { return ""; } }

// Activa los avisos y guarda el dispositivo para las dos secciones. Si algo falla, lanza un Error con un mensaje para mostrar.
export async function activar(fb, uid) {
  if (!soportado()) throw new Error(isIos ? "En iPhone primero agrega la app a tu pantalla de inicio y ábrela desde ahí" : "Este navegador no permite avisos");
  const M = await import(SDK + "firebase-messaging.js");
  if (!(await M.isSupported())) throw new Error("Este navegador no permite avisos con la app cerrada");
  if ((await Notification.requestPermission()) !== "granted") throw new Error("No se activaron los avisos");
  const reg = await navigator.serviceWorker.register("sw.js"); await navigator.serviceWorker.ready;
  const tk = await M.getToken(M.getMessaging(fb.auth.app), { vapidKey: VAPID_KEY, serviceWorkerRegistration: reg });
  if (!tk) throw new Error("No se pudo registrar este dispositivo");
  const nuevo = token() !== tk, h = hash(tk), F = fb.F;
  const info = { token: tk, planner: true, host: location.host, device: (navigator.userAgent || "").slice(0, 140), ...(nuevo ? { createdAt: Date.now() } : {}) };
  await F.setDoc(F.doc(fb.db, "users", uid, "items", "push-" + h), { kind: "pushtoken", ...info }, { merge: true });
  await F.setDoc(F.doc(fb.db, "oficina", uid, "avisos", "t-" + h), { ...info, app: isApp() }, { merge: true });
  try { localStorage.setItem(KEY, tk); } catch (e) {}
  return { nuevo };
}
