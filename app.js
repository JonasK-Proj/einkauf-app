{
const LS='einkauf-sync-v1';
const CFG=window.EINKAUF_CONFIG||{};
const SECTIONS=['Obst & Gemüse','Brot & Backwaren','Nudeln, Reis & Trockenwaren','Konserven, Soßen & Gewürze','Fleisch & Wurst','Fisch','Kühlregal (Milch, Käse, Eier)','Tiefkühl','Getränke','Drogerie & Haushalt','Sonstiges'];
const KW={
 'Tiefkühl':['tk','tiefkühl','pommes','eis','schlemmerfilet','nuggets','fischstäbchen','blattspinat','rahmspinat','erbsen','kroketten'],
 'Konserven, Soßen & Gewürze':['passiert','tomatenmark','dose','brühe','fond','currypaste','kokosmilch','ketchup','senf','mayo','remoulade','soße','sauce','essig','öl','salz','pfeffer','paprikapulver','gewürz','oregano','zimt','mais','ananas','kidney','honig','sojasoße','pesto'],
 'Fisch':['lachs','garnele','fisch','thunfisch','shrimp'],
 'Fleisch & Wurst':['hähnchen','chicken','hack','schinken','speck','wurst','fleisch','rind','schwein','salami','geschnetzel','pute','maultasche','frikadelle','patty','bacon'],
 'Kühlregal (Milch, Käse, Eier)':['milch','sahne','butter','käse','parmesan','mozzarella','gouda','quark','joghurt','schmand','crème','creme','frischkäse','ei','eier','gnocchi','tortellini','spätzle','flammkuchenteig','pizzateig','blätterteig'],
 'Brot & Backwaren':['brot','toast','baguette','brötchen','wrap','tortilla','bun','buns'],
 'Nudeln, Reis & Trockenwaren':['nudel','penne','spaghetti','fusilli','reis','lasagne','mehl','zucker','haferflocken','paniermehl','semmelbrösel','backpulver'],
 'Obst & Gemüse':['tomate','gurke','paprika','zucchini','pilz','champignon','zwiebel','knoblauch','karotte','möhre','salat','spinat','kartoffel','spargel','apfel','banane','zitrone','limette','mango','lauch','petersilie','dill','basilikum','schnittlauch','kräuter','avocado','brokkoli','ingwer','sellerie','radieschen','obst','gemüse'],
 'Getränke':['wasser','saft','cola','bier','wein','sprudel'],
 'Drogerie & Haushalt':['klopapier','toilettenpapier','spülmittel','zahnpasta','shampoo','müllbeutel','küchenrolle','duschgel','waschmittel','tabs']
};
const CATS={
 'Reis':['Geschnetzeltes','Reis mit Pilz-Sahne-Soße','Reis mit Zucchini-Sahne-Soße','Curry / Mangocurry','Butter Chicken','Reis mit Hähnchen und Tomaten-Sahne-Soße','Reis mit Hackfleisch-Paprika','Hackfleischbällchen in Tomatensoße','Fried Rice'],
 'Nudeln':['Bolognese','Schinken-Sahne-Soße','One Pot mit Hackfleisch','Nudel-Schinken-Gratin','Nudelauflauf','Penne Lachs/Garnelen-Spinat-Sahne-Soße','Schinkennudeln','Käsespätzle'],
 'Kartoffeln':['Kartoffelsalat','Bratkartoffeln','Kartoffelstampf','Loaded Pommes','Gnocchi mit grünem Spargel & Speck in Sahnesoße','Gnocchi Pomodoro'],
 'Eintopf':['Suppenlasagne','Hühnersuppe','Tortellini-Suppe'],
 'Salat':['Feldsalat mit Parmesan, Ei & Maultaschen','Gurkensalat mit Maultaschen/Gnocchi','Glas-Nudelsalat','Karottensalat','Gurkensalat'],
 'Fisch':['Fischburger','Schlemmerfilet','Lachs in Dill-Sahne-Soße'],
 'Fleisch':['Burger','Frikadellen','Marry Me Chicken','Chicken Nuggets'],
 'Schnelles Essen':['Toast Hawaii','Bastelpizza','Flammkuchen','Baguette','Ofenkäse','Maultaschen à la Musiala','Wraps']
};
const PANTRY_KW=['öl','olivenöl','salz','pfeffer','gewürz','paprikapulver','currypulver','curry pulver','oregano','basilikum getrocknet','thymian','rosmarin','zimt','muskat','chili','knoblauchpulver','kräuter der provence','italienische kräuter','ketchup','senf','mayo','mayonnaise','remoulade','essig','balsamico','sojasoße','sojasauce','honig','zucker','mehl','speisestärke','brühe','gemüsebrühe','backpulver','paniermehl','semmelbrösel','tomatenmark'];
const DM_DEFAULT=['Toilettenpapier','Wäscheparfum','Deo','Duschgel','Lea Produkte','Zewa','Wäscheblätter','Waschmittel'];
const EYE='<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const PEN='<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
const uid=()=>Math.random().toString(36).slice(2,10);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').trim().toLowerCase();
const $=id=>document.getElementById(id);

function fix(s){
  s.sections=s.sections||SECTIONS.slice();s.categories=s.categories||[];s.selected=s.selected||[];s.items=s.items||[];s.dishes=s.dishes||[];s.learned=s.learned||{};s.pantry=s.pantry||{};s.dm=Array.isArray(s.dm)?s.dm:DM_DEFAULT.slice();
  for(const d of s.dishes){d.ings=d.ings||[];d.prep=d.prep||'';if(!s.categories.includes(d.cat))s.categories.push(d.cat)}
  for(const i of s.items){i.src=i.src||[];if(i.section!=='__dish'&&i.section!=='__dm'&&!i.section.startsWith('__check|')&&!s.sections.includes(i.section))i.section='Sonstiges'}
  if(!s.sections.includes('Sonstiges'))s.sections.push('Sonstiges');
  return s;
}
let S=null,tab='dishes',search='',editing=null,queue=[],sb=null,online=false,booted=false;
try{S=JSON.parse(localStorage.getItem(LS))}catch(e){}
try{queue=JSON.parse(localStorage.getItem(LS+'-q'))||[]}catch(e){}
let hiddenAt=0;
S=fix(S||{});
function cache(){try{localStorage.setItem(LS,JSON.stringify(S));localStorage.setItem(LS+'-q',JSON.stringify(queue));localStorage.setItem(LS+'-tab',tab)}catch(e){}}

/* ---------- Sync mit Supabase ---------- */
const fromDish=r=>({id:r.id,name:r.name,cat:r.cat,ings:r.ings||[],prep:r.prep||''});
const fromItem=r=>({id:r.id,name:r.name,amount:r.amount??null,unit:r.unit||'',section:r.section,checked:!!r.checked,src:r.src||[]});
const dishRow=d=>({id:d.id,name:d.name,cat:d.cat,ings:d.ings,prep:d.prep||'',updated_at:new Date().toISOString()});
const itemRow_=i=>({id:i.id,name:i.name,amount:i.amount,unit:i.unit||'',section:i.section,checked:!!i.checked,src:i.src||[]});
const opId=o=>o.t==='up'?o.row.id:o.id;
function enqueue(o){queue=queue.filter(x=>!(x.table===o.table&&opId(x)===opId(o)));queue.push(o);flush()}
const upDish=d=>enqueue({t:'up',table:'dishes',row:dishRow(d)});
const upItem=i=>enqueue({t:'up',table:'items',row:itemRow_(i)});
const delRow=(table,id)=>enqueue({t:'del',table,id});
const saveSetting=k=>enqueue({t:'up',table:'settings',row:{id:k,value:S[k]}});

function applyOp(o){
  if(o.table==='settings'){if(o.t==='up')S[o.row.id]=o.row.value;return}
  const arr=S[o.table],conv=o.table==='dishes'?fromDish:fromItem,id=opId(o);
  const ix=arr.findIndex(x=>x.id===id);
  if(o.t==='del'){if(ix>=0)arr.splice(ix,1);return}
  const v=conv(o.row);if(ix>=0)arr[ix]=v;else arr.push(v);
}
let flushing=false;
async function flush(){
  cache();setSync();
  if(!sb||!booted||flushing||!navigator.onLine)return;
  flushing=true;
  try{
    while(queue.length){
      const o=queue[0];
      const {error}=o.t==='up'?await sb.from(o.table).upsert(o.row):await sb.from(o.table).delete().eq('id',o.id);
      if(error)throw error;
      queue=queue.filter(x=>x!==o);cache();
    }
    online=true;
  }catch(e){console.warn(e);online=false}
  flushing=false;setSync();
}
function setSync(){
  const el=$('sub');if(!el||!booted)return;
  el.textContent=!navigator.onLine||!online?`Offline${queue.length?' · '+queue.length+' Änderungen warten':''}`:queue.length?'Speichert …':'Synchronisiert';
}
async function pull(){
  const [d,i,s]=await Promise.all([sb.from('dishes').select('*'),sb.from('items').select('*').order('created_at'),sb.from('settings').select('*')]);
  const err=d.error||i.error||s.error;if(err)throw err;
  S.dishes=d.data.map(fromDish);S.items=i.data.map(fromItem);
  for(const r of s.data)S[r.id]=r.value;
  for(const o of queue)applyOp(o);
  online=true;
  if(!S.dishes.length)seed();
  fix(S);render();flush();
}
function seed(){
  S.categories=Object.keys(CATS);
  for(const [cat,names] of Object.entries(CATS))for(const n of names){const dd={id:uid(),name:n,cat,ings:[],prep:''};S.dishes.push(dd);upDish(dd)}
  saveSetting('categories');saveSetting('sections');saveSetting('learned');
}
function subscribe(){
  sb.channel('alles').on('postgres_changes',{event:'*',schema:'public'},p=>{
    if(!['dishes','items','settings'].includes(p.table))return;
    if(p.eventType==='DELETE')applyOp({t:'del',table:p.table,id:p.old.id});
    else applyOp({t:'up',table:p.table,row:p.new});
    for(const o of queue)if(o.table===p.table)applyOp(o);
    fix(S);
    if(document.activeElement&&document.activeElement.matches('#search,#newItem')){cache();renderNav();return}
    render();
  }).subscribe();
}
async function start(){
  if(!window.supabase||!CFG.url||!CFG.key){showMessage('Noch nicht verbunden','In der Datei config.js fehlen noch die Supabase-Adresse und der Key.');return}
  sb=supabase.createClient(CFG.url,CFG.key);
  sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT'){booted=false;showLogin()}});
  const {data:{session}}=await sb.auth.getSession();
  if(!session)return showLogin();
  boot();
}
function boot(){
  if(booted)return;
  booted=true;document.body.classList.remove('nologin');render();
  pull().catch(e=>{console.warn(e);online=false;setSync();toast('Offline – zeige gespeicherte Daten')});
  subscribe();
}
addEventListener('online',()=>{if(booted)pull().catch(()=>{})});
addEventListener('offline',setSync);
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();return}
  if(hiddenAt&&Date.now()-hiddenAt>30*60*1000&&$('modal').classList.contains('open')===false){tab='dishes';if(booted)render()}
  if(booted)pull().catch(()=>{})});
setInterval(flush,15000);

function showMessage(t,m){document.body.classList.add('nologin');$('title').textContent=t;$('view').innerHTML=`<div class="hint">${esc(m)}</div>`}
function showLogin(){
  document.body.classList.add('nologin');$('title').textContent='Anmelden';$('sub').textContent='Unser Einkauf';
  $('view').innerHTML=`<form id="loginForm" class="stat"><label for="lEmail" class="lbl">E-Mail</label><input id="lEmail" type="email" autocomplete="username" required>
  <label for="lPw" class="lbl">Passwort</label><input id="lPw" type="password" autocomplete="current-password" required>
  <p id="lErr" class="err"></p><button class="btn primary big" style="box-shadow:none">Anmelden</button></form>`;
}

function guess(name){
  const n=norm(name);if(!n)return 'Sonstiges';
  if(S.learned[n]&&S.sections.includes(S.learned[n]))return S.learned[n];
  const words=n.split(/[^a-zäöüß]+/);
  for(const sec of Object.keys(KW)) for(const k of KW[sec]) if(k.length<=3?words.includes(k):n.includes(k)) return S.sections.includes(sec)?sec:'Sonstiges';
  return 'Sonstiges';
}
const num=a=>{const x=parseFloat(String(a??'').replace(',','.'));return isFinite(x)?x:null};
const fmt=x=>String(Math.round(x*100)/100).replace('.',',');
const qty=i=>[i.amount!=null&&i.amount!==''?fmt(i.amount):'',i.unit||''].join(' ').trim();

function pantryDefault(n){const w=n.split(/[^a-zäöüß]+/);return PANTRY_KW.some(k=>k.length<=3?w.includes(k):n.includes(k))}
function isPantry(name){const n=norm(name);return n in S.pantry?!!S.pantry[n]:pantryDefault(n)}
function addItem({name,section,src}){
  name=String(name).trim();if(!name)return;
  section=section||guess(name);
  if(src&&isPantry(name))section='__check|'+section;
  const ex=S.items.find(i=>!i.checked&&norm(i.name)===norm(name));
  if(ex){
    if(src&&!ex.src.includes(src)){ex.src.push(src);upItem(ex)}
  } else {const it={id:uid(),name,amount:null,unit:'',section,checked:false,src:src?[src]:[]};S.items.push(it);upItem(it)}
}

/* ---------- Ansichten ---------- */
function render(){
  renderNav();
  $('title').textContent={dishes:'Gerichte',dm:'DM',list:'Einkaufszettel',settings:'Einstellungen'}[tab];
  (({dishes:renderDishes,dm:renderDm,list:renderList,settings:renderSettings})[tab]||renderDishes)();
  cache();setSync();
}
function renderNav(){
  document.querySelectorAll('nav button').forEach(b=>{
    b.classList.toggle('on',b.dataset.tab===tab);
    if(b.dataset.tab==='list'){const n=S.items.filter(i=>!i.checked&&!i.section.startsWith('__check|')).length;b.querySelector('b')?.remove();if(n)b.insertAdjacentHTML('beforeend',`<b>${n}</b>`)}
  });
}
function renderDishes(){
  const q=norm(search);
  let h=`<div class="toolbar"><input id="search" type="search" placeholder="Gericht suchen…" value="${esc(search)}" aria-label="Gericht suchen"><button class="btn" data-a="newDish">+ Gericht</button></div>`;
  h+=`<div class="chips">${S.categories.map((c,ix)=>`<button data-a="jumpCat" data-id="${ix}">${esc(c)}</button>`).join('')}</div>`;
  let any=false;
  for(const [cix,cat] of S.categories.entries()){
    const ds=S.dishes.filter(d=>d.cat===cat&&norm(d.name).includes(q));
    if(!ds.length)continue;any=true;
    h+=`<h2 id="cat-${cix}">${esc(cat)} <span>${ds.length}</span></h2><div class="card">`+ds.map(d=>{
      const sel=S.selected.includes(d.id);
      return `<div class="row ${sel?'sel':''}" data-a="toggleDish" data-id="${d.id}" role="checkbox" aria-checked="${sel}" tabindex="0"><span class="tick">${sel?'✓':''}</span><span class="grow">${esc(d.name)}<small>${[d.ings.length?d.ings.length+' Zutaten':'noch keine Zutaten',d.prep?'Zubereitung ✓':''].filter(Boolean).join(' · ')}</small></span><button class="icon" data-a="showDish" data-id="${d.id}" aria-label="Zubereitung von ${esc(d.name)} ansehen">${EYE}</button><button class="icon" data-a="editDish" data-id="${d.id}" aria-label="${esc(d.name)} bearbeiten">${PEN}</button></div>`}).join('')+`</div>`;
  }
  if(!any)h+=`<p class="empty">Kein Gericht gefunden.</p>`;
  if(S.selected.length)h+=`<div class="sticky"><button class="btn primary big" data-a="addSelected">${S.selected.length} ${S.selected.length>1?'Gerichte':'Gericht'} auf den Einkaufszettel</button></div>`;
  $('view').innerHTML=h;
}
function renderDm(){
  const on=n=>S.items.some(i=>!i.checked&&i.section==='__dm'&&norm(i.name)===norm(n));
  let h=`<form id="dmForm" class="toolbar"><input id="dmNew" placeholder="Neues DM-Produkt …" autocomplete="off" aria-label="DM-Produkt hinzufügen"><button class="btn primary" aria-label="Hinzufügen">+</button></form>
  <p class="center" style="text-align:left;margin:16px 4px 8px">Antippen, um es auf den Einkaufszettel zu setzen.</p>`;
  h+=S.dm.length?`<div class="card">${S.dm.map((n,ix)=>{const o=on(n);return `<div class="row ${o?'sel':''}" data-a="toggleDm" data-id="${ix}" role="checkbox" aria-checked="${o}" tabindex="0"><span class="tick">${o?'✓':''}</span><span class="grow">${esc(n)}</span><button class="icon" data-a="delDm" data-id="${ix}" aria-label="${esc(n)} aus der DM-Liste entfernen">×</button></div>`}).join('')}</div>`:`<p class="empty">Noch keine DM-Produkte.</p>`;
  $('view').innerHTML=h;
}
function itemRow(i){
  const q=qty(i);
  return `<div class="row ${i.checked?'checked':''}" data-a="toggleItem" data-id="${i.id}" role="checkbox" aria-checked="${i.checked}" tabindex="0"><span class="box">${i.checked?'✓':''}</span><span class="grow">${q?`<b>${esc(q)}</b> `:''}${esc(i.name)}${i.src.length>1?` <span class="multi" title="in ${i.src.length} Gerichten">${i.src.length}×</span>`:''}${i.src.length?`<small>für ${esc(i.src.join(', '))}</small>`:''}</span><button class="icon" data-a="editItem" data-id="${i.id}" aria-label="Artikel bearbeiten">⋯</button></div>`;
}
function renderList(){
  const chk=S.items.filter(i=>!i.checked&&i.section.startsWith('__check|')),open=S.items.filter(i=>!i.checked&&!i.section.startsWith('__check|')),done=S.items.filter(i=>i.checked);
  let h=`<form id="addForm" class="toolbar"><input id="newItem" placeholder="z. B. Paprika, Klopapier …" autocomplete="off" aria-label="Artikel hinzufügen"><button class="btn primary" aria-label="Hinzufügen">+</button></form>`;
  if(!open.length&&!done.length&&!chk.length)h+=`<p class="empty">Der Einkaufszettel ist leer.<br>Wähl Gerichte aus oder trag oben Artikel ein.</p>`;
  else if(open.length||done.length)h+=`<div class="stat"><b>${open.length}</b> <span>${open.length===1?'Artikel offen':'Artikel offen'} · ${done.length} im Wagen</span><div class="progress"><div style="width:${done.length/(open.length+done.length)*100}%"></div></div></div>`;
  if(chk.length)h+=`<div class="check"><h2>Zu Hause checken <span>${chk.length}</span></h2><p>Noch da? Was fehlt, kommt auf den Zettel.</p><div class="card">${chk.map(i=>`<div class="row crow"><span class="grow">${esc(i.name)}${i.src.length>1?` <span class="multi">${i.src.length}×</span>`:''}${i.src.length?`<small>für ${esc(i.src.join(', '))}</small>`:''}</span><button class="btn mini" data-a="haveIt" data-id="${i.id}">Hab ich</button><button class="btn mini primary" data-a="needIt" data-id="${i.id}">Brauche ich</button></div>`).join('')}</div></div>`;
  for(const sec of ['__dish',...S.sections]){
    const its=open.filter(i=>i.section===sec);if(!its.length)continue;
    h+=`<h2>${sec==='__dish'?'Gerichte ohne Zutatenliste':esc(sec)}</h2><div class="card">${its.map(itemRow).join('')}</div>`;
  }
  const dmo=open.filter(i=>i.section==='__dm');
  if(dmo.length)h+=`<div class="dmblock"><h2><span class="dmtag">DM</span> <span>${dmo.length}</span></h2><div class="card">${dmo.map(itemRow).join('')}</div></div>`;
  if(done.length)h+=`<h2>Im Wagen <span>${done.length}</span></h2><div class="card">${done.map(itemRow).join('')}</div>`;
  if(S.items.length)h+=`<div class="actions"><button class="btn" data-a="clearDone">Erledigte entfernen</button><button class="btn danger" data-a="clearAll">Liste leeren</button></div>`;
  $('view').innerHTML=h;
}
function renderSettings(){
  $('view').innerHTML=`<h2>Reihenfolge im Supermarkt</h2><p class="center" style="text-align:left;margin:0 4px 8px">So läufst du durch den Laden. Der Einkaufszettel wird danach sortiert.</p>
  <div class="card">${S.sections.map((s,ix)=>`<div class="secrow"><span>${ix+1}. ${esc(s)}</span><button class="icon" data-a="secUp" data-id="${ix}" aria-label="nach oben" ${ix?'':'disabled'}>↑</button><button class="icon" data-a="secDown" data-id="${ix}" aria-label="nach unten" ${ix<S.sections.length-1?'':'disabled'}>↓</button></div>`).join('')}</div>
  <h2>Daten</h2>
  <div class="actions" style="justify-content:flex-start"><button class="btn" data-a="exportData">Daten kopieren (Backup)</button><button class="btn" data-a="importData">Backup laden</button></div>
  <h2>Konto</h2>
  <div class="actions" style="justify-content:flex-start"><button class="btn danger" data-a="logout">Abmelden</button></div>
  <div class="hint">Alles wird mit eurem gemeinsamen Online-Speicher synchronisiert. Ohne Netz kannst du trotzdem abhaken und eintragen – die Änderungen werden nachgeschickt, sobald du wieder online bist.</div>`;
}

/* ---------- Dialoge ---------- */
function openModal(html){$('sheet').innerHTML=html;$('modal').classList.add('open')}
function closeModal(){$('modal').classList.remove('open');editing=null}
const secOpts=sel=>S.sections.map(s=>`<option ${s===sel?'selected':''}>${esc(s)}</option>`).join('');

function dishModal(id){
  const d=S.dishes.find(x=>x.id===id);
  editing=d?JSON.parse(JSON.stringify(d)):{id:uid(),name:'',cat:S.categories[0]||'Sonstiges',ings:[],prep:'',isNew:true};
  drawDish();
}
function drawDish(){
  const d=editing;
  openModal(`<h3>${d.isNew?'Neues Gericht':'Gericht bearbeiten'}</h3>
  <label>Name<input id="dName" value="${esc(d.name)}" placeholder="z. B. Chili con Carne"></label>
  <label>Kategorie<select id="dCat">${S.categories.map(c=>`<option ${c===d.cat?'selected':''}>${esc(c)}</option>`).join('')}<option value="__new">+ Neue Kategorie …</option></select></label>
  <input id="dNewCat" placeholder="Name der neuen Kategorie" style="display:none;margin-top:6px">
  <h2>Zutaten</h2>
  <div id="ings">${d.ings.map((g,ix)=>`<div class="ing"><input class="nm" placeholder="Zutat, z. B. Hackfleisch" value="${esc(g.name)}" aria-label="Zutat"><button class="icon" data-a="delIng" data-id="${ix}" aria-label="Zutat entfernen">×</button><select class="sec" aria-label="Abteilung" ${g.touched?'data-t="1"':''}>${secOpts(g.section)}</select><label class="pan"><input type="checkbox" class="pt" ${(g.pantry??isPantry(g.name))?'checked':''} ${g.ptouched?'data-t="1"':''}>Vorrat</label></div>`).join('')||'<p class="center" style="text-align:left">Noch keine Zutaten.</p>'}</div>
  <div class="actions" style="justify-content:flex-start"><button class="btn" data-a="addIng">+ Zutat</button></div>
  <h2>Zubereitung</h2>
  <textarea id="dPrep" placeholder="1. Nudeln kochen&#10;2. Hackfleisch anbraten …" aria-label="Zubereitung">${esc(d.prep||'')}</textarea>
  <div class="actions">${d.isNew?'':'<button class="btn danger" data-a="delDish">Löschen</button>'}<button class="btn" data-a="closeModal">Abbrechen</button><button class="btn primary" data-a="saveDish">Speichern</button></div>`);
}
function collectDish(){
  const d=editing;
  d.name=$('dName').value.trim();d.prep=$('dPrep').value.trim();
  const c=$('dCat').value;d.cat=c==='__new'?($('dNewCat').value.trim()||'Sonstiges'):c;
  d.ings=[...document.querySelectorAll('#ings .ing')].map(r=>({name:r.querySelector('.nm').value.trim(),section:r.querySelector('.sec').value,touched:!!r.querySelector('.sec').dataset.t,pantry:r.querySelector('.pt').checked,ptouched:!!r.querySelector('.pt').dataset.t}));
}
function showDish(id){
  const d=S.dishes.find(x=>x.id===id);if(!d)return;editing=d;
  const sel=S.selected.includes(d.id);
  openModal(`<p class="meta">${esc(d.cat)}</p><h3>${esc(d.name)}</h3>
  <h2>Zutaten <span>${d.ings.length||''}</span></h2>
  ${d.ings.length?`<div class="ingl">${d.ings.map(g=>`<div><span>${esc(g.name)}</span><small>${isPantry(g.name)?'Vorrat · ':''}${esc(g.section)}</small></div>`).join('')}</div>`:'<div class="prep none">Noch keine Zutaten eingetragen.</div>'}
  <h2>Zubereitung</h2>
  <div class="prep ${d.prep?'':'none'}">${d.prep?esc(d.prep):'Noch keine Zubereitung eingetragen. Tipp auf „Bearbeiten“, um sie zu ergänzen.'}</div>
  <div class="actions"><button class="btn" data-a="editDish" data-id="${d.id}">Bearbeiten</button><button class="btn primary" data-a="pickDish" data-id="${d.id}">${sel?'Auswahl entfernen':'Auswählen'}</button></div>`);
}
function itemModal(id){
  const i=S.items.find(x=>x.id===id);if(!i)return;editing=i;
  openModal(`<h3>Artikel bearbeiten</h3>
  <label>Artikel<input id="iName" value="${esc(i.name)}"></label>
  <label>Menge <span style="font-weight:500">(optional, z. B. 2 Packungen)</span><input id="iQty" value="${esc(qty(i))}" placeholder="z. B. 2x, 500 g, 2 Packungen"></label>
  <label>Abteilung<select id="iSec">${i.section==='__dish'?'<option value="__dish" selected>Gerichte ohne Zutatenliste</option>':''}${i.section==='__dm'?'<option value="__dm" selected>DM</option>':''}${secOpts(i.section)}</select></label>
  <div class="actions"><button class="btn danger" data-a="delItem">Löschen</button><button class="btn" data-a="closeModal">Abbrechen</button><button class="btn primary" data-a="saveItem">Speichern</button></div>`);
}
function confirmModal(text,action){
  openModal(`<h3>${esc(text)}</h3><div class="actions"><button class="btn" data-a="closeModal">Abbrechen</button><button class="btn primary" data-a="${action}">Ja</button></div>`);
}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}

/* ---------- Aktionen ---------- */
const A={
  toggleDish(id){S.selected=S.selected.includes(id)?S.selected.filter(x=>x!==id):[...S.selected,id];render()},
  editDish:dishModal,
  showDish,
  pickDish(id){closeModal();A.toggleDish(id)},
  newDish(){dishModal(null)},
  addSelected(){
    let n=0;
    for(const id of S.selected){const d=S.dishes.find(x=>x.id===id);if(!d)continue;n++;
      if(d.ings.length)d.ings.forEach(g=>addItem({name:g.name,section:g.section,src:d.name}));
      else if(!S.items.some(i=>i.section==='__dish'&&i.name===d.name&&!i.checked)){const it={id:uid(),name:d.name,amount:null,unit:'',section:'__dish',checked:false,src:[]};S.items.push(it);upItem(it)}
    }
    S.selected=[];tab='list';render();toast(`${n} ${n>1?'Gerichte':'Gericht'} hinzugefügt`);
  },
  haveIt(id){delRow('items',id);S.items=S.items.filter(x=>x.id!==id);render()},
  needIt(id){const i=S.items.find(x=>x.id===id);if(!i)return;const sec=i.section.slice(8);const ex=S.items.find(x=>x!==i&&!x.checked&&norm(x.name)===norm(i.name)&&!x.section.startsWith('__check|'));
    if(ex){for(const s of i.src)if(!ex.src.includes(s))ex.src.push(s);upItem(ex);delRow('items',i.id);S.items=S.items.filter(x=>x!==i)}else{i.section=S.sections.includes(sec)?sec:guess(i.name);upItem(i)}render()},
  toggleDm(ix){const n=S.dm[+ix];if(n==null)return;const ex=S.items.find(i=>!i.checked&&i.section==='__dm'&&norm(i.name)===norm(n));
    if(ex){delRow('items',ex.id);S.items=S.items.filter(x=>x!==ex)}else{const it={id:uid(),name:n,amount:null,unit:'',section:'__dm',checked:false,src:[]};S.items.push(it);upItem(it)}render()},
  delDm(ix){A._dm=+ix;confirmModal(`„${S.dm[+ix]}“ aus der DM-Liste entfernen?`,'doDelDm')},
  doDelDm(){S.dm.splice(A._dm,1);saveSetting('dm');closeModal();render()},
  toggleItem(id){const i=S.items.find(x=>x.id===id);if(i){i.checked=!i.checked;upItem(i)}render()},
  editItem:itemModal,
  saveItem(){
    const i=editing,name=$('iName').value.trim();if(!name)return;
    const sec=$('iSec').value;if(sec!==i.section&&sec!=='__dish'){S.learned[norm(name)]=sec;saveSetting('learned')}
    Object.assign(i,{name,section:sec,amount:null,unit:$('iQty').value.trim()});upItem(i);
    closeModal();render();
  },
  delItem(){delRow('items',editing.id);S.items=S.items.filter(x=>x!==editing);closeModal();render()},
  clearDone(){S.items.filter(i=>i.checked).forEach(i=>delRow('items',i.id));S.items=S.items.filter(i=>!i.checked);render()},
  clearAll(){confirmModal('Ganze Liste leeren?','doClearAll')},
  doClearAll(){S.items.forEach(i=>delRow('items',i.id));S.items=[];closeModal();render()},
  addIng(){collectDish();editing.ings.push({name:'',section:'Sonstiges'});drawDish();const r=[...document.querySelectorAll('#ings .nm')].pop();r&&r.focus()},
  delIng(ix){collectDish();editing.ings.splice(+ix,1);drawDish()},
  saveDish(){
    collectDish();const d=editing;
    if(!d.name){$('dName').focus();return}
    d.ings=d.ings.filter(g=>g.name);
    let learned=false;
    let pan=false;
    for(const g of d.ings){if(g.touched){S.learned[norm(g.name)]=g.section;learned=true}if(g.pantry!==isPantry(g.name)){S.pantry[norm(g.name)]=g.pantry;pan=true}delete g.touched;delete g.pantry;delete g.ptouched}
    if(pan)saveSetting('pantry');
    if(learned)saveSetting('learned');
    if(!S.categories.includes(d.cat)){S.categories.push(d.cat);saveSetting('categories')}
    const isNew=d.isNew;delete d.isNew;
    if(isNew)S.dishes.push(d);else S.dishes[S.dishes.findIndex(x=>x.id===d.id)]=d;
    upDish(d);
    closeModal();render();toast(isNew?'Gericht angelegt':'Gespeichert');
  },
  delDish(){confirmModal(`„${editing.name}“ löschen?`,'doDelDish')},
  doDelDish(){const id=editing.id;delRow('dishes',id);S.dishes=S.dishes.filter(x=>x.id!==id);S.selected=S.selected.filter(x=>x!==id);S.categories=S.categories.filter(c=>S.dishes.some(d=>d.cat===c));saveSetting('categories');closeModal();render()},
  closeModal,
  jumpCat(ix){$('cat-'+ix)?.scrollIntoView({behavior:'smooth',block:'start'})},
  secUp(ix){ix=+ix;if(ix>0){[S.sections[ix-1],S.sections[ix]]=[S.sections[ix],S.sections[ix-1]];saveSetting('sections');render()}},
  secDown(ix){ix=+ix;if(ix<S.sections.length-1){[S.sections[ix+1],S.sections[ix]]=[S.sections[ix],S.sections[ix+1]];saveSetting('sections');render()}},
  async exportData(){try{await navigator.clipboard.writeText(JSON.stringify(S));toast('Backup in die Zwischenablage kopiert')}catch(e){toast('Kopieren nicht möglich')}},
  importData(){$('importFile').click()},
  logout(){confirmModal('Abmelden?','doLogout')},
  async doLogout(){closeModal();await sb.auth.signOut()}
};

document.addEventListener('click',e=>{
  const t=e.target.closest('[data-a]');
  if(t){e.preventDefault();A[t.dataset.a]?.(t.dataset.id);return}
  const n=e.target.closest('nav button');if(n){tab=n.dataset.tab;render();scrollTo(0,0);return}
  if(e.target.id==='modal')closeModal();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&editing!==null)closeModal();
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('.row[data-a]')){e.preventDefault();A[e.target.dataset.a](e.target.dataset.id)}
});
document.addEventListener('submit',async e=>{
  if(e.target.id==='loginForm'){
    e.preventDefault();$('lErr').textContent='';
    const {error}=await sb.auth.signInWithPassword({email:$('lEmail').value.trim(),password:$('lPw').value});
    if(error){$('lErr').textContent='Anmeldung fehlgeschlagen. E-Mail oder Passwort prüfen.';return}
    boot();return;
  }
  if(e.target.id==='dmForm'){e.preventDefault();const v=$('dmNew').value.trim();if(v&&!S.dm.some(n=>norm(n)===norm(v))){S.dm.push(v);saveSetting('dm')}render();$('dmNew').focus();return}
  if(e.target.id!=='addForm')return;e.preventDefault();
  const v=$('newItem').value;if(!v.trim())return;
  addItem({name:v});render();$('newItem').focus();
});
document.addEventListener('input',e=>{
  if(e.target.id==='search'){search=e.target.value;const p=e.target.selectionStart;renderDishes();const s=$('search');s.focus();s.setSelectionRange(p,p)}
  if(e.target.classList.contains('nm')){const s=e.target.parentElement.querySelector('.sec');if(!s.dataset.t)s.value=guess(e.target.value);const p=e.target.parentElement.querySelector('.pt');if(!p.dataset.t)p.checked=isPantry(e.target.value)}
});
document.addEventListener('change',e=>{
  if(e.target.classList.contains('sec')||e.target.classList.contains('pt'))e.target.dataset.t='1';
  if(e.target.id==='dCat')$('dNewCat').style.display=e.target.value==='__new'?'block':'none';
  if(e.target.id==='importFile'&&e.target.files[0]){
    e.target.files[0].text().then(t=>{const s=JSON.parse(t);if(!Array.isArray(s.dishes))throw 0;S.dishes=[];S.items=[];const n=fix(s);
      for(const d of n.dishes){S.dishes.push(d);upDish(d)}for(const i of n.items){S.items.push(i);upItem(i)}
      for(const k of ['sections','categories','learned']){S[k]=n[k];saveSetting(k)}
      fix(S);render();toast('Backup geladen')}).catch(()=>toast('Datei konnte nicht gelesen werden'));
    e.target.value='';
  }
});
start();
}
