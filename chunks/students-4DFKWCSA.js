import{a as ka}from"./chunk-GE5MCRGO.js";import{a as R,b as ga,d as _a,i as ya}from"./chunk-I3PO6TIP.js";import{$ as pa,A as la,Ka as B,La as T,Ma as wa,Oa as D,Pa as x,Qa as U,Ra as j,T as oa,U as M,W as ca,X as ra,Y as ua,Ya as X,Z as va,_ as V,c as P,ca as J,ea as $a,ia as ma,l as w,o as Q,pa as ba,q as N,t as sa,u as da,ua as ha,v as G,w as L,x as ia,y as H,z as na}from"./chunk-XEQC62Q4.js";import{f as a}from"./chunk-DTRGSZZK.js";import{d as s,e as $,f as o,g as K,i as m,j as A,k as S,m as O,o as z,p as E,q as F,r as fa,s as W}from"./chunk-LD2YXBR5.js";import"./chunk-QHDNOTBI.js";async function Ta(v,e){let[,i,t]=e.parts;return D().length?i==="new"?Aa(v,null,e.params.class):i&&t==="edit"?Aa(v,await M(i)):i?I(v,i,e.params.tab||"summary"):Ea(v,e.params):$(v,s`${R(a("Alumnos"))}${_a()}`)}async function Ea(v,e){$(v,s`
    ${R(a("Alumnos"),a("Fichas de los alumnos de tus clases"),s`<a class="btn btn-primary" href="#/students/new${e.class?"?class="+e.class:""}">${m("plus",18)} ${a("Registrar alumno")}</a>`)}
    <div class="card filters">
      <div class="search-box">${m("search",18)}<input id="s-q" type="search" placeholder="${a("Buscar por nombre\u2026")}" value="${e.q||""}"></div>
      <select id="s-class" aria-label="${a("Clase")}">${ga(e.class||"",{all:!0})}</select>
      <select id="s-status" aria-label="${a("Estado")}">
        <option value="active" ${(e.status||"active")==="active"?"selected":""}>${a("Activos")}</option>
        <option value="inactive" ${e.status==="inactive"?"selected":""}>${a("Inactivos")}</option>
        <option value="all" ${e.status==="all"?"selected":""}>${a("Todos")}</option>
      </select>
    </div>
    <div id="s-list"><div class="loading"><div class="spin"></div></div></div>`);let i=async()=>{let t=o("#s-q").value.trim(),b=o("#s-class").value,f=o("#s-status").value;history.replaceState(null,"","#/students?"+new URLSearchParams({...t&&{q:t},...b&&{class:b},status:f}));try{let[p,g]=await Promise.all([oa({search:t||void 0,classId:b||void 0,status:f==="all"?void 0:f}),J({classId:b||void 0})]),u=H(g,c=>c.student_id),d=o("#s-list");if(!d)return;if(!p.length)return $(d,s`<div class="card">${z(t?a("No hay alumnos que coincidan con la b\xFAsqueda."):a("Todav\xEDa no hay alumnos registrados."),"students")}</div>`);$(d,s`<div class="card table-card"><table class="table responsive">
        <thead><tr><th>${a("Nombre")}</th><th>${a("Clase")}</th><th>${a("Edad")}</th><th>${a("Asistencia")}</th><th>${a("Estado")}</th></tr></thead>
        <tbody>${p.map(c=>{let _=L(u[c.id]||[]);return s`<tr class="clickable" data-href="#/students/${c.id}">
          <td data-label="${a("Nombre")}"><div class="cell-person">${F(c.full_name,"sm",c.photo_path)}<a href="#/students/${c.id}">${c.full_name}</a></div></td>
          <td data-label="${a("Clase")}">${j(c.class_ids)}</td>
          <td data-label="${a("Edad")}">${c.age??"\u2014"}</td>
          <td data-label="${a("Asistencia")}"><div class="cell-bar">${W(_.rate)}<span>${N(_.rate)}</span></div></td>
          <td data-label="${a("Estado")}">${c.status==="active"?E({cls:"ok"},a("Activo")):E({cls:"muted"},a("Inactivo"))}</td></tr>`})}</tbody></table>
        <p class="muted small pad">${a("{n} alumnos",{n:p.length})}</p></div>`),K("tr[data-href]",d).forEach(c=>{c.onclick=_=>{_.target.closest("a")||(location.hash=c.dataset.href)}})}catch(p){S(p)}};o("#s-q").oninput=la(i,300),o("#s-class").onchange=i,o("#s-status").onchange=i,i()}async function Aa(v,e,i){e===null&&i===void 0&&(i=D()[0]?.id);let t=!!e;e||(e={class_ids:i?[i]:D().filter(u=>u.active).map(u=>u.id),enrollment_date:P(),status:"active"});let b=D().map(u=>u.id),f=(e.class_ids||[]).filter(u=>!b.includes(u));$(v,s`
    ${R(t?a("Editar alumno"):a("Registrar alumno"),t?e.full_name:a("Los campos con * son obligatorios. Pide solo los datos necesarios."))}
    <form class="card form" id="f" novalidate>
      <div class="form-grid">
        <div class="field span-2 photo-field"><span>${a("Foto")} (${a("opcional")})</span>
          <div class="photo-row">${F(e.full_name||"?","lg",e.photo_path)}<label class="btn btn-soft file-btn">${m("camera",18)} ${e.photo_path?a("Cambiar foto"):a("Tomar o elegir foto")}<input type="file" id="f-photo" accept="image/*" hidden></label><span class="muted small" id="f-photo-name"></span></div></div>
        <label class="field span-2"><span>${a("Nombre completo")} *</span><input name="full_name" required minlength="2" maxlength="120" value="${e.full_name||""}"></label>
        <label class="field"><span>${a("Edad")} *</span><input name="age" type="number" min="0" max="120" required inputmode="numeric" value="${e.age??""}"></label>
        <label class="field"><span>${a("Fecha de nacimiento")} (${a("opcional")})</span><input name="birth_date" type="date" value="${e.birth_date||""}"></label>
        <fieldset class="field span-2 class-checks"><legend>${a("Clases y actividades")} *</legend>
          ${D().map(u=>s`<label class="check"><input type="checkbox" data-class="${u.id}" ${e.class_ids?.includes(u.id)?"checked":""}><span>${u.name}</span></label>`)}
          ${f.length?s`<p class="muted small">${a("Tambi\xE9n inscrito en: {list}",{list:j(f)})}</p>`:""}
        </fieldset>
        <label class="field"><span>${a("Fecha de inscripci\xF3n")} *</span><input name="enrollment_date" type="date" required value="${e.enrollment_date||P()}"></label>
        <label class="field"><span>${a("Padre, madre o tutor")} (${a("opcional")})</span><input name="guardian_name" maxlength="120" value="${e.guardian_name||""}"></label>
        <label class="field"><span>${a("Tel\xE9fono de contacto")} (${a("opcional")})</span><input name="guardian_phone" type="tel" maxlength="30" inputmode="tel" value="${e.guardian_phone||""}"></label>
        <label class="field"><span>${a("Estado")}</span><select name="status"><option value="active" ${e.status==="active"?"selected":""}>${a("Activo")}</option><option value="inactive" ${e.status==="inactive"?"selected":""}>${a("Inactivo")}</option></select></label>
        <label class="check span-2"><input type="checkbox" name="guardian_consent" ${e.guardian_consent?"checked":""}><span>${a("El padre, madre o tutor autoriz\xF3 el registro de estos datos")}${e.guardian_consent_date?" ("+w(e.guardian_consent_date)+")":""}</span></label>
      </div>
      <div class="form-actions">
        <a class="btn btn-ghost" href="${t?"#/students/"+e.id:"#/students"}">${a("Cancelar")}</a>
        <button class="btn btn-primary" type="submit">${m("check",18)} ${a("Guardar")}</button>
      </div>
    </form>`);let p=o("#f"),g=null;o("#f-photo").onchange=u=>{g=u.target.files[0]||null;let d=p.querySelector(".photo-row .avatar");g&&d&&(d.style.backgroundImage=`url("${URL.createObjectURL(g)}")`,d.classList.add("has-photo")),o("#f-photo-name").textContent=g?a("Se guardar\xE1 al tocar Guardar"):""},p.onsubmit=async u=>{u.preventDefault();let d=fa(p);if(delete d["f-photo"],d.full_name.length<2)return A(a("Escribe el nombre completo."),"error");if(d.age===""||Number(d.age)<0||Number(d.age)>120)return A(a("Escribe una edad v\xE1lida."),"error");let c=[...f,...K("[data-class]",p).filter(y=>y.checked).map(y=>y.dataset.class)];if(!c.length)return A(a("Elige al menos una clase o actividad."),"error");if(d.birth_date&&d.birth_date>P())return A(a("La fecha de nacimiento no puede ser futura."),"error");let _=o("button[type=submit]",p);_.disabled=!0;try{let y=await ca({...d,id:e.id,class_ids:c,guardian_consent_date:d.guardian_consent&&e.guardian_consent?e.guardian_consent_date:void 0},b);if(g)try{await V(y.id,g)}catch(q){S(new Error(a("El alumno se guard\xF3, pero la foto no: {msg}",{msg:q.message})))}A(t?a("Alumno actualizado"):a("Alumno registrado")),X("#/students/"+y.id)}catch(y){S(y),_.disabled=!1}}}async function I(v,e,i){let t=await M(e);if(!t)return $(v,s`${R(a("Alumno"))}<div class="card">${z(a("No se encontr\xF3 el alumno o no tienes acceso."),"students")}</div>`);let[b,f,p,g]=await Promise.all([J({studentId:e}),ma({studentId:e}),ba({studentId:e}),$a({})]),u=na(g),d=L(b),c=ia(f),_=Object.entries(H(b,n=>n.class_id)).map(([n,l])=>[n,L(l)]),y=[["summary",a("Resumen")],["attendance",a("Asistencia")],["tasks",a("Tareas")],["observations",a("Observaciones")]];$(v,s`
    <a class="back" href="#/students">${m("left",18)} ${a("Alumnos")}</a>
    <div class="card profile-head">
      <button type="button" class="avatar-edit" id="p-photo" title="${a("Cambiar foto")}" aria-label="${a("Cambiar foto")}" ${t.anonymized?"disabled":""}>${F(t.full_name,"xl",t.photo_path)}<span class="avatar-cam">${m("camera",16)}</span></button>
      <div class="grow"><h1>${t.full_name}</h1>
        <p class="muted">${j(t.class_ids)} · ${t.age!=null?a("{n} a\xF1os",{n:t.age}):a("Edad sin registrar")} · ${t.status==="active"?E({cls:"ok"},a("Activo")):E({cls:"muted"},a("Inactivo"))} ${t.anonymized?E({cls:"info"},a("Anonimizado")):""}</p></div>
      <div class="page-actions">
        <button class="btn btn-soft" id="p-obs">${m("observations",18)} ${a("Observaci\xF3n")}</button>
        ${t.anonymized?"":s`<a class="btn btn-soft" href="#/students/${t.id}/edit">${m("edit",18)} ${a("Editar")}</a>`}
        <a class="btn btn-soft" href="#/reports?student=${t.id}">${m("reports",18)} ${a("Informe")}</a>
      </div>
    </div>
    <div class="tabs">${y.map(([n,l])=>s`<a class="tab ${n===i?"active":""}" href="#/students/${t.id}?tab=${n}">${l}</a>`)}</div>
    <div id="p-body"></div>`);let q=o("#p-body");if(i==="summary"){$(q,s`
      <div class="stats">
        <div class="stat stat-primary"><div><div class="stat-val">${N(d.rate)}</div><div class="stat-label">${a("Asistencia")}</div></div></div>
        <div class="stat stat-ok"><div><div class="stat-val">${d.present+d.late}</div><div class="stat-label">${a("Asistencias")}</div></div></div>
        <div class="stat stat-bad"><div><div class="stat-val">${d.absent}</div><div class="stat-label">${a("Ausencias")}</div><div class="stat-sub">${a("{n} justificadas",{n:d.excused})}</div></div></div>
        <div class="stat stat-warn"><div><div class="stat-val">${d.late}</div><div class="stat-label">${a("Retrasos")}</div><div class="stat-sub">${a("Puntualidad {p}",{p:N(d.punctuality)})}</div></div></div>
        <div class="stat stat-accent"><div><div class="stat-val">${c.delivered+c.late}/${c.total}</div><div class="stat-label">${a("Tareas entregadas")}</div></div></div>
        <div class="stat stat-info"><div><div class="stat-val">${p.length}</div><div class="stat-label">${a("Observaciones")}</div></div></div>
      </div>
      ${_.length>1?s`<div class="card"><div class="card-head"><h3>${a("Asistencia por actividad")}</h3></div>
        <div class="list">${_.map(([r,k])=>s`<div class="list-row"><div><strong>${U(r)}</strong><small>✅ ${k.present} · 🟡 ${k.late} · ❌ ${k.absent} · 🔵 ${k.excused}</small></div><div class="cell-bar w-40">${W(k.rate)}<span>${N(k.rate)}</span></div></div>`)}</div></div>`:""}
      <div class="card"><div class="card-head"><h3>${a("Datos del alumno")}</h3></div>
        <dl class="details">
          <dt>${a("Nombre completo")}</dt><dd>${t.full_name}</dd>
          <dt>${a("Edad")}</dt><dd>${t.age??"\u2014"}</dd>
          <dt>${a("Fecha de nacimiento")}</dt><dd>${w(t.birth_date)}</dd>
          <dt>${a("Clases y actividades")}</dt><dd>${t.class_ids.map(r=>wa()[r]).filter(Boolean).map(r=>s`<span class="badge badge-muted">${r.name} · ${Q(r.start_time)}</span> `)}${t.class_ids.length?"":"\u2014"}</dd>
          <dt>${a("Padre, madre o tutor")}</dt><dd>${t.guardian_name||"\u2014"}</dd>
          <dt>${a("Tel\xE9fono de contacto")}</dt><dd>${t.guardian_phone?s`<a href="tel:${t.guardian_phone.replace(/[^\d+]/g,"")}">${t.guardian_phone}</a>`:"\u2014"}</dd>
          <dt>${a("Fecha de inscripci\xF3n")}</dt><dd>${w(t.enrollment_date)}</dd>
          <dt>${a("Autorizaci\xF3n del tutor")}</dt><dd>${t.guardian_consent?a("S\xED")+" \xB7 "+w(t.guardian_consent_date):a("No registrada")}</dd>
          <dt>${a("Registrado por")}</dt><dd>${x(t.created_by)} · ${w(t.created_at)}</dd>
          <dt>${a("\xDAltima modificaci\xF3n")}</dt><dd>${x(t.updated_by)} · ${w(t.updated_at)}</dd>
        </dl>
      </div>
      ${!t.anonymized&&(B.settings?.qr_enabled||T())?s`<div class="card"><div class="card-head"><h3>${a("Llegada con c\xF3digo QR")}</h3></div>
        <p class="muted small">${B.settings?.qr_enabled?a("Imprime la tarjeta del alumno o gu\xE1rdala en su tel\xE9fono. Al llegar, el profesor la escanea en Asistencia."):a("La llegada con QR est\xE1 desactivada. El administrador puede activarla en Configuraci\xF3n.")}</p>
        ${B.settings?.qr_enabled?s`<button class="btn btn-soft" id="p-qr">${a("Ver c\xF3digo QR")}</button>`:""}</div>`:""}
      ${T()&&!t.anonymized?s`<div class="card"><div class="card-head"><h3>${a("Acceso del apoderado")}</h3></div>
        <div id="p-guardians" class="muted small">${a("Cargando\u2026")}</div>
        <button class="btn btn-soft" id="p-gaccess">${m("plus",18)} ${a("Dar acceso a un pap\xE1 o mam\xE1")}</button></div>`:""}
      <div class="card danger-zone"><div class="card-head"><h3>${a("Acciones")}</h3></div>
        <div class="row-wrap">
          ${t.anonymized?"":s`<button class="btn btn-soft" id="p-toggle">${t.status==="active"?a("Desactivar alumno"):a("Reactivar alumno")}</button>`}
          ${T()&&!t.anonymized?s`<button class="btn btn-soft" id="p-anon">${a("Anonimizar datos")}</button>`:""}
          ${T()?s`<button class="btn btn-danger" id="p-del">${m("trash",18)} ${a("Eliminar alumno")}</button>`:""}
        </div>
        <p class="muted small">${a("Desactivar conserva todo el historial. Anonimizar borra los datos personales y las observaciones, pero conserva las estad\xEDsticas. Eliminar borra todo de forma permanente.")}</p>
      </div>`);let n=o("#p-qr");n&&(n.onclick=async()=>{let{studentQrDialog:r}=await import("./qr-FGTUVCAJ.js");r(t)});let l=o("#p-gaccess");l&&(ha().then(({guardians:r,invites:k})=>{let ta=r.filter(h=>h.student_ids.includes(t.id)),ea=k.filter(h=>(h.student_ids||[]).includes(t.id));$(o("#p-guardians"),ta.length||ea.length?s`<ul class="plain">${ta.map(h=>s`<li>✅ ${h.full_name||h.email} · ${h.email}</li>`)}${ea.map(h=>s`<li>⏳ ${h.full_name||h.email} · ${h.email} (${a("pendiente")})</li>`)}</ul>`:a("Ning\xFAn apoderado tiene acceso todav\xEDa."))}).catch(()=>$(o("#p-guardians"),"")),l.onclick=async()=>{let{guardianDialog:r}=await import("./admin-TDFISUCK.js");await r({full_name:t.guardian_name||"",studentIds:[t.id]})&&I(v,e,i)});let C=o("#p-toggle");C&&(C.onclick=async()=>{let r=t.status==="active"?"inactive":"active";if(!(r==="inactive"&&!await O(a("\xBFDesactivar a {name}? Su historial se conserva y puedes reactivarlo cuando quieras.",{name:t.full_name}))))try{await ra(t.id,r),A(r==="active"?a("Alumno reactivado"):a("Alumno desactivado")),I(v,e,i)}catch(k){S(k)}});let Z=o("#p-anon");Z&&(Z.onclick=async()=>{if(await O(a("Se borrar\xE1n el nombre, los datos de contacto y las observaciones de {name}. Las asistencias y tareas quedan sin identificar. Esto no se puede deshacer.",{name:t.full_name}),{danger:!0,ok:a("Anonimizar")}))try{await va(t.id),A(a("Datos anonimizados")),I(v,e,i)}catch(r){S(r)}});let aa=o("#p-del");aa&&(aa.onclick=async()=>{if(await O(a("\xBFEliminar a {name} y todo su historial (asistencias, tareas y observaciones)? Esto no se puede deshacer.",{name:t.full_name}),{danger:!0,ok:a("Eliminar")}))try{await ua(t.id),A(a("Alumno eliminado")),X("#/students")}catch(r){S(r)}})}if(i==="attendance"){let n=[...b].reverse();$(q,n.length?s`<div class="card table-card"><table class="table responsive"><thead><tr><th>${a("Fecha")}</th><th>${a("Actividad")}</th><th>${a("Estado")}</th><th>${a("Hora de llegada")}</th><th>${a("Nota")}</th><th>${a("Registr\xF3")}</th></tr></thead>
      <tbody>${n.map(l=>s`<tr><td data-label="${a("Fecha")}">${w(l.date)}</td><td data-label="${a("Actividad")}">${U(l.class_id)}</td><td data-label="${a("Estado")}">${E(sa[l.status])}</td><td data-label="${a("Hora de llegada")}">${Q(l.arrival_time)}</td><td data-label="${a("Nota")}">${l.note||"\u2014"}</td><td data-label="${a("Registr\xF3")}">${x(l.updated_by||l.recorded_by)}</td></tr>`)}</tbody></table></div>`:s`<div class="card">${z(a("Sin registros de asistencia."),"attendance")}</div>`)}if(i==="tasks"){let n=f.map(l=>({...l,task:u[l.task_id]})).sort((l,C)=>(C.task?.due_date||"").localeCompare(l.task?.due_date||""));$(q,n.length?s`<div class="card table-card"><table class="table responsive"><thead><tr><th>${a("Tarea")}</th><th>${a("Entrega")}</th><th>${a("Estado")}</th><th>${a("Observaci\xF3n")}</th></tr></thead>
      <tbody>${n.map(l=>s`<tr><td data-label="${a("Tarea")}"><a href="#/tasks/${l.task_id}">${l.task?.title||a("Tarea de otra clase")}</a></td><td data-label="${a("Entrega")}">${w(l.task?.due_date)}</td><td data-label="${a("Estado")}">${E(da[l.status])}</td><td data-label="${a("Observaci\xF3n")}">${l.note||"\u2014"}</td></tr>`)}</tbody></table></div>`:s`<div class="card">${z(a("Sin tareas registradas."),"tasks")}</div>`)}i==="observations"&&$(q,p.length?s`<div class="timeline">${p.map(n=>s`<div class="tl-item"><div class="tl-dot">${G[n.category]?.icon}</div><div class="card tl-card">
      <div class="row-between"><strong>${G[n.category]?.label}</strong><span class="muted small">${w(n.date)}</span></div><p>${n.description}</p><span class="muted small">${x(n.author_id)} · ${U(n.class_id)} · ${n.shared_with_guardian?a("La ve el apoderado"):a("Solo profesores")}</span></div></div>`)}</div>`:s`<div class="card">${z(a("Sin observaciones."),"observations")}</div>`);let Y=o("#p-photo");Y&&!t.anonymized&&(Y.onclick=async()=>{await ya({name:t.full_name,photo:t.photo_path,onUpload:n=>V(t.id,n),onRemove:()=>pa(t.id)})&&I(v,e,i)}),o("#p-obs").onclick=async()=>{await ka({student:t})&&I(v,e,"observations")}}export{Ta as render};
