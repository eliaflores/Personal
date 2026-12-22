// Dinero: Mi Cartera completa dentro del planner. Vive en su propio shadow root y usa los mismos datos (users/{uid}/items).
const SDK="https://www.gstatic.com/firebasejs/10.12.2/";
let FB=null, FB_ST=null;
const host=document.getElementById("dinero");
const root=host.attachShadow({mode:"open"});
root.innerHTML=`<link rel="stylesheet" href="dinero.css">
<div class="root">
<header class="top"><div class="top-row"><div class="brand"><h1>Dinero</h1></div><div class="row" style="gap:8px;flex-wrap:nowrap"><button class="iconbtn btnBell" type="button" aria-label="Avisos" data-act="openAlerts"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><span class="badge" hidden></span></button><button class="iconbtn btnRefresh" type="button" aria-label="Actualizar"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg></button><button class="iconbtn btnMenu" type="button" aria-label="Opciones"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg></button></div></div>
<nav class="navlinks" aria-label="Secciones"><a href="#dinero" data-v="resumen"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/></svg><span>Inicio</span></a><a href="#dinero-tarjetas" data-v="tarjetas"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/></svg><span>Tarjetas y pagos</span></a><a href="#dinero-gastos" data-v="gastos"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2v20l2.3-1.5L9.6 22l2.4-1.5 2.4 1.5 2.3-1.5L19 22V2l-2.3 1.5L14.4 2 12 3.5 9.6 2 7.3 3.5Z"/><path d="M15 8H9M15 12H9"/></svg><span>Gastos</span></a><a href="#dinero-creditos" data-v="creditos"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 18v-7M9.5 18v-7M14.5 18v-7M19 18v-7M12 3l9 5H3Z"/></svg><span>Créditos</span></a><a href="#dinero-plan" data-v="plan"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg><span>Planear</span></a><a href="#dinero-ahorros" data-v="ahorros"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9.5c.6.6 1 1.4 1 2.5h1.5v3H19a6 6 0 0 1-2 2V20h-3v-2h-4v2H7v-3c-1.7-1.2-3-3-3-5.5C4 7.5 7.5 6 11 6h3l3-2v3.5c.8.5 1.5 1.2 2 2Z"/><path d="M15 11h.01"/></svg><span>Ahorros</span></a></nav></header>
<div class="banner" id="banner" hidden></div>
<main id="app"></main>
<div class="fab">
  <button class="btn" id="fabPay" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg><span class="lbl">Dinero</span></button>
  <button class="btn pri" id="fabExp" type="button"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span class="lbl">Gasto</span></button>
</div>
<dialog id="dlg"><div class="dlg" id="dlgInner"></div></dialog>
<dialog id="lightbox"><img id="lbImg" alt="Foto del gasto"></dialog>
</div>`;
/* ================= helpers ================= */
const $ = (s, el=root) => el.querySelector(s);
const $$ = (s, el=root) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtM = new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"});
const money = n => fmtM.format(Math.round((+n||0)*100)/100);
const moneyK = n => Math.abs(n)>=10000 ? "$"+(n/1000).toFixed(n>=100000?0:1)+"k" : money(n);
const r2 = n => Math.round((+n||0)*100)/100;
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const pad = n => String(n).padStart(2,"0");
const ds = d => d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const pd = s => { const [y,m,d] = String(s).split("-").map(Number); return new Date(y,(m||1)-1,d||1); };
const today = () => { const t=new Date(); t.setHours(0,0,0,0); return t; };
const todayS = () => ds(today());
const dim = (y,m) => new Date(y,m+1,0).getDate();
const addDays = (d,n) => { const x=new Date(d); x.setDate(x.getDate()+n); return x; };
const MES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const fDate = s => { const d=pd(s); return d.getDate()+" "+MES[d.getMonth()]+" "+d.getFullYear(); };
const fDateS = s => { const d=pd(s); return d.getDate()+" "+MES[d.getMonth()]; };
const monthKey = s => String(s).slice(0,7);
const fMonth = k => { const [y,m]=k.split("-").map(Number); return MES[m-1]+" "+String(y).slice(2); };
const daysBetween = (a,b) => Math.round((b-a)/86400000);
const cssv = n => getComputedStyle(host).getPropertyValue(n).trim();

const CATS = ["Súper","Comida","Transporte","Gasolina","Hogar","Servicios","Salud","Entretenimiento","Ropa","Educación","Suscripciones","Viajes","Tecnología","Regalos","No personal","Ejercicio","Cuidado personal","Inversión","Otros"];
const CARD_COLORS = ["#97C2EC","#D6D0C2","#1F1F1F","#2b59ff","#4338ca","#7c3aed","#a21caf","#db2777","#e11d48","#dc2626","#ea580c","#f59e0b","#ca8a04","#65a30d","#16a34a","#0d9488","#0891b2","#0284c7","#1e3a8a","#475569","#111827","#78350f","#be185d","#9333ea","#f472b6","#14b8a6","#c0a062"];
const isVales = c => !!c && c.type==="vales";
const CASH_TYPES = c => c.type!=="credito" && c.type!=="vales";
function valesNext(c){ const r=c.recarga||{}; if(!(+r.amount>0)||!r.next) return null; const occ=occurrences({freq:r.freq||"mensual",day:pd(r.next).getDate(),date:r.next,amount:+r.amount},pd(r.next),addDays(pd(r.next),400)); return occ[0]?{date:occ[0].date,amount:+r.amount}:null; }
function valesAfter(c,d){ const r=c.recarga||{}; const occ=occurrences({freq:r.freq||"mensual",day:pd(r.next).getDate(),date:r.next,amount:+r.amount},addDays(d,1),addDays(d,400)); return occ[0]?occ[0].date:null; }
const isLight = col => { const m=/^#?([0-9a-f]{6})$/i.exec(col||""); if(!m) return false; const n=parseInt(m[1],16); const r=(n>>16)&255,g=(n>>8)&255,b=n&255; return (0.299*r+0.587*g+0.114*b)>165; };
const cardBg = col => isLight(col) ? `${col} linear-gradient(135deg, color-mix(in srgb, ${col} 70%, #fff) 0%, ${col} 70%)` : `${col} linear-gradient(135deg, ${col} 0%, color-mix(in srgb, ${col} 55%, #000) 100%)`;
const cardInk = col => isLight(col) ? "color:#1F1F1F;--cc-bar:rgba(31,31,31,.15);--cc-fill:#1F1F1F;--cc-gloss:linear-gradient(135deg,rgba(255,255,255,.35),rgba(255,255,255,0) 55%);--cc-ring:rgba(255,255,255,.28)" : "";
const CAT_COLORS = ["#0e8f7a","#3b6fd8","#d9822b","#9b51e0","#d64545","#2f9e5b","#c0a020","#e05297","#5a7f8f","#7c5cd6","#e06a3a","#3aa0c9","#8c6e4f","#c026d3","#475569","#65a30d","#db6e9b","#4338ca","#8a9a98"];
const catColor = c => CAT_COLORS[Math.max(0,CATS.indexOf(c))%CAT_COLORS.length];

/* ================= storage (db per usuario, con respaldo local) ================= */
const S = { items:new Map(), mode:"init", col:null, assets:null, downloads:null, loaded:false };
const LKEY = "mi-cartera-v1";
function localLoad(){ try{ const raw=localStorage.getItem(LKEY); if(raw){ JSON.parse(raw).forEach(o=>S.items.set(o.id,o)); } }catch(e){} }
function localSave(){ try{ localStorage.setItem(LKEY, JSON.stringify([...S.items.values()])); }catch(e){} }
async function put(obj){
  obj = JSON.parse(JSON.stringify(obj));
  if(!obj.id) obj.id = uid();
  obj.updatedAt = Date.now();
  S.items.set(obj.id,obj);
  scheduleRender();
  if(S.mode==="fb"){
    const {id,...body} = obj;
    try{ await FB.setDoc(FB.doc(FB.db,"users",S.uid,"items",id), body); }
    catch(e){
      if(e && e.code==="invalid-argument") toast("El registro es demasiado grande (muchas fotos). Quita alguna foto e intenta de nuevo.");
      else if(e && e.code==="permission-denied") toast("Sin permiso para guardar. Revisa las reglas de Firestore o vuelve a iniciar sesión.");
      else toast("No se pudo guardar: "+(e&&e.message||"error"));
    }
  } else localSave();
  return obj;
}
async function del(id){
  const prev=S.items.get(id);
  S.items.delete(id); scheduleRender();
  if(S.mode==="fb" && prev){ for(const ph of [...(prev.photos||[]), prev.photo].filter(x=>x&&x.path)){ if(FB_ST) FB_ST.deleteObject(FB_ST.ref(FB_ST.inst,ph.path)).catch(()=>{}); } }
  if(S.mode==="fb"){ try{ await FB.deleteDoc(FB.doc(FB.db,"users",S.uid,"items",id)); }catch(e){ toast("No se pudo borrar."); } }
  else localSave();
}
function hasLocal(){ try{ const a=JSON.parse(localStorage.getItem(LKEY)||"[]"); return Array.isArray(a)&&a.length>0; }catch(e){ return false; } }
const all = kind => [...S.items.values()].filter(o=>o.kind===kind);
const get = id => S.items.get(id);
const settings = () => S.items.get("settings") || {id:"settings",kind:"settings",cash:0,savingsPct:10,horizon:60,saveMode:"auto"};

let unsubData=null, onChange=()=>{};
const APP_HOME="https://personal-75acf.firebaseapp.com/planner/";
const isStandalone=()=>!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone===true;
const onGithub=()=>location.hostname.endsWith("github.io");
// fb: { auth, db, U, F } del planner. Mismos datos que Mi Cartera: users/{uid}/items.
export function stop(){ if(unsubData){ unsubData(); unsubData=null; } clearTimeout(remTimer); lastRemJson=""; closeDialog(); killCharts(); S.items=new Map(); S.loaded=false; S.mode="init"; S.uid=null; S.user=null; $("#app").innerHTML=""; }
export function start(fb,user,cb){
  stop(); onChange=cb||(()=>{});
  FB={auth:fb.auth,db:fb.db,...fb.U,...fb.F};
  if(!storageOff&&!FB_ST) import(SDK+"firebase-storage.js").then(m=>{ FB_ST=m; FB_ST.inst=m.getStorage(fb.auth.app); }).catch(()=>{});
  const banner=$("#banner"); banner.hidden=true;
  S.mode="fb"; S.uid=user.uid; S.user=user; scheduleRender();
  const timer=setTimeout(()=>{ if(!S.loaded){ banner.hidden=false; banner.textContent="Todavía no se pueden cargar tus datos. Revisa tu conexión; se mostrarán en cuanto respondan."; } },10000);
  const off=FB.onSnapshot(FB.collection(FB.db,"users",user.uid,"items"), snap=>{
    // Una respuesta vacía de la memoria del dispositivo no cuenta: espera a lo que diga el servidor.
    if(snap.empty&&snap.metadata.fromCache&&!S.loaded&&navigator.onLine) return;
    clearTimeout(timer);
    if(navigator.onLine) banner.hidden=true;
    else { banner.hidden=false; banner.textContent="Sin conexión: los cambios se guardan y se suben al volver el internet."; }
    S.items=new Map(snap.docs.map(d=>[d.id,{...d.data(),id:d.id}])); S.loaded=true; scheduleRender();
  }, err=>{
    clearTimeout(timer); console.error(err);
    banner.hidden=false; banner.textContent= err&&err.code==="permission-denied" ? "Firestore rechazó la lectura. Revisa las reglas de seguridad." : "No se pudieron cargar tus datos ("+(err&&err.code||"error")+"). Recarga la página más tarde.";
  });
  unsubData=()=>{ clearTimeout(timer); off(); };
}
// Lo que se ve en Inicio del planner.
export function summary(){
  if(!S.loaded) return null;
  resetCaches();
  const credit=all("card").filter(c=>c.type==="credito").map(cardState);
  const nx=credit.filter(c=>c.payTotal>0).sort((a,b)=>a.nextPay-b.nextPay)[0];
  return {has:all("card").length+all("exp").length+all("loan").length>0, month:monthSpend(todayS().slice(0,7)), debt:credit.reduce((s,c)=>s+c.debt,0),
    next:nx?{name:nx.card.name,date:fDateS(ds(nx.nextPay)),amount:nx.payTotal,days:daysBetween(today(),nx.nextPay)}:null,
    alerts:buildAlerts().filter(a=>a.lvl==="high"||a.lvl==="mid"||a.lvl==="warn").length};
}
export function newExpense(){ if(S.loaded) expForm(); }

/* ================= fotos ================= */
function readImage(file, maxSide, q){
  return new Promise((res,rej)=>{
    const fr=new FileReader();
    fr.onerror=()=>rej(new Error("No se pudo leer la imagen"));
    fr.onload=()=>{
      const img=new Image();
      img.onerror=()=>rej(new Error("Formato de imagen no compatible"));
      img.onload=()=>{
        const s=Math.min(1,maxSide/Math.max(img.width,img.height));
        const c=document.createElement("canvas"); c.width=Math.round(img.width*s); c.height=Math.round(img.height*s);
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        res(c);
      };
      img.src=fr.result;
    };
    fr.readAsDataURL(file);
  });
}
let storageOff=false;
async function storePhoto(file){
  if(S.mode==="fb" && FB_ST && !storageOff){
    try{
      const c = await readImage(file,1600,.82);
      const blob = await new Promise(r=>c.toBlob(r,"image/jpeg",.82));
      const path = "users/"+S.uid+"/fotos/"+uid()+".jpg";
      const r = FB_ST.ref(FB_ST.inst,path);
      await FB_ST.uploadBytes(r,blob,{contentType:"image/jpeg"});
      return {path, url: await FB_ST.getDownloadURL(r)};
    }catch(e){ storageOff=true; /* sin Storage (plan gratis): se guarda comprimida dentro de Firestore */ }
  }
  const c = await readImage(file,900,.7);
  return {data:c.toDataURL("image/jpeg",.7)};
}
const photoSrc = p => p ? (p.url || p.data || (p.id ? "/_blob/"+p.id : "")) : "";
function openLightbox(src){ $("#lbImg").src=src; $("#lightbox").showModal(); }
$("#lightbox").addEventListener("click",()=>$("#lightbox").close());

/* ================= motor de tarjetas y MSI ================= */
function cutDate(card,y,m){ const b=new Date(y,m,1); y=b.getFullYear(); m=b.getMonth(); return new Date(y,m,Math.min(card.cutDay||1,dim(y,m))); }
function payDateOf(card,y,m){ const b=new Date(y,m,1); y=b.getFullYear(); m=b.getMonth(); return new Date(y,m,Math.min(card.payDay||1,dim(y,m))); }
function lastCutOnOrBefore(card,d){
  const c=cutDate(card,d.getFullYear(),d.getMonth());
  if(c<=d) return c;
  const p=new Date(d.getFullYear(),d.getMonth()-1,1); return cutDate(card,p.getFullYear(),p.getMonth());
}
function lastCutBefore(card,d){ return lastCutOnOrBefore(card,addDays(d,-1)); }
function nextCutAfter(card,d){
  const c=cutDate(card,d.getFullYear(),d.getMonth());
  if(c>d) return c;
  const n=new Date(d.getFullYear(),d.getMonth()+1,1); return cutDate(card,n.getFullYear(),n.getMonth());
}
function nextPayOnOrAfter(card,d){
  const p=payDateOf(card,d.getFullYear(),d.getMonth());
  if(p>=d) return p;
  const n=new Date(d.getFullYear(),d.getMonth()+1,1); return payDateOf(card,n.getFullYear(),n.getMonth());
}
// número de cortes c con a < c <= b
function cutsBetween(card,a,b){
  if(b<=a) return 0;
  let n=0, y=a.getFullYear(), m=a.getMonth();
  for(let i=0;i<400;i++){
    const c=cutDate(card,y,m);
    if(c>b) break;
    if(c>a) n++;
    m++; if(m>11){m=0;y++;}
  }
  return n;
}
function planOf(e){
  const months=+e.msi||0, total=+e.amount||0;
  const cuota=r2(total/months);
  const pb=Math.min(Math.max(0,Math.floor(+e.msiPaidBefore||0)),months);
  return {id:e.id, exp:e, months, total, cuota, pb, paid:pb>=months?total:r2(pb*cuota)};
}
function billedAmt(plan,card,L){
  const k = plan.pb>0
    ? Math.min(plan.months, plan.pb+cutsBetween(card,pd(plan.exp.msiAsOf||plan.exp.date),L))
    : Math.min(plan.months,cutsBetween(card,pd(plan.exp.date),L));
  return k>=plan.months ? plan.total : r2(k*plan.cuota);
}

const cacheState = new Map();
function cardState(card){
  if(cacheState.has(card.id)) return cacheState.get(card.id);
  const t=today();
  const exps=all("exp").filter(e=>e.cardId===card.id).sort((a,b)=>a.date.localeCompare(b.date));
  const pays=all("pay").filter(p=>p.cardId===card.id).sort((a,b)=>a.date.localeCompare(b.date)||(a.createdAt||0)-(b.createdAt||0));
  const isCredit=card.type==="credito";
  const init = +card.initialBalance||0;
  const initDate = card.initialDate || "1970-01-01";
  // (crédito) lo que registraste en o antes de la fecha de tu "deuda actual", y antes de capturarla, ya va incluido en esa deuda
  const setAt=+card.balanceSetAt||0;
  const preCapture=x=>isCredit&&setAt>0&&(x.date||"")<=initDate&&(x.createdAt||0)<=setAt;
  const regular=exps.filter(e=>!(+e.msi>1)&&!preCapture(e));
  const plans=exps.filter(e=>+e.msi>1).map(planOf);
  let revPaid=0;
  const allocs={};
  for(const p of pays){
    let rem=+p.amount||0; const parts=[];
    const pDate=pd(p.date);
    if(isCredit){
      if(p.target && p.target!=="auto"){
        const pl=plans.find(x=>x.id===p.target);
        if(pl){ const take=Math.min(rem, r2(pl.total-pl.paid)); if(take>0){ pl.paid=r2(pl.paid+take); rem=r2(rem-take); parts.push({to:pl.id,amt:take,kind:"adelanto"}); } }
      }
      const Lp=lastCutOnOrBefore(card,pDate);
      for(const pl of plans){
        if(rem<=0) break;
        if(pd(pl.exp.date)>pDate) continue;
        const due=r2(billedAmt(pl,card,Lp)-pl.paid);
        if(due>0){ const take=Math.min(rem,due); pl.paid=r2(pl.paid+take); rem=r2(rem-take); parts.push({to:pl.id,amt:take,kind:"mensualidad"}); }
      }
      if(rem>0&&preCapture(p)){ parts.push({to:"rev",amt:rem,kind:"previo"}); rem=0; }
      if(rem>0){
        const owed = r2((initDate<=p.date?init:0) + regular.filter(e=>e.date<=p.date).reduce((s,e)=>s+(+e.amount||0),0) - revPaid);
        const take=Math.max(0,Math.min(rem,owed));
        if(take>0){ revPaid=r2(revPaid+take); rem=r2(rem-take); parts.push({to:"rev",amt:take,kind:"saldo"}); }
      }
      // lo que pagaste de más cubrió deuda que no estaba registrada; no se queda como "saldo a favor" que esconda tus gastos nuevos
      if(rem>0){ parts.push({to:"rev",amt:rem,kind:"noreg"}); rem=0; }
    } else {
      parts.push({to:"rev",amt:rem,kind:"deposito"});
    }
    allocs[p.id]=parts;
  }
  const regTotal=r2(regular.reduce((s,e)=>s+(+e.amount||0),0)+init);
  let st={card,isCredit,exps,pays,plans,allocs};
  if(isCredit){
    const rev=r2(regTotal-revPaid);
    const msiOut=r2(plans.reduce((s,p)=>s+(p.total-p.paid),0));
    const debt=r2(rev+msiOut);
    const limit=+card.limit||0;
    let P=nextPayOnOrAfter(card,t);
    if(card.cyclePay){ const fp=pd(card.cyclePay); if(P<fp) P=fp; }
    const L=lastCutBefore(card,P);
    const revDue=Math.max(0,r2(init*(initDate<=ds(L)?1:0)+regular.filter(e=>pd(e.date)<=L).reduce((s,e)=>s+(+e.amount||0),0)-revPaid));
    const msiDue=r2(plans.reduce((s,p)=>s+Math.max(0,billedAmt(p,card,L)-p.paid),0));
    const nextCut=nextCutAfter(card,addDays(t,-1));
    const linked=all("loan").filter(l=>l.payCardId===card.id).map(loanState).filter(x=>x.next);
    const loanItems=[]; linked.forEach(x=>{ let amt=0; for(let j=x.done+1;j<=x.n;j++){ if(x.dueOf(j)>P) break; amt=r2(amt+(j===x.done+1?x.next.amt:x.amtOf(j))); } if(amt>0) loanItems.push({loan:x.loan,amt,st:x}); });
    const loanDue=r2(loanItems.reduce((s,x)=>s+x.amt,0));
    Object.assign(st,{rev,msiOut,debt,limit,avail:r2(limit-debt),util:limit?debt/limit:0,
      nextPay:P,stmtCut:L,revDue,msiDue,noInt:r2(revDue+msiDue),payTotal:r2(Math.max(0,rev)+msiDue),nextCut,loanItems,loanDue,
      daysToPay:daysBetween(t,P)});
  } else {
    // solo cuenta lo que pasó después del saldo que capturaste
    const forced=new Set(card.countIds||[]);
    const inRange=x=>{ if(forced.has(x.id)) return true; const d=x.date||""; if(d>initDate) return true; if(d<initDate) return false; return !card.balanceSetAt||(x.createdAt||0)>card.balanceSetAt; };
    const sum=a=>r2(a.reduce((s,x)=>s+(+x.amount||0),0));
    const spent=sum(exps.filter(inRange));
    const dep=sum(pays.filter(inRange));
    const lids=new Set(all("loan").filter(l=>l.payCardId===card.id).map(l=>l.id));
    const loanOut=sum(all("loanpay").filter(p=>lids.has(p.loanId)&&inRange(p)));
    const paidOutList=[...all("transfer").filter(p=>p.fromId===card.id&&inRange(p)),...all("pay").filter(p=>p.fromId===card.id&&inRange(p)),...all("loanpay").filter(p=>p.fromId===card.id&&!lids.has(p.loanId)&&inRange(p))];
    const paidOut=sum(paidOutList);
    Object.assign(st,{spent,dep,loanOut,paidOut,paidOutList,inRange,balance:r2(init+dep-spent-loanOut-paidOut)});
  }
  cacheState.set(card.id,st);
  return st;
}
// estimación de los siguientes estados de cuenta (para el plan)
function projectStatements(card,horizonEnd){
  const st=cardState(card); if(!st.isCredit) return [];
  const out=[];
  let P=st.nextPay, L=st.stmtCut, prevL=null;
  const paidSim=new Map(st.plans.map(p=>[p.id,p.paid]));
  for(let i=0;i<6 && P<=horizonEnd;i++){
    let rev, msi=0;
    const msiItems=[];
    if(i===0){ rev=Math.max(0,st.rev); }
    else rev=r2(st.exps.filter(e=>!(+e.msi>1)&&pd(e.date)>prevL&&pd(e.date)>today()&&pd(e.date)<=L).reduce((s,e)=>s+(+e.amount||0),0));
    for(const p of st.plans){
      const due=Math.max(0,r2(billedAmt(p,card,L)-paidSim.get(p.id)));
      if(due>0){ msi=r2(msi+due); msiItems.push({plan:p,amt:due}); paidSim.set(p.id,r2(paidSim.get(p.id)+due)); }
    }
    if(rev+msi>0.009) out.push({card,date:P,cut:L,rev,msi,total:r2(rev+msi),msiItems,first:i===0});
    prevL=L;
    const n=new Date(P.getFullYear(),P.getMonth()+1,1);
    P=payDateOf(card,n.getFullYear(),n.getMonth());
    L=lastCutBefore(card,P);
  }
  return out;
}

/* ================= créditos y préstamos ================= */
const LOAN_TYPES=["Personal","Nómina","Auto","Hipotecario","Departamental","Familiar","Otro"];
const LOAN_FREQ={mensual:"Mensual",quincenal:"Quincenal",catorcenal:"Cada 14 días",semanal:"Semanal"};
const perMonth={mensual:1,quincenal:2,catorcenal:26/12,semanal:52/12};
function stepDate(anchor,freq,k,day){
  if(k<=0) return new Date(anchor);
  if(freq==="semanal") return addDays(anchor,7*k);
  if(freq==="catorcenal") return addDays(anchor,14*k);
  if(freq==="quincenal"){ let d=new Date(anchor); for(let i=0;i<k;i++){ const last=dim(d.getFullYear(),d.getMonth()); d = d.getDate()<15 ? new Date(d.getFullYear(),d.getMonth(),15) : d.getDate()<last ? new Date(d.getFullYear(),d.getMonth(),last) : new Date(d.getFullYear(),d.getMonth()+1,15); } return d; }
  const y=anchor.getFullYear(), m=anchor.getMonth()+k; const dd=day||anchor.getDate();
  return new Date(y,m,Math.min(dd,dim(new Date(y,m,1).getFullYear(),new Date(y,m,1).getMonth())));
}
function loanAmounts(l,n,cuota){
  // monto de cada pago (1..n). Si el pago cambia, usa el calendario que capturaste; si falta alguno, usa el pago base.
  const sch=Array.isArray(l.schedule)?l.schedule:[];
  return Array.from({length:n},(_,i)=> l.variable && +sch[i]>0 ? +sch[i] : cuota);
}
function loanState(l){
  const n=Math.max(1,Math.floor(+l.total||1)), cuota=+l.cuota||0, pb=Math.min(n,Math.max(0,Math.floor(+l.paidBefore||0)));
  const amts=loanAmounts(l,n,cuota);
  const cum=[0]; amts.forEach((x,i)=>cum.push(r2(cum[i]+x)));
  const amtOf=j=>amts[j-1]||0;
  const doneFor=paid=>{ let k=0; while(k<n && cum[k+1]<=paid+0.01) k++; return k; };
  const pays=all("loanpay").filter(p=>p.loanId===l.id).sort((a,b)=>a.date.localeCompare(b.date)||(a.createdAt||0)-(b.createdAt||0));
  const totalToPay=cum[n];
  const paidAmt=Math.min(totalToPay,r2(cum[pb]+pays.reduce((s,p)=>s+(+p.amount||0),0)));
  const remaining=Math.max(0,r2(totalToPay-paidAmt));
  const done=doneFor(paidAmt);
  const anchor=pd(l.nextDate||todayS()), day=anchor.getDate();
  const dueOf=j=>stepDate(anchor,l.freq||"mensual",j-pb-1,day);
  const next = done<n ? {j:done+1,date:dueOf(done+1),amt:r2(cum[done+1]-paidAmt)} : null;
  let overdue=0; for(let j=done+1;j<=n;j++){ if(dueOf(j)<today()) overdue++; else break; }
  const principal=+l.principal||0;
  const nextFull=next?amtOf(next.j):0;
  return {loan:l,n,cuota,pb,pays,totalToPay,paidAmt,remaining,done,next,overdue,dueOf,principal,amtOf,doneFor,variable:!!l.variable,
    interest:principal?Math.max(0,r2(totalToPay-principal)):0,monthly:r2((next?nextFull:cuota)*(perMonth[l.freq]||1)),
    daysToNext:next?daysBetween(today(),next.date):null};
}

/* ================= apartados e inversiones ================= */
const INSTS=["Mercado Pago","Openbank","GBM+","Nu","Klar","Hey Banco","Stori","Didi","Cetesdirecto","Banco","Efectivo guardado","Otro"];
const accAvailable=(a,d)=> a.liquid!==false || !a.availFrom || pd(a.availFrom)<=d;

/* ================= compras futuras: cuándo y con qué pagar ================= */
function cutOnOrAfter(card,d){ const c=cutDate(card,d.getFullYear(),d.getMonth()); if(c>=d) return c; const n=new Date(d.getFullYear(),d.getMonth()+1,1); return cutDate(card,n.getFullYear(),n.getMonth()); }
function futPayList(f){
  const cards=all("card"); const credit=cards.filter(c=>c.type==="credito").map(c=>c.id); const debit=cards.filter(CASH_TYPES).map(c=>c.id);
  if(Array.isArray(f.payCards)&&f.payCards.length){
    const sel=f.payCards.filter(id=>id==="efectivo"||get(id));
    const cr=sel.filter(id=>credit.includes(id)), db=sel.filter(id=>debit.includes(id));
    return {credit:new Set(cr),cash:sel.includes("efectivo")||db.length>0,debits:db,onlyCash:sel.includes("efectivo")};
  }
  const pw=f.payWith||"auto";
  if(pw==="credito") return {credit:new Set(credit),cash:false,debits:[]};
  if(pw==="efectivo") return {credit:new Set(),cash:true,debits:debit,onlyCash:true};
  if(credit.includes(pw)) return {credit:new Set([pw]),cash:false,debits:[]};
  if(debit.includes(pw)) return {credit:new Set(),cash:true,debits:[pw]};
  return {credit:new Set(credit),cash:true,debits:debit,onlyCash:true};
}
let recoCache=null;
// apartados reservados para una compra planeada: cuánto de cada uno es para cuál compra
function earmarks(){
  const byAcc={}, byFut={};
  const futs=new Map(all("future").filter(f=>!f.done).map(f=>[f.id,f]));
  all("account").filter(a=>a.forFut&&futs.has(a.forFut)).sort((x,y)=>(x.createdAt||0)-(y.createdAt||0)).forEach(a=>{
    const f=futs.get(a.forFut); const used=(byFut[f.id]||[]).reduce((x,y)=>x+y.amt,0);
    const want=+a.forAmt>0?Math.min(+a.forAmt,+a.balance||0):(+a.balance||0);
    const amt=r2(Math.max(0,Math.min(want,(+f.amount||0)-used)));
    if(amt>0.009){ byAcc[a.id]=amt; (byFut[f.id]=byFut[f.id]||[]).push({acc:a,amt}); } });
  [...futs.values()].filter(f=>f.onlySav&&(f.savingsIds||[]).length).forEach(f=>{ let need=r2((+f.amount||0)-(byFut[f.id]||[]).reduce((x,y)=>x+y.amt,0));
    for(const id of f.savingsIds){ if(need<=0.009) break; const a=get(id); if(!a||a.kind!=="account") continue; const free=r2((+a.balance||0)-(byAcc[a.id]||0)); const amt=r2(Math.min(need,Math.max(0,free)));
      if(amt>0.009){ byAcc[a.id]=r2((byAcc[a.id]||0)+amt); const lst=(byFut[f.id]=byFut[f.id]||[]); const ex=lst.find(x=>x.acc.id===a.id); if(ex) ex.amt=r2(ex.amt+amt); else lst.push({acc:a,amt}); need=r2(need-amt); } } });
  return {byAcc,byFut};
}
function recommendFutures(){
  if(recoCache) return recoCache;
  const t=today(); const base=buildPlan({noFutures:true,horizon:Math.max(150,+settings().horizon||60)});
  const bal=base.daily.map(x=>x.bal);
  const idxOf=d=>Math.max(0,Math.min(bal.length-1,daysBetween(t,d)));
  const freeAt=d=>{ let m=Infinity; for(let k=idxOf(d);k<bal.length;k++) m=Math.min(m,bal[k]); return m; };
  const commit=(d,amt)=>{ for(let k=idxOf(d);k<bal.length;k++) bal[k]=r2(bal[k]-amt); };
  const em=earmarks();
  const accs=all("account"); const accLeft={}; accs.forEach(a=>accLeft[a.id]=r2((+a.balance||0)-(em.byAcc[a.id]||0)));
  const reserved={};
  const credit=all("card").filter(c=>c.type==="credito");
  const futs=all("future").filter(f=>!f.done).sort((a,b)=>(a.by||"9999").localeCompare(b.by||"9999")||(a.createdAt||0)-(b.createdAt||0));
  const out=[];
  for(const f of futs){
    const amt=+f.amount||0;
    // la fecha de la compra es fija: no se mueve, solo se elige con qué pagarla
    const fixedD=pd(f.by||todayS());
    const from=fixedD<t?new Date(t):fixedD; const by=new Date(from);
    const savIds=f.allowSavings?((f.savingsIds&&f.savingsIds.length)?f.savingsIds:accs.map(a=>a.id)):[];
    const savAccs=d=>savIds.map(id=>accs.find(a=>a.id===id)).filter(a=>a&&!accUsable(a)&&accAvailable(a,d)).sort((a,b)=>(+a.rate||0)-(+b.rate||0));
    const savAvail=d=>r2(savAccs(d).reduce((s,a)=>s+Math.max(0,accLeft[a.id]||0),0));
    // lo que ya tienes reservado en un apartado para esta compra se usa primero
    const earList=(em.byFut[f.id]||[]).filter(x=>accAvailable(x.acc,from)).map(x=>({acc:x.acc,left:x.amt}));
    const earTot=r2(earList.reduce((x,y)=>x+y.left,0)); const needAmt=r2(Math.max(0,amt-earTot));
    const options=[];
    const pl=futPayList(f);
    for(const c of credit){
      if(!pl.credit.has(c.id)) continue;
      const st=cardState(c); const avail=r2(st.avail-(reserved[c.id]||0));
      if(avail<amt){ options.push({type:"card",card:c,ok:false,why:`Solo tiene ${money(Math.max(0,avail))} disponibles`}); continue; }
      let best=null;
      for(let d=new Date(from),i=0;d<=by&&i<200;d=addDays(d,1),i++){ const C=cutOnOrAfter(c,d); const due=nextPayOnOrAfter(c,addDays(C,1)); const fl=daysBetween(d,due); if(!best||fl>best.float) best={date:new Date(d),cut:C,due,float:fl}; }
      const months=+f.msiMax>1?+f.msiMax:0; const cuota=months?r2(amt/months):amt;
      const savNeed=Math.max(0,r2(Math.max(0,cuota-earTot)-Math.max(0,freeAt(best.due))));
      const affordable=savNeed<=0.009||(savIds.length>0&&savAvail(best.due)>=savNeed);
      const utilAfter=st.limit?(st.debt+(reserved[c.id]||0)+amt)/st.limit:1;
      const score=best.float+(months?20:0)-(utilAfter>0.7?40:utilAfter>0.3?8:0)-(affordable?0:200)-(savNeed>0?15:0)-(+c.rate||0)/50;
      options.push({type:"card",card:c,ok:true,...best,months,cuota,utilAfter,affordable,savNeed,score,
        why:!affordable?`Para el ${fDateS(ds(best.due))} no te alcanzaría para pagarla`:""});
    }
    if(pl.cash){
      const debitCard=pl.debits.map(id=>get(id)).filter(Boolean).sort((a,b)=>(cardState(b).balance||0)-(cardState(a).balance||0))[0]||null;
      const cashName=debitCard&&!(pl.onlyCash&&pl.debits.length>1)?(debitCard.type==="efectivo"?debitCard.name:"tu débito "+debitCard.name):"efectivo o débito";
      let d0=null; for(let d=new Date(from),i=0;d<=by&&i<200;d=addDays(d,1),i++){ if(freeAt(d)>=needAmt){ d0=new Date(d); break; } }
      if(d0) options.push({type:"cash",ok:true,date:d0,savNeed:0,affordable:true,score:10,debit:debitCard,cashName});
      else { const d=new Date(by); const savNeed=r2(needAmt-Math.max(0,freeAt(d))); const can=savIds.length>0&&savAvail(d)>=savNeed;
        options.push({type:"cash",ok:can,date:d,savNeed,affordable:can,score:can?0:-300,debit:debitCard,cashName,why:can?"":`Te faltarían ${money(savNeed)}${f.allowSavings?" aun usando tus apartados":""}`}); }
    }
    if(f.onlySav){ options.length=0; options.push({type:"sav",ok:true,affordable:true,date:new Date(from),score:0,savNeed:0,savShort:r2(Math.max(0,amt-earTot)),cashName:earList.length?earList.map(x=>x.acc.name).join(" y "):"tus apartados"}); }
    let pick=options.filter(o=>o.ok&&o.affordable).sort((a,b)=>b.score-a.score)[0]||null;
    if(!pick){
      // no alcanza completo: igual entra al plan con la mejor opción posible, para que veas cuánto falta
      pick=options.filter(o=>o.type==="card"&&o.ok).sort((a,b)=>b.score-a.score)[0]||options.find(o=>o.type==="cash")||{type:"cash",ok:false,date:new Date(by),savNeed:amt,cashName:"efectivo o débito"};
      pick.forced=true;
      for(let d=addDays(by,1),i=0;d<=base.end&&i<200;d=addDays(d,1),i++){ if(freeAt(d)>=amt){ pick.canOn=new Date(d); break; } }
    }
    const draw=(d,need)=>{ const res=[]; for(const a of savAccs(d)){ if(need<=0.009) break; const take=Math.min(need,Math.max(0,accLeft[a.id]||0)); if(take>0){ accLeft[a.id]=r2(accLeft[a.id]-take); need=r2(need-take); res.push({acc:a,amt:r2(take)}); } } return res; };
    if(pick){
      pick.payments=[];
      const payOn=(d,a)=>{ if(d>base.end){ pick.payments.push({date:d,amount:r2(a),cash:r2(a),fromSav:[],beyond:true,short:0}); return; }
        const fromEar=[]; let rest=a; for(const x of earList){ if(rest<=0.009) break; const take=Math.min(rest,x.left); if(take>0.009){ x.left=r2(x.left-take); rest=r2(rest-take); fromEar.push({acc:x.acc,amt:r2(take),ear:true}); } }
        const cash=Math.min(rest,Math.max(0,freeAt(d))); const fromSav=[...fromEar,...(rest-cash>0.009?draw(d,r2(rest-cash)):[])]; const drawn=r2(fromSav.reduce((x,y)=>x+y.amt,0));
        const short=Math.max(0,r2(a-cash-drawn)); const cashPart=r2(a-drawn);
        commit(d,cashPart); pick.payments.push({date:d,amount:r2(a),cash:cashPart,fromSav,short}); };
      if(pick.type==="card"){
        reserved[pick.card.id]=r2((reserved[pick.card.id]||0)+amt);
        if(pick.months){ for(let k=0;k<pick.months;k++){ const d=payDateOf(pick.card,pick.due.getFullYear(),pick.due.getMonth()+k); const dd=new Date(d.getFullYear(),d.getMonth(),Math.min(+pick.card.payDay||1,dim(d.getFullYear(),d.getMonth()))); payOn(dd,k===pick.months-1?r2(amt-pick.cuota*(pick.months-1)):pick.cuota); } }
        else payOn(pick.due,amt);
      } else payOn(pick.date,amt);
      pick.savTotal=r2(pick.payments.reduce((s,p)=>s+p.fromSav.reduce((x,y)=>x+y.amt,0),0));
      pick.short=r2(pick.payments.reduce((s,p)=>s+(p.short||0),0));
    }
    out.push({f,pick,options,from,by,savIds});
  }
  recoCache=out; return out;
}

/* ================= ingresos / fijos ================= */
function occurrences(f,from,to){
  const out=[]; if(f.active===false) return out;
  const amt=+f.amount||0;
  const start=f.date?pd(f.date):from;
  if(f.freq==="unico"){ const d=pd(f.date); if(d>=from&&d<=to) out.push(d); }
  else if(f.freq==="semanal"||f.freq==="catorcenal"||f.freq==="cada28"){
    const step=f.freq==="semanal"?7:f.freq==="cada28"?28:14; let d=new Date(start);
    while(d<from) d=addDays(d,step);
    for(;d<=to;d=addDays(d,step)) out.push(new Date(d));
  } else if(f.freq==="quincenal"){
    for(let y=from.getFullYear(),m=from.getMonth(),i=0;i<30;i++){
      [new Date(y,m,15),new Date(y,m,dim(y,m))].forEach(d=>{ if(d>=from&&d<=to&&d>=start) out.push(d); });
      m++; if(m>11){m=0;y++;} if(new Date(y,m,1)>to) break;
    }
  } else if(f.freq==="anual"){
    const sd=pd(f.date||ds(from));
    for(let y=from.getFullYear()-1;y<=to.getFullYear();y++){ const d=new Date(y,sd.getMonth(),Math.min(sd.getDate(),dim(y,sd.getMonth()))); if(d>=from&&d<=to&&d>=start) out.push(d); }
  } else { // mensual
    for(let y=from.getFullYear(),m=from.getMonth(),i=0;i<30;i++){
      const d=new Date(y,m,Math.min(+f.day||1,dim(y,m)));
      if(d>=from&&d<=to&&d>=start) out.push(d);
      m++; if(m>11){m=0;y++;} if(new Date(y,m,1)>to) break;
    }
  }
  const paid=new Set(f.paid||[]), part=f.partial||{};
  return out.filter(d=>!paid.has(ds(d))).map(d=>({date:d,amount:r2(amt-(+part[ds(d)]||0)),flow:f,partPaid:+part[ds(d)]||0}));
}
const FREQ = {unico:"Una vez",semanal:"Semanal",catorcenal:"Cada 14 días",cada28:"Cada 28 días",quincenal:"Quincenal (15 y fin de mes)",mensual:"Mensual",anual:"Anual"};

const FREQ_MES={mensual:1,quincenal:2,catorcenal:26/12,cada28:13/12,semanal:52/12,anual:1/12,unico:0};

/* ================= ingresos, depósitos y transferencias ================= */
const INC_SOURCES=["Sueldo","Honorarios / freelance","Venta","Reembolso","Regalo","Rendimientos","Me prestaron","Otro"];
const accName=id=>id==="cash"?"Efectivo en mano":(get(id)?get(id).name:"otra cuenta");
const isIncomeRec=p=>p&&p.kind==="pay"&&(p.cardId==="cash"||(get(p.cardId)&&get(p.cardId).type!=="credito"));
function incKind(p){ if(p.inc==="transfer") return "transfer"; if(p.inc==="ingreso") return "ingreso"; if(p.note==="Recarga de vales") return "vales"; return "deposito"; }
function incLabel(p){ const k=incKind(p); return k==="transfer"?`Transferencia desde ${accName(p.fromId)}`:k==="ingreso"?(p.source||"Ingreso"):k==="vales"?"Recarga de vales":"Depósito"; }
function moneyAccOpts(sel,exclude){
  const cs=all("card").filter(c=>c.type!=="credito"), accs=all("account").filter(a=>a.id!==exclude);
  return `<optgroup label="Tarjetas y efectivo">${cs.map(c=>`<option value="${c.id}" ${c.id===sel?"selected":""}>${esc(c.name)} (${isVales(c)?"vales":c.type==="efectivo"?"efectivo":"débito"} · ${money(cardState(c).balance)})</option>`).join("")}<option value="cash" ${sel==="cash"?"selected":""}>Efectivo en mano (${money(cashState().balance)})</option></optgroup>`
    +(accs.length?`<optgroup label="Apartados">${accs.map(a=>`<option value="${a.id}" ${a.id===sel?"selected":""}>${esc(a.name)} (${esc(a.inst||"apartado")} · ${money(+a.balance||0)})</option>`).join("")}</optgroup>`:"");
}
const isAcc=id=>{ const a=get(id); return !!a&&a.kind==="account"; };
// a qué tarjeta va normalmente el dinero de un apartado: la de débito del mismo banco
function guessDest(a){
  const key=`${a.inst||""} ${a.name||""}`.toLowerCase(); const cs=all("card").filter(c=>c.type==="debito"||c.type==="efectivo");
  const words=["bbva","mercado pago","mercado","nu","openbank","banorte","santander","hsbc","banamex","citibanamex","scotiabank","azteca","spin","klar","stori","hey","inbursa","banregio","didi","uala","ualá","rappi","cetes","gbm"];
  const has=(txt,w)=>new RegExp("(^|[^a-záéíóúñ])"+w+"($|[^a-záéíóúñ])").test(txt);
  for(const w of words){ if(has(key,w)){ const c=cs.find(c=>has(c.name.toLowerCase(),w)); if(c) return c.id; } }
  return (cs.find(c=>c.type==="debito")||cs[0]||{}).id||"cash";
}
// retiros de apartados que no llegaron a ninguna cuenta
function looseRetiros(accId){ const out=[]; all("account").filter(a=>!accId||a.id===accId).forEach(a=>(a.history||[]).forEach((h,i)=>{ if(h.type==="retiro"&&!h.ref&&(+h.amount||0)<0) out.push({a,h,i}); })); return out.sort((x,y)=>(y.h.date||"").localeCompare(x.h.date||"")); }
// retirar de un apartado: el dinero llega a la cuenta que elijas
async function accWithdraw(a,amt,date,to){
  const rid=uid();
  if(to){ await put({id:rid,kind:"pay",cardId:to,fromId:a.id,amount:r2(amt),date,target:"auto",inc:"transfer",note:"Retiro de apartado",createdAt:Date.now()});
    await accAdjust(a.id,-amt,date,rid,accName(to),"retiro"); if(isAcc(to)) await accAdjust(to,amt,date,rid,accName(a.id),"transferencia"); }
  else await put({...get(a.id),balance:r2((+get(a.id).balance||0)-amt),history:(get(a.id).history||[]).concat([{date,amount:r2(-amt),type:"retiro"}])});
}
// el depósito (movimiento) que corresponde a una línea del historial de un apartado, y al revés
function depDest(tr){ if(!tr) return null; const a=get(tr.accountId); if(a&&a.kind==="account") return {kind:"acc",o:a};
  const gid=(tr.purpose||"").startsWith("meta:")?tr.purpose.slice(5):""; const g=get(gid); return g&&g.kind==="goal"?{kind:"goal",o:g}:null; }
const destName=tr=>{ const d=depDest(tr); return d?d.o.name:"tu apartado"; };
function goalHistOfDep(g,tr){ const hs=(g&&g.history)||[]; let i=hs.findIndex(h=>h.tref===tr.id); if(i>=0) return i;
  return hs.findIndex(h=>!h.tref&&h.date===tr.date&&Math.abs((+h.amount||0)-(+tr.amount||0))<0.01); }
function depOfGoalHist(g,h){ if(!g||!h||!(+h.amount>0)) return null; if(h.tref) return get(h.tref)||null;
  return all("transfer").find(t=>t.purpose==="meta:"+g.id&&!get(t.accountId)&&t.date===h.date&&Math.abs((+t.amount||0)-(+h.amount||0))<0.01)||null; }
function depOfHist(a,h){ if(!a||!h||h.type!=="deposito") return null; if(h.tref) return get(h.tref)||null;
  return all("transfer").find(t=>t.accountId===a.id&&t.date===h.date&&Math.abs((+t.amount||0)-(+h.amount||0))<0.01)||null; }
function histOfDep(a,tr){ if(!a||!tr) return -1; const hs=a.history||[]; let i=hs.findIndex(h=>h.tref===tr.id); if(i>=0) return i;
  return hs.findIndex(h=>h.type==="deposito"&&!h.ref&&!h.tref&&h.date===tr.date&&Math.abs((+h.amount||0)-(+tr.amount||0))<0.01); }
async function depUndo(tr){ const d=depDest(tr); if(!d) return;
  if(d.kind==="acc"){ const a=d.o; const i=histOfDep(a,tr); const hs=(a.history||[]).slice(); if(i>=0) hs.splice(i,1); await put({...a,balance:r2((+a.balance||0)-(+tr.amount||0)),history:hs}); }
  else { const g=d.o; const i=goalHistOfDep(g,tr); const hs=(g.history||[]).slice(); if(i>=0) hs.splice(i,1); await put({...g,saved:r2(Math.max(0,(+g.saved||0)-(+tr.amount||0))),history:hs}); } }
async function depApply(trId,dest,amt,date){ // dest: id de apartado o "goal:<id>"
  if(dest.startsWith("goal:")){ const g=get(dest.slice(5)); if(g) await put({...g,saved:r2((+g.saved||0)+amt),history:(g.history||[]).concat([{date,amount:amt,tref:trId}])}); }
  else { const b=get(dest); if(b) await put({...b,balance:r2((+b.balance||0)+amt),history:(b.history||[]).concat([{date,amount:amt,type:"deposito",tref:trId}])}); } }
function depEditForm(tid){
  const tr=get(tid); if(!tr) return; const dd=depDest(tr); const a=dd?dd.o:null; const cur=dd?(dd.kind==="goal"?"goal:"+dd.o.id:dd.o.id):"";
  const goalsNoAcc=all("goal").filter(g=>!goalAccounts(g).length);
  const srcOpts=sel=>`${all("card").filter(CASH_TYPES).map(c=>`<option value="${c.id}" ${c.id===sel?"selected":""}>${esc(c.name)} (${money(cardState(c).balance)})</option>`).join("")}<option value="cash" ${sel==="cash"?"selected":""}>Efectivo en mano (${money(cashState().balance)})</option><option value="" ${!sel?"selected":""}>Otra cuenta (no restar de ninguna tarjeta)</option>`;
  openDialog("Editar depósito a apartado",`
    <div class="note small">Mandaste <b>${money(tr.amount)}</b> a <b>${a?esc(a.name):"tu apartado"}</b> el ${fDate(tr.date)}${get(tr.fromId)||tr.fromId==="cash"?` desde <b>${esc(accName(tr.fromId))}</b>`:""}.</div>
    <label class="f">Salió de<select id="deFrom">${srcOpts(tr.fromId||"")}</select></label>
    <label class="f">A dónde fue<select id="deTo"><optgroup label="Apartados">${all("account").map(x=>`<option value="${x.id}" ${x.id===cur?"selected":""}>${esc(x.name)} (${money(+x.balance||0)})</option>`).join("")}</optgroup>${goalsNoAcc.length?`<optgroup label="Metas de ahorro">${goalsNoAcc.map(g=>`<option value="goal:${g.id}" ${"goal:"+g.id===cur?"selected":""}>${esc(g.name)} (${money(goalSaved(g))})</option>`).join("")}</optgroup>`:""}</select></label>
    <div class="fgrid"><label class="f">Monto<input type="number" id="deAmt" step="0.01" inputmode="decimal" value="${+tr.amount||""}"></label><label class="f">Fecha<input type="date" id="deDate" value="${tr.date}"></label></div>
    <div class="small muted">Al guardar se corrige el saldo de la tarjeta de donde salió y el del apartado.</div>
    <div class="small" id="deErr" style="color:var(--bad)"></div>`,
    `<div class="confirm" id="delZone"><button class="btn danger" data-act="askDelete" data-id="${tr.id}">Borrar</button></div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="deSave">Guardar</button></div>`);
  $("#deSave").onclick=async()=>{
    const from=$("#deFrom").value, to=$("#deTo").value, amt=r2(+$("#deAmt").value||0), date=$("#deDate").value||tr.date;
    if(!(amt>0)){ $("#deErr").textContent="Escribe el monto."; return; }
    if(!to){ $("#deErr").textContent="Elige a dónde fue."; return; }
    const moved=to!==cur||Math.abs(amt-(+tr.amount||0))>0.009||date!==tr.date;
    if(moved){ await depUndo(tr); await depApply(tr.id,to,amt,date); }
    else if(dd){ if(dd.kind==="acc"){ const b=get(dd.o.id); const i=histOfDep(b,tr); if(i>=0&&!b.history[i].tref){ const hs=b.history.slice(); hs[i]={...hs[i],tref:tr.id}; await put({...b,history:hs}); } }
      else { const g=get(dd.o.id); const i=goalHistOfDep(g,tr); if(i>=0&&!g.history[i].tref){ const hs=g.history.slice(); hs[i]={...hs[i],tref:tr.id}; await put({...g,history:hs}); } } }
    const isG=to.startsWith("goal:");
    await put({...get(tr.id),fromId:from,accountId:isG?"":to,amount:amt,date,purpose:isG?"meta:"+to.slice(5):to===cur?tr.purpose:accPurpose(get(to))});
    closeDialog(); toast(`Listo: ${money(amt)} de ${accName(from)} a ${isG?get(to.slice(5)).name:accName(to)}`); if(isG) goalDetail(to.slice(5)); else if(get(to)) accountDetail(to); };
}
// entradas de un apartado (saldo inicial o depósito) que no dicen de qué tarjeta salieron
function looseInflow(a,h){ if(!h||h.ref||h.tref||!(+h.amount>0)||(h.type!=="inicial"&&h.type!=="deposito")) return false;
  if(h.type==="deposito"&&all("transfer").some(t=>t.accountId===a.id&&t.date===h.date&&Math.abs((+t.amount||0)-(+h.amount||0))<0.01)) return false;
  return true; }
async function linkInflow(accId,i,from,date){ const a=get(accId); const h=(a.history||[])[i]; if(!h||!looseInflow(a,h)) return false;
  const rid=uid(); const amt=r2(+h.amount||0);
  await put({id:rid,kind:"pay",cardId:a.id,fromId:from,amount:amt,date:date||h.date,target:"auto",inc:"transfer",note:h.type==="inicial"?"Dinero con el que abriste el apartado":"Depósito al apartado",createdAt:Date.now()});
  const hist=a.history.slice(); hist[i]={...h,ref:rid,other:accName(from)}; await put({...get(accId),history:hist}); return true; }
function goalSrcForm(gid,i){
  const g=get(gid); const h=g&&(g.history||[])[i]; if(!h) return;
  openDialog("¿De dónde salió este dinero?",`
    <div class="note small"><b>${money(h.amount)}</b> que aportaste a <b>${esc(g.name)}</b> el ${fDate(h.date)}. Elige de qué tarjeta salieron para que se resten de ahí. Lo que llevas en la meta no cambia.</div>
    <label class="f">Salió de<select id="gsFrom">${all("card").filter(CASH_TYPES).map(c=>`<option value="${c.id}">${esc(c.name)} (${money(cardState(c).balance)})</option>`).join("")}<option value="cash">Efectivo en mano (${money(cashState().balance)})</option></select></label>`,
    `<span></span><div class="row"><button class="btn" data-act="openGoal" data-id="${g.id}">Cancelar</button><button class="btn pri" id="gsSave">Guardar</button></div>`);
  $("#gsSave").onclick=async()=>{ const from=$("#gsFrom").value; const g2=get(gid); const h2=g2.history[i]; if(!h2||h2.tref){ goalDetail(gid); return; }
    const tid=uid(); await put({id:tid,kind:"transfer",fromId:from,accountId:"",amount:r2(+h2.amount||0),date:h2.date,purpose:"meta:"+gid,periodStart:"",createdAt:Date.now()});
    const hs=g2.history.slice(); hs[i]={...h2,tref:tid}; await put({...get(gid),history:hs}); toast(`Listo: se restaron ${money(h2.amount)} de ${accName(from)}`); goalDetail(gid); };
}
function inflowForm(accId,i){
  const a=get(accId); const h=a&&(a.history||[])[i]; if(!h) return;
  const def=guessDest(a);
  openDialog("¿De dónde salió este dinero?",`
    <div class="note small"><b>${money(h.amount)}</b> ${h.type==="inicial"?"con los que abriste":"que depositaste en"} <b>${esc(a.name)}</b> el ${fDate(h.date)}. Si salieron de una de tus tarjetas, elígela: se restan de esa tarjeta y queda registrado como transferencia. El saldo del apartado no cambia.</div>
    <label class="f">Salió de<select id="ifFrom">${moneyAccOpts(def,a.id).replace(/<optgroup label="Apartados">[\s\S]*?<\/optgroup>/,"")}</select></label>
    <label class="f">¿Cuándo lo pasaste?<input type="date" id="ifDate" value="${h.date}"></label>
    <div class="small muted" id="ifNote"></div>`,
    `<span></span><div class="row"><button class="btn" data-act="openAccount" data-id="${a.id}">Cancelar</button><button class="btn pri" id="ifSave">Guardar</button></div>`);
  const note=()=>{ const c=get($("#ifFrom").value), d=$("#ifDate").value||h.date;
    $("#ifNote").innerHTML=c&&c.kind==="card"&&(c.initialDate||"")>d?`Ojo: capturaste el saldo de ${esc(c.name)} el ${fDateS(c.initialDate)}, después de esta fecha, así que ese saldo ya no lo incluía y no se volverá a restar. Si lo pasaste después, cambia la fecha.`
      :c&&c.kind==="card"?`Se restan ${money(h.amount)} de ${esc(c.name)} (quedaría en ${money(r2(cardState(c).balance-h.amount))}).`:`Se restan ${money(h.amount)} de tu efectivo.`; };
  $("#ifFrom").onchange=note; $("#ifDate").onchange=note; note();
  $("#ifSave").onclick=async()=>{ const from=$("#ifFrom").value; const ok=await linkInflow(a.id,i,from,$("#ifDate").value||h.date); toast(ok?`Listo: se restaron ${money(h.amount)} de ${accName(from)} y quedó registrado`:"Sin cambios"); accountDetail(a.id); };
}
function fixRetirosForm(accId,back){
  const list=looseRetiros(accId); if(!list.length){ toast("No hay retiros pendientes de asignar"); if(back) accountDetail(back); return; }
  openDialog("¿A dónde fue el dinero?",`
    <div class="note small">Estos retiros salieron de tus apartados pero no llegaron a ninguna cuenta. Elige a dónde fue cada uno para que se sume a esa tarjeta (o a tu efectivo).</div>
    <div class="view" style="gap:12px">${list.map((x,k)=>{ const dest=guessDest(x.a); const c=get(dest);
      const pre=c&&c.kind==="card"&&(c.initialDate||"")>(x.h.date||"");
      return `<div class="panel" style="padding:12px 14px;margin:0"><div class="spread"><b>${esc(x.a.name)}</b><b class="num">${money(-x.h.amount)}</b></div><div class="small muted">Retiro del ${fDate(x.h.date)}</div>
        <label class="f" style="margin-top:8px">Fue a<select class="frTo" data-k="${k}"><option value="">No sé / dejarlo así</option>${moneyAccOpts(dest,x.a.id)}</select></label>
        <div class="small muted frNote" data-k="${k}">${pre?`Ojo: capturaste el saldo de ${esc(c.name)} el ${fDateS(c.initialDate)}, después de este retiro; si ese saldo ya lo incluía, elige "No sé / dejarlo así".`:""}</div></div>`; }).join("")}</div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="frSave">Guardar</button></div>`);
  $$(".frTo").forEach(sel=>sel.onchange=()=>{ const x=list[+sel.dataset.k]; const c=get(sel.value); const n=$(`.frNote[data-k="${sel.dataset.k}"]`);
    n.innerHTML=c&&c.kind==="card"&&(c.initialDate||"")>(x.h.date||"")?`Este retiro es de antes de la fecha del saldo que capturaste en ${esc(c.name)} (${fDateS(c.initialDate)}), así que ya va incluido en ese saldo; solo queda en el historial.`:""; });
  $("#frSave").onclick=async()=>{ let n=0;
    for(const sel of $$(".frTo")){ const to=sel.value; if(!to) continue; const x=list[+sel.dataset.k]; const a=get(x.a.id); const h=(a.history||[])[x.i]; if(!h||h.ref) continue;
      const rid=uid(); const amt=r2(-h.amount);
      await put({id:rid,kind:"pay",cardId:to,fromId:a.id,amount:amt,date:h.date,target:"auto",inc:"transfer",note:"Retiro de apartado",createdAt:pd(h.date).getTime()});
      const hist=a.history.slice(); hist[x.i]={...h,ref:rid,other:accName(to)}; await put({...a,history:hist});
      if(isAcc(to)) await accAdjust(to,amt,h.date,rid,accName(a.id),"transferencia");
      n++; }
    closeDialog(); toast(n?`Listo: ${n} retiro${n===1?"":"s"} ya se ${n===1?"refleja":"reflejan"} en tus cuentas`:"Sin cambios"); if(back) accountDetail(back); };
}
function accBalance(id){ if(id==="cash") return cashState().balance; const o=get(id); if(!o) return 0; return o.kind==="account"?(+o.balance||0):cardState(o).balance; }
// los apartados guardan su saldo: cada movimiento deja una línea ligada (ref) para poder corregirlo o borrarlo
async function accAdjust(id,delta,date,ref,other,type){ const a=get(id); if(!a) return; await put({...a,balance:r2((+a.balance||0)+delta),history:(a.history||[]).concat([{date,amount:r2(delta),type:type||"transferencia",ref,other:other||""}])}); }
async function accRevert(ref){ if(!ref) return; for(const a0 of all("account")){ const a=get(a0.id); const hs=(a.history||[]).filter(h=>h.ref===ref); if(!hs.length) continue; const d=hs.reduce((x,h)=>x+(+h.amount||0),0); await put({...a,balance:r2((+a.balance||0)-d),history:a.history.filter(h=>h.ref!==ref)}); } }
// ingresos de tu plan (sueldo, etc.) cercanos que aún no registras
function incomeExpected(){ const t=today(); const out=[];
  all("flow").filter(f=>f.type==="ingreso"&&f.active!==false).forEach(f=>occurrences(f,addDays(t,-10),addDays(t,10)).forEach(o=>out.push({key:`${f.id}:${ds(o.date)}`,flow:f,date:o.date,amount:o.amount})));
  return out.sort((a,b)=>Math.abs(daysBetween(t,a.date))-Math.abs(daysBetween(t,b.date))); }
async function unlinkIncome(rec){ if(!rec||!rec.flowId||!rec.flowDate) return; const f=get(rec.flowId); if(f) await put({...f,paid:(f.paid||[]).filter(d=>d!==rec.flowDate)}); }
function moneyMenu(){
  openDialog("¿Qué quieres registrar?",`<div class="addmenu">
    <button type="button" data-act="newInc"><b>Ingreso o depósito</b><span>Sueldo, venta, reembolso, regalo… en qué cuenta entró</span></button>
    <button type="button" data-act="newTransfer"><b>Transferencia entre mis cuentas</b><span>De una tarjeta a otra (ej. Mercado Pago → BBVA), de un apartado a tu tarjeta, o depositar o sacar efectivo</span></button>
    <button type="button" data-act="newPay"><b>Pago de tarjeta o crédito</b><span>Lo que le pagaste a tu tarjeta de crédito o a un préstamo</span></button>
  </div>`);
}
function incForm(rec,opts={}){
  const isNew=!rec||!rec.id; rec=rec||{};
  const type0=rec.inc==="transfer"||opts.type==="transfer"?"transfer":"ingreso";
  const exp=incomeExpected();
  let link0=rec.flowId?`${rec.flowId}:${rec.flowDate}`:(opts.link||"");
  let autoLinked=false;
  if(isNew&&!opts.link&&type0==="ingreso"){ const near=exp.find(x=>{ const n=daysBetween(today(),x.date); return n<=0&&n>=-3; }); if(near){ link0=near.key; autoLinked=true; } }
  const expOpts=exp.slice(); if(link0&&!expOpts.some(x=>x.key===link0)){ const [fid,fd]=link0.split(":"); const f=get(fid); if(f&&fd) expOpts.unshift({key:link0,flow:f,date:pd(fd),amount:+f.amount||0}); }
  const firstDeb=(all("card").find(c=>c.type==="debito")||{}).id||"cash";
  openDialog(isNew?(type0==="transfer"?"Transferencia":"Ingreso o depósito"):"Editar movimiento",`
    ${seg("itype",[["ingreso","Ingreso o depósito"],["transfer","Transferencia"]],type0)}
    <div id="iIncBox" class="view" style="gap:12px">
      ${expOpts.length?`<label class="f">¿Es un ingreso de tu plan?<select id="iLink"><option value="">No</option>${expOpts.map(x=>`<option value="${x.key}" ${x.key===link0?"selected":""}>${esc(x.flow.name)} · ${money(x.amount)} · ${fDateS(ds(x.date))}</option>`).join("")}</select></label>`:""}
      <label class="f">¿Qué es?<select id="iSrc">${INC_SOURCES.map(x=>`<option ${x===(rec.source||"Sueldo")?"selected":""}>${x}</option>`).join("")}</select></label>
    </div>
    <div class="fgrid">
      <label class="f">Monto<input type="number" id="iAmt" step="0.01" inputmode="decimal" value="${rec.amount||""}" placeholder="0.00"></label>
      <label class="f">Fecha<input type="date" id="iDate" value="${rec.date||todayS()}"></label>
    </div>
    <label class="f" id="iFromL">Desde<select id="iFrom">${moneyAccOpts(rec.fromId||opts.from||((all("card").filter(c=>c.type==="debito").sort((a,b)=>cardState(b).balance-cardState(a).balance)[0]||{}).id||"cash"))}</select></label>
    <label class="f"><span id="iToT">¿En qué cuenta entró?</span><select id="iTo">${moneyAccOpts(rec.cardId||opts.to||(opts.from&&isAcc(opts.from)?guessDest(get(opts.from)):firstDeb))}</select></label>
    <label class="f">Descripción (opcional)<input type="text" id="iDesc" value="${esc(rec.note||"")}" placeholder="Ej. quincena, venta de ropa, depósito en cajero"></label>
    <div class="note small" id="iHint"></div>
    <div class="small" id="iErr" style="color:var(--bad)"></div>`,
    `<div class="confirm" id="delZone">${isNew?"":`<button class="btn danger" data-act="askDelete" data-id="${rec.id}">Borrar</button>`}</div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="iSave">Guardar</button></div>`);
  const linkSel=()=>$("#iLink")?$("#iLink").value:"";
  const upd=()=>{ const t=segVal("itype"); $("#iIncBox").hidden=t!=="ingreso"; $("#iFromL").hidden=t!=="transfer"; $("#iToT").textContent=t==="transfer"?"Hacia":"¿En qué cuenta entró?";
    const lk=t==="ingreso"?linkSel():""; const x=expOpts.find(e=>e.key===lk);
    const fr=$("#iFrom").value, to=$("#iTo").value, a0=+$("#iAmt").value||0;
    const extra=t!=="transfer"?"":(isAcc(fr)&&!accUsable(get(fr))&&!(isAcc(to)&&!accUsable(get(to)))?" Ese dinero estaba apartado; ahora cuenta como disponible para tus pagos.":isAcc(to)&&!accUsable(get(to))&&!(isAcc(fr)&&!accUsable(get(fr)))?" Ese dinero queda apartado y ya no cuenta para tus pagos.":"")
      +(a0>0&&a0>accBalance(fr)+0.009?` <b>Ojo:</b> en ${esc(accName(fr))} tienes ${money(accBalance(fr))}.`:"");
    $("#iHint").innerHTML=t==="transfer"?`Sale de <b>${esc(accName(fr))}</b> y entra a <b>${esc(accName(to))}</b>; tu dinero total no cambia.${extra} Si depositaste efectivo al banco, elige desde <b>Efectivo en mano</b>.`
      :x?`Se suma al saldo de <b>${esc(accName($("#iTo").value))}</b> y tu plan ya no cuenta otra vez ${esc(x.flow.name)} del ${fDateS(ds(x.date))}, porque ya está en tu saldo.`
      :`Se suma al saldo de <b>${esc(accName($("#iTo").value))}</b> y queda en tu historial de ingresos.`; };
  const applyLink=()=>{ const x=expOpts.find(e=>e.key===linkSel()); if(x){ if(!$("#iAmt").value||isNew) $("#iAmt").value=x.amount; if(!rec.date) $("#iDate").value=ds(x.date)>todayS()?todayS():ds(x.date); if(/sueldo|n[oó]mina|quincena/i.test(x.flow.name)) $("#iSrc").value="Sueldo"; } upd(); };
  $$('[data-seg="itype"] button').forEach(b=>b.onclick=()=>{ $$('[data-seg="itype"] button').forEach(x=>x.classList.remove("on")); b.classList.add("on"); upd(); });
  if($("#iLink")) $("#iLink").onchange=()=>{ autoLinked=false; applyLink(); };
  $("#iSrc").onchange=()=>{ if(autoLinked&&$("#iSrc").value!=="Sueldo"&&$("#iLink")){ const x=expOpts.find(e=>e.key===linkSel()); $("#iLink").value=""; if(x&&+$("#iAmt").value===+x.amount) $("#iAmt").value=""; autoLinked=false; } upd(); };
  ["#iFrom","#iTo"].forEach(k=>$(k).onchange=upd); $("#iAmt").oninput=upd;
  if(isNew&&link0) applyLink(); else upd();
  $("#iSave").onclick=async()=>{
    const t=segVal("itype"), amt=+$("#iAmt").value, date=$("#iDate").value||todayS(), to=$("#iTo").value, from=$("#iFrom").value;
    if(!(amt>0)){ $("#iErr").textContent="Escribe el monto."; return; }
    if(t==="transfer"&&to===from){ $("#iErr").textContent="Elige dos cuentas distintas."; return; }
    const lk=t==="ingreso"?linkSel():""; const [fid,fdate]=lk?lk.split(":"):["",""];
    if(rec.flowId&&(rec.flowId!==fid||rec.flowDate!==fdate)) await unlinkIncome(rec);
    const rid=rec.id||uid(); if(rec.id) await accRevert(rec.id);
    await put({...(rec.id?rec:{}),id:rid,kind:"pay",cardId:to,amount:r2(amt),date,target:"auto",inc:t,source:t==="ingreso"?$("#iSrc").value:"",fromId:t==="transfer"?from:"",note:$("#iDesc").value.trim(),flowId:fid||"",flowDate:fdate||"",createdAt:rec.createdAt||Date.now()});
    if(fid){ const f=get(fid); if(f) await put({...f,paid:[...new Set([...(f.paid||[]),fdate])].sort().slice(-60)}); }
    if(isAcc(to)) await accAdjust(to,amt,date,rid,t==="transfer"?accName(from):($("#iSrc").value||"Ingreso"),t==="transfer"?"transferencia":"deposito");
    if(t==="transfer"&&isAcc(from)) await accAdjust(from,-amt,date,rid,accName(to),"transferencia");
    closeDialog(); toast(t==="transfer"?`Transferencia registrada: ${money(amt)} a ${accName(to)}`:`Ingreso registrado: ${money(amt)} en ${accName(to)}`);
  };
}
// entradas y salidas de dinero de una cuenta (sin contar gastos)
function accMoves(id){
  const ins=all("pay").filter(p=>p.cardId===id).map(r=>r.inc==="transfer"?{r,sign:1,label:"Transferencia",sub:`de ${accName(r.fromId)}`}:{r,sign:1,label:incLabel(r)});
  const outs=[...all("pay").filter(p=>p.fromId===id).map(r=>r.inc==="transfer"?{r,sign:-1,label:"Transferencia",sub:`a ${accName(r.cardId)}`}:{r,sign:-1,label:`Pago de ${accName(r.cardId)}`}),
    ...all("loanpay").filter(p=>p.fromId===id||(!p.fromId&&get(p.loanId)&&get(p.loanId).payCardId===id&&get(id)&&get(id).type!=="credito")).map(r=>({r,sign:-1,label:`Pago de ${get(r.loanId)?get(r.loanId).name:"crédito"}`})),
    ...all("transfer").filter(p=>p.fromId===id).map(r=>({r,sign:-1,label:depDest(r)&&depDest(r).kind==="goal"?`A tu meta ${depDest(r).o.name}`:`A tu apartado${get(r.accountId)?" "+get(r.accountId).name:""}`}))];
  return [...ins,...outs].sort((a,b)=>(b.r.date||"").localeCompare(a.r.date||"")||(b.r.createdAt||0)-(a.r.createdAt||0));
}
function moveRow(x,showAcc){ const p=x.r; const isDep=p.kind==="transfer"; const editable=isDep||(p.kind==="pay"&&(x.sign>0||p.inc==="transfer")); const tr=(p.inc==="transfer"||isDep)&&showAcc; const pos=x.sign>0&&!tr;
  const acc=showAcc?(isDep?`${accName(p.fromId)} → ${destName(p)}`:p.inc==="transfer"?`${accName(p.fromId)} → ${accName(p.cardId)}`:accName(pos?p.cardId:p.fromId)):"";
  return `<div class="item" ${editable?`data-act="${isDep?"editDep":"editInc"}" data-id="${p.id}"`:`style="cursor:default"`}><span class="thumb" style="background:${pos?"var(--good-soft)":"var(--surface-2)"};color:${pos?"var(--good)":"var(--muted)"};font-size:18px">${tr?"⇄":x.sign>0?"+":"−"}</span>
    <div class="main"><div class="title">${esc(x.label)}${p.flowId?` <span class="chip">del plan</span>`:""}</div><div class="small muted">${fDateS(p.date)}${x.sub?` · ${esc(x.sub)}`:""}${acc?` · ${esc(acc)}`:""}${p.note&&p.note!=="Recarga de vales"?` · ${esc(p.note)}`:""}</div></div>
    <div class="num" style="font-weight:700;color:${pos?"var(--good)":"inherit"}">${tr?"":x.sign>0?"+":"−"}${money(+p.amount||0)}</div></div>`; }
// ¿este movimiento cuenta en el saldo de esa cuenta? (los de antes del saldo que capturaste ya van incluidos en él)
function moveCounts(accId,r){ if(accId==="cash") return cashState().after(r); const c=get(accId); if(!c||c.kind!=="card"||c.type==="credito") return true; const st=cardState(c); return st.inRange?st.inRange(r):true; }
function capturedAt(accId){ if(accId==="cash"){ const st=settings(); return st.cashDate?fDateS(st.cashDate):""; } const c=get(accId); return c?fDateS(c.initialDate||todayS()):""; }
function accMovesHtml(id){ const mv=accMoves(id);
  return `<div class="spread"><h3 style="margin:0">Ingresos y movimientos</h3><div class="row" style="gap:6px"><button class="btn sm" data-act="newInc" data-to="${id}">＋ Ingreso</button><button class="btn sm" data-act="newTransfer" data-from="${id}">Transferir</button></div></div>
    ${mv.length?`<div class="list">${mv.slice(0,40).map(x=>{ const ok=moveCounts(id,x.r); const row=moveRow(x,false); return ok?row:row.replace('</div></div>\n    <div class="num"',`</div><div class="small" style="color:var(--warn)">No cuenta en este saldo: es de antes del saldo que pusiste el ${capturedAt(id)}. <a href="#" data-act="countMove" data-acc="${id}" data-id="${x.r.id}">Contarlo</a></div></div>\n    <div class="num"`); }).join("")}</div>`:`<p class="muted small">Aún no hay ingresos ni transferencias en esta cuenta. Registra tu sueldo, depósitos o transferencias para tener tu historial.</p>`}`; }
let gtab="gastos"; try{ gtab=localStorage.getItem("mc-gtab")||"gastos"; }catch(e){}
let incMonth="";
function incomeView(){
  const recs=all("pay").filter(isIncomeRec);
  const months=[...new Set(recs.map(p=>monthKey(p.date)))].sort().reverse();
  const nowK=ds(today()).slice(0,7);
  const real=recs.filter(p=>incKind(p)!=="transfer");
  const byMonth={}; real.forEach(p=>{ const k=monthKey(p.date); byMonth[k]=r2((byMonth[k]||0)+(+p.amount||0)); });
  const ms=monthlySpend(); const spentK=k=>ms&&ms.by[k]?r2(ms.by[k].total):0;
  const hist=[]; for(let i=0;i<6;i++){ const d=new Date(today().getFullYear(),today().getMonth()-i,1); const k=ds(d).slice(0,7); if(!byMonth[k]&&!spentK(k)&&i>0) continue; hist.push(k); }
  const cur=real.filter(p=>monthKey(p.date)===nowK);
  const bySrc={}; cur.forEach(p=>{ const k=incKind(p)==="ingreso"?(p.source||"Otro"):incLabel(p); bySrc[k]=r2((bySrc[k]||0)+(+p.amount||0)); });
  const list=[...recs,...all("transfer").filter(t=>depDest(t))].filter(p=>!incMonth||monthKey(p.date)===incMonth).sort((a,b)=>b.date.localeCompare(a.date)||(b.createdAt||0)-(a.createdAt||0));
  const label=k=>{ const [y,mo]=k.split("-").map(Number); return MESES[mo-1]+(y!==today().getFullYear()?" "+y:""); };
  return `<div class="panel"><div class="mini3">
      <div><span>Te entró en ${MESES[today().getMonth()]}</span><b class="num" style="color:var(--good)">${money(byMonth[nowK]||0)}</b><small>${cur.length} ingreso(s)</small></div>
      <div><span>Gastaste en ${MESES[today().getMonth()]}</span><b class="num">${money(spentK(nowK))}</b></div>
      <div><span>Diferencia</span><b class="num" style="color:${(byMonth[nowK]||0)-spentK(nowK)>=0?"var(--good)":"var(--bad)"}">${money(r2((byMonth[nowK]||0)-spentK(nowK)))}</b><small>lo que entró menos lo que gastaste</small></div>
    </div>
    ${Object.keys(bySrc).length?`<div class="subcards">${Object.entries(bySrc).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<span class="chip">${esc(k)}: ${money(v)}</span>`).join("")}</div>`:""}
    <div class="row" style="margin-top:12px;gap:6px"><button class="btn sm pri" data-act="newInc">＋ Ingreso o depósito</button><button class="btn sm" data-act="newTransfer">Transferencia</button></div></div>
  ${hist.length?`<div class="panel"><div class="panel-h"><h3>Historial por mes</h3><span class="small muted">sin contar transferencias entre tus cuentas</span></div><div class="tbl-wrap"><table><thead><tr><th>Mes</th><th class="r">Entró</th><th class="r">Gastaste</th><th class="r">Diferencia</th></tr></thead><tbody>
    ${hist.map(k=>{ const a=byMonth[k]||0, g=spentK(k), d=r2(a-g); return `<tr><td><b>${esc(label(k))}</b>${k===nowK?` <span class="chip acc">en curso</span>`:""}</td><td class="r num" style="color:var(--good)">${money(a)}</td><td class="r num">${money(g)}</td><td class="r num" style="color:${d>=0?"var(--good)":"var(--bad)"}">${money(d)}</td></tr>`; }).join("")}
  </tbody></table></div></div>`:""}
  <div class="panel"><div class="spread"><h3 style="margin:0">Movimientos</h3><select id="incMonth" style="max-width:180px"><option value="">Todos los meses</option>${months.map(m=>`<option value="${m}" ${incMonth===m?"selected":""}>${fMonth(m)}</option>`).join("")}</select></div>
    ${list.length?`<div class="list" style="margin-top:10px">${list.map(p=>moveRow({r:p,sign:1,label:p.kind==="transfer"?(depDest(p)&&depDest(p).kind==="goal"?"A tu meta":"A tu apartado"):incKind(p)==="transfer"?"Transferencia":incLabel(p)},true)).join("")}</div>`:`<div class="empty" style="margin-top:10px">Aún no registras ingresos. Toca <b>＋ Ingreso o depósito</b> cuando te llegue tu sueldo, una venta o cualquier dinero, y elige en qué cuenta entró.</div>`}
  </div>`;
}

/* ================= créditos: pagar más para terminar antes ================= */
function loanLineNote(l){ const o=l.o; const parts=[];
  if(o.covered>0.009) parts.push(o.amount<=0.009?`Ya lo cubriste con lo que adelantaste (${money(o.covered)}).`:`Ya adelantaste ${money(o.covered)} de este pago; debes ${money(o.amount)}.`);
  if(l.want&&l.wantExtra>0.009){
    if(l.extra>=l.wantExtra-0.009) parts.push(`<b>Te alcanza para lo que quieres pagar:</b> ${money(l.pay)} (debes ${money(o.amount)} y adelantas ${money(l.extra)}).`);
    else if(l.extra>0.009) parts.push(`Querías pagar ${money(l.want)}; <b>este periodo te alcanza para ${money(l.pay)}</b>. Los ${money(l.extra)} extra se adelantan a tu siguiente pago.`);
    else if(l.noRoom) parts.push(`Querías pagar ${money(l.want)}, pero <b>este periodo solo alcanza lo que debes</b> (${money(o.amount)}) por tus otros pagos y gastos.`);
  }
  return parts.length?`<div class="small" style="color:var(--good)">${parts.join(" ")}</div>`:""; }
// lo que el plan sugiere para el siguiente pago de un crédito
function loanSuggest(l){ const st=loanState(l); if(!st.next) return null;
  try{ for(const per of buildPlan().periods) for(const ln of per.lines){ if(ln.o.kind==="prestamo"&&!ln.o.carried&&ln.o.loanId===l.id&&ln.o.loanJ===st.next.j) return {pay:r2(Math.max(ln.pay,0)),req:ln.o.amount,extra:ln.extra||0,want:ln.want||0,wantExtra:ln.wantExtra||0,noRoom:!!ln.noRoom,short:ln.short||0,date:ln.o.date}; } }catch(e){ console.error(e); }
  return null; }
// si pagas `want` cada vez, ¿en cuántos pagos terminas?
function loanFinish(l,want){ const st=loanState(l); if(!st.next) return null; const left=st.n-st.done;
  if(!(want>0)) return {k:left,date:st.dueOf(st.n),left,saved:0};
  let rem=st.remaining, k=0; while(rem>0.009&&k<600){ rem=r2(rem-want); k++; }
  k=Math.min(k,left); return {k,date:st.dueOf(st.done+k),left,saved:Math.max(0,left-k),end:st.dueOf(st.n)}; }
function loanWantForm(id){
  const l=get(id); if(!l) return; const st=loanState(l); if(!st.next){ toast("Este crédito ya está pagado"); return; }
  openDialog(`¿Cuánto te gustaría pagar? · ${esc(l.name)}`,`
    <div class="note">Tu siguiente pago es de <b class="num">${money(st.next.amt)}</b> (${fDate(ds(st.next.date))}). Pon cuánto te gustaría pagar cada vez para terminar antes: el plan revisa tus otros pagos y gastos de cada periodo y te dice si te alcanza para eso, solo para lo que debes, o para algo en medio. Lo que pagues de más se adelanta a tus siguientes pagos.</div>
    <label class="f">Me gustaría pagar cada vez<input type="number" id="wAmt" step="50" inputmode="decimal" value="${+l.want||""}" placeholder="Ej. ${money(Math.ceil(st.next.amt*1.5/100)*100).replace(".00","")}"></label>
    <div id="wInfo"></div>
    <div class="small muted">Si tu crédito cobra intereses, pide en tu banco que los pagos extra se apliquen a capital para reducir el plazo; así además pagas menos intereses.</div>
    <div class="small" id="wErr" style="color:var(--bad)"></div>`,
    `<div class="confirm">${+l.want?`<button class="btn" id="wClear">Quitar</button>`:""}</div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="wSave">Guardar</button></div>`);
  const info=()=>{ const w=+$("#wAmt").value||0; if(!w){ $("#wInfo").innerHTML=""; return; }
    if(w<=st.next.amt+0.009){ $("#wInfo").innerHTML=`<div class="note warn small">Pon más de lo que debes (${money(st.next.amt)}) para terminar antes.</div>`; return; }
    const f=loanFinish(l,w); $("#wInfo").innerHTML=`<div class="note good small">Si pagas <b class="num">${money(w)}</b> cada vez, terminarías en <b>${f.k} pago${f.k===1?"":"s"}</b> (por ahí del <b>${fDate(ds(f.date))}</b>) en vez de ${f.left} (${fDate(ds(f.end))})${f.saved?`: <b>${f.saved} pago${f.saved===1?"":"s"} menos</b>`:""}.</div>`; };
  $("#wAmt").oninput=info; info();
  $("#wSave").onclick=async()=>{ const w=+$("#wAmt").value||0; if(w&&w<=st.next.amt+0.009){ $("#wErr").textContent=`Pon más de ${money(st.next.amt)}, o déjalo vacío.`; return; }
    await put({...get(id),want:r2(w)}); closeDialog(); toast(w?`Listo: el plan buscará pagar ${money(w)} a ${l.name} cuando te alcance`:"Guardado"); };
  if($("#wClear")) $("#wClear").onclick=async()=>{ await put({...get(id),want:0}); closeDialog(); toast("Listo"); };
}

/* ================= ligar gastos y pagos con el plan ================= */
// llave: fut:<id> · fijo:<id>:<fecha> · sub:<id>:<fecha> · loan:<id> · card:<id>
function linkInfo(key){
  if(!key) return null; const [type,id,date]=key.split(":"); const o=get(id); if(!o) return null;
  if(type==="fut"){ if(o.done) return null; const r=recommendFutures().find(x=>x.f.id===id); const pk=r&&r.pick;
    const paidF=r2((o.parts||[]).reduce((x,y)=>x+(+y.amt||0),0));
    return {key,type,id,partial:true,paidBefore:paidF,group:"Compras planeadas",label:`${o.name} · ${money(+o.amount||0)}${paidF?` pendientes (ya pagaste ${money(paidF)})`:""}${pk?` · ${fDateS(ds(pk.date))}`:""}`,amount:+o.amount||0,desc:o.name,category:o.category||"Otros",cardId:pk?(pk.type==="card"?pk.card.id:(pk.debit?pk.debit.id:"")):undefined,msi:pk&&pk.type==="card"?(pk.months||0):0,pay:false,
      note:"Se marca como comprada y deja de salir en tu plan."}; }
  if(type==="fijo"){ if(!date||(o.paid||[]).includes(date)) return null; const pp=+((o.partial||{})[date])||0; const left=r2((+o.amount||0)-pp);
    return {key,type,id,date,partial:true,paidBefore:pp,group:"Pagos fijos",label:`${o.name} · ${money(left)}${pp?` pendientes (ya pagaste ${money(pp)})`:""} · ${fDateS(date)}`,amount:left,desc:o.name,category:o.category||"Servicios",pay:false,
      note:`El pago del ${fDate(date)} queda hecho y deja de salir en tu plan.`}; }
  if(type==="sub"){ if(!date||(o.lastGenerated||"")>=date) return null;
    return {key,type,id,date,group:"Suscripciones",label:`${o.name} · ${money(+o.amount||0)} · ${fDateS(date)}`,amount:+o.amount||0,desc:o.name,category:o.category||"Suscripciones",cardId:get(o.cardId)?o.cardId:"",pay:false,
      note:`El cobro del ${fDate(date)} queda registrado${o.autoExpense!==false?" (ya no se registra solo)":""} y deja de salir en tu plan.`}; }
  if(type==="loan"){ const st=loanState(o); if(!st.next) return null; const sg=loanSuggest(o); const sug=sg&&sg.pay>st.next.amt+0.009?sg.pay:st.next.amt;
    return {key,type,id,partial:true,req:st.next.amt,group:"Créditos y préstamos",label:`${o.name} · pago ${st.next.j} de ${st.n} · ${money(st.next.amt)}${sug>st.next.amt?` (sugerido ${money(sug)})`:""} · ${fDateS(ds(st.next.date))}`,amount:sug,desc:`Pago de ${o.name}`,pay:true,viaCard:get(o.payCardId)||null,
      note:`Se registra como el pago ${st.next.j} de ${st.n} de ${o.name} (no como gasto) y deja de salir en tu plan.${sug>st.next.amt?` Debes ${money(st.next.amt)}; el plan sugiere ${money(sug)} y lo extra se adelanta a tus siguientes pagos.`:""}`}; }
  if(type==="card"){ if(o.type!=="credito") return null; const st=cardState(o); if(!(st.payTotal>0.009)) return null;
    return {key,type,id,partial:true,group:"Pago de tarjetas de crédito",label:`${o.name} · ${money(st.payTotal)} · vence ${fDateS(ds(st.nextPay))}`,amount:st.payTotal,desc:`Pago de ${o.name}`,pay:true,st,
      note:`Se registra como pago de ${o.name} (no como gasto).`}; }
  return null;
}
function planLinkOptions(){
  const t=today(), from=addDays(t,-10), to=addDays(t,40); const keys=[];
  all("future").filter(f=>!f.done).forEach(f=>keys.push("fut:"+f.id));
  all("flow").filter(f=>f.type==="fijo"&&f.active!==false).forEach(f=>occurrences(f,from,to).slice(0,2).forEach(o=>keys.push(`fijo:${f.id}:${ds(o.date)}`)));
  all("sub").filter(x=>x.active!==false).forEach(sb=>{ const occ=sb.autoExpense!==false?subPending(sb,to):subOcc(sb,from,to).filter(o=>ds(o.date)>(sb.lastGenerated||"")); if(occ[0]) keys.push(`sub:${sb.id}:${ds(occ[0].date)}`); });
  all("loan").forEach(l=>keys.push("loan:"+l.id));
  all("card").filter(c=>c.type==="credito").forEach(c=>keys.push("card:"+c.id));
  return keys.map(linkInfo).filter(Boolean);
}
// la llave de una línea del plan de pagos
function planLineKey(o){
  if(!o||o.carried) return null;
  if(o.kind==="tarjeta") return o.stmt&&o.stmt.first?`card:${o.card.id}`:null;
  if(o.kind==="prestamo"){ const l=get(o.loanId); const st=l&&loanState(l); return st&&st.next&&st.next.j===o.loanJ?`loan:${o.loanId}`:null; }
  if(o.kind==="fijo") return o.flowId?`fijo:${o.flowId}:${ds(o.date)}`:null;
  if(o.kind==="sub") return o.sub?`sub:${o.sub.id}:${ds(o.date)}`:null;
  if(o.kind==="futuro"||o.kind==="compra") return o.fut&&(o.kind==="compra"||!o.k)?`fut:${o.fut.id}`:null;
  return null;
}
function planLineBtn(o){ const k=planLineKey(o); if(!k||!linkInfo(k)) return ""; return `<button type="button" class="linkbtn" data-act="payLink" data-key="${k}">${o.kind==="futuro"||o.kind==="compra"?"Ya lo compré":"Ya lo pagué"}</button>`; }

/* ================= suscripciones ================= */
const SUB_FREQ={mensual:"Mensual",anual:"Anual",cada28:"Cada 28 días",catorcenal:"Cada 14 días",quincenal:"Quincenal",semanal:"Semanal"};
const SUB_NAMES=["Claude Pro","Ultrahuman","Instagram","Espacio de Gmail (Google One)","Clue Period","Netflix","Spotify","Disney+","Max","Prime Video","Apple Music","iCloud","YouTube Premium","ChatGPT","Xbox Game Pass","PlayStation Plus","Nintendo Switch Online","Crunchyroll","Paramount+","Vix Premium","Canva","Microsoft 365","Adobe","Gimnasio","Rappi Pro","Uber One","Mercado Pago / Meli+","Telcel / plan de celular"];
function subOcc(sb,from,to){ if(!sb||!sb.date||from>to) return []; return occurrences({freq:sb.freq||"mensual",day:pd(sb.date).getDate(),date:sb.date,amount:+sb.amount||0,active:sb.active},from,to); }
// cobros que todavía no están registrados como gasto (los de hoy se registran solos)
function subPending(sb,to){
  if(!sb||sb.active===false) return [];
  let from=sb.autoExpense!==false?addDays(today(),1):today();
  if(sb.lastGenerated){ const lg=addDays(pd(sb.lastGenerated),1); if(lg>from) from=lg; }
  return subOcc(sb,from,to);
}
function subNext(sb){ if(!sb||sb.active===false) return null; let from=today(); if((sb.lastGenerated||"")>=todayS()) from=addDays(from,1); return subOcc(sb,from,addDays(from,400))[0]||null; }
function subWhere(sb){ const c=get(sb.cardId); return c?c.name:"efectivo"; }
function subMonthly(sb){ return r2((+sb.amount||0)*(SUB_FREQ_MES(sb.freq))); }
function SUB_FREQ_MES(f){ return FREQ_MES[f||"mensual"]??1; }
function subsActive(){ return all("sub").filter(x=>x.active!==false); }
// en qué pago de la tarjeta cae un cobro con tarjeta de crédito
// cae en el corte que le toca según el banco (si pagas antes de que se cobre, no lo incluye en ese pago)
function subStatement(c,d){ const cut=cutOnOrAfter(c,d); return {cut,due:nextPayOnOrAfter(c,addDays(cut,1))}; }
function subRouteText(c,d){
  if(!c) return "Se resta de tu efectivo el día del cobro.";
  if(isVales(c)) return `Se paga con tus vales de ${esc(c.name)}; no afecta tu plan de pagos.`;
  if(c.type==="credito"){ if(!d) return `Se suma al pago total de ${esc(c.name)}.`; const x=subStatement(c,d); return `Entra en el corte del ${fDateS(ds(x.cut))} de ${esc(c.name)} y se paga junto con la tarjeta (fecha límite ${fDate(ds(x.due))}). En tu plan ya va sumado a ese pago.`; }
  return `Sale de tu saldo de ${esc(c.name)} el día del cobro; el plan lo cuenta como pago fijo.`;
}
let subGenBusy=false;
async function genSubs(){
  if(subGenBusy||!S.loaded||S.mode==="signin"||S.mode==="init") return;
  const t=today(), tS=todayS(); const todo=[];
  all("sub").forEach(sb=>{ if(sb.active===false||sb.autoExpense===false||!sb.date||(sb.lastGenerated||"")>=tS) return;
    let from=pd(sb.date); if(sb.since&&pd(sb.since)>from) from=pd(sb.since);
    if(sb.lastGenerated){ const lg=addDays(pd(sb.lastGenerated),1); if(lg>from) from=lg; }
    const occ=subOcc(sb,from,t); if(occ.length) todo.push({sb,occ}); });
  if(!todo.length) return;
  subGenBusy=true;
  try{
    for(const {sb,occ} of todo){
      let n=0;
      for(const o of occ){ const id=`sub-${sb.id}-${ds(o.date)}`; if(get(id)) continue;
        await put({id,kind:"exp",amount:r2(+sb.amount||0),date:ds(o.date),desc:sb.name,category:sb.category||"Suscripciones",cardId:sb.cardId||"",msi:0,photos:[],subId:sb.id,note:"Cargo automático de suscripción",createdAt:Date.now()}); n++; }
      const cur=get(sb.id); if(cur) await put({...cur,lastGenerated:ds(occ[occ.length-1].date)});
      if(n) toast(`Se registró el cobro de ${sb.name} (${money(+sb.amount||0)}) en ${subWhere(sb)}`);
    }
  }catch(e){ console.error(e); }
  finally{ subGenBusy=false; }
}
function subForm(sb,cardId){
  const isNew=!sb||!sb.id;
  sb=Object.assign({freq:"mensual",date:todayS(),cardId:cardId||"",category:"Suscripciones",active:true,autoExpense:true},sb||{});
  const cards=all("card");
  openDialog(isNew?"Nueva suscripción":"Editar suscripción",`
    <label class="f">Nombre<select id="sbPick"><option value="" ${!sb.name?"selected":""}>Elige una…</option>${SUB_NAMES.map(n=>`<option ${n===sb.name?"selected":""}>${esc(n)}</option>`).join("")}<option value="__otra" ${sb.name&&!SUB_NAMES.includes(sb.name)?"selected":""}>Otra (escríbela)</option></select></label>
    <label class="f" id="sbNameL">¿Cuál?<input type="text" id="sbName" value="${esc(sb.name&&!SUB_NAMES.includes(sb.name)?sb.name:"")}" placeholder="Escribe el nombre" autocomplete="off"></label>
    <div class="fgrid">
      <label class="f">Monto<input type="number" id="sbAmt" step="0.01" inputmode="decimal" value="${sb.amount||""}" placeholder="0.00"></label>
      <label class="f">Cada cuándo<select id="sbFreq">${Object.entries(SUB_FREQ).map(([k,v])=>`<option value="${k}" ${k===(sb.freq||"mensual")?"selected":""}>${v}</option>`).join("")}</select></label>
    </div>
    <label class="f">Próximo cobro<input type="date" id="sbDate" value="${sb.date||todayS()}"></label>
    <label class="f">Se cobra en<select id="sbCard">${cards.map(c=>`<option value="${c.id}" ${c.id===sb.cardId?"selected":""}>${esc(c.name)} · ${c.type==="credito"?"crédito":isVales(c)?"vales":c.type==="efectivo"?"efectivo":"débito"}</option>`).join("")}<option value="" ${!sb.cardId||!get(sb.cardId)?"selected":""}>Efectivo (en mano)</option></select></label>
    <div class="note acc small" id="sbRoute"></div>
    <label class="f">Categoría<select id="sbCat">${CATS.map(c=>`<option ${c===(sb.category||"Suscripciones")?"selected":""}>${c}</option>`).join("")}</select></label>
    <label class="row small" style="font-weight:600"><input type="checkbox" id="sbAuto" ${sb.autoExpense!==false?"checked":""}> Registrar el cobro como gasto automáticamente ese día</label>
    <label class="row small"><input type="checkbox" id="sbAct" ${sb.active!==false?"checked":""}> Activa (desmárcala si la cancelaste o la pausaste)</label>
    <div class="small" id="sbErr" style="color:var(--bad)"></div>`,
    `<div class="confirm" id="delZone">${isNew?"":`<button class="btn danger" data-act="askDelete" data-id="${sb.id}">Borrar</button>`}</div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="sbSave">Guardar</button></div>`);
  const upd=()=>{ const c=get($("#sbCard").value); const dv=$("#sbDate").value; const amt=+$("#sbAmt").value||0; const f=$("#sbFreq").value;
    const tmp={...sb,date:dv||todayS(),freq:f,lastGenerated:isNew?"":sb.lastGenerated,active:true};
    const nx=dv?subOcc(tmp,today(),addDays(today(),400))[0]:null;
    $("#sbRoute").innerHTML=`${subRouteText(c,nx&&nx.date)}${amt>0?`<br><b>${money(r2(amt*SUB_FREQ_MES(f)))}</b> al mes${f!=="mensual"?` (${money(amt)} ${SUB_FREQ[f].toLowerCase()})`:""}.`:""}`; };
  ["#sbCard","#sbDate","#sbFreq"].forEach(k=>$(k).onchange=upd); $("#sbAmt").oninput=upd; upd();
  const updName=()=>{ $("#sbNameL").hidden=$("#sbPick").value!=="__otra"; if(!$("#sbNameL").hidden) try{ $("#sbName").focus(); }catch(e){} };
  $("#sbPick").onchange=updName; $("#sbNameL").hidden=$("#sbPick").value!=="__otra";
  $("#sbSave").onclick=async()=>{
    const pick=$("#sbPick").value; const name=(pick==="__otra"?$("#sbName").value:pick).trim(), amt=+$("#sbAmt").value, date=$("#sbDate").value;
    if(!name){ $("#sbErr").textContent=pick==="__otra"?"Escribe el nombre de la suscripción.":"Elige la suscripción en Nombre."; return; }
    if(!(amt>0)){ $("#sbErr").textContent="Pon el monto."; return; }
    if(!date){ $("#sbErr").textContent="Pon la fecha del próximo cobro."; return; }
    const auto=$("#sbAuto").checked, cid=$("#sbCard").value;
    // los cobros se registran solos desde hoy (los de antes ya los tienes o no aplican)
    const since=isNew||(auto&&sb.autoExpense===false)?todayS():(sb.since||todayS());
    await put({...(sb.id?sb:{}),kind:"sub",name,amount:r2(amt),freq:$("#sbFreq").value,date,cardId:cid,category:$("#sbCat").value,autoExpense:auto,active:$("#sbAct").checked,since,createdAt:sb.createdAt||Date.now()});
    closeDialog(); toast(isNew?`Suscripción guardada · se cobra en ${subWhere({cardId:cid})}`:"Guardado");
  };
}
function subsPanel(list,opts={}){
  const fold=!!opts.fold&&list.length>0;
  const tot=r2(list.filter(x=>x.active!==false).reduce((a,x)=>a+subMonthly(x),0));
  const byCard=new Map(); list.filter(x=>x.active!==false).forEach(x=>{ const k=get(x.cardId)?x.cardId:""; byCard.set(k,r2((byCard.get(k)||0)+subMonthly(x))); });
  const rows=list.slice().sort((a,b)=>(a.active===false)-(b.active===false)||((subNext(a)||{date:new Date(9e15)}).date-(subNext(b)||{date:new Date(9e15)}).date)).map(x=>{ const c=get(x.cardId); const n=subNext(x);
    return `<div class="item" data-act="editSub" data-id="${x.id}"><span class="thumb" style="background:${c?c.color:"#8a9a98"}22;color:${c?c.color:"#6b6b6b"}">${esc((x.name||"?").slice(0,2))}</span>
      <div class="main"><div class="title">${esc(x.name)} ${x.active===false?`<span class="chip">pausada</span>`:`<span class="chip">${esc((SUB_FREQ[x.freq]||"Mensual").toLowerCase())}</span>`}</div>
      <div class="row small muted" style="gap:6px"><span class="dot" style="background:${c?c.color:"#8a9a98"}"></span><span>en ${esc(c?c.name:"efectivo")}</span>${n&&x.active!==false?`<span>· próximo cobro ${fDateS(ds(n.date))}</span>`:""}</div></div>
      <div class="num">${money(+x.amount||0)}</div></div>`; }).join("");
  return `<div class="panel subpanel">
    <div class="spread"><h3 style="margin:0">${opts.title||"Suscripciones"} <span class="muted small" style="font-weight:600">${money(tot)} al mes</span></h3><button class="btn sm" data-act="newSub"${opts.cardId?` data-card="${opts.cardId}"`:""}>＋ Suscripción</button></div>
    ${fold?(()=>{ const nx=list.filter(x=>x.active!==false).map(x=>({x,n:subNext(x)})).filter(y=>y.n).sort((a,b)=>a.n.date-b.n.date)[0]; return `<details class="subdet"><summary>Ver ${list.length===1?"tu suscripción":`tus ${list.length} suscripciones`}${nx?` · próximo cobro: ${esc(nx.x.name)} el ${fDateS(ds(nx.n.date))}`:""}</summary>`; })():""}
    ${!opts.cardId&&byCard.size>1?`<div class="subcards">${[...byCard.entries()].map(([k,v])=>{ const c=get(k); return `<span class="chip"><span class="dot" style="background:${c?c.color:"#8a9a98"}"></span> ${esc(c?c.name:"Efectivo")}: ${money(v)}/mes</span>`; }).join("")}</div>`:""}
    ${list.length?`<div class="list">${rows}</div>`:`<p class="muted small" style="margin:8px 0 0">${opts.cardId?"No tienes suscripciones cobradas en esta tarjeta.":"¿Pagas Netflix, Spotify, iCloud, el gym…? Agrégalas y elige en qué tarjeta se cobran: se registran solas como gasto y se suman al pago de esa tarjeta en tu plan."}</p>`}
    ${fold?"</details>":""}
  </div>`;
}
function fixedPayments(){
  const flows=all("flow").filter(f=>f.type==="fijo"&&f.active!==false).map(f=>({kind:"fijo",id:f.id,name:f.name,monthly:r2((+f.amount||0)*(FREQ_MES[f.freq]??1)),amount:+f.amount||0,freq:FREQ[f.freq]||"",next:occurrences(f,today(),addDays(today(),62))[0]}));
  const loans=all("loan").map(l=>({l,st:loanState(l)})).filter(x=>x.st.next).map(x=>({kind:"prestamo",id:x.l.id,name:x.l.name,monthly:x.st.monthly,amount:x.st.amtOf(x.st.next.j),freq:(LOAN_FREQ[x.l.freq]||"").toLowerCase(),next:{date:x.st.next.date,amount:x.st.next.amt},j:x.st.next.j,n:x.st.n,card:get(x.l.payCardId)}));
  const subs=subsActive().map(x=>({kind:"sub",id:x.id,name:x.name,monthly:subMonthly(x),amount:+x.amount||0,freq:SUB_FREQ[x.freq]||"Mensual",next:subNext(x),card:get(x.cardId)}));
  const items=[...flows,...loans,...subs];
  return {items,monthly:r2(items.reduce((s,x)=>s+x.monthly,0))};
}
function nextIncomes(days){ const t=today(); return all("flow").filter(f=>f.type==="ingreso").flatMap(f=>occurrences(f,t,addDays(t,days))).sort((a,b)=>a.date-b.date); }

/* ================= plan de pagos ================= */
const planCache={};
const INV_INSTS=["GBM+","Cetesdirecto"];
const accPurpose=a=>a.purpose||(INV_INSTS.includes(a.inst)?"inversion":"ahorro");
const PURPOSES=[["ahorro","Fondo de ahorro"],["inversion","Inversión"],["meta","Para una meta"],["gastar","Para gastar"]];
const purposeLabel=a=>{ const p=accPurpose(a); if(p==="meta"){ const g=get(a.goalId); return g?"meta: "+g.name:"meta"; } return {ahorro:"fondo de ahorro",inversion:"inversión",gastar:"para gastar"}[p]||"fondo de ahorro"; };
const accUsable=a=>a.usable===true||(a.usable!==false&&accPurpose(a)==="gastar");
const goalAccounts=g=>all("account").filter(a=>a.goalId===g.id&&accPurpose(a)==="meta");
const goalSaved=g=>{ const ac=goalAccounts(g); return ac.length?r2(ac.reduce((x,a)=>x+(+a.balance||0),0)):r2(+g.saved||0); };
function saveConfig(){
  const s=settings(); const t=today();
  const since=ds(addDays(t,-90));
  // compras planeadas (ya están en tu plan) y compras grandes no son gasto del día a día
  const futExp=new Set(all("future").flatMap(f=>[f.expId,...(f.parts||[]).map(x=>x.expId)]).filter(Boolean));
  const regular0=all("exp").filter(e=>e.date>=since&&e.date<=ds(t)&&!(+e.msi>1)&&!e.subId&&!e.flowId&&!e.futId&&!futExp.has(e.id)&&e.category!=="Inversión"&&!isVales(get(e.cardId)));
  const amts=regular0.map(e=>+e.amount||0).sort((a,b)=>a-b); const med=amts.length?amts[Math.floor(amts.length/2)]:0;
  const bigCut=Math.max(1500,r2(med*6));
  const regular=regular0.filter(e=>(+e.amount||0)<=bigCut);
  const firstDate=regular.reduce((m,e)=>e.date<m?e.date:m,ds(t));
  const span=Math.max(30,daysBetween(pd(firstDate),t));
  const spendAuto=regular.length?r2(regular.reduce((x,e)=>x+(+e.amount||0),0)/span*30):null;
  const spendMonthly=+s.dailyMonthly>0?r2(+s.dailyMonthly):spendAuto;
  const fixedMonthly=fixedPayments().monthly;
  const goals=all("goal").map(g=>{ const saved=goalSaved(g), target=+g.target||0, remaining=Math.max(0,r2(target-saved));
    const months=g.deadline?Math.max(1,(pd(g.deadline).getFullYear()-t.getFullYear())*12+pd(g.deadline).getMonth()-t.getMonth()):6;
    const pa=goalAccounts(g).filter(a=>a.prio); return {g,saved,target,remaining,monthly:r2(remaining/months),acc:goalAccounts(g)[0]||null,prio:!!g.prio||pa.length>0,priMin:Math.max(+g.priMin||0,...pa.map(a=>+a.priMin||0))}; }).filter(x=>x.remaining>0.009&&!x.g.noMore&&!goalAccounts(x.g).some(a=>a.noMore));
  const accs=all("account");
  const saveAccs=accs.filter(a=>accPurpose(a)==="ahorro"), invAccs=accs.filter(a=>accPurpose(a)==="inversion");
  const fundNow=r2(saveAccs.reduce((x,a)=>x+(+a.balance||0),0));
  const invNow=r2(invAccs.reduce((x,a)=>x+(+a.balance||0),0));
  const monthlyNeed=r2(fixedMonthly+(spendMonthly||0));
  const fundTarget=+s.fundGoal>0?+s.fundGoal:r2(Math.max(monthlyNeed*3,10000));
  const invTarget=+s.invGoal>0?+s.invGoal:0;
  const invYield=r2(invAccs.reduce((x,a)=>x+(+a.balance||0)*(+a.rate||0)/100/12,0));
  const best=list=>{ const ok=list.filter(a=>!a.noMore); return ok.find(a=>a.prio)||ok.sort((a,b)=>(+b.rate||0)-(+a.rate||0))[0]||null; };
  const priOf=list=>{ const pr=list.filter(a=>a.prio&&!a.noMore); return {on:pr.length>0,min:pr.reduce((m,a)=>Math.max(m,+a.priMin||0),0)}; };
  // un fondo deja de recibir dinero si lo marcaste completo, o si todos sus apartados están marcados como completos
  const fundStop=!!s.fundStop||(saveAccs.length>0&&saveAccs.every(a=>a.noMore));
  const invStop=!!s.invStop||(invAccs.length>0&&invAccs.every(a=>a.noMore));
  const ps=priOf(saveAccs), pi=priOf(invAccs);
  return {priPct:(s.priPct??10)/100,spendAuto,spendManual:+s.dailyMonthly>0,bigCut,priSave:ps.on,priSaveMin:ps.min,priInv:pi.on,priInvMin:pi.min,fundStop,invStop,goals,goalPct:(s.goalPct??5)/100,invTarget,invYield,fundAuto:!(+s.fundGoal>0),mode:s.saveMode||"auto",savePct:(s.savePct??s.savingsPct??10)/100,invPct:(s.invPct??5)/100,spendMonthly,fixedMonthly,fundNow,invNow,fundTarget,monthlyNeed,saveAcc:best(saveAccs),invAcc:best(invAccs)};
}
function cashState(){
  const st=settings(); const captured=+st.cash||0; const date=st.cashDate||""; const setAt=+st.cashSetAt||0;
  const forced=new Set(st.cashCountIds||[]);
  const after=x=>{ if(forced.has(x.id)) return true; if(!date) return false; const d=x.date||""; if(d>date) return true; if(d<date) return false; return (x.createdAt||0)>setAt; };
  const spentList=[...all("exp").filter(e=>!e.cardId&&after(e)),...["pay","loanpay","transfer"].flatMap(k=>all(k).filter(x=>x.fromId==="cash"&&after(x)))];
  const spent=r2(spentList.reduce((a,e)=>a+(+e.amount||0),0));
  const inList=all("pay").filter(p=>p.cardId==="cash"&&after(p)); const received=r2(inList.reduce((a,x)=>a+(+x.amount||0),0));
  return {captured,date,spent,received,count:spentList.length,after,balance:r2(captured-spent+received)};
}
function cashForm(){
  const cs=cashState();
  openDialog("Tu efectivo",`
    <label class="f">¿Cuánto efectivo tienes hoy?<input type="number" id="cashNow" step="0.01" inputmode="decimal" value="${cs.balance>0?cs.balance:""}" placeholder="0.00"></label>
    <div class="note small">${cs.date?`Tenías ${money(cs.captured)} el ${fDate(cs.date)}${cs.spent?` y desde entonces gastaste ${money(cs.spent)} en efectivo (${cs.count} gasto${cs.count===1?"":"s"})`:""}. `:""}Cuando registres un gasto con <b>“Pagado con: Efectivo”</b>, se resta solo. Este dinero cuenta como disponible para tus pagos.</div>
    <div class="small" id="cashErr" style="color:var(--bad)"></div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="cashSave">Guardar</button></div>`);
  setTimeout(()=>{ try{ $("#cashNow").focus(); $("#cashNow").select(); }catch(e){} },50);
  $("#cashSave").onclick=async()=>{ const v=$("#cashNow").value; if(v===""||isNaN(+v)||+v<0){ $("#cashErr").textContent="Escribe cuánto efectivo tienes (puede ser 0)."; return; }
    await put({...settings(),id:"settings",kind:"settings",cash:r2(+v),cashDate:todayS(),cashSetAt:Date.now()}); closeDialog(); toast(`Efectivo actualizado: ${money(+v)}`); };
}
function cashAvailable(){
  const debits=all("card").filter(CASH_TYPES).map(c=>({card:c,bal:cardState(c).balance}));
  const cash=cashState().balance;
  const em=earmarks().byAcc;
  const usable=all("account").filter(a=>accUsable(a)&&accAvailable(a,today())).map(a=>({acc:a,bal:r2((+a.balance||0)-(em[a.id]||0))}));
  return {cash,debits,usable,total:r2(cash+debits.reduce((s,d)=>s+d.bal,0)+usable.reduce((s,d)=>s+d.bal,0))};
}
function buildPlan(opts={}){
  const key=opts.noFutures?"base":"full"; if(planCache[key]) return planCache[key];
  const s=settings();
  const t=today(); let end=addDays(t,opts.horizon||+s.horizon||60);
  if(!opts.noFutures){ recommendFutures().forEach(r=>{ const pk=r.pick; if(!pk) return; const first=pk.payments&&pk.payments[0]?pk.payments[0].date:(pk.due||pk.date); const lim=addDays(t,150); const want=addDays(first,2); if(want>end) end=want>lim?lim:want; }); }
  const avail0=cashAvailable().total;
  const incomes=all("flow").filter(f=>f.type==="ingreso").flatMap(f=>occurrences(f,t,end)).sort((a,b)=>a.date-b.date);
  const fixed=all("flow").filter(f=>f.type==="fijo").flatMap(f=>occurrences(f,t,end));
  const cards=all("card").filter(c=>c.type==="credito");
  const stmts=cards.flatMap(c=>projectStatements(c,end));
  const loanObl=[];
  all("loan").forEach(l=>{ const st=loanState(l); for(let j=st.done+1;j<=st.n;j++){ let d=st.dueOf(j); if(d>end) break; if(d<t) d=new Date(t); const amt=j===st.done+1?st.next.amt:st.amtOf(j); loanObl.push({kind:"prestamo",loanId:l.id,date:d,amount:amt,must:amt,name:l.name+(get(l.payCardId)?` (con ${get(l.payCardId).name})`:""),rate:+l.rate||0,loanJ:j,loanN:st.n}); } });
  const cardObl=stmts.map(x=>({kind:"tarjeta",date:x.date,due:x.date,cut:x.cut,amount:x.total,must:x.msi,name:x.card.name,card:x.card,stmt:x,rate:+x.card.rate||0,futs:[]}));
  const futObl=[];
  if(!opts.noFutures) recommendFutures().forEach(r=>{ if(!r.pick) return; r.pick.payments.forEach((p,k)=>{ if(p.date>end) return;
    const sav=r2(p.fromSav.reduce((x,y)=>x+y.amt,0)); const cashPart=r2(p.amount-sav);
    if(r.pick.type==="card"){
      // la compra planeada con tarjeta se paga junto con esa tarjeta, en su mismo estado de cuenta
      const c=r.pick.card; let co=cardObl.find(o=>o.card.id===c.id&&+o.due===+p.date);
      if(!co){ co={kind:"tarjeta",date:p.date,due:p.date,cut:lastCutBefore(c,p.date),amount:0,must:0,name:c.name,card:c,stmt:{msi:0,first:false,total:0},rate:+c.rate||0,futs:[]}; cardObl.push(co); }
      co.amount=r2(co.amount+cashPart); if(r.pick.months) co.must=r2(co.must+cashPart);
      co.futs.push({fid:r.f.id,name:r.f.name,amt:p.amount,cash:cashPart,fromSav:p.fromSav,k,months:r.pick.months});
    } else futObl.push({kind:"futuro",date:p.date<t?new Date(t):p.date,amount:cashPart,must:cashPart,full:p.amount,fromSav:p.fromSav,name:r.f.name,fut:r.f,pick:r.pick,k,rate:0});
  }); });
  if(!opts.noFutures) recommendFutures().forEach(r=>{ const pk=r.pick; if(!pk||pk.type!=="card") return; const d=pk.date<t?new Date(t):pk.date; if(d>end) return;
    futObl.push({kind:"compra",date:d,amount:0,must:0,full:+r.f.amount||0,name:r.f.name,fut:r.f,pick:pk,rate:0}); });
  // suscripciones: con crédito se suman al pago de esa tarjeta; con débito o efectivo salen el día del cobro
  const subObl=[];
  all("sub").forEach(sb=>{ const c=get(sb.cardId); if(isVales(c)) return; const amt=r2(+sb.amount||0); if(!(amt>0)) return;
    subPending(sb,end).forEach(o=>{ const d=o.date;
      if(c&&c.type==="credito"){
        const x=subStatement(c,d);
        let co=cardObl.find(q=>q.card.id===c.id&&+q.due===+x.due)||cardObl.find(q=>q.card.id===c.id&&+q.cut===+x.cut);
        if(!co){ if(x.due>end) return; co={kind:"tarjeta",date:x.due,due:x.due,cut:x.cut,amount:0,must:0,name:c.name,card:c,stmt:{msi:0,first:false,total:0},rate:+c.rate||0,futs:[]}; cardObl.push(co); }
        co.amount=r2(co.amount+amt); (co.subs=co.subs||[]).push({sid:sb.id,name:sb.name,amt,date:d});
      } else subObl.push({kind:"sub",date:d,amount:amt,must:amt,name:sb.name,sub:sb,subCard:c||null,rate:0});
    }); });
  const obligations=[...loanObl,...futObl,...subObl,...fixed.map(o=>({kind:"fijo",flowId:o.flow.id,date:o.date,amount:o.amount,name:o.flow.name,must:o.amount,rate:0})),...cardObl];
  const simulate=()=>{
    const obl=obligations.slice().sort((a,b)=>a.date-b.date);
    const starts=[{date:t,amount:avail0,label:"Dinero disponible hoy",isCash:true}];
    incomes.forEach(i=>starts.push({date:i.date,amount:i.amount,label:i.flow.name,fl:[i.flow.id],parts:[{name:i.flow.name,amount:i.amount}]}));
    const merged=[];
    for(const st of starts){ const inc=st.isCash?0:st.amount; const last=merged[merged.length-1]; if(last && +last.date===+st.date){ last.amount+=st.amount; last.inc=(last.inc||0)+inc; last.label+=" + "+st.label; last.fl=[...(last.fl||[]),...(st.fl||[])]; last.parts=[...(last.parts||[]),...(st.parts||[])]; } else merged.push({...st,inc}); }
    const periods=merged.map((p,i)=>({start:p.date,end:i<merged.length-1?addDays(merged[i+1].date,-1):end,income:p.amount,inc:p.inc||0,label:p.label,isCash:p.isCash,fl:p.fl||[],parts:p.parts||[],obl:[],lines:[]}));
    const done={}; all("transfer").forEach(x=>{ if(x.periodStart){ const k=x.periodStart+"|"+x.purpose; done[k]=r2((done[k]||0)+(+x.amount||0)); } });
    obl.forEach(o=>{ const per=periods.slice().reverse().find(p=>o.date>=p.start) || periods[0]; per.obl.push(o); });
    let carry=0; let totalShort=0, totalInt=0; let pending=[];
    const sv=saveConfig(); let fundSim=sv.fundNow; const goalSim={};
    // créditos: lo que adelantas en un pago se descuenta de los siguientes
    const loanCredit={}, loanPaidSim={}, loanRem={}; all("loan").forEach(l=>{ loanRem[l.id]=loanState(l).remaining; });
    periods.forEach((per,idx)=>{
      let avail=r2(carry+per.income); per.availStart=avail;
      // lo que quedó pendiente del periodo anterior se completa primero
      const carried=pending.map(x=>({...x.o,carried:true,originLine:x.origin,date:new Date(per.start),amount:x.amt,must:x.amt}));
      pending=[];
      const lines=[];
      // prioridad: en cada ingreso algo para lo que marcaste como prioridad (fondos y metas), aunque sea poco
      const pk0=ds(per.start); const priT=[];
      const takeP=want=>{ const a=r2(Math.max(0,Math.min(avail,want))); avail=r2(avail-a); return a; };
      if(!opts.noFutures&&(per.inc||0)>0){
        const minOf=x=>r2(+x>0?+x:15);
        if(sv.priSave&&!sv.fundStop&&!done[pk0+"|ahorro"]) priT.push({k:"save",min:minOf(sv.priSaveMin)});
        if(sv.priInv&&!sv.invStop&&!done[pk0+"|inversion"]) priT.push({k:"inv",min:minOf(sv.priInvMin)});
        sv.goals.filter(x=>x.prio&&!done[pk0+"|meta:"+x.g.id]).forEach(x=>{ const room=r2(x.remaining-(goalSim[x.g.id]||0)); if(room>0.009) priT.push({k:"goal",x,cap:room,min:Math.min(room,minOf(x.priMin))}); });
        // se busca apartar el % que elegiste (10% si no dices otro), repartido entre lo que marcaste; nunca menos del mínimo de cada uno
        const share=priT.length?r2((per.inc||0)*sv.priPct/priT.length):0;
        priT.forEach(q=>{ q.want=r2(Math.max(q.min,share)); if(q.cap!=null) q.want=Math.min(q.want,q.cap); });
        // el mínimo se aparta primero, aunque tus pagos queden cortos
        let fromInc=per.inc||0; priT.forEach(q=>{ const a=r2(Math.min(q.min,q.want)); if(fromInc>=a){ q.got=a; fromInc=r2(fromInc-a); avail=r2(avail-a); } else q.got=0; });
      }
      for(const o0 of [...carried,...per.obl.slice().sort((a,b)=>a.date-b.date)]){ let o=o0;
        if(o.kind==="prestamo"&&!o.carried&&(loanCredit[o.loanId]||0)>0.009){ const red=Math.min(loanCredit[o.loanId],o.amount); loanCredit[o.loanId]=r2(loanCredit[o.loanId]-red); o={...o,amount:r2(o.amount-red),must:r2(o.must-red),covered:r2(red)}; }
        const take=Math.max(0,Math.min(avail,o.must)); avail=r2(avail-take); if(o.kind==="prestamo") loanPaidSim[o.loanId]=r2((loanPaidSim[o.loanId]||0)+take);
        lines.push({o,pay:take,shortMust:r2(o.must-take),completions:[]}); }

      for(const l of lines.filter(l=>l.o.kind==="tarjeta").sort((a,b)=>(b.o.rate-a.o.rate)||(a.o.date-b.o.date))){ const need=r2(l.o.amount-l.pay); const take=Math.max(0,Math.min(avail,need)); l.pay=r2(l.pay+take); avail=r2(avail-take); }
      const next=periods[idx+1];
      lines.forEach(l=>{ l.short=r2(l.o.amount-l.pay);
        if(l.o.carried&&l.pay>0.009) l.o.originLine.completions.push({date:per.start,label:per.label,amt:l.pay});
        if(l.short>0.009){
          if(l.o.kind==="tarjeta"&&!l.o.carried){ const revUnpaid=Math.max(0,r2(l.short-l.shortMust)); l.interest=r2(revUnpaid*(l.o.rate/100)/12*1.16); totalInt=r2(totalInt+l.interest); }
          if(next){ l.carriedTo=next.start; l.carriedLabel=next.label; pending.push({o:l.o.carried?{...l.o,carried:false}:l.o,amt:l.short,origin:l.o.carried?l.o.originLine:l}); }
          else totalShort=r2(totalShort+l.short);
        } });
      const nextNeed = next ? next.obl.reduce((s,o)=>s+o.amount,0) - next.income : 0;
      // prioridad: ya que tus pagos están cubiertos (y lo que vas a necesitar para el siguiente periodo), se completa hasta el % que buscas; si no alcanza, lo que se pueda
      if(priT.length){ const need=priT.map(q=>Math.max(0,r2(q.want-q.got))); const N=r2(need.reduce((a,b)=>a+b,0)); const room=Math.max(0,r2(avail-Math.max(0,nextNeed)));
        if(N>0.009&&room>0.009){ const f=Math.min(1,room/N); priT.forEach((q,i)=>{ const add=r2(Math.floor(need[i]*f*100)/100); q.got=r2(q.got+add); avail=r2(avail-add); }); } }
      const pri={save:0,inv:0,goals:[]};
      priT.forEach(q=>{ if(!(q.got>0.009)) return; if(q.k==="save") pri.save=q.got; else if(q.k==="inv") pri.inv=q.got; else { goalSim[q.x.g.id]=r2((goalSim[q.x.g.id]||0)+q.got); pri.goals.push({g:q.x.g,acc:q.x.acc,amt:q.got}); } });
      per.priWant=r2(priT.reduce((a,q)=>a+q.want,0)); per.priGot=r2(priT.reduce((a,q)=>a+q.got,0));
      // ¿te alcanza para pagar lo que te gustaría a tus créditos? después de tus pagos, de lo que necesitas para el siguiente periodo,
      // de tus gastos del día a día y de un mínimo de ahorro; si no alcanza todo, paga lo que se pueda y eso se adelanta al siguiente pago
      const wl=lines.filter(l=>l.o.kind==="prestamo"&&!l.o.carried&&(+(get(l.o.loanId)||{}).want||0)>0);
      wl.forEach(l=>{ l.want=+get(l.o.loanId).want; l.wantExtra=r2(Math.max(0,l.want-l.o.amount)); l.extra=0; l.noRoom=l.wantExtra>0.009&&(loanRem[l.o.loanId]||0)-(loanPaidSim[l.o.loanId]||0)>0.009; });
      if(!opts.noFutures&&wl.length&&lines.every(l=>l.short<=0.009)){
        const days=daysBetween(per.start,per.end)+1, inc0=per.inc||0;
        const diaX=sv.spendMonthly!=null?r2(sv.spendMonthly*days/30):r2(inc0*0.35);
        const minSave=(sv.fundStop&&sv.invStop)?0:r2(inc0*(sv.mode==="fijo"?(sv.savePct+sv.invPct):0.05));
        let room=r2(avail-Math.max(0,nextNeed)-diaX-minSave);
        for(const l of wl.slice().sort((a,b)=>(b.o.rate||0)-(a.o.rate||0))){
          const id=l.o.loanId; const cap=r2(Math.max(0,(loanRem[id]||0)-(loanPaidSim[id]||0)));
          let ex=Math.min(l.wantExtra,cap,Math.max(0,room));
          if(ex<Math.min(l.wantExtra,cap)-0.009) ex=Math.floor(ex/50)*50;
          if(ex>0.009){ l.extra=r2(ex); l.pay=r2(l.pay+ex); avail=r2(avail-ex); room=r2(room-ex); loanCredit[id]=r2((loanCredit[id]||0)+ex); loanPaidSim[id]=r2((loanPaidSim[id]||0)+ex); }
          l.noRoom=l.extra<l.wantExtra-0.009&&cap>l.extra+0.009;
        }
      }
      let save=0, inv=0, why="";
      const base=per.inc||0; const pk=ds(per.start);
      per.saveDone=done[pk+"|ahorro"]||0; per.invDone=done[pk+"|inversion"]||0;
      per.goalsDone=sv.goals.map(x=>({g:x.g,amt:done[pk+"|meta:"+x.g.id]||0})).filter(x=>x.amt>0);
      const goalsDoneTot=r2(per.goalsDone.reduce((a,x)=>a+x.amt,0)); let goalsAlloc=[];
      if(!opts.noFutures && base>0 && lines.every(l=>l.short<=0.009)){
        // lo que sobra después de tus pagos y de reservar lo que falte para el siguiente periodo
        // lo que ya apartaste hoy ya salió de tu cuenta: se suma para calcular igual que antes
        const sobrante=r2(Math.max(0,r2(avail-Math.max(0,nextNeed)))+per.saveDone+per.invDone+goalsDoneTot);
        // reparte un monto entre tus metas, más a la que más necesita por mes
        const distGoals=amt=>{ const pend=sv.goals.filter(x=>(goalSim[x.g.id]||0)<x.remaining-0.01); const res=[]; let left=amt;
          for(let pass=0;pass<2&&left>0.009&&pend.length;pass++){ const live=pend.filter(x=>(goalSim[x.g.id]||0)<x.remaining-0.01); const w=live.reduce((a,x)=>a+(x.monthly||1),0); if(!w) break; let used=0;
            live.forEach(x=>{ const room=r2(x.remaining-(goalSim[x.g.id]||0)); const take=Math.min(room,r2(left*(x.monthly||1)/w)); if(take>0.009){ goalSim[x.g.id]=r2((goalSim[x.g.id]||0)+take); used=r2(used+take); const ex=res.find(r=>r.g.id===x.g.id); if(ex) ex.amt=r2(ex.amt+take); else res.push({g:x.g,acc:x.acc,amt:take}); } });
            left=r2(left-used); }
          return {res,left}; };
        const hasGoals=sv.goals.some(x=>(goalSim[x.g.id]||0)<x.remaining-0.01);
        if(sv.mode==="fijo"){ save=sv.fundStop?0:Math.min(r2(base*sv.savePct),sobrante); inv=sv.invStop?0:Math.min(r2(base*sv.invPct),r2(sobrante-save));
          if(hasGoals){ const d=distGoals(Math.min(r2(base*sv.goalPct),Math.max(0,r2(sobrante-save-inv)))); goalsAlloc=d.res; }
          why=`${Math.round(sv.savePct*100)}% y ${Math.round(sv.invPct*100)}% de este ingreso`; }
        else {
          const days=daysBetween(per.start,per.end)+1;
          const dia=sv.spendMonthly!=null?r2(sv.spendMonthly*days/30):r2(base*0.35);
          const libre=r2(sobrante-dia);
          let total=libre>0?Math.max(r2(base*0.05),r2(libre*0.6)):r2(base*0.03);
          total=Math.max(0,Math.min(total,sobrante));
          const needFund=fundSim<sv.fundTarget;
          let sh=needFund?(hasGoals?[0.45,0.40,0.15]:[0.7,0,0.3]):(hasGoals?[0.1,0.6,0.3]:[0.3,0,0.7]);
          if(sv.fundStop) sh[0]=0; if(sv.invStop) sh[2]=0; if(!hasGoals) sh[1]=0;
          const shs=sh[0]+sh[1]+sh[2];
          if(shs<=0){ total=0; sh=[0,0,0]; } else sh=sh.map(x=>x/shs);
          save=r2(total*sh[0]); let gAmt=r2(total*sh[1]); inv=r2(total*sh[2]);
          if(gAmt>0){ const d=distGoals(gAmt); goalsAlloc=d.res; if(d.left>0.009){ if(!sv.fundStop) save=r2(save+d.left); else if(!sv.invStop) inv=r2(inv+d.left); } }
          why=shs<=0?"todo está marcado como completo; lo que sobra se queda para ti":libre>0?(hasGoals?"primero tus metas y tu fondo":sv.fundStop?"tu fondo está marcado como completo":needFund?"tu fondo de ahorro aún no llega a su meta":"tu fondo de ahorro ya está completo; más a inversión"):"este periodo sobra poco, se aparta un mínimo";
        }
        // lo que ya apartaste este día no se vuelve a pedir
        if(per.saveDone) save=0; if(per.invDone) inv=0;
        goalsAlloc=goalsAlloc.filter(x=>!per.goalsDone.some(d=>d.g.id===x.g.id));
        fundSim=r2(fundSim+save);
      }
      // lo de prioridad se suma a lo que apartas este periodo
      const priTot=r2(pri.save+pri.inv+pri.goals.reduce((a,x)=>a+x.amt,0));
      if(priTot>0.009){ avail=r2(avail+priTot); save=r2(save+pri.save); inv=r2(inv+pri.inv); fundSim=r2(fundSim+pri.save);
        pri.goals.forEach(x=>{ const ex=goalsAlloc.find(y=>y.g.id===x.g.id); if(ex) ex.amt=r2(ex.amt+x.amt); else goalsAlloc.push({...x}); });
        if(!why) why="prioridad: algo en cada pago para lo que marcaste como prioridad"; per.pri=pri; }
      per.saveWhy=why; per.fund=fundSim;
      per.goals=goalsAlloc; per.goalTot=r2(goalsAlloc.reduce((a,x)=>a+x.amt,0));
      avail=r2(avail-save-inv-per.goalTot);
      // lo que normalmente gastas en estos días (súper, comida, transporte…) se usa durante el periodo; solo lo que sobra pasa al siguiente
      const daysP=daysBetween(per.start,per.end)+1; const diaP=sv.spendMonthly!=null?r2(sv.spendMonthly*daysP/30):r2((per.inc||0)*0.35);
      const spendP=r2(Math.max(0,Math.min(avail,diaP)));
      per.lines=lines.sort((a,b)=>(a.o.carried?0:1)-(b.o.carried?0:1)||a.o.date-b.o.date); per.save=save; per.inv=inv; per.left=avail; per.dia=diaP; per.spend=spendP; per.days=daysP; carry=r2(avail-spendP);
    });
    const ev=[];
    periods.forEach(per=>{ ev.push({d:per.start,v:per.income}); if(per.save||per.inv||per.goalTot) ev.push({d:per.start,v:-(per.save+per.inv+(per.goalTot||0))}); per.lines.forEach(l=>ev.push({d:l.o.date,v:-l.pay}));
      if(per.spend>0.009&&per.days>0){ const each=per.spend/per.days; for(let k=0;k<per.days;k++) ev.push({d:addDays(per.start,k),v:-each}); } });
    ev.sort((a,b)=>a.d-b.d);
    const daily=[]; let bal=0, j=0;
    for(let d=new Date(t); d<=end; d=addDays(d,1)){ while(j<ev.length && ev[j].d<=d){ bal=r2(bal+ev[j].v); j++; } daily.push({d:new Date(d),bal}); }
    return {periods,daily,totalShort,totalInt,saveTotal:r2(periods.reduce((s,p)=>s+p.save,0)),invTotal:r2(periods.reduce((s,p)=>s+(p.inv||0),0)),goalTotal:r2(periods.reduce((s,p)=>s+(p.goalTot||0),0)),sv};
  };
  // 1ª pasada: cada tarjeta se paga en su fecha límite
  let res=simulate();
  // fecha conveniente: entre el día después del corte y la fecha límite, el primer día (hoy o día de sueldo)
  // en que puedes pagarla completa sin quedarte corto para tus otros pagos
  const bal=res.daily.map(x=>x.bal); const idx=d=>Math.max(0,Math.min(bal.length-1,daysBetween(t,d)));
  const incDates=[...new Set(incomes.map(i=>+i.date))].map(x=>new Date(x));
  cardObl.slice().sort((a,b)=>a.due-b.due).forEach(o=>{
    const ws0=addDays(o.cut,1); const ws=ws0>t?ws0:new Date(t); const last=addDays(o.due,-1);
    o.window={from:ws,to:o.due};
    if(o.amount<=0.009||last<ws){ o.payOn=o.due; o.why=last<ws?"vence muy pronto":""; return; }
    const cands=[ws,...incDates.filter(d=>d>ws&&d<=last)];
    let pick=null;
    for(const d of cands){ let ok=true; for(let k=idx(d);k<idx(o.due);k++){ if(bal[k]<o.amount-0.009){ ok=false; break; } } if(ok){ pick=d; break; } }
    if(pick){ for(let k=idx(pick);k<idx(o.due);k++) bal[k]=r2(bal[k]-o.amount); o.payOn=pick;
      o.why=+pick===+ws?(ws0>t?"en cuanto sale tu estado de cuenta":"ya tienes el dinero"):"cuando te llegue tu sueldo"; }
    else { o.payOn=o.due; o.why="no te alcanza antes; paga a más tardar ese día"; }
    o.date=o.payOn;
  });
  // 2ª pasada con las fechas recomendadas
  res=simulate();
  const incomeTotal=incomes.reduce((s,i)=>s+i.amount,0);
  const oblTotal=obligations.reduce((s,o)=>s+o.amount,0);
  return (planCache[key]={...res,incomeTotal,oblTotal,end,avail0,cardObl,hasIncome:incomes.length>0});
}

/* ================= avisos ================= */
function spendPace(){
  const t=today(); const day=t.getDate(); if(day<5) return null;
  const sum=a=>r2(a.reduce((x,e)=>x+(+e.amount||0),0));
  const key=ds(t).slice(0,7);
  const cur=sum(all("exp").filter(e=>e.date.slice(0,7)===key&&e.date<=ds(t)&&!(+e.msi>1)));
  const prev=[1,2,3].map(k=>{ const d=new Date(t.getFullYear(),t.getMonth()-k,1); const kk=ds(d).slice(0,7); return sum(all("exp").filter(e=>e.date.slice(0,7)===kk&&!(+e.msi>1))); }).filter(v=>v>0);
  if(!prev.length) return null;
  const avg=prev.reduce((a,b)=>a+b,0)/prev.length; const expected=r2(avg*day/dim(t.getFullYear(),t.getMonth()));
  if(expected<=0) return null; const ratio=cur/expected;
  if(ratio>=1.2) return {lvl:"warn",key:"pace-hi-"+key,title:`Vas gastando ${Math.round((ratio-1)*100)}% más de lo normal`,text:`Llevas ${money(cur)} este mes; a estas alturas sueles llevar ${money(expected)}.`,to:"gastos"};
  if(ratio<=0.75) return {lvl:"good",key:"pace-lo-"+key,title:`Vas gastando ${Math.round((1-ratio)*100)}% menos de lo normal`,text:`Llevas ${money(cur)}; sueles llevar ${money(expected)}. ¡Vas bien!`,to:"gastos"};
  return null;
}
function buildAlerts(){
  if(!S.loaded||S.mode==="signin") return [];
  const t=today(), d3=addDays(t,3); const out=[];
  const when=d=>{ const n=daysBetween(t,d); return n<0?`(venció el ${fDateS(ds(d))})`:n===0?"hoy":n===1?"mañana":`en ${n} días (${fDateS(ds(d))})`; };
  const lv=d=>{ const n=daysBetween(t,d); return n<=1?"high":"mid"; };
  try{
    recommendFutures().forEach(r=>{ const pk=r.pick; if(!pk) return; const n=daysBetween(t,pk.date); if(n<=1) out.push({lvl:n<=0?"high":"mid",key:"fut-"+r.f.id+"-"+ds(pk.date),title:`${n<=0?"Hoy":"Mañana"}: compra ${r.f.name}`,text:`${money(r.f.amount)} ${futMethod(pk)}. Cuando la hagas, toca “Ya lo compré”.`,to:"futuros"}); });
    all("flow").filter(f=>f.type==="fijo"&&f.active!==false).forEach(f=>{ const o=occurrences(f,t,d3)[0]; if(o) out.push({lvl:lv(o.date),key:"fijo-"+f.id+"-"+ds(o.date),title:`Paga ${f.name} ${when(o.date)}`,text:`${money(o.amount)} · pago fijo`,to:"plan"}); });
    all("loan").forEach(l=>{ const st=loanState(l); if(!st.next) return; if(daysBetween(t,st.next.date)<=3) out.push({lvl:lv(st.next.date),key:"loan-"+l.id+"-"+st.next.j,title:`Pago de ${l.name} ${when(st.next.date)}`,text:`${money(st.next.amt)} · pago ${st.next.j} de ${st.n}${get(l.payCardId)?` · con ${get(l.payCardId).name}`:""}${(()=>{ const sg=loanSuggest(l); return sg&&sg.extra>0.009?` · si puedes, paga ${money(sg.pay)}`:""; })()}`,to:"creditos"}); });
    const plan=buildPlan();
    (plan.cardObl||[]).forEach(o=>{ if(o.amount<=0.009||o.carried) return; const nDue=daysBetween(t,o.due), nPay=daysBetween(t,o.payOn||o.due);
      if(nDue>=0&&nDue<=3) out.push({lvl:lv(o.due),key:"card-"+o.card.id+"-"+ds(o.due),title:`${o.name} vence ${when(o.due)}`,text:`Pago total ${money(o.amount)}. Si ya lo pagaste, toca “Ya pagué el corte”.`,to:"tarjetas"});
      else if(nPay===0) out.push({lvl:"mid",key:"cardpay-"+o.card.id+"-"+ds(o.due),title:`Hoy te conviene pagar ${o.name}`,text:`Pago total ${money(o.amount)} · vence el ${fDateS(ds(o.due))}`,to:"tarjetas"}); });
    nextIncomes(1).filter(i=>+i.date===+t).forEach(i=>{ const p0=plan.periods[0]; out.push({lvl:"info",key:"inc-"+i.flow.id+"-"+ds(t),title:`Hoy te llega ${i.flow.name}`,text:`${money(i.amount)} · cuando te llegue, toca aquí para registrarlo${p0&&(p0.save||p0.inv)?` · aparta ${money(p0.save)} a tu fondo de ahorro y ${money(p0.inv)} a inversión`:""}`,to:`inc:${i.flow.id}:${ds(t)}`}); });
  }catch(e){ console.error(e); }
  subsActive().forEach(sb=>{ const o=subOcc(sb,t,addDays(t,1))[0]; if(!o) return; const k=daysBetween(t,o.date); const c=get(sb.cardId); const done=k===0&&(sb.lastGenerated||"")>=todayS();
    out.push({lvl:k===0&&!done?"mid":"info",key:"sub-"+sb.id+"-"+ds(o.date),title:`${k===0?"Hoy":"Mañana"} se cobra ${sb.name}`,text:`${money(+sb.amount||0)} en ${c?c.name:"efectivo"}${done?" · ya quedó registrado como gasto":c&&c.type!=="credito"&&!isVales(c)?` · ten saldo en ${c.name}`:""}`,to:"gastos"}); });
  all("card").filter(isVales).forEach(c=>{ const n=valesNext(c); if(n&&daysBetween(t,n.date)<=0) out.push({lvl:"info",key:"vales-"+c.id+"-"+ds(n.date),title:`Hoy te llegan tus vales de ${c.name}`,text:`${money(n.amount)}. Cuando te lleguen, toca “Ya me llegó la recarga”.`,to:"tarjetas"}); });
  const pace=spendPace(); if(pace) out.push(pace);
  if(!all("exp").some(e=>e.date===todayS())) out.push({lvl:"info",key:"log-"+todayS(),title:"¿Ya registraste tus gastos de hoy?",text:"Anótalos para que tu plan esté al día.",to:"newExp"});
  const order={high:0,mid:1,warn:1,info:2,good:3};
  return out.sort((a,b)=>order[a.lvl]-order[b.lvl]);
}
function buildReminders(){
  const t=today(), end=addDays(t,21); const out=[];
  const add=(d,title,body,key,hash)=>{ if(d>=t&&d<=end) out.push({on:ds(d),title,body,key,hash:hash||"#resumen"}); };
  try{
    recommendFutures().forEach(r=>{ const pk=r.pick; if(!pk) return; const m=futMethod(pk);
      add(addDays(pk.date,-1),`Mañana: compra ${r.f.name}`,`${money(r.f.amount)} ${m}`,`fut1-${r.f.id}`,"#futuros");
      add(pk.date,`Hoy: compra ${r.f.name}`,`${money(r.f.amount)} ${m}. Cuando la hagas, márcala en la app.`,`fut0-${r.f.id}`,"#futuros"); });
    all("flow").filter(f=>f.type==="fijo"&&f.active!==false).forEach(f=>occurrences(f,t,addDays(end,2)).forEach(o=>{
      add(addDays(o.date,-2),`Paga ${f.name} en 2 días`,`${money(o.amount)} · vence el ${fDateS(ds(o.date))}`,`fijo2-${f.id}-${ds(o.date)}`,"#plan");
      add(o.date,`Hoy pagas ${f.name}`,`${money(o.amount)} · pago fijo`,`fijo0-${f.id}-${ds(o.date)}`,"#plan"); }));
    all("loan").forEach(l=>{ const st=loanState(l); for(let j=st.done+1;j<=st.n;j++){ const d=st.dueOf(j); if(d>addDays(end,2)) break; const a=j===st.done+1?st.next.amt:st.amtOf(j);
      add(addDays(d,-2),`Pago de ${l.name} en 2 días`,`${money(a)} · pago ${j} de ${st.n}${get(l.payCardId)?` · con ${get(l.payCardId).name}`:""}`,`loan2-${l.id}-${j}`,"#creditos");
      add(d,`Hoy pagas ${l.name}`,`${money(a)} · pago ${j} de ${st.n}`,`loan0-${l.id}-${j}`,"#creditos"); } });
    (buildPlan().cardObl||[]).forEach(o=>{ if(o.amount<=0.009) return;
      add(addDays(o.due,-3),`${o.name} vence en 3 días`,`Pago total ${money(o.amount)} · fecha límite ${fDateS(ds(o.due))}`,`card3-${o.card.id}-${ds(o.due)}`,"#tarjetas");
      add(o.due,`Hoy vence ${o.name}`,`Pago total ${money(o.amount)}. Si ya lo pagaste, márcalo en la app.`,`card0-${o.card.id}-${ds(o.due)}`,"#tarjetas");
      if(o.payOn&&+o.payOn<+addDays(o.due,-3)) add(o.payOn,`Hoy te conviene pagar ${o.name}`,`Pago total ${money(o.amount)} · vence el ${fDateS(ds(o.due))}`,`cardpay-${o.card.id}-${ds(o.due)}`,"#tarjetas"); });
    all("card").filter(isVales).forEach(c=>{ const r=c.recarga||{}; if(!(+r.amount>0)||!r.next) return; occurrences({freq:r.freq||"mensual",day:pd(r.next).getDate(),date:r.next,amount:+r.amount},t,end).forEach(o=>add(o.date,`Hoy te llegan tus vales de ${c.name}`,`${money(+r.amount)} · regístralos en la app`,`vales-${c.id}-${ds(o.date)}`,"#tarjetas")); });
    subsActive().forEach(sb=>{ const c=get(sb.cardId); subOcc(sb,t,addDays(end,1)).forEach(o=>add(addDays(o.date,-1),`Mañana se cobra ${sb.name}`,`${money(+sb.amount||0)} en ${c?c.name:"efectivo"}${c&&c.type!=="credito"&&!isVales(c)?" · que tengas saldo":""}`,`sub1-${sb.id}-${ds(o.date)}`,"#gastos")); });
    nextIncomes(21).forEach(i=>add(i.date,`Hoy te llega ${i.flow.name}`,`${money(i.amount)} · abre la app para apartar a tus fondos`,`inc-${i.flow.id}-${ds(i.date)}`,"#plan"));
  }catch(e){ console.error(e); }
  return out.sort((a,b)=>a.on.localeCompare(b.on));
}
let remTimer=null, lastRemJson="";
function scheduleRemindersSync(){ if(S.mode!=="fb"||!S.loaded) return; clearTimeout(remTimer); remTimer=setTimeout(syncReminders,4000); }
async function syncReminders(){
  try{
    if(!all("pushtoken").length) return;
    const list=buildReminders(); const json=JSON.stringify(list);
    const cur=S.items.get("reminders"); if(json===lastRemJson||(cur&&JSON.stringify(cur.list)===json)){ lastRemJson=json; return; }
    lastRemJson=json;
    await FB.setDoc(FB.doc(FB.db,"users",S.uid,"items","reminders"),{kind:"reminders",list,tz:"America/Mexico_City",updatedAt:Date.now()});
  }catch(e){ console.error(e); }
}
// clave pública de notificaciones web (Firebase → Cloud Messaging → Web Push)
const VAPID_KEY="BBAeJ9V9CTbcTl3AYxrgkdhqwP3SM7l55cJ-TdnDuH2WG11sF5ROXub4S5ZGS7Ys59P5e-ZbdM8_HqGssgGNYBQ";
function hashStr(x){ let h=0; for(let i=0;i<x.length;i++){ h=(h*31+x.charCodeAt(i))|0; } return (h>>>0).toString(36); }
async function enablePush(){
  if(S.mode!=="fb"){ toast("Primero inicia sesión con Google"); return; }
  if(!VAPID_KEY){ toast("Falta configurar la clave de notificaciones"); return enableNotifications(); }
  if(!("Notification" in window)||!("serviceWorker" in navigator)){ toast(/iPhone|iPad/.test(navigator.userAgent)?"En iPhone primero agrega la app a tu pantalla de inicio y ábrela desde ahí":"Este navegador no permite notificaciones"); return; }
  try{
    const M=await import(SDK+"firebase-messaging.js"); const ok=await M.isSupported(); if(!ok){ toast("Este navegador no permite notificaciones con la app cerrada"); return enableNotifications(); }
    const perm=await Notification.requestPermission(); if(perm!=="granted"){ toast("No se activaron las notificaciones"); return; }
    const reg=await navigator.serviceWorker.register("sw.js"); swReg=reg; await navigator.serviceWorker.ready;
    const token=await M.getToken(M.getMessaging(FB.auth.app),{vapidKey:VAPID_KEY,serviceWorkerRegistration:reg});
    if(!token){ toast("No se pudo registrar este dispositivo"); return; }
    await FB.setDoc(FB.doc(FB.db,"users",S.uid,"items","push-"+hashStr(token)),{kind:"pushtoken",app:"planner",token,device:(navigator.userAgent||"").slice(0,140),createdAt:Date.now()});
    try{ localStorage.setItem("mc-push",token); }catch(e){}
    lastRemJson=""; setTimeout(syncReminders,1500);
    toast("¡Listo! Te llegarán notificaciones aunque la app esté cerrada");
    if($("#dlg").open) openAlerts();
  }catch(e){ console.error(e); toast("No se pudieron activar: "+(e.code||e.message||"error")); }
}
function pushOnThisDevice(){ try{ const t=localStorage.getItem("mc-push"); return !!t&&all("pushtoken").some(x=>x.token===t); }catch(e){ return false; } }
async function testNotification(){
  try{ const reg=swReg||await navigator.serviceWorker.register("sw.js"); await reg.showNotification("Life Planner",{body:"Así se verán tus recordatorios.",icon:"icon-192.png"}); }catch(e){ toast("No se pudo mostrar la prueba"); }
}
let lastAlerts=[];
function updateBell(){
  lastAlerts=buildAlerts(); const n=lastAlerts.filter(a=>a.lvl==="high"||a.lvl==="mid"||a.lvl==="warn").length;
  $$(".btnBell .badge").forEach(b=>{ b.hidden=!n; b.textContent=n>9?"9+":String(n); });
  maybeNotify(lastAlerts);
}
const ALERT_COLOR={high:"var(--bad)",mid:"var(--warn)",warn:"var(--warn)",info:"var(--accent)",good:"var(--good)"};
function alertsHtml(list){
  if(!list.length) return `<div class="empty" style="padding:16px">No tienes avisos por ahora.</div>`;
  return `<div class="list">${list.map(a=>`<div class="item" data-act="goAlert" data-to="${a.to}"><span class="dot" style="background:${ALERT_COLOR[a.lvl]};width:10px;height:10px"></span><div class="main"><div class="title" style="white-space:normal">${esc(a.title)}</div><div class="small muted">${esc(a.text)}</div></div></div>`).join("")}</div>`;
}
function openAlerts(){

  const list=buildAlerts();
  const perm=("Notification" in window)?Notification.permission:"unsupported";
  const pushed=pushOnThisDevice();
  const ios=/iPhone|iPad/.test(navigator.userAgent);
  const pushBox=pushed?`<div class="note good small"><b>Notificaciones activadas en este dispositivo.</b> Te llegan aunque la app esté cerrada: los avisos del día a las 9:00 y, si no registraste gastos, un recordatorio a las 20:00. <button class="btn sm" id="nTest" style="margin-left:6px">Probar</button></div>`
    : onGithub()?`<div class="note small">Para recibir notificaciones con la app cerrada, abre la app desde <b>${APP_HOME}</b>${ios?" y agrégala a tu pantalla de inicio (Compartir → Agregar a inicio)":""}.</div>`
    : (ios&&!isStandalone())?`<div class="note small">En iPhone, primero agrega la app a tu pantalla de inicio (Compartir → <b>Agregar a inicio</b>), ábrela desde el ícono y vuelve aquí para activar las notificaciones.</div>`
    : `<div class="note small"><button class="btn sm pri" id="nPush">Activar notificaciones</button><div style="margin-top:6px">Te llegan aunque la app esté cerrada: compras de hoy y mañana, pagos fijos, créditos y tarjetas antes de su fecha, tu día de sueldo y un recordatorio en la noche si no registraste gastos.</div></div>`;
  openDialog("Avisos",`${alertsHtml(list)}${pushBox}
    <div class="note small" ${pushed||!onGithub()&&!(ios&&!isStandalone())?"hidden":""}>${perm==="granted"?"Las notificaciones están activadas en este dispositivo: te llegan cuando abres la app o la tienes abierta.":perm==="unsupported"?"Este navegador no permite notificaciones. En iPhone solo funcionan si la app está instalada en tu pantalla de inicio.":`<button class="btn sm pri" id="nEnable">Activar notificaciones en este dispositivo</button>`}</div>`);
  $("#nEnable") && ($("#nEnable").onclick=enableNotifications);
  $("#nPush") && ($("#nPush").onclick=enablePush);
  $("#nTest") && ($("#nTest").onclick=testNotification);
}
let swReg=null;
async function enableNotifications(){
  if(!("Notification" in window)){ toast("Este navegador no permite notificaciones"); return; }
  try{ if("serviceWorker" in navigator&&location.protocol==="https:") swReg=await navigator.serviceWorker.register("sw.js"); }catch(e){}
  const r=await Notification.requestPermission();
  if(r==="granted"){ try{ localStorage.removeItem("mc-notified"); }catch(e){} toast("Notificaciones activadas"); maybeNotify(buildAlerts(),true); }
  else toast("No se activaron las notificaciones");
  if($("#dlg").open) openAlerts();
}
async function maybeNotify(list,force){
  if(!("Notification" in window)||Notification.permission!=="granted") return;
  if(pushOnThisDevice()) return;
  let sent={}; try{ sent=JSON.parse(localStorage.getItem("mc-notified")||"{}"); }catch(e){}
  const today_=todayS(); Object.keys(sent).forEach(k=>{ if(sent[k]<today_) delete sent[k]; });
  const fresh=list.filter(a=>a.lvl!=="good"&&!sent[a.key]);
  if(!fresh.length) return;
  try{
    if(!swReg&&"serviceWorker" in navigator&&location.protocol==="https:") swReg=await navigator.serviceWorker.register("sw.js");
    const show=(title,body,tag)=>swReg?swReg.showNotification(title,{body,tag,icon:"icon-192.png",badge:"icon-192.png",data:{url:location.href.split("#")[0]+"#dinero"}}):new Notification(title,{body,tag,icon:"icon-192.png"});
    if(fresh.length===1) await show(fresh[0].title,fresh[0].text,fresh[0].key);
    else await show(`Dinero: ${fresh.length} avisos`,fresh.slice(0,3).map(a=>"• "+a.title).join("\n"),"resumen-"+today_);
    fresh.forEach(a=>sent[a.key]=today_); localStorage.setItem("mc-notified",JSON.stringify(sent));
  }catch(e){ console.error(e); }
}
setInterval(()=>{ try{ updateBell(); }catch(e){} },30*60*1000);

/* ================= render ================= */
let view="resumen";
const charts={};
function killCharts(){ Object.keys(charts).forEach(k=>{ try{charts[k].destroy();}catch(e){} delete charts[k]; }); }
let rq=false;
function scheduleRender(){ if(rq) return; rq=true; requestAnimationFrame(()=>{ rq=false; render(); }); }
const resetCaches=()=>{ cacheState.clear(); recoCache=null; delete planCache.base; delete planCache.full; };
const visible=()=>!host.hidden&&!!host.offsetParent;
export function render(){
  if(!visible()){   // Estás en otra sección: no se dibuja, pero se registran suscripciones y se preparan los avisos.
    resetCaches(); if(S.loaded){ if(!subGenBusy&&all("sub").length) genSubs(); try{ updateBell(); }catch(e){ console.error(e); } scheduleRemindersSync(); }
    killCharts(); onChange(); return;
  }
  if(S.items.get("settings")?.tema && S.items.get("settings").tema!==(host.dataset.tema||"suave")) applyTema(S.items.get("settings").tema);
  resetCaches();
  if(S.loaded&&!subGenBusy&&all("sub").length) genSubs();
  const v=location.hash.replace(/^#dinero-?/,"")||"resumen";
  view=["resumen","tarjetas","gastos","pagos","creditos","futuros","plan","ahorros"].includes(v)?v:"resumen";
  const PARENT={pagos:"tarjetas",futuros:"plan"};
  $$(".navlinks a").forEach(a=>a.classList.toggle("on",a.dataset.v===(PARENT[view]||view)));
  const tab=$(".navlinks a.on"); if(tab) tab.parentElement.scrollLeft=tab.offsetLeft-tab.parentElement.offsetLeft-60;

  killCharts();
  const app=$("#app");
  if(!S.loaded){ app.innerHTML=`<div class="panel empty"><b>Cargando tus datos…</b><span>Tus tarjetas, gastos y ahorros aparecerán aquí.</span></div>`; return; }
  const fn={resumen:vResumen,tarjetas:vTarjetas,gastos:vGastos,pagos:vPagos,creditos:vCreditos,futuros:vFuturos,plan:vPlan,ahorros:vAhorros}[view];
  const SUB={tarjetas:[["tarjetas","Mis tarjetas"],["pagos","Pagos y MSI"]],pagos:[["tarjetas","Mis tarjetas"],["pagos","Pagos y MSI"]],plan:[["plan","Plan de pagos"],["futuros","Compras futuras"]],futuros:[["plan","Plan de pagos"],["futuros","Compras futuras"]]};
  const sub=SUB[view]?`<div class="subtabs">${SUB[view].map(([k,l])=>`<a href="#dinero-${k}" class="${k===view?"on":""}">${l}</a>`).join("")}</div>`:"";
  app.innerHTML=`<section class="view">${sub}${fn()}</section>`;
  if(!window.Chart&&!chartFail){ loadChart(); } else if(!window.Chart){ $$("#app canvas").forEach(c=>{ c.parentElement.innerHTML=`<div class="empty">No se pudo cargar la gráfica. Revisa tu conexión y recarga.</div>`; }); }
  decorateKpis();
  try{ updateBell(); }catch(e){ console.error(e); }
  scheduleRemindersSync();
  try{ afterRender[view] && afterRender[view](); }catch(e){ if(window.Chart||chartFail) console.error(e); /* si no, la gráfica aún se está cargando y se vuelve a dibujar */ }
}
const afterRender={};
let chartP=null, chartFail=false;
function loadChart(){ chartP=chartP||new Promise(res=>{ const e=document.createElement("script"); e.src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"; e.onload=()=>res(); e.onerror=()=>{ chartFail=true; res(); }; document.head.appendChild(e); }).then(()=>{ if(visible()) render(); }); }
const TEMAS=[["suave","Planner","#bfd0e6","#1f1713"],["indigo","Índigo","#4f5ff0","#171a33"],["violeta","Violeta","#7c3aed","#1f1336"],["rosa","Rosa","#db2777","#2a1124"],["coral","Coral","#e5533d","#2a1714"],["oceano","Océano","#0284c7","#0c1d2e"],["ambar","Ámbar","#c2780a","#1d1a16"],["grafito","Grafito","#334155","#111318"]];
function applyTema(t){
  if(t==="medianoche") t="suave";
  const ok=TEMAS.find(x=>x[0]===t)?t:"suave";
  if(ok==="suave") host.removeAttribute("data-tema"); else host.setAttribute("data-tema",ok);
  try{ localStorage.setItem("mc-tema",ok); }catch(e){}
  return ok;
}
try{ applyTema(localStorage.getItem("mc-tema")||"suave"); }catch(e){}
const KPI_ICONS=[
  [/deuda|debes|falta pagar|te falta/i,'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/>',"#d23f35"],
  [/disponible|crédito/i,'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',"#2b59ff"],
  [/gastado|por pagar/i,'<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',"#b86e00"],
  [/meses|mensual|pagas al mes|pagos/i,'<rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 10h18"/>',"#3b6fd8"],
  [/ahorr|apartado|metas|para ahorro/i,'<path d="M19 9.5c.6.6 1 1.4 1 2.5h1.5v3H19a6 6 0 0 1-2 2V20h-3v-2h-4v2H7v-3c-1.7-1.2-3-3-3-5.5C4 7.5 7.5 6 11 6h3l3-2v3.5c.8.5 1.5 1.2 2 2Z"/>',"#7c5cd6"],
  [/rendimiento|entra/i,'<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',"#16935a"],
  [/próximo|límite/i,'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',"#b86e00"]];
function decorateKpis(){
  $$("#app .panel.kpi .lbl").forEach(l=>{ if(l.querySelector(".ico")) return; const t=l.textContent; const m=KPI_ICONS.find(k=>k[0].test(t)); if(!m) return;
    l.insertAdjacentHTML("afterbegin",`<span class="ico" style="background:${m[2]}1f;color:${m[2]}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${m[1]}</svg></span>`); });
}

function emptyAll(){
  return `<div class="panel empty">
    <b>Empieza registrando tus tarjetas</b>
    <span>Agrega tus tarjetas de crédito y débito con su fecha de corte y de pago. Luego anota tus gastos (con foto del ticket), compras a meses sin intereses, pagos e ingresos.</span>
    <div class="row" style="justify-content:center">
      <button class="btn pri" data-act="newCard">＋ Agregar tarjeta</button>
      <button class="btn" data-act="loadSample">Ver con datos de ejemplo</button>
    </div>
  </div>`;
}

/* ---------- Resumen ---------- */
function monthSpend(key){ return all("exp").filter(e=>monthKey(e.date)===key).reduce((s,e)=>s+(+e.amount||0),0); }
function vResumen(){
  const cards=all("card");
  if(!cards.length && !all("exp").length && !all("loan").length) return emptyAll();
  const credit=cards.filter(c=>c.type==="credito").map(cardState);
  const debt=credit.reduce((s,c)=>s+c.debt,0), lim=credit.reduce((s,c)=>s+c.limit,0);
  const msiOut=credit.reduce((s,c)=>s+c.msiOut,0);
  const mk=todayS().slice(0,7);
  const prev=(()=>{const d=today(); d.setDate(1); d.setMonth(d.getMonth()-1); return ds(d).slice(0,7);})();
  const ms=monthSpend(mk), mp=monthSpend(prev);
  const saved=all("goal").reduce((s,g)=>s+(+g.saved||0),0);
  const upcoming=credit.filter(c=>c.payTotal>0).sort((a,b)=>a.nextPay-b.nextPay);
  const nx=upcoming[0];
  const plan=buildPlan();
  const msiMonth=credit.reduce((s,c)=>s+c.plans.filter(p=>p.paid<p.total-0.009).reduce((x,p)=>x+p.cuota,0),0);
  const dlt = mp? (ms-mp)/mp : 0;
  const lsts=all("loan").map(loanState), loanRem=lsts.reduce((s,x)=>s+x.remaining,0);
  const lnx=lsts.filter(x=>x.next&&(x.overdue||x.daysToNext<=10)).sort((a,b)=>a.next.date-b.next.date)[0];
  const accTot=all("account").reduce((s,a)=>s+(+a.balance||0),0);
  const owe=r2(debt+loanRem);
  const t0=today(), mEnd=new Date(t0.getFullYear(),t0.getMonth()+1,0);
  const monthLines=plan.periods.flatMap(p=>p.lines).filter(l=>!l.o.carried&&l.o.kind!=="compra"&&(l.o.due||l.o.date)<=mEnd).map(l=>({date:l.o.date,due:l.o.due,name:l.o.kind==="tarjeta"?"Tarjeta "+l.o.name:l.o.kind==="futuro"?l.o.name+" (planeada)":l.o.name,amt:r2(l.o.full||(l.o.kind==="prestamo"?Math.max(l.o.amount,l.pay):l.o.amount)),kind:l.o.kind,futs:l.o.futs,subs:l.o.subs,method:l.o.kind==="futuro"?futMethod(l.o.pick):l.o.kind==="sub"?(l.o.subCard?"en "+l.o.subCard.name:"en efectivo"):""})).filter(x=>x.amt>0.009).sort((a,b)=>a.date-b.date);
  const monthTot=r2(monthLines.reduce((s,x)=>s+x.amt,0));
  const incMonth=nextIncomes(45).filter(i=>i.date<=mEnd); const incTot=r2(incMonth.reduce((s,i)=>s+i.amount,0));
  const nextInc=nextIncomes(45)[0];
  const cashNow=cashAvailable().total; const left=r2(cashNow+incTot-monthTot);
  const mesN=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][t0.getMonth()];
  const kindTxt={tarjeta:"pago total (saldo + MSI del mes)",prestamo:"pago fijo · crédito",fijo:"pago fijo",futuro:"compra planeada",sub:"suscripción"};
  const al=buildAlerts(); const alTop=al.filter(a=>a.lvl!=="info"||a.key.startsWith("inc-")).slice(0,3);
  return `
  ${al.length?`<button type="button" class="alertstrip" data-act="openAlerts">${'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>'}<div><b>${al.length} aviso${al.length===1?"":"s"}</b><span>${esc((alTop[0]||al[0]).title)}${al.length>1?` y ${al.length-1} más`:""}</span></div><span class="chev">›</span></button>`:""}
  <section class="hero soft">
    <div class="eyebrow">Te falta pagar en ${mesN}</div>
    <div class="big">${money(monthTot)}</div>
    <div class="sub2" style="margin-top:4px;font-size:13.5px">${monthLines.length?`${monthLines.length} pago(s) de hoy al ${mEnd.getDate()} de ${mesN}${monthLines[0]?` · el siguiente: ${esc(monthLines[0].name)} el ${fDateS(ds(monthLines[0].date))}`:""}`:`No tienes pagos pendientes lo que queda del mes`}</div>
    ${monthTot>0?`<div class="meter" title="Cuánto cubres con tu dinero y tus ingresos del mes"><i style="width:${Math.min(100,(cashNow+incTot)/monthTot*100)}%"></i></div><div class="sub2" style="font-size:12px;margin-top:6px">${cashNow+incTot>=monthTot?"Con tu dinero y tus ingresos cubres todo el mes":`Con tu dinero y tus ingresos cubres el ${Math.round((cashNow+incTot)/monthTot*100)}% del mes`}</div>`:""}
    <div class="row-stats">
      <div class="stat"><span>${nextInc?`Próximo sueldo · ${["dom","lun","mar","mié","jue","vie","sáb"][nextInc.date.getDay()]} ${fDateS(ds(nextInc.date))}`:"Tu sueldo"}</span><b>${nextInc?money(nextInc.amount):`<a href="#" data-act="newSalary">Agregar sueldo</a>`}</b></div>
      <button type="button" class="stat statbtn" data-act="cashEdit"><span>Tienes hoy</span><b>${money(cashNow)}</b><small>efectivo ${money(cashState().balance)} · editar</small></button>
      <div class="stat"><span>Te llega este mes</span><b>${money(incTot)}</b></div>
      <div class="stat"><span>Te quedaría</span><b style="color:${left<0?"var(--bad)":"#1F1F1F"}">${money(left)}</b></div>
    </div>
    ${monthLines.length?`<details class="mdetails"><summary>Ver los ${monthLines.length} pagos del mes</summary><div class="plist">${monthLines.map(x=>`<div class="pr"><div class="dt"><b>${x.date.getDate()}</b><span>${MES[x.date.getMonth()]}</span></div><div class="nm">${esc(x.name)}<small>${x.kind==="tarjeta"?`págala este día · vence ${fDateS(ds(x.due))}${x.futs&&x.futs.length?" · incluye compra planeada":""}${x.subs&&x.subs.length?` · incluye ${x.subs.length===1?"suscripción":x.subs.length+" suscripciones"}`:""}`:(kindTxt[x.kind]||"")+(x.method?" · "+esc(x.method):"")}</small></div><div class="am">${money(x.amt)}</div></div>`).join("")}</div></details>`:""}
    <div class="refreshline"><span>Actualizado ${(()=>{const d=new Date();return d.getHours()+":"+String(d.getMinutes()).padStart(2,"0");})()}</span><button type="button" class="btn sm btnRefresh2">↻ Actualizar</button></div>
  </section>
  ${!all("flow").some(f=>f.type==="ingreso")?`<div class="note acc"><b>Agrega tu sueldo una sola vez.</b> Dime cuánto te pagan, cada cuándo y la fecha de tu último pago; la app calcula sola tus siguientes pagos y los usa para planear. <a href="#" data-act="newSalary">Agregar sueldo</a></div>`:""}
  <div class="grid g-kpi">
    <div class="panel kpi"><span class="lbl">Deuda en tarjetas</span><span class="val num">${money(debt)}</span><span class="sub">${lim?Math.round(debt/lim*100)+"% de tu línea total":"Sin tarjetas de crédito"}</span></div>
    <div class="panel kpi"><span class="lbl">Gastado en ${MES[+mk.slice(5)-1]}</span><span class="val num">${money(ms)}</span><span class="sub">${mp?`<span class="chip ${dlt>0.05?"warn":"good"}">${dlt>=0?"+":""}${Math.round(dlt*100)}%</span> vs mes anterior`:"Primer mes registrado"}</span></div>
    <div class="panel kpi"><span class="lbl">Meses sin intereses</span><span class="val num">${money(msiOut)}</span><span class="sub">${money(msiMonth)} al mes en mensualidades</span></div>
    ${lsts.length?`<div class="panel kpi"><span class="lbl">Créditos y préstamos</span><span class="val num">${money(loanRem)}</span><span class="sub">${money(lsts.filter(x=>x.next).reduce((s,x)=>s+x.monthly,0))} al mes</span></div>`:""}
    ${all("account").length?`<div class="panel kpi"><span class="lbl">En apartados</span><span class="val num">${money(all("account").reduce((s,a)=>s+(+a.balance||0),0))}</span><span class="sub">${all("account").length} apartado(s)</span></div>`:`<div class="panel kpi"><span class="lbl">Ahorrado</span><span class="val num">${money(saved)}</span><span class="sub">${all("goal").length} meta(s)</span></div>`}
  </div>
  ${lnx?`<div class="note ${lnx.overdue?"bad":"warn"}"><b>Crédito:</b> ${esc(lnx.loan.name)} · pago ${lnx.next.j} de ${lnx.n} por <b class="num">${money(lnx.next.amt)}</b> ${lnx.overdue?`venció el <b>${fDate(ds(lnx.next.date))}</b>`:`vence el <b>${fDate(ds(lnx.next.date))}</b>`}. <a href="#dinero-creditos">Ver créditos</a></div>`:""}
  ${nx?`<div class="note ${nx.daysToPay<=3?"bad":nx.daysToPay<=7?"warn":"acc"}"><b>Próximo pago:</b> ${esc(nx.card.name)} vence el <b>${fDate(ds(nx.nextPay))}</b>${(()=>{ const co=(plan.cardObl||[]).find(o=>o.card.id===nx.card.id&&+o.due===+nx.nextPay); return co&&+co.payOn!==+co.due?`; te conviene pagarla el <b>${fDate(ds(co.payOn))}</b> (${esc(co.why)})`:""; })()} (${nx.daysToPay===0?"hoy":nx.daysToPay===1?"mañana":"en "+nx.daysToPay+" días"}). Paga el total: <b class="num">${money(nx.payTotal)}</b>${nx.msiDue>0?` (${money(Math.max(0,nx.rev))} de saldo + ${money(nx.msiDue)} de mensualidades del mes)`:""}. <a href="#dinero-plan">Ver plan de pagos</a></div>`:""}
  <section class="hero">
    <div class="eyebrow">Debes en total</div>
    <div class="big">${money(owe)}</div>
    <div style="color:var(--ink-muted);margin-top:4px;font-size:13.5px">${money(debt)} en tarjetas${lsts.length?` · ${money(loanRem)} en créditos`:""}</div>
    ${lim?`<div class="meter" title="Uso de tus tarjetas"><i style="width:${Math.min(100,debt/lim*100)}%"></i></div><div style="font-size:12px;margin-top:6px;color:var(--ink-muted)">Usas el ${Math.round(debt/lim*100)}% de tu línea de crédito</div>`:""}
    <div class="row-stats">
      <div class="stat"><span>Crédito disponible</span><b>${money(lim-debt)}</b></div>
      <div class="stat"><span>Gastado en ${MES[+mk.slice(5)-1]}</span><b>${money(ms)}</b></div>
      <div class="stat"><span>${all("account").length?"En apartados":"Ahorrado"}</span><b>${money(all("account").length?accTot:saved)}</b></div>
    </div>
  </section>
  ${plan.totalShort>0?`<div class="note bad">Con los ingresos que registraste te faltarían <b class="num">${money(plan.totalShort)}</b> en los próximos ${settings().horizon||60} días. <a href="#dinero-plan">Ver qué pagar primero</a></div>`:""}
  ${spendHistoryHtml()}
  <div class="grid g-2">
    <div class="panel"><div class="panel-h"><h3>¿En qué se va tu dinero?</h3>
      <select id="catRange" style="width:auto"><option value="1">Este mes</option><option value="3">Últimos 3 meses</option><option value="12">Último año</option></select></div>
      <div class="chart-box"><canvas id="chCat"></canvas></div></div>
    <div class="panel"><div class="panel-h"><h3>Gasto mensual por tarjeta</h3><span class="small muted">últimos 6 meses</span></div>
      <div class="chart-box"><canvas id="chMonth"></canvas></div></div>
    <div class="panel"><div class="panel-h"><h3>Uso de crédito</h3><span class="small muted">usado vs disponible</span></div>
      <div class="chart-box"><canvas id="chUse"></canvas></div></div>
    <div class="panel"><div class="panel-h"><h3>Mensualidades MSI por venir</h3><span class="small muted">próximos 12 meses</span></div>
      <div class="chart-box"><canvas id="chMsi"></canvas></div></div>
  </div>
  <div class="panel"><div class="panel-h"><h3>Últimos gastos</h3><a class="btn sm" href="#dinero-gastos">Ver todos</a></div>
    ${expList(all("exp").sort((a,b)=>b.date.localeCompare(a.date)||(b.createdAt||0)-(a.createdAt||0)).slice(0,6))}</div>`;
}
function baseChartOpts(extra={}){
  const fg=cssv("--muted"), grid=cssv("--line");
  return Object.assign({responsive:true,maintainAspectRatio:false,animation:matchMedia("(prefers-reduced-motion: reduce)").matches?false:{duration:400},
    plugins:{legend:{labels:{color:fg,boxWidth:10,boxHeight:10,usePointStyle:true,font:{family:"Inter",size:11}}},
      tooltip:{callbacks:{label:c=>" "+(c.dataset.label?c.dataset.label+": ":"")+money(c.parsed.y??c.parsed.x??c.parsed)}}},
    scales:{x:{ticks:{color:fg,font:{size:11}},grid:{display:false},border:{color:grid}},y:{ticks:{color:fg,font:{size:11},callback:v=>moneyK(v)},grid:{color:grid},border:{display:false}}}},extra);
}
function cardColor(id){ const c=get(id); return c?c.color:"#8a9a98"; }
function drawCatChart(months){
  const el=$("#chCat"); if(!el) return;
  const from=new Date(today().getFullYear(),today().getMonth()-(months-1),1);
  const sums={}; all("exp").filter(e=>pd(e.date)>=from).forEach(e=>{ sums[e.category||"Otros"]=(sums[e.category||"Otros"]||0)+(+e.amount||0); });
  const ent=Object.entries(sums).sort((a,b)=>b[1]-a[1]);
  if(charts.cat) charts.cat.destroy();
  if(!ent.length){ el.parentElement.innerHTML=`<div class="empty">Sin gastos en este periodo.</div>`; return; }
  const total=ent.reduce((s,e)=>s+e[1],0);
  charts.cat=new Chart(el,{type:"doughnut",data:{labels:ent.map(e=>e[0]),datasets:[{data:ent.map(e=>r2(e[1])),backgroundColor:ent.map(e=>catColor(e[0])),borderColor:cssv("--surface"),borderWidth:2}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:"62%",plugins:{legend:{position:"right",labels:{color:cssv("--muted"),boxWidth:10,usePointStyle:true,font:{size:11},generateLabels:ch=>ch.data.labels.map((l,i)=>({text:`${l}  ${Math.round(ch.data.datasets[0].data[i]/total*100)}%`,fillStyle:ch.data.datasets[0].backgroundColor[i],strokeStyle:"transparent",fontColor:cssv("--muted"),index:i,pointStyle:"circle"}))}},
      tooltip:{callbacks:{label:c=>` ${c.label}: ${money(c.parsed)} (${Math.round(c.parsed/total*100)}%)`}}}}});
}
afterRender.resumen=()=>{
  if(!$("#chCat")) return;
  const sel=$("#catRange"); let saved="1"; try{saved=localStorage.getItem("mc-catRange")||"1";}catch(e){}
  sel.value=saved; drawCatChart(+saved);
  sel.onchange=()=>{ try{localStorage.setItem("mc-catRange",sel.value);}catch(e){} drawCatChart(+sel.value); };
  // mensual por tarjeta
  const months=[]; for(let i=5;i>=0;i--){ const d=new Date(today().getFullYear(),today().getMonth()-i,1); months.push(ds(d).slice(0,7)); }
  const cardsUsed=[...new Set(all("exp").filter(e=>months.includes(monthKey(e.date))).map(e=>e.cardId||"cash"))];
  charts.month=new Chart($("#chMonth"),{type:"bar",data:{labels:months.map(fMonth),datasets:cardsUsed.map(cid=>({label:get(cid)?.name||"Efectivo",backgroundColor:cid==="cash"?"#8a9a98":cardColor(cid),borderRadius:3,
    data:months.map(m=>r2(all("exp").filter(e=>(e.cardId||"cash")===cid&&monthKey(e.date)===m).reduce((s,e)=>s+(+e.amount||0),0)))}))},
    options:baseChartOpts({scales:{x:{stacked:true,ticks:{color:cssv("--muted")},grid:{display:false}},y:{stacked:true,ticks:{color:cssv("--muted"),callback:v=>moneyK(v)},grid:{color:cssv("--line")},border:{display:false}}}})});
  // uso de crédito
  const cr=all("card").filter(c=>c.type==="credito").map(cardState);
  if(cr.length){
    charts.use=new Chart($("#chUse"),{type:"bar",data:{labels:cr.map(c=>c.card.name),datasets:[
      {label:"Saldo normal",data:cr.map(c=>Math.max(0,c.rev)),backgroundColor:cr.map(c=>c.card.color),borderRadius:3},
      {label:"Meses sin intereses",data:cr.map(c=>c.msiOut),backgroundColor:cr.map(c=>c.card.color+"99"),borderRadius:3},
      {label:"Disponible",data:cr.map(c=>Math.max(0,c.avail)),backgroundColor:cssv("--surface-2"),borderRadius:3}]},
      options:baseChartOpts({indexAxis:"y",plugins:{legend:{labels:{color:cssv("--muted"),boxWidth:10,usePointStyle:true,font:{size:11}}},tooltip:{callbacks:{label:c=>` ${c.dataset.label}: ${money(c.parsed.x)}`}}},
        scales:{x:{stacked:true,ticks:{color:cssv("--muted"),callback:v=>moneyK(v)},grid:{color:cssv("--line")}},y:{stacked:true,ticks:{color:cssv("--fg")},grid:{display:false}}}})});
  } else $("#chUse").parentElement.innerHTML=`<div class="empty">Agrega una tarjeta de crédito para ver su uso.</div>`;
  // MSI futuro
  const fut=[]; for(let i=0;i<12;i++){ const d=new Date(today().getFullYear(),today().getMonth()+i,1); fut.push(d); }
  const msiCards=cr.filter(c=>c.plans.some(p=>p.paid<p.total-0.009));
  if(msiCards.length){
    charts.msi=new Chart($("#chMsi"),{type:"bar",data:{labels:fut.map(d=>MES[d.getMonth()]+" "+String(d.getFullYear()).slice(2)),datasets:msiCards.map(c=>({label:c.card.name,backgroundColor:c.card.color,borderRadius:3,
      data:fut.map(m=>{ const P=payDateOf(c.card,m.getFullYear(),m.getMonth()); const L=lastCutBefore(c.card,P); const Lprev=lastCutBefore(c.card,payDateOf(c.card,m.getFullYear(),m.getMonth()-1));
        return r2(c.plans.reduce((s,p)=>{ const b=billedAmt(p,c.card,L), bp=billedAmt(p,c.card,Lprev); const pend=Math.max(0,b-Math.max(bp,p.paid)); return s+(P>=today()?pend:0); },0)); })}))},
      options:baseChartOpts({scales:{x:{stacked:true,ticks:{color:cssv("--muted")},grid:{display:false}},y:{stacked:true,ticks:{color:cssv("--muted"),callback:v=>moneyK(v)},grid:{color:cssv("--line")},border:{display:false}}}})});
  } else $("#chMsi").parentElement.innerHTML=`<div class="empty">No tienes compras a meses pendientes.</div>`;
};

/* ---------- desglose y historial de gastos por mes ---------- */
const MESES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
function monthlySpend(){
  const exps=all("exp"); if(!exps.length) return null;
  const by={}; exps.forEach(e=>{ const k=monthKey(e.date); const m=by[k]||(by[k]={total:0,count:0,cats:{},msi:0}); const a=+e.amount||0; m.total+=a; m.count++; const c=e.category||"Otros"; m.cats[c]=(m.cats[c]||0)+a; if(+e.msi>1) m.msi+=a; });
  const t=today(); const nowK=ds(t).slice(0,7);
  const first=Object.keys(by).sort()[0];
  // meses desde el primero con datos hasta hoy (máximo 12), incluidos los que no tuvieron gastos
  const months=[]; for(let i=0;i<12;i++){ const d=new Date(t.getFullYear(),t.getMonth()-i,1); const k=ds(d).slice(0,7); if(k<first) break; months.push(k); }
  const full=months.filter(k=>k<nowK).slice(0,6);
  const base=full.length?full:[nowK];
  const tot=k=>by[k]?by[k].total:0;
  const avg=r2(base.reduce((x,k)=>x+tot(k),0)/base.length);
  const catAvg={}; base.forEach(k=>Object.entries((by[k]||{cats:{}}).cats).forEach(([c,v])=>catAvg[c]=(catAvg[c]||0)+v/base.length));
  const cur=by[nowK]||{total:0,count:0,cats:{}}; const day=t.getDate(), dm=dim(t.getFullYear(),t.getMonth());
  const proj=r2(cur.total/day*dm);
  return {by,months,full,avg,catAvg,cur,proj,nowK,day,dm,baseN:base.length};
}
function spendHistoryHtml(){
  const m=monthlySpend(); if(!m) return "";
  const label=k=>{ const [y,mo]=k.split("-").map(Number); return MESES[mo-1]+(y!==today().getFullYear()?" "+y:""); };
  const cats=Object.entries(m.catAvg).sort((a,b)=>b[1]-a[1]);
  const maxCat=cats.length?cats[0][1]:1;
  const maxMonth=Math.max(1,...m.months.map(k=>m.by[k]?m.by[k].total:0));
  const diff=m.avg?((m.proj-m.avg)/m.avg):0;
  const note=m.full.length>=3?`promedio de tus últimos ${m.full.length} meses completos`:m.full.length?`con ${m.full.length} mes${m.full.length>1?"es":""} completo${m.full.length>1?"s":""}; se afina conforme registres más`:"con lo de este mes; se afina conforme registres más";
  return `<div class="panel"><div class="panel-h"><h3>Tus gastos por mes</h3><span class="small muted">${note}</span></div>
    <div class="mini3">
      <div><span>Gastas aprox. al mes</span><b class="num">${money(m.avg)}</b></div>
      <div><span>En ${MESES[+m.nowK.slice(5)-1]} llevas</span><b class="num">${money(m.cur.total)}</b><small>${m.cur.count} gasto(s) · día ${m.day} de ${m.dm}</small></div>
      <div><span>Al ritmo de este mes cerrarías en</span><b class="num">${money(m.proj)}</b>${m.full.length&&m.avg?`<small><span class="chip ${diff>0.1?"warn":diff<-0.1?"good":""}">${diff>=0?"+":""}${Math.round(diff*100)}%</span> vs lo normal</small>`:""}</div>
    </div>
    <h3 style="margin:18px 0 8px;font-size:14px">Aproximado por categoría al mes</h3>
    <div class="catrows">${cats.slice(0,8).map(([c,v])=>`<div class="catrow"><span class="dot" style="background:${catColor(c)}"></span><span class="cn">${esc(c)}</span><span class="cb"><i style="width:${v/maxCat*100}%;background:${catColor(c)}"></i></span><b class="num">${money(v)}</b></div>`).join("")}
      ${cats.length>8?`<div class="small muted">y ${cats.length-8} categorías más: ${money(cats.slice(8).reduce((x,c)=>x+c[1],0))}</div>`:""}</div>
    <h3 style="margin:18px 0 8px;font-size:14px">Historial</h3>
    <div class="tbl-wrap"><table><thead><tr><th>Mes</th><th>Gastado</th><th class="r">vs normal</th><th class="r hide-sm">Gastos</th></tr></thead><tbody>
      ${m.months.map(k=>{ const d=m.by[k]; const tt=d?d.total:0; const top=d?Object.entries(d.cats).sort((a,b)=>b[1]-a[1])[0]:null; const cur=k===m.nowK; const vs=m.avg&&!cur?(tt-m.avg)/m.avg:null;
        return `<tr><td><b>${esc(label(k))}</b>${cur?` <span class="chip acc">en curso</span>`:""}${top?`<div class="small muted">más en ${esc(top[0])} · ${money(top[1])}</div>`:""}</td>
          <td style="min-width:110px"><div class="num" style="font-weight:700">${money(tt)}</div><div class="hbar"><i style="width:${tt/maxMonth*100}%"></i></div></td>
          <td class="r">${vs==null?"—":`<span class="chip ${vs>0.1?"warn":vs<-0.1?"good":""}">${vs>=0?"+":""}${Math.round(vs*100)}%</span>`}</td>
          <td class="r num hide-sm">${d?d.count:0}</td></tr>`; }).join("")}
    </tbody></table></div>
    <div class="small muted" style="margin-top:8px">Las compras a meses cuentan completas en el mes en que las hiciste.</div>
  </div>`;
}

/* ---------- lista de gastos ---------- */
function expList(list){
  if(!list.length) return `<div class="empty">Aún no hay gastos. Toca <b style="font-size:14px">＋ Gasto</b> para agregar uno.</div>`;
  return `<div class="list">${list.map(e=>{
    const c=get(e.cardId); const ph=(e.photos||[])[0];
    let msi="";
    if(+e.msi>1 && c){ const st=cardState(c); const p=st.plans.find(x=>x.id===e.id); if(p){ const n=Math.min(p.months,Math.floor((p.paid+0.01)/p.cuota)); msi=`<span class="chip ${p.paid>=p.total-0.009?"good":"acc"}">${p.months} MSI · ${n}/${p.months}</span>`; } }
    return `<div class="item" data-act="openExp" data-id="${e.id}">
      ${ph?`<img class="thumb" src="${esc(photoSrc(ph))}" alt="">`:`<span class="thumb" style="background:${catColor(e.category)}22;color:${catColor(e.category)}">${esc((e.category||"?").slice(0,2))}</span>`}
      <div class="main"><div class="title">${esc(e.desc||e.category)}</div>
        <div class="row small muted" style="gap:6px"><span>${fDateS(e.date)}</span><span class="dot" style="background:${c?c.color:"#8a9a98"}"></span><span>${esc(c?c.name:"Efectivo")}</span>${msi}${e.subId?`<span class="chip">suscripción</span>`:""}${(e.photos||[]).length>1?`<span class="chip">${e.photos.length} fotos</span>`:""}</div></div>
      <div class="num" style="font-weight:500">${money(e.amount)}</div></div>`;
  }).join("")}</div>`;
}

/* ---------- Tarjetas ---------- */
function ccTile(c){
  const st=cardState(c); const bg=c.photo?`<img class="bgimg" src="${esc(photoSrc(c.photo))}" alt="">`:"";
  if(st.isCredit){
    return `<button class="cc" style="background:${cardBg(c.color)};${cardInk(c.color)}" data-act="openCard" data-id="${c.id}" type="button">${bg}
      <div class="spread"><span class="bank">${esc(c.name)}</span><span class="type">Crédito</span></div>
      <div><div class="type">Deuda actual</div><div class="big">${money(st.debt)}</div></div>
      <div style="display:flex;flex-direction:column;gap:6px"><div class="ccbar"><i style="width:${Math.min(100,st.util*100)}%"></i></div>
      <div class="spread small"><span>Disponible ${money(st.avail)}</span><span class="digits">•••• ${esc(c.last4||"")}</span></div></div></button>`;
  }
  return `<button class="cc" style="background:${cardBg(c.color)};${cardInk(c.color)}" data-act="openCard" data-id="${c.id}" type="button">${bg}
    <div class="spread"><span class="bank">${esc(c.name)}</span><span class="type">${c.type==="efectivo"?"Efectivo":isVales(c)?"Vales":"Débito"}</span></div>
    <div><div class="type">${isVales(c)?"Saldo de vales":"Saldo estimado"}</div><div class="big">${money(st.balance)}</div></div>
    <div class="spread small"><span>Gastado ${money(st.spent)}</span><span class="digits">${c.last4?"•••• "+esc(c.last4):""}</span></div></button>`;
}
function utilChip(u){ return u>=.7?`<span class="chip bad">${Math.round(u*100)}% usado</span>`:u>=.3?`<span class="chip warn">${Math.round(u*100)}% usado</span>`:`<span class="chip good">${Math.round(u*100)}% usado</span>`; }
function vTarjetas(){
  const cards=all("card");
  if(!cards.length) return emptyAll();
  const cs=cashState();
  return `<div class="spread"><h2>Tus tarjetas</h2><div class="row" style="gap:6px"><button class="btn" data-act="newTransfer">⇄ Transferir</button><button class="btn pri" data-act="newCard">＋ Tarjeta</button></div></div>
  <div class="cashrow"><div><span>Efectivo en mano</span><b class="num">${money(cs.balance)}</b><small>${cs.date?`actualizado el ${fDateS(cs.date)}${cs.spent?` · gastaste ${money(cs.spent)} desde entonces`:""}`:"pon cuánto efectivo tienes"}</small></div><div class="row" style="gap:6px"><button type="button" class="btn sm" data-act="cashMoves">Movimientos</button><button type="button" class="btn sm pri" data-act="cashEdit">${cs.date?"Actualizar":"Poner mi efectivo"}</button></div></div>
  <div class="grid g-cards">${cards.map(c=>{
    const st=cardState(c);
    return `<div class="panel" style="padding:12px;display:flex;flex-direction:column;gap:0">${ccTile(c)}
      ${st.isCredit?`<div class="card-meta">
        <div><span>Corte</span><span>día ${c.cutDay} · próximo ${fDateS(ds(st.nextCut))}</span></div>
        <div><span>Fecha límite de pago</span><span>${fDateS(ds(st.nextPay))} ${st.daysToPay<=5&&st.payTotal>0?`<span class="chip bad">${st.daysToPay} días</span>`:""}</span></div>
        ${(()=>{ const co=(buildPlan().cardObl||[]).find(o=>o.card.id===c.id&&+o.due===+st.nextPay); return co&&co.amount>0.009?`<div><span>Conviene pagarla</span><span style="color:var(--accent);font-weight:700">${fDateS(ds(co.payOn))}</span></div>`:""; })()}
        <div><span>Pago total del mes</span><span class="num" style="color:var(--accent)">${money(st.payTotal)}</span></div>
        <div><span>Mensualidades MSI</span><span class="num">${money(st.msiDue)}</span></div>
        <div><span>Saldo normal</span><span class="num">${money(st.rev)}</span></div>
        <div><span>Uso</span><span>${utilChip(st.util)}</span></div>
        <div style="grid-column:1/-1"><button type="button" class="btn sm" data-act="stmtPaid" data-id="${c.id}">Ya pagué el corte del ${fDateS(ds(st.stmtCut))}</button></div>
        ${st.loanDue>0?`<div><span>Préstamos en esta tarjeta</span><span class="num">${money(st.loanDue)}</span></div><div><span>Total a pagar el ${fDateS(ds(st.nextPay))}</span><span class="num" style="color:var(--accent)">${money(st.payTotal+st.loanDue)}</span></div>`:""}
      </div>`:`<div class="card-meta"><div><span>Saldo capturado (${fDateS(c.initialDate||todayS())})</span><span class="num">${money(+c.initialBalance||0)}</span></div><div><span>${isVales(c)?"Recargas":"Entró (depósitos y transferencias)"}</span><span class="num">${money(st.dep)}</span></div><div><span>Gastos</span><span class="num">${money(st.spent)}</span></div>${st.paidOut?`<div><span>Salió (pagos y transferencias)</span><span class="num">${money(st.paidOut)}</span></div>`:""}${st.loanOut?`<div><span>Pagos de préstamos</span><span class="num">${money(st.loanOut)}</span></div>`:""}${isVales(c)?(()=>{ const n=valesNext(c); return `<div><span>Próxima recarga</span><span class="num">${n?`${money(n.amount)} · ${fDateS(ds(n.date))}`:"—"}</span></div><div><span>Cuenta para tus pagos</span><span class="chip">no, solo compras</span></div><div style="grid-column:1/-1"><button type="button" class="btn sm" data-act="valesIn" data-id="${c.id}">Ya me llegó la recarga</button></div>`; })():`<div><span>Cuenta para tus pagos</span><span class="chip good">sí</span></div>`}</div>`}
    </div>`;}).join("")}</div>`;
}
function cardDetail(id){
  const c=get(id); if(!c) return;
  const st=cardState(c);
  const photos=st.exps.flatMap(e=>(e.photos||[]).map(p=>({p,e})));
  const plansHtml = st.isCredit ? (st.plans.length?`<div class="tbl-wrap"><table><thead><tr><th>Compra</th><th class="r">Total</th><th class="r">Mensualidad</th><th>Pagadas</th><th class="r">Pagado (liberado)</th><th class="r">Falta</th></tr></thead><tbody>
    ${st.plans.map(p=>{ const n=Math.min(p.months,Math.floor((p.paid+0.01)/p.cuota)); const done=p.paid>=p.total-0.009;
      return `<tr class="click" data-act="openExp" data-id="${p.id}"><td>${esc(p.exp.desc||p.exp.category)}<div class="small muted">${fDateS(p.exp.date)} · ${p.months} MSI</div></td><td class="r num">${money(p.total)}</td><td class="r num">${money(p.cuota)}</td>
      <td style="min-width:110px"><div class="bar"><i style="width:${p.paid/p.total*100}%;background:${done?"var(--good)":"var(--accent)"}"></i></div><div class="small muted">${n} de ${p.months}${done?" · liquidada":""}</div></td>
      <td class="r num">${money(p.paid)}</td><td class="r num">${money(p.total-p.paid)}</td></tr>`;}).join("")}</tbody></table></div>`:`<p class="muted">Sin compras a meses en esta tarjeta.</p>`) : "";
  const pays = st.pays.slice().reverse();
  openDialog(`${esc(c.name)}`,`
    <div style="max-width:380px;width:100%">${ccTile(c)}</div>
    ${st.isCredit?`<div class="grid g-kpi">
      <div class="kpi"><span class="lbl">Límite</span><span class="num">${money(st.limit)}</span></div>
      <div class="kpi"><span class="lbl">Deuda total</span><span class="num">${money(st.debt)}</span></div>
      <div class="kpi"><span class="lbl">Disponible</span><span class="num">${money(st.avail)}</span></div>
      <div class="kpi"><span class="lbl">Bloqueado por MSI</span><span class="num">${money(st.msiOut)}</span></div></div>
    <div class="row"><button type="button" class="btn sm" data-act="stmtPaid" data-id="${c.id}">Ya pagué el corte del ${fDateS(ds(st.stmtCut))} (vence ${fDateS(ds(st.nextPay))})</button></div>
    <div class="note acc"><b>Pago total antes del ${fDate(ds(st.nextPay))}: <span class="num">${money(st.payTotal)}</span></b><br>
      <span class="num">${money(Math.max(0,st.rev))}</span> de saldo (todas tus compras normales, aunque sean de después del corte) + <span class="num">${money(st.msiDue)}</span> de mensualidades de este mes. Las mensualidades que faltan de tus compras a meses no se incluyen.${st.loanDue>0?`<br>Con tus préstamos en esta tarjeta: <b class="num">${money(st.payTotal+st.loanDue)}</b>.`:""}
      <div class="small" style="margin-top:8px">Se actualiza solo con cada gasto y pago que registras. ¿Tu banco dice otra cosa? Pon tu deuda normal de hoy (sin lo que te falta de compras a meses) y desde ahí sigue sumando:</div>
      <div class="row" style="margin-top:6px"><input type="number" id="crBal" step="0.01" inputmode="decimal" placeholder="Deuda de hoy sin MSI" style="max-width:200px"><button class="btn sm pri" id="crSet" type="button">Actualizar deuda</button></div></div>
    <h3>Compras a meses sin intereses</h3>${plansHtml}`:""}
    ${st.isCredit?"":`<div class="note acc"><b>Saldo estimado: <span class="num">${money(st.balance)}</span></b><div class="small" style="margin-top:4px">Tu saldo del ${fDate(c.initialDate||todayS())} (${money(+c.initialBalance||0)}) más ${isVales(c)?"recargas":"depósitos"}, menos gastos${isVales(c)?"":" y pagos hechos desde esta cuenta"}. ${isVales(c)?"Los vales sirven para tus compras; no cuentan como dinero para pagar tarjetas o recibos.":"Este dinero cuenta como disponible para tus pagos."}</div>
      <div class="row" style="margin-top:10px"><input type="number" id="dbBal" step="0.01" inputmode="decimal" placeholder="Saldo real de hoy" style="max-width:200px"><button class="btn sm pri" id="dbSet" type="button">Actualizar saldo</button></div></div>`}
    ${(()=>{ const ls=all("sub").filter(x=>x.cardId===c.id); return ls.length||!isVales(c)?subsPanel(ls,{cardId:c.id,title:"Suscripciones en esta tarjeta"}):""; })()}
    ${st.isCredit?`<h3>Pagos</h3>
    ${pays.length?`<div class="list">${pays.map(p=>payRow(p,st)).join("")}</div>`:`<p class="muted">Sin pagos registrados.</p>`}`:accMovesHtml(c.id)}
    <h3>Fotos de los gastos (${photos.length})</h3>
    ${photos.length?`<div class="gallery">${photos.map(x=>`<figure><img src="${esc(photoSrc(x.p))}" data-act="zoom" alt="${esc(x.e.desc)}"><figcaption>${esc(x.e.desc||x.e.category)} · ${money(x.e.amount)}</figcaption></figure>`).join("")}</div>`:`<p class="muted">Cuando agregues fotos de tickets a los gastos de esta tarjeta, aparecerán aquí.</p>`}
    <h3>Gastos (${st.exps.length})</h3>${!st.isCredit&&st.inRange?(()=>{ const nc=st.exps.filter(e=>!st.inRange(e)&&e.date>=ds(addDays(pd(c.initialDate||todayS()),-3))); return nc.length?`<div class="note warn small">${nc.length} gasto(s) de los días ${fDateS(ds(addDays(pd(c.initialDate||todayS()),-3)))} al ${fDateS(c.initialDate||todayS())} no se restan porque se registraron antes del saldo que pusiste (se toman como incluidos en él). <a href="#" data-act="countMoves" data-acc="${c.id}" data-ids="${nc.map(e=>e.id).join(",")}">Contarlos</a></div>`:""; })():""}${expList(st.exps.slice().reverse().slice(0,30))}
  `,`<div class="confirm" id="delZone"><button class="btn danger" data-act="askDelete" data-id="${c.id}">Borrar tarjeta</button></div>
     <div class="row"><button class="btn" data-act="editCard" data-id="${c.id}">Editar</button>${st.isCredit?`<button class="btn pri" data-act="newPay" data-card="${c.id}">Registrar pago</button>`:""}</div>`);
  attachDebitUpdate(c);
}
function fromOptions(sel){
  const debs=all("card").filter(CASH_TYPES).map(c=>({c,b:cardState(c).balance})).sort((a,b)=>b.b-a.b);
  let last=""; try{ last=localStorage.getItem("mc-from")||""; }catch(e){}
  const def=sel!==undefined?sel:(debs.some(x=>x.c.id===last)?last:(debs[0]?debs[0].c.id:""));
  return debs.map(x=>`<option value="${x.c.id}" ${x.c.id===def?"selected":""}>${esc(x.c.name)} (tienes ${money(x.b)})</option>`).join("")+`<option value="" ${def===""?"selected":""}>Efectivo u otra cuenta</option>`;
}
function stmtPaidForm(id){
  const c=get(id); if(!c) return; const st=cardState(c);
  const nc=nextCutAfter(c,st.stmtCut); const np=nextPayOnOrAfter(c,addDays(nc,1));
  openDialog("Ya pagué este corte",`
    <div class="note">Estado de cuenta del corte <b>${fDate(ds(st.stmtCut))}</b> con fecha límite <b>${fDate(ds(st.nextPay))}</b>. Al guardarlo, tu siguiente pago de ${esc(c.name)} será el del corte <b>${fDate(ds(nc))}</b>, con fecha límite <b>${fDate(ds(np))}</b>.</div>
    <div class="fgrid">
      <label class="f">¿Cuánto pagaste?<input type="number" id="spAmt" step="0.01" inputmode="decimal" value="${st.noInt>0?st.noInt:""}" placeholder="0.00"></label>
      <label class="f">Fecha del pago<input type="date" id="spDate" value="${todayS()}"></label>
      <label class="f">Pagado desde<select id="spFrom">${fromOptions()}</select></label>
    </div>
    <label class="row small"><input type="checkbox" id="spAlready"> Ya lo registré antes (solo mover al siguiente corte)</label>
    <div class="small muted">Puedes cambiar la fecha límite del siguiente corte después en Editar si tu banco te dio otra.</div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="spSave">Guardar</button></div>`);
  $("#spAlready").onchange=()=>{ $("#spAmt").disabled=$("#spAlready").checked; };
  $("#spSave").onclick=async()=>{
    const amt=+$("#spAmt").value||0;
    if(!$("#spAlready").checked&&amt>0) await put({kind:"pay",cardId:c.id,amount:r2(amt),date:$("#spDate").value||todayS(),fromId:$("#spFrom").value,target:"auto",note:`Pago del corte ${fDateS(ds(st.stmtCut))}`,createdAt:Date.now()});
    await put({...get(c.id),cycleCut:ds(nc),cyclePay:ds(np)});
    closeDialog(); toast(`Listo: tu siguiente pago de ${c.name} es el ${fDateS(ds(np))}`);
  };
}
function attachDebitUpdate(c){
  const cb=$("#crSet"); if(cb) cb.onclick=async()=>{ const v=$("#crBal").value; if(v===""||isNaN(+v)||+v<0) return; await put({...get(c.id),initialBalance:r2(+v),initialDate:todayS(),balanceSetAt:Date.now()}); toast(`Deuda de ${c.name} actualizada: ${money(+v)}`); closeDialog(); };
  const b=$("#dbSet"); if(!b) return;
  b.onclick=async()=>{ const v=$("#dbBal").value; if(v===""||isNaN(+v)) return; await put({...c,initialBalance:r2(+v),initialDate:todayS(),balanceSetAt:Date.now()}); toast("Saldo actualizado"); closeDialog(); };
}
function payRow(p,st){
  const parts=(st.allocs[p.id]||[]);
  const label={mensualidad:"mensualidad de",adelanto:"adelanto a",saldo:"saldo normal",favor:"saldo a favor",deposito:"depósito",noreg:"de compras que no estaban registradas en la app",previo:"ya incluido en tu deuda capturada"};
  return `<div class="item" style="cursor:default;align-items:flex-start"><span class="thumb" style="background:var(--good-soft);color:var(--good)">$</span>
    <div class="main"><div class="spread"><span class="title">Pago ${fDateS(p.date)}${p.note?` · ${esc(p.note)}`:""}${get(p.fromId)?` · desde ${esc(get(p.fromId).name)}`:p.fromId==="cash"?" · desde efectivo":""}</span><span class="num" style="color:var(--good)">${money(p.amount)}</span></div>
      ${st.isCredit?`<div class="alloc"><span>Liberó <b class="num">${money(p.amount)}</b> de crédito:</span>${parts.map(a=>{ const pl=st.plans.find(x=>x.id===a.to); return `<span>· <span class="num">${money(a.amt)}</span> ${label[a.kind]} ${pl?esc(pl.exp.desc||"compra a meses"):""}</span>`; }).join("")}</div>`:""}
    </div><button class="btn sm ghost" data-act="delPay" data-id="${p.id}" title="Borrar pago" aria-label="Borrar pago">✕</button></div>`;
}

/* ---------- Gastos ---------- */
let gf={q:"",card:"",cat:"",month:""};
function vGastos(){
  const exps=all("exp");
  const months=[...new Set(exps.map(e=>monthKey(e.date)))].sort().reverse();
  const list=exps.filter(e=>(!gf.card||(e.cardId||"cash")===gf.card)&&(!gf.cat||e.category===gf.cat)&&(!gf.month||monthKey(e.date)===gf.month)&&(!gf.q||(e.desc||"").toLowerCase().includes(gf.q.toLowerCase())))
    .sort((a,b)=>b.date.localeCompare(a.date)||(b.createdAt||0)-(a.createdAt||0));
  const tot=list.reduce((s,e)=>s+(+e.amount||0),0);
  const withPh=list.filter(e=>(e.photos||[]).length);
  const tabs=`<div class="seg gtabs"><button type="button" data-act="gTab" data-v="gastos" class="${gtab!=="ingresos"?"on":""}">Gastos</button><button type="button" data-act="gTab" data-v="ingresos" class="${gtab==="ingresos"?"on":""}">Ingresos y transferencias</button></div>`;
  if(gtab==="ingresos") return `<div class="spread"><h2>Ingresos</h2><button class="btn pri" data-act="newInc">＋ Ingreso</button></div>${tabs}${incomeView()}`;
  return `<div class="spread"><h2>Gastos</h2><button class="btn pri" data-act="newExp">＋ Gasto</button></div>
  ${tabs}
  ${subsPanel(all("sub"),{fold:true})}
  <div class="panel"><div class="filters">
    <input type="search" id="fq" placeholder="Buscar descripción" value="${esc(gf.q)}">
    <select id="fcard"><option value="">Todas las tarjetas</option>${all("card").map(c=>`<option value="${c.id}" ${gf.card===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}<option value="cash" ${gf.card==="cash"?"selected":""}>Efectivo</option></select>
    <select id="fcat"><option value="">Todas las categorías</option>${CATS.map(c=>`<option ${gf.cat===c?"selected":""}>${c}</option>`).join("")}</select>
    <select id="fmonth"><option value="">Todos los meses</option>${months.map(m=>`<option value="${m}" ${gf.month===m?"selected":""}>${fMonth(m)}</option>`).join("")}</select>
  </div>
  <div class="spread" style="margin-top:12px"><span class="muted">${list.length} gasto(s)</span><b class="num">${money(tot)}</b></div></div>
  <div class="grid g-2">
    <div class="panel">${expList(list)}</div>
    <div class="panel"><div class="panel-h"><h3>Tickets y fotos</h3><span class="small muted">${withPh.length} gasto(s) con foto</span></div>
      ${withPh.length?`<div class="gallery">${withPh.flatMap(e=>e.photos.map(p=>`<figure><img src="${esc(photoSrc(p))}" data-act="openExp" data-id="${e.id}" alt="${esc(e.desc)}"><figcaption>${esc(e.desc||e.category)} · ${money(e.amount)}</figcaption></figure>`)).join("")}</div>`:`<div class="empty">Agrega fotos de tus tickets al registrar un gasto.</div>`}
    </div>
  </div>`;
}
afterRender.gastos=()=>{
  const bind=(id,k)=>{ const el=$(id); if(!el) return; el.addEventListener(el.type==="search"?"input":"change",()=>{ gf[k]=el.value; const pos=el.selectionStart; render(); const n=$(id); if(n&&n.type==="search"){ n.focus(); try{n.setSelectionRange(pos,pos);}catch(e){} } }); };
  bind("#fq","q"); bind("#fcard","card"); bind("#fcat","cat"); bind("#fmonth","month");
  const im=$("#incMonth"); if(im) im.onchange=()=>{ incMonth=im.value; render(); };
};

/* ---------- Pagos y MSI ---------- */
function vPagos(){
  const cr=all("card").filter(c=>c.type==="credito");
  if(!cr.length) return `<h2>Pagos y meses sin intereses</h2>`+emptyAll();
  const sts=cr.map(cardState);
  const plans=sts.flatMap(st=>st.plans.map(p=>({p,st})));
  const active=plans.filter(x=>x.p.paid<x.p.total-0.009);
  const done=plans.filter(x=>x.p.paid>=x.p.total-0.009);
  const allPays=sts.flatMap(st=>st.pays.map(p=>({p,st}))).sort((a,b)=>b.p.date.localeCompare(a.p.date));
  return `<div class="spread"><h2>Pagos y meses sin intereses</h2><button class="btn pri" data-act="newPay">＋ Registrar pago</button></div>
  <div class="note">Al comprar a meses, el banco aparta el <b>total</b> de la compra de tu línea de crédito. Cada mensualidad que pagas <b>libera</b> ese monto de crédito otra vez. Los pagos se aplican primero a mensualidades vencidas, luego al saldo normal; si eliges una compra específica, el pago la adelanta.</div>
  <div class="panel"><div class="panel-h"><h3>Compras a meses activas</h3><span class="small muted">${active.length} plan(es) · faltan ${money(active.reduce((s,x)=>s+x.p.total-x.p.paid,0))}</span></div>
  ${active.length?`<div class="tbl-wrap"><table><thead><tr><th>Compra</th><th>Tarjeta</th><th class="r">Mensualidad</th><th>Avance</th><th class="r">Liberado</th><th class="r">Falta</th><th>Siguiente</th></tr></thead><tbody>
  ${active.map(({p,st})=>{ const n=Math.min(p.months,Math.floor((p.paid+0.01)/p.cuota)); const billedNow=billedAmt(p,st.card,st.stmtCut); const dueNow=Math.max(0,r2(billedNow-p.paid));
    return `<tr class="click" data-act="openExp" data-id="${p.id}"><td>${esc(p.exp.desc||p.exp.category)}<div class="small muted">${fDateS(p.exp.date)} · ${money(p.total)} a ${p.months} meses</div></td>
    <td><span class="row" style="gap:6px"><span class="dot" style="background:${st.card.color}"></span>${esc(st.card.name)}</span></td>
    <td class="r num">${money(p.cuota)}</td><td style="min-width:120px"><div class="bar"><i style="width:${p.paid/p.total*100}%"></i></div><div class="small muted">${n} de ${p.months} pagadas</div></td>
    <td class="r num">${money(p.paid)}</td><td class="r num">${money(p.total-p.paid)}</td>
    <td>${dueNow>0?`<span class="chip warn">${money(dueNow)} antes del ${fDateS(ds(st.nextPay))}</span>`:`<span class="chip">al día</span>`}</td></tr>`;}).join("")}
  </tbody></table></div>`:`<div class="empty">No tienes compras a meses pendientes. Al registrar un gasto con tarjeta de crédito elige "Meses sin intereses".</div>`}
  ${done.length?`<details style="margin-top:10px"><summary class="muted small" style="cursor:pointer">${done.length} compra(s) a meses liquidadas</summary>${done.map(({p,st})=>`<div class="small" style="padding:4px 0">✓ ${esc(p.exp.desc)} · ${esc(st.card.name)} · ${money(p.total)}</div>`).join("")}</details>`:""}
  </div>
  <div class="panel"><div class="panel-h"><h3>Historial de pagos</h3><span class="small muted">qué liberó cada pago</span></div>
    ${allPays.length?`<div class="list">${allPays.map(({p,st})=>payRow(p,st).replace('<span class="title">',`<span class="title"><span class="dot" style="background:${st.card.color};margin-right:6px"></span>${esc(st.card.name)} · `)).join("")}</div>`:`<div class="empty">Aún no registras pagos.</div>`}
  </div>`;
}

/* ---------- Plan de pagos ---------- */
function planLineTitle(o){
  if(o.kind==="compra") return `Compra ${esc(o.name)} ${esc(futMethod(o.pick))} <span class="chip acc">planeada</span>`;
  if(o.kind==="futuro") return `Compra ${esc(o.name)} ${esc(futMethod(o.pick))} <span class="chip acc">planeada</span>`;
  if(o.kind==="tarjeta") return "Paga "+esc(o.name);
  if(o.kind==="prestamo") return "Pago de "+esc(o.name)+` <span class="chip">pago fijo · ${o.loanJ} de ${o.loanN}</span>`;
  if(o.kind==="fijo") return esc(o.name)+` <span class="chip">pago fijo</span>`;
  if(o.kind==="sub") return esc(o.name)+` <span class="chip">suscripción · ${o.subCard?esc(o.subCard.name):"efectivo"}</span>`;
  return esc(o.name);
}
// dos ingresos que parecen el mismo (mismo nombre o monto, mismos días)
function dupIncomes(){ const inc=all("flow").filter(f=>f.type==="ingreso"&&f.active!==false); const out=[]; const t=today();
  for(let i=0;i<inc.length;i++) for(let j=i+1;j<inc.length;j++){ const a=inc[i], b=inc[j];
    const same=(a.name||"").trim().toLowerCase()===(b.name||"").trim().toLowerCase()||Math.abs((+a.amount||0)-(+b.amount||0))<1;
    const oa=new Set(occurrences(a,t,addDays(t,45)).map(o=>ds(o.date))); const ov=occurrences(b,t,addDays(t,45)).some(o=>oa.has(ds(o.date)));
    if(same&&ov) out.push([a,b]); }
  return out; }
async function keepIncome(keepId,dropId){ const k=get(keepId), d=get(dropId); if(!k||!d) return;
  await put({...k,paid:[...new Set([...(k.paid||[]),...(d.paid||[])])].sort().slice(-60)});
  for(const x of all("pay").filter(x=>x.flowId===dropId)) await put({...x,flowId:keepId});
  await del(dropId); }
function dailyForm(){
  const sv=saveConfig(); const st=settings();
  openDialog("Tu gasto del día a día",`
    <div class="note small">Es lo que se te va normalmente en súper, comida, transporte, gasolina, salidas… sin contar tus pagos fijos, suscripciones, créditos, tarjetas ni compras planeadas (esas ya están en tu plan). El plan lo usa para no contar ese dinero como si te sobrara.</div>
    <div class="small muted">Según tus gastos de los últimos 3 meses: <b>${sv.spendAuto!=null?money(sv.spendAuto)+" al mes":"aún no hay suficientes gastos"}</b> (sin contar compras de más de ${money(sv.bigCut)}).</div>
    <label class="f">¿Cuánto gastas al mes en el día a día?<input type="number" id="dmAmt" step="100" inputmode="decimal" value="${+st.dailyMonthly||""}" placeholder="Automático: ${sv.spendAuto!=null?money(sv.spendAuto):"según tus gastos"}"></label>
    <div class="small muted">Déjalo vacío para que lo calcule la app con tus gastos.</div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="dmSave">Guardar</button></div>`);
  $("#dmSave").onclick=async()=>{ const v=r2(+$("#dmAmt").value||0); await put({...settings(),id:"settings",kind:"settings",dailyMonthly:v>0?v:0}); closeDialog(); toast(v>0?`Listo: el plan cuenta ${money(v)} al mes para tu día a día`:"Listo: se calcula con tus gastos"); };
}
// prioridad en cada pago: elegir en un solo lugar
function priForm(){
  const accs=all("account").filter(a=>["ahorro","inversion"].includes(accPurpose(a))); const goals=all("goal");
  const row=(kind,o,sub)=>`<label class="small" style="display:flex;flex-wrap:nowrap;align-items:center;gap:10px;font-weight:600;padding:6px 0"><input type="checkbox" class="prIn" data-kind="${kind}" data-id="${o.id}" ${o.prio?"checked":""} style="flex:0 0 auto;width:20px;height:20px;margin:0"><span style="flex:1;min-width:0">${esc(o.name)}<span class="muted" style="font-weight:500"> · ${sub}</span></span><input type="number" class="prMin" data-id="${o.id}" step="1" inputmode="decimal" value="${+o.priMin||""}" placeholder="mín. $15" style="max-width:96px;padding:7px 9px"></label>`;
  openDialog("Prioridad en cada pago",`
    <div class="note small">Marca a qué le quieres apartar algo <b>en cada pago</b>. El plan trata de apartar el porcentaje de abajo de cada ingreso, repartido entre lo que marques; si no alcanza, aparta lo que se pueda, pero <b>nunca menos del mínimo</b> de cada uno ($15 si no escribes otro).</div>
    <label class="f">Tratar de apartar en cada pago<div class="row" style="gap:8px;flex-wrap:nowrap"><input type="number" id="prPct" min="0" max="100" step="1" inputmode="decimal" value="${settings().priPct??10}" style="max-width:90px"><span class="small muted">% de tu ingreso, repartido entre lo que marques</span></div></label>
    ${accs.length?`<div class="small muted" style="font-weight:700;margin-top:4px">Apartados</div>${accs.map(a=>row("acc",a,`${purposeLabel(a)}${a.noMore?" · marcado como completo":""}`)).join("")}`:""}
    ${goals.length?`<div class="small muted" style="font-weight:700;margin-top:8px">Metas de ahorro</div>${goals.map(g=>row("goal",g,`${money(goalSaved(g))} de ${money(+g.target||0)}${g.noMore?" · en pausa":""}`)).join("")}`:""}
    ${!accs.length&&!goals.length?`<p class="muted small">Aún no tienes apartados de ahorro o inversión ni metas.</p>`:""}`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="prSave">Guardar</button></div>`);
  $("#prSave").onclick=async()=>{ let n=0; const pct=Math.min(100,Math.max(0,+$("#prPct").value||0)); if(pct!==(settings().priPct??10)) await put({...settings(),id:"settings",kind:"settings",priPct:pct});
    for(const cb of $$(".prIn")){ const o=get(cb.dataset.id); if(!o) continue; const mn=r2(+($(`.prMin[data-id="${o.id}"]`).value)||0); const on=cb.checked;
      if(!!o.prio!==on||(+o.priMin||0)!==mn){ await put({...o,prio:on,priMin:mn}); } if(on) n++; }
    closeDialog(); toast(n?`Listo: en cada pago se aparta algo para ${n===1?"1 fondo o meta":n+" fondos o metas"}`:"Sin prioridad"); };
}
function moneyNowForm(){
  const cs=all("card").filter(CASH_TYPES); const accs=all("account").filter(a=>accUsable(a)&&accAvailable(a,today())); const em=earmarks().byAcc;
  const todayMoves=id=>{ const tS=todayS(); const hit=x=>x.date===tS; const ex=id==="cash"?all("exp").filter(e=>!e.cardId&&hit(e)):all("exp").filter(e=>e.cardId===id&&hit(e));
    const mv=[...ex,...all("pay").filter(p=>(p.cardId===id||p.fromId===id)&&hit(p)),...all("loanpay").filter(p=>p.fromId===id&&hit(p)),...all("transfer").filter(p=>p.fromId===id&&hit(p))]; return mv; };
  const row=(key,name,sub,val)=>{ const id=key==="cash"?"cash":key.startsWith("card:")?key.slice(5):""; const tm=id?todayMoves(id):[];
    return `<div class="spread" style="gap:10px"><div style="min-width:0"><b>${esc(name)}</b><div class="small muted">${sub}</div></div><input type="number" step="0.01" inputmode="decimal" class="mnIn" data-k="${key}" value="${r2(val)}" style="max-width:150px"></div>${tm.length?`<label class="small muted" style="display:flex;gap:8px;align-items:center;margin-top:-4px"><input type="checkbox" class="mnPend" data-k="${key}" data-ids="${tm.map(x=>x.id).join(",")}" style="margin:0;flex:0 0 auto"> <span>Mi banco todavía no refleja lo que registré hoy aquí (${tm.length} movimiento${tm.length===1?"":"s"})</span></label>`:""}`; };
  openDialog("Tu dinero de hoy",`
    <div class="note small">El plan parte de lo que tienes hoy. Si algo no coincide con lo que ves en tu banco, escribe el saldo real y guarda: desde ahí se siguen sumando y restando tus ingresos, gastos y pagos.</div>
    <div class="view" style="gap:12px">
      ${cs.map(c=>row("card:"+c.id,c.name,`${c.type==="efectivo"?"efectivo":"débito"} · según la app ${money(cardState(c).balance)}`,cardState(c).balance)).join("")}
      ${row("cash","Efectivo en mano",`según la app ${money(cashState().balance)}`,cashState().balance)}
      ${accs.map(a=>row("acc:"+a.id,a.name,`apartado que cuenta para pagos${em[a.id]?` · ${money(em[a.id])} reservados`:""}`,+a.balance||0)).join("")}
    </div>
    <div class="note acc small" id="mnTot"></div>
    <div class="small muted">Para cambiar tus ingresos, pagos fijos, ahorro o hasta cuándo planear: <a href="#" data-act="planSettings">Ajustes del plan</a>.</div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="mnSave">Guardar</button></div>`);
  const tot=()=>{ let x=0; $$(".mnIn").forEach(i=>{ const k=i.dataset.k; let v=+i.value||0; if(k.startsWith("acc:")) v=Math.max(0,v-(em[k.slice(4)]||0)); x+=v; }); $("#mnTot").innerHTML=`Disponible para tus pagos: <b>${money(r2(x))}</b>`; };
  $$(".mnIn").forEach(i=>i.oninput=tot); tot();
  $("#mnSave").onclick=async()=>{ let n=0;
    for(const i of $$(".mnIn")){ if(i.value==="") continue; const v=r2(+i.value||0); const k=i.dataset.k;
      const pend=$(`.mnPend[data-k="${k}"]`); const pendIds=pend&&pend.checked?pend.dataset.ids.split(",").filter(Boolean):[];
      if(k==="cash"){ if(Math.abs(v-cashState().balance)>0.009){ const st=settings(); await put({...st,id:"settings",kind:"settings",cash:v,cashDate:todayS(),cashSetAt:Date.now(),cashCountIds:pendIds.length?[...new Set([...(st.cashCountIds||[]),...pendIds])]:(st.cashCountIds||[])}); n++; } }
      else if(k.startsWith("card:")){ const c=get(k.slice(5)); if(c&&Math.abs(v-cardState(c).balance)>0.009){ await put({...c,initialBalance:v,initialDate:todayS(),balanceSetAt:Date.now(),countIds:pendIds.length?[...new Set([...(c.countIds||[]),...pendIds])]:(c.countIds||[])}); n++; } }
      else if(k.startsWith("acc:")){ const a=get(k.slice(4)); if(a&&Math.abs(v-(+a.balance||0))>0.009){ await put({...a,balance:v,history:(a.history||[]).concat([{date:todayS(),amount:r2(v-(+a.balance||0)),type:"rendimiento"}])}); n++; } } }
    closeDialog(); toast(n?`Listo: actualicé ${n} saldo${n===1?"":"s"}; el plan ya parte de ahí`:"Sin cambios"); };
}
function vPlan(){
  const s=settings();
  const plan=buildPlan(); const ca=cashAvailable();
  const inc=all("flow").filter(f=>f.type==="ingreso"), fix=all("flow").filter(f=>f.type==="fijo");
  const ni=nextIncomes(60)[0];
  const chip=(label,val,act)=>`<button type="button" class="pchip" data-act="${act}"><span>${label}</span><b>${val}</b></button>`;
  return `<div class="spread"><h2>Plan de pagos</h2><button class="btn pri plusbtn" data-act="planAdd" aria-label="Agregar">＋</button></div>
  <div class="pchips">
    ${chip("Disponible hoy",money(ca.total),"moneyNow")}
    ${chip(inc.length?"Próximo ingreso":"Ingresos",inc.length&&ni?`${money(ni.amount)} · ${fDateS(ds(ni.date))}`:"Agregar","planSettings")}
    ${(()=>{ const fp=fixedPayments(); return chip("Pagos fijos al mes",fp.items.length?`${money(fp.monthly)} · ${fp.items.length}`:"Agregar","planSettings"); })()}
    ${chip("Ahorro, metas e inversión",`${money(r2(plan.saveTotal+plan.invTotal+(plan.goalTotal||0)))}`,"planSettings")}
    ${chip("Planeando",`hasta ${fDateS(ds(plan.end))}`,"planSettings")}
  </div>
  ${!plan.hasIncome?`<div class="note warn">Agrega tu sueldo con el botón ＋ para que el plan cuente con él.</div>`:""}
  ${(()=>{ const pr=[...all("account").filter(a=>a.prio&&!a.noMore&&["ahorro","inversion"].includes(accPurpose(a))),...all("goal").filter(g=>g.prio&&!g.noMore)];
    const any=all("account").some(a=>["ahorro","inversion"].includes(accPurpose(a)))||all("goal").length;
    if(pr.length) return `<div class="small muted" style="margin:-4px 0 4px">Prioridad en cada pago: <b>${pr.map(x=>esc(x.name)).join(", ")}</b> · trata de apartar el ${settings().priPct??10}% de cada ingreso, nunca menos del mínimo · <a href="#" data-act="priForm">cambiar</a></div>`;
    return any?`<div class="note acc small">¿Quieres que en cada pago se aparte algo para un fondo o meta (por ejemplo IVV o tu Fondo de emergencia), aunque sea poco? <a href="#" data-act="priForm">Elegir prioridad</a></div>`:""; })()}
  ${dupIncomes().map(([a,b])=>`<div class="note warn"><b>Tu ingreso "${esc(a.name)}" parece estar dos veces</b> (${money(+a.amount||0)} y ${money(+b.amount||0)}, los mismos días). Por eso el plan suma los dos y parece que te sobra más. ¿Con cuál te quedas?
    <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn sm" data-act="keepInc" data-id="${a.id}" data-drop="${b.id}">Quedarme con el de ${money(+a.amount||0)}${(+a.amount||0)===(+b.amount||0)?" (el primero)":""}</button><button type="button" class="btn sm" data-act="keepInc" data-id="${b.id}" data-drop="${a.id}">Quedarme con el de ${money(+b.amount||0)}${(+a.amount||0)===(+b.amount||0)?" (el segundo)":""}</button><button type="button" class="btn sm" data-act="planSettings">Ver mis ingresos</button></div></div>`).join("")}
  ${plan.totalShort>0?`<div class="note bad"><b>Al final del plan aún faltarían ${money(plan.totalShort)}.</b> Lo que no alcanzas a pagar completo se pasa a tu siguiente ingreso.${plan.totalInt>0?` Intereses estimados por pagar tarde las tarjetas: <b class="num">${money(plan.totalInt)}</b> (con IVA).`:""}</div>`
    : plan.periods.some(p=>p.lines.some(l=>l.short>0.009))?`<div class="note warn">Algunos pagos no se completan en su fecha; el resto se pasa a tu siguiente ingreso y queda cubierto.${plan.totalInt>0?` Intereses estimados: <b class="num">${money(plan.totalInt)}</b> (con IVA).`:""}</div>`
    : plan.periods.some(p=>p.lines.length)?`<div class="note good">Con tu dinero e ingresos alcanzas a pagar todo a tiempo hasta el ${fDate(ds(plan.end))}.</div>`:""}
  <div class="view" style="gap:12px">
  ${plan.periods.filter(p=>p.lines.length||p.save||p.inv||!p.isCash).map(p=>`<div class="period">
    <div class="period-h"><div><b>${p.isCash?"Desde hoy":"Al recibir "+((p.parts||[]).length>1?p.parts.map(x=>`${esc(x.name)} (${money(x.amount)})`).join(" + "):esc(p.label))}</b><div class="small muted">${fDateS(ds(p.start))} – ${fDateS(ds(p.end))}</div>${!p.isCash&&(p.fl||[]).length&&daysBetween(today(),p.start)<=3?`<button type="button" class="linkbtn" data-act="incLink" data-key="${p.fl[0]}:${ds(p.start)}">Ya me llegó</button>`:""}</div>
      <div class="num">${p.isCash?"":`<span style="color:var(--good)">+${money(p.income)}</span> · `}disponible ${money(p.availStart)}</div></div>
    <div class="period-b">
      ${p.lines.length?p.lines.map(l=>{ const o=l.o;
        if(o.kind==="compra") return `<div class="pline"><div class="what"><b>${planLineTitle(o)}</b><div class="small muted">Cómprala este día (${fDate(ds(o.date))}) · se paga el ${fDate(ds(o.pick.due))} con tu tarjeta</div>${planLineBtn(o)}</div><div class="num muted" style="text-align:right;white-space:nowrap">${money(o.full)}<div class="chip">con tarjeta</div></div></div>`;
        const title=(o.carried?"Completar: ":"")+planLineTitle(o);
        let info="";
        if(o.carried) info=`<div class="small muted">Resto que no alcanzaste a pagar antes</div>`;
        else if(o.kind==="tarjeta") info=`<div class="small"><b style="color:var(--accent)">Págala el ${fDate(ds(o.date))}</b>${o.why?` · ${esc(o.why)}`:""}</div>
          <div class="small muted">Puedes pagarla del ${fDateS(ds(o.window?o.window.from:o.date))} al ${fDate(ds(o.due))} (fecha límite) · pago total ${money(o.amount)}${o.stmt&&o.stmt.msi?` (incluye ${money(o.stmt.msi)} de MSI del mes)`:""}${o.stmt&&o.stmt.first?"":" · estimado"}</div>
          ${(o.subs||[]).length?`<div class="small muted">Incluye suscripciones: ${o.subs.map(x=>`${esc(x.name)} ${money(x.amt)} (${fDateS(ds(x.date))})`).join(" · ")}</div>`:""}
          ${(o.futs||[]).map(fu=>`<div class="small" style="color:var(--accent)">Incluye ${esc(fu.name)} (compra ${esc(futMethod({type:"card",card:o.card,months:fu.months}))}) <span class="chip acc">planeada</span>${fu.months?` ${fu.k+1} de ${fu.months} MSI`:""}: ${money(fu.amt)}${fu.fromSav.length?` · toma ${fu.fromSav.map(x=>`${money(x.amt)} de ${esc(x.acc.name)}`).join(" y ")}`:""}</div>`).join("")}`;
        else info=`${o.kind==="prestamo"?loanLineNote(l):""}<div class="small muted">${o.kind==="futuro"?"cómprala el":o.kind==="sub"?"se cobra el":"vence"} ${fDate(ds(o.date))}${o.kind==="sub"?(o.subCard?" · ten el saldo listo en esa cuenta":" · de tu efectivo"):""}</div>${o.kind==="futuro"&&o.fromSav&&o.fromSav.length?`<div class="small" style="color:var(--accent)">${o.fromSav.map(x=>`Toma ${money(x.amt)} de ${esc(x.acc.name)}`).join(" · ")}</div>`:""}`;
        const shortTxt=l.short>0.009?(l.carriedTo?`<div class="small" style="color:var(--warn)">Pagas ${money(l.pay)} ahora y el resto (${money(l.short)}) lo completas el ${fDateS(ds(l.carriedTo))}${l.interest?` · intereses aprox. ${money(l.interest)}`:""}</div>`:`<div class="small" style="color:var(--bad)">Faltan ${money(l.short)} al final del plan${l.interest?` · intereses aprox. ${money(l.interest)}`:""}</div>`):"";
        return `<div class="pline"><div class="what"><b>${title}</b>${info}${shortTxt}${planLineBtn(o)}</div>
        <div class="num" style="text-align:right;white-space:nowrap">${money(l.pay)}${l.short>0.009?`<div class="chip ${l.carriedTo?"warn":"bad"}">${l.carriedTo?"parcial":"falta"}</div>`:`<div class="chip good">completo</div>`}${l.extra>0.009?`<div class="chip acc" style="margin-top:4px">+${money(l.extra)} adelanto</div>`:""}</div></div>`; }).join("")
      :`<div class="muted small">Sin pagos en este periodo.</div>`}
      ${(p.goals||[]).map(x=>goalLine(p,x.g,x.amt,0,x.acc)).join("")}${(p.goalsDone||[]).map(x=>goalLine(p,x.g,0,x.amt,goalAccounts(x.g)[0])).join("")}
      ${fundLine(p,"ahorro",plan.sv)}
      ${fundLine(p,"inversion",plan.sv)}
      ${!p.isCash&&!p.save&&!p.inv&&p.lines.some(l=>l.short>0.009)?`<div class="small muted">Este periodo no alcanza para ahorrar: primero tus pagos.</div>`:""}
      ${p.priWant>0.009&&p.priGot<p.priWant-0.009?`<div class="small muted">Prioridad: querías apartar ${money(p.priWant)} (${settings().priPct??10}% de tu ingreso); con tus pagos de este periodo alcanzó ${money(p.priGot)}.</div>`:""}
      <div class="pline" style="border-top:1px solid var(--line);padding-top:8px"><span class="muted small">Te queda para gastos del día a día${p.dia>0.009?`<br><span style="font-size:11.5px">${p.left<p.dia-0.009?`<b style="color:var(--warn)">Ojo:</b> sueles gastar unos ${money(p.dia)} en estos ${p.days} días`:`sueles gastar unos ${money(p.dia)} en estos ${p.days} días`} (<a href="#" data-act="dailyForm">cambiar</a>)${p.left-p.spend>0.009?`; lo que no gastes (${money(r2(p.left-p.spend))}) pasa al siguiente periodo`:"; no pasa nada al siguiente periodo"}</span>`:""}</span><b class="num">${money(p.left)}</b></div>
    </div></div>`).join("")}
  </div>
  <div class="panel"><div class="panel-h"><h3>Saldo proyectado</h3><span class="small muted">siguiendo el plan</span></div>
    <div class="grid g-kpi" style="margin-bottom:12px">
      <div class="kpi"><span class="lbl">Entra</span><span class="num" style="color:var(--good)">${money(plan.incomeTotal+ca.total)}</span></div>
      <div class="kpi"><span class="lbl">Por pagar</span><span class="num">${money(plan.oblTotal)}</span></div>
      <div class="kpi"><span class="lbl">Para tu fondo</span><span class="num" style="color:var(--good)">${money(plan.saveTotal)}</span></div>
      <div class="kpi"><span class="lbl">Para invertir</span><span class="num">${money(plan.invTotal)}</span></div>
    </div>
    <div class="chart-box"><canvas id="chProj"></canvas></div></div>`;
}
function fundLine(p,purpose,sv){
  const amt=purpose==="ahorro"?p.save:p.inv, doneAmt=purpose==="ahorro"?p.saveDone:p.invDone;
  if(!(amt>0)&&!(doneAmt>0)) return "";
  const acc=purpose==="ahorro"?sv.saveAcc:sv.invAcc;
  const title=purpose==="ahorro"?"Aparta para tu fondo de ahorro":"Aparta para tu fondo de inversión";
  const canNow=p.start<=today();
  const right=doneAmt>0?`${money(doneAmt)}<div class="chip good">apartado</div>`:`${money(amt)}${canNow?`<div><button type="button" class="btn sm" data-act="didSave" data-purpose="${purpose}" data-amt="${amt}" data-per="${ds(p.start)}" style="margin-top:4px">Ya lo aparté</button></div>`:`<div class="chip">${fDateS(ds(p.start))}</div>`}`;
  return `<div class="pline"><div class="what"><b>${title}</b><div class="small muted">${acc?`a ${esc(acc.name)}`:(purpose==="ahorro"?"crea tu fondo en Ahorros":"por ejemplo en GBM+ o Cetes")}${purpose==="ahorro"&&p.saveWhy?` · ${esc(p.saveWhy)}`:""}</div></div><div class="num" style="text-align:right;white-space:nowrap;color:${purpose==="ahorro"?"var(--good)":"var(--accent)"}">${right}</div></div>`;
}
function goalLine(p,g,amt,doneAmt,acc){
  const canNow=p.start<=today();
  const right=doneAmt>0?`${money(doneAmt)}<div class="chip good">apartado</div>`:`${money(amt)}${canNow?`<div><button type="button" class="btn sm" data-act="didSave" data-purpose="meta" data-goal="${g.id}" data-amt="${amt}" data-per="${ds(p.start)}" style="margin-top:4px">Ya lo aparté</button></div>`:`<div class="chip">${fDateS(ds(p.start))}</div>`}`;
  return `<div class="pline"><div class="what"><b>Aparta para tu meta ${esc(g.name)}</b><div class="small muted">${acc?`a ${esc(acc.name)} · `:""}llevas ${money(goalSaved(g))} de ${money(g.target)}</div></div><div class="num" style="text-align:right;white-space:nowrap;color:${esc(g.color||"var(--accent)")}">${right}</div></div>`;
}
function fundAccount(purpose){
  const sv=saveConfig(); return purpose==="ahorro"?sv.saveAcc:sv.invAcc;
}
async function ensureFundAccount(purpose){
  let acc=fundAccount(purpose); if(acc) return acc;
  acc=await put({kind:"account",inst:"Otro",name:purpose==="ahorro"?"Fondo de ahorro":"Fondo de inversión",purpose,balance:0,rate:0,liquid:true,color:purpose==="ahorro"?"#D6D0C2":"#97C2EC",history:[],createdAt:Date.now()});
  return acc;
}
function fundDepositForm(purpose,amt,periodStart,goalId){
  const goal=purpose==="meta"?get(goalId):null;
  const acc=purpose==="meta"?(goal?goalAccounts(goal)[0]:null):fundAccount(purpose);
  const accs=purpose==="meta"?(goal?goalAccounts(goal):[]):all("account").filter(a=>accPurpose(a)===purpose);
  const title=purpose==="meta"?`Apartar para ${goal?goal.name:"tu meta"}`:purpose==="ahorro"?"Apartar a tu fondo de ahorro":"Apartar a tu fondo de inversión";
  const newLabel=purpose==="meta"?`Solo registrarlo en la meta`:`Nuevo: ${purpose==="ahorro"?"Fondo de ahorro":"Fondo de inversión"}`;
  openDialog(title,`
    <div class="fgrid">
      <label class="f">Monto<input type="number" id="fdAmt" step="0.01" inputmode="decimal" value="${amt||""}"></label>
      <label class="f">Fecha<input type="date" id="fdDate" value="${todayS()}"></label>
    </div>
    <div class="fgrid">
      <label class="f">Desde<select id="fdFrom">${fromOptions()}</select></label>
      <label class="f">A<select id="fdTo">${accs.map(a=>`<option value="${a.id}" ${acc&&a.id===acc.id?"selected":""}>${esc(a.name)} (${money(a.balance)})</option>`).join("")}<option value="__new" ${accs.length?"":"selected"}>${newLabel}</option></select></label>
    </div>
    <div class="small muted">Esto solo lo registra en la app: haz la transferencia en tu banco o app. Se resta de la cuenta "Desde" y se suma ${purpose==="meta"?"a tu meta":"al fondo"}.</div>
    <div class="small" id="fdErr" style="color:var(--bad)"></div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="fdSave">Guardar</button></div>`);
  $("#fdSave").onclick=async()=>{
    const v=+$("#fdAmt").value; if(!(v>0)){ $("#fdErr").textContent="Escribe cuánto apartaste."; return; }
    const to=$("#fdTo").value; const date=$("#fdDate").value||todayS(); let a=null;
    if(purpose==="meta"){
      if(to==="__new"){ const g=get(goalId); await put({...g,saved:r2((+g.saved||0)+v),history:(g.history||[]).concat([{date,amount:r2(v)}])}); }
      else a=get(to);
    } else {
      a=to==="__new"?(accs.length?await put({kind:"account",inst:"Otro",name:purpose==="ahorro"?"Fondo de ahorro":"Fondo de inversión",purpose,balance:0,rate:0,liquid:true,color:purpose==="ahorro"?"#D6D0C2":"#97C2EC",history:[],createdAt:Date.now()}):await ensureFundAccount(purpose)):get(to);
    }
    const tid=uid();
    if(a){ a=get(a.id)||a; await put({...a,balance:r2((+a.balance||0)+v),history:(a.history||[]).concat([{date,amount:r2(v),type:"deposito",tref:tid}])}); }
    await put({id:tid,kind:"transfer",fromId:$("#fdFrom").value,accountId:a?a.id:"",amount:r2(v),date,purpose:purpose==="meta"?"meta:"+goalId:purpose,periodStart:periodStart||"",createdAt:Date.now()});
    closeDialog(); toast(`Apartaste ${money(v)}${purpose==="meta"&&goal?" para "+goal.name:a?" a "+a.name:""}`);
  };
}
function planAddMenu(){
  openDialog("Agregar al plan",`<div class="addmenu">
    <button type="button" data-act="newFuture"><b>Compra futura</b><span>Algo que tienes que comprar o pagar; te digo cuándo y con qué</span></button>
    <button type="button" data-act="newSalary"><b>Sueldo o ingreso</b><span>Una vez, y la app calcula los siguientes</span></button>
    <button type="button" data-act="newFlow" data-type="fijo"><b>Pago fijo</b><span>Renta, luz, internet, colegiatura…</span></button>
    <button type="button" data-act="newSub"><b>Suscripción</b><span>Netflix, Spotify, iCloud… y en qué tarjeta se cobra</span></button>
    <button type="button" data-act="newLoan"><b>Crédito o préstamo</b><span>Sus pagos cuentan como pagos fijos</span></button>
    <button type="button" data-act="cashEdit"><b>Mi efectivo</b><span>Cuánto efectivo tienes hoy</span></button>
    <button type="button" data-act="planSettings"><b>Tu dinero y ajustes</b><span>Efectivo en mano, % para ahorrar y hasta cuándo planear</span></button>
  </div>`);
}
function planSettingsForm(){
  const s=settings(); const ca=cashAvailable();
  const inc=all("flow").filter(f=>f.type==="ingreso"), fix=all("flow").filter(f=>f.type==="fijo");
  const row=f=>`<div class="item" data-act="editFlow" data-id="${f.id}"><div class="main"><div class="title">${esc(f.name)}</div><div class="small muted">${FREQ[f.freq]}${f.freq==="mensual"?" · día "+f.day:f.freq==="unico"?" · "+fDateS(f.date):""}${f.active===false?" · pausado":""}</div></div><div class="num">${money(f.amount)}</div></div>`;
  openDialog("Tu dinero y ajustes",`
    <div class="note">Dinero disponible hoy: <b class="num">${money(ca.total)}</b>${ca.debits.length||ca.usable.length?`<div class="small muted" style="margin-top:4px">${[...ca.debits.map(d=>`${esc(d.card.name)} ${money(d.bal)}`),...ca.usable.map(d=>`${esc(d.acc.name)} ${money(d.bal)} (apartado)`)].join(" · ")}. Para cambiarlo, actualiza el saldo de cada cuenta; en cada apartado puedes elegir si cuenta aquí.</div>`:""}</div>
    <div class="fgrid">
      <label class="f">Efectivo en mano (hoy)<input type="number" id="sCash" step="0.01" inputmode="decimal" value="${cashState().balance||""}" placeholder="0.00"></label>
      <label class="f">Ahorro e inversión<select id="sMode"><option value="auto" ${(s.saveMode||"auto")==="auto"?"selected":""}>Automático, según lo que sobre</option><option value="fijo" ${s.saveMode==="fijo"?"selected":""}>Porcentaje fijo de cada ingreso</option></select></label>
      <label class="f" id="sPctL">% para tu fondo de ahorro<input type="number" id="sPct" min="0" max="100" value="${s.savePct??s.savingsPct??10}"></label>
      <label class="f" id="sInvL">% para invertir<input type="number" id="sInv" min="0" max="100" value="${s.invPct??5}"></label>
      <label class="f" id="sGoalL">% para tus metas<input type="number" id="sGoalPct" min="0" max="100" value="${s.goalPct??5}"></label>
      <label class="f">Meta del fondo de ahorro<input type="number" id="sFundGoal" step="100" inputmode="decimal" value="${+s.fundGoal>0?s.fundGoal:""}" placeholder="Automática: 3 meses"></label>
      <label class="f">Meta del fondo de inversión (opcional)<input type="number" id="sInvGoal" step="100" inputmode="decimal" value="${+s.invGoal>0?s.invGoal:""}" placeholder="Sin meta"></label>
      <label class="f">Planear al menos<select id="sHor">${[30,60,90,120].map(d=>`<option value="${d}" ${(+s.horizon||60)===d?"selected":""}>${d} días</option>`).join("")}</select></label>
    </div>
    ${(()=>{ const sv=saveConfig(); return `<div class="note small" id="sAutoInfo">En automático, después de tus pagos y de dejarte para tus gastos del día a día${sv.spendMonthly!=null?` (unos ${money(sv.spendMonthly)} al mes, según lo que has gastado)`:""}, se aparta el 60% de lo que sobre (mínimo 5% del ingreso; si sobra poco, 3%). Si tienes metas, ellas van primero: 40% a metas, 45% al fondo y 15% a invertir (con el fondo completo: 60% metas, 10% fondo, 30% inversión). Sin metas: 70% fondo y 30% inversión mientras el fondo no llegue a <b>${money(sv.fundTarget)}</b>; ya completo, 30% y 70%. Hoy tu fondo tiene <b>${money(sv.fundNow)}</b>.</div>`; })()}
    <div class="spread"><h3>Ingresos</h3><button class="btn sm" data-act="newIncome">＋ Otro ingreso</button></div>
    ${inc.length?`<div class="list">${inc.map(row).join("")}</div>`:`<p class="muted small">Aún no tienes ingresos.</p>`}
    ${(()=>{ const fp=fixedPayments();
      return `<div class="spread"><h3>Pagos fijos <span class="muted small" style="font-weight:600">${money(fp.monthly)} al mes</span></h3><div class="row" style="gap:6px"><button class="btn sm" data-act="newFlow" data-type="fijo">＋ Pago fijo</button><button class="btn sm" data-act="newSub">＋ Suscripción</button><button class="btn sm" data-act="newLoan">＋ Crédito</button></div></div>
      ${fp.items.length?`<div class="list">${fp.items.map(x=>`<div class="item" data-act="${x.kind==="prestamo"?"openLoan":x.kind==="sub"?"editSub":"editFlow"}" data-id="${x.id}"><div class="main"><div class="title">${esc(x.name)} ${x.kind==="prestamo"?`<span class="chip">crédito · ${x.j} de ${x.n}</span>`:x.kind==="sub"?`<span class="chip">suscripción</span>`:""}</div><div class="small muted">${esc(x.freq)}${x.next?` · siguiente ${fDateS(ds(x.next.date))}`:""}${x.card?` · ${x.kind==="sub"?"en":"con"} ${esc(x.card.name)}`:x.kind==="sub"?" · en efectivo":""} · ${money(x.monthly)} al mes</div></div><div class="num">${money(x.amount)}</div></div>`).join("")}</div>`:`<p class="muted small">Renta, luz, internet, créditos… lo que pagas sí o sí cada mes.</p>`}`; })()}`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cerrar</button><button class="btn pri" id="sSave">Guardar</button></div>`);
  const updMode=()=>{ const f=$("#sMode").value==="fijo"; $("#sPctL").hidden=!f; $("#sInvL").hidden=!f; $("#sGoalL").hidden=!f; $("#sAutoInfo").hidden=f; }; $("#sMode").onchange=updMode; updMode();
  $("#sSave").onclick=async()=>{ await put({...settings(),kind:"settings",id:"settings",fundGoal:+$("#sFundGoal").value||0,invGoal:+$("#sInvGoal").value||0,...((+$("#sCash").value||0)!==cashState().balance?{cash:+$("#sCash").value||0,cashDate:todayS(),cashSetAt:Date.now()}:{}),saveMode:$("#sMode").value,savePct:Math.min(100,Math.max(0,+$("#sPct").value||0)),invPct:Math.min(100,Math.max(0,+$("#sInv").value||0)),goalPct:Math.min(100,Math.max(0,+$("#sGoalPct").value||0)),savingsPct:Math.min(100,Math.max(0,+$("#sPct").value||0)),horizon:+$("#sHor").value||60}); closeDialog(); toast("Guardado"); };
}
afterRender.plan=()=>{
  const plan=buildPlan();
  const acc=cssv("--accent");
  if(!window.Chart||!$("#chProj")) return;
  charts.proj=new Chart($("#chProj"),{type:"line",data:{labels:plan.daily.map(d=>d.d.getDate()+" "+MES[d.d.getMonth()]),datasets:[{label:"Saldo",data:plan.daily.map(d=>d.bal),borderColor:acc,backgroundColor:"rgba(151,194,236,.25)",fill:true,stepped:true,pointRadius:0,borderWidth:2,
    segment:{borderColor:c=>c.p1.parsed.y<0?cssv("--bad"):acc}}]},
    options:baseChartOpts({plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>" "+money(c.parsed.y)}}},scales:{x:{ticks:{color:cssv("--muted"),maxTicksLimit:7,maxRotation:0},grid:{display:false}},y:{ticks:{color:cssv("--muted"),callback:v=>moneyK(v)},grid:{color:cssv("--line")},border:{display:false}}}})});
};

/* ---------- Créditos y préstamos ---------- */
function loanChip(st){
  if(!st.next) return `<span class="chip good">liquidado</span>`;
  if(st.overdue) return `<span class="chip bad">${st.overdue} vencido(s)</span>`;
  if(st.daysToNext<=5) return `<span class="chip warn">${st.daysToNext===0?"hoy":st.daysToNext===1?"mañana":"en "+st.daysToNext+" días"}</span>`;
  return `<span class="chip">${fDateS(ds(st.next.date))}</span>`;
}
function vCreditos(){
  const loans=all("loan");
  if(!loans.length) return `<h2>Créditos y préstamos</h2><div class="panel empty"><b>Registra tus créditos y préstamos</b><span>Préstamo personal, de nómina, auto, hipoteca, tienda departamental o con familia. Pon cuánto pagas, cada cuándo y cuántos pagos llevas: te digo cuánto falta y lo meto en tu plan de pagos.</span><button class="btn pri" data-act="newLoan">＋ Crédito o préstamo</button></div>`;
  const sts=loans.map(loanState);
  const rem=sts.reduce((s,x)=>s+x.remaining,0), mo=sts.filter(x=>x.next).reduce((s,x)=>s+x.monthly,0);
  const nx=sts.filter(x=>x.next).sort((a,b)=>a.next.date-b.next.date)[0];
  return `<div class="spread"><h2>Créditos y préstamos</h2><button class="btn pri" data-act="newLoan">＋ Crédito o préstamo</button></div>
  <div class="grid g-kpi">
    <div class="panel kpi"><span class="lbl">Te falta pagar</span><span class="val num">${money(rem)}</span><span class="sub">${sts.filter(x=>x.next).length} crédito(s) activo(s)</span></div>
    <div class="panel kpi"><span class="lbl">Pagas al mes</span><span class="val num">${money(mo)}</span><span class="sub">cuentan como pagos fijos en tu plan</span></div>
    ${nx?`<div class="panel kpi"><span class="lbl">Próximo pago</span><span class="val num">${money(nx.next.amt)}</span><span class="sub">${esc(nx.loan.name)} · ${fDate(ds(nx.next.date))}</span></div>`:""}
  </div>
  <div class="grid g-2">
    <div class="panel"><div class="list">${sts.map(x=>`<div class="item" data-act="openLoan" data-id="${x.loan.id}" style="flex-direction:column;align-items:stretch;gap:6px">
      <div class="spread"><b><span class="dot" style="background:${x.loan.color};margin-right:6px"></span>${esc(x.loan.name)} <span class="chip">${esc(x.loan.ltype||"")}</span>${get(x.loan.payCardId)?` <span class="chip acc">${esc(get(x.loan.payCardId).name)}</span>`:""}</b>${loanChip(x)}</div>
      <div class="bar"><i style="width:${x.paidAmt/(x.totalToPay||1)*100}%;background:${x.loan.color}"></i></div>
      <div class="spread small muted"><span>${x.done} de ${x.n} pagos · ${x.variable?`pago variable${x.next?`, el siguiente ${money(x.amtOf(x.next.j))}`:""}`:`${money(x.cuota)} ${(LOAN_FREQ[x.loan.freq]||"").toLowerCase()}`}</span><span>falta <b class="num" style="color:var(--fg)">${money(x.remaining)}</b></span></div>
      ${x.next?(()=>{ const w=+x.loan.want||0; const sg=loanSuggest(x.loan); const f=w?loanFinish(x.loan,w):null;
        const why=!sg?"fuera de tu plan":sg.short>0.009?"no alcanza completo":!w?"lo que debes":sg.extra>=sg.wantExtra-0.009?"te alcanza":sg.extra>0.009?`+${money(sg.extra)} de adelanto`:"solo lo que debes";
        return `<div class="loancols">
        <div><span>Debes pagar</span><b class="num">${money(x.next.amt)}</b><small>${fDateS(ds(x.next.date))}</small></div>
        <button type="button" data-act="loanWant" data-id="${x.loan.id}"><span>Te gustaría pagar</span><b class="num">${w?money(w):"Poner"}</b><small>${f&&f.saved?`${f.saved} pago${f.saved===1?"":"s"} menos`:"para terminar antes"}</small></button>
        <div class="${sg&&sg.extra>0.009?"good":""}"><span>El plan sugiere</span><b class="num">${sg?money(sg.pay):"—"}</b><small>${why}</small></div></div>`; })():""}</div>`).join("")}</div></div>
    <div class="panel"><div class="panel-h"><h3>Todo lo que debes</h3><span class="small muted">tarjetas y créditos</span></div><div class="chart-box"><canvas id="chDebt"></canvas></div></div>
  </div>`;
}
afterRender.creditos=()=>{
  const el=$("#chDebt"); if(!el) return;
  const rows=[...all("card").filter(c=>c.type==="credito").map(c=>{ const st=cardState(c); return [c.name,st.debt,c.color]; }),...all("loan").map(l=>{ const st=loanState(l); return [l.name,st.remaining,l.color]; })].filter(r=>r[1]>0.009).sort((a,b)=>b[1]-a[1]);
  if(!rows.length){ el.parentElement.innerHTML=`<div class="empty">No debes nada. 🎉</div>`; return; }
  const tot=rows.reduce((s,r)=>s+r[1],0);
  charts.debt=new Chart(el,{type:"doughnut",data:{labels:rows.map(r=>r[0]),datasets:[{data:rows.map(r=>r2(r[1])),backgroundColor:rows.map(r=>r[2]),borderColor:cssv("--surface"),borderWidth:2}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:"62%",plugins:{legend:{position:"right",labels:{color:cssv("--muted"),boxWidth:10,usePointStyle:true,font:{size:11}}},tooltip:{callbacks:{label:c=>` ${c.label}: ${money(c.parsed)} (${Math.round(c.parsed/tot*100)}%)`}}}}});
};
function loanForm(l){
  const isNew=!l; l=l||{ltype:"Personal",freq:"mensual",color:CARD_COLORS[(all("loan").length+3)%CARD_COLORS.length],paidBefore:0,nextDate:todayS()};
  openDialog(isNew?"Nuevo crédito o préstamo":"Editar crédito",`
    <div class="fgrid">
      <label class="f">Nombre<input type="text" id="lName" value="${esc(l.name||"")}" placeholder="Ej. Préstamo Banorte"></label>
      <label class="f">Tipo<select id="lType">${LOAN_TYPES.map(t=>`<option ${t===l.ltype?"selected":""}>${t}</option>`).join("")}</select></label>
      <label class="f">Se paga con<select id="lCard"><option value="">Efectivo u otra cuenta</option>${all("card").filter(c=>c.type!=="efectivo"&&!isVales(c)).map(c=>`<option value="${c.id}" ${c.id===l.payCardId?"selected":""}>${esc(c.name)} (${c.type==="credito"?"crédito":"débito"})</option>`).join("")}</select></label>
    </div>
    <div class="fgrid">
      <label class="f"><span id="lCuotaT">Pago de cada vez</span><input type="number" id="lCuota" step="0.01" inputmode="decimal" value="${l.cuota||""}" placeholder="0.00"></label>
      <label class="f">Cada cuándo<select id="lFreq">${Object.entries(LOAN_FREQ).map(([k,v])=>`<option value="${k}" ${k===l.freq?"selected":""}>${v}</option>`).join("")}</select></label>
    </div>
    <label class="f">Me gustaría pagar cada vez (opcional)<input type="number" id="lWant" step="50" inputmode="decimal" value="${+l.want||""}" placeholder="Para terminar antes"></label>
    <div class="fgrid">
      <label class="f">Número total de pagos<input type="number" id="lTotal" min="1" step="1" inputmode="numeric" value="${l.total||""}" placeholder="Ej. 24"></label>
      <label class="f">Pagos que ya hiciste<input type="number" id="lPb" min="0" step="1" inputmode="numeric" value="${l.paidBefore||0}"></label>
      <label class="f">Fecha de tu siguiente pago<input type="date" id="lNext" value="${l.nextDate||todayS()}"></label>
    </div>
    <label class="row small" style="font-weight:600"><input type="checkbox" id="lVar" ${l.variable?"checked":""}> El pago cambia (no pago lo mismo cada vez)</label>
    <div id="lVarBox" class="view" style="gap:8px">
      <div class="small muted">Escribe cuánto vas a pagar en cada pago que falta. Los que dejes vacíos usan el pago base.</div>
      <div class="tbl-wrap" style="max-height:300px;overflow-y:auto"><table><thead><tr><th>#</th><th>Fecha</th><th class="r">Monto</th></tr></thead><tbody id="lSch"></tbody></table></div>
      <div class="row"><button type="button" class="btn sm" id="lFill">Llenar vacíos con el pago base</button><button type="button" class="btn sm" id="lClear">Borrar montos</button></div>
    </div>
    <div class="fgrid">
      <label class="f">Monto que te prestaron (opcional)<input type="number" id="lPrin" step="0.01" inputmode="decimal" value="${l.principal||""}"></label>
      <label class="f">Tasa anual % (opcional)<input type="number" id="lRate" step="0.1" value="${l.rate||""}"></label>
    </div>
    <div><div class="small muted" style="font-weight:600;margin-bottom:6px">Color</div><div class="swatches" id="lsw" data-sel="${l.color}">${CARD_COLORS.map(col=>`<button type="button" style="background:${col}" data-col="${col}" class="${col===l.color?"on":""}" aria-label="Color ${col}"></button>`).join("")}</div></div>
    <div class="note" id="lInfo"></div>
    <div class="small" id="lErr" style="color:var(--bad)"></div>`,
    `<div class="confirm" id="delZone">${isNew?"":`<button class="btn danger" data-act="askDelete" data-id="${l.id}">Borrar</button>`}</div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="lSave">Guardar</button></div>`);
  $$("#lsw button").forEach(b=>b.onclick=()=>{ $$("#lsw button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); });
  const sch={}; (Array.isArray(l.schedule)?l.schedule:[]).forEach((v,i)=>{ if(+v>0) sch[i+1]=+v; });
  const vals=()=>({c:+$("#lCuota").value||0, n:Math.floor(+$("#lTotal").value||0), pb:Math.max(0,Math.floor(+$("#lPb").value||0)), pr:+$("#lPrin").value||0, v:$("#lVar").checked});
  const amounts=({c,n,v})=>Array.from({length:n},(_,i)=> v&&sch[i+1]>0?sch[i+1]:c);
  const drawSch=()=>{ const {n,pb,v}=vals(); $("#lVarBox").hidden=!v; $("#lCuotaT").textContent=v?"Pago base (el más común)":"Pago de cada vez"; if(!v) return;
    if(!n){ $("#lSch").innerHTML=`<tr><td colspan="3" class="muted small">Primero pon el número total de pagos.</td></tr>`; return; }
    const anchor=pd($("#lNext").value||todayS()), fq=$("#lFreq").value, day=anchor.getDate(); let rows="";
    for(let j=Math.min(pb,n)+1;j<=n&&j<=Math.min(pb,n)+120;j++){ rows+=`<tr><td>${j}</td><td class="small">${fDate(ds(stepDate(anchor,fq,j-pb-1,day)))}</td><td class="r"><input type="number" step="0.01" inputmode="decimal" data-j="${j}" value="${sch[j]||""}" placeholder="${$("#lCuota").value||"0.00"}" style="max-width:140px;padding:7px 9px;font-size:14px"></td></tr>`; }
    $("#lSch").innerHTML=rows||`<tr><td colspan="3" class="muted small">Ya no te faltan pagos.</td></tr>`;
    $$("#lSch input").forEach(i=>i.oninput=()=>{ const x=+i.value; if(x>0) sch[+i.dataset.j]=x; else delete sch[+i.dataset.j]; info(); }); };
  const info=()=>{ const o=vals();
    if(!o.n||(!o.c&&!o.v)){ $("#lInfo").textContent="Pon el pago y el número de pagos para ver cuánto te falta."; return; }
    const am=amounts(o); const tot=am.reduce((s,x)=>s+x,0); const pend=am.slice(Math.min(o.pb,o.n)).reduce((s,x)=>s+x,0);
    $("#lInfo").innerHTML=`En total pagarás <b class="num">${money(tot)}</b>${o.pr?` (<b class="num">${money(Math.max(0,tot-o.pr))}</b> de intereses y comisiones)`:""}. Llevas <b>${Math.min(o.pb,o.n)} de ${o.n}</b> pagos; te faltan <b>${Math.max(0,o.n-o.pb)}</b> pagos = <b class="num">${money(pend)}</b>.`; };
  ["#lCuota","#lTotal","#lPb","#lPrin"].forEach(id=>$(id).oninput=()=>{ if(id!=="#lPrin") drawSch(); info(); });
  ["#lNext","#lFreq","#lVar"].forEach(id=>$(id).onchange=()=>{ drawSch(); info(); });
  $("#lFill").onclick=()=>{ const {c,n,pb}=vals(); if(!c) return; for(let j=pb+1;j<=n;j++) if(!(sch[j]>0)) sch[j]=c; drawSch(); info(); };
  $("#lClear").onclick=()=>{ Object.keys(sch).forEach(k=>delete sch[k]); drawSch(); info(); };
  drawSch(); info();
  $("#lSave").onclick=async()=>{
    const name=$("#lName").value.trim(), o=vals();
    if(!name){ $("#lErr").textContent="Ponle un nombre al crédito."; return; }
    if(!(o.n>=1)){ $("#lErr").textContent="Escribe el número total de pagos."; return; }
    if(!(o.c>0) && !(o.v && Array.from({length:o.n-o.pb},(_,i)=>sch[o.pb+i+1]).every(x=>x>0))){ $("#lErr").textContent=o.v?"Escribe el pago base o el monto de cada pago que falta.":"Escribe cuánto pagas cada vez."; return; }
    if(o.pb>o.n){ $("#lErr").textContent=`Los pagos que ya hiciste deben ser de 0 a ${o.n}.`; return; }
    const schedule=o.v?Array.from({length:o.n},(_,i)=>r2(sch[i+1]||0)):[];
    const base=o.c>0?o.c:(schedule.find(x=>x>0)||0);
    await put({...(l.id?l:{}),kind:"loan",name,ltype:$("#lType").value,payCardId:$("#lCard").value,cuota:r2(base),variable:o.v,schedule,freq:$("#lFreq").value,total:o.n,paidBefore:o.pb,nextDate:$("#lNext").value||todayS(),principal:o.pr,rate:+$("#lRate").value||0,want:r2(+$("#lWant").value||0),color:$("#lsw .on")?.dataset.col||CARD_COLORS[0],createdAt:l.createdAt||Date.now()});
    closeDialog(); toast(isNew?"Crédito agregado":"Crédito guardado");
  };
}
function loanDetail(id){
  const l=get(id); if(!l) return; const st=loanState(l);
  const rows=[]; for(let j=st.done+1;j<=st.n&&rows.length<24;j++) rows.push({j,date:st.dueOf(j),amt:j===st.done+1?st.next.amt:st.amtOf(j)});
  openDialog(esc(l.name),`
    <div class="grid g-kpi">
      <div class="kpi"><span class="lbl">Falta pagar</span><span class="num">${money(st.remaining)}</span></div>
      <div class="kpi"><span class="lbl">Pagado</span><span class="num">${money(st.paidAmt)}</span></div>
      <div class="kpi"><span class="lbl">Pagos</span><span class="num">${st.done} de ${st.n}</span></div>
      <div class="kpi"><span class="lbl">${st.variable?"Siguiente pago (variable)":"Pago "+(LOAN_FREQ[l.freq]||"").toLowerCase()}</span><span class="num">${money(st.next?st.amtOf(st.next.j):st.cuota)}</span></div>
    </div>
    <div class="bar"><i style="width:${st.paidAmt/(st.totalToPay||1)*100}%;background:${l.color}"></i></div>
    ${st.next?(()=>{ const sg=loanSuggest(l); const w=+l.want||0; return `<div class="note ${w?"good":""}"><b>Debes pagar ${money(st.next.amt)}</b> el ${fDate(ds(st.next.date))}.${w?` Te gustaría pagar <b>${money(w)}</b>${sg?`; con tus gastos de ese periodo, el plan sugiere <b>${money(sg.pay)}</b>${sg.extra>0.009?` (${money(sg.extra)} se adelantan)`:""}`:""}.`:""} <a href="#" data-act="loanWant" data-id="${l.id}">${w?"Cambiar":"¿Quieres pagar más para terminar antes?"}</a></div>`; })():""}
    ${get(l.payCardId)?`<div class="note acc">Se paga con <b>${esc(get(l.payCardId).name)}</b>${get(l.payCardId).type==="credito"?". Su pago se suma a lo que tienes que pagar de esa tarjeta.":". Cada pago se descuenta del saldo de esa cuenta."}</div>`:""}
    ${st.principal?`<div class="note">Te prestaron <b class="num">${money(st.principal)}</b> y pagarás en total <b class="num">${money(st.totalToPay)}</b>: <b class="num">${money(st.interest)}</b> son intereses y comisiones${l.rate?` (tasa anual ${l.rate}%)`:""}.</div>`:""}
    ${st.overdue?`<div class="note bad">Tienes <b>${st.overdue}</b> pago(s) con fecha vencida. Si ya los pagaste, regístralos con “Registrar pago”.</div>`:""}
    <h3>Pagos que faltan</h3>
    ${rows.length?`<div class="tbl-wrap"><table><thead><tr><th>#</th><th>Fecha</th><th class="r">Monto</th><th>Estado</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.j}</td><td>${fDate(ds(r.date))}</td><td class="r num">${money(r.amt)}</td><td>${r.date<today()?`<span class="chip bad">vencido</span>`:`<span class="chip">pendiente</span>`}</td></tr>`).join("")}</tbody></table></div>${st.n-st.done>rows.length?`<p class="small muted">y ${st.n-st.done-rows.length} pagos más.</p>`:""}`:`<div class="note good">¡Crédito liquidado!</div>`}
    <h3>Pagos registrados</h3>
    ${st.pb?`<p class="small muted">${st.pb} pago(s) hechos antes de registrarlo.</p>`:""}
    ${st.pays.length?`<div class="list">${st.pays.slice().reverse().map(p=>`<div class="item" style="cursor:default"><span class="thumb" style="background:var(--good-soft);color:var(--good)">$</span><div class="main"><div class="title">Pago ${fDate(p.date)}${p.note?` · ${esc(p.note)}`:""}</div></div><span class="num" style="color:var(--good)">${money(p.amount)}</span><button class="btn sm ghost" data-act="delPay" data-id="${p.id}" aria-label="Borrar pago">✕</button></div>`).join("")}</div>`:`<p class="muted small">Aún no registras pagos aquí.</p>`}`,
    `<div class="confirm" id="delZone"><button class="btn danger" data-act="askDelete" data-id="${l.id}">Borrar</button></div><div class="row"><button class="btn" data-act="editLoan" data-id="${l.id}">${st.variable?"Editar o cambiar montos":"Editar"}</button>${st.next?`<button class="btn pri" data-act="payLoan" data-id="${l.id}">Registrar pago</button>`:""}</div>`);
}
function loanPayForm(id){
  const loans=all("loan").filter(l=>loanState(l).next); if(!loans.length){ toast("No tienes créditos con pagos pendientes"); return; }
  id=id&&get(id)?id:loans[0].id;
  openDialog("Pago de crédito",`
    <div class="fgrid">
      <label class="f">Crédito<select id="lpLoan">${loans.map(l=>`<option value="${l.id}" ${l.id===id?"selected":""}>${esc(l.name)}</option>`).join("")}</select></label>
      <label class="f">Fecha<input type="date" id="lpDate" value="${todayS()}"></label>
    </div>
    <div id="lpQuick" class="row"></div>
    <label class="f">Monto<input type="number" id="lpAmt" step="0.01" inputmode="decimal" placeholder="0.00"></label>
    <label class="f" id="lpFromL">Pagado desde<select id="lpFrom"></select></label>
    <label class="f">Nota (opcional)<input type="text" id="lpNote"></label>
    <div id="lpPrev"></div><div class="small" id="lpErr" style="color:var(--bad)"></div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="lpSave">Guardar pago</button></div>`);
  const prev=()=>{ const st=loanState(get($("#lpLoan").value)); const a=+$("#lpAmt").value||0; if(!a){ $("#lpPrev").innerHTML=""; return; }
    const after=Math.min(st.totalToPay,st.paidAmt+a), done=st.doneFor(after);
    $("#lpPrev").innerHTML=`<div class="note good">Con este pago llevas <b>${done} de ${st.n}</b> pagos. Te faltaría <b class="num">${money(Math.max(0,st.totalToPay-after))}</b>.</div>`; };
  const fill=()=>{ const st=loanState(get($("#lpLoan").value));
    const ln=get($("#lpLoan").value); $("#lpFromL").hidden=!!(ln&&ln.payCardId); $("#lpFrom").innerHTML=fromOptions();
    $("#lpQuick").innerHTML=[["Siguiente pago",st.next.amt],["Liquidar todo",st.remaining]].filter((x,i,a)=>x[1]>0&&(i===0||x[1]!==a[0][1])).map(([t,v])=>`<button type="button" class="btn sm" data-amt="${v}">${t}: ${money(v)}</button>`).join("");
    $$("#lpQuick [data-amt]").forEach(b=>b.onclick=()=>{ $("#lpAmt").value=b.dataset.amt; prev(); });
    if(!$("#lpAmt").value) $("#lpAmt").value=st.next.amt; prev(); };
  $("#lpLoan").onchange=()=>{ $("#lpAmt").value=""; fill(); }; $("#lpAmt").oninput=prev; fill();
  $("#lpSave").onclick=async()=>{ const a=+$("#lpAmt").value; if(!(a>0)){ $("#lpErr").textContent="Escribe el monto que pagaste."; return; }
    const ln=get($("#lpLoan").value); const fromId=ln&&ln.payCardId?"":$("#lpFrom").value;
    await put({kind:"loanpay",loanId:$("#lpLoan").value,amount:r2(a),date:$("#lpDate").value||todayS(),fromId,note:$("#lpNote").value.trim(),createdAt:Date.now()});
    closeDialog(); toast("Pago de crédito registrado"); };
}

/* ---------- Compras futuras ---------- */
function futMethod(pk){
  if(!pk) return "";
  return pk.type==="card"?`con ${pk.card.name}${pk.months?` a ${pk.months} MSI`:""}`:pk.type==="sav"?`con tu apartado ${pk.cashName}`:`con ${pk.cashName||"efectivo o débito"}`;
}
function futPlanStatus(fid){
  const plan=buildPlan(); const lines=plan.periods.flatMap(p=>p.lines);
  const cash=lines.find(l=>l.o.kind==="futuro"&&!l.o.carried&&l.o.fut&&l.o.fut.id===fid&&l.o.k===0);
  if(cash){ const paid=r2(cash.pay+cash.completions.reduce((s,c)=>s+c.amt,0)); return {type:"cash",line:cash,paidNow:cash.pay,completions:cash.completions,rest:Math.max(0,r2(cash.o.amount-paid)),fromSav:cash.o.fromSav}; }
  const card=lines.find(l=>l.o.kind==="tarjeta"&&!l.o.carried&&(l.o.futs||[]).some(f=>f.fid===fid&&f.k===0));
  if(card){ const paid=r2(card.pay+card.completions.reduce((s,c)=>s+c.amt,0)); return {type:"card",line:card,fu:card.o.futs.find(f=>f.fid===fid&&f.k===0),complete:card.short<=0.009,completions:card.completions,rest:Math.max(0,r2(card.o.amount-paid))}; }
  return null;
}
function planStatusHtml(r){
  const st=futPlanStatus(r.f.id); const p=r.pick; if(!p) return "";
  const cmpl=c=>c.map(x=>`${money(x.amt)} el ${fDateS(ds(x.date))}`).join(", ");
  if(!st) return `<div class="small muted" style="margin-top:6px">Se paga después del periodo que cubre tu plan.</div>`;
  if(st.type==="cash"){
    if(st.line.short<=0.009) return `<div style="margin-top:6px">En tu plan: ese día pagas <b class="num">${money(st.paidNow)}</b>${st.fromSav.length?` y tomas ${st.fromSav.map(x=>`${money(x.amt)} de ${esc(x.acc.name)}`).join(" y ")}`:""}. Completo.</div>`;
    return `<div style="margin-top:6px">En tu plan: ese día alcanzas a pagar <b class="num">${money(st.paidNow)}</b>${st.completions.length?` y lo completas con ${cmpl(st.completions)}`:""}.${st.rest>0.009?` Al final del plan aún faltarían <b class="num">${money(st.rest)}</b>.`:""}</div>`;
  }
  const co=st.line.o;
  return `<div style="margin-top:6px">En tu plan: se paga junto con ${esc(co.card.name)} el <b>${fDate(ds(co.date))}</b> (fecha límite ${fDateS(ds(co.due))})${st.fu.months?`, primera de ${st.fu.months} mensualidades de ${money(st.fu.amt)}`:""}.${st.complete?"":` Ese pago de la tarjeta queda incompleto: alcanzas ${money(st.line.pay)}${st.completions.length?` y completas ${cmpl(st.completions)}`:""}${st.rest>0.009?`; faltarían ${money(st.rest)}`:""}.`}</div>`;
}
function recoText(r){
  const p=r.pick, f=r.f;
  if(p&&p.forced){
    const why=r.options.filter(o=>o.why).map(o=>`<li>${o.type==="card"?esc(o.card.name):esc(o.cashName||"Efectivo o débito")}: ${esc(o.why)}</li>`).join("");
    const how=p.type==="card"?`${esc(futMethod(p))} el ${fDate(ds(p.date))} y se paga hasta el ${fDate(ds(p.due))}`:`${esc(futMethod(p))} el ${fDate(ds(p.date))}`;
    return `<div class="note warn"><b>No te alcanza completo el ${fDate(ds(r.by))}, pero ya está en tu plan de pagos.</b>
      <div style="margin-top:4px">Lo puse ${how}.${p.savTotal>0.009?` Usa <b class="num">${money(p.savTotal)}</b> de tus apartados.`:""}</div>
      ${planStatusHtml(r)}
      <div class="small" style="margin-top:6px">Para que alcance: cambia la fecha, págala a meses sin intereses${f.allowSavings?"":", permite usar tus apartados"} o elige otra tarjeta.</div></div>`;
  }
  if(!p){
    const why=r.options.filter(o=>o.why).map(o=>`<li>${o.type==="card"?esc(o.card.name):esc(o.cashName||"Efectivo o débito")}: ${esc(o.why)}</li>`).join("");
    return `<div class="note bad"><b>No te alcanza el ${fDate(ds(r.by))}.</b>${why?`<ul style="margin:6px 0 0;padding-left:18px">${why}</ul>`:""}
      <div class="small" style="margin-top:6px">Prueba con una fecha límite más lejana, a meses sin intereses${f.allowSavings?"":", o permitiendo usar tus apartados"}.</div></div>`;
  }
  const sav=p.payments.flatMap(x=>x.fromSav); const savTxt=sav.length?`<div style="margin-top:6px">Para cubrirlo toma <b>${[...new Map(sav.map(x=>[x.acc.id,{acc:x.acc,amt:0}])).values()].map(v=>{ v.amt=sav.filter(x=>x.acc.id===v.acc.id).reduce((s,x)=>s+x.amt,0); return `${money(v.amt)} de ${esc(v.acc.name)}`; }).join(" y ")}</b>.</div>`:"";
  if(p.type==="sav") return `<div class="note ${p.savShort>0.009?"warn":"good"}"><b>Se paga el ${fDate(ds(p.date))} solo con tu apartado ${esc(p.cashName)}.</b>${savTxt}${p.savShort>0.009?`<div style="margin-top:4px">Tu apartado no alcanza: faltan <b>${money(p.savShort)}</b>, que el plan toma de tu dinero. Deposita más al apartado o cambia el monto.</div>`:`<div style="margin-top:4px">No usa tus tarjetas ni el dinero de tus cuentas; ese dinero ya está reservado.</div>`}${planStatusHtml(r)}</div>`;
  if(p.type==="card"){ const prevCut=lastCutOnOrBefore(p.card,addDays(p.date,-1)); const right=daysBetween(prevCut,p.date)<=1;
  return `<div class="note good"><b>Compra el ${fDate(ds(p.date))} ${esc(futMethod(p))}.</b>
    <div style="margin-top:4px">${right?`Es justo después del corte del ${fDateS(ds(prevCut))}: `:""}entra en el corte del ${fDateS(ds(p.cut))} y la pagas hasta el <b>${fDate(ds(p.due))}</b>, ${p.float} días después de comprarla.${p.months?` Pagarás <b class="num">${money(p.cuota)}</b> al mes.`:` Págala completa ese día para no generar intereses.`} La tarjeta quedaría al ${Math.round(p.utilAfter*100)}% de uso.</div>${savTxt}${planStatusHtml(r)}</div>`; }
  return `<div class="note good"><b>Compra el ${fDate(ds(p.date))} ${esc(futMethod(p))}.</b><div style="margin-top:4px">${p.savNeed>0?"Con tus ingresos no alcanza sin descuadrar tus otros pagos.":"Ese día ya tienes el dinero sin descuadrar tus otros pagos."}</div>${savTxt}${planStatusHtml(r)}</div>`;
}
function vFuturos(){
  const recs=recommendFutures(); const done=all("future").filter(f=>f.done);
  const accs=all("account");
  const head=`<div class="spread"><h2>Compras futuras</h2><button class="btn pri" data-act="newFuture">＋ Compra futura</button></div>`;
  if(!recs.length&&!done.length) return head+`<div class="panel empty"><b>¿Qué tienes que comprar o pagar pronto?</b><span>Agrega gastos que vienen: regalos, seguro, laptop, viaje… Te digo qué día y con qué tarjeta te conviene, si puedes hacerlo a meses y si hace falta tomar dinero de tus apartados.</span><button class="btn pri" data-act="newFuture">＋ Compra futura</button></div>`;
  const tot=recs.reduce((s,r)=>s+(+r.f.amount||0),0);
  return head+`<div class="note">Cada compra se hace en la fecha que pusiste; esa fecha no se mueve. Elijo con qué pagarla entre las opciones que marcaste: reviso que la tarjeta tenga crédito y que con tus ingresos te alcance para pagarla a tiempo. Lo que dice aquí es lo mismo que sale en tu plan de pagos.${!accs.length?` <a href="#dinero-ahorros">Agrega tus apartados</a> para que pueda usarlos.`:""}</div>
  <div class="spread"><span class="muted">${recs.length} compra(s) por hacer</span><b class="num">${money(tot)}</b></div>
  <div class="view" style="gap:12px">${recs.map(r=>{ const f=r.f; const alts=r.options.filter(o=>o!==r.pick);
    return `<div class="period"><div class="period-h"><div><b>${esc(f.name)}</b> <span class="chip">${esc(f.category||"Otros")}</span><div class="small muted">el ${fDate(ds(r.by))} <span class="chip">fecha fija</span>${f.msiMax>1?` · se puede a ${f.msiMax} MSI`:""}${f.allowSavings?" · puede usar apartados":""}</div></div><span class="num" style="font-size:18px;text-align:right">${money(f.amount)}${(f.parts||[]).length?`<div class="small muted" style="font-size:12px;font-weight:600">falta de ${money(+f.total||0)}</div>`:""}</span></div>
      <div class="period-b">${(earmarks().byFut[f.id]||[]).length?`<div class="small" style="color:var(--good)">Reservado para esta compra: ${earmarks().byFut[f.id].map(x=>`${money(x.amt)} en ${esc(x.acc.name)}`).join(" y ")}.</div>`:""}${(f.parts||[]).length?`<div class="small" style="color:var(--good)">Ya pagaste ${money(f.parts.reduce((x,y)=>x+(+y.amt||0),0))} (${f.parts.map(x=>`${money(x.amt)} el ${fDateS(x.date)}`).join(", ")}). Lo que falta sigue en tu plan.</div>`:""}${recoText(r)}
      ${alts.length?`<details><summary class="small muted" style="cursor:pointer">Otras opciones (${alts.length})</summary><div class="tbl-wrap"><table><thead><tr><th>Con</th><th>Comprar el</th><th>Pagas hasta</th><th class="r">Días</th><th>Nota</th></tr></thead><tbody>${alts.map(o=>`<tr><td>${o.type==="card"?esc(o.card.name)+(o.months?` · ${o.months} MSI`:""):esc(o.cashName||"Efectivo o débito")}</td><td>${o.date?fDateS(ds(o.date)):"—"}</td><td>${o.due?fDateS(ds(o.due)):o.date?fDateS(ds(o.date)):"—"}</td><td class="r num">${o.float??"0"}</td><td class="small">${esc(o.why||(o.type==="card"&&o.utilAfter>0.7?"Uso alto de la tarjeta":o.savNeed>0?"Requiere usar apartados":"Buena opción"))}</td></tr>`).join("")}</tbody></table></div></details>`:""}
      <div class="row" style="justify-content:flex-end"><button class="btn sm" data-act="editFuture" data-id="${f.id}">Editar</button><button class="btn sm pri" data-act="buyFuture" data-id="${f.id}">Ya lo compré</button></div></div></div>`; }).join("")}</div>
  ${done.length?`<details><summary class="muted small" style="cursor:pointer">${done.length} compra(s) ya hechas</summary>${done.map(f=>`<div class="small" style="padding:4px 0">✓ ${esc(f.name)} · ${money(+f.doneAmount||+f.amount||0)}${+f.doneAmount&&+f.total&&Math.abs(f.total-f.doneAmount)>0.009?` <span class="muted">(planeado ${money(f.total)})</span>`:""}${f.doneDate?" · "+fDateS(f.doneDate):""} <button class="btn sm ghost" data-act="editFuture" data-id="${f.id}">Ver</button></div>`).join("")}</details>`:""}`;
}
function futureForm(f){
  const isNew=!f; f=f||{category:"Otros",payWith:"auto",msiMax:0,allowSavings:false,savingsIds:[],by:ds(addDays(today(),30))};
  const cards=all("card"); const accs=all("account");
  const pl0=futPayList(f); const chosen=new Set(Array.isArray(f.payCards)&&f.payCards.length?f.payCards:(f.payWith&&f.payWith!=="auto"?[...pl0.credit,...(pl0.onlyCash?["efectivo"]:pl0.debits)]:[]));
  const tipo={credito:"crédito",debito:"débito",efectivo:"efectivo"};
  openDialog(isNew?"Nueva compra futura":"Editar compra futura",`
    <div class="fgrid">
      <label class="f">Qué vas a comprar o pagar<input type="text" id="uName" value="${esc(f.name||"")}" placeholder="Ej. Laptop, regalos, seguro del auto"></label>
      <label class="f">${(f.parts||[]).length?"Lo que falta pagar":"Monto"}<input type="number" id="uAmt" step="0.01" inputmode="decimal" value="${f.amount||""}"></label>
    </div>
    <div class="fgrid">
      <label class="f">Fecha de la compra o pago (fija)<input type="date" id="uBy" value="${f.by||""}"></label>
      <label class="f">Categoría<select id="uCat">${CATS.map(c=>`<option ${c===f.category?"selected":""}>${c}</option>`).join("")}</select></label>
    </div>
    <div><div class="small muted" style="font-weight:700;margin-bottom:8px">¿Con qué lo puedes pagar?</div>
      <div class="paychips">${cards.filter(c=>!isVales(c)).map(c=>`<label><input type="checkbox" class="uPay" value="${c.id}" ${chosen.has(c.id)?"checked":""}><span class="dot" style="background:${c.color}"></span>${esc(c.name)} <span class="muted small">${tipo[c.type]||""}</span></label>`).join("")}<label><input type="checkbox" class="uPay" value="efectivo" ${chosen.has("efectivo")?"checked":""}>Efectivo</label></div>
      <div class="small muted" style="margin-top:6px">Marca una o varias. Si no marcas ninguna, la app elige la que más te convenga.</div></div>
    <div><div class="small muted" style="font-weight:600;margin-bottom:6px">¿La tienda da meses sin intereses?</div>${seg("umsi",[["0","No"],["3","3"],["6","6"],["9","9"],["12","12"],["18","18"],["24","24"]],String(+f.msiMax||0))}</div>
    <label class="row small"><input type="checkbox" id="uSav" ${f.allowSavings?"checked":""}> Puede tomar dinero de mis apartados</label>
    <div id="uOnlyBox" style="padding-left:22px">${seg("uonly",[["0","Si hace falta"],["1","Solo con apartados"]],f.onlySav?"1":"0")}<div class="small muted" id="uOnlyHelp" style="margin-top:6px"></div></div>
    <div id="uSavBox" class="view" style="gap:6px;padding-left:22px">${accs.length?accs.map(a=>`<label class="row small"><input type="checkbox" class="uAcc" value="${a.id}" ${(f.savingsIds||[]).includes(a.id)?"checked":""}> ${esc(a.name)} · ${money(a.balance)}${a.liquid===false?` <span class="chip">desde ${a.availFrom?fDateS(a.availFrom):"plazo"}</span>`:""}</label>`).join("")+`<span class="small muted">Si no marcas ninguno, puede usar cualquiera.</span>`:`<span class="small muted">Aún no tienes apartados. Agrégalos en la pestaña Ahorros.</span>`}</div>
    <label class="f">Notas<input type="text" id="uNote" value="${esc(f.notes||"")}"></label>
    <div class="small" id="uErr" style="color:var(--bad)"></div>`,
    `<div class="confirm" id="delZone">${isNew?"":`<button class="btn danger" data-act="askDelete" data-id="${f.id}">Borrar</button>`}</div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="uSave">Guardar</button></div>`);
  $$('[data-seg="umsi"] button').forEach(b=>b.onclick=()=>{ $$('[data-seg="umsi"] button').forEach(x=>x.classList.remove("on")); b.classList.add("on"); });
  const upd=()=>{ const on=$("#uSav").checked, only=on&&segVal("uonly")==="1"; $("#uSavBox").hidden=!on; $("#uOnlyBox").hidden=!on;
    const pc=$(".paychips"); if(pc&&pc.parentElement) pc.parentElement.hidden=only;
    $("#uOnlyHelp").textContent=only?"Se paga con el dinero de los apartados que marques abajo; no usa tus tarjetas ni el dinero de tus cuentas. Ese dinero queda reservado para esta compra.":"Primero usa tu dinero y tus tarjetas; si no alcanza, toma de los apartados que marques."; };
  $$('[data-seg="uonly"] button').forEach(b=>b.onclick=()=>{ $$('[data-seg="uonly"] button').forEach(x=>x.classList.remove("on")); b.classList.add("on"); upd(); });
  $("#uSav").onchange=upd; upd();
  $("#uSave").onclick=async()=>{
    const name=$("#uName").value.trim(), amt=+$("#uAmt").value;
    if(!name||!(amt>0)){ $("#uErr").textContent="Escribe qué es y cuánto cuesta."; return; }
    if(!$("#uBy").value){ $("#uErr").textContent="Pon la fecha en que vas a comprarlo o pagarlo."; return; }
    if($("#uSav").checked&&segVal("uonly")==="1"&&!$$(".uAcc:checked").length){ $("#uErr").textContent="Marca de qué apartado(s) se va a pagar."; return; }
    await put({...(f.id?f:{}),kind:"future",name,amount:r2(amt),from:"",by:$("#uBy").value,category:$("#uCat").value,payCards:$$(".uPay:checked").map(x=>x.value),payWith:$$(".uPay:checked").length?"lista":"auto",msiMax:+segVal("umsi"),allowSavings:$("#uSav").checked,onlySav:$("#uSav").checked&&segVal("uonly")==="1",savingsIds:$$(".uAcc:checked").map(x=>x.value),notes:$("#uNote").value.trim(),done:!!f.done,createdAt:f.createdAt||Date.now()});
    closeDialog(); toast(isNew?"Compra futura agregada":"Guardado");
  };
}
function buyFuture(id){
  const f=get(id); if(!f) return; const r=recommendFutures().find(x=>x.f.id===id); const p=r&&r.pick;
  expForm({link:"fut:"+id,fromFuture:id,amount:f.amount,desc:f.name,category:f.category||"Otros",date:todayS(),cardId:p&&p.type==="card"?p.card.id:(p&&p.debit?p.debit.id:""),msi:p&&p.type==="card"?p.months:0,photos:[],notes:f.notes||""});
}

/* ---------- Apartados ---------- */
function accountForm(a){
  const isNew=!a; a=a||{inst:"Mercado Pago",liquid:true,color:CAT_COLORS[(all("account").length+2)%CAT_COLORS.length],balance:0,history:[]};
  openDialog(isNew?"Nuevo apartado":"Editar apartado",`
    <div class="fgrid">
      <label class="f">Dónde está<select id="aInst">${INSTS.map(i=>`<option ${i===a.inst?"selected":""}>${i}</option>`).join("")}</select></label>
      <label class="f">Nombre del apartado<input type="text" id="aName" value="${esc(a.name||"")}" placeholder="Ej. Reserva MP, Cajita Nu"></label>
    </div>
    <div class="fgrid">
      ${!isNew?`<label class="f">Saldo actual<input type="number" id="aBalE" step="0.01" inputmode="decimal" value="${+a.balance||0}"></label>`:""}
      ${isNew?`<label class="f">Saldo actual<input type="number" id="aBal" step="0.01" inputmode="decimal"></label>
      <label class="f" id="aSrcL">¿De dónde sale este dinero?<select id="aSrc"><option value="">Ya estaba ahí (no sale de ninguna tarjeta)</option>${moneyAccOpts("").replace(/<optgroup label="Apartados">[\s\S]*?<\/optgroup>/,"").replace(/ selected/g,"")}</select></label>`:""}
      <label class="f">Rendimiento anual % (GAT)<input type="number" id="aRate" step="0.01" value="${a.rate||""}" placeholder="Ej. 13"></label>
    </div>
    <div><div class="small muted" style="font-weight:700;margin-bottom:6px">¿Para qué es?</div>${seg("apur",PURPOSES,accPurpose(a))}</div>
    <div id="aGoalBox" class="fgrid">
      <label class="f">¿Para qué meta?<select id="aGoal">${all("goal").map(g=>`<option value="${g.id}" ${a.goalId===g.id?"selected":""}>${esc(g.name)} (${money(g.target)})</option>`).join("")}<option value="__new" ${all("goal").length?"":"selected"}>＋ Nueva meta con este nombre</option></select></label>
      <label class="f" id="aGoalTgtL">Monto de la meta<input type="number" id="aGoalTgt" step="0.01" inputmode="decimal" placeholder="Ej. 3000"></label>
    </div>
    <div class="small muted" id="aPurHelp"></div>
    <label class="row small" style="font-weight:600"><input type="checkbox" id="aNoMore" ${a.noMore?"checked":""}> Ya está completo: no apartar más dinero aquí</label>
    <div id="aPriBox"><label class="small" style="font-weight:600;display:flex;flex-wrap:nowrap;align-items:center;gap:8px"><input type="checkbox" id="aPri" ${a.prio?"checked":""} style="flex:0 0 auto;margin:0"> <span>Prioridad: apartar algo en cada pago, aunque sea poco</span></label>
      <label class="f" id="aPriMinL" style="padding-left:22px;margin-top:6px">Mínimo en cada pago (opcional)<input type="number" id="aPriMin" step="1" inputmode="decimal" value="${+a.priMin||""}" placeholder="Si lo dejas vacío: $15 o 1% de tu ingreso"></label></div>
    <label class="row small" style="font-weight:600"><input type="checkbox" id="aUsable" ${accUsable(a)?"checked":""}> Contar este dinero como disponible para mis pagos</label>
    <div id="aForBox" class="view" style="gap:10px;padding-left:22px">
      <label class="f">¿Es para un pago a futuro?<select id="aFor"><option value="">No, es para cualquier pago</option>${all("future").filter(f=>!f.done||f.id===a.forFut).map(f=>`<option value="${f.id}" ${a.forFut===f.id?"selected":""}>${esc(f.name)} · ${money(+f.amount||0)}${f.by?` · ${fDateS(f.by)}`:""}</option>`).join("")}</select></label>
      <div id="aForAmtBox" class="view" style="gap:10px">${seg("afor",[["total","Todo el apartado"],["parcial","Solo una parte"]],+a.forAmt>0?"parcial":"total")}
        <label class="f" id="aForAmtL">¿Cuánto de este apartado?<input type="number" id="aForAmt" step="0.01" inputmode="decimal" value="${+a.forAmt||""}" placeholder="Ej. 1500"></label></div>
      <div class="small muted" id="aForHelp"></div>
    </div>
    ${seg("aliq",[["1","Lo saco cuando quiera"],["0","Está a plazo"]],a.liquid===false?"0":"1")}
    <label class="f" id="aFromL">Disponible a partir de<input type="date" id="aFrom" value="${a.availFrom||""}"></label>
    <div><div class="small muted" style="font-weight:600;margin-bottom:6px">Color</div><div class="swatches" id="asw" data-sel="${a.color}">${[...CAT_COLORS,...CARD_COLORS.slice(0,12)].map(col=>`<button type="button" style="background:${col}" data-col="${col}" class="${col===a.color?"on":""}" aria-label="Color ${col}"></button>`).join("")}</div></div>
    <div class="small" id="aErr" style="color:var(--bad)"></div>`,
    `<div class="confirm" id="delZone">${isNew?"":`<button class="btn danger" data-act="askDelete" data-id="${a.id}">Borrar</button>`}</div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="aSave">Guardar</button></div>`);
  $$('[data-seg="aliq"] button').forEach(b=>b.onclick=()=>{ $$('[data-seg="aliq"] button').forEach(x=>x.classList.remove("on")); b.classList.add("on"); $("#aFromL").hidden=segVal("aliq")==="1"; });
  $("#aFromL").hidden=segVal("aliq")==="1";
  const help={ahorro:"Cuenta para tu fondo de ahorro (emergencias).",inversion:"Cuenta para tu fondo de inversión.",meta:"Es para algo específico: no cuenta para tu fondo de ahorro y el plan le aparta dinero con prioridad.",gastar:"Es dinero para usar: cuenta como disponible para tus pagos."};
  const updPur=()=>{ const v=segVal("apur"); $("#aGoalBox").hidden=v!=="meta"; $("#aGoalTgtL").hidden=$("#aGoal").value!=="__new"; $("#aPurHelp").textContent=help[v]||""; };
  $$('[data-seg="apur"] button').forEach(b=>b.onclick=()=>{ $$('[data-seg="apur"] button').forEach(x=>x.classList.remove("on")); b.classList.add("on"); if(b.dataset.v==="gastar") $("#aUsable").checked=true; updPur(); if(typeof updFor==="function") try{ updFor(); }catch(e){} });
  $("#aGoal").onchange=updPur; updPur();
  const updPri=()=>{ $("#aPriBox").hidden=segVal("apur")==="gastar"; $("#aPriMinL").hidden=!$("#aPri").checked; };
  $("#aPri").onchange=updPri; $$('[data-seg="apur"] button').forEach(b=>b.addEventListener("click",updPri)); updPri();
  const updFor=()=>{ const on=$("#aUsable").checked; $("#aForBox").hidden=!on; const fid=$("#aFor").value; const f=get(fid); $("#aForAmtBox").hidden=!fid; const part=segVal("afor")==="parcial"; $("#aForAmtL").hidden=!part;
    if(!all("future").some(x=>!x.done)){ $("#aForHelp").textContent="Cuando tengas compras futuras, aquí puedes reservar este dinero para una de ellas."; return; }
    $("#aForHelp").textContent=!fid?"Si es para algo en específico (las muelas, un viaje…), elígelo y el plan usará este dinero primero para pagarlo."
      :`Ese dinero queda reservado para ${f?f.name:"esa compra"}: el plan lo usa primero para pagarla y ya no lo cuenta para tus otros pagos.${part?" Lo demás del apartado sigue disponible.":" Si el apartado tiene más de lo que cuesta, lo que sobra sigue disponible; si tiene menos, el resto sale de tu dinero normal."}`; };
  $$('[data-seg="afor"] button').forEach(b=>b.onclick=()=>{ $$('[data-seg="afor"] button').forEach(x=>x.classList.remove("on")); b.classList.add("on"); updFor(); });
  $("#aUsable").onchange=updFor; $("#aFor").onchange=updFor; updFor();
  $$("#asw button").forEach(b=>b.onclick=()=>{ $$("#asw button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); });
  $("#aSave").onclick=async()=>{
    const inst=$("#aInst").value, name=$("#aName").value.trim()||inst;
    const pur=segVal("apur")||"ahorro"; let goalId="";
    if(pur==="meta"){ if($("#aGoal").value==="__new"){ const tg=+$("#aGoalTgt").value; if(!(tg>0)){ $("#aErr").textContent="Escribe el monto de la meta."; return; } const g=await put({kind:"goal",name,target:r2(tg),saved:0,history:[],color:$("#asw .on")?.dataset.col||CAT_COLORS[0],deadline:""}); goalId=g.id; } else goalId=$("#aGoal").value; }
    const forFut=$("#aUsable").checked?$("#aFor").value:""; const forPart=!!forFut&&segVal("afor")==="parcial"; const forAmt=forPart?r2(+$("#aForAmt").value||0):0;
    if(forPart&&!(forAmt>0)){ $("#aErr").textContent="Escribe cuánto de este apartado es para esa compra."; return; }
    const o={...a,kind:"account",inst,name,purpose:pur,goalId,forFut,forAmt,usable:$("#aUsable").checked,noMore:$("#aNoMore").checked,prio:pur!=="gastar"&&$("#aPri").checked,priMin:r2(+$("#aPriMin").value||0),rate:+$("#aRate").value||0,liquid:segVal("aliq")==="1",availFrom:segVal("aliq")==="1"?"":$("#aFrom").value,color:$("#asw .on")?.dataset.col||CAT_COLORS[0]};
    if(!isNew&&$("#aBalE")&&$("#aBalE").value!==""){ const nb=r2(+$("#aBalE").value||0), cur=get(a.id)||a; const d=r2(nb-(+cur.balance||0)); if(Math.abs(d)>0.009){ o.balance=nb; o.history=(cur.history||[]).concat([{date:todayS(),amount:d,type:"rendimiento"}]); } }
    if(isNew){ const b=+$("#aBal").value||0; o.balance=r2(b); o.history=b?[{date:todayS(),amount:r2(b),type:"inicial"}]:[]; o.createdAt=Date.now(); }
    const src=isNew&&$("#aSrc")?$("#aSrc").value:"";
    const saved=await put(o);
    if(src&&saved.balance>0){ await linkInflow(saved.id,0,src,todayS()); closeDialog(); toast(`Apartado guardado: ${money(saved.balance)} salieron de ${accName(src)}`); return; }
    closeDialog(); toast("Apartado guardado");
  };
}
function accountMenu(id){ const a=get(id); if(!a) return;
  openDialog(`Editar · ${esc(a.name)}`,`<div class="addmenu">
    <button type="button" data-act="accDeposit" data-id="${a.id}"><b>Depositar a este apartado</b><span>Pasar dinero de una tarjeta o de tu efectivo a ${esc(a.name)}</span></button>
    <button type="button" data-act="accTransfer" data-id="${a.id}"><b>Transferir de aquí</b><span>Sacar dinero de ${esc(a.name)} a una tarjeta, a tu efectivo o a otro apartado</span></button>
    <button type="button" data-act="editAccount" data-id="${a.id}"><b>Cambiar datos del apartado</b><span>Nombre, para qué es, rendimiento y saldo</span></button>
  </div>`,`<span></span><button class="btn" data-act="openAccount" data-id="${a.id}">Volver</button>`);
}
function accountDetail(id){
  const a=get(id); if(!a) return;
  const typ={inicial:"Saldo inicial",deposito:"Depósito",retiro:"Retiro",rendimiento:"Rendimientos / ajuste",transferencia:"Transferencia"};
  openDialog(esc(a.name),`
    <div class="spread"><span class="num" style="font-size:26px">${money(a.balance)}</span><span class="chip">${esc(a.inst)}</span></div>
    <div class="small muted">${a.rate?`Rinde ${a.rate}% anual · aprox. ${money((+a.balance||0)*a.rate/100/12)} al mes antes de impuestos · `:""}${a.liquid===false?`Disponible ${a.availFrom?"desde el "+fDate(a.availFrom):"al vencer el plazo"}`:"Disponible cuando quieras"}</div>
    ${a.forFut&&get(a.forFut)&&!get(a.forFut).done?(()=>{ const amt=earmarks().byAcc[a.id]||0; return `<div class="note acc small">Reservado para <b>${esc(get(a.forFut).name)}</b>: ${money(amt)}${+a.forAmt>0?` de este apartado`:""}. El plan usa este dinero primero para pagarla. <a href="#" data-act="editAccount" data-id="${a.id}">Cambiar</a></div>`; })():""}
    ${looseRetiros(a.id).length?`<div class="note warn small">Tienes ${looseRetiros(a.id).length} retiro(s) de este apartado que no llegaron a ninguna cuenta. <a href="#" data-act="fixRetiros" data-id="${a.id}">Decir a dónde fueron</a></div>`:""}
    <h3>Movimientos</h3>
    ${(a.history||[]).length?`<div class="list">${a.history.slice().reverse().map(h=>`<div class="item" style="cursor:default"><div class="main"><div class="title">${typ[h.type]||"Movimiento"}${h.other?` ${h.type==="deposito"?"·":h.amount<0?"a":"de"} ${esc(h.other)}`:""}</div><div class="small muted">${fDate(h.date)}${h.type==="retiro"&&!h.ref&&h.amount<0?` · <a href="#" data-act="fixRetiros" data-id="${a.id}">¿a dónde fue?</a>`:""}${looseInflow(a,h)?` · <a href="#" data-act="inflowSrc" data-id="${a.id}" data-i="${a.history.indexOf(h)}">¿de qué tarjeta salió?</a>`:""}${(()=>{ const d=depOfHist(a,h); return d?` · <a href="#" data-act="editDep" data-id="${d.id}">Editar</a>`:h.ref&&get(h.ref)?` · <a href="#" data-act="editInc" data-id="${h.ref}">Editar</a>`:""; })()}</div></div><span class="num" style="color:${h.amount<0?"var(--bad)":"var(--good)"}">${h.amount<0?"":"+"}${money(h.amount)}</span></div>`).join("")}</div>`:`<p class="muted small">Sin movimientos.</p>`}`,
    `<div class="confirm" id="delZone"><button class="btn danger" data-act="askDelete" data-id="${a.id}">Borrar</button></div><button class="btn pri" data-act="accMenu" data-id="${a.id}">Editar</button>`);
}

/* ---------- Ahorros ---------- */
function fundsHtml(){
  const sv=saveConfig(); const pl=buildPlan();
  const nextOf=k=>{ const per=pl.periods.find(x=>(k==="ahorro"?x.save:x.inv)>0); return per?{date:per.start,amt:k==="ahorro"?per.save:per.inv}:null; };
  const ns=nextOf("ahorro"), ni=nextOf("inversion");
  const pctF=Math.min(100,sv.fundNow/(sv.fundTarget||1)*100), pctI=sv.invTarget?Math.min(100,sv.invNow/sv.invTarget*100):null;
  const names=k=>all("account").filter(a=>accPurpose(a)===k).map(a=>esc(a.name)).join(", ");
  return `<div class="grid g-2">
    <section class="hero soft"><div class="eyebrow">Fondo de ahorro</div><div class="big">${money(sv.fundNow)}</div>
      <div class="sub2" style="margin-top:4px;font-size:13px">Meta ${money(sv.fundTarget)}${sv.fundAuto?" (3 meses de tus pagos y gastos)":""} · para emergencias, lo puedes sacar cuando quieras</div>
      <div class="meter"><i style="width:${pctF}%"></i></div><div class="sub2" style="font-size:12px;margin-top:6px">${pctF>=100?"¡Meta cumplida!":`Llevas el ${Math.round(pctF)}% · faltan ${money(Math.max(0,sv.fundTarget-sv.fundNow))}`}</div>
      <div class="row-stats"><div class="stat"><span>Siguiente apartado</span><b>${ns?`${money(ns.amt)} · ${fDateS(ds(ns.date))}`:"—"}</b></div><div class="stat"><span>El plan aparta</span><b>${money(pl.saveTotal)}</b></div></div>
      <label class="stopline"><input type="checkbox" data-act="toggleStop" data-k="fundStop" ${settings().fundStop?"checked":""}> Fondo completo: ya no apartar más dinero aquí</label>
      <div class="refreshline"><span>${names("ahorro")||"Aún no tiene cuenta"}</span><button type="button" class="btn sm" data-act="fundDeposit" data-purpose="ahorro">＋ Apartar</button></div></section>
    <section class="hero"><div class="eyebrow">Fondo de inversión</div><div class="big">${money(sv.invNow)}</div>
      <div style="color:var(--ink-muted);margin-top:4px;font-size:13px">${sv.invTarget?`Meta ${money(sv.invTarget)} · `:""}rinde aprox. ${money(sv.invYield)} al mes · para hacer crecer tu dinero a largo plazo</div>
      ${pctI!=null?`<div class="meter"><i style="width:${pctI}%"></i></div><div style="font-size:12px;margin-top:6px;color:var(--ink-muted)">Llevas el ${Math.round(pctI)}%</div>`:""}
      <div class="row-stats"><div class="stat"><span>Siguiente apartado</span><b>${ni?`${money(ni.amt)} · ${fDateS(ds(ni.date))}`:"—"}</b></div><div class="stat"><span>El plan aparta</span><b>${money(pl.invTotal)}</b></div></div>
      <label class="stopline" style="color:var(--ink-fg)"><input type="checkbox" data-act="toggleStop" data-k="invStop" ${settings().invStop?"checked":""}> Fondo completo: ya no apartar más dinero aquí</label>
      <div class="refreshline" style="color:var(--ink-muted)"><span>${names("inversion")||"Aún no tiene cuenta"}</span><button type="button" class="btn sm" data-act="fundDeposit" data-purpose="inversion" style="background:rgba(255,255,255,.12);color:#fff">＋ Apartar</button></div></section>
  </div>`;
}
function vAccounts(){
  const accs=all("account");
  if(!accs.length) return `<div class="spread"><h2>Ahorros</h2></div>${fundsHtml()}<div class="panel empty"><b>¿Dónde tienes guardado tu dinero?</b><span>Agrega tus apartados e inversiones: Mercado Pago, Openbank, GBM+, Nu, Klar, Cetes… con su saldo y rendimiento. Así sabes cuánto tienes y la app puede usarlos para tus compras futuras si se lo permites.</span><button class="btn pri" data-act="newAccount">＋ Apartado</button></div>`;
  const tot=accs.reduce((s,a)=>s+(+a.balance||0),0), liq=accs.filter(a=>accAvailable(a,today())).reduce((s,a)=>s+(+a.balance||0),0);
  const yieldM=accs.reduce((s,a)=>s+(+a.balance||0)*(+a.rate||0)/100/12,0);
  const lr=looseRetiros();
  return `<div class="spread"><h2>Ahorros</h2><div class="row" style="gap:6px"><button class="btn" data-act="newTransfer">⇄ Transferir</button><button class="btn pri" data-act="newAccount">＋ Apartado</button></div></div>
  ${lr.length?`<div class="note warn"><b>${lr.length} retiro${lr.length===1?"":"s"} de tus apartados (${money(lr.reduce((x,r)=>x-(+r.h.amount||0),0))}) no ${lr.length===1?"llegó":"llegaron"} a ninguna cuenta.</b> <a href="#" data-act="fixRetiros">Decir a dónde fueron</a> para que se sumen a tu tarjeta de débito.</div>`:""}
  <div class="grid g-kpi">
    <div class="panel kpi"><span class="lbl">En apartados</span><span class="val num">${money(tot)}</span><span class="sub">${accs.length} apartado(s)</span></div>
    <div class="panel kpi"><span class="lbl">Disponible hoy</span><span class="val num">${money(liq)}</span><span class="sub">${money(tot-liq)} a plazo</span></div>
    <div class="panel kpi"><span class="lbl">Rendimiento al mes</span><span class="val num" style="color:var(--good)">${money(yieldM)}</span><span class="sub">aprox., antes de impuestos</span></div>
  </div>
  ${fundsHtml()}
  <div class="grid g-2">
    <div class="panel"><div class="list">${accs.slice().sort((a,b)=>(+b.balance||0)-(+a.balance||0)).map(a=>`<div class="item" data-act="openAccount" data-id="${a.id}">
      <span class="thumb" style="background:${a.color}22;color:${a.color}">${esc(a.inst.slice(0,2))}</span>
      <div class="main"><div class="title">${esc(a.name)}</div><div class="row small muted" style="gap:6px"><span>${esc(a.inst)}</span><span class="chip">${esc(purposeLabel(a))}</span>${accUsable(a)?`<span class="chip acc">cuenta para pagos</span>`:""}${a.forFut&&get(a.forFut)&&!get(a.forFut).done?`<span class="chip warn">para ${esc(get(a.forFut).name)}${+a.forAmt>0?` · ${money(a.forAmt)}`:""}</span>`:""}${a.noMore?`<span class="chip good">completo</span>`:""}${a.rate?`<span class="chip good">${a.rate}% anual</span>`:""}${accAvailable(a,today())?"":`<span class="chip">desde ${a.availFrom?fDateS(a.availFrom):"plazo"}</span>`}</div>
        <label class="pstop"><input type="checkbox" data-act="toggleNoMore" data-kind="acc" data-id="${a.id}" ${a.noMore?"checked":""}> Completo: no apartar más</label></div>
      <div class="num">${money(a.balance)}</div></div>`).join("")}</div></div>
    <div class="panel"><div class="panel-h"><h3>Dónde está tu dinero</h3></div><div class="chart-box"><canvas id="chAcc"></canvas></div></div>
  </div>`;
}
function vAhorros(){
  const goals=all("goal");
  const tot=goals.reduce((s,g)=>s+goalSaved(g),0), tgt=goals.reduce((s,g)=>s+(+g.target||0),0);
  const pl=buildPlan(); const planFor=g=>{ let t=0, first=null; pl.periods.forEach(p=>(p.goals||[]).forEach(x=>{ if(x.g.id===g.id){ t=r2(t+x.amt); if(!first) first={date:p.start,amt:x.amt}; } })); return {t,first}; };
  return vAccounts()+`<div class="spread"><h2 style="font-size:17px">Metas de ahorro</h2><button class="btn" data-act="newGoal">＋ Meta de ahorro</button></div>
  ${goals.length?`<div class="grid g-kpi"><div class="panel kpi"><span class="lbl">Ahorrado</span><span class="val num">${money(tot)}</span><span class="sub">${tgt?Math.round(tot/tgt*100)+"% de tus metas":""}</span></div>
    <div class="panel kpi"><span class="lbl">Falta para tus metas</span><span class="val num">${money(Math.max(0,tgt-tot))}</span></div></div>
  <div class="grid g-2">
    <div class="panel"><div class="list">${goals.map(g=>{ const sv_=goalSaved(g); const pct=g.target?Math.min(1,sv_/g.target):0; let per=""; const pf=planFor(g); const ac=goalAccounts(g);
      if(g.deadline&&g.target>sv_){ const mo=Math.max(1,(pd(g.deadline).getFullYear()-today().getFullYear())*12+pd(g.deadline).getMonth()-today().getMonth()); per=`Ahorra ${money((g.target-sv_)/mo)} al mes para llegar el ${fDate(g.deadline)}`; }
      if(pf.first) per=(per?per+" · ":"")+`el plan le aparta ${money(pf.first.amt)} el ${fDateS(ds(pf.first.date))}`;
      if(ac.length) per=(per?per+" · ":"")+`en ${ac.map(a=>esc(a.name)).join(", ")}`;
      return `<div class="item" data-act="openGoal" data-id="${g.id}" style="flex-direction:column;align-items:stretch;gap:6px">
        <div class="spread"><b><span class="dot" style="background:${g.color};margin-right:6px"></span>${esc(g.name)}${g.noMore?` <span class="chip good">no apartar más</span>`:""}</b><span class="num">${money(sv_)} <span class="muted">/ ${money(g.target)}</span></span></div>
        <div class="bar"><i style="width:${pct*100}%;background:${g.color}"></i></div>
        <div class="spread small muted"><span>${per||(pct>=1?"¡Meta cumplida!":"")}</span><span>${Math.round(pct*100)}%</span></div>
        <label class="pstop"><input type="checkbox" data-act="toggleNoMore" data-kind="goal" data-id="${g.id}" ${g.noMore?"checked":""}> Completa o en pausa: no apartar más</label></div>`;}).join("")}</div></div>
    <div class="panel"><div class="panel-h"><h3>Aportes por mes</h3></div><div class="chart-box"><canvas id="chSave"></canvas></div></div>
  </div>`:`<div class="panel empty"><b>Crea tu primera meta</b><span>Fondo de emergencia, viaje, enganche… registra cuánto llevas y cuánto quieres juntar.</span><button class="btn pri" data-act="newGoal">＋ Meta de ahorro</button></div>`}`;
}
afterRender.ahorros=()=>{
  const ca=$("#chAcc");
  if(ca){ const accs=all("account").filter(a=>+a.balance>0); const tot=accs.reduce((s,a)=>s+(+a.balance),0);
    charts.acc=new Chart(ca,{type:"doughnut",data:{labels:accs.map(a=>a.name),datasets:[{data:accs.map(a=>r2(a.balance)),backgroundColor:accs.map(a=>a.color),borderColor:cssv("--surface"),borderWidth:2}]},
      options:{responsive:true,maintainAspectRatio:false,cutout:"62%",plugins:{legend:{position:"right",labels:{color:cssv("--muted"),boxWidth:10,usePointStyle:true,font:{size:11}}},tooltip:{callbacks:{label:c=>` ${c.label}: ${money(c.parsed)} (${Math.round(c.parsed/(tot||1)*100)}%)`}}}}}); }
  if(!$("#chSave")) return;
  const months=[]; for(let i=5;i>=0;i--){ const d=new Date(today().getFullYear(),today().getMonth()-i,1); months.push(ds(d).slice(0,7)); }
  const goals=all("goal");
  charts.save=new Chart($("#chSave"),{type:"bar",data:{labels:months.map(fMonth),datasets:goals.map(g=>({label:g.name,backgroundColor:g.color,borderRadius:3,data:months.map(m=>r2((g.history||[]).filter(h=>monthKey(h.date)===m).reduce((s,h)=>s+h.amount,0)))}))},
    options:baseChartOpts({scales:{x:{stacked:true,ticks:{color:cssv("--muted")},grid:{display:false}},y:{stacked:true,ticks:{color:cssv("--muted"),callback:v=>moneyK(v)},grid:{color:cssv("--line")},border:{display:false}}}})});
};

/* ================= diálogos y formularios ================= */
const dlg=$("#dlg");
function openDialog(title,body,foot){
  $("#dlgInner").innerHTML=`<div class="dlg-h"><h2 style="font-size:18px">${title}</h2><button class="btn sm ghost" data-act="close" aria-label="Cerrar">✕</button></div>
    <div class="dlg-b">${body}</div>${foot?`<div class="dlg-f">${foot}</div>`:""}`;
  if(!dlg.open) dlg.showModal();
  $("#dlgInner .dlg-b").scrollTop=0;
  $$("#dlgInner .swatches").forEach(addCustomSwatch);
}
function addCustomSwatch(box){
  const sel=box.dataset.sel||""; const known=[...box.querySelectorAll("button")].some(b=>b.dataset.col===sel);
  const wrap=document.createElement("span"); wrap.style.cssText="position:relative;display:inline-block;width:30px;height:30px";
  const b=document.createElement("button"); b.type="button"; b.tabIndex=-1; b.className="custom"+(sel&&!known?" on":""); b.setAttribute("aria-hidden","true");
  b.dataset.col=sel&&!known?sel:"#ff7a59";
  const paint=c=>{ b.style.boxShadow=`0 0 0 2.5px var(--fg), inset 0 0 0 9px ${c}`; };
  if(sel&&!known) paint(sel);
  const inp=document.createElement("input"); inp.type="color"; inp.setAttribute("aria-label","Elegir otro color");
  inp.value=/^#[0-9a-f]{6}$/i.test(b.dataset.col)?b.dataset.col:"#ff7a59";
  inp.style.cssText="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0;margin:0;-webkit-appearance:none;appearance:none";
  const pick=()=>{ box.querySelectorAll("button").forEach(x=>{ x.classList.remove("on"); if(x!==b) x.style.boxShadow=""; }); b.dataset.col=inp.value; b.classList.add("on"); paint(inp.value); };
  inp.addEventListener("input",pick); inp.addEventListener("change",pick);
  box.querySelectorAll("button").forEach(x=>{ if(x!==b) x.addEventListener("click",()=>{ b.classList.remove("on"); b.style.boxShadow=""; }); });
  wrap.appendChild(b); wrap.appendChild(inp); box.appendChild(wrap);
}
function closeDialog(){ if(dlg.open) dlg.close(); }
dlg.addEventListener("click",e=>{ if(e.target===dlg) closeDialog(); });

function seg(name,opts,val){ return `<div class="seg" data-seg="${name}">${opts.map(([v,l])=>`<button type="button" data-v="${v}" class="${v===val?"on":""}">${l}</button>`).join("")}</div>`; }
function segVal(name){ const b=$(`[data-seg="${name}"] .on`); return b?b.dataset.v:null; }

/* ----- tarjeta ----- */
function cutPayDefaults(c){
  if(!c||c.type!=="credito"&&c.type) return {cut:"",pay:""};
  if(c.cycleCut&&c.cyclePay&&pd(c.cyclePay)>=today()) return {cut:c.cycleCut,pay:c.cyclePay};
  if(!c.cutDay||!c.payDay) return {cut:"",pay:""};
  const st=cardState(c); return {cut:ds(st.stmtCut>=today()?st.stmtCut:st.nextCut),pay:ds(st.stmtCut>=today()?st.nextPay:nextPayOnOrAfter(c,addDays(st.nextCut,1)))};
}
function cardForm(c){
  const isNew=!c; c=c||{type:"credito",color:CARD_COLORS[all("card").length%CARD_COLORS.length],cutDay:"",payDay:""};
  let photo=c.photo||null;
  openDialog(isNew?"Nueva tarjeta":"Editar tarjeta",`
    <form id="cardF" class="view" style="gap:14px">
    ${seg("ctype",[["credito","Crédito"],["debito","Débito"],["vales","Vales"],["efectivo","Efectivo"]],c.type)}
    <div class="fgrid">
      <label class="f">Nombre<input type="text" id="cName" required value="${esc(c.name||"")}" placeholder="Ej. BBVA Azul"></label>
      <label class="f">Últimos 4 dígitos<input type="text" id="cLast" maxlength="4" inputmode="numeric" value="${esc(c.last4||"")}"></label>
    </div>
    <div class="fgrid" id="credOnly">
      <label class="f">Límite de crédito<input type="number" id="cLimit" step="0.01" inputmode="decimal" value="${c.limit||""}"></label>
      <label class="f">Próxima fecha de corte<input type="date" id="cCut" value="${cutPayDefaults(c).cut}"></label>
      <label class="f">Fecha límite de pago de ese corte<input type="date" id="cPay" value="${cutPayDefaults(c).pay}"></label>
      <div class="small muted" style="grid-column:1/-1">Pon las fechas completas de tu siguiente estado de cuenta (por ejemplo corte 1 dic y pago 21 dic). Los meses siguientes se calculan solos.</div>
      <label class="f">Tasa de interés anual %<input type="number" id="cRate" step="0.1" value="${c.rate||""}" placeholder="Ej. 54"></label>
    </div>
    <div id="valesBox" class="view" style="gap:10px">
      <div class="small muted">Vales de despensa o restaurante (Edenred, Sí Vale, Pluxee…). Sirven para tus compras, pero no para pagar tarjetas ni recibos, así que no cuentan como dinero disponible en tu plan.</div>
      <div class="fgrid">
        <label class="f">Recarga<input type="number" id="vAmt" step="0.01" inputmode="decimal" value="${(c.recarga&&c.recarga.amount)||""}" placeholder="Ej. 1500"></label>
        <label class="f">Cada cuándo<select id="vFreq">${[["mensual","Mensual"],["quincenal","Quincenal (15 y fin de mes)"],["catorcenal","Cada 14 días"],["cada28","Cada 28 días"],["semanal","Semanal"]].map(([k,v])=>`<option value="${k}" ${((c.recarga&&c.recarga.freq)||"mensual")===k?"selected":""}>${v}</option>`).join("")}</select></label>
        <label class="f">Próxima recarga<input type="date" id="vNext" value="${(c.recarga&&c.recarga.next)||""}"></label>
      </div>
    </div>
    <div class="fgrid">
      <label class="f"><span id="initLbl">Deuda actual (sin MSI)</span><input type="number" id="cInit" step="0.01" inputmode="decimal" value="${c.initialBalance||""}" placeholder="0.00"></label>
      <label class="f">A la fecha<input type="date" id="cInitD" value="${c.initialDate||todayS()}"></label>
    </div>
    <div class="small muted" id="initHelp"></div>
    <div><div class="small muted" style="font-weight:600;margin-bottom:6px">Color</div><div class="swatches" id="sw" data-sel="${c.color}">${CARD_COLORS.map(col=>`<button type="button" style="background:${col}" data-col="${col}" class="${col===c.color?"on":""}" aria-label="Color ${col}"></button>`).join("")}</div></div>
    <div><div class="small muted" style="font-weight:600;margin-bottom:6px">Foto o imagen de la tarjeta (opcional)</div><div class="photos" id="cPh"></div></div>
    <div class="small" id="cErr" style="color:var(--bad)"></div>
    </form>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="cSave">Guardar</button></div>`);
  const upd=()=>{ const t=segVal("ctype"); $("#credOnly").hidden=t!=="credito"; $("#valesBox").hidden=t!=="vales"; $("#initLbl").textContent=t==="credito"?"Deuda actual (sin MSI)":"Saldo actual"; $("#initHelp").textContent=t==="credito"?"Si ya debes algo en esta tarjeta, pon aquí tu saldo normal. Las compras a meses que ya tengas regístralas como gasto a meses, con cuántas mensualidades ya pagaste.":""; };
  $$('[data-seg="ctype"] button').forEach(b=>b.onclick=()=>{ $$('[data-seg="ctype"] button').forEach(x=>x.classList.remove("on")); b.classList.add("on"); upd(); }); upd();
  $$("#sw button").forEach(b=>b.onclick=()=>{ $$("#sw button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); });
  const drawPh=()=>{ $("#cPh").innerHTML=(photo?`<div class="ph"><img src="${esc(photoSrc(photo))}" alt=""><button type="button" id="rmPh" aria-label="Quitar">×</button></div>`:"")+`<label class="drop">${photo?"Cambiar":"＋ Foto"}<input type="file" accept="image/*" id="cFile" hidden></label>`;
    $("#rmPh") && ($("#rmPh").onclick=()=>{ photo=null; drawPh(); });
    $("#cFile").onchange=async e=>{ const f=e.target.files[0]; if(!f) return; $("#cPh .drop").textContent="Subiendo…"; try{ photo=await storePhoto(f); }catch(er){ toast(er.message); } drawPh(); }; };
  drawPh();
  $("#cSave").onclick=async()=>{
    const t=segVal("ctype"); const name=$("#cName").value.trim();
    if(!name){ $("#cErr").textContent="Ponle un nombre a la tarjeta."; return; }
    const cutS=$("#cCut").value, payS=$("#cPay").value;
    if(t==="credito" && (!cutS||!payS)){ $("#cErr").textContent="Elige la fecha de tu próximo corte y la fecha límite de pago de ese corte. Vienen en tu estado de cuenta o en la app del banco."; return; }
    if(t==="credito" && (pd(payS)<=pd(cutS)||daysBetween(pd(cutS),pd(payS))>45)){ $("#cErr").textContent="La fecha límite de pago debe ser después del corte (normalmente 15 a 25 días después)."; return; }
    const cut=cutS?pd(cutS).getDate():0, pay=payS?pd(payS).getDate():0;
    if(t==="vales"&&+$("#vAmt").value>0&&!$("#vNext").value){ $("#cErr").textContent="Pon la fecha de tu próxima recarga de vales."; return; }
    const obj={...(c.id?c:{}),kind:"card",type:t,name,last4:$("#cLast").value.trim(),limit:+$("#cLimit").value||0,cutDay:cut||0,payDay:pay||0,cycleCut:t==="credito"?cutS:"",cyclePay:t==="credito"?payS:"",rate:+$("#cRate").value||0,
      initialBalance:+$("#cInit").value||0,initialDate:$("#cInitD").value||todayS(),
      recarga:t==="vales"?{amount:r2(+$("#vAmt").value||0),freq:$("#vFreq").value,next:$("#vNext").value}:null,
      balanceSetAt:((+$("#cInit").value||0)!==(+c.initialBalance||0)||($("#cInitD").value||todayS())!==c.initialDate||!c.id)?Date.now():(c.balanceSetAt||0),color:$("#sw .on")?.dataset.col||CARD_COLORS[0],photo,createdAt:c.createdAt||Date.now()};
    await put(obj); closeDialog(); toast(isNew?"Tarjeta agregada":"Tarjeta guardada");
  };
}

/* ----- gasto ----- */
function expForm(e){
  const cards=all("card");
  const isNew=!e||!e.id; e=Object.assign({date:todayS(),category:"Súper",cardId:(cards[0]||{}).id||"",msi:0,photos:[]},e||{});
  let photos=(e.photos||[]).slice();
  const linked=e.futId?get(e.futId):e.flowId?get(e.flowId):e.subId?get(e.subId):null;
  const lopts=linked?[]:planLinkOptions().filter(x=>isNew||!x.pay);
  if(e.link&&!lopts.some(x=>x.key===e.link)){ const li=linkInfo(e.link); if(li) lopts.unshift(li); }
  const lmap=Object.fromEntries(lopts.map(x=>[x.key,x]));
  const groups=[...new Set(lopts.map(x=>x.group))];
  const allCardOpts=`${cards.map(c=>`<option value="${c.id}">${esc(c.name)} (${c.type==="credito"?"crédito":c.type==="debito"?"débito":isVales(c)?"vales":"efectivo"})</option>`).join("")}<option value="">Efectivo (en mano)</option>`;
  const payFromOpts=`${cards.filter(CASH_TYPES).map(c=>`<option value="${c.id}">${esc(c.name)} (tienes ${money(cardState(c).balance)})</option>`).join("")}<option value="">Efectivo (en mano)</option>`;
  openDialog(isNew?"Nuevo gasto":"Editar gasto",`
    ${linked?`<div class="note acc small">Ligado a tu plan: <b>${esc(linked.name||"")}</b>${e.flowDate||e.subDate?` (${fDateS(e.flowDate||e.subDate)})`:""}. Ya no sale como pendiente.</div>`:""}
    ${lopts.length?`<label class="f">¿Es algo de tu plan de pagos?<select id="eLink"><option value="">No, es un gasto normal</option>${groups.map(g=>`<optgroup label="${esc(g)}">${lopts.filter(x=>x.group===g).map(x=>`<option value="${esc(x.key)}" ${x.key===e.link?"selected":""}>${esc(x.label)}</option>`).join("")}</optgroup>`).join("")}</select></label>
    <div id="ePartBox" hidden>${seg("epart",[["total","Pago total"],["parcial","Pago parcial"]],"total")}
      <label class="small" id="eCloseL" style="font-weight:700;margin-top:10px;display:flex;flex-wrap:nowrap;align-items:center;gap:8px;cursor:pointer" hidden><input type="checkbox" id="eClose" style="flex:0 0 auto;width:20px;height:20px;margin:0"> <span id="eCloseT" style="flex:1;min-width:0">Compra completada: costó menos y ya no falta nada</span></label></div>
    <div class="note small" id="eLinkNote" hidden></div>
    <label class="small" id="eUseAccL" style="font-weight:700;display:flex;flex-wrap:nowrap;align-items:center;gap:8px;cursor:pointer" hidden><input type="checkbox" id="eUseAcc" checked style="flex:0 0 auto;width:20px;height:20px;margin:0"> <span id="eUseAccT" style="flex:1;min-width:0"></span></label>`:""}
    <div class="fgrid">
      <label class="f">Monto<input type="number" id="eAmt" step="0.01" inputmode="decimal" value="${e.amount||""}" placeholder="0.00" required></label>
      <label class="f">Fecha<input type="date" id="eDate" value="${e.date}"></label>
    </div>
    <label class="f">Descripción<input type="text" id="eDesc" value="${esc(e.desc||"")}" placeholder="Ej. Despensa Walmart"></label>
    <div class="fgrid">
      <label class="f" id="eCatL">Categoría<select id="eCat">${CATS.map(c=>`<option ${c===e.category?"selected":""}>${c}</option>`).join("")}</select></label>
      <label class="f" id="eCardL"><span id="eCardT">Pagado con</span><select id="eCard">${allCardOpts}</select></label>
    </div>
    <div id="msiBox"><div class="small muted" style="font-weight:600;margin-bottom:6px">Forma de pago</div>
      ${seg("msi",[["0","Una exhibición"],["3","3 MSI"],["6","6 MSI"],["9","9 MSI"],["12","12 MSI"],["18","18"],["24","24"]],String(+e.msi||0))}
      <label class="f" id="msiPbL" style="margin-top:10px">Mensualidades que ya pagaste<input type="number" id="msiPb" min="0" step="1" inputmode="numeric" value="${+e.msiPaidBefore||0}"></label>
      <div class="small muted" id="msiInfo" style="margin-top:6px"></div></div>
    <div id="ePhW"><div class="small muted" style="font-weight:600;margin-bottom:6px">Fotos del ticket o la compra</div><div class="photos" id="ePh"></div></div>
    <label class="f">Notas<textarea id="eNote">${esc(e.notes||"")}</textarea></label>
    <div class="small" id="eErr" style="color:var(--bad)"></div>`,
    `<div class="confirm" id="delZone">${isNew?"":`<button class="btn danger" data-act="askDelete" data-id="${e.id}">Borrar</button>`}</div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="eSave">Guardar</button></div>`);
  const updMsi=()=>{ const c=get($("#eCard").value); const cred=c&&c.type==="credito"; $("#msiBox").hidden=!cred;
    const m=+segVal("msi"), a=+$("#eAmt").value||0;
    $("#msiPbL").hidden=!(cred&&m>1);
    const pb=Math.min(Math.max(0,Math.floor(+$("#msiPb").value||0)),m);
    $("#msiInfo").innerHTML = cred&&m>1&&a ? (pb>0
      ? `Llevas <b>${pb} de ${m}</b> mensualidades de <b class="num">${money(a/m)}</b>. Te faltan <b>${m-pb}</b> (<b class="num">${money(a-a/m*pb)}</b>), y eso es lo que sigue apartado de tu crédito. La siguiente se cobra en tu próximo corte.`
      : `Pagarás <b class="num">${money(a/m)}</b> al mes durante ${m} meses. Se apartan <b class="num">${money(a)}</b> de tu crédito y cada mensualidad pagada libera ${money(a/m)}. Si ya pagaste algunas, escríbelas arriba.`)
      : cred&&a? `Se suma a tu saldo y entra completo en tu próximo pago total.`:""; };
  $$('[data-seg="msi"] button').forEach(b=>b.onclick=()=>{ $$('[data-seg="msi"] button').forEach(x=>x.classList.remove("on")); b.classList.add("on"); updMsi(); });
  $("#eCard").value=get(e.cardId)?e.cardId:"";
  const setMsi=m=>{ $$('[data-seg="msi"] button').forEach(x=>x.classList.toggle("on",x.dataset.v===String(+m||0))); };
  let mode="exp";
  const partOn=()=>segVal("epart")==="parcial";
  const updLink=()=>{ const li=lmap[$("#eLink")?$("#eLink").value:""]; const n=$("#eLinkNote"); if(!n) return;
    if($("#ePartBox")) $("#ePartBox").hidden=!(li&&li.partial);
    const canClose=!!(li&&li.partial&&partOn()&&(li.type==="fut"||li.type==="fijo"));
    if($("#eCloseL")){ $("#eCloseL").hidden=!canClose; if(!canClose) $("#eClose").checked=false; if(li) $("#eCloseT").textContent=li.type==="fut"?"Compra completada: costó menos y ya no falta nada":"Pago completado: salió más barato y ya no falta nada"; }
    const ems=li&&li.type==="fut"?(earmarks().byFut[li.id]||[]):[]; const srcC=get($("#eCard").value); const ul=$("#eUseAccL");
    if(ul){ ul.hidden=!(ems.length&&(!srcC||CASH_TYPES(srcC))); if(!ul.hidden){ const tot=r2(Math.min(ems.reduce((x,y)=>x+y.amt,0),+$("#eAmt").value||li.amount)); $("#eUseAccT").textContent=`Usar ${money(tot)} de ${ems.map(x=>x.acc.name).join(" y ")}: se pasa${srcC?` a ${srcC.name}`:" a tu efectivo"} para pagar esto`; } }
    if(!li){ n.hidden=true; return; } n.hidden=false; let txt=li.note;
    if(ems.length&&srcC&&srcC.type==="credito") txt+=` Tienes ${money(ems.reduce((x,y)=>x+y.amt,0))} reservados en ${ems.map(x=>x.acc.name).join(" y ")}; úsalos para pagar la tarjeta.`;
    const aP=+$("#eAmt").value||0;
    if(canClose){ const left=r2(li.amount-aP); const planned=r2((li.paidBefore||0)+li.amount);
      txt=$("#eClose").checked&&aP>0?`Con esto queda cerrado: pagaste ${money(r2((li.paidBefore||0)+aP))} de ${money(planned)} planeados${left>0.009?` (te ahorraste ${money(left)})`:""}. Ya no sale como pendiente.`
        :aP>0&&left>0.009?`Pagas ${money(aP)} ahora y te quedan ${money(left)} pendientes de ${li.desc}; siguen en tu plan. Si ya no vas a pagar más, marca la casilla de arriba.`
        :aP>0?`Con esto lo pagas completo.`:`Escribe cuánto pagaste ahora; lo que falte (de ${money(li.amount)}) sigue en tu plan.`; }
    if(li.type==="loan"&&aP>0&&aP<li.req-0.009) txt+=` De este pago te quedarán ${money(r2(li.req-aP))} pendientes.`;
    if(li.type==="card"){ const a=+$("#eAmt").value||0, st=li.st; if(a>=st.payTotal-0.5){ const nc=nextCutAfter(get(li.id),st.stmtCut), np=nextPayOnOrAfter(get(li.id),addDays(nc,1)); txt+=` Con esto queda pagado tu corte; tu siguiente pago será el del corte del ${fDateS(ds(nc))} (vence ${fDateS(ds(np))}).`; } else if(a>0) txt+=` Te quedarían ${money(r2(st.payTotal-a))} por pagar de este corte.`; }
    if(li.type==="loan"&&li.viaCard) txt+=` Se carga a ${li.viaCard.name}, como lo tienes configurado.`;
    const src=$("#eCard").value, sc=get(src), a2=+$("#eAmt").value||0;
    if(!(li.type==="loan"&&li.viaCard)&&a2>0&&(!sc||CASH_TYPES(sc))){ const fromAcc=$("#eUseAccL")&&!$("#eUseAccL").hidden&&$("#eUseAcc").checked?r2(Math.min(ems.reduce((x,y)=>x+y.amt,0),a2)):0; const bal=r2((sc?cardState(sc).balance:cashState().balance)+fromAcc); if(a2>bal+0.009) txt+=` Ojo: en ${sc?sc.name:"efectivo"} tienes ${money(bal)}${fromAcc?` contando lo del apartado`:""}.`; }
    n.innerHTML=esc(txt); };
  const setPart=v=>$$('[data-seg="epart"] button').forEach(x=>x.classList.toggle("on",x.dataset.v===v));
  $$('[data-seg="epart"] button').forEach(b=>b.onclick=()=>{ setPart(b.dataset.v); const li=lmap[$("#eLink")?$("#eLink").value:""];
    if(li){ if(b.dataset.v==="total") $("#eAmt").value=li.amount||""; else { $("#eAmt").value=""; try{ $("#eAmt").focus(); }catch(e){} } } updMsi(); updLink(); });
  const applyLink=(prefill)=>{ const li=lmap[$("#eLink")?$("#eLink").value:""]; const pay=!!(li&&li.pay); const prev=$("#eCard").value; if(prefill) setPart("total");
    if((pay?"pay":"exp")!==mode){ mode=pay?"pay":"exp"; $("#eCard").innerHTML=pay?payFromOpts:allCardOpts; if([...$("#eCard").options].some(o=>o.value===prev)) $("#eCard").value=prev; }
    $("#eCatL").hidden=pay; $("#ePhW").hidden=pay; $("#eCardT").textContent=pay?"Pagado desde":"Pagado con"; $("#eCardL").hidden=!!(li&&li.type==="loan"&&li.viaCard);
    if(li&&prefill){ $("#eAmt").value=li.amount||""; $("#eDesc").value=li.desc||""; if(li.category&&CATS.includes(li.category)) $("#eCat").value=li.category;
      if(li.cardId!==undefined&&[...$("#eCard").options].some(o=>o.value===li.cardId)) $("#eCard").value=li.cardId; if(li.msi!==undefined) setMsi(li.msi); }
    updMsi(); updLink(); };
  if($("#eLink")) $("#eLink").onchange=()=>applyLink(true);
  $("#eCard").onchange=()=>{ updMsi(); updLink(); }; if($("#eClose")) $("#eClose").onchange=updLink; if($("#eUseAcc")) $("#eUseAcc").onchange=updLink;
  $("#eAmt").oninput=()=>{ const li=lmap[$("#eLink")?$("#eLink").value:""]; if(li&&li.partial){ const a=+$("#eAmt").value||0; if(a>0) setPart(a<li.amount-0.009?"parcial":"total"); } updMsi(); updLink(); }; $("#msiPb").oninput=updMsi;
  applyLink(!!e.link&&!e.amount); updMsi();
  const drawPh=()=>{ $("#ePh").innerHTML=photos.map((p,i)=>`<div class="ph"><img src="${esc(photoSrc(p))}" data-zoom="${i}" alt="Foto ${i+1}"><button type="button" data-rm="${i}" aria-label="Quitar foto">×</button></div>`).join("")+`<label class="drop">＋ Foto<br>o imagen<input type="file" accept="image/*" multiple id="eFile" hidden></label>`;
    $$("#ePh [data-rm]").forEach(b=>b.onclick=()=>{ photos.splice(+b.dataset.rm,1); drawPh(); });
    $$("#ePh [data-zoom]").forEach(im=>im.onclick=()=>openLightbox(im.src));
    $("#eFile").onchange=async ev=>{ const fs=[...ev.target.files]; if(!fs.length) return; $("#ePh .drop").textContent="Subiendo…"; for(const f of fs){ try{ photos.push(await storePhoto(f)); }catch(er){ toast(er.message); } } drawPh(); }; };
  drawPh();
  $("#eSave").onclick=async()=>{
    const amt=+$("#eAmt").value; if(!(amt>0)){ $("#eErr").textContent="Escribe un monto mayor a cero."; return; }
    const li=lmap[$("#eLink")?$("#eLink").value:""]; const date0=$("#eDate").value||todayS();
    if(li&&li.pay){
      const src=$("#eCard").value; const fromId=src||"cash";
      if(li.type==="loan"){ const ln=get(li.id);
        await put({kind:"loanpay",loanId:li.id,amount:r2(amt),date:date0,fromId:ln&&ln.payCardId?"":fromId,note:$("#eDesc").value.trim(),createdAt:Date.now()});
        closeDialog(); toast(amt<li.req-0.009?`Pago parcial de ${ln?ln.name:"crédito"}: te quedan ${money(r2(li.req-amt))} de este pago`:`Pago de ${ln?ln.name:"crédito"} registrado`); return; }
      if(li.type==="card"){ const c=get(li.id); const st=cardState(c);
        await put({kind:"pay",cardId:c.id,amount:r2(amt),date:date0,fromId,target:"auto",note:$("#eDesc").value.trim()||`Pago de ${c.name}`,createdAt:Date.now()});
        if(amt>=st.payTotal-0.5){ const nc=nextCutAfter(c,st.stmtCut), np=nextPayOnOrAfter(c,addDays(nc,1)); await put({...get(c.id),cycleCut:ds(nc),cyclePay:ds(np)}); toast(`Pago registrado. Tu siguiente pago de ${c.name} es el ${fDateS(ds(np))}`); }
        else toast(`Pago de ${money(amt)} registrado en ${c.name}`);
        closeDialog(); return; }
    }
    const closeIt=!!($("#eClose")&&$("#eClose").checked&&li&&(li.type==="fut"||li.type==="fijo"));
    const useAcc=!!(li&&li.type==="fut"&&$("#eUseAccL")&&!$("#eUseAccL").hidden&&$("#eUseAcc").checked); const useTo=$("#eCard").value||"cash";
    const isPart=!closeIt&&!!(li&&li.partial&&(li.type==="fut"||li.type==="fijo")&&amt<li.amount-0.009);
    const linkFields=!li?{}:li.type==="fut"?{futId:li.id,...(isPart?{futPart:true}:{})}:li.type==="fijo"?{flowId:li.id,flowDate:li.date,flowPart:isPart}:li.type==="sub"?{subId:li.id,subDate:li.date,linkPrev:get(li.id).lastGenerated||""}:{};
    const c=get($("#eCard").value); const msi=c&&c.type==="credito"?+segVal("msi"):0;
    let pb=msi>1?Math.floor(+$("#msiPb").value||0):0;
    if(pb<0||pb>msi){ $("#eErr").textContent=`Las mensualidades pagadas deben ser de 0 a ${msi}.`; return; }
    const asOf = pb>0 ? (pb===(+e.msiPaidBefore||0)&&e.msiAsOf ? e.msiAsOf : todayS()) : "";
    const {link:_lk,fromFuture:_ff,...e0}=e;
    const saved=await put({...(e.id?e0:{}),...linkFields,kind:"exp",amount:r2(amt),date:$("#eDate").value||todayS(),desc:$("#eDesc").value.trim(),category:$("#eCat").value,cardId:$("#eCard").value,msi,msiPaidBefore:pb,msiAsOf:asOf,photos,notes:$("#eNote").value.trim(),createdAt:e.createdAt||Date.now()});
    if(useAcc){ let need=r2(amt); for(const x of (earmarks().byFut[li.id]||[])){ if(need<=0.009) break; const take=Math.min(need,x.amt); await accWithdraw(get(x.acc.id),take,saved.date,useTo); need=r2(need-take); } }
    const futLink=li&&li.type==="fut"?li.id:e.fromFuture;
    if(futLink&&isPart){ const fu=get(futLink); if(fu) await put({...fu,amount:r2((+fu.amount||0)-amt),total:fu.total||fu.amount,parts:[...(fu.parts||[]),{expId:saved.id,amt:r2(amt),date:saved.date}]}); }
    else if(futLink){ const fu=get(futLink); if(fu){ const paidAll=r2((fu.parts||[]).reduce((x,y)=>x+(+y.amt||0),0)+amt); await put({...fu,done:true,doneDate:saved.date,expId:saved.id,doneAmount:paidAll,total:fu.total||r2((fu.parts||[]).reduce((x,y)=>x+(+y.amt||0),0)+(+fu.amount||0))}); } }
    if(li&&li.type==="fijo"){ const f=get(li.id); if(f){
      if(isPart){ const part={...(f.partial||{})}; part[li.date]=r2((+part[li.date]||0)+amt); await put({...f,partial:part}); }
      else await put({...f,paid:[...new Set([...(f.paid||[]),li.date])].sort().slice(-36)}); } }
    if(li&&li.type==="sub"){ const sb=get(li.id); if(sb&&(sb.lastGenerated||"")<li.date) await put({...sb,lastGenerated:li.date}); }
    closeDialog(); toast(closeIt&&amt<li.amount-0.009?`Listo: ${li.desc} quedó pagado por ${money(r2((li.paidBefore||0)+amt))} (planeado ${money(r2((li.paidBefore||0)+li.amount))})`:isPart?`Pago parcial: te quedan ${money(r2(li.amount-amt))} de ${li.desc} en tu plan`:li?`Listo: ${li.desc} ya no sale como pendiente`:isNew?"Gasto agregado":"Gasto guardado");
  };
}
function expDetail(id){
  const e=get(id); if(!e) return;
  const c=get(e.cardId); let msiHtml="";
  if(+e.msi>1&&c){ const st=cardState(c); const p=st.plans.find(x=>x.id===id); if(p){
    const n=Math.min(p.months,Math.floor((p.paid+0.01)/p.cuota));
    const sched=[]; for(let k=1;k<=p.pb;k++) sched.push({k,date:null,paid:true});
    let P=nextPayOnOrAfter(c,addDays(pd(p.pb>0?(e.msiAsOf||e.date):e.date),1)), lastB=p.pb>0?r2(p.pb*p.cuota):0;
    for(let guard=0; guard<p.months+3 && sched.length<p.months; guard++){ const L=lastCutBefore(c,P); const b=billedAmt(p,c,L); if(b>lastB+0.009){ sched.push({k:sched.length+1,date:P,paid:p.paid>=b-0.009}); lastB=b; } const nx=new Date(P.getFullYear(),P.getMonth()+1,1); P=payDateOf(c,nx.getFullYear(),nx.getMonth()); }
    msiHtml=`<div class="note acc"><b>${p.months} meses sin intereses</b> · mensualidad <b class="num">${money(p.cuota)}</b><br>Pagado y liberado: <b class="num">${money(p.paid)}</b> (${n} de ${p.months}) · Falta: <b class="num">${money(p.total-p.paid)}</b></div>
      <div class="bar"><i style="width:${p.paid/p.total*100}%"></i></div>
      <div class="tbl-wrap"><table><thead><tr><th>#</th><th>Fecha límite</th><th class="r">Monto</th><th>Estado</th></tr></thead><tbody>${sched.map(s=>`<tr><td>${s.k}</td><td>${s.date?fDate(ds(s.date)):`<span class="muted">antes de registrarla</span>`}</td><td class="r num">${money(s.k===p.months?p.total-p.cuota*(p.months-1):p.cuota)}</td><td>${s.paid?`<span class="chip good">pagada</span>`:s.date<today()?`<span class="chip bad">vencida</span>`:`<span class="chip">pendiente</span>`}</td></tr>`).join("")}</tbody></table></div>
      ${p.paid<p.total-0.009?`<button class="btn" data-act="newPay" data-card="${c.id}" data-plan="${p.id}">Pagar o adelantar esta compra</button>`:""}`;
  }}
  openDialog(esc(e.desc||e.category),`
    <div class="spread"><span class="num" style="font-size:26px">${money(e.amount)}</span><span class="chip" style="background:${catColor(e.category)}22;color:${catColor(e.category)}">${esc(e.category)}</span></div>
    <div class="row small muted"><span>${fDate(e.date)}</span><span class="dot" style="background:${c?c.color:"#8a9a98"}"></span><span>${esc(c?c.name:"Efectivo")}</span></div>
    ${e.notes?`<p style="margin:0">${esc(e.notes)}</p>`:""}
    ${msiHtml}
    <h3>Fotos (${(e.photos||[]).length})</h3>
    ${(e.photos||[]).length?`<div class="gallery">${e.photos.map(p=>`<figure><img src="${esc(photoSrc(p))}" data-act="zoom" alt="Foto del gasto"></figure>`).join("")}</div>`:`<p class="muted small">Sin fotos. Edita el gasto para agregar el ticket.</p>`}`,
    `<div class="confirm" id="delZone"><button class="btn danger" data-act="askDelete" data-id="${e.id}">Borrar</button></div><button class="btn pri" data-act="editExp" data-id="${e.id}">Editar</button>`);
}

/* ----- pago ----- */
function payForm(cardId,planId){
  const cr=all("card").filter(c=>c.type!=="efectivo");
  const lo=all("loan").filter(l=>loanState(l).next);
  if(!cr.length){ if(lo.length) return loanPayForm(); toast("Primero agrega una tarjeta o un crédito"); return; }
  cardId=cardId||(cr.find(c=>c.type==="credito")||cr[0]).id;
  openDialog("Registrar pago",`
    <div class="fgrid">
      <label class="f">Tarjeta o crédito<select id="pCard"><optgroup label="Tarjetas">${cr.map(c=>`<option value="${c.id}" ${c.id===cardId?"selected":""}>${esc(c.name)}${c.type==="debito"?" (depósito)":isVales(c)?" (recarga de vales)":""}</option>`).join("")}</optgroup>${lo.length?`<optgroup label="Créditos y préstamos">${lo.map(l=>`<option value="loan:${l.id}">${esc(l.name)}</option>`).join("")}</optgroup>`:""}</select></label>
      <label class="f">Fecha<input type="date" id="pDate" value="${todayS()}"></label>
    </div>
    <div id="pQuick" class="row"></div>
    <label class="f">Monto<input type="number" id="pAmt" step="0.01" inputmode="decimal" placeholder="0.00"></label>
    <label class="f" id="pFromL">Pagado desde<select id="pFrom"></select></label>
    <div id="pLoans" class="view" style="gap:6px"></div>
    <label class="f" id="pTgtL">Aplicar a<select id="pTgt"></select></label>
    <label class="f">Nota (opcional)<input type="text" id="pNote" placeholder="Ej. pago quincena"></label>
    <div id="pPrev"></div><div class="small" id="pErr" style="color:var(--bad)"></div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="pSave">Guardar pago</button></div>`);
  const fill=()=>{
    const c=get($("#pCard").value); const st=cardState(c);
    $("#pTgtL").hidden=!st.isCredit; $("#pQuick").hidden=!st.isCredit; $("#pLoans").innerHTML=""; $("#pFromL").hidden=!st.isCredit;
    $("#pFrom").innerHTML=fromOptions();
    if(st.isCredit){
      const act=st.plans.filter(p=>p.paid<p.total-0.009);
      $("#pTgt").innerHTML=`<option value="auto">Automático: mensualidades vencidas y luego saldo</option>`+act.map(p=>`<option value="${p.id}" ${p.id===planId?"selected":""}>Adelantar: ${esc(p.exp.desc||p.exp.category)} (falta ${money(p.total-p.paid)})</option>`).join("");
      $("#pLoans").innerHTML=st.loanItems.map(x=>`<label class="row small" style="font-weight:600"><input type="checkbox" class="pLoan" value="${x.loan.id}" data-amt="${x.amt}"> Incluye el pago de ${esc(x.loan.name)} (${money(x.amt)})</label>`).join("");
      $$(".pLoan").forEach(cb=>cb.onchange=()=>{ const v=+$("#pAmt").value||0, a=+cb.dataset.amt; $("#pAmt").value=r2(Math.max(0,cb.checked?v+a:v-a))||""; prev(); });
      $("#pQuick").innerHTML=[...(st.loanDue>0?[["Total + préstamos",r2(st.payTotal+st.loanDue),"all"]]:[]),["Pago total",st.payTotal],["Sólo mensualidades MSI",st.msiDue],["Liquidar todo (incluye MSI que faltan)",st.debt]].filter(x=>x[1]>0).map(([l,v])=>`<button type="button" class="btn sm" data-amt="${v}">${l}: ${money(v)}</button>`).join("");
      $$("#pQuick [data-amt]").forEach((b,i)=>b.onclick=()=>{ $$(".pLoan").forEach(cb=>cb.checked=(st.loanDue>0&&i===0)); $("#pAmt").value=b.dataset.amt; prev(); });
      if(st.payTotal>0 && !planId){ $("#pAmt").value=st.payTotal; }
    }
    prev();
  };
  const prev=()=>{
    const c=get($("#pCard").value); const total=+$("#pAmt").value||0; const box=$("#pPrev");
    const loanAmt=r2($$(".pLoan:checked").reduce((s,cb)=>s+(+cb.dataset.amt),0)); const amt=r2(total-loanAmt);
    if(!total||c.type!=="credito"){ box.innerHTML=""; return; }
    if(amt<0){ box.innerHTML=`<div class="note bad">El monto no alcanza para el pago del préstamo (${money(loanAmt)}).</div>`; return; }
    if(amt<0.01){ box.innerHTML=`<div class="note good">Todo el pago (${money(loanAmt)}) se registra como pago de tu préstamo.</div>`; return; }
    const tmp={id:"__preview",kind:"pay",cardId:c.id,amount:amt,date:$("#pDate").value||todayS(),target:$("#pTgt").value,createdAt:Date.now()};
    S.items.set(tmp.id,tmp); cacheState.clear(); const st=cardState(c); S.items.delete(tmp.id); const parts=st.allocs[tmp.id]||[]; cacheState.clear();
    const lbl={mensualidad:"Mensualidad de",adelanto:"Adelanto a",saldo:"Saldo normal",favor:"Saldo a favor"};
    box.innerHTML=`<div class="note good">${loanAmt?`De tu pago, <b class="num">${money(loanAmt)}</b> van al préstamo y <b class="num">${money(amt)}</b> a la tarjeta.<br>`:""}<b>Este pago libera ${money(amt)} de crédito.</b> Disponible después: <b class="num">${money(st.avail)}</b><div class="alloc" style="color:inherit">${parts.map(a=>{ const pl=st.plans.find(x=>x.id===a.to); return `<span>· ${lbl[a.kind]} ${pl?`<b>${esc(pl.exp.desc||"compra a meses")}</b>`:""}: <span class="num">${money(a.amt)}</span>${pl?` → falta <span class="num">${money(pl.total-pl.paid)}</span> de esa compra (${Math.max(0,pl.months-Math.floor((pl.paid+0.01)/pl.cuota))} mensualidades)`:""}</span>`; }).join("")}</div></div>`;
  };
  $("#pCard").onchange=()=>{ const v=$("#pCard").value; if(v.startsWith("loan:")) return loanPayForm(v.slice(5)); planId=null; fill(); }; $("#pAmt").oninput=prev; $("#pTgt").onchange=prev; $("#pDate").onchange=prev; fill();
  $("#pSave").onclick=async()=>{
    const total=+$("#pAmt").value; if(!(total>0)){ $("#pErr").textContent="Escribe el monto que pagaste."; return; }
    const c=get($("#pCard").value); const date=$("#pDate").value||todayS();
    const loans=c.type==="credito"?$$(".pLoan:checked").map(cb=>({id:cb.value,amt:+cb.dataset.amt})):[];
    const loanAmt=r2(loans.reduce((s,x)=>s+x.amt,0)); const amt=r2(total-loanAmt);
    if(amt<0){ $("#pErr").textContent="El monto no alcanza para el pago del préstamo."; return; }
    const fromId=c.type==="credito"?$("#pFrom").value:""; try{ if(c.type==="credito") localStorage.setItem("mc-from",fromId); }catch(e){}
    for(const x of loans) await put({kind:"loanpay",loanId:x.id,amount:r2(x.amt),date,fromId,note:"Pagado con "+c.name,createdAt:Date.now()});
    if(amt>0.009) await put({kind:"pay",cardId:c.id,amount:amt,date,fromId,target:c.type==="credito"?$("#pTgt").value:"auto",note:$("#pNote").value.trim(),createdAt:Date.now()});
    closeDialog(); toast(loans.length?`Pago registrado: ${money(amt)} a la tarjeta y ${money(loanAmt)} al préstamo`:`Pago registrado: liberaste ${money(amt)}`);
  };
}

/* ----- ingreso / gasto fijo ----- */
function flowForm(f,type){
  const isNew=!f||!f.id; f=Object.assign({type,freq:type==="ingreso"?"catorcenal":"mensual",day:1,date:todayS(),active:true},f||{});
  openDialog(isNew?(f.type==="ingreso"?"Nuevo ingreso":"Nuevo gasto fijo"):"Editar",`
    <div class="fgrid">
      <label class="f">Nombre<input type="text" id="fName" value="${esc(f.name||"")}" placeholder="${f.type==="ingreso"?"Ej. Sueldo":"Ej. Renta"}"></label>
      <label class="f">Monto<input type="number" id="fAmt" step="0.01" inputmode="decimal" value="${f.amount||""}"></label>
    </div>
    <div class="fgrid">
      <label class="f">Frecuencia<select id="fFreq">${Object.entries(FREQ).map(([k,v])=>`<option value="${k}" ${k===f.freq?"selected":""}>${v}</option>`).join("")}</select></label>
      <label class="f" id="fDayL">Día del mes<input type="number" id="fDay" min="1" max="31" value="${f.day||1}"></label>
      <label class="f" id="fDateL"><span id="fDateT">Fecha</span><input type="date" id="fDate" value="${f.date||todayS()}"></label>
    </div>
    ${f.type==="ingreso"?`<div class="small muted">Con la fecha de un pago y cada cuánto te pagan, la app calcula sola tus siguientes pagos. Solo cuenta los que vienen; no da por hecho que ya tienes ese dinero.</div>`:""}
    <label class="row small"><input type="checkbox" id="fAct" ${f.active!==false?"checked":""}> Activo</label>
    <div class="small" id="fErr" style="color:var(--bad)"></div>`,
    `<div class="confirm" id="delZone">${isNew?"":`<button class="btn danger" data-act="askDelete" data-id="${f.id}">Borrar</button>`}</div><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="fSave">Guardar</button></div>`);
  const upd=()=>{ const q=$("#fFreq").value; $("#fDayL").hidden=q!=="mensual"; $("#fDateL").hidden=q==="mensual"||q==="quincenal"; $("#fDateT").textContent=q==="unico"?"Fecha":(f.type==="ingreso"?"Fecha de tu último pago (o del siguiente)":"Primera fecha"); };
  $("#fFreq").onchange=upd; upd();
  $("#fSave").onclick=async()=>{
    const amt=+$("#fAmt").value, name=$("#fName").value.trim();
    if(!name||!(amt>0)){ $("#fErr").textContent="Escribe nombre y monto."; return; }
    await put({...(f.id?f:{}),kind:"flow",type:f.type,name,amount:r2(amt),freq:$("#fFreq").value,day:+$("#fDay").value||1,date:$("#fDate").value||todayS(),active:$("#fAct").checked});
    closeDialog(); toast("Guardado");
  };
}

/* ----- metas ----- */
function goalForm(g){
  const isNew=!g; g=g||{color:CAT_COLORS[all("goal").length%CAT_COLORS.length],saved:0,history:[]};
  openDialog(isNew?"Nueva meta de ahorro":"Editar meta",`
    <label class="f">Nombre<input type="text" id="gName" value="${esc(g.name||"")}" placeholder="Ej. Fondo de emergencia"></label>
    <div class="fgrid">
      <label class="f">Meta<input type="number" id="gTgt" step="0.01" value="${g.target||""}"></label>
      ${isNew?`<label class="f">Ya llevo<input type="number" id="gSaved" step="0.01" value=""></label>`:""}
      <label class="f">Fecha objetivo (opcional)<input type="date" id="gDl" value="${g.deadline||""}"></label>
    </div>
    <label class="row small" style="font-weight:600"><input type="checkbox" id="gNoMore" ${g.noMore?"checked":""}> Meta completa o en pausa: no apartar más dinero aquí</label>
    <label class="small" style="font-weight:600;display:flex;flex-wrap:nowrap;align-items:center;gap:8px"><input type="checkbox" id="gPri" ${g.prio?"checked":""} style="flex:0 0 auto;margin:0"> <span>Prioridad: apartar algo en cada pago, aunque sea poco</span></label>
    <label class="f" id="gPriMinL" style="padding-left:22px">Mínimo en cada pago (opcional)<input type="number" id="gPriMin" step="1" inputmode="decimal" value="${+g.priMin||""}" placeholder="Si lo dejas vacío: $15 o 1% de tu ingreso"></label>
    <label class="f">¿Dónde guardas este dinero?<select id="gAcc"><option value="">En ningún apartado (lo registro aquí)</option>${all("account").map(a=>`<option value="${a.id}" ${a.goalId&&a.goalId===g.id&&accPurpose(a)==="meta"?"selected":""}>${esc(a.name)} · ${money(a.balance)}${accPurpose(a)!=="meta"?` (hoy: ${esc(purposeLabel(a))})`:""}</option>`).join("")}</select></label>
    <div class="small muted">Si eliges un apartado, su saldo es lo que llevas en la meta y deja de contar para tu fondo de ahorro. El plan le da prioridad a tus metas al apartar.</div>
    <div class="small" id="gErr" style="color:var(--bad)"></div>`,
    `<span></span><div class="row"><button class="btn" data-act="close">Cancelar</button><button class="btn pri" id="gSave">Guardar</button></div>`);
  $("#gSave").onclick=async()=>{
    const name=$("#gName").value.trim(), tgt=+$("#gTgt").value; if(!name||!(tgt>0)){ $("#gErr").textContent="Escribe nombre y monto de la meta."; return; }
    const o={...g,kind:"goal",name,target:r2(tgt),deadline:$("#gDl").value||"",noMore:$("#gNoMore").checked,prio:$("#gPri").checked,priMin:r2(+$("#gPriMin").value||0)};
    if(isNew){ const s0=+$("#gSaved").value||0; o.saved=r2(s0); o.history=s0?[{date:todayS(),amount:r2(s0)}]:[]; }
    const saved=await put(o); const accId=$("#gAcc").value;
    for(const a of all("account").filter(a=>a.goalId===saved.id&&a.id!==accId)) await put({...a,goalId:"",purpose:"ahorro"});
    if(accId){ const a=get(accId); if(a&&(a.goalId!==saved.id||accPurpose(a)!=="meta")) await put({...a,goalId:saved.id,purpose:"meta"}); }
    closeDialog(); toast("Meta guardada");
  };
}
function goalDetail(id){
  const g=get(id); if(!g) return;
  openDialog(esc(g.name),`
    <div class="spread"><span class="num" style="font-size:24px">${money(goalSaved(g))}</span><span class="muted">de ${money(g.target)}</span></div>
    <div class="bar"><i style="width:${Math.min(100,(goalSaved(g)/g.target)*100)}%;background:${g.color}"></i></div>
    ${goalAccounts(g).length?`<div class="small muted">El dinero está en ${goalAccounts(g).map(a=>esc(a.name)).join(", ")}; al aportar se suma a ese apartado.</div>`:""}
    <div class="fgrid"><label class="f">Monto<input type="number" id="gAmt" step="0.01" inputmode="decimal"></label><label class="f">Fecha<input type="date" id="gDate" value="${todayS()}"></label></div>
    <label class="f">Desde (al aportar)<select id="gFrom">${all("card").filter(CASH_TYPES).map(c=>`<option value="${c.id}">${esc(c.name)} (${money(cardState(c).balance)})</option>`).join("")}<option value="cash">Efectivo en mano (${money(cashState().balance)})</option><option value="">Otra cuenta (no restar de ninguna tarjeta)</option></select></label>
    <div class="row"><button class="btn pri" id="gAdd">＋ Aportar</button><button class="btn" id="gSub">− Retirar</button></div>
    <h3>Movimientos</h3>
    ${(g.history||[]).length?`<div class="list">${g.history.slice().reverse().map(h=>`<div class="item" style="cursor:default"><div class="main">${fDate(h.date)}${(()=>{ if(goalAccounts(g).length||!(+h.amount>0)) return ""; const d=depOfGoalHist(g,h);
      return d?`<div class="small muted">desde ${esc(accName(d.fromId))} · <a href="#" data-act="editDep" data-id="${d.id}">Editar</a></div>`:`<div class="small muted"><a href="#" data-act="goalSrc" data-id="${g.id}" data-i="${g.history.indexOf(h)}">¿de qué tarjeta salió?</a></div>`; })()}</div><span class="num" style="color:${h.amount<0?"var(--bad)":"var(--good)"}">${h.amount<0?"":"+"}${money(h.amount)}</span></div>`).join("")}</div>`:`<p class="muted small">Sin movimientos.</p>`}`,
    `<div class="confirm" id="delZone"><button class="btn danger" data-act="askDelete" data-id="${g.id}">Borrar meta</button></div><button class="btn" data-act="editGoal" data-id="${g.id}">Editar</button>`);
  const mv=async sign=>{ const a=+$("#gAmt").value; if(!(a>0)) return; const date=$("#gDate").value||todayS(); const from=sign>0?$("#gFrom").value:""; const tid=from?uid():"";
    const h=(g.history||[]).concat([{date,amount:r2(sign*a),...(tid?{tref:tid}:{})}]);
    const ac=goalAccounts(g)[0];
    if(ac){ await put({...ac,balance:r2((+ac.balance||0)+sign*a),history:(ac.history||[]).concat([{date,amount:r2(sign*a),type:sign>0?"deposito":"retiro",...(tid?{tref:tid}:{})}])}); await put({...g,history:h}); }
    else await put({...g,history:h,saved:r2((+g.saved||0)+sign*a)});
    if(tid) await put({id:tid,kind:"transfer",fromId:from,accountId:ac?ac.id:"",amount:r2(a),date,purpose:"meta:"+g.id,periodStart:"",createdAt:Date.now()});
    goalDetail(id); toast(sign>0?`Aporte guardado${from?` · se restó de ${accName(from)}`:""}`:"Retiro guardado"); };
  $("#gAdd").onclick=()=>mv(1); $("#gSub").onclick=()=>mv(-1);
}

/* ================= acciones globales ================= */
root.addEventListener("click",async ev=>{
  const t=ev.target.closest("[data-act]"); if(!t) return;
  const a=t.dataset.act, id=t.dataset.id;
  if(t.tagName==="A" && t.getAttribute("href")!=="#") return;
  ev.preventDefault();
  switch(a){
    case "close": closeDialog(); break;
    case "newCard": cardForm(); break;
    case "editCard": cardForm(get(id)); break;
    case "openCard": cardDetail(id); break;
    case "newExp": if(!all("card").length&&!S.items.size){ /* permite efectivo */ } expForm(); break;
    case "editExp": expForm(get(id)); break;
    case "openExp": expDetail(id); break;
    case "newPay": payForm(t.dataset.card,t.dataset.plan); break;
    case "delPay": { if(t.dataset.sure){ await unlinkIncome(get(id)); await accRevert(id); await del(id); toast("Pago borrado"); closeDialog(); } else { t.dataset.sure="1"; t.textContent="¿Borrar?"; t.classList.add("danger"); } break; }
    case "newFlow": flowForm(null,t.dataset.type); break;
    case "newSalary": { const inc=all("flow").filter(f=>f.type==="ingreso");
      if(!inc.length){ flowForm({type:"ingreso",name:"Sueldo",freq:"catorcenal",date:todayS(),active:true},"ingreso"); break; }
      openDialog("Tus ingresos",`<div class="note small">Tu sueldo se pone una sola vez y la app calcula los siguientes. Si cambió el monto o la fecha, edítalo; no agregues otro.</div><div class="addmenu">
        ${inc.map(f=>`<button type="button" data-act="editFlow" data-id="${f.id}"><b>Editar ${esc(f.name)}</b><span>${money(+f.amount||0)} · ${esc(FREQ[f.freq]||"")}${f.active===false?" · pausado":""}</span></button>`).join("")}
        <button type="button" data-act="newIncome"><b>＋ Agregar otro ingreso diferente</b><span>Por ejemplo, un segundo trabajo o una renta que cobras</span></button></div>`); break; }
    case "newIncome": flowForm({type:"ingreso",name:"",freq:"mensual",date:todayS(),active:true},"ingreso"); break;
    case "keepInc": { if(!t.dataset.sure){ t.dataset.sure="1"; t.textContent="¿Seguro? Toca otra vez"; break; } await keepIncome(id,t.dataset.drop); toast("Listo: quité el ingreso repetido"); break; }
    case "moneyNow": moneyNowForm(); break;
    case "dailyForm": dailyForm(); break;
    case "priForm": priForm(); break;
    case "editFlow": flowForm(get(id)); break;
    case "newGoal": goalForm(); break;
    case "newLoan": loanForm(); break;
    case "newFuture": futureForm(); break;
    case "newSub": subForm(null,t.dataset.card||""); break;
    case "payLink": { const k=t.dataset.key; if(k&&k.startsWith("fut:")) buyFuture(k.slice(4)); else expForm({link:k}); break; }
    case "editSub": subForm(get(id)); break;
    case "planAdd": planAddMenu(); break;
    case "cashEdit": cashForm(); break;
    case "valesIn": { const c=get(id); if(!c||!c.recarga) break; const n=valesNext(c); const amt=n?n.amount:+c.recarga.amount||0;
      await put({kind:"pay",cardId:c.id,amount:r2(amt),date:todayS(),target:"auto",note:"Recarga de vales",createdAt:Date.now()});
      const after=valesAfter(c,n&&n.date>today()?n.date:today()); await put({...get(c.id),recarga:{...c.recarga,next:after?ds(after):c.recarga.next}});
      toast(`Recarga de ${money(amt)} registrada en ${c.name}`); break; }
    case "toggleNoMore": {
      const o=get(id); if(!o) break; await put({...o,noMore:!o.noMore});
      toast(!o.noMore?`Listo: ya no se aparta dinero a ${o.name}`:`${o.name} vuelve a recibir dinero`); break; }
    case "stopTarget": {
      const k=t.dataset.kind; let name="";
      if(k==="acc"){ const a=get(id); if(a){ await put({...a,noMore:true}); name=a.name; } }
      else if(k==="goal"){ const g=get(id); if(g){ await put({...g,noMore:true}); name=g.name; } }
      else { const st=settings(); await put({...st,id:"settings",kind:"settings",[t.dataset.k]:true}); name=t.dataset.k==="fundStop"?"tu fondo de ahorro":"tu fondo de inversión"; }
      toast(`Listo: ya no se aparta dinero a ${name}`); break; }
    case "unstop": {
      const k=t.dataset.kind;
      if(k==="acc"){ const a=get(id); if(a) await put({...a,noMore:false}); }
      else if(k==="goal"){ const g=get(id); if(g) await put({...g,noMore:false}); }
      else { const st=settings(); await put({...st,id:"settings",kind:"settings",[t.dataset.k]:false}); }
      toast("Vuelve a recibir dinero"); break; }
    case "toggleStop": { const k=t.dataset.k; const st=settings(); await put({...st,id:"settings",kind:"settings",[k]:!st[k]}); toast(!st[k]?"Listo: ya no se aparta más dinero a ese fondo":"Ese fondo vuelve a recibir dinero"); break; }
    case "openAlerts": openAlerts(); break;
    case "goAlert": closeDialog(); if(t.dataset.to==="newExp") expForm(); else if((t.dataset.to||"").startsWith("inc:")) incForm(null,{link:t.dataset.to.slice(4)}); else location.hash="dinero-"+t.dataset.to; break;
    case "didSave": fundDepositForm(t.dataset.purpose,+t.dataset.amt,t.dataset.per,t.dataset.goal); break;
    case "fundDeposit": fundDepositForm(t.dataset.purpose,0,""); break;
    case "stmtPaid": stmtPaidForm(id); break;
    case "planSettings": planSettingsForm(); break;
    case "editFuture": futureForm(get(id)); break;
    case "buyFuture": buyFuture(id); break;
    case "newAccount": accountForm(); break;
    case "editAccount": accountForm(get(id)); break;
    case "openAccount": accountDetail(id); break;
    case "editLoan": loanForm(get(id)); break;
    case "openLoan": loanDetail(id); break;
    case "loanWant": loanWantForm(id); break;
    case "moneyMenu": moneyMenu(); break;
    case "countMove": case "countMoves": { const acc=t.dataset.acc; const ids=(t.dataset.ids||id||"").split(",").filter(Boolean);
      if(acc==="cash"){ const st=settings(); await put({...st,id:"settings",kind:"settings",cashCountIds:[...new Set([...(st.cashCountIds||[]),...ids])]}); }
      else { const c=get(acc); if(c) await put({...c,countIds:[...new Set([...(c.countIds||[]),...ids])]}); }
      toast(ids.length===1?"Listo: ya cuenta en el saldo":`Listo: ${ids.length} movimientos ya cuentan en el saldo`); if(acc==="cash"){ closeDialog(); } else cardDetail(acc); break; }
    case "inflowSrc": inflowForm(id,+t.dataset.i); break;
    case "editDep": depEditForm(id); break;
    case "accMenu": accountMenu(id); break;
    case "accDeposit": { const best=(all("card").filter(c=>c.type==="debito").sort((x,y)=>cardState(y).balance-cardState(x).balance)[0]||{}).id||"cash"; incForm(null,{type:"transfer",to:id,from:best}); break; }
    case "accTransfer": incForm(null,{type:"transfer",from:id}); break;
    case "goalSrc": goalSrcForm(id,+t.dataset.i); break;
    case "fixRetiros": { const inDlg=!!t.closest("dialog"); fixRetirosForm(id||"",inDlg&&id?id:""); break; }
    case "newInc": incForm(null,{type:"ingreso",to:t.dataset.to}); break;
    case "newTransfer": incForm(null,{type:"transfer",from:t.dataset.from,to:t.dataset.to}); break;
    case "editInc": incForm(get(id)); break;
    case "incLink": incForm(null,{link:t.dataset.key}); break;
    case "gTab": gtab=t.dataset.v; try{ localStorage.setItem("mc-gtab",gtab); }catch(e){} render(); break;
    case "cashMoves": openDialog("Efectivo en mano",`<div class="note acc"><b>Tienes ${money(cashState().balance)}</b> en efectivo.</div>${accMovesHtml("cash")}`); break;
    case "payLoan": loanPayForm(id); break;
    case "editGoal": goalForm(get(id)); break;
    case "openGoal": goalDetail(id); break;
    case "zoom": openLightbox(t.src); break;
    case "loadSample": loadSample(); break;
    case "askDelete": {
      const o=get(id); const z=$("#delZone");
      const extra=o&&o.kind==="loan"?` Se borrarán también sus ${all("loanpay").filter(p=>p.loanId===id).length} pagos registrados.`:o&&o.kind==="card"?` Se borrarán también sus ${all("exp").filter(e=>e.cardId===id).length} gastos y ${all("pay").filter(p=>p.cardId===id).length} pagos.`:"";
      z.innerHTML=`<span class="small">¿Seguro?${extra}</span><button class="btn danger" data-act="doDelete" data-id="${id}">Sí, borrar</button><button class="btn" data-act="cancelDelete" data-id="${id}">No</button>`; break; }
    case "cancelDelete": $("#delZone").innerHTML=`<button class="btn danger" data-act="askDelete" data-id="${id}">Borrar</button>`; break;
    case "doDelete": {
      const o=get(id);
      if(o&&o.kind==="goal"){ for(const a of all("account").filter(a=>a.goalId===id)) await put({...a,goalId:"",purpose:"ahorro"}); }
      if(o&&o.kind==="loan"){ for(const x of all("loanpay").filter(p=>p.loanId===id)) await del(x.id); }
      if(o&&o.kind==="card"){ for(const x of [...all("exp").filter(e=>e.cardId===id),...all("pay").filter(p=>p.cardId===id)]) await del(x.id); for(const x of all("sub").filter(x=>x.cardId===id)) await put({...x,cardId:""}); }
      if(o&&o.kind==="pay"&&o.flowId) await unlinkIncome(o);
      if(o&&o.kind==="pay") await accRevert(id);
      if(o&&o.kind==="transfer") await depUndo(o);
      if(o&&o.kind==="exp"){ for(const p of all("pay").filter(p=>p.target===id)) await put({...p,target:"auto"});
        for(const fu of all("future").filter(f=>f.expId===id)) await put({...fu,done:false,doneDate:"",expId:"",doneAmount:0});
        for(const fu0 of all("future").filter(f=>(f.parts||[]).some(x=>x.expId===id))){ const fu=get(fu0.id); const pt=fu.parts.find(x=>x.expId===id); const rest=fu.parts.filter(x=>x.expId!==id);
          if(fu.done){ const fin=get(fu.expId); await put({...fu,done:false,doneDate:"",expId:"",doneAmount:0,amount:r2(Math.max(+pt.amt||0,(+fu.total||0)-rest.reduce((x,y)=>x+(+y.amt||0),0)-(fin?(+fin.amount||0):0))),parts:fin?[...rest,{expId:fin.id,amt:r2(+fin.amount||0),date:fin.date}]:rest}); if(fin) await put({...fin,futPart:true}); }
          else await put({...fu,amount:r2((+fu.amount||0)+(+pt.amt||0)),parts:rest}); }
        if(o.flowId&&o.flowDate){ const f=get(o.flowId); if(f){
          if(o.flowPart){ const part={...(f.partial||{})}; part[o.flowDate]=r2(Math.max(0,(+part[o.flowDate]||0)-(+o.amount||0))); if(part[o.flowDate]<=0.009) delete part[o.flowDate]; await put({...f,partial:part}); }
          else await put({...f,paid:(f.paid||[]).filter(d=>d!==o.flowDate)}); } }
        if(o.subId&&o.subDate&&!o.id.startsWith("sub-")){ const sb=get(o.subId); if(sb&&sb.lastGenerated===o.subDate) await put({...sb,lastGenerated:o.linkPrev||""}); } }
      await del(id); closeDialog(); toast("Borrado"); break; }
  }
});
$("#fabExp").onclick=()=>{ expForm(); };
$("#fabPay").onclick=()=>{ moneyMenu(); };
const openOptions=()=>{
  openDialog("Opciones",`
    <div class="note">${S.mode==="fb"?`Sesión: <b>${esc(S.user&&S.user.email||"")}</b>. Tus datos se guardan en Firebase y solo tú puedes verlos.`:S.mode==="signin"?"No has iniciado sesión.":"Modo local: los datos viven sólo en este navegador."}</div>
    ${S.mode==="fb"&&hasLocal()?`<div class="note acc">Este navegador tiene datos guardados de antes de Firebase. <button class="btn sm" id="oMig">Subirlos a mi cuenta</button></div>`:""}
    <div><div class="small muted" style="font-weight:700;margin-bottom:10px">Color de la app</div>
      <div class="temas">${TEMAS.map(([k,n,c,i])=>`<button type="button" data-tema="${k}" class="${(host.dataset.tema||"suave")===k?"on":""}"><i style="background:linear-gradient(135deg,${c},${i})"></i>${n}</button>`).join("")}</div></div>
    <div class="row"><button class="btn" id="oExp">Descargar respaldo (JSON)</button><button class="btn" id="oCsv">Descargar gastos (CSV)</button></div>
    <div class="row"><label class="btn">Importar respaldo<input type="file" accept="application/json,.json" id="oImp" hidden></label><button class="btn" data-act="loadSample">Cargar datos de ejemplo</button></div>
    <div><div class="small muted" style="font-weight:700;margin-bottom:8px">Notificaciones</div><button class="btn" data-act="openAlerts">Ver avisos y activar notificaciones</button></div>
    <div class="confirm" id="wipeZone"><button class="btn danger" id="oWipe">Borrar todos mis datos de Dinero</button></div>
    ${S.mode==="fb"?`<button class="btn" id="oOut">Cerrar sesión</button>`:""}
    <div class="small muted" id="oMsg"></div>`);
  $$(".temas button").forEach(b=>b.onclick=async()=>{ const t=applyTema(b.dataset.tema); $$(".temas button").forEach(x=>x.classList.toggle("on",x===b)); scheduleRender();
    if(S.mode==="fb"||S.mode==="local"){ const st=settings(); await put({...st,id:"settings",kind:"settings",tema:t}); } });
  $("#oOut") && ($("#oOut").onclick=async()=>{ await FB.signOut(FB.auth); closeDialog(); toast("Sesión cerrada"); });
  $("#oMig") && ($("#oMig").onclick=async()=>{ let arr=[]; try{ arr=JSON.parse(localStorage.getItem(LKEY)||"[]"); }catch(e){} let n=0; for(const o of arr){ if(o&&o.id&&o.kind){ await put(o); n++; } } try{ localStorage.removeItem(LKEY); }catch(e){} $("#oMsg").textContent=`Subidos ${n} registros a tu cuenta.`; });
  const save=async(name,data)=>{
    if(!S.downloads){ try{ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([data],{type:"application/octet-stream"})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000); }catch(e){ $("#oMsg").textContent="La descarga no está disponible en esta vista."; } return; }
    try{ await S.downloads.save({filename:name,data}); }catch(e){ $("#oMsg").textContent="No se descargó: "+(e.code||e.message||"cancelado"); }
  };
  $("#oExp").onclick=()=>save("mi-cartera-respaldo-"+todayS()+".json",JSON.stringify([...S.items.values()],null,1));
  $("#oCsv").onclick=()=>{ const rows=[["fecha","descripcion","categoria","tarjeta","monto","meses"]].concat(all("exp").sort((a,b)=>a.date.localeCompare(b.date)).map(e=>[e.date,e.desc,e.category,get(e.cardId)?.name||"Efectivo",e.amount,e.msi||0]));
    save("gastos-"+todayS()+".csv","﻿"+rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\n")); };
  $("#oImp").onchange=async e=>{ const f=e.target.files[0]; if(!f) return; try{ const arr=JSON.parse(await f.text()); if(!Array.isArray(arr)) throw 0; let n=0; for(const o of arr){ if(o&&o.id&&o.kind){ await put(o); n++; } } $("#oMsg").textContent=`Importados ${n} registros.`; }catch(er){ $("#oMsg").textContent="El archivo no es un respaldo válido de Mi Cartera."; } };
  $("#oWipe").onclick=()=>{ $("#wipeZone").innerHTML=`<span class="small">Se borrarán tarjetas, gastos, pagos, ingresos y metas.</span><button class="btn danger" id="oWipe2">Sí, borrar todo</button>`;
    $("#oWipe2").onclick=async()=>{ for(const id of [...S.items.keys()]) await del(id); closeDialog(); toast("Datos borrados"); }; };
};

$$(".btnMenu:not(.btnRefresh):not(.btnBell)").forEach(b=>b.onclick=openOptions);
function hardRefresh(b){ if(b) b.classList.add("spin"); toast("Actualizando…"); try{ sessionStorage.setItem("mc-refreshed","1"); }catch(e){}
  setTimeout(()=>{ const u=new URL(location.href); u.searchParams.set("v",Date.now()); location.replace(u.pathname+u.search+location.hash); },250); }
$$(".btnRefresh").forEach(b=>b.onclick=()=>hardRefresh(b));
root.addEventListener("click",e=>{ const b=e.target.closest(".btnRefresh2"); if(b) hardRefresh(b); });
try{ if(sessionStorage.getItem("mc-refreshed")){ sessionStorage.removeItem("mc-refreshed"); setTimeout(()=>toast("Listo, ya está actualizado"),600); } }catch(e){}
let toastT;
function toast(msg){ let el=$(".toast"); if(!el){ el=document.createElement("div"); el.className="toast"; el.setAttribute("role","status"); $(".root").appendChild(el); } el.textContent=msg; el.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>el.hidden=true,2600); }

/* ================= datos de ejemplo ================= */
async function loadSample(){
  closeDialog();
  const t=today(); const d=n=>ds(addDays(t,n));
  const c1={id:"ej-bbva",kind:"card",type:"credito",name:"BBVA Azul (ejemplo)",last4:"4821",limit:45000,cutDay:5,payDay:25,rate:52,color:"#2b59ff",initialBalance:0,initialDate:d(-120),createdAt:1};
  const c2={id:"ej-nu",kind:"card",type:"credito",name:"Nu (ejemplo)",last4:"0193",limit:18000,cutDay:20,payDay:10,rate:68,color:"#9333ea",initialBalance:0,initialDate:d(-120),createdAt:2};
  const c3={id:"ej-deb",kind:"card",type:"debito",name:"Nómina (ejemplo)",last4:"7710",color:"#ea580c",initialBalance:3200,initialDate:d(-120),createdAt:3};
  const ex=[
    ["Pantalla 55\" (ejemplo)",12999,"Tecnología","ej-bbva",-75,12],["Refrigerador (ejemplo)",9600,"Hogar","ej-nu",-40,6],["Boletos de avión (ejemplo)",5400,"Viajes","ej-bbva",-20,3],
    ["Despensa (ejemplo)",1850,"Súper","ej-bbva",-12,0],["Gasolina (ejemplo)",900,"Gasolina","ej-nu",-9,0],["Cena (ejemplo)",780,"Comida","ej-bbva",-6,0],["Streaming (ejemplo)",299,"Suscripciones","ej-nu",-4,0],
    ["Farmacia (ejemplo)",420,"Salud","ej-deb",-3,0],["Despensa (ejemplo)",1640,"Súper","ej-bbva",-2,0],["Uber (ejemplo)",185,"Transporte","ej-deb",-1,0],
    ["Ropa (ejemplo)",1350,"Ropa","ej-bbva",-45,0],["Despensa (ejemplo)",2100,"Súper","ej-bbva",-40,0],["Cine (ejemplo)",360,"Entretenimiento","ej-nu",-35,0],["Luz CFE (ejemplo)",640,"Servicios","ej-deb",-30,0],["Despensa (ejemplo)",1720,"Súper","ej-bbva",-70,0],["Gasolina (ejemplo)",850,"Gasolina","ej-nu",-65,0]
  ].map(([desc,amount,category,cardId,off,msi],i)=>({id:"ej-e"+i,kind:"exp",desc,amount,category,cardId,date:d(off),msi,photos:[],createdAt:10+i}));
  const pays=[{id:"ej-p1",kind:"pay",cardId:"ej-bbva",amount:2800,date:d(-50),target:"auto",createdAt:50},{id:"ej-p2",kind:"pay",cardId:"ej-nu",amount:1210,date:d(-25),target:"auto",createdAt:51},{id:"ej-p3",kind:"pay",cardId:"ej-bbva",amount:4200,date:d(-18),target:"auto",createdAt:52}];
  const flows=[{id:"ej-f1",kind:"flow",type:"ingreso",name:"Quincena (ejemplo)",amount:11500,freq:"quincenal",date:d(-60),day:15,active:true},{id:"ej-f2",kind:"flow",type:"fijo",name:"Renta (ejemplo)",amount:7500,freq:"mensual",day:1,date:d(-60),active:true},{id:"ej-f3",kind:"flow",type:"fijo",name:"Internet (ejemplo)",amount:499,freq:"mensual",day:12,date:d(-60),active:true}];
  const goals=[{id:"ej-g1",kind:"goal",name:"Fondo de emergencia (ejemplo)",target:30000,saved:8500,color:"#0e8f7a",deadline:d(300),history:[{date:d(-60),amount:5000},{date:d(-30),amount:2000},{date:d(-5),amount:1500}]},{id:"ej-g2",kind:"goal",name:"Viaje (ejemplo)",target:15000,saved:3200,color:"#d9822b",deadline:d(200),history:[{date:d(-40),amount:2000},{date:d(-10),amount:1200}]}];
  const st={...settings(),id:"settings",kind:"settings",cash:4800,savingsPct:10,horizon:60};
  ex.find(x=>x.id==="ej-e1").msiPaidBefore=0;
  const loans=[{id:"ej-l1",kind:"loan",name:"Préstamo personal (ejemplo)",ltype:"Personal",cuota:1850,freq:"quincenal",total:24,paidBefore:9,nextDate:ds(new Date(t.getFullYear(),t.getMonth(),t.getDate()<=15?15:dim(t.getFullYear(),t.getMonth()))),principal:30000,rate:38,color:"#a3292f",createdAt:60}];
  const accsEj=[{id:"ej-a1",kind:"account",inst:"Mercado Pago",name:"Reserva MP (ejemplo)",balance:5200,rate:15,liquid:true,color:"#3aa0c9",history:[{date:d(-30),amount:5200,type:"inicial"}]},
    {id:"ej-a2",kind:"account",inst:"Openbank",name:"Cuenta Open (ejemplo)",balance:12000,rate:10.5,liquid:true,color:"#d64545",history:[{date:d(-30),amount:12000,type:"inicial"}]},
    {id:"ej-a3",kind:"account",inst:"GBM+",name:"Smart Cash GBM+ (ejemplo)",balance:8000,rate:10,liquid:false,availFrom:d(20),color:"#2f9e5b",history:[{date:d(-30),amount:8000,type:"inicial"}]}];
  const futs=[{id:"ej-u1",kind:"future",name:"Laptop (ejemplo)",amount:18000,category:"Tecnología",by:d(45),payWith:"auto",msiMax:12,allowSavings:true,savingsIds:[],createdAt:70},
    {id:"ej-u2",kind:"future",name:"Regalos de Navidad (ejemplo)",amount:4000,category:"Otros",from:d(10),by:d(40),payWith:"auto",msiMax:0,allowSavings:true,savingsIds:["ej-a1"],createdAt:71},
    {id:"ej-u3",kind:"future",name:"Seguro del auto (ejemplo)",amount:6500,category:"Transporte",by:d(25),payWith:"efectivo",msiMax:0,allowSavings:false,savingsIds:[],createdAt:72}];
  const subsEj=[{id:"ej-sub1",kind:"sub",name:"Netflix",amount:219,freq:"mensual",date:d(6),cardId:c1.id,category:"Suscripciones",autoExpense:true,active:true,since:todayS(),createdAt:1},
    {id:"ej-sub2",kind:"sub",name:"Spotify",amount:129,freq:"mensual",date:d(3),cardId:c3.id,category:"Suscripciones",autoExpense:true,active:true,since:todayS(),createdAt:2},
    {id:"ej-sub3",kind:"sub",name:"iCloud",amount:49,freq:"mensual",date:d(12),cardId:c2.id,category:"Suscripciones",autoExpense:true,active:true,since:todayS(),createdAt:3}];
  const incEj=[{id:"ej-i1",kind:"pay",cardId:c3.id,amount:650,date:d(-6),target:"auto",inc:"ingreso",source:"Venta",note:"Venta de ropa (ejemplo)",createdAt:60},
    {id:"ej-i2",kind:"pay",cardId:"cash",fromId:c3.id,amount:500,date:d(-3),target:"auto",inc:"transfer",note:"Retiro del cajero (ejemplo)",createdAt:61}];
  for(const o of [c1,c2,c3,...ex,...pays,...incEj,...flows,...goals,...loans,...accsEj,...futs,...subsEj,st]) await put(o);
  toast("Datos de ejemplo cargados. Bórralos en Opciones cuando quieras.");
}
