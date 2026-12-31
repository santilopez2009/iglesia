import{a as I,b as sa,d as ta}from"./chunk-I3PO6TIP.js";import{C as Q,Oa as ea,Pa as la,Qa as C,T as R,b as x,c as v,ca as w,e as u,ea as V,g as L,h as P,j as U,n as q,o as z,pa as W,t as f,u as G,v as J,w as T,y as h,z as K}from"./chunk-XEQC62Q4.js";import{f as t}from"./chunk-DTRGSZZK.js";import{d as s,e as g,f as i,g as X,i as y,o as Z,p as aa}from"./chunk-LD2YXBR5.js";import"./chunk-QHDNOTBI.js";async function fa(B,ia){if(!ea().length)return g(B,s`${I(t("Calendario"))}${ta()}`);let k=ia.params,e=k.date||v(),n=(k.month||e).slice(0,7)+"-01",r=k.class||"",d=L(n),c=P(n),O=u(n),N=[];for(let a=O.getFullYear()-4;a<=new Date().getFullYear()+1;a++)N.push(a);g(B,s`
    ${I(t("Calendario"),t("Elige un d\xEDa para ver la asistencia, las tareas y las observaciones"))}
    <div class="card filters">
      <select id="c-class" aria-label="${t("Clase")}">${sa(r,{all:!0})}</select>
      <div class="month-nav">
        <button class="icon-btn" id="c-prev" aria-label="${t("Mes anterior")}">${y("left")}</button>
        <select id="c-month" aria-label="${t("Mes")}">${Array.from({length:12},(a,l)=>s`<option value="${l}" ${l===O.getMonth()?"selected":""}>${Q(l)}</option>`)}</select>
        <select id="c-year" aria-label="${t("A\xF1o")}">${N.map(a=>s`<option ${a===O.getFullYear()?"selected":""}>${a}</option>`)}</select>
        <button class="icon-btn" id="c-next" aria-label="${t("Mes siguiente")}">${y("right")}</button>
        <button class="btn btn-soft btn-sm" id="c-today">${t("Hoy")}</button>
      </div>
    </div>
    <div class="cal-layout"><div class="card cal-card" id="c-grid"><div class="loading"><div class="spin"></div></div></div><div id="c-day"></div></div>`);let $=(a,l=e)=>{location.hash=`#/calendar?class=${i("#c-class").value}&month=${a}&date=${l}`},D=a=>{let l=u(n);l.setMonth(l.getMonth()+a),$(x(l).slice(0,8)+"01")};i("#c-prev").onclick=()=>D(-1),i("#c-next").onclick=()=>D(1),i("#c-today").onclick=()=>$(v().slice(0,8)+"01",v());let F=()=>$(`${i("#c-year").value}-${String(Number(i("#c-month").value)+1).padStart(2,"0")}-01`);i("#c-month").onchange=F,i("#c-year").onchange=F,i("#c-class").onchange=()=>$(n);let[na,da,ca,oa]=await Promise.all([w({classId:r||void 0,from:d,to:c}),V({classId:r||void 0,from:d,to:c}),W({classId:r||void 0,from:d,to:c}),R({})]),Y=K(oa),p=h(na,a=>a.date),E=h(da,a=>a.due_date),H=h(ca,a=>a.date),ra=(u(d).getDay()+6)%7,_=[];for(let a=0;a<ra;a++)_.push(null);for(let a=1;a<=u(c).getDate();a++)_.push(`${n.slice(0,8)}${String(a).padStart(2,"0")}`);g(i("#c-grid"),s`
    <div class="cal-head">${[1,2,3,4,5,6,0].map(a=>s`<div>${U(a,"short")}</div>`)}</div>
    <div class="cal-grid">${_.map(a=>{if(!a)return s`<div class="cal-cell blank"></div>`;let l=T(p[a]||[]);return s`<button class="cal-cell ${a===e?"selected":""} ${a===v()?"today":""} ${p[a]?"has":""}" data-date="${a}">
        <span class="cal-num">${Number(a.slice(8))}</span>
        <span class="cal-dots">${p[a]?s`<i class="dot dot-ok" title="${t("Asistencia")}"></i>`:""}${E[a]?s`<i class="dot dot-info" title="${t("Tareas")}"></i>`:""}${H[a]?s`<i class="dot dot-warn" title="${t("Observaciones")}"></i>`:""}</span>
        ${p[a]?s`<span class="cal-rate">${l.rate??"\u2014"}%</span>`:""}</button>`})}</div>
    <div class="cal-legend"><span><i class="dot dot-ok"></i> ${t("Asistencia")}</span><span><i class="dot dot-info"></i> ${t("Tareas")}</span><span><i class="dot dot-warn"></i> ${t("Observaciones")}</span></div>`),X(".cal-cell[data-date]").forEach(a=>{a.onclick=()=>$(n,a.dataset.date)});let j=e>=d&&e<=c?p[e]||[]:await w({classId:r||void 0,date:e}),S=e>=d&&e<=c?E[e]||[]:[],A=e>=d&&e<=c?H[e]||[]:[],$a=h(j,a=>a.class_id);g(i("#c-day"),s`<div class="card">
    <div class="card-head"><h3>${q(e)}</h3></div>
    ${!j.length&&!S.length&&!A.length?Z(t("No hay registros este d\xEDa."),"calendar"):""}
    ${Object.entries($a).map(([a,l])=>{let m=T(l);return s`
      <div class="day-block"><div class="row-between"><h4>${C(a)}</h4><a class="small" href="#/attendance?class=${a}&date=${e}">${t("Corregir")}</a></div>
        <p class="muted small">✅ ${m.present} · 🟡 ${m.late} · ❌ ${m.absent} · 🔵 ${m.excused} · ${t("Asistencia")} ${m.rate??"\u2014"}%</p>
        ${["late","absent","excused","present"].map(b=>{let M=l.filter(o=>o.status===b);return M.length?s`<div class="day-group"><span class="badge badge-${f[b].cls}">${f[b].icon} ${f[b].label} (${M.length})</span>
          <ul>${M.map(o=>s`<li><a href="#/students/${o.student_id}">${Y[o.student_id]?.full_name||"\u2014"}</a>${o.arrival_time?s` <span class="muted">${z(o.arrival_time)}</span>`:""}</li>`)}</ul></div>`:""})}
      </div>`})}
    ${S.length?s`<div class="day-block"><h4>${t("Tareas con entrega este d\xEDa")}</h4>${S.map(a=>s`<a class="list-row" href="#/tasks/${a.id}"><div><strong>${a.title}</strong><small>${C(a.class_id)}</small></div>${y("right",16)}</a>`)}</div>`:""}
    ${A.length?s`<div class="day-block"><h4>${t("Observaciones")}</h4>${A.map(a=>s`<div class="list-row"><div><strong>${J[a.category]?.icon} ${Y[a.student_id]?.full_name||"\u2014"}</strong><small>${a.description}</small><small class="muted">${la(a.author_id)}</small></div></div>`)}</div>`:""}
  </div>`)}export{fa as render};
