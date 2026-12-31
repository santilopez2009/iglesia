import{a as I}from"./chunk-T3K3LXSZ.js";import"./chunk-I3PO6TIP.js";import{Ba as B,E as R,Ka as M,c as p,l as d,n as H,o as T,sa as q,t as $,u as L,v as A}from"./chunk-XEQC62Q4.js";import{f as t,k as F,l as G}from"./chunk-DTRGSZZK.js";import{d as l,e as r,f as m,g,i,j as h,k as U,l as V,o as b,r as z}from"./chunk-LD2YXBR5.js";import"./chunk-QHDNOTBI.js";var f=null,o="att";async function K(n){let[c,N]=await Promise.all([q(),B().catch(()=>[])]),k=M.guardian;if(!c.length)return r(n,l`<div class="card empty-card center">${i("user",40)}
      <h2>${t("Hola, {name}",{name:k.full_name||""})}</h2>
      <p>${t("Todav\xEDa no hay alumnos vinculados a tu cuenta. P\xEDdele al administrador de la iglesia que te vincule con tu hijo.")}</p></div>`);c.find(a=>a.id===f)||(f=c[0].id);let e=c.find(a=>a.id===f),S=N.filter(a=>!a.event_date||a.event_date>=p()).slice(0,3),y=e.attendance.slice(0,12),w=e.attendance[0]?.date,v=e.attendance.filter(a=>a.date===w),u=e.tasks.filter(a=>a.due_date<=p()).slice(0,8),O=u.filter(a=>a.status==="delivered"||a.status==="late").length,_=u.filter(a=>a.status==="not_delivered"),j=e.conduct.slice(0,20),C=e.conduct.filter(a=>a.category==="improve").slice(0,1)[0],D=y.filter(a=>a.status==="late").length,E=y.filter(a=>a.status==="absent").length;r(n,l`
    <div class="parent-head">
      <h1>${t("Hola, {name}",{name:(k.full_name||"").split(" ")[0]||""})} 👋</h1>
      <p class="muted">${t("Aqu\xED ves c\xF3mo le va a tu hijo en la iglesia.")}</p>
    </div>
    ${F("parent")}
    ${c.length>1?l`<div class="kid-chips" role="tablist">${c.map(a=>l`<button class="chip ${a.id===e.id?"on":""}" data-kid="${a.id}" role="tab" aria-selected="${a.id===e.id}">${a.full_name.split(" ")[0]}</button>`)}</div>`:""}
    <div class="card kid-card">
      <div class="kid-title"><span class="avatar lg"><b>${e.full_name.split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase()}</b></span>
        <div><h2>${e.full_name}</h2><small class="muted">${e.classes.join(" \xB7 ")||""}</small></div></div>
      <div class="kid-tiles">
        <button class="kid-tile" data-tab="att">
          <span class="kt-ico">${v.length?v.some(a=>a.status==="absent")?"\u274C":v.some(a=>a.status==="late")?"\u{1F7E1}":"\u2705":"\u2014"}</span>
          <strong>${t("Asistencia")}</strong>
          <small>${w?t("\xDAltimo registro: {d}",{d:d(w)}):t("Sin registros todav\xEDa")}</small>
          ${v.map(a=>l`<small>${a.class}: ${$[a.status]?.label}${a.arrival_time&&a.status!=="absent"?" \xB7 "+T(a.arrival_time):""}</small>`)}
          ${D||E?l`<small class="kt-note">${t("\xDAltimas {n} clases: {a} atrasos, {b} faltas",{n:y.length,a:D,b:E})}</small>`:""}
        </button>
        <button class="kid-tile" data-tab="tasks">
          <span class="kt-ico">${u.length?_.length?"\u274C":"\u2705":"\u2014"}</span>
          <strong>${t("Tareas")}</strong>
          <small>${u.length?t("{a} de {b} entregadas",{a:O,b:u.length}):t("Sin tareas todav\xEDa")}</small>
          ${_[0]?l`<small class="kt-note">${t("Falta: {title}",{title:_[0].title})}</small>`:""}
        </button>
        <button class="kid-tile" data-tab="conduct">
          <span class="kt-ico">${C?"\u26A0\uFE0F":j.length?"\u{1F31F}":"\u2014"}</span>
          <strong>${t("Conducta")}</strong>
          <small>${j.length?C?t("Hay una observaci\xF3n para conversar ({d})",{d:d(C.date)}):t("Sin problemas de conducta"):t("Sin observaciones todav\xEDa")}</small>
        </button>
      </div>
      <div class="tabs" role="tablist">
        <button class="tab ${o==="att"?"active":""}" data-tab="att">${i("attendance",16)} ${t("Asistencia")}</button>
        <button class="tab ${o==="tasks"?"active":""}" data-tab="tasks">${i("tasks",16)} ${t("Tareas")}</button>
        <button class="tab ${o==="conduct"?"active":""}" data-tab="conduct">${i("observations",16)} ${t("Conducta")}</button>
      </div>
      <div id="kid-list"></div>
    </div>
    <div class="card"><div class="card-head"><h3>${i("bell",18)} ${t("Avisos de la iglesia")}</h3></div>
      ${S.length?I(S):b(t("No hay avisos por ahora."),"bell")}</div>
    <div class="card parent-account">
      <div class="card-head"><h3>${i("user",18)} ${t("Mi cuenta")}</h3></div>
      <p class="small muted">${k.email}</p>
      <div class="row-wrap"><button class="btn btn-soft" id="pw-btn">${t("Cambiar contrase\xF1a")}</button></div>
      <p class="small muted">${t("Solo ves la informaci\xF3n de tu hijo. Las notas internas de los profesores y los datos de otros alumnos no se muestran.")}</p>
    </div>`),G(n);let P=()=>{let a=m("#kid-list");g(".tabs .tab",n).forEach(s=>s.classList.toggle("active",s.dataset.tab===o)),o==="att"?r(a,e.attendance.length?l`<ul class="plist">${e.attendance.slice(0,40).map(s=>l`<li>
        <span class="pl-ico">${$[s.status]?.icon}</span><div><strong>${$[s.status]?.label}</strong><small>${H(s.date)} · ${s.class}${s.arrival_time&&s.status!=="absent"&&s.status!=="excused"?" \xB7 "+t("lleg\xF3 a las {t}",{t:T(s.arrival_time)}):""}</small></div></li>`)}</ul>`:b(t("Todav\xEDa no hay asistencia registrada."),"attendance")):o==="tasks"?r(a,e.tasks.length?l`<ul class="plist">${e.tasks.slice(0,40).map(s=>l`<li>
        <span class="pl-ico">${s.due_date>p()&&s.status==="pending"?"\u{1F4D8}":L[s.status]?.icon}</span><div><strong>${s.title}</strong><small>${d(s.due_date)} · ${s.due_date>p()&&s.status==="pending"?t("Para el {d}",{d:d(s.due_date)}):L[s.status]?.label}</small></div></li>`)}</ul>`:b(t("Todav\xEDa no hay tareas."),"tasks")):r(a,e.conduct.length?l`<ul class="plist">${e.conduct.slice(0,40).map(s=>l`<li class="${s.category==="improve"?"warn":""}">
        <span class="pl-ico">${A[s.category]?.icon}</span><div><strong>${A[s.category]?.label}</strong><small>${d(s.date)}</small><p>${s.description}</p></div></li>`)}</ul>`:b(t("Los profesores todav\xEDa no han compartido observaciones."),"observations"))};P(),g("[data-tab]",n).forEach(a=>{a.onclick=()=>{o=a.dataset.tab,P(),a.classList.contains("kid-tile")&&m("#kid-list").scrollIntoView?.({behavior:"smooth",block:"start"})}}),g("[data-kid]",n).forEach(a=>{a.onclick=()=>{f=a.dataset.kid,K(n)}}),m("#pw-btn").onclick=()=>V({title:t("Cambiar contrase\xF1a"),body:l`<form id="pf" class="form"><label class="field"><span>${t("Contrase\xF1a nueva (m\xEDnimo 8 caracteres)")}</span><input type="password" name="p1" minlength="8" autocomplete="new-password"></label>
      <label class="field"><span>${t("Repite la contrase\xF1a")}</span><input type="password" name="p2" minlength="8" autocomplete="new-password"></label></form>`,actions:[{label:t("Cancelar"),value:null},{label:t("Guardar"),cls:"btn-primary",handler:async a=>{let s=z(m("#pf",a));if((s.p1||"").length<8)return h(t("La contrase\xF1a debe tener al menos 8 caracteres."),"error"),!1;if(s.p1!==s.p2)return h(t("Las contrase\xF1as no coinciden."),"error"),!1;try{return await R.updatePassword(s.p1),h(t("Contrase\xF1a actualizada.")),!0}catch(J){return U(J),!1}}}]})}export{K as render};
