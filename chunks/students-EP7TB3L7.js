import{a as ma}from"./chunk-TGMS6K42.js";import{a as q,b as va,d as pa,i as $a}from"./chunk-3Q2ZKVIO.js";import{$ as ia,A as C,B as Z,C as j,Ca as Q,D as aa,Da as ba,E as ta,Fa as T,Ga as x,Ha as F,Ia as B,Pa as V,W as ea,X as H,Z as sa,_ as da,aa as na,ba as G,ca as la,e as a,fa as M,g as R,ha as oa,la as ca,p as _,s as L,sa as ra,u as N,x as X,y as Y,z as U}from"./chunk-PFF2MT2K.js";import{d as s,e as $,f as r,g as J,i as b,j as k,k as E,m as P,o as z,p as w,q as O,r as ua,s as K}from"./chunk-LD2YXBR5.js";import"./chunk-QHDNOTBI.js";async function Sa(u,e){let[,n,t]=e.parts;return T().length?n==="new"?ha(u,null,e.params.class):n&&t==="edit"?ha(u,await H(n)):n?I(u,n,e.params.tab||"summary"):fa(u,e.params):$(u,s`${q(a("Alumnos"))}${pa()}`)}async function fa(u,e){$(u,s`
    ${q(a("Alumnos"),a("Fichas de los alumnos de tus clases"),s`<a class="btn btn-primary" href="#/students/new${e.class?"?class="+e.class:""}">${b("plus",18)} ${a("Registrar alumno")}</a>`)}
    <div class="card filters">
      <div class="search-box">${b("search",18)}<input id="s-q" type="search" placeholder="${a("Buscar por nombre\u2026")}" value="${e.q||""}"></div>
      <select id="s-class" aria-label="${a("Clase")}">${va(e.class||"",{all:!0})}</select>
      <select id="s-status" aria-label="${a("Estado")}">
        <option value="active" ${(e.status||"active")==="active"?"selected":""}>${a("Activos")}</option>
        <option value="inactive" ${e.status==="inactive"?"selected":""}>${a("Inactivos")}</option>
        <option value="all" ${e.status==="all"?"selected":""}>${a("Todos")}</option>
      </select>
    </div>
    <div id="s-list"><div class="loading"><div class="spin"></div></div></div>`);let n=async()=>{let t=r("#s-q").value.trim(),m=r("#s-class").value,h=r("#s-status").value;history.replaceState(null,"","#/students?"+new URLSearchParams({...t&&{q:t},...m&&{class:m},status:h}));try{let[v,f]=await Promise.all([ea({search:t||void 0,classId:m||void 0,status:h==="all"?void 0:h}),M({classId:m||void 0})]),c=j(f,o=>o.student_id),d=r("#s-list");if(!d)return;if(!v.length)return $(d,s`<div class="card">${z(t?a("No hay alumnos que coincidan con la b\xFAsqueda."):a("Todav\xEDa no hay alumnos registrados."),"students")}</div>`);$(d,s`<div class="card table-card"><table class="table responsive">
        <thead><tr><th>${a("Nombre")}</th><th>${a("Clase")}</th><th>${a("Edad")}</th><th>${a("Asistencia")}</th><th>${a("Estado")}</th></tr></thead>
        <tbody>${v.map(o=>{let g=C(c[o.id]||[]);return s`<tr class="clickable" data-href="#/students/${o.id}">
          <td data-label="${a("Nombre")}"><div class="cell-person">${O(o.full_name,"sm",o.photo_path)}<a href="#/students/${o.id}">${o.full_name}</a></div></td>
          <td data-label="${a("Clase")}">${B(o.class_ids)}</td>
          <td data-label="${a("Edad")}">${o.age??"\u2014"}</td>
          <td data-label="${a("Asistencia")}"><div class="cell-bar">${K(g.rate)}<span>${N(g.rate)}</span></div></td>
          <td data-label="${a("Estado")}">${o.status==="active"?w({cls:"ok"},a("Activo")):w({cls:"muted"},a("Inactivo"))}</td></tr>`})}</tbody></table>
        <p class="muted small pad">${a("{n} alumnos",{n:v.length})}</p></div>`),J("tr[data-href]",d).forEach(o=>{o.onclick=g=>{g.target.closest("a")||(location.hash=o.dataset.href)}})}catch(v){E(v)}};r("#s-q").oninput=ta(n,300),r("#s-class").onchange=n,r("#s-status").onchange=n,n()}async function ha(u,e,n){e===null&&n===void 0&&(n=T()[0]?.id);let t=!!e;e||(e={class_ids:n?[n]:T().filter(c=>c.active).map(c=>c.id),enrollment_date:R(),status:"active"});let m=T().map(c=>c.id),h=(e.class_ids||[]).filter(c=>!m.includes(c));$(u,s`
    ${q(t?a("Editar alumno"):a("Registrar alumno"),t?e.full_name:a("Los campos con * son obligatorios. Pide solo los datos necesarios."))}
    <form class="card form" id="f" novalidate>
      <div class="form-grid">
        <div class="field span-2 photo-field"><span>${a("Foto")} (${a("opcional")})</span>
          <div class="photo-row">${O(e.full_name||"?","lg",e.photo_path)}<label class="btn btn-soft file-btn">${b("camera",18)} ${e.photo_path?a("Cambiar foto"):a("Tomar o elegir foto")}<input type="file" id="f-photo" accept="image/*" hidden></label><span class="muted small" id="f-photo-name"></span></div></div>
        <label class="field span-2"><span>${a("Nombre completo")} *</span><input name="full_name" required minlength="2" maxlength="120" value="${e.full_name||""}"></label>
        <label class="field"><span>${a("Edad")} *</span><input name="age" type="number" min="0" max="120" required inputmode="numeric" value="${e.age??""}"></label>
        <label class="field"><span>${a("Fecha de nacimiento")} (${a("opcional")})</span><input name="birth_date" type="date" value="${e.birth_date||""}"></label>
        <fieldset class="field span-2 class-checks"><legend>${a("Clases y actividades")} *</legend>
          ${T().map(c=>s`<label class="check"><input type="checkbox" data-class="${c.id}" ${e.class_ids?.includes(c.id)?"checked":""}><span>${c.name}</span></label>`)}
          ${h.length?s`<p class="muted small">${a("Tambi\xE9n inscrito en: {list}",{list:B(h)})}</p>`:""}
        </fieldset>
        <label class="field"><span>${a("Fecha de inscripci\xF3n")} *</span><input name="enrollment_date" type="date" required value="${e.enrollment_date||R()}"></label>
        <label class="field"><span>${a("Padre, madre o tutor")} (${a("opcional")})</span><input name="guardian_name" maxlength="120" value="${e.guardian_name||""}"></label>
        <label class="field"><span>${a("Tel\xE9fono de contacto")} (${a("opcional")})</span><input name="guardian_phone" type="tel" maxlength="30" inputmode="tel" value="${e.guardian_phone||""}"></label>
        <label class="field"><span>${a("Estado")}</span><select name="status"><option value="active" ${e.status==="active"?"selected":""}>${a("Activo")}</option><option value="inactive" ${e.status==="inactive"?"selected":""}>${a("Inactivo")}</option></select></label>
        <label class="check span-2"><input type="checkbox" name="guardian_consent" ${e.guardian_consent?"checked":""}><span>${a("El padre, madre o tutor autoriz\xF3 el registro de estos datos")}${e.guardian_consent_date?" ("+_(e.guardian_consent_date)+")":""}</span></label>
      </div>
      <div class="form-actions">
        <a class="btn btn-ghost" href="${t?"#/students/"+e.id:"#/students"}">${a("Cancelar")}</a>
        <button class="btn btn-primary" type="submit">${b("check",18)} ${a("Guardar")}</button>
      </div>
    </form>`);let v=r("#f"),f=null;r("#f-photo").onchange=c=>{f=c.target.files[0]||null;let d=v.querySelector(".photo-row .avatar");f&&d&&(d.style.backgroundImage=`url("${URL.createObjectURL(f)}")`,d.classList.add("has-photo")),r("#f-photo-name").textContent=f?a("Se guardar\xE1 al tocar Guardar"):""},v.onsubmit=async c=>{c.preventDefault();let d=ua(v);if(delete d["f-photo"],d.full_name.length<2)return k(a("Escribe el nombre completo."),"error");if(d.age===""||Number(d.age)<0||Number(d.age)>120)return k(a("Escribe una edad v\xE1lida."),"error");let o=[...h,...J("[data-class]",v).filter(y=>y.checked).map(y=>y.dataset.class)];if(!o.length)return k(a("Elige al menos una clase o actividad."),"error");if(d.birth_date&&d.birth_date>R())return k(a("La fecha de nacimiento no puede ser futura."),"error");let g=r("button[type=submit]",v);g.disabled=!0;try{let y=await sa({...d,id:e.id,class_ids:o,guardian_consent_date:d.guardian_consent&&e.guardian_consent?e.guardian_consent_date:void 0},m);if(f)try{await G(y.id,f)}catch(S){E(new Error(a("El alumno se guard\xF3, pero la foto no: {msg}",{msg:S.message})))}k(t?a("Alumno actualizado"):a("Alumno registrado")),V("#/students/"+y.id)}catch(y){E(y),g.disabled=!1}}}async function I(u,e,n){let t=await H(e);if(!t)return $(u,s`${q(a("Alumno"))}<div class="card">${z(a("No se encontr\xF3 el alumno o no tienes acceso."),"students")}</div>`);let[m,h,v,f]=await Promise.all([M({studentId:e}),ca({studentId:e}),ra({studentId:e}),oa({})]),c=aa(f),d=C(m),o=Z(h),g=Object.entries(j(m,l=>l.class_id)).map(([l,i])=>[l,C(i)]),y=[["summary",a("Resumen")],["attendance",a("Asistencia")],["tasks",a("Tareas")],["observations",a("Observaciones")]];$(u,s`
    <a class="back" href="#/students">${b("left",18)} ${a("Alumnos")}</a>
    <div class="card profile-head">
      <button type="button" class="avatar-edit" id="p-photo" title="${a("Cambiar foto")}" aria-label="${a("Cambiar foto")}" ${t.anonymized?"disabled":""}>${O(t.full_name,"xl",t.photo_path)}<span class="avatar-cam">${b("camera",16)}</span></button>
      <div class="grow"><h1>${t.full_name}</h1>
        <p class="muted">${B(t.class_ids)} · ${t.age!=null?a("{n} a\xF1os",{n:t.age}):a("Edad sin registrar")} · ${t.status==="active"?w({cls:"ok"},a("Activo")):w({cls:"muted"},a("Inactivo"))} ${t.anonymized?w({cls:"info"},a("Anonimizado")):""}</p></div>
      <div class="page-actions">
        <button class="btn btn-soft" id="p-obs">${b("observations",18)} ${a("Observaci\xF3n")}</button>
        ${t.anonymized?"":s`<a class="btn btn-soft" href="#/students/${t.id}/edit">${b("edit",18)} ${a("Editar")}</a>`}
        <a class="btn btn-soft" href="#/reports?student=${t.id}">${b("reports",18)} ${a("Informe")}</a>
      </div>
    </div>
    <div class="tabs">${y.map(([l,i])=>s`<a class="tab ${l===n?"active":""}" href="#/students/${t.id}?tab=${l}">${i}</a>`)}</div>
    <div id="p-body"></div>`);let S=r("#p-body");if(n==="summary"){$(S,s`
      <div class="stats">
        <div class="stat stat-primary"><div><div class="stat-val">${N(d.rate)}</div><div class="stat-label">${a("Asistencia")}</div></div></div>
        <div class="stat stat-ok"><div><div class="stat-val">${d.present+d.late}</div><div class="stat-label">${a("Asistencias")}</div></div></div>
        <div class="stat stat-bad"><div><div class="stat-val">${d.absent}</div><div class="stat-label">${a("Ausencias")}</div><div class="stat-sub">${a("{n} justificadas",{n:d.excused})}</div></div></div>
        <div class="stat stat-warn"><div><div class="stat-val">${d.late}</div><div class="stat-label">${a("Retrasos")}</div><div class="stat-sub">${a("Puntualidad {p}",{p:N(d.punctuality)})}</div></div></div>
        <div class="stat stat-accent"><div><div class="stat-val">${o.delivered+o.late}/${o.total}</div><div class="stat-label">${a("Tareas entregadas")}</div></div></div>
        <div class="stat stat-info"><div><div class="stat-val">${v.length}</div><div class="stat-label">${a("Observaciones")}</div></div></div>
      </div>
      ${g.length>1?s`<div class="card"><div class="card-head"><h3>${a("Asistencia por actividad")}</h3></div>
        <div class="list">${g.map(([p,A])=>s`<div class="list-row"><div><strong>${F(p)}</strong><small>✅ ${A.present} · 🟡 ${A.late} · ❌ ${A.absent} · 🔵 ${A.excused}</small></div><div class="cell-bar w-40">${K(A.rate)}<span>${N(A.rate)}</span></div></div>`)}</div></div>`:""}
      <div class="card"><div class="card-head"><h3>${a("Datos del alumno")}</h3></div>
        <dl class="details">
          <dt>${a("Nombre completo")}</dt><dd>${t.full_name}</dd>
          <dt>${a("Edad")}</dt><dd>${t.age??"\u2014"}</dd>
          <dt>${a("Fecha de nacimiento")}</dt><dd>${_(t.birth_date)}</dd>
          <dt>${a("Clases y actividades")}</dt><dd>${t.class_ids.map(p=>ba()[p]).filter(Boolean).map(p=>s`<span class="badge badge-muted">${p.name} · ${L(p.start_time)}</span> `)}${t.class_ids.length?"":"\u2014"}</dd>
          <dt>${a("Padre, madre o tutor")}</dt><dd>${t.guardian_name||"\u2014"}</dd>
          <dt>${a("Tel\xE9fono de contacto")}</dt><dd>${t.guardian_phone?s`<a href="tel:${t.guardian_phone.replace(/[^\d+]/g,"")}">${t.guardian_phone}</a>`:"\u2014"}</dd>
          <dt>${a("Fecha de inscripci\xF3n")}</dt><dd>${_(t.enrollment_date)}</dd>
          <dt>${a("Autorizaci\xF3n del tutor")}</dt><dd>${t.guardian_consent?a("S\xED")+" \xB7 "+_(t.guardian_consent_date):a("No registrada")}</dd>
          <dt>${a("Registrado por")}</dt><dd>${x(t.created_by)} · ${_(t.created_at)}</dd>
          <dt>${a("\xDAltima modificaci\xF3n")}</dt><dd>${x(t.updated_by)} · ${_(t.updated_at)}</dd>
        </dl>
      </div>
      <div class="card danger-zone"><div class="card-head"><h3>${a("Acciones")}</h3></div>
        <div class="row-wrap">
          ${t.anonymized?"":s`<button class="btn btn-soft" id="p-toggle">${t.status==="active"?a("Desactivar alumno"):a("Reactivar alumno")}</button>`}
          ${Q()&&!t.anonymized?s`<button class="btn btn-soft" id="p-anon">${a("Anonimizar datos")}</button>`:""}
          ${Q()?s`<button class="btn btn-danger" id="p-del">${b("trash",18)} ${a("Eliminar alumno")}</button>`:""}
        </div>
        <p class="muted small">${a("Desactivar conserva todo el historial. Anonimizar borra los datos personales y las observaciones, pero conserva las estad\xEDsticas. Eliminar borra todo de forma permanente.")}</p>
      </div>`);let l=r("#p-toggle");l&&(l.onclick=async()=>{let p=t.status==="active"?"inactive":"active";if(!(p==="inactive"&&!await P(a("\xBFDesactivar a {name}? Su historial se conserva y puedes reactivarlo cuando quieras.",{name:t.full_name}))))try{await da(t.id,p),k(p==="active"?a("Alumno reactivado"):a("Alumno desactivado")),I(u,e,n)}catch(A){E(A)}});let i=r("#p-anon");i&&(i.onclick=async()=>{if(await P(a("Se borrar\xE1n el nombre, los datos de contacto y las observaciones de {name}. Las asistencias y tareas quedan sin identificar. Esto no se puede deshacer.",{name:t.full_name}),{danger:!0,ok:a("Anonimizar")}))try{await na(t.id),k(a("Datos anonimizados")),I(u,e,n)}catch(p){E(p)}});let D=r("#p-del");D&&(D.onclick=async()=>{if(await P(a("\xBFEliminar a {name} y todo su historial (asistencias, tareas y observaciones)? Esto no se puede deshacer.",{name:t.full_name}),{danger:!0,ok:a("Eliminar")}))try{await ia(t.id),k(a("Alumno eliminado")),V("#/students")}catch(p){E(p)}})}if(n==="attendance"){let l=[...m].reverse();$(S,l.length?s`<div class="card table-card"><table class="table responsive"><thead><tr><th>${a("Fecha")}</th><th>${a("Actividad")}</th><th>${a("Estado")}</th><th>${a("Hora de llegada")}</th><th>${a("Nota")}</th><th>${a("Registr\xF3")}</th></tr></thead>
      <tbody>${l.map(i=>s`<tr><td data-label="${a("Fecha")}">${_(i.date)}</td><td data-label="${a("Actividad")}">${F(i.class_id)}</td><td data-label="${a("Estado")}">${w(X[i.status])}</td><td data-label="${a("Hora de llegada")}">${L(i.arrival_time)}</td><td data-label="${a("Nota")}">${i.note||"\u2014"}</td><td data-label="${a("Registr\xF3")}">${x(i.updated_by||i.recorded_by)}</td></tr>`)}</tbody></table></div>`:s`<div class="card">${z(a("Sin registros de asistencia."),"attendance")}</div>`)}if(n==="tasks"){let l=h.map(i=>({...i,task:c[i.task_id]})).sort((i,D)=>(D.task?.due_date||"").localeCompare(i.task?.due_date||""));$(S,l.length?s`<div class="card table-card"><table class="table responsive"><thead><tr><th>${a("Tarea")}</th><th>${a("Entrega")}</th><th>${a("Estado")}</th><th>${a("Observaci\xF3n")}</th></tr></thead>
      <tbody>${l.map(i=>s`<tr><td data-label="${a("Tarea")}"><a href="#/tasks/${i.task_id}">${i.task?.title||a("Tarea de otra clase")}</a></td><td data-label="${a("Entrega")}">${_(i.task?.due_date)}</td><td data-label="${a("Estado")}">${w(Y[i.status])}</td><td data-label="${a("Observaci\xF3n")}">${i.note||"\u2014"}</td></tr>`)}</tbody></table></div>`:s`<div class="card">${z(a("Sin tareas registradas."),"tasks")}</div>`)}n==="observations"&&$(S,v.length?s`<div class="timeline">${v.map(l=>s`<div class="tl-item"><div class="tl-dot">${U[l.category]?.icon}</div><div class="card tl-card">
      <div class="row-between"><strong>${U[l.category]?.label}</strong><span class="muted small">${_(l.date)}</span></div><p>${l.description}</p><span class="muted small">${x(l.author_id)} · ${F(l.class_id)}</span></div></div>`)}</div>`:s`<div class="card">${z(a("Sin observaciones."),"observations")}</div>`);let W=r("#p-photo");W&&!t.anonymized&&(W.onclick=async()=>{await $a({name:t.full_name,photo:t.photo_path,onUpload:l=>G(t.id,l),onRemove:()=>la(t.id)})&&I(u,e,n)}),r("#p-obs").onclick=async()=>{await ma({student:t})&&I(u,e,"observations")}}export{Sa as render};
