// Life Planner: todo en un solo lugar. Datos en users/{uid}/planner (reglas: firestore.rules).
import * as dinero from "./dinero.js";
import * as agenda from "./agenda.js";
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,"0");
const ds=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const pd=s=>{const[y,m,d]=String(s).split("-").map(Number);return new Date(y,(m||1)-1,d||1)};
const today=()=>{const t=new Date();t.setHours(0,0,0,0);return t};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const DIA=["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];
const DIAL=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const fm=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"});
const money=n=>fm.format(+n||0);
const monday=d=>{const x=new Date(d);const w=(x.getDay()+6)%7;x.setDate(x.getDate()-w);return x};
const fShort=s=>{const d=pd(s);return d.getDate()+" "+MES[d.getMonth()].slice(0,3)};

/* ---------- Firebase: mismo proyecto e inicio de sesión que Mi Cartera y Mi Agenda ---------- */
const FB="https://www.gstatic.com/firebasejs/10.12.2/";
const firebaseConfig={
  apiKey:"AIzaSyC2j-keohRRLs8dnQk6hQXGT9eItJXmzik",
  authDomain:"personal-75acf.firebaseapp.com",
  projectId:"personal-75acf",
  storageBucket:"personal-75acf.firebasestorage.app",
  messagingSenderId:"12344295289",
  appId:"1:12344295289:web:5b54150483457bb94439a8"
};
const ON_GH=location.hostname.endsWith("github.io");
const HOME="https://personal-75acf.firebaseapp.com/planner/";
let fb=null,unsubs=[];
async function loadFirebase(){
  const[A,U,F]=await Promise.all([import(FB+"firebase-app.js"),import(FB+"firebase-auth.js"),import(FB+"firebase-firestore.js")]);
  const app=A.initializeApp(firebaseConfig),auth=U.getAuth(app);let db;
  try{db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}
  catch(e){db=F.initializeFirestore(app,{})}
  fb={auth,db,U,F};
}

/* ---------- datos: users/{uid}/planner/{id}, solo los ve su dueña ---------- */
const S={items:new Map(),loaded:false,uid:null};
const ref=id=>fb.F.doc(fb.db,"users",S.uid,"planner",id);
const saveErr=e=>{console.error(e);toast(e&&e.code==="permission-denied"?"Firebase no dio permiso para guardar.":"No se pudo guardar. Revisa tu conexión.")};
// No espera a internet: Firestore guarda en el dispositivo y sube los cambios cuando hay conexión.
async function put(o){
  o=JSON.parse(JSON.stringify(o)); if(!o.id)o.id=uid(); o.updatedAt=Date.now(); if(!o.createdAt)o.createdAt=Date.now();
  S.items.set(o.id,o); render();
  const{id,...b}=o; fb.F.setDoc(ref(id),b).catch(saveErr);
  return o;
}
async function del(id){S.items.delete(id);render();fb.F.deleteDoc(ref(id)).catch(saveErr)}
const all=k=>[...S.items.values()].filter(o=>o.kind===k);
const get=id=>S.items.get(id);

function listen(){
  const{F,db}=fb,ban=$("#banner"),u=S.uid;
  const say=t=>{ban.hidden=!t;ban.textContent=t||""};
  const tm=setTimeout(()=>{if(!S.loaded)say("Aún no cargan tus datos. Revisa tu conexión.")},10000);
  unsubs.push(()=>clearTimeout(tm));
  unsubs.push(F.onSnapshot(F.collection(db,"users",u,"planner"),{includeMetadataChanges:true},snap=>{
    // Una respuesta vacía de la memoria del dispositivo no cuenta: espera a lo que diga el servidor.
    if(snap.empty&&snap.metadata.fromCache&&!S.loaded&&navigator.onLine)return;
    clearTimeout(tm);say(navigator.onLine?"":"Sin conexión: tus cambios se suben cuando vuelva el internet.");
    if(S.loaded&&!snap.docChanges().length)return;
    S.items=new Map(snap.docs.map(d=>[d.id,{...d.data(),id:d.id}]));S.loaded=true;render();
  },e=>{clearTimeout(tm);console.error(e);S.loaded=true;say(e.code==="permission-denied"?"Firebase no dio permiso para leer tus datos.":"No se pudieron cargar tus datos. Intenta más tarde.");render()}));
}

/* ---------- utilidades UI ---------- */
function toast(t,undo){$$(".toast").forEach(x=>x.remove());const e=document.createElement("div");e.className="toast";e.setAttribute("role","status");e.textContent=t;if(undo){const b=document.createElement("button");b.type="button";b.textContent="Deshacer";b.onclick=()=>{e.remove();undo()};e.append(b)}document.body.append(e);setTimeout(()=>e.remove(),undo?6000:2400)}
const dlg=$("#dlg"),dlgF=$("#dlgF");
function openDlg(html,onSave,onDel){
  dlgF.innerHTML=html+`<div class="spread" style="margin-top:4px"><div>${onDel?'<button class="btn danger" value="del" type="button" id="dDel">Borrar</button>':""}</div><div class="row"><button class="btn" type="button" id="dX">Cancelar</button><button class="btn pri" type="submit">Guardar</button></div></div>`;
  $("#dX").onclick=()=>dlg.close();
  if(onDel)$("#dDel").onclick=()=>{onDel();dlg.close()};
  dlgF.onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(dlgF));if(onSave(f)!==false)dlg.close()};
  dlg.showModal();const first=dlgF.querySelector("input,select,textarea");if(first)first.focus();
}
const opt=(arr,v)=>arr.map(a=>{const[val,l]=Array.isArray(a)?a:[a,a];return`<option value="${esc(val)}"${String(val)===String(v)?" selected":""}>${esc(l)}</option>`}).join("");

/* ---------- navegación ---------- */
const CEL=matchMedia("(max-width:860px)");CEL.addEventListener("change",()=>render(true));
const VIEWS=["inicio","plan","agenda","habitos","metas","tu-ano","dinero","retos","comidas","viajes"];
let view="inicio",pending=false;
const st={chSel:"all",mealOff:0,trip:null,weekOff:0,habOff:0,month:ds(today()).slice(0,7),area:null,planMode:"semana",monthOff:0,selDay:ds(today())};
try{const pm=localStorage.getItem("lp-planmode");if(pm==="mes"||pm==="semana")st.planMode=pm}catch(e){}
function route(){agenda.leave();const h=location.hash.slice(1);view=/^dinero(-|$)/.test(h)?"dinero":/^agenda(-|$)/.test(h)?"agenda":VIEWS.includes(h)?h:"inicio";$$("[data-v]").forEach(a=>a.classList.toggle("on",a.dataset.v===view));$("#tbMore").classList.toggle("on",!["inicio","agenda","dinero"].includes(view));$("#main").dataset.view=view;["#more","#nuevo"].forEach(x=>{if($(x).open)$(x).close()});render(true);window.scrollTo(0,0)}
window.addEventListener("hashchange",route);

function render(force){
  const ae=document.activeElement;
  if(!force&&ae&&$("#view").contains(ae)&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)){pending=true;return}
  pending=false;
  if(!S.uid)return;
  const sec={dinero,agenda}[view];$("#view").hidden=!!sec;$("#dinero").hidden=view!=="dinero";$("#agenda").hidden=view!=="agenda";
  if(sec){if(force)sec.render();return}
  if(!S.loaded){$("#view").innerHTML='<h1 style="font-size:44px">Cargando…</h1>';return}
  const fn={inicio:vInicio,plan:vPlan,habitos:vHabitos,metas:vMetas,"tu-ano":vYear,retos:vRetos,comidas:vComidas,viajes:vViajes}[view]||vInicio;
  $("#view").innerHTML=fn();
  bind[view]&&bind[view]();
}
$("#view").addEventListener("focusout",()=>setTimeout(()=>{if(pending)render()},0));

/* captura rápida → bandeja del plan */
$("#capture").addEventListener("submit",e=>{e.preventDefault();const v=$("#capIn").value.trim();if(!v)return;put({kind:"task",text:v,date:"",time:"",done:false,color:0});$("#capIn").value="";toast("Guardado en la bandeja del Plan")});

/* ---------- TAREAS ---------- */
function taskDlg(t){
  t=t||{kind:"task",text:"",date:ds(today()),time:"",done:false,color:0};
  openDlg(`<h2>${t.id?"Editar tarea":"Nueva tarea"}</h2>
  <label>Tarea<input name="text" required value="${esc(t.text)}"></label>
  <div class="fg"><label>Día (vacío = bandeja)<input type="date" name="date" value="${esc(t.date)}"></label><label>Hora<input type="time" name="time" value="${esc(t.time)}"></label></div>
  <div class="row">${[["Hoy",0],["Mañana",1],["En una semana",7]].map(([l,n])=>`<button class="btn sm" type="button" data-qd="${ds(addD(today(),n))}">${l}</button>`).join("")}<button class="btn sm" type="button" data-qd="">Bandeja</button></div>
  <label>Color<select name="color">${opt([[0,"Neutro"],[1,"Azul · trabajo"],[2,"Verde · salud"],[3,"Rosa · personas"],[4,"Amarillo · dinero"]],t.color)}</select></label>`,
  f=>{put({...t,text:f.text.trim(),date:f.date,time:f.time,color:+f.color})}, t.id?()=>del(t.id):null);
  $$("[data-qd]",dlgF).forEach(b=>b.onclick=()=>{dlgF.elements.date.value=b.dataset.qd});
}
const taskCard=t=>`<div class="task c${+t.color||0}${t.done?" done":""}" draggable="true" data-id="${esc(t.id)}"><button class="tick${t.done?" on":""}" data-tg="${esc(t.id)}" aria-label="Completar">${t.done?"✓":""}</button><span class="tx" data-ed="${esc(t.id)}">${t.time?`<span class="t">${esc(t.time)}</span>`:""}${esc(t.text)}</span></div>`;
const sortT=(a,b)=>(a.time||"99").localeCompare(b.time||"99")||(a.createdAt||0)-(b.createdAt||0);
function bindTasks(root){
  $$("[data-tg]",root).forEach(b=>b.onclick=e=>{e.stopPropagation();const t=get(b.dataset.tg);put({...t,done:!t.done})});
  $$("[data-ed]",root).forEach(b=>b.onclick=()=>taskDlg(get(b.dataset.ed)));
}

/* ---------- INICIO: todo lo de hoy y lo que viene, de todas las secciones ---------- */
const h12=t=>{if(!t)return"";const[h,m]=t.split(":").map(Number);return`${h%12||12}:${String(m).padStart(2,"0")} ${h<12?"am":"pm"}`};
// Un renglón: palomita (o cuadrito de color), título, detalle y hora o monto.
const fila=x=>`<div class="it${x.done||x.cancel?" off":""}">${x.marca?`<button class="tick${x.done?" on":""}" data-mk="${esc(JSON.stringify(x.marca))}" aria-label="${x.done?"Quitar palomita":"Marcar como hecho"}: ${esc(x.title)}">${x.done?"✓":""}</button>`:`<i class="sq"></i>`}<a class="m" href="${esc(x.href)}"${x.task?` data-ed="${esc(x.task)}"`:""}><span class="tt">${x.color?`<i style="background:${esc(x.color)}"></i>`:""}${esc(x.title)}</span>${x.info||x.cancel?`<span class="mut sm${x.late?" late":""}">${x.cancel?"Cancelada":esc(x.info)}</span>`:""}</a><span class="mut sm num">${esc(x.right??h12(x.time))}</span></div>`;
const deTarea=t=>({title:t.text,time:t.time,done:t.done,marca:["task",t.id],task:t.id,href:"#plan",info:"Tarea",orden:t.createdAt||0});
const dePago=p=>({title:"Pagar "+p.name,right:money(p.amount),href:p.href,color:"var(--warn)",info:"Dinero"});
function delDia(k){
  const ag=agenda.listo()?agenda.dia(k):[],tk=all("task").filter(x=>x.date===k).sort(sortT).map(deTarea);
  return[...ag,...tk].sort((a,b)=>(a.time||"").localeCompare(b.time||""));
}
const cargando=()=>!agenda.listo()&&!agenda.fallo();
function hoyHtml(){
  const t=ds(today()),p=agenda.pendientes(),pg=dinero.pagos(0).map(x=>({...dePago(x),...(x.date<t?{info:"Venció el "+fShort(x.date),late:true}:{})}));
  const late=[...p.vencidos.map(x=>({...x,info:"Venció el "+fShort(x.due),late:true,k:x.due})),...all("task").filter(x=>x.date&&x.date<t&&!x.done).map(x=>({...deTarea(x),time:"",info:"Quedó del "+fShort(x.date),late:true,k:x.date}))].sort((a,b)=>a.k.localeCompare(b.k));
  const rows=[...late.slice(0,4),...pg,...delDia(t)],inbox=all("task").filter(x=>!x.date&&!x.done).length;
  return `${agenda.fallo()?'<div class="empty">No se pudo cargar tu agenda. <a href="#agenda">Ver qué pasó</a></div>':""}${rows.length?`<div class="list dia">${rows.map(fila).join("")}</div>`:`<div class="empty">${cargando()?"Cargando…":"Nada para hoy."}</div>`}<p class="pie">${[late.length>4?`<a href="#agenda-pendientes">${late.length-4} atrasados más</a>`:"",p.abiertos?`<a href="#agenda-pendientes">${p.abiertos===1?"1 pendiente abierto":p.abiertos+" pendientes abiertos"}</a>`:"",inbox?`<a href="#plan">${inbox===1?"1 idea":inbox+" ideas"} en la bandeja</a>`:""].filter(Boolean).join("")}</p>`;
}
// Los siguientes 7 días. Primero viajes y pagos. Lo que se repite diario no sale, y lo que dura varios días sale solo cuando empieza.
function vieneHtml(){
  const t=today(),pg=dinero.pagos(7);
  const out=[...Array(7)].map((_,i)=>{
    const d=addD(t,i+1),k=ds(d);
    const rows=[...all("trip").filter(x=>x.start===k).map(x=>({title:"Viaje: "+x.name,href:"#viajes",color:"var(--blueb)",info:x.place})),...pg.filter(x=>x.date===k).map(dePago),...delDia(k).filter(x=>!x.diario&&!x.sigue&&!x.done&&!x.cancel).map(x=>({...x,marca:null,color:x.color||"var(--mut)",info:x.hasta>k?"Hasta el "+fShort(x.hasta):x.info}))];
    const ver=rows.slice(0,rows.length>4?3:4),mas=rows.length-ver.length;
    return ver.length?`<div class="vd"><p><b>${i?DIAL[d.getDay()]:"mañana"}</b> ${d.getDate()}</p><div class="list dia">${ver.map(fila).join("")}</div>${mas?`<p class="pie"><a href="#agenda">y ${mas} más</a></p>`:""}</div>`:"";
  }).join("");
  return (out||`<div class="empty">${cargando()?"Cargando…":"Nada en los siguientes 7 días."}</div>`);
}
const panel=(t,h,html)=>`<section class="panel"><div class="spread"><p class="lbl" style="margin:0">${t}</p>${h?`<a class="abrir" href="#${h}">Abrir</a>`:""}</div>${html}</section>`;
function rutinaHtml(){
  const t=ds(today()),hs=all("habit").sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)),cs=all("challenge").filter(c=>chOn(c,t));
  return `<div class="list dia">${hs.map(h=>{const on=!!(h.days||{})[t],n=streak(h);return`<div class="it${on?" off":""}"><button class="tick${on?" on":""}" data-hab="${esc(h.id)}" aria-label="Marcar ${esc(h.name)}">${on?"✓":""}</button><a class="m" href="#habitos"><span class="tt">${esc(h.name)}</span></a><span class="mut sm">${n>1?n+" días seguidos":""}</span></div>`}).join("")}${cs.map(c=>chItems(c,t).map((it,i)=>{const on=chDone(c,t).includes(i);return`<div class="it${on?" off":""}"><button class="tick${on?" on":""}" data-ct="${esc(c.id)}" data-k="${t}" data-i="${i}" aria-label="Marcar ${esc(it)}">${on?"✓":""}</button><a class="m" href="#retos"><span class="tt">${esc(it)}</span><span class="mut sm">${esc(c.name)}, día ${chIdx(c,t)+1} de ${c.len}</span></a></div>`}).join("")).join("")}</div>`;
}
function vInicio(){
  const d=today(),t=ds(d);
  const trip=all("trip").filter(x=>x.end>=t).sort((a,b)=>a.start.localeCompare(b.start))[0],goals=all("goal").sort((a,b)=>(a.due||"9").localeCompare(b.due||"9")).slice(0,3);
  const meals=SLOTS.map(([s,l])=>[l,get("meal-"+t+"-"+s)]).filter(x=>x[1]),groc=all("groc").filter(g=>!g.done).length;
  const rut=all("habit").length||all("challenge").some(c=>chOn(c,t));
  const dl=trip&&Math.round((pd(trip.start)-d)/864e5);
  const nuevo=[[all("habit").length,"habitos","Hábitos"],[all("challenge").length,"retos","Retos"],[all("meal").length+all("recipe").length+all("groc").length,"comidas","Comidas"],[all("trip").length,"viajes","Viajes"],[all("goal").length,"metas","Metas"]].filter(x=>!x[0]);
  return `<div class="head"><div><h1>Hoy, ${DIAL[d.getDay()]} ${d.getDate()}</h1><p>${MES[d.getMonth()]} ${d.getFullYear()}</p></div><button class="btn pri solo-pc" id="addT">＋ Agregar</button></div>
  <div class="ini"><div>${panel("Tu día","agenda",aparte(hoyHtml))}${panel("Lo que viene","",aparte(vieneHtml))}</div><div>
   ${panel("Dinero","dinero",aparte(dineroHtml))}
   ${rut?panel("Hábitos y retos","habitos",aparte(rutinaHtml)):""}
   ${meals.length||groc?panel("Comidas","comidas",`<div class="list dia">${meals.map(([l,m])=>`<div class="it"><a class="m" href="#comidas"><span class="tt">${esc(m.name)}</span></a><span class="mut sm">${l}</span></div>`).join("")}</div>${groc?`<p class="pie"><a href="#comidas">${groc===1?"1 cosa":groc+" cosas"} por comprar</a></p>`:""}`):""}
   ${trip?panel("Viaje","viajes",`<a class="viaje" href="#viajes"><b>${esc(trip.name)}</b><span class="mut sm">${dl>1?`Faltan ${dl} días, sales el ${fShort(trip.start)}`:dl===1?"Sales mañana":dl===0?"Sales hoy":"Estás de viaje, regresas el "+fShort(trip.end)}</span></a>`):""}
   ${goals.length?panel("Metas","metas",goals.map(g=>`<div style="margin-top:12px"><div class="spread sm"><b>${esc(g.title)}</b><span class="num">${gPct(g)}%</span></div><div class="bar" style="margin-top:6px"><i style="width:${gPct(g)}%"></i></div></div>`).join("")):""}
   ${nuevo.length?`<p class="pie nuevo"><span class="mut">Sin usar todavía:</span>${nuevo.map(x=>`<a href="#${x[1]}">${x[2]}</a>`).join("")}</p>`:""}
  </div></div>`;
}

/* ---------- DINERO: resumen para Inicio (la sección completa está en dinero.js) ---------- */
function dineroHtml(){
  const c=dinero.summary();if(!c)return'<div class="empty">Cargando…</div>';
  if(!c.has)return'<div class="empty">Registra tus tarjetas y gastos en <a href="#dinero">Dinero</a>.</div>';
  const n=c.next,when=n&&(n.days<0?"venció el "+n.date:n.days===0?"hoy":n.days===1?"mañana":n.date+", en "+n.days+" días");
  return `<div class="big num" style="margin-top:12px">${money(c.month)}</div><p class="mut sm" style="margin:6px 0 12px">gastado este mes, deuda en tarjetas ${money(c.debt)}</p>${n?`<p class="sm" style="margin:0">Próximo pago: <b>${esc(n.name)}</b> · <b class="num">${money(n.amount)}</b> <span class="mut">(${when})</span></p>`:""}${c.alerts?`<p class="sm" style="margin:8px 0 0"><a href="#dinero">${c.alerts===1?"1 aviso por revisar":c.alerts+" avisos por revisar"}</a></p>`:""}`;
}

// Si un dato dañado hace fallar el resumen de una sección, lo demás del planner sigue funcionando.
const aparte=f=>{try{return f()}catch(e){console.warn(e);return'<div class="empty">No se pudo mostrar este resumen.</div>'}};

/* ---------- PLAN ---------- */
const planSeg=()=>`<div class="seg" role="group" aria-label="Vista"><button data-pm="semana" class="${st.planMode==="semana"?"on":""}">Semana</button><button data-pm="mes" class="${st.planMode==="mes"?"on":""}">Mes</button></div>`;
const inboxPanel=inbox=>`<section class="panel" style="margin-top:14px" data-day=""><div class="spread"><p class="lbl" style="margin:0">Bandeja · ${inbox.length}</p><button class="btn sm" data-add="">＋ Agregar</button></div><div class="grid g4" style="margin-top:12px">${inbox.map(taskCard).join("")||'<div class="empty">Vacía. Lo que anotes arriba llega aquí.</div>'}</div></section>`;
function vPlanMes(){
  const t=today(),tk=ds(t),base=new Date(t.getFullYear(),t.getMonth()+st.monthOff,1);
  const last=new Date(base.getFullYear(),base.getMonth()+1,0),start=monday(base);
  const n=Math.ceil((Math.round((last-start)/864e5)+1)/7)*7;
  const days=[...Array(n)].map((_,i)=>addD(start,i)),tasks=all("task");
  if(!st.selDay||pd(st.selDay).getMonth()!==base.getMonth())st.selDay=st.monthOff?ds(base):tk;
  const sd=pd(st.selDay),selList=tasks.filter(x=>x.date===st.selDay).sort(sortT);
  return `<div class="head"><div><h1>Plan</h1><p>Todo el mes de un vistazo. Toca un día para ver y agregar tareas.</p></div>
  <div class="row"><button class="btn sm" id="mpPrev" aria-label="Mes anterior">‹</button><b class="sm" style="min-width:110px;text-align:center">${MES[base.getMonth()]} ${base.getFullYear()}</b><button class="btn sm" id="mpNext" aria-label="Mes siguiente">›</button>${st.monthOff?'<button class="btn sm" id="mpNow">Hoy</button>':""}${planSeg()}</div></div>
  <section class="panel" style="padding:10px"><div class="month"><div class="mh">Lun</div><div class="mh">Mar</div><div class="mh">Mié</div><div class="mh">Jue</div><div class="mh">Vie</div><div class="mh">Sáb</div><div class="mh">Dom</div>
  ${days.map(d=>{const k=ds(d),list=tasks.filter(x=>x.date===k).sort(sortT),out=d.getMonth()!==base.getMonth();return`<button class="mday${out?" out":""}${k===tk?" today":""}${k===st.selDay?" sel":""}" data-day="${k}" data-sel="${k}" aria-label="${d.getDate()} ${MES[d.getMonth()]}, ${list.length} tareas"><span class="dn">${d.getDate()}</span><span class="mts">${list.slice(0,3).map(x=>`<span class="mt c${+x.color||0}${x.done?" done":""}">${x.time?esc(x.time)+" ":""}${esc(x.text)}</span>`).join("")}${list.length>3?`<span class="more">+${list.length-3}</span>`:""}</span></button>`}).join("")}</div></section>
  <section class="panel" style="margin-top:14px"><div class="spread"><h2 style="font-size:28px">${DIAL[sd.getDay()]} ${sd.getDate()} de ${MES[sd.getMonth()]}</h2><button class="btn sm" data-add="${st.selDay}">＋ Agregar</button></div><div style="display:flex;flex-direction:column;gap:6px;margin-top:12px">${selList.map(taskCard).join("")||'<div class="empty">Nada este día.</div>'}</div></section>
  ${inboxPanel(tasks.filter(x=>!x.date).sort(sortT))}`;
}
function vPlan(){
  if(st.planMode==="mes")return vPlanMes();
  const mon=addD(monday(today()),st.weekOff*7),sun=addD(mon,6),t=ds(today());
  const tasks=all("task");
  const inbox=tasks.filter(x=>!x.date).sort(sortT);
  const days=[...Array(7)].map((_,i)=>addD(mon,i));
  return `<div class="head"><div><h1>Plan</h1><p>Toda la semana en un lugar. ${CEL.matches?"Toca una tarea para cambiarla de día.":"Arrastra una tarea a otro día."}</p></div>
  <div class="row"><button class="btn sm" id="wPrev" aria-label="Semana anterior">‹</button><b class="sm">${mon.getDate()} ${MES[mon.getMonth()].slice(0,3)} – ${sun.getDate()} ${MES[sun.getMonth()].slice(0,3)}</b><button class="btn sm" id="wNext" aria-label="Semana siguiente">›</button>${st.weekOff?'<button class="btn sm" id="wNow">Hoy</button>':""}${planSeg()}</div></div>
  <div class="scroll" style="padding-bottom:6px"><div class="week">${days.map(d=>{const k=ds(d);const list=tasks.filter(x=>x.date===k).sort(sortT);return`<div class="day${k===t?" today":k<t?" past":""}" data-day="${k}"><h4><span>${DIA[d.getDay()].toUpperCase()}</span><span>${d.getDate()}</span></h4>${list.map(taskCard).join("")}<button class="add" data-add="${k}">＋ Agregar</button></div>`}).join("")}</div></div>
  ${inboxPanel(inbox)}`;
}
const bind={};
bind.inicio=()=>{
  $$("[data-ed]").forEach(b=>b.onclick=e=>{e.preventDefault();taskDlg(get(b.dataset.ed))});
  $$("[data-mk]").forEach(b=>b.onclick=()=>{
    const m=JSON.parse(b.dataset.mk),hacer=()=>{if(m[0]==="task"){const t=get(m[1]);if(t)put({...t,done:!t.done})}else agenda.marcar(m)};
    const era=b.classList.contains("on");hacer();if(!era)toast("Hecho",hacer);
  });
  $$("[data-ct]").forEach(b=>b.onclick=()=>chToggle(b.dataset.ct,b.dataset.k,+b.dataset.i));
  $("#addT").onclick=()=>$("#nuevo").showModal();$$("[data-hab]").forEach(b=>b.onclick=()=>toggleHab(b.dataset.hab,ds(today())));
};
bind.plan=()=>{
  const v=$("#view");bindTasks(v);
  const on=(id,f)=>{const e=$("#"+id);if(e)e.onclick=f};
  on("wPrev",()=>{st.weekOff--;render(true)});on("wNext",()=>{st.weekOff++;render(true)});on("wNow",()=>{st.weekOff=0;render(true)});
  on("mpPrev",()=>{st.monthOff--;render(true)});on("mpNext",()=>{st.monthOff++;render(true)});on("mpNow",()=>{st.monthOff=0;st.selDay=ds(today());render(true)});
  $$("[data-pm]",v).forEach(b=>b.onclick=()=>{st.planMode=b.dataset.pm;try{localStorage.setItem("lp-planmode",st.planMode)}catch(e){}render(true)});
  $$("[data-sel]",v).forEach(b=>b.onclick=()=>{st.selDay=b.dataset.sel;render(true)});
  $$("[data-add]",v).forEach(b=>b.onclick=()=>taskDlg({kind:"task",text:"",date:b.dataset.add,time:"",done:false,color:0}));
  $$(".task",v).forEach(c=>c.addEventListener("dragstart",e=>e.dataTransfer.setData("text/plain",c.dataset.id)));
  $$("[data-day]",v).forEach(z=>{
    z.addEventListener("dragover",e=>{e.preventDefault();z.classList.add("drop")});
    z.addEventListener("dragleave",()=>z.classList.remove("drop"));
    z.addEventListener("drop",e=>{e.preventDefault();z.classList.remove("drop");const t=get(e.dataTransfer.getData("text/plain"));if(t&&t.date!==z.dataset.day)put({...t,date:z.dataset.day})});
  });
};

/* ---------- HÁBITOS ---------- */
function streak(h){let n=0,d=today();if(!(h.days||{})[ds(d)])d=addD(d,-1);while((h.days||{})[ds(d)]){n++;d=addD(d,-1)}return n}
function toggleHab(id,k){const h=get(id);const days={...(h.days||{})};if(days[k])delete days[k];else days[k]=true;put({...h,days})}
function habDlg(h){
  h=h||{kind:"habit",name:"",freq:"diario",why:"",days:{}};
  openDlg(`<h2>${h.id?"Editar hábito":"Nuevo hábito"}</h2><label>Hábito<input name="name" required value="${esc(h.name)}" placeholder="Tomar 2 L de agua"></label>
  <label>Frecuencia<select name="freq">${opt([["diario","Todos los días"],["semana","Algunas veces por semana"]],h.freq)}</select></label>
  <label>Para qué<input name="why" value="${esc(h.why)}" placeholder="Energía estable"></label>`,
  f=>{put({...h,name:f.name.trim(),freq:f.freq,why:f.why.trim()})},h.id?()=>del(h.id):null);
}
function vHabitos(){
  const n=CEL.matches?7:30,end=addD(today(),st.habOff*n),start=addD(end,1-n),t=ds(today());
  const days=[...Array(n)].map((_,i)=>addD(start,i));
  const hs=all("habit").sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));
  const wk=[...Array(6)].map((_,i)=>addD(monday(today()),-7*(5-i)));
  return `<div class="head"><div><h1>Hábitos</h1><p>Marca el día cuando lo hiciste. Un día sin marcar es solo un hueco.</p></div><button class="btn pri" id="addH">＋ Nuevo hábito</button></div>
  <div class="row" style="margin-bottom:10px"><button class="btn sm" id="hPrev" aria-label="Anteriores">‹</button><b class="sm">${start.getDate()} ${MES[start.getMonth()]} – ${end.getDate()} ${MES[end.getMonth()]}</b><button class="btn sm" id="hNext" aria-label="Siguientes"${st.habOff>=0?" disabled":""}>›</button></div>
  <section class="panel">${hs.length?`<div class="scroll"><table class="hg"><thead><tr><th></th>${days.map(d=>`<th class="${ds(d)===t?"today":""}">${d.getDate()}</th>`).join("")}<th></th></tr></thead><tbody>${hs.map(h=>{const c=days.filter(d=>(h.days||{})[ds(d)]).length;return`<tr><td class="n" data-eh="${esc(h.id)}" title="Editar">${esc(h.name)}</td>${days.map(d=>{const k=ds(d),fut=d>today();return`<td><button class="cell${(h.days||{})[k]?" on":""}${fut?" fut":""}" ${fut?"disabled":""} data-h="${esc(h.id)}" data-k="${k}" data-n="${DIA[d.getDay()][0]} ${d.getDate()}" aria-label="${esc(h.name)} ${k}"></button></td>`}).join("")}<td class="c">${c} de ${n} días</td></tr>`}).join("")}</tbody></table></div>`:'<div class="empty">Crea tu primer hábito: agua, pasos, gym, leer antes de dormir…</div>'}</section>
  ${hs.length?`<p class="lbl" style="margin-top:26px">Cómo va · últimas 6 semanas</p><div class="grid g4">${hs.map(h=>{const counts=wk.map(w=>[...Array(7)].filter((_,i)=>(h.days||{})[ds(addD(w,i))]).length);return`<section class="panel"><h3 style="font-size:22px">${esc(h.name)}</h3><div class="row" style="margin:8px 0"><span class="chip">${h.freq==="diario"?"Todos los días":"Algunas veces por semana"}</span></div><div class="mut sm">${esc(h.why)||"&nbsp;"}</div><div class="minibars">${counts.map((c,i)=>`<div><i style="height:${Math.max(4,c/7*100)}%"></i><span>${c}</span></div>`).join("")}</div><p class="sm mut" style="margin:10px 0 0">Racha actual: <b style="color:var(--ink)">${streak(h)}</b></p></section>`}).join("")}</div>`:""}`;
}
bind.habitos=()=>{
  const sc=$("#view .hg")?.parentElement;if(sc){sc.scrollLeft=st.habX??sc.scrollWidth;sc.onscroll=()=>{st.habX=sc.scrollLeft}}
  $("#addH").onclick=()=>habDlg();
  $("#hPrev").onclick=()=>{st.habOff--;render(true)};$("#hNext").onclick=()=>{if(st.habOff<0){st.habOff++;render(true)}};
  $$("[data-h]").forEach(b=>b.onclick=()=>toggleHab(b.dataset.h,b.dataset.k));
  $$("[data-eh]").forEach(b=>b.onclick=()=>habDlg(get(b.dataset.eh)));
};

/* ---------- METAS ---------- */
const AREAS_DEF=["Trabajo","Dinero","Salud","Personas","Hogar","Viajes","Crecimiento"];
function gPct(g){if(g.type==="pasos"){const s=g.steps||[];return s.length?Math.round(s.filter(x=>x.done).length/s.length*100):0}return g.target?Math.min(100,Math.round((+g.current||0)/g.target*100)):0}
function goalDlg(g){
  g=g||{kind:"goal",title:"",area:"Trabajo",due:"",type:"num",target:10,current:0,unit:"",steps:[],why:""};
  openDlg(`<h2>${g.id?"Editar meta":"Nueva meta"}</h2><label>Meta<input name="title" required value="${esc(g.title)}" placeholder="Ahorrar fondo de emergencia"></label>
  <div class="fg"><label>Área<select name="area">${opt(areaNames(),g.area)}</select></label><label>Para cuándo<input type="date" name="due" value="${esc(g.due)}"></label></div>
  <label>Por qué<input name="why" value="${esc(g.why)}"></label>
  <label>Cómo se mide<select name="type" id="gType">${opt([["num","Con un número"],["pasos","Con pasos"]],g.type)}</select></label>
  <div class="fg" id="gNum"><label>Llevo<input type="number" step="any" name="current" value="${esc(g.current)}"></label><label>Objetivo<input type="number" step="any" name="target" value="${esc(g.target)}"></label><label>Unidad<input name="unit" value="${esc(g.unit)}" placeholder="$, km, ventas"></label></div>
  <label id="gSteps">Pasos (uno por línea, empieza con ✓ los hechos)<textarea name="steps" rows="5">${esc((g.steps||[]).map(s=>(s.done?"✓ ":"")+s.t).join("\n"))}</textarea></label>`,
  f=>{const steps=String(f.steps||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>({t:l.replace(/^✓\s*/,""),done:/^✓/.test(l)}));put({...g,title:f.title.trim(),area:f.area,due:f.due,why:f.why.trim(),type:f.type,current:+f.current||0,target:+f.target||0,unit:f.unit.trim(),steps})},g.id?()=>del(g.id):null);
  const sync=()=>{const n=$("#gType").value==="num";$("#gNum").hidden=!n;$("#gSteps").hidden=n};$("#gType").onchange=sync;sync();
}
function vMetas(){
  const gs=all("goal").sort((a,b)=>(a.due||"9").localeCompare(b.due||"9"));
  return `<div class="head"><div><h1>Metas</h1><p>De tres a cinco es suficiente. Los pasos pequeños cuentan.</p></div><button class="btn pri" id="addG">＋ Nueva meta</button></div>
  ${gs.length?`<div class="grid g4">${gs.map(g=>{const p=gPct(g);return`<section class="panel goal" data-g="${esc(g.id)}"><div class="row"><span class="chip o">${esc(g.area)}</span>${g.due?`<span class="chip o">Para ${fShort(g.due)}</span>`:""}</div><h3>${esc(g.title)}</h3><div class="mut sm">${esc(g.why)}</div>
  ${g.type==="pasos"?`<div style="display:flex;flex-direction:column;gap:6px">${(g.steps||[]).map((s,i)=>`<div class="row sm" style="flex-wrap:nowrap"><button class="tick${s.done?" on":""}" data-gs="${esc(g.id)}" data-i="${i}" aria-label="Paso">${s.done?"✓":""}</button><span style="${s.done?"text-decoration:line-through;color:var(--mut)":""}">${esc(s.t)}</span></div>`).join("")}</div>`:`<div class="row"><span class="big num" style="font-size:38px">${esc(+g.current||0)}</span><span class="mut">de ${esc(g.target)} ${esc(g.unit)}</span></div><div class="row"><button class="btn sm" data-gp="${esc(g.id)}" data-d="1">＋1</button><button class="btn sm" data-gp="${esc(g.id)}" data-d="-1">−1</button></div>`}
  <div class="spread sm"><div class="bar" style="flex:1"><i style="width:${p}%"></i></div><b class="num">${p}%</b></div></section>`}).join("")}</div>`:'<div class="panel empty">Sin metas todavía. Empieza con una de negocio, una de dinero y una de salud.</div>'}`;
}
bind.metas=()=>{
  $("#addG").onclick=()=>goalDlg();
  $$("[data-g]").forEach(c=>c.onclick=e=>{if(e.target.closest("button"))return;goalDlg(get(c.dataset.g))});
  $$("[data-gp]").forEach(b=>b.onclick=()=>{const g=get(b.dataset.gp);put({...g,current:(+g.current||0)+(+b.dataset.d)})});
  $$("[data-gs]").forEach(b=>b.onclick=()=>{const g=get(b.dataset.gs);const steps=(g.steps||[]).map((s,i)=>i===+b.dataset.i?{...s,done:!s.done}:s);put({...g,steps})});
};

/* ---------- TU AÑO (rueda de vida) ---------- */
function areas(){const saved=all("area");const names=new Set(saved.map(a=>a.name));const def=AREAS_DEF.filter(n=>!names.has(n)).map(n=>({id:"area-"+n.toLowerCase(),kind:"area",name:n,now:0,matter:0,focus:false,note:"",order:AREAS_DEF.indexOf(n)}));return[...saved,...def].sort((a,b)=>(a.order??99)-(b.order??99))}
function areaNames(){return areas().map(a=>a.name)}
const FACES=["Difícil","Meh","Más o menos","Bien","Genial"],IMP=["Poco","Bastante","Mucho"];
function vYear(){
  const A=areas();if(!st.area||!A.find(a=>a.id===st.area))st.area=A[0].id;
  const sel=A.find(a=>a.id===st.area),n=A.length,cx=260,cy=250,R=170,r0=34;
  const arc=(a0,a1,r)=>{const p=(a,rr)=>[cx+rr*Math.cos(a),cy+rr*Math.sin(a)];const[x0,y0]=p(a0,r),[x1,y1]=p(a1,r),[x2,y2]=p(a1,r0),[x3,y3]=p(a0,r0);const lg=a1-a0>Math.PI?1:0;return`M${x0},${y0}A${r},${r} 0 ${lg} 1 ${x1},${y1}L${x2},${y2}A${r0},${r0} 0 ${lg} 0 ${x3},${y3}Z`};
  const seg=A.map((a,i)=>{const a0=-Math.PI/2+i*2*Math.PI/n+.03,a1=-Math.PI/2+(i+1)*2*Math.PI/n-.03,mid=(a0+a1)/2;const rr=r0+(R-r0)*(a.now||0)/5;const rm=r0+(R-r0)*((a.matter||0)+2)/5+12;const lx=cx+(R+48)*Math.cos(mid),ly=cy+(R+48)*Math.sin(mid);
   return`<g data-area="${esc(a.id)}" style="cursor:pointer"><path d="${arc(a0,a1,R)}" fill="var(--card2)"/>${a.now?`<path d="${arc(a0,a1,rr)}" fill="var(--blue)" stroke="${a.id===st.area?"var(--ink)":"none"}" stroke-width="1.5"/>`:""}${a.matter?`<path d="M${cx+rm*Math.cos(a0)},${cy+rm*Math.sin(a0)}A${rm},${rm} 0 0 1 ${cx+rm*Math.cos(a1)},${cy+rm*Math.sin(a1)}" fill="none" stroke="var(--ink)" stroke-dasharray="3 5" stroke-width="1.5"/>`:""}<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" style="font-weight:${a.id===st.area?700:400}">${a.focus?"★ ":""}${esc(a.name)}</text></g>`}).join("");
  return `<div class="head"><div><h1>Tu año</h1><p>Qué tan bien va cada área y cuánto te importa este año.</p></div><button class="btn" id="addA">＋ Área</button></div>
  <div class="wheelwrap"><section class="panel wheel"><p class="lbl">Rueda de vida</p><svg viewBox="0 0 520 500" role="img" aria-label="Rueda de vida">${seg}</svg><p class="sm mut" style="text-align:center;margin:6px 0 0">Relleno azul: cómo va ahora · línea punteada: cuánto importa · ★ enfoque del año</p></section>
  <section class="panel" style="display:flex;flex-direction:column;gap:14px"><div class="spread"><h2 style="font-size:34px">${esc(sel.name)}</h2><button class="btn sm${sel.focus?" pri":""}" id="aFocus">${sel.focus?"★ Enfoque":"☆ Enfocar"}</button></div>
  <label class="sm mut" style="display:flex;flex-direction:column;gap:4px">Meta del área<input id="aGoal" value="${esc(sel.goal||"")}" placeholder="Una frase de cómo se vería bien" style="padding:10px;border:1px solid var(--line);border-radius:9px;background:var(--card2)"></label>
  <div><p class="sm" style="margin:0 0 6px;font-weight:600">¿Cómo va ahorita?</p><div class="faces">${FACES.map((f,i)=>`<button data-now="${i+1}" class="${sel.now===i+1?"on":""}">${f}</button>`).join("")}</div></div>
  <div><p class="sm" style="margin:0 0 6px;font-weight:600">¿Cuánto importa este año?</p><div class="imp">${IMP.map((f,i)=>`<button data-mat="${i+1}" class="${sel.matter===i+1?"on":""}">${f}</button>`).join("")}</div></div>
  <div><p class="sm" style="margin:0 0 6px;font-weight:600">¿Qué no está funcionando?</p><textarea class="note" id="aNote" placeholder="Escribe con honestidad, nadie más lo ve">${esc(sel.note)}</textarea></div>
  ${sel.custom?'<button class="btn sm danger" id="aDel" style="align-self:flex-start">Quitar área</button>':""}</section></div>`;
}
bind["tu-ano"]=()=>{
  const sel=areas().find(a=>a.id===st.area);
  const save=p=>put({...sel,...p});
  $$("[data-area]").forEach(g=>g.onclick=()=>{st.area=g.dataset.area;render(true)});
  $$("[data-now]").forEach(b=>b.onclick=()=>save({now:+b.dataset.now}));
  $$("[data-mat]").forEach(b=>b.onclick=()=>save({matter:+b.dataset.mat}));
  $("#aFocus").onclick=()=>save({focus:!sel.focus});
  $("#aNote").onchange=e=>save({note:e.target.value});
  $("#aGoal").onchange=e=>save({goal:e.target.value});
  const d=$("#aDel");if(d)d.onclick=()=>{del(sel.id);st.area=null};
  $("#addA").onclick=()=>openDlg(`<h2>Nueva área</h2><label>Nombre<input name="name" required placeholder="Negocio, Fe, Creatividad…"></label>`,f=>{const id="area-"+uid();st.area=id;put({id,kind:"area",name:f.name.trim(),now:0,matter:0,focus:false,note:"",custom:true,order:50})});
};

/* ---------- RETOS ---------- */
const chIdx=(c,k)=>Math.round((pd(k)-pd(c.start))/864e5);
const chOn=(c,k)=>{const i=chIdx(c,k);return i>=0&&i<c.len};
const chItems=(c,k)=>c.mode==="variado"?[c.items[chIdx(c,k)%c.items.length]]:c.items;
const chDone=(c,k)=>((c.done||{})[k]||[]).filter(i=>i<chItems(c,k).length);
const chFull=(c,k)=>chDone(c,k).length>=chItems(c,k).length;
function chToggle(id,k,i){const c=get(id);const done={...(c.done||{})};const a=new Set(done[k]||[]);a.has(i)?a.delete(i):a.add(i);if(a.size)done[k]=[...a];else delete done[k];put({...c,done})}
function chDlg(c){
  c=c||{kind:"challenge",name:"",len:30,start:ds(today()),mode:"diario",items:[],done:{}};
  openDlg(`<h2>${c.id?"Editar reto":"Nuevo reto"}</h2><label>Nombre<input name="name" required value="${esc(c.name)}" placeholder="75 días soft reset"></label>
  <div class="fg"><label>Duración<select name="len">${opt([[7,"7 días"],[14,"14 días"],[21,"21 días"],[30,"30 días"],[75,"75 días"]],c.len)}</select></label><label>Empieza<input type="date" name="start" required value="${esc(c.start)}"></label></div>
  <label>Tipo<select name="mode" id="cMode">${opt([["diario","Lo mismo cada día (checklist)"],["variado","Una actividad distinta cada día"]],c.mode)}</select></label>
  <label><span id="cHint"></span><textarea name="items" rows="7">${esc((c.items||[]).join("\n"))}</textarea></label>`,
  f=>{const items=String(f.items).split("\n").map(s=>s.trim()).filter(Boolean);if(!items.length){toast("Agrega al menos una actividad");return false}put({...c,name:f.name.trim(),len:+f.len,start:f.start,mode:f.mode,items})},c.id?()=>del(c.id):null);
  const sync=()=>{$("#cHint").textContent=$("#cMode").value==="diario"?"Actividades de cada día (una por línea)":"Actividad de cada día en orden (una por línea; si son menos que los días, se repiten)"};$("#cMode").onchange=sync;sync();
}
function vRetos(){
  const t=today(),tk=ds(t),allC=all("challenge").sort((a,b)=>a.start.localeCompare(b.start));
  if(st.chSel!=="all"&&!get(st.chSel))st.chSel="all";
  const cs=st.chSel==="all"?allC:allC.filter(c=>c.id===st.chSel);
  const mon=monday(t),wk=[...Array(7)].map((_,i)=>addD(mon,i));
  const dayTot=k=>cs.filter(c=>chOn(c,k)).reduce((s,c)=>[s[0]+chDone(c,k).length,s[1]+chItems(c,k).length],[0,0]);
  const base=new Date(t.getFullYear(),t.getMonth(),1),last=new Date(t.getFullYear(),t.getMonth()+1,0),start=monday(base);
  const mdays=[...Array(Math.ceil((Math.round((last-start)/864e5)+1)/7)*7)].map((_,i)=>addD(start,i));
  const todayList=cs.filter(c=>chOn(c,tk));
  return `<div class="head"><div><h1>Retos</h1><p>Algo pequeño cada día, por una semana o un mes.</p></div><button class="btn pri" id="addC">＋ Nuevo reto</button></div>
  ${allC.length?`<div class="row" style="margin-bottom:16px"><button class="btn sm${st.chSel==="all"?" pri":""}" data-cs="all">Todos</button>${allC.map(c=>`<button class="btn sm${st.chSel===c.id?" pri":""}" data-cs="${esc(c.id)}">${esc(c.name)}</button>`).join("")}</div>
  <div class="grid g2">
   <section class="panel"><p class="lbl">Hoy · ${t.getDate()} ${MES[t.getMonth()].slice(0,3)}</p>${todayList.length?`<div class="list">${todayList.map(c=>chItems(c,tk).map((it,i)=>{const on=chDone(c,tk).includes(i);return`<div class="it"><button class="tick${on?" on":""}" data-ct="${esc(c.id)}" data-k="${tk}" data-i="${i}" aria-label="Hecho">${on?"✓":""}</button><div class="m"><div style="${on?"text-decoration:line-through;color:var(--mut)":""}">${esc(it)}</div><div class="mut sm">${esc(c.name)} · día ${chIdx(c,tk)+1} de ${c.len}</div></div></div>`}).join("")).join("")}</div>`:'<div class="empty">Ningún reto activo hoy.</div>'}</section>
   <section class="panel"><p class="lbl">Esta semana</p><div class="vbars">${wk.map(d=>{const k=ds(d),[a,b]=dayTot(k);return`<div class="${k===tk?"cur":""}"><span class="num">${b?a+"/"+b:"–"}</span><i style="height:${b?Math.max(4,a/b*100):3}%;${b&&a===b?"background:var(--dark);border-color:var(--dark)":""}"></i><span>${DIA[d.getDay()]}</span></div>`}).join("")}</div></section>
  </div>
  <div class="grid g2" style="margin-top:14px">${cs.map(c=>{const el=Math.min(c.len,Math.max(0,chIdx(c,tk)+1));const full=[...Array(el)].filter((_,i)=>chFull(c,ds(addD(pd(c.start),i)))).length;return`<section class="panel"><div class="spread"><h3 style="font-size:24px">${esc(c.name)}</h3><button class="btn sm ghost" data-ce="${esc(c.id)}">Editar</button></div><p class="mut sm" style="margin:4px 0 12px">${chIdx(c,tk)<0?"Empieza el "+fShort(c.start):chIdx(c,tk)>=c.len?"Terminado":"Día "+(chIdx(c,tk)+1)+" de "+c.len} · ${full} días completos</p>
   <div class="strip">${wk.map(d=>{const k=ds(d);if(!chOn(c,k))return`<div class="sd off"><b>${DIA[d.getDay()][0]}</b><span>–</span></div>`;const a=chDone(c,k).length,b=chItems(c,k).length;return`<div class="sd${a>=b?" full":a?" part":""}"><b>${DIA[d.getDay()][0]}</b><span>${a}/${b}</span></div>`}).join("")}</div>
   <div class="spread sm" style="margin-top:12px"><div class="bar" style="flex:1"><i style="width:${Math.round(el/c.len*100)}%"></i></div><span class="num">${Math.round(el/c.len*100)}%</span></div></section>`}).join("")}</div>
  <p class="lbl" style="margin-top:26px">${MES[t.getMonth()]} ${t.getFullYear()}</p>
  <section class="panel" style="padding:10px"><div class="month"><div class="mh">Lun</div><div class="mh">Mar</div><div class="mh">Mié</div><div class="mh">Jue</div><div class="mh">Vie</div><div class="mh">Sáb</div><div class="mh">Dom</div>
  ${mdays.map(d=>{const k=ds(d),out=d.getMonth()!==t.getMonth();return`<div class="mday${out?" out":""}${k===tk?" today":""}" style="cursor:default"><span class="dn">${d.getDate()}</span><span class="mts">${cs.filter(c=>chOn(c,k)).map(c=>{const a=chDone(c,k).length,b=chItems(c,k).length;return`<span class="mt c1${a>=b?" done":""}">${esc(c.mode==="variado"?chItems(c,k)[0]:c.name)}${c.mode==="variado"?"":" "+a+"/"+b}</span>`}).join("")}</span></div>`}).join("")}</div></section>`
  :'<section class="panel empty">Crea tu primer reto: 30 días de glow up, 75 días soft reset, una semana sin gastar…</section>'}`;
}
bind.retos=()=>{
  $("#addC").onclick=()=>chDlg();
  $$("[data-cs]").forEach(b=>b.onclick=()=>{st.chSel=b.dataset.cs;render(true)});
  $$("[data-ct]").forEach(b=>b.onclick=()=>chToggle(b.dataset.ct,b.dataset.k,+b.dataset.i));
  $$("[data-ce]").forEach(b=>b.onclick=()=>chDlg(get(b.dataset.ce)));
};

/* ---------- COMIDAS ---------- */
const SLOTS=[["des","Desayuno"],["com","Comida"],["cen","Cena"]];
const TAGS={"":"","sobras":"Sobras","fuera":"Comer fuera"};
const recipeOf=name=>all("recipe").find(r=>r.name.trim().toLowerCase()===String(name||"").trim().toLowerCase());
function mealDlg(date,slot){
  const id="meal-"+date+"-"+slot,m=get(id)||{id,kind:"meal",date,slot,name:"",tag:""};
  openDlg(`<h2>${SLOTS.find(s=>s[0]===slot)[1]} · ${fShort(date)}</h2><label>Qué vas a comer<input name="name" list="recList" required value="${esc(m.name)}" placeholder="Sopa de lentejas"></label><datalist id="recList">${all("recipe").map(r=>`<option value="${esc(r.name)}">`).join("")}</datalist>
  <label>Etiqueta<select name="tag">${opt(Object.entries(TAGS).map(([k,v])=>[k,v||"Ninguna"]),m.tag)}</select></label>`,
  f=>{put({...m,name:f.name.trim(),tag:f.tag})},get(id)?()=>del(id):null);
}
function recDlg(r){
  r=r||{kind:"recipe",name:"",mins:"",ingredients:[]};
  openDlg(`<h2>${r.id?"Editar receta":"Nueva receta"}</h2><div class="fg"><label>Nombre<input name="name" required value="${esc(r.name)}"></label><label>Minutos<input type="number" min="0" name="mins" value="${esc(r.mins)}"></label></div>
  <label>Ingredientes (uno por línea, con cantidad)<textarea name="ing" rows="7" placeholder="250 g lentejas&#10;1 cebolla&#10;2 jitomates">${esc((r.ingredients||[]).join("\n"))}</textarea></label>`,
  f=>{put({...r,name:f.name.trim(),mins:+f.mins||0,ingredients:String(f.ing).split("\n").map(s=>s.trim()).filter(Boolean)})},r.id?()=>del(r.id):null);
}
function vComidas(){
  const t=today(),tk=ds(t),mon=addD(monday(t),st.mealOff*7),days=[...Array(7)].map((_,i)=>addD(mon,i)),sun=days[6];
  const meal=(k,s)=>get("meal-"+k+"-"+s);
  const tonight=meal(tk,"cen"),tr=tonight&&recipeOf(tonight.name);
  const groc=all("groc").sort((a,b)=>(a.done-b.done)||(a.createdAt||0)-(b.createdAt||0)),gd=groc.filter(g=>g.done).length;
  const recs=all("recipe").sort((a,b)=>a.name.localeCompare(b.name));
  return `<div class="head"><div><h1>Comidas</h1><p>Planea unas comidas y la lista del súper se arma sola.</p></div>
  <div class="row"><button class="btn sm" id="fPrev" aria-label="Semana anterior">‹</button><b class="sm">${mon.getDate()} ${MES[mon.getMonth()].slice(0,3)} – ${sun.getDate()} ${MES[sun.getMonth()].slice(0,3)}</b><button class="btn sm" id="fNext" aria-label="Semana siguiente">›</button>${st.mealOff?'<button class="btn sm" id="fNow">Hoy</button>':""}</div></div>
  <section class="panel scroll" style="padding:10px"><div class="meals">${days.map((d,i)=>`<div class="mh${ds(d)===tk?" tdy":""}" style="--d:${i+2};--s:1">${DIA[d.getDay()]} ${d.getDate()}</div>`).join("")}
  ${SLOTS.map(([s,l],j)=>`<div class="ml" style="--d:1;--s:${j+2}">${l}</div>${days.map((d,i)=>{const k=ds(d),m=meal(k,s),pos=`style="--d:${i+2};--s:${j+2}"`;return m?`<button class="mc c${{des:1,com:2,cen:3}[s]}" ${pos} data-meal="${k}|${s}">${esc(m.name)}${m.tag?`<span class="chip o" style="margin-top:4px">${esc(TAGS[m.tag])}</span>`:""}</button>`:`<button class="mc empty-c" ${pos} data-meal="${k}|${s}" aria-label="Agregar ${l} ${d.getDate()}">＋</button>`}).join("")}`).join("")}</div></section>
  <div class="grid g2" style="margin-top:14px">
   <section class="panel"><p class="lbl">Hoy en la noche</p>${tonight?`<h3 style="font-size:28px">${esc(tonight.name)}</h3><p class="mut sm" style="margin:6px 0">${tonight.tag?esc(TAGS[tonight.tag]):"Cena"}${tr&&tr.mins?" · "+tr.mins+" min":""}</p>${tr?`<div class="sm">${tr.ingredients.map(esc).join(" · ")}</div>`:""}`:'<div class="empty">Sin cena planeada. Toca un espacio de la tabla.</div>'}</section>
   <section class="panel"><div class="spread"><p class="lbl" style="margin:0">Lista del súper · ${gd} de ${groc.length}</p><div class="row"><button class="btn sm" id="gAuto">Llenar con la semana</button>${gd?'<button class="btn sm ghost" id="gClear">Quitar comprados</button>':""}</div></div>
    <div class="list" style="margin-top:6px">${groc.map(g=>`<div class="it"><button class="tick${g.done?" on":""}" data-gt="${esc(g.id)}" aria-label="Comprado">${g.done?"✓":""}</button><div class="m" style="${g.done?"text-decoration:line-through;color:var(--mut)":""}">${esc(g.name)}</div><button class="btn sm ghost" data-gx="${esc(g.id)}" aria-label="Quitar">×</button></div>`).join("")||'<div class="empty">Vacía. Agrega cosas o llénala con las recetas de la semana.</div>'}</div>
    <form class="row" id="fGroc" style="margin-top:10px;flex-wrap:nowrap"><input name="n" placeholder="Agregar algo" class="inl" autocomplete="off"><button class="btn sm">＋</button></form></section>
  </div>
  <section class="panel" style="margin-top:14px"><div class="spread"><p class="lbl" style="margin:0">Recetas · ${recs.length}</p><button class="btn sm" id="addR">＋ Receta</button></div><div class="grid g4" style="margin-top:12px">${recs.map(r=>`<button class="mc" style="text-align:left;min-height:0;padding:12px" data-rec="${esc(r.id)}"><b>${esc(r.name)}</b><span class="mut sm">${r.mins?r.mins+" min · ":""}${r.ingredients.length} ingredientes</span></button>`).join("")||'<div class="empty">Guarda tus recetas con ingredientes para que la lista se arme sola.</div>'}</div></section>`;
}
bind.comidas=()=>{
  const on=(id,f)=>{const e=$("#"+id);if(e)e.onclick=f};
  on("fPrev",()=>{st.mealOff--;render(true)});on("fNext",()=>{st.mealOff++;render(true)});on("fNow",()=>{st.mealOff=0;render(true)});
  on("addR",()=>recDlg());
  $$("[data-meal]").forEach(b=>b.onclick=()=>{const[k,s]=b.dataset.meal.split("|");mealDlg(k,s)});
  $$("[data-rec]").forEach(b=>b.onclick=()=>recDlg(get(b.dataset.rec)));
  $$("[data-gt]").forEach(b=>b.onclick=()=>{const g=get(b.dataset.gt);put({...g,done:!g.done})});
  $$("[data-gx]").forEach(b=>b.onclick=()=>del(b.dataset.gx));
  on("gClear",()=>all("groc").filter(g=>g.done).forEach(g=>del(g.id)));
  on("gAuto",()=>{
    const mon=addD(monday(today()),st.mealOff*7),have=new Set(all("groc").filter(g=>!g.done).map(g=>g.name.toLowerCase()));let n=0;
    for(let i=0;i<7;i++)SLOTS.forEach(([s])=>{const m=get("meal-"+ds(addD(mon,i))+"-"+s);if(!m||m.tag)return;const r=recipeOf(m.name);if(!r)return;r.ingredients.forEach(x=>{if(!have.has(x.toLowerCase())){have.add(x.toLowerCase());put({kind:"groc",name:x,done:false});n++}})});
    toast(n?`Se agregaron ${n} ingredientes`:"No hay ingredientes nuevos (las comidas deben coincidir con una receta)");
  });
  $("#fGroc").onsubmit=e=>{e.preventDefault();const v=e.target.n.value.trim();if(!v)return;put({kind:"groc",name:v,done:false});render(true);$("#fGroc input").focus()};
};

/* ---------- VIAJES ---------- */
const TCATS=["Hospedaje","Transporte","Comida","Diversión","Otros"],PCATS=["Ropa","Higiene","Documentos","Tecnología","Otros"];
function tripDlg(tr){
  tr=tr||{kind:"trip",name:"",place:"",start:ds(today()),end:ds(addD(today(),3)),out:"",back:"",stay:"",budgets:{},spends:[],todos:[],pack:[]};
  openDlg(`<h2>${tr.id?"Editar viaje":"Nuevo viaje"}</h2><div class="fg"><label>Nombre<input name="name" required value="${esc(tr.name)}" placeholder="Fin de semana en CDMX"></label><label>Lugar<input name="place" value="${esc(tr.place)}"></label></div>
  <div class="fg"><label>Salida<input type="date" name="start" required value="${esc(tr.start)}"></label><label>Regreso<input type="date" name="end" required value="${esc(tr.end)}"></label></div>
  <div class="fg"><label>Ida (hora · vuelo/bus)<input name="out" value="${esc(tr.out)}" placeholder="10:20 · Y4 123"></label><label>Regreso (hora · vuelo/bus)<input name="back" value="${esc(tr.back)}"></label></div>
  <label>Hospedaje<input name="stay" value="${esc(tr.stay)}" placeholder="Airbnb Roma Norte · check-in 15:00"></label>
  <p class="sm" style="margin:4px 0 0;font-weight:600">Presupuesto por categoría (MXN)</p><div class="fg">${TCATS.map(c=>`<label>${c}<input type="number" min="0" step="1" name="b_${c}" value="${esc((tr.budgets||{})[c]||"")}"></label>`).join("")}</div>`,
  f=>{if(f.end<f.start){toast("El regreso no puede ser antes de la salida");return false}const budgets={};TCATS.forEach(c=>{if(+f["b_"+c])budgets[c]=+f["b_"+c]});st.trip=tr.id||null;put({...tr,name:f.name.trim(),place:f.place.trim(),start:f.start,end:f.end,out:f.out.trim(),back:f.back.trim(),stay:f.stay.trim(),budgets}).then(o=>{st.trip=o.id;render(true)})},tr.id?()=>{del(tr.id);st.trip=null}:null);
}
function vViajes(){
  const t=today(),ts=all("trip").sort((a,b)=>a.start.localeCompare(b.start));
  if(!ts.length)return `<div class="head"><div><h1>Viajes</h1><p>Tus viajes, a dónde te gustaría ir y dónde ya estuviste.</p></div><button class="btn pri" id="addTr">＋ Nuevo viaje</button></div><section class="panel empty">Agrega tu próximo viaje con fechas, presupuesto, pendientes y maleta.</section>`;
  if(!st.trip||!get(st.trip))st.trip=(ts.find(x=>x.end>=ds(t))||ts[ts.length-1]).id;
  const tr=get(st.trip),s=pd(tr.start),e=pd(tr.end),nights=Math.round((e-s)/864e5),dl=Math.round((s-t)/864e5);
  const status=dl>0?[dl,dl===1?"día para irte":"días para irte"]:e>=t?["Ya","estás de viaje"]:["✓","viaje terminado"];
  const spends=tr.spends||[],spent=spends.reduce((a,x)=>a+(+x.amount||0),0),bud=Object.values(tr.budgets||{}).reduce((a,x)=>a+x,0);
  const byCat=c=>spends.filter(x=>x.cat===c).reduce((a,x)=>a+(+x.amount||0),0);
  const todos=tr.todos||[],pack=tr.pack||[],packed=pack.filter(p=>p.done).length,toBuy=pack.filter(p=>p.buy&&!p.done).length;
  const fd=d=>DIAL[d.getDay()].slice(0,3)+" "+d.getDate()+" "+MES[d.getMonth()].slice(0,3);
  return `<div class="head"><div><h1>Viajes</h1><p>Tus viajes, a dónde te gustaría ir y dónde ya estuviste.</p></div><button class="btn pri" id="addTr">＋ Nuevo viaje</button></div>
  ${ts.length>1?`<div class="row" style="margin-bottom:16px">${ts.map(x=>`<button class="btn sm${x.id===tr.id?" pri":""}" data-trip="${esc(x.id)}">${esc(x.name)}</button>`).join("")}</div>`:""}
  <div class="grid g2">
   <section class="tripcard"><div class="spread" style="align-items:flex-start"><div><p class="lbl" style="color:#b9ab9d">${dl>0?"Próximo":"Viaje"}</p><h2 style="font-size:40px">${esc(tr.name)}</h2><p style="margin:6px 0 0;color:#d6cabe">${esc(tr.place)}${tr.place?" · ":""}${fd(s)} – ${fd(e)} · ${nights} ${nights===1?"noche":"noches"}</p></div><div style="text-align:right"><div class="big">${status[0]}</div><div class="sm" style="color:#b9ab9d">${status[1]}</div></div></div>
    <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:18px">${tr.out?`<div class="tbox"><span>IDA</span><b>${esc(tr.out)}</b><small>${fd(s)}</small></div>`:""}${tr.back?`<div class="tbox"><span>REGRESO</span><b>${esc(tr.back)}</b><small>${fd(e)}</small></div>`:""}</div>
    ${tr.stay?`<p class="sm" style="margin:14px 0 0;color:#d6cabe">Hospedaje: ${esc(tr.stay)}</p>`:""}
    <button class="btn sm" id="edTr" style="margin-top:16px;background:#faf9f7;color:#1f1713;border:0">Editar viaje</button></section>
   <section class="panel"><div class="spread"><p class="lbl" style="margin:0">Presupuesto</p><span class="mut sm">${money(spent)} gastado de ${money(bud)}</span></div><div class="big num" style="margin-top:10px;color:${bud-spent<0?"var(--bad)":"inherit"}">${money(bud-spent)}</div><p class="mut sm" style="margin:4px 0 14px">te quedan para el viaje</p>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:12px">${TCATS.map(c=>{const b=(tr.budgets||{})[c]||0,sp=byCat(c);if(!b&&!sp)return"";return`<div><div class="spread sm"><span>${c}</span><span class="chip${b-sp<0?"":" o"}" style="${b-sp<0?"background:var(--warn);color:#fff":""}">${b-sp<0?money(sp-b)+" de más":money(b-sp)+" libre"}</span></div><div class="bar" style="margin-top:6px"><i class="${sp>b?"over":""}" style="width:${b?Math.min(100,sp/b*100):100}%"></i></div></div>`}).join("")||'<div class="empty">Pon presupuesto por categoría en "Editar viaje".</div>'}</div></section>
  </div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));margin-top:14px">
   <section class="panel"><p class="lbl">Gastos · ${money(spent)}</p><div class="list">${spends.map((x,i)=>`<div class="it"><div class="m"><div>${esc(x.what)}</div><div class="mut sm">${esc(x.cat)}</div></div><b class="num">${money(x.amount)}</b><button class="btn sm ghost" data-tx="sp|${i}" aria-label="Quitar">×</button></div>`).join("")||'<div class="empty">Vuelos, depósito, boletos…</div>'}</div>
    <form id="fSp" style="display:grid;grid-template-columns:minmax(0,1fr) 90px;gap:6px;margin-top:10px"><input name="w" placeholder="Concepto" class="inl" required autocomplete="off"><input name="a" type="number" step="0.01" min="0" placeholder="$" class="inl" required inputmode="decimal"><select name="c" class="inl">${opt(TCATS)}</select><button class="btn sm">＋</button></form></section>
   <section class="panel"><p class="lbl">Pendientes · ${todos.filter(x=>!x.done).length}</p><div class="list">${todos.map((x,i)=>`<div class="it"><button class="tick${x.done?" on":""}" data-tt="td|${i}" aria-label="Hecho">${x.done?"✓":""}</button><div class="m" style="${x.done?"text-decoration:line-through;color:var(--mut)":""}">${esc(x.t)}</div><button class="btn sm ghost" data-tx="td|${i}" aria-label="Quitar">×</button></div>`).join("")||'<div class="empty">Reservar tour, bajar mapas, cambiar dinero…</div>'}</div>
    <form id="fTd" class="row" style="margin-top:10px;flex-wrap:nowrap"><input name="t" placeholder="Agregar pendiente" class="inl" required autocomplete="off"><button class="btn sm">＋</button></form></section>
   <section class="panel"><p class="lbl">Maleta · ${packed} de ${pack.length}${toBuy?` · ${toBuy} por comprar`:""}</p>${PCATS.map(c=>{const items=pack.map((p,i)=>[p,i]).filter(([p])=>p.cat===c);if(!items.length)return"";return`<p class="sm" style="margin:10px 0 2px;font-weight:600">${c} <span class="mut">${items.filter(([p])=>p.done).length}/${items.length}</span></p><div class="list">${items.map(([p,i])=>`<div class="it" style="padding:6px 0"><button class="tick${p.done?" on":""}" data-tt="pk|${i}" aria-label="Empacado">${p.done?"✓":""}</button><div class="m sm" style="${p.done?"text-decoration:line-through;color:var(--mut)":""}">${esc(p.t)}</div><button class="chip${p.buy?"":" o"}" data-tb="${i}" style="border:0;cursor:pointer">${p.buy?"Comprar":"Tengo"}</button><button class="btn sm ghost" data-tx="pk|${i}" aria-label="Quitar">×</button></div>`).join("")}</div>`}).join("")||'<div class="empty">Agrega lo que vas a llevar.</div>'}
    <form id="fPk" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;margin-top:10px"><input name="t" placeholder="Agregar a la maleta" class="inl" required autocomplete="off" style="grid-column:1/-1"><select name="c" class="inl">${opt(PCATS)}</select><button class="btn sm">＋</button></form></section>
  </div>`;
}
bind.viajes=()=>{
  $("#addTr").onclick=()=>tripDlg();
  const tr=get(st.trip);if(!tr)return;
  const K={sp:"spends",td:"todos",pk:"pack"};
  const upd=(key,fn,form)=>{const a=[...(tr[key]||[])];fn(a);put({...tr,[key]:a});render(true);if(form)$("#"+form+" input").focus()};
  $("#edTr").onclick=()=>tripDlg(tr);
  $$("[data-trip]").forEach(b=>b.onclick=()=>{st.trip=b.dataset.trip;render(true)});
  $$("[data-tx]").forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.tx.split("|");upd(K[k],a=>a.splice(+i,1))});
  $$("[data-tt]").forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.tt.split("|");upd(K[k],a=>a[+i]={...a[+i],done:!a[+i].done})});
  $$("[data-tb]").forEach(b=>b.onclick=()=>upd("pack",a=>a[+b.dataset.tb]={...a[+b.dataset.tb],buy:!a[+b.dataset.tb].buy}));
  $("#fSp").onsubmit=e=>{e.preventDefault();const f=e.target;upd("spends",a=>a.push({what:f.w.value.trim(),amount:+f.a.value||0,cat:f.c.value}),"fSp")};
  $("#fTd").onsubmit=e=>{e.preventDefault();upd("todos",a=>a.push({t:e.target.t.value.trim(),done:false}),"fTd")};
  $("#fPk").onsubmit=e=>{e.preventDefault();const f=e.target;upd("pack",a=>a.push({t:f.t.value.trim(),cat:f.c.value,done:false,buy:false}),"fPk")};
};

/* ---------- tema: automático, claro u oscuro, para todo el planner (se elige en Agenda → Ajustes) ---------- */
function setTheme(t){
  if(!["claro","oscuro"].includes(t))t="auto";
  const en={claro:"light",oscuro:"dark"}[t];
  [document.documentElement,$("#dinero")].forEach(e=>en?e.setAttribute("data-theme",en):e.removeAttribute("data-theme"));
  $("#agenda").setAttribute("data-theme",t);try{localStorage.setItem("oficina.tema",t)}catch(e){}
}
{let t="auto";try{t=localStorage.getItem("oficina.tema")||t}catch(e){}setTheme(t)}

/* ---------- atajos del ícono (manifest): ?nuevo=tarea | gasto | actividad | pendiente | personal | cumple ---------- */
let atajo=new URLSearchParams(location.search).get("nuevo");
function abrirAtajo(){
  if(!atajo)return;
  const listo={gasto:()=>dinero.summary(),tarea:()=>S.loaded}[atajo]||(()=>agenda.listo());
  if(!listo())return setTimeout(abrirAtajo,300);
  const q=atajo;atajo=null;history.replaceState(null,"",location.pathname+location.hash);agregar(q);
}
// Abre el formulario en su sección. Se usa en los atajos y en el botón ＋ de Inicio.
function agregar(q){
  if(q==="tarea")return taskDlg();
  history.pushState(null,"",location.pathname+"#"+(q==="gasto"?"dinero":q==="actividad"?"agenda":q==="cumple"?"agenda-cumples":"agenda-pendientes"));route();
  if(q==="gasto")dinero.newExpense();else agenda.nuevo(q);
}

/* ---------- menú del celular ---------- */
$("#tbAdd").onclick=()=>{if(view==="dinero")return dinero.newExpense();if(view==="agenda")return agenda.add();if(!S.loaded)return;
  const f={habitos:habDlg,metas:goalDlg,retos:chDlg,viajes:tripDlg}[view];if(f)f();else if(view!=="plan")$("#nuevo").showModal();else taskDlg(view==="plan"&&st.planMode==="mes"?{kind:"task",text:"",date:st.selDay,time:"",done:false,color:0}:undefined)};
$("#nuevo").onclick=e=>{const b=e.target.closest("[data-n]");if(b||e.target.id==="nuevo"||e.target.closest("[data-x]"))$("#nuevo").close();if(b)agregar(b.dataset.n)};
$("#tbMore").onclick=()=>$("#more").showModal();
$("#moreX").onclick=()=>$("#more").close();
$("#more").onclick=e=>{if(e.target.id==="more"||e.target.closest("nav a"))$("#more").close()};

/* ---------- entrar con Google ---------- */
const IS_APP=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const IS_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const mustMove=ON_GH&&IS_IOS&&IS_APP;
function authErr(e){
  const c=(e&&e.code)||"";if(c==="auth/popup-closed-by-user"||c==="auth/cancelled-popup-request")return;
  console.error(e);const el=$("#siErr");el.hidden=false;
  el.textContent=c==="auth/unauthorized-domain"?"Falta autorizar este sitio en Firebase → Authentication → Settings → Authorized domains: "+location.hostname
    :c==="auth/network-request-failed"?"Sin internet. Vuelve a intentar.":"No se pudo iniciar sesión"+(c?" ("+c.replace("auth/","")+")":"")+".";
}
function showSignin(msg,btn=true){$("#shell").hidden=true;$("#signin").hidden=false;$("#siMsg").textContent=msg;$("#siBtn").hidden=!btn}
$("#siBtn").onclick=async()=>{
  $("#siErr").hidden=true;
  const p=new fb.U.GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});
  const redirect=()=>fb.U.signInWithRedirect(fb.auth,p).catch(authErr);
  // En la app de inicio del iPhone la ventanita de Google no regresa a la app: se va a Google y se vuelve.
  if(IS_IOS&&IS_APP)return redirect();
  try{await fb.U.signInWithPopup(fb.auth,p)}catch(e){if(e&&e.code==="auth/popup-blocked")redirect();else authErr(e)}
};
$$("[data-out]").forEach(b=>b.onclick=()=>{if($("#more").open)$("#more").close();fb.U.signOut(fb.auth)});

route();
loadFirebase().then(()=>{
  fb.U.getRedirectResult(fb.auth).catch(authErr);
  fb.U.onAuthStateChanged(fb.auth,user=>{
    unsubs.forEach(f=>f());unsubs=[];dinero.stop();agenda.stop();if(dlg.open)dlg.close();
    Object.assign(S,{items:new Map(),loaded:false,uid:user?user.uid:null});
    if(!user){
      $("#view").innerHTML="";
      if(mustMove)showSignin("En la app del iPhone, Google no deja entrar desde esta dirección. Abre en Safari "+HOME+" y desde ahí agrégala a inicio.",false);
      else showSignin("Tu plan, hábitos, metas, dinero, comidas y viajes en un solo lugar. Usa la misma cuenta que en Mi Cartera y Mi Agenda.");
      return;
    }
    $$("[data-mail]").forEach(e=>e.textContent=user.email||"");
    $("#signin").hidden=true;$("#shell").hidden=false;listen();const inicio=()=>{if(view==="inicio")render()};dinero.start(fb,user,inicio);agenda.start(fb,user,{change:inicio,theme:setTheme});render(true);abrirAtajo();
  });
}).catch(e=>{console.error(e);showSignin("No se pudo conectar. Revisa tu internet y recarga la página.",false)});
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
