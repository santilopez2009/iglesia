import{a as L}from"./chunk-I3PO6TIP.js";import{Ba as w,Ca as _,Da as E,La as P,c as d,e as y,n as h,o as g}from"./chunk-XEQC62Q4.js";import{f as e,k,l as S}from"./chunk-DTRGSZZK.js";import{d as s,e as x,f as u,g as f,i as n,j as c,k as v,l as A,m as D,o as N,r as T}from"./chunk-LD2YXBR5.js";var C=t=>{if(!t)return s`<span class="news-date">${n("bell",20)}</span>`;let l=y(t);return s`<span class="news-date"><b>${l.getDate()}</b><small>${new Intl.DateTimeFormat(document.documentElement.lang||"es",{month:"short"}).format(l)}</small></span>`};function j(t,{admin:l=!1}={}){return s`<ul class="news-list">${t.map(a=>s`<li class="news-item ${a.event_date&&a.event_date<d()?"past":""}">
    ${C(a.event_date)}
    <div class="grow"><strong>${a.title}</strong>
      <small>${a.event_date?h(a.event_date):""}${a.event_time?" \xB7 "+g(a.event_time):""}${a.place?" \xB7 "+a.place:""}</small>
      ${a.body?s`<p>${a.body}</p>`:""}
      ${l&&a.audience==="staff"?s`<span class="badge badge-muted">${e("Solo profesores")}</span>`:""}</div>
    ${l?s`<div class="row-wrap"><button class="icon-btn" data-edit="${a.id}" aria-label="${e("Editar")}">${n("edit",18)}</button><button class="icon-btn" data-del="${a.id}" aria-label="${e("Eliminar")}">${n("trash",18)}</button></div>`:""}
  </li>`)}</ul>`}async function F(t){let l=await w(),a=P(),o=l.filter(i=>!i.event_date||i.event_date>=d()),$=l.filter(i=>i.event_date&&i.event_date<d()).reverse().slice(0,20);x(t,s`
    ${L(e("Avisos de la iglesia"),e("Reuniones, salidas y cambios de horario"),a?s`<button class="btn btn-primary" id="n-new">${n("plus",18)} ${e("Nuevo aviso")}</button>`:"")}
    ${k("news")}
    <div class="card"><div class="card-head"><h3>${e("Pr\xF3ximos")}</h3></div>${o.length?j(o,{admin:a}):N(a?e('No hay avisos. Toca "Nuevo aviso" para publicar uno.'):e("No hay avisos por ahora."),"bell")}</div>
    ${$.length?s`<details class="card"><summary><strong>${e("Avisos pasados")}</strong></summary>${j($,{admin:a})}</details>`:""}`),S(t);let p=()=>F(t),b=u("#n-new");b&&(b.onclick=async()=>{await q()&&p()}),f("[data-edit]",t).forEach(i=>{i.onclick=async()=>{await q(l.find(r=>r.id===i.dataset.edit))&&p()}}),f("[data-del]",t).forEach(i=>{i.onclick=async()=>{let r=l.find(m=>m.id===i.dataset.del);if(await D(e('\xBFEliminar el aviso "{title}"?',{title:r.title}),{danger:!0,ok:e("Eliminar")}))try{await E(r.id),c(e("Aviso eliminado")),p()}catch(m){v(m)}}})}function q(t=null){return A({title:t?e("Editar aviso"):e("Nuevo aviso"),body:s`<form id="nf" class="form" novalidate>
      <label class="field"><span>${e("T\xEDtulo")} *</span><input name="title" required maxlength="150" value="${t?.title||""}" placeholder="${e("Ej: Salida al parque")}"></label>
      <div class="form-grid">
        <label class="field"><span>${e("Fecha")}</span><input type="date" name="event_date" value="${t?.event_date||""}"></label>
        <label class="field"><span>${e("Hora")}</span><input type="time" name="event_time" value="${t?.event_time?.slice(0,5)||""}"></label>
      </div>
      <label class="field"><span>${e("Lugar")}</span><input name="place" maxlength="150" value="${t?.place||""}"></label>
      <label class="field"><span>${e("Detalle")}</span><textarea name="body" rows="3" maxlength="3000" placeholder="${e("Ej: Traer colaci\xF3n y agua")}">${t?.body||""}</textarea></label>
      <label class="field"><span>${e("\xBFQui\xE9n lo ve?")}</span><select name="audience">
        <option value="all" ${t?.audience!=="staff"?"selected":""}>${e("Profesores y apoderados")}</option>
        <option value="staff" ${t?.audience==="staff"?"selected":""}>${e("Solo profesores")}</option></select></label>
    </form>`,actions:[{label:e("Cancelar"),value:null},{label:e("Publicar"),cls:"btn-primary",handler:async l=>{let a=T(u("#nf",l));if(!a.title||a.title.length<2)return c(e("Escribe un t\xEDtulo."),"error"),!1;try{let o=await _({...a,id:t?.id});return c(t?e("Aviso actualizado"):e("Aviso publicado")),o}catch(o){return v(o),!1}}}]})}export{j as a,F as b,q as c};
