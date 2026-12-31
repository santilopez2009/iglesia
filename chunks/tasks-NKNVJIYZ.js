import{a as B,b as M,c as ba,d as pa}from"./chunk-3Q2ZKVIO.js";import{B as O,C as I,Ca as ma,Da as ka,Fa as D,Ga as K,Ha as P,Pa as E,W as R,e as a,g as S,ha as L,i as Z,ia as sa,j as F,ja as ia,ka as la,la as z,ma as na,na as G,oa,p as C,pa as ra,q as aa,qa as H,ra as da,u as ta,y as ea}from"./chunk-PFF2MT2K.js";import{d as o,e as w,f as m,g as q,i as g,j as y,k as N,l as U,m as J,o as j,p as ca,q as ua,r as V,s as Y}from"./chunk-LD2YXBR5.js";import"./chunk-QHDNOTBI.js";async function Ca(s,u){if(!D().length)return w(s,o`${B(a("Tareas"))}${pa()}`);let l=u.parts[1];return l==="book"?ha(s,u.params):l?ga(s,l):_a(s,u.params)}var $a=s=>ba([{key:"list",label:a("Tareas"),href:"#/tasks",icon:"tasks"},{key:"book",label:a("Libro de tareas"),href:"#/tasks/book",icon:"reports"}],s),fa=()=>{let u=(7-Z(S()).getDay())%7;return F(S(),u)},va=(s,u)=>s.filter(l=>l.active).find(l=>l.year===Number(String(u).slice(0,4)))||s.find(l=>l.active)||null,Q=(s,u)=>{let l=s?.task_titles?.[u-1];return a("Tarea N\xB0 {n} del libro",{n:u})+(l?` \xB7 ${l}`:"")};async function A(s=null,u,l={}){let k=await G(),i=s||{class_id:u||D()[0]?.id,due_date:l.due_date||fa(),book_task_number:l.number},h=s?k.find(b=>b.id===s.book_id):l.book||va(k,i.due_date),$=s?!!s.book_id:!!h,_=async(b,p)=>{if(!b)return"";let n=(await L({classId:p})).filter(r=>r.book_id===b&&r.book_task_number).map(r=>r.book_task_number),t=k.find(r=>r.id===b);return n.length?Math.min(Math.max(...n)+1,t?.total_tasks||1e3):1};return U({title:s?a("Editar tarea"):a("Crear tarea"),body:o`<form id="tf" class="form" novalidate>
      ${k.length?o`<div class="seg" role="group">
        <label class="seg-opt"><input type="radio" name="kind" value="book" ${$?"checked":""}><span>${g("reports",16)} ${a("Del libro de tareas")}</span></label>
        <label class="seg-opt"><input type="radio" name="kind" value="free" ${$?"":"checked"}><span>${g("edit",16)} ${a("Otra tarea")}</span></label></div>`:o`<p class="muted small">${a("Para usar el libro de tareas, reg\xEDstralo primero en la pesta\xF1a Libro de tareas.")}</p>`}
      <div id="tf-book" class="${$?"":"hidden"}">
        <div class="form-grid">
          <label class="field"><span>${a("Libro")}</span><select name="book_id">${k.map(b=>o`<option value="${b.id}" ${b.id===h?.id?"selected":""}>${b.title} · ${b.year}</option>`)}</select></label>
          <label class="field"><span>${a("N\xFAmero de la tarea")} *</span><input name="book_task_number" type="number" min="1" inputmode="numeric" class="big-number" value="${i.book_task_number??""}"></label>
        </div>
        <p class="muted small" id="tf-hint"></p>
      </div>
      <label class="field"><span>${a("T\xEDtulo")} *</span><input name="title" required maxlength="150" value="${i.title||""}" placeholder="${a("Ej: Memorizar Juan 3:16")}"></label>
      <label class="field"><span>${a("Descripci\xF3n")}</span><textarea name="description" rows="2" maxlength="2000">${i.description||""}</textarea></label>
      <div class="form-grid">
        <label class="field"><span>${a("Clase")} *</span><select name="class_id" ${s?"disabled":""}>${M(i.class_id)}</select></label>
        <label class="field"><span>${a("Domingo o fecha de entrega")} *</span><input type="date" name="due_date" required value="${i.due_date}"></label>
      </div></form>`,onMount:async b=>{let p=m("#tf",b),d=p.querySelector("[name=book_task_number]"),n=p.querySelector("[name=title]"),t=!s||s.book_id&&s.title===Q(k.find(c=>c.id===s.book_id),s.book_task_number);n.oninput=()=>{t=!1};let r=()=>(p.querySelector("[name=kind]:checked")?.value||"free")==="book",f=()=>k.find(c=>c.id===p.querySelector("[name=book_id]")?.value),v=()=>{let c=f(),T=Number(d.value);m("#tf-book",b).classList.toggle("hidden",!r()),r()&&c&&(d.max=c.total_tasks,m("#tf-hint",b).textContent=a("El libro tiene {n} tareas.",{n:c.total_tasks})+(c.task_titles?.[T-1]?" "+c.task_titles[T-1]:""),t&&T&&(n.value=Q(c,T)))};p.querySelectorAll("[name=kind]").forEach(c=>{c.onchange=v}),d.oninput=v;let x=p.querySelector("[name=book_id]");x&&(x.onchange=async()=>{s||(d.value=await _(x.value,p.querySelector("[name=class_id]").value)),v()});let e=p.querySelector("[name=class_id]");e&&!s&&(e.onchange=async()=>{r()&&f()&&(d.value=await _(f().id,e.value)),v()}),!s&&$&&!d.value&&h&&(d.value=await _(h.id,i.class_id)),v()},actions:[{label:a("Cancelar"),value:null},{label:a("Guardar"),cls:"btn-primary",handler:async b=>{let p=m("#tf",b),d=V(p),n=p.querySelector("[name=kind]:checked")?.value||"free",t=k.find(v=>v.id===d.book_id);if(n==="book"){let v=Number(d.book_task_number);if(!v||v<1||t&&v>t.total_tasks)return y(a("Escribe un n\xFAmero de tarea entre 1 y {n}.",{n:t?.total_tasks||1e3}),"error"),!1;d.title||(d.title=Q(t,v))}if(!d.title||d.title.length<2)return y(a("Escribe un t\xEDtulo."),"error"),!1;if(!d.due_date)return y(a("Elige la fecha de entrega."),"error"),!1;let r={title:d.title,description:d.description,due_date:d.due_date,id:s?.id,class_id:s?s.class_id:d.class_id,book_id:n==="book"?d.book_id:null,book_task_number:n==="book"?Number(d.book_task_number):null},f=await ia(r);return y(s?a("Tarea actualizada"):a("Tarea creada")),f}}]})}async function _a(s,u){let l=u.class||"";w(s,o`
    ${B(a("Tareas"),a("Crea tareas y marca qui\xE9n las entreg\xF3"),o`<button class="btn btn-primary" id="t-new">${g("plus",18)} ${a("Crear tarea")}</button>`)}
    ${$a("list")}
    <div class="card filters">
      <select id="t-class" aria-label="${a("Clase")}">${M(l,{all:!0})}</select>
      <select id="t-when" aria-label="${a("Per\xEDodo")}">
        <option value="all" ${(u.when||"all")==="all"?"selected":""}>${a("Todas")}</option>
        <option value="upcoming" ${u.when==="upcoming"?"selected":""}>${a("Pr\xF3ximas")}</option>
        <option value="past" ${u.when==="past"?"selected":""}>${a("Historial (vencidas)")}</option>
      </select>
    </div>
    <div id="t-list"><div class="loading"><div class="spin"></div></div></div>`);let k=()=>{location.hash=`#/tasks?class=${m("#t-class").value}&when=${m("#t-when").value}`};m("#t-class").onchange=k,m("#t-when").onchange=k,m("#t-new").onclick=async()=>{let n=await A(null,l);n&&E("#/tasks/"+n.id)};let i=u.when||"all",h=await L({classId:l||void 0,from:i==="upcoming"?S():void 0,to:i==="past"?F(S(),-1):void 0}),[$,_]=await Promise.all([h.length?z({taskIds:h.map(n=>n.id)}):[],R({classId:l||void 0,status:"active"})]),b=I($,n=>n.task_id),p={};_.forEach(n=>n.class_ids.forEach(t=>{(p[t]=p[t]||[]).push(n)}));let d=m("#t-list");if(!h.length)return w(d,o`<div class="card">${j(a("No hay tareas en esta vista."),"tasks")}</div>`);w(d,o`<div class="cards-grid">${h.map(n=>{let t=O(b[n.id]||[]),r=(p[n.class_id]||[]).length,f=(b[n.id]||[]).filter(x=>x.status!=="pending").length,v=n.due_date<S();return o`<a class="card task-card" href="#/tasks/${n.id}">
      <div class="row-between"><span class="badge badge-muted">${P(n.class_id)}</span><span class="small ${v?"muted":"accent"}">${g("calendar",14)} ${C(n.due_date)}</span></div>
      <h3>${n.book_task_number?o`<span class="book-num">N° ${n.book_task_number}</span> `:""}${n.title}</h3>${n.description?o`<p class="muted clamp">${n.description}</p>`:""}
      <div class="cell-bar">${Y(r?Math.round((t.delivered+t.late)/r*100):null)}<span>${t.delivered+t.late}/${r}</span></div>
      <small class="muted">${f<r?a("{n} por revisar",{n:r-f}):a("Revisada")}</small></a>`})}</div>`)}async function ga(s,u){let l=await sa(u);if(!l)return w(s,o`${B(a("Tarea"))}<div class="card">${j(a("No se encontr\xF3 la tarea o no tienes acceso."),"tasks")}</div>`);let[k,i]=await Promise.all([R({classId:l.class_id}),z({taskId:u})]),h=Object.fromEntries(i.map(t=>[t.student_id,t])),$=k.filter(t=>t.status==="active"||h[t.id]).map(t=>({s:t,status:h[t.id]?.status||"pending",note:h[t.id]?.note||"",by:h[t.id]?.updated_by})),_=!1;w(s,o`
    <a class="back" href="#/tasks">${g("left",18)} ${a("Tareas")}</a>
    <div class="card profile-head">
      <div class="grow"><span class="badge badge-muted">${P(l.class_id)}</span>${l.book_task_number?o` <span class="badge badge-info">📘 ${a("Libro")} · N° ${l.book_task_number}</span>`:""}<h1>${l.title}</h1>
        <p class="muted">${a("Entrega")}: ${C(l.due_date)} · ${a("Creada por")} ${K(l.created_by)}</p>
        ${l.description?o`<p>${l.description}</p>`:""}</div>
      <div class="page-actions"><button class="btn btn-soft" id="tk-edit">${g("edit",18)} ${a("Editar")}</button><button class="btn btn-ghost" id="tk-del">${g("trash",18)}</button></div>
    </div>
    <div class="att-toolbar"><div class="att-counts" id="tk-counts"></div>
      <button class="btn btn-soft btn-sm" id="tk-all">${g("check",16)} ${a("Todos entregaron")}</button></div>
    ${$.length?o`<div class="att-list">${$.map((t,r)=>o`
      <div class="att-row" data-i="${r}">
        <div class="att-name">${ua(t.s.full_name,"sm",t.s.photo_path)}<div><strong><a href="#/students/${t.s.id}">${t.s.full_name}</a></strong>${t.by?o`<small class="muted">${a("Revis\xF3")}: ${K(t.by)}</small>`:""}</div></div>
        <div class="att-btns">${Object.entries(ea).map(([f,v])=>o`<button type="button" class="att-btn att-${v.cls}" data-status="${f}"><span>${v.icon}</span><em>${v.label}</em></button>`)}</div>
        <div class="att-extra">
          <input type="text" class="note-input" data-note maxlength="300" list="note-suggest" placeholder="${a("Observaci\xF3n (ej: trajo la tarea completa)")}" value="${t.note}">
        </div>
      </div>`)}</div>
      <datalist id="note-suggest"><option value="${a("Trajo la tarea completa")}"><option value="${a("Olvid\xF3 el cuaderno")}"><option value="${a("Entreg\xF3 la tarea incompleta")}"></datalist>
      <div class="save-bar"><span id="tk-dirty" class="muted small"></span><button class="btn btn-primary btn-lg" id="tk-save">${g("check",18)} ${a("Guardar entregas")}</button></div>`:o`<div class="card">${j(a("Esta clase no tiene alumnos activos."),"students")}</div>`}`);let b=t=>{let r=m(`.att-row[data-i="${t}"]`);q(".att-btn",r).forEach(f=>f.classList.toggle("on",f.dataset.status===$[t].status))},p=()=>{let t=O($),r=m("#tk-counts");if(!r)return;w(r,o`<span class="pill pill-ok">✅ ${t.delivered}</span><span class="pill pill-warn">🟡 ${t.late}</span><span class="pill pill-bad">❌ ${t.not_delivered}</span><span class="pill pill-info">🔵 ${t.pending}</span><span class="pill">${a("Cumplimiento")} ${ta(t.rate)}</span>`);let f=m("#tk-dirty");f&&(f.textContent=_?a("Cambios sin guardar"):"")};$.forEach((t,r)=>b(r)),p(),q(".att-row").forEach(t=>{let r=Number(t.dataset.i);q(".att-btn",t).forEach(f=>{f.onclick=()=>{$[r].status=f.dataset.status,_=!0,b(r),p()}}),m("[data-note]",t).oninput=f=>{$[r].note=f.target.value,_=!0,p()}});let d=m("#tk-all");d&&(d.onclick=()=>{$.forEach((t,r)=>{t.status==="pending"&&(t.status="delivered",b(r))}),_=!0,p()});let n=m("#tk-save");n&&(n.onclick=async()=>{n.disabled=!0;try{await na($.map(t=>({task_id:u,student_id:t.s.id,status:t.status,note:t.note}))),_=!1,p(),y(a("Entregas guardadas"))}catch(t){N(t)}finally{n.disabled=!1}}),m("#tk-edit").onclick=async()=>{await A(l)&&ga(s,u)},m("#tk-del").onclick=async()=>{if(await J(a('\xBFEliminar la tarea "{title}" y sus entregas registradas?',{title:l.title}),{danger:!0,ok:a("Eliminar")}))try{await la(u),y(a("Tarea eliminada")),E("#/tasks")}catch(t){N(t)}}}async function ha(s,u){let l=await G(),k=u.class&&D().some(e=>e.id===u.class)?u.class:D()[0].id,i=l.find(e=>e.id===u.book)||va(l,S())||l[0];w(s,o`
    ${B(a("Libro de tareas"),a("El libro del a\xF1o con sus tareas numeradas. Cada domingo se elige qu\xE9 n\xFAmero toca."),o`<button class="btn btn-soft" id="bk-new">${g("plus",18)} ${a("Registrar libro")}</button>`)}
    ${$a("book")}
    <div id="bk-body"></div>`),m("#bk-new").onclick=async()=>{let e=await W();e&&E(`#/tasks/book?book=${e.id}`)};let h=m("#bk-body");if(!i)return w(h,o`<div class="card empty">${g("reports",40)}<h3>${a("Todav\xEDa no hay un libro registrado")}</h3>
      <p>${a("Registra el libro de tareas del a\xF1o: su nombre, cu\xE1ntas tareas trae y, si quieres, el archivo (PDF o fotos).")}</p>
      <button class="btn btn-primary btn-lg" id="bk-first">${g("plus",18)} ${a("Registrar libro")}</button></div>`),m("#bk-first").onclick=async()=>{let e=await W();e&&E(`#/tasks/book?book=${e.id}`)};let $=(await L({classId:k})).filter(e=>e.book_id===i.id&&e.book_task_number),_=I($,e=>e.book_task_number),b=Object.keys(_).length,p=fa(),d=$.find(e=>e.due_date===p),n=$.length?Math.min(Math.max(...$.map(e=>e.book_task_number))+1,i.total_tasks):1;w(h,o`
    <div class="card book-card">
      <div class="book-head">
        <div class="book-cover">${g("reports",34)}<span>${i.year}</span></div>
        <div class="grow"><h2>${i.title}</h2>
          <p class="muted">${a("{n} tareas",{n:i.total_tasks})} · ${a("{a} de {b} ya asignadas en {c}",{a:b,b:i.total_tasks,c:P(k)})}</p>
          ${Y(Math.round(b/i.total_tasks*100))}
        </div>
      </div>
      <div class="row-wrap mt">
        ${i.file_path?o`<button class="btn btn-primary" id="bk-open">${g("reports",18)} ${a("Abrir el libro")}</button>`:""}
        <label class="btn btn-soft file-btn">${g("download",18)} ${i.file_path?a("Cambiar archivo"):a("Subir el libro (PDF o foto)")}<input type="file" id="bk-file" accept="application/pdf,image/*" hidden></label>
        <button class="btn btn-soft" id="bk-edit">${g("edit",18)} ${a("Editar")}</button>
        ${ma()?o`<button class="btn btn-ghost" id="bk-del">${g("trash",18)}</button>`:""}
        ${l.length>1?o`<select id="bk-pick" class="select-inline" aria-label="${a("Libro")}">${l.map(e=>o`<option value="${e.id}" ${e.id===i.id?"selected":""}>${e.title} · ${e.year}</option>`)}</select>`:""}
      </div>
      ${i.file_name?o`<p class="muted small">${a("Archivo")}: ${i.file_name}</p>`:""}
    </div>
    <div class="card sunday-card">
      <div class="card-head"><h3>${g("calendar",18)} ${a("Tarea del domingo {d}",{d:C(p)})}</h3>
        <select id="bk-class" class="select-inline" aria-label="${a("Clase")}">${M(k)}</select></div>
      ${d?o`<a class="sunday-task" href="#/tasks/${d.id}"><span class="book-num big">N° ${d.book_task_number}</span><div><strong>${d.title}</strong><small>${a("Toca para marcar qui\xE9n la trajo")}</small></div>${g("right",20)}</a>`:o`<button class="btn btn-primary btn-lg btn-block" id="bk-assign">${g("plus",20)} ${a("Asignar la tarea N\xB0 {n} para este domingo",{n})}</button>
          <p class="muted small center">${a("Puedes cambiar el n\xFAmero antes de guardar.")}</p>`}
    </div>
    <div class="card"><div class="card-head"><h3>${a("Tareas del libro")}</h3><span class="muted small">${a("Azul: ya asignada. Toca un n\xFAmero para verla o asignarla.")}</span></div>
      <div class="num-grid">${Array.from({length:i.total_tasks},(e,c)=>c+1).map(e=>{let c=_[e]?.[0];return o`<button type="button" class="num ${c?"used":""} ${c&&c.due_date===p?"now":""}" data-n="${e}" title="${c?C(c.due_date):i.task_titles?.[e-1]||""}"><b>${e}</b>${c?o`<small>${aa(c.due_date)}</small>`:""}</button>`})}</div>
    </div>`);let t=()=>ha(s,{...u,book:i.id,class:k});m("#bk-class").onchange=e=>E(`#/tasks/book?book=${i.id}&class=${e.target.value}`);let r=m("#bk-pick");r&&(r.onchange=e=>E(`#/tasks/book?book=${e.target.value}&class=${k}`));let f=m("#bk-open");f&&(f.onclick=async()=>{try{let e=await da(i.file_path);if(!e)throw new Error(a("No se encontr\xF3 el archivo."));let c=document.createElement("a");c.href=e,c.target="_blank",c.rel="noopener",document.body.appendChild(c),c.click(),c.remove()}catch(e){N(e)}}),m("#bk-file").onchange=async e=>{let c=e.target.files[0];if(c){y(a("Subiendo el libro\u2026"),"info",2500);try{await H(i,c),y(a("Libro guardado")),t()}catch(T){N(T)}}},m("#bk-edit").onclick=async()=>{await W(i)&&t()};let v=m("#bk-del");v&&(v.onclick=async()=>{if(await J(a('\xBFEliminar el libro "{title}"? Las tareas ya creadas se conservan.',{title:i.title}),{danger:!0,ok:a("Eliminar")}))try{await ra(i),y(a("Libro eliminado")),E("#/tasks/book")}catch(e){N(e)}});let x=m("#bk-assign");x&&(x.onclick=async()=>{let e=await A(null,k,{due_date:p,number:n,book:i});e&&E("#/tasks/"+e.id)}),q(".num").forEach(e=>{e.onclick=async()=>{let c=Number(e.dataset.n),T=_[c]?.[0];if(T)return E("#/tasks/"+T.id);let X=await A(null,k,{due_date:p,number:c,book:i});X&&E("#/tasks/"+X.id)}})}async function W(s=null){let u=new Date().getFullYear();return U({title:s?a("Editar libro"):a("Registrar libro de tareas"),body:o`<form id="bf" class="form" novalidate>
      <label class="field"><span>${a("Nombre del libro")} *</span><input name="title" required maxlength="150" value="${s?.title||""}" placeholder="${a("Ej: Libro de tareas {y}",{y:u})}"></label>
      <div class="form-grid">
        <label class="field"><span>${a("A\xF1o")} *</span><input name="year" type="number" min="2000" max="2100" inputmode="numeric" value="${s?.year||u}"></label>
        <label class="field"><span>${a("Cantidad de tareas")} *</span><input name="total_tasks" type="number" min="1" max="1000" inputmode="numeric" value="${s?.total_tasks||52}"></label>
      </div>
      <label class="field"><span>${a("Nombres de las tareas (opcional, una por l\xEDnea, en orden)")}</span><textarea name="titles" rows="4" placeholder="${a("Ej: 1. La creaci\xF3n")}">${(s?.task_titles||[]).join(`
`)}</textarea></label>
      ${s?"":o`<label class="field"><span>${a("Archivo del libro (opcional, PDF o foto, hasta 50 MB)")}</span><input type="file" name="file" accept="application/pdf,image/*"></label>`}
    </form>`,actions:[{label:a("Cancelar"),value:null},{label:a("Guardar"),cls:"btn-primary",handler:async l=>{let k=m("#bf",l),i=V(k);if(!i.title||i.title.length<2)return y(a("Escribe el nombre del libro."),"error"),!1;if(!(Number(i.total_tasks)>=1&&Number(i.total_tasks)<=1e3))return y(a("Escribe cu\xE1ntas tareas trae el libro."),"error"),!1;let h=String(i.titles||"").split(`
`).map(b=>b.replace(/^\s*\d+\s*[.)\-:]\s*/,"").trim()).filter((b,p,d)=>b||d.slice(p+1).some(Boolean)),$=await oa({id:s?.id,title:i.title,year:i.year,total_tasks:i.total_tasks,task_titles:h}),_=k.querySelector("[name=file]")?.files?.[0];if(_)try{await H($,_)}catch(b){N(new Error(a("El libro se registr\xF3, pero el archivo no se pudo subir: {msg}",{msg:b.message})))}return y(s?a("Libro actualizado"):a("Libro registrado")),$}}]})}export{va as bookFor,Q as bookTaskTitle,fa as nextSunday,Ca as render,A as taskDialog};
