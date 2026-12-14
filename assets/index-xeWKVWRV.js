(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();function oe(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function re(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function R(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,a=window.matchMedia("(min-width: 1024px)").matches;let o=e==="dark"||!e&&t?"dark":"light";return a&&(o="light"),document.body.classList.toggle("dark-theme",o==="dark"),o}const ie=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,le=`<img class="brand-symbol brand-logo" src="${ie}" alt="" aria-hidden="true">`,ce=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#about",page:"about",label:"О храме"},{href:"#contacts",page:"contacts",label:"Контакты"}];function de(e){const t=document.getElementById(e);if(!t)return;oe(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${le}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${ce.map(n=>`<a href="${n.href}" data-page="${n.page}" class="${n.page==="home"?"active":""}">${n.label}</a>`).join("")}
                </nav>

                <div class="header-actions">
                    <button class="church-theme-toggle" id="themeToggle" type="button"
                            aria-label="Включить тёмную тему" aria-pressed="false" title="Переключить тему">
                        <span class="theme-sun" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
                                <path d="M12 2.6v2.4M12 19v2.4M2.6 12H5M19 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                            </svg>
                        </span>
                        <span class="theme-candle" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 2.4c-1.4 1.9-2.2 3.2-2.2 4.4a2.2 2.2 0 0 0 4.4 0c0-1.2-.8-2.5-2.2-4.4z" fill="currentColor"/>
                                <path d="M12 6.8v2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                                <rect x="9.2" y="9" width="5.6" height="9" rx="1.3" fill="none" stroke="currentColor" stroke-width="1.7"/>
                                <path d="M7.3 20.2h9.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                            </svg>
                        </span>
                        <span class="theme-knob" aria-hidden="true">
                            <span class="knob-icon knob-sun">
                                <svg viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.9"/>
                                    <path d="M12 2.6v2.4M12 19v2.4M2.6 12H5M19 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
                                </svg>
                            </span>
                            <span class="knob-icon knob-candle">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 2.4c-1.2 1.6-1.9 2.8-1.9 3.8a1.9 1.9 0 0 0 3.8 0c0-1-.7-2.2-1.9-3.8z" fill="currentColor"/>
                                    <path d="M12 6.4v1.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                    <rect x="9.4" y="8.4" width="5.2" height="9" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.6"/>
                                </svg>
                            </span>
                        </span>
                    </button>
                </div>
            </div>
        </header>
    `;const a=document.getElementById("themeToggle"),o=n=>{const s=n==="dark";a.setAttribute("aria-pressed",String(s)),a.setAttribute("aria-label",s?"Включить светлую тему":"Включить тёмную тему")};o(R()),a.addEventListener("click",()=>{o(re())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{o(R())})}const B=new Map;async function L(e){if(B.has(e))return B.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const a=await t.json();return B.set(e,a),a}async function ue(){try{const e=await L("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function ve(){try{const e=await L("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}function he(e){return String(e).padStart(2,"0")}const Y=new Set;async function _(e,t){const a=new Date,o=Number.isInteger(e)?e:a.getFullYear(),n=Number.isInteger(t)?t:a.getMonth(),s=[`./data/schedule/${o}/${he(n+1)}.json`,`./data/schedule/${o}/${n+1}.json`];for(const i of s)if(!Y.has(i))try{const r=await L(i);return r&&r.year===void 0&&(r.year=o),r&&r.monthIndex===void 0&&(r.monthIndex=n),r}catch{Y.add(i)}return null}async function pe(){try{return await L("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function W(){try{return await L("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function ye(){try{const e=await L("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function ge(){try{const e=await L("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Z(e=3){const t=await _();if(!t||!t.days)return[];const{year:a,monthIndex:o}=t,n=new Date;n.setHours(0,0,0,0);const s=Object.keys(t.days).map(Number).sort((l,d)=>l-d),i=(l,d)=>{const y=new Date(a,o,l);return(d.services||[]).map(b=>{const h=b.match(/(\d{1,2}:\d{2})/);return{date:y,day:l,monthIndex:o,time:h?h[1]:"",name:(h?b.replace(h[0],""):b).trim(),saint:d.saint||""}})};let r=[];for(const l of s){const d=t.days[l];if(!(!d||!Array.isArray(d.services)||!d.services.length||new Date(a,o,l)<n)&&(r.push(...i(l,d)),r.length>=e))break}if(!r.length)for(const l of s.slice(0,5)){const d=t.days[l];if(d&&r.push(...i(l,d)),r.length>=e)break}return r.slice(0,e)}async function fe(e=new Date){const t=n=>String(n).padStart(2,"0"),a=`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`,o=[n=>`https://azbyka.ru/days/api/day/${n}`,n=>`https://azbyka.ru/wp-json/az/v1/days/${n}`,n=>`https://azbyka.ru/wp-json/az/v1/calendar/${n}`];for(const n of o)try{const s=await fetch(n(a),{headers:{Accept:"application/json"}});if(!s.ok||!(s.headers.get("content-type")||"").includes("json"))continue;return await s.json()}catch{}return null}const me="https://azbyka.ru/wp-json/az/v1";async function O(e){try{const t=await fetch(`${me}/${e}`,{headers:{Accept:"application/json"}});if(!t.ok)throw new Error(`HTTP ${t.status}`);const a=await t.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(t){return console.warn(`[dataService] Азбука (${e}) недоступна:`,t),null}}function be(){return O("bquote-of-day")}function ke(){return O("question-of-day")}function we(){return O("term-of-day")}function X(){return"./images/common/hero.jpg"}function $e(e,t,a=""){const o="http://www.w3.org/2000/svg",n=document.createElementNS(o,"svg");a&&n.setAttribute("class",a),n.setAttribute("aria-hidden","true"),n.setAttribute("focusable","false");const s=document.createElementNS(o,"use");return s.setAttribute("href",`${e}#${t}`),n.appendChild(s),n}const ee=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Me=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${ee}</svg>`,xe=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Se=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Ee(e){const t=document.getElementById(e);if(!t)return;const a=X();let o=null;try{o=(await Z(1))[0]||null}catch{o=null}const n=o?`${xe[o.date.getDay()]}, ${o.day} ${Se[o.monthIndex]}`:"";t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Me}<span>Русская православная церковь</span></div>
                <h1>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · рабочий посёлок Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${o?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${n}</div>
                    <div class="note-time">${o.time||"—:—"}</div>
                    <div class="note-type">${o.name}</div>
                </aside>`:""}
            </div>
        </section>
    `;const s=t.querySelector(".hero");if(s){const i=new URL(a,document.baseURI).href;s.style.setProperty("--hero-image",`url("${i}")`)}}const A={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${ee}</svg>`,services:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--services" aria-hidden="true" focusable="false" fill="none">
            <path d="M8 4h8v4H8z" stroke="currentColor" stroke-linejoin="round"/>
            <path d="M8 4L4 7v13h4V8h8v12h4V7l-4-3" stroke="currentColor" stroke-linejoin="round"/>
            <path d="M8 11v4M6.5 13h3" stroke="currentColor" stroke-linecap="round"/>
            <path d="M16 11v4M14.5 13h3" stroke="currentColor" stroke-linecap="round"/>
            <path d="M4 16h4M16 16h4" stroke="currentColor"/>
            <path d="M4 18h4M16 18h4" stroke="currentColor"/>
        </svg>`,calendar:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--calendar" aria-hidden="true" focusable="false" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor"/>
            <circle cx="7" cy="5" r="1.5" stroke="currentColor"/>
            <circle cx="12" cy="5" r="1.5" stroke="currentColor"/>
            <circle cx="17" cy="5" r="1.5" stroke="currentColor"/>
            <path d="M3 9h18" stroke="currentColor"/>
            <path d="M8 12v5M6.5 14h3" stroke="currentColor" stroke-linecap="round"/>
            <path d="M12 12h6v6h-6z" stroke="currentColor"/>
            <path d="M14 12v6M16 12v6M12 14h6M12 16h6" stroke="currentColor"/>
            <path d="M14 16l1 1 2-2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,about:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--about" aria-hidden="true" focusable="false" fill="none">
            <path d="M12 2v3M10 3.5h4" stroke="currentColor" stroke-linecap="round"/>
            <path d="M12 5.5C9.5 7 8 9 8 11.5c0 1.5 1.5 2.5 4 2.5s4-1 4-2.5c0-2.5-1.5-4.5-4-6z" stroke="currentColor" stroke-linejoin="round"/>
            <path d="M10 14v2M14 14v2" stroke="currentColor" stroke-linecap="round"/>
            <rect x="7" y="16" width="10" height="6" rx="1" stroke="currentColor"/>
        </svg>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},Le=[{href:"#home",page:"home",label:"Главная",icon:A.home},{href:"#services",page:"services",label:"Службы",icon:A.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:A.calendar},{href:"#about",page:"about",label:"О храме",icon:A.about}],Te=[{href:"#contacts",page:"contacts",label:"Контакты"},{href:"#contacts",page:"contacts",label:"Как добраться"},{href:"#contacts",page:"contacts",label:"Реквизиты"}],Ce=["contacts"];function De(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more" id="mobileMore">
            ${Te.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Le.map(s=>`
                <a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${s.icon}</span>
                    <span class="mobile-nav-label">${s.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${A.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const a=document.getElementById("mobileMore"),o=document.getElementById("mobileMoreBtn"),n=()=>{a.classList.remove("open"),o.classList.remove("active"),o.setAttribute("aria-expanded","false")};o.addEventListener("click",()=>{const s=a.classList.toggle("open");o.classList.toggle("active",s),o.setAttribute("aria-expanded",String(s))}),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",n)}),window.addEventListener("hashchange",()=>{const s=(location.hash||"#home").slice(1);n(),o.classList.toggle("active",Ce.includes(s))})}function Ae(e,t){const a=document.getElementById(e);if(!a||!t)return;a.innerHTML=`
        <div class="next-service-card">
            <div class="next-service-header">
                <div class="dash-title">Ближайшее богослужение</div>
                <div class="dash-badge"></div>
            </div>
            <div class="dash-date">Поиск...</div>
            <div class="dash-services-list"></div>
            <button type="button" class="dash-next-btn" id="dashNext">Далее — к календарю ↓</button>
        </div>
    `;const o=a.querySelector(".dash-title"),n=a.querySelector(".dash-badge"),s=a.querySelector(".dash-date"),i=a.querySelector(".dash-services-list"),r=a.querySelector("#dashNext");r&&r.addEventListener("click",()=>{const h=document.getElementById("schedule");h&&h.scrollIntoView({behavior:"smooth",block:"start"})});const l=new Date;l.setHours(0,0,0,0);let d=null,y=!1;if(l.getFullYear()===t.year&&l.getMonth()===t.monthIndex&&t.days[l.getDate()])d=l.getDate(),y=!0;else for(let h=l.getDate()+1;h<=31;h++)if(t.days[h]){d=h;break}if(d){const h=t.days[d],g=new Date(t.year,t.monthIndex,d),M=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],x=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];if(s.textContent=`${M[g.getDay()]}, ${d} ${x[g.getMonth()]}`,y)o.textContent="Богослужение сегодня",n.textContent="Сегодня",n.className="dash-badge today-badge";else{const k=Math.abs(g-l),v=Math.ceil(k/(1e3*60*60*24));o.textContent="Ближайшее богослужение",n.textContent=`через ${v} ${He(v)}`,n.className="dash-badge future-badge"}let S="";h.services.forEach(k=>{S+=`<div class="service-item">${k}</div>`}),h.saint&&(S+=`<div class="service-saint">${h.saint}</div>`),i.innerHTML=S}else o.textContent="Расписание",s.textContent="Нет данных на этот месяц",i.innerHTML="<p>Пожалуйста, проверьте расписание позже.</p>",n.style.display="none"}function He(e){const t=e%10,a=e%100;return a>=11&&a<=14?"дней":t===1?"день":t>=2&&t<=4?"дня":"дней"}const qe=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],G=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ie=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],V=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];async function Be(e,t,a){const o=document.getElementById(e);if(!o)return;const n=new Date,s={year:Number.isInteger(t)?t:n.getFullYear(),month:Number.isInteger(a)?a:n.getMonth(),view:"month"};let i=null,r=null;o.innerHTML=`
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <div class="cal-nav">
                    <button class="cal-nav-btn" id="calPrev" type="button" aria-label="Предыдущий месяц">‹</button>
                    <h2 class="cal-month-label" id="calMonth"></h2>
                    <button class="cal-nav-btn" id="calNext" type="button" aria-label="Следующий месяц">›</button>
                </div>
                <div class="view-toggle">
                    <button class="view-btn active" type="button" data-view="month">Месяц</button>
                    <button class="view-btn" type="button" data-view="days">Дни</button>
                </div>
            </div>
            <div id="calendar-content"><p class="cal-loading">Загрузка…</p></div>
            <div class="calendar-legend">
                <div class="legend-item"><span class="legend-dot dot-liturgy"></span><span class="legend-text">Литургия</span></div>
                <div class="legend-item"><span class="legend-dot dot-vigil"></span><span class="legend-text">Всенощное</span></div>
                <div class="legend-item"><span class="legend-dot dot-default"></span><span class="legend-text">Молебен</span></div>
                <div class="legend-item"><span class="legend-dot dot-feast"></span><span class="legend-text">Праздник</span></div>
            </div>
        </div>`;const l=o.querySelector("#calendar-content"),d=o.querySelector("#calMonth"),y=o.querySelectorAll(".view-btn");y.forEach(v=>v.addEventListener("click",()=>{s.view=v.dataset.view,y.forEach(u=>u.classList.toggle("active",u===v)),g()})),o.querySelector("#calPrev").addEventListener("click",()=>b(-1)),o.querySelector("#calNext").addEventListener("click",()=>b(1));function b(v){let u=s.month+v,c=s.year;u<0?(u=11,c-=1):u>11&&(u=0,c+=1),s.month=u,s.year=c,h()}async function h(){if(l.innerHTML='<p class="cal-loading">Загрузка…</p>',d.textContent=`${V[s.month]} ${s.year}`,i=await _(s.year,s.month),i&&i.month&&(d.textContent=i.month),i&&i.days){const v=new Date;if(v.getFullYear()===s.year&&v.getMonth()===s.month&&i.days[v.getDate()])r=v.getDate();else{const u=Object.keys(i.days).map(Number).sort((c,p)=>c-p);r=u.length?u[0]:1}}else r=null;g()}function g(){if(!i||!i.days){l.innerHTML=`<div class="cal-empty">Расписание на ${V[s.month].toLowerCase()} ${s.year} пока не опубликовано.</div>`;return}s.view==="days"?k():x()}function M(v){if(!i.weeks)return"";const u=new Date(s.year,s.month,v);let c=new Date(u);u.getDay()!==0&&c.setDate(u.getDate()-u.getDay()),c.getMonth()!==s.month&&(c=new Date(s.year,s.month,v),c.setDate(u.getDate()+(7-u.getDay())));const p=c.getDate();return i.weeks[p]||""}function x(){const v=s.year,u=s.month,c=new Date(v,u+1,0).getDate(),p=new Date(v,u,1).getDay(),w=p===0?6:p-1;let f='<div class="weekdays-row">';f+='<div class="week-col"></div>',f+=qe.map(m=>`<div class="weekday">${m}</div>`).join(""),f+="</div>",f+='<div class="calendar-grid-with-weeks">';let H="";for(let m=0;m<w;m++)f+='<div class="day-cell empty"></div>';for(let m=1;m<=c;m++){const T=new Date(v,u,m);let $="day-cell";(T.getDay()===0||T.getDay()===6)&&($+=" weekend"),T.getDay()===0&&($+=" sunday");const C=i.days[m];C&&C.type==="feast"&&($+=" feast-day"),r===m&&($+=" selected");let P="";const q=M(m);if(q&&q!==H){H=q;const E=q.match(/(\d+)-я/);P=`<div class="week-label">${E?`${E[1]}-я`:""}</div>`}f+='<div class="day-cell-wrapper">',f+=P,f+=`<div class="${$}" data-day="${m}">`,f+=`<div class="day-number">${m}</div>`,C&&C.services&&(f+='<div class="day-services">',C.services.forEach(E=>{let D="dot-default",I="М";E.includes("Литургия")?(D="dot-liturgy",I="Л"):E.includes("Всенощное")?(D="dot-vigil",I="В"):E.includes("Заупокойная")&&(D="dot-default",I="З");const F=E.match(/\d{2}:\d{2}/),ne=F?F[0]:"";f+=`<div class="service-item"><span class="dot ${D}"></span><span class="service-time">${ne} ${I}</span></div>`}),f+="</div>"),f+="</div></div>"}f+="</div>",l.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">${f}</div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,S(l.querySelector("#selected-day-card-container")),l.querySelectorAll(".day-cell[data-day]").forEach(m=>{m.addEventListener("click",()=>{r=parseInt(m.dataset.day,10),x()})})}function S(v){const u=r!=null?i.days[r]:null,c=document.createElement("div");if(c.className="selected-day-card",!u)c.innerHTML=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const p=new Date(s.year,s.month,r);let w="";u.services.forEach($=>{w+=`<div class="card-service-item">${$}</div>`});const f=M(r),H=f?`<div class="card-week">${f}</div>`:"",m=u.saint?`<div class="card-saint">${u.saint}</div>`:"";let T="";u.notes&&u.notes.length>0&&(T=`<div class="card-notes">${u.notes.map($=>`<p>${$}</p>`).join("")}</div>`),c.innerHTML=`
                <div class="card-header">
                    <div class="card-date">${r} ${Ie[s.month]}</div>
                    <div class="card-weekday">${G[p.getDay()]}</div>
                </div>
                <div class="card-body">
                    ${w}
                    ${H}
                    ${m}
                    ${T}
                </div>`}v.innerHTML="",v.appendChild(c),requestAnimationFrame(()=>c.classList.add("visible"))}function k(){let v='<div class="list-view">';for(let u=1;u<=31;u++){const c=i.days[u];if(!c)continue;const p=new Date(s.year,s.month,u);let w="list-card";p.getDay()===0&&(w+=" sunday"),c.type==="feast"&&(w+=" feast-day"),v+=`<div class="${w}">`,v+=`<div class="list-date">${u} — ${G[p.getDay()]}</div>`,v+=`<div class="list-services">${c.services.join(" • ")}</div>`,c.saint&&(v+=`<div class="list-saint">${c.saint}</div>`),v+="</div>"}v+="</div>",l.innerHTML=v}h()}const ze=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function je(e){const t=document.getElementById(e);if(!t)return;const a=await Z(3);if(!a.length){t.innerHTML=`
            <div class="panel nearest-panel">
                <div class="kicker">Приходская жизнь</div>
                <h2>Ближайшие богослужения</h2>
                <p class="panel-intro">Расписание пока не опубликовано.</p>
                <a class="subtle-link" href="#services">Перейти к расписанию →</a>
            </div>`;return}const o=a.map(n=>`
        <div class="service-row">
            <span class="service-date">${n.day} ${ze[n.monthIndex]||""}</span>
            <span class="service-name">${n.name}</span>
            <span class="svc-time">${n.time||"—:—"}</span>
        </div>
    `).join("");t.innerHTML=`
        <div class="panel nearest-panel">
            <div class="kicker">Приходская жизнь</div>
            <h2>Ближайшие богослужения</h2>
            <div class="service-rows">${o}</div>
            <a class="subtle-link" href="#services">Перейти ко всему расписанию →</a>
        </div>
    `}const Ne=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],_e=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Oe(e,t=new Date){const a=document.getElementById(e);if(!a)return;const o=g=>String(g).padStart(2,"0"),n=`${t.getFullYear()}-${o(t.getMonth()+1)}-${o(t.getDate())}`,s=`${Ne[t.getDay()]}, ${t.getDate()} ${_e[t.getMonth()]} ${t.getFullYear()}`;a.innerHTML=`
        <div class="orthodox-cal">
            <div class="orthodox-head">
                <div class="kicker">Православный календарь · Азбука.ру</div>
                <h2>${s}</h2>
            </div>
            <div class="orthodox-body" id="orthodoxBody">
                <p class="orthodox-loading">Загрузка календаря дня…</p>
            </div>
        </div>
    `;const i=a.querySelector("#orthodoxBody");let r=null;try{r=await fe(t)}catch{r=null}if(!r){i.innerHTML=`
            <div class="orthodox-fallback">
                <p>Данные календаря сейчас недоступны — они подгружаются с Азбуки.ру.</p>
                <a class="orthodox-link" href="https://azbyka.ru/days/${n}" target="_blank" rel="noopener">
                    Открыть календарь на Азбуке.ру →
                </a>
            </div>`;return}const l=r.saint||r.memory||r.title||(Array.isArray(r.saints)?r.saints.join("; "):""),d=r.fasting||r.fast||r.food||"",y=Array.isArray(r.readings)?r.readings:[],b=r.troparion||"",h=y.length?`<ul class="orthodox-readings">${y.map(g=>`<li>${g}</li>`).join("")}</ul>`:"";i.innerHTML=`
        ${l?`<div class="orthodox-block"><h3>Память дня</h3><p>${l}</p></div>`:""}
        ${d?`<div class="orthodox-block"><h3>Пост / трапеза</h3><p>${d}</p></div>`:""}
        ${h?`<div class="orthodox-block"><h3>Чтения дня</h3>${h}</div>`:""}
        ${b?`<div class="orthodox-block"><h3>Тропарь</h3><p>${b}</p></div>`:""}
        <a class="orthodox-link" href="https://azbyka.ru/days/${n}" target="_blank" rel="noopener">
            Подробнее на Азбуке.ру →
        </a>
    `}async function Pe(e){const t=document.getElementById(e);if(!t)return;let a="v0.0.0";try{const r=await fetch("./sw.js");if(r.ok){const d=(await r.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(a=d[1])}}catch(r){console.warn("Не удалось получить версию из sw.js",r)}const o="toprotor@protonmail.com",n=encodeURIComponent("Предложение по улучшению сайта храма"),s=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${o}?subject=${n}&body=${s}`;t.innerHTML=`
        <footer class="site-footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-brand-col">
                        <div class="footer-brand">Храм Георгия<br>Победоносца</div>
                        <p>Русская православная церковь<br>рп Монино</p>
                    </div>

                    <div>
                        <div class="footer-title">Разделы</div>
                        <div class="footer-links">
                            <a href="#home">Главная</a>
                            <a href="#services">Расписание</a>
                            <a href="#calendar">Календарь</a>
                            <a href="#about">О храме</a>
                        </div>
                    </div>

                    <div>
                        <div class="footer-title">Контакты</div>
                        <p>рп Монино, ул. Генерала Ковачевича, 19А<br>8 (496) 253-45-25<br>al-bukov@mail.ru</p>
                    </div>

                    <div>
                        <div class="footer-title">Полезное</div>
                        <div class="footer-links">
                            <a href="#contacts">Реквизиты</a>
                            <a href="#contacts">Как добраться</a>
                            <a href="${i}">Обратная связь</a>
                        </div>
                    </div>
                </div>

                <div class="footer-bottom">
                    <span>&copy; ${new Date().getFullYear()} Храм Георгия Победоносца, рп Монино</span>
                    <span class="footer-meta-links">
                        <span>Версия: ${a}</span>
                        <a href="${i}">Обратная связь</a>
                    </span>
                </div>
            </div>
        </footer>
    `}async function Fe(e){const t=document.getElementById(e);if(!t)return;const[a,o,n]=await Promise.all([ve(),ue(),ge()]),s=X();t.innerHTML=`
        <div class="container">
            <section class="page-intro">
                <div class="eyebrow">Наш приход · Монино</div>
                <h1>О храме</h1>
                <p class="lead">История храма, его архитектура и сегодняшняя жизнь прихода на территории военного гарнизона в Монино.</p>
            </section>

            <section class="hero-photo" aria-label="Фотография храма">
                <div class="hero-copy">
                    <div class="eyebrow">Храм Георгия Победоносца</div>
                    <h2>Память о прошлом.<br>Жизнь в настоящем.</h2>
                    <p>История храма складывается из важных событий, труда многих людей и общей веры.</p>
                </div>
            </section>

            <nav class="about-subnav" id="aboutSubnav" aria-label="Разделы о храме">
                <button type="button" class="about-tab active" data-tab="history" aria-selected="true">История</button>
                <button type="button" class="about-tab" data-tab="clergy" aria-selected="false">Настоятель и духовенство</button>
                <button type="button" class="about-tab" data-tab="gallery" aria-selected="false">Галерея</button>
            </nav>

            <section class="section about-panel" data-panel="history" id="history">
                <div class="section-heading">
                    <div><div class="eyebrow">Летопись прихода</div><h2>История храма</h2></div>
                    <p>Три важных этапа — от первых построек до современного облика храма.</p>
                </div>

                <div class="history-shell">
                    <div class="period-tabs" role="tablist" aria-label="Исторические периоды" id="periodTabs"></div>

                    <div class="history-content" id="history-panel" role="tabpanel">
                        <div class="history-image">
                            <img id="period-image" alt="" style="display:none">
                            <div class="image-fallback" style="display:none"><b></b><small></small></div>
                        </div>
                        <div class="history-copy" aria-live="polite">
                            <div class="period-kicker" id="period-kicker"></div>
                            <h3 id="period-title"></h3>
                            <p id="period-text"></p>
                            <div class="note" id="period-note"></div>
                        </div>
                    </div>

                    <div class="history-controls">
                        <div class="step-count" id="step-count"></div>
                        <div class="step-buttons">
                            <button type="button" id="prev-period">← Предыдущий</button>
                            <button type="button" id="next-period">Следующий этап →</button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section about-panel" data-panel="clergy" id="clergy" hidden>
                <div class="section-heading">
                    <div><div class="eyebrow">Духовенство</div><h2>Настоятель и духовенство</h2></div>
                    <p>Пастыри, окормляющие приход храма Георгия Победоносца.</p>
                </div>
                <div class="clergy-grid" id="clergyGrid"></div>
            </section>

            <section class="section about-panel" data-panel="gallery" id="gallery" style="padding-top:5px" hidden>
                <div class="section-heading">
                    <div><div class="eyebrow">Фотографии и воспоминания</div><h2>Храм в разные годы</h2></div>
                    <p>Архивные и современные фотографии, которые помогают увидеть, как менялся храм.</p>
                </div>
                <div class="gallery-filters" id="galleryFilters"></div>
                <div class="gallery-grid" id="galleryGrid"></div>
            </section>
        </div>
    `;const i=t.querySelector(".hero-photo");if(i&&(i.style.backgroundImage=`linear-gradient(90deg, rgba(30,16,14,.86) 0%, rgba(30,16,14,.6) 40%, rgba(30,16,14,.16) 78%, rgba(30,16,14,.05) 100%),url("${s}")`,i.style.backgroundSize="cover",i.style.backgroundPosition="center 48%",i.style.backgroundRepeat="no-repeat"),a.length)Re(t,a);else{const r=t.querySelector(".history-shell");r&&(r.innerHTML='<p class="history-copy">История храма скоро появится.</p>')}We(t,o),Ge(t,n),Ve(t)}function Re(e,t){const a=e.querySelector("#periodTabs"),o=e.querySelector("#period-image"),n=e.querySelector("#history-panel"),s=e.querySelector("#period-kicker"),i=e.querySelector("#period-title"),r=e.querySelector("#period-text"),l=e.querySelector("#period-note"),d=e.querySelector("#step-count"),y=e.querySelector(".image-fallback"),b=y.querySelector("b"),h=y.querySelector("small");let g=0;a.innerHTML=t.map((c,p)=>`
        <button class="period-tab" role="tab" id="tab-${p}" aria-selected="${p===0?"true":"false"}"
                aria-controls="history-panel" data-index="${p}">
            <strong>${c.year}</strong><span>${c.title}</span>
        </button>
    `).join("");const M=[...a.querySelectorAll(".period-tab")],x=c=>{o.style.display="none",o.removeAttribute("src"),y.style.display="flex",b.textContent=c.year,h.textContent=c.title},S=c=>{y.style.display="none",c.image&&!c.placeholder?(o.style.display="block",o.alt=c.alt||c.title||"",o.src=c.image):x(c)};o.addEventListener("error",()=>x(t[g]));const k=c=>{g=(c+t.length)%t.length;const p=t[g];M.forEach((w,f)=>w.setAttribute("aria-selected",f===g?"true":"false")),s.textContent=p.label,i.textContent=p.title,r.textContent=p.text,l.textContent=p.note||"",d.textContent=`Этап ${g+1} из ${t.length}`,n.setAttribute("aria-labelledby",`tab-${g}`),S(p)};M.forEach(c=>c.addEventListener("click",()=>k(Number(c.dataset.index))));const v=e.querySelector("#prev-period"),u=e.querySelector("#next-period");v&&v.addEventListener("click",()=>k(g-1)),u&&u.addEventListener("click",()=>k(g+1)),k(0)}const Ye={exterior:"Внешний вид",history:"Строительство",interior:"Интерьеры",parish_life:"Жизнь прихода",events:"Праздники"};function We(e,t){const a=e.querySelector("#galleryGrid"),o=e.querySelector("#galleryFilters");if(a){if(!t.length){a.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}if(a.innerHTML=t.map(n=>{const s=n.placeholder||!n.src?'<div class="gallery-fallback"></div>':`<img src="${n.src}" alt="${n.alt||n.title||""}" loading="lazy">`;return`<div class="gallery-card" data-category="${n.category||"other"}">${s}<span>${n.title||""}</span></div>`}).join(""),a.querySelectorAll(".gallery-card img").forEach(n=>{n.addEventListener("error",()=>{const s=document.createElement("div");s.className="gallery-fallback",n.replaceWith(s)})}),o){const n=[];if(t.forEach(s=>{s.category&&!n.includes(s.category)&&n.push(s.category)}),n.length>1){o.innerHTML=['<button type="button" class="gallery-filter active" data-filter="all">Все</button>',...n.map(r=>`<button type="button" class="gallery-filter" data-filter="${r}">${Ye[r]||r}</button>`)].join("");const s=[...o.querySelectorAll(".gallery-filter")],i=[...a.querySelectorAll(".gallery-card")];s.forEach(r=>r.addEventListener("click",()=>{s.forEach(d=>d.classList.toggle("active",d===r));const l=r.dataset.filter;i.forEach(d=>{d.style.display=l==="all"||d.dataset.category===l?"":"none"})}))}}}}function Ge(e,t){const a=e.querySelector("#clergyGrid");if(a){if(!t||!t.length){a.innerHTML='<p class="gallery-empty">Информация о духовенстве скоро появится.</p>';return}a.innerHTML=t.map(o=>`
            <article class="clergy-card">
                ${o.placeholder||!o.photo?'<div class="clergy-photo clergy-photo--placeholder">✥</div>':`<img class="clergy-photo" src="${o.photo}" alt="${o.name||""}" loading="lazy">`}
                <div class="clergy-body">
                    <h3>${o.name||""}</h3>
                    ${o.role?`<div class="clergy-role">${o.role}</div>`:""}
                    ${o.description?`<p>${o.description}</p>`:""}
                </div>
            </article>`).join("")}}function Ve(e){const t=e.querySelector("#aboutSubnav");if(!t)return;const a=[...t.querySelectorAll(".about-tab")],o=[...e.querySelectorAll(".about-panel")],n=s=>{a.forEach(i=>{const r=i.dataset.tab===s;i.classList.toggle("active",r),i.setAttribute("aria-selected",r?"true":"false")}),o.forEach(i=>{i.hidden=i.dataset.panel!==s})};a.forEach(s=>s.addEventListener("click",()=>n(s.dataset.tab))),n("history")}async function Ue(e){const t=document.getElementById(e);if(!t)return;const a=await pe();if(!a){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const o=a.working_hours.map(h=>`<li>${h}</li>`).join(""),n="55.828678, 38.201837",[s,i]=n.split(",").map(h=>h.trim()),r=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${n}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${n}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${i},${s}`}];t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${a.title}</h2>
                
                <div class="contacts-grid">
                    <!-- Левая часть: Информация -->
                    <div class="contacts-info">
                        <div class="contacts-highlight">
                            <a href="tel:${a.phone.replace(/[^0-9+]/g,"")}" class="highlight-phone">
                                ${a.phone}
                            </a>
                            <p class="highlight-address">${a.address}</p>
                        </div>

                        <div class="info-row">
                            <span class="info-label">Настоятель</span>
                            <p>${a.rector}</p>
                        </div>

                        ${a.email?`
                        <div class="info-row">
                            <span class="info-label">E-mail</span>
                            <p><a href="mailto:${a.email}">${a.email}</a></p>
                        </div>`:""}

                        <!-- Соцсеть (VK) под email -->
                        ${a.social&&a.social.vk?`
                        <div class="info-row info-social-row">
                            <span class="info-label">Официальная группа</span>
                            <a href="${a.social.vk}" target="_blank" rel="noopener" class="social-link" aria-label="ВКонтакте">
                                <span class="social-link-text">ВКонтакте</span>
                                <span class="social-link-icon" id="social-vk"></span>
                            </a>
                        </div>`:""}

                        <div class="info-row">
                            <span class="info-label">Режим работы</span>
                            <ul class="info-hours">${o}</ul>
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${a.directions}</p>
                                <div class="map-links">
                                    ${r.map(h=>`<a href="${h.url}" target="_blank" rel="noopener" class="btn-route">${h.label}</a>`).join("")}
                                </div>
                            </div>
                            <button class="history-toggle-btn" id="directionsToggle">
                                Как добраться
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Реквизиты -->
                <div class="contacts-requisites">
                    <h3>Реквизиты для пожертвований</h3>
                    <p class="req-org">${a.requisites.organization}</p>
                    <div class="req-grid">
                        <div><strong>ИНН:</strong> ${a.requisites.inn}</div>
                        <div><strong>КПП:</strong> ${a.requisites.kpp}</div>
                        <div><strong>БИК:</strong> ${a.requisites.bik}</div>
                        <div><strong>К/с:</strong> ${a.requisites.ks}</div>
                        <div class="req-full"><strong>Р/с:</strong> ${a.requisites.rs}</div>
                        <div class="req-full"><strong>Банк:</strong> ${a.requisites.bank_name}</div>
                    </div>
                </div>
            </div>
        </section>
    `;const l="./assets/icons/contacts-icons.svg",d=document.getElementById("social-vk");d&&d.appendChild($e(l,"icon-vk","icon-social-small"));const y=document.getElementById("directionsToggle"),b=document.getElementById("directionsContent");y&&b&&y.addEventListener("click",()=>{const h=b.classList.toggle("expanded");y.textContent=h?"Скрыть":"Как добраться"})}function N(e){const t=document.getElementById("infoModal");t&&t.remove();const a=document.createElement("div");a.id="infoModal",a.className="modal-overlay",e.type&&a.classList.add(`info-modal--${e.type}`);const o=e.items?`<ul class="info-list">${e.items.map(r=>`<li>${r}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;a.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${o}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(a),setTimeout(()=>a.classList.add("active"),10);const n=a.querySelector(".modal-close"),s=a.querySelector(".info-btn"),i=()=>{a.classList.remove("active"),setTimeout(()=>a.remove(),300)};n.addEventListener("click",i),s.addEventListener("click",i),a.addEventListener("click",r=>{r.target===a&&i()})}async function Ke(e){const t=document.getElementById(e);if(!t)return;const a={html:`<p>«Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного, дабы всякий верующий в Него, не погиб, но имел жизнь вечную».</p>
               <a href="https://azbyka.ru/biblia/?Jn.3:16" target="_blank" rel="noopener">(Ин. 3:16)</a>`};t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;const o=s=>{const i=document.getElementById("az_quote_wrap");if(!i)return;let r=s.link||"https://azbyka.ru/biblia";if(!s.link&&s.html){const l=String(s.html).match(/href="([^"]+)"/);l&&l[1]&&(r=l[1])}i.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
            
            <!-- Явная кнопка на Азбуку -->
            <div class="quote-actions">
                <a href="${r}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `},n=await be();o(n||a)}function Qe(e,t=null){if(!e)return t;const a=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return a&&a[1]?a[1]:t}function te(e,t,a={}){if(!e||!t||!t.html)return!1;const{label:o,modifier:n="",showButton:s=!0,buttonText:i="Читать на Азбуке.ру →"}=a,r=t.link||Qe(t.html,null),l=s&&!!r;return e.innerHTML=`
        <div class="azbyka-widget ${n}">
            <div class="azbyka-label">${o}</div>
            <div class="azbyka-text">${t.html}</div>
            ${l?`
                <div class="azbyka-actions">
                    <a href="${r}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${i}
                    </a>
                </div>`:""}
        </div>
    `,!0}function ae(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function se(e,t={}){if(!e)return;const{label:a,modifier:o="",message:n="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:i="Перейти на Азбуку.ру →"}=t;e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--empty ${o}">
            <div class="azbyka-label">${a}</div>
            <p class="azbyka-empty">${n}</p>
            ${s?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${i}
                    </a>
                </div>`:""}
        </div>
    `}const z="Вопрос дня";async function Je(e){const t=document.getElementById(e);if(!t)return;ae(t,z);const a=await ke();if(!a){se(t,{label:z,modifier:"azbyka-question",message:"Вопрос дня сейчас недоступен — Азбука.ру не отвечает."});return}te(t,a,{label:z,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const j="Термин дня";async function Ze(e){const t=document.getElementById(e);if(!t)return;ae(t,j);const a=await we();if(!a){se(t,{label:j,modifier:"azbyka-term",message:"Термин дня сейчас недоступен — Азбука.ру не отвечает."});return}te(t,a,{label:j,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Xe="https://azbyka.ru/days/calendar?embed=js,styles,legend,events",et="https://azbyka.ru/",tt=12e3,U=`
<base href="${et}" target="_blank">
<script>
document.addEventListener('click', function (e) {
    var el = e.target;
    var a = el && el.closest ? el.closest('a') : null;
    if (a) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
}, true);
<\/script>`;async function at(e){const t=document.getElementById(e);if(t){t.innerHTML='<p class="calendar-embed-loader">Загрузка календаря…</p>';try{const a=await st(Xe,tt),o=document.createElement("iframe");o.className="calendar-embed-iframe",o.title="Церковный календарь на год — Азбука.ру",o.loading="lazy",o.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"),o.setAttribute("allowfullscreen",""),o.srcdoc=nt(a),t.innerHTML="",t.appendChild(o)}catch(a){console.warn("[CalendarEmbed] Календарь Азбуки.ру недоступен:",a),ot(t)}}}async function st(e,t){const a=new AbortController,o=setTimeout(()=>a.abort(),t);try{const n=await fetch(e,{signal:a.signal,headers:{Accept:"text/html"}});if(!n.ok)throw new Error(`HTTP ${n.status}`);const s=await n.text();if(!s)throw new Error("Пустой ответ");return s}finally{clearTimeout(o)}}function nt(e){return!e||/<base[\s>]/i.test(e)?e:/<head[^>]*>/i.test(e)?e.replace(/<head[^>]*>/i,t=>`${t}
${U}`):`${U}
${e}`}function ot(e){e.innerHTML=`
        <div class="calendar-embed-fallback">
            <p>Календарь сейчас недоступен — Азбука.ру не отвечает.</p>
            <a href="https://azbyka.ru/days/calendar" target="_blank" rel="noopener">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}const rt=["home","services","calendar","about","contacts"];function it(){const e=(location.hash||"#home").slice(1);return rt.includes(e)?e:"home"}let K=!1,Q=!1;function J(){const e=it();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!K&&(K=!0,Oe("orthodox-calendar-root")),e==="calendar"&&!Q&&(Q=!0,at("azbyka-calendar-embed")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date,t=await _(e.getFullYear(),e.getMonth());if(de("header-root"),Ee("hero-root"),De("mobile-nav-root"),Ke("azbyka-quote-root"),Je("azbyka-question-root"),Ze("azbyka-term-root"),Fe("about-root"),Ue("contacts-root"),je("nearest-services-root"),Ae("dashboard-services-root",t),Be("calendar-root",e.getFullYear(),e.getMonth()),!t){const a=document.getElementById("dashboard-services-root");a&&(a.innerHTML="<p>Расписание на этот месяц пока не опубликовано.</p>")}Pe("footer-root"),window.addEventListener("hashchange",J),J(),await lt()});async function lt(){if(!localStorage.getItem("welcome_shown")){N({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const o=await W();o&&localStorage.setItem("app_version",o.version);return}const t=await W();let a=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(N({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),a=!0),localStorage.setItem("app_version",t.version)),a||await ct()}async function ct(){const e=await ye(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let a=[];try{a=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{a=[]}Array.isArray(a)||(a=[]);const o=Date.now(),n=t.find(s=>{if(!s||s.enabled===!1||s.id&&a.includes(s.id))return!1;if(s.until){const i=Date.parse(s.until);if(!Number.isNaN(i)&&o>i)return!1}return!0});n&&(N({type:n.type||"announcement",title:n.title,message:n.message,items:n.items,buttonText:n.buttonText,thanksText:n.thanksText}),n.id&&(a.push(n.id),localStorage.setItem("seen_announcements",JSON.stringify(a))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
