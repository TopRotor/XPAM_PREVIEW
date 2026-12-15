(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();function we(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Le(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function te(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,a=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return a&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Me=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,Se=`<img class="brand-symbol brand-logo" src="${Me}" alt="" aria-hidden="true">`,Ee=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Te=Ee.filter(e=>e.page!=="calendar");function xe(e){const t=document.getElementById(e);if(!t)return;we(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Se}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Te.map(n=>`<a href="${n.href}" data-page="${n.page}" class="${n.page==="home"?"active":""}">${n.label}</a>`).join("")}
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
    `;const a=document.getElementById("themeToggle"),r=n=>{const s=n==="dark";a.setAttribute("aria-pressed",String(s)),a.setAttribute("aria-label",s?"Включить светлую тему":"Включить тёмную тему")};r(te()),a.addEventListener("click",()=>{r(Le())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(te())})}const F=new Map;async function D(e){if(F.has(e))return F.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const a=await t.json();return F.set(e,a),a}async function Ae(){try{const e=await D("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Ce(){try{const e=await D("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Ie(){try{const e=await D("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function He(){try{return await D("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function De(e){return String(e).padStart(2,"0")}const ae=new Set;async function ue(e,t){const a=new Date,r=Number.isInteger(e)?e:a.getFullYear(),n=Number.isInteger(t)?t:a.getMonth(),s=[`./data/schedule/${r}/${De(n+1)}.json`,`./data/schedule/${r}/${n+1}.json`];for(const o of s)if(!ae.has(o))try{const i=await D(o);return i&&i.year===void 0&&(i.year=r),i&&i.monthIndex===void 0&&(i.monthIndex=n),i}catch{ae.add(o)}return null}async function he(){try{return await D("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function R(){try{return await D("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function se(){try{return await D("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function qe(){try{const e=await D("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function Be(){try{const e=await D("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function pe(e=3){const t=await ue();if(!t||!t.days)return[];const{year:a,monthIndex:r}=t,n=new Date;n.setHours(0,0,0,0);const s=Object.keys(t.days).map(Number).sort((h,p)=>h-p),o=(h,p)=>{const f=new Date(a,r,h);return(p.services||[]).map($=>{const L=$.match(/(\d{1,2}:\d{2})/);return{date:f,day:h,monthIndex:r,time:L?L[1]:"",name:(L?$.replace(L[0],""):$).trim(),saint:p.saint||""}})},i=(h,p)=>{const f=[];let $=0;for(const L of h){const T=t.days[L];if(!(!T||!Array.isArray(T.services)||!T.services.length)&&(f.push(...o(L,T)),$+=1,$>=p))break}return f},c=s.filter(h=>{const p=t.days[h];return!p||!Array.isArray(p.services)||!p.services.length?!1:new Date(a,r,h)>=n});let d=i(c,e);return d.length||(d=i(s,e)),d}const _e="https://azbyka.ru/wp-json/az/v1";async function G(e){try{const t=await fetch(`${_e}/${e}`,{headers:{Accept:"application/json"}});if(!t.ok)throw new Error(`HTTP ${t.status}`);const a=await t.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(t){return console.warn(`[dataService] Азбука (${e}) недоступна:`,t),null}}function je(){return G("bquote-of-day")}function Ne(){return G("question-of-day")}function ze(){return G("term-of-day")}function Oe(){return"./images/common/hero.jpg"}function me(e,t,a=""){const r="http://www.w3.org/2000/svg",n=document.createElementNS(r,"svg");a&&n.setAttribute("class",a),n.setAttribute("aria-hidden","true"),n.setAttribute("focusable","false");const s=document.createElementNS(r,"use");return s.setAttribute("href",`${e}#${t}`),n.appendChild(s),n}const ve=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Pe=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${ve}</svg>`,Re=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],We=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Fe(e){const t=document.getElementById(e);if(!t)return;const a=Oe();let r=[];try{r=await pe(1)}catch{r=[]}const n=r.length?r[0]:null,s=n?`${Re[n.date.getDay()]}, ${n.day} ${We[n.monthIndex]}`:"",o=r.length===1?`<div class="note-time">${n.time||"—:—"}</div>
           <div class="note-type">${n.name}</div>`:`<ul class="note-services">
               ${r.map(c=>`
                   <li class="note-service">
                       <span class="note-service-time">${c.time||"—:—"}</span>
                       <span class="note-service-name">${c.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Pe}<span>Русская православная церковь</span></div>
                <h1>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · рабочий посёлок Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${n?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${s}</div>
                    ${o}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const i=t.querySelector(".hero");if(i){const c=new URL(a,document.baseURI).href;i.style.setProperty("--hero-image",`url("${c}")`)}}const Ue=new URL("./assets/icons/chram.png",document.baseURI).href,z={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${ve}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Ue}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},Ve=[{href:"#home",page:"home",label:"Главная",icon:z.home},{href:"#services",page:"services",label:"Службы",icon:z.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:z.calendar},{href:"#church",page:"church",label:"О храме",icon:z.about}],Ye=Ve.filter(e=>e.page!=="calendar"),Ge=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],Ke=["gallery","contacts"];function Qe(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function Je(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Ge.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Ye.map(i=>`
                <a href="${i.href}" data-page="${i.page}" class="${i.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${i.icon}</span>
                    <span class="mobile-nav-label">${i.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${z.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const a=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),n=document.getElementById("mobileMoreBackdrop"),s=()=>{const i=a.classList.contains("open"),c=Ke.includes(Qe());r.classList.toggle("active",i||c),r.setAttribute("aria-expanded",String(i)),n&&n.classList.toggle("open",i)},o=()=>{a.classList.remove("open"),s()};r.addEventListener("click",()=>{a.classList.toggle("open"),s()}),n&&n.addEventListener("click",o),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",o)}),R().then(i=>{const c=i&&i.social&&i.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",o),a.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",o),s()}function Ze(e,t={}){const a=document.getElementById(e);if(!a)return;const r=typeof t=="boolean"?t:!!t.compact,n=new Date().getHours();let s="Добро пожаловать";n>=5&&n<12?s="Доброе утро":n>=12&&n<18?s="Добрый день":s="Добрый вечер";const o=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${o.getDate()} ${c[o.getMonth()]}, ${i[o.getDay()]}`;a.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${s},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const ne=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Xe=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],re=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],oe=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];async function et(e,t,a){const r=document.getElementById(e);if(!r)return;const n=new Date,s={year:Number.isInteger(t)?t:n.getFullYear(),month:Number.isInteger(a)?a:n.getMonth(),view:"days",expanded:!1};let o=null,i=null;r.innerHTML=`
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <div class="cal-nav">
                    <button class="cal-nav-btn" id="calPrev" type="button" aria-label="Предыдущий месяц">‹</button>
                    <h2 class="cal-month-label" id="calMonth"></h2>
                    <button class="cal-nav-btn" id="calNext" type="button" aria-label="Следующий месяц">›</button>
                </div>
                <div class="view-toggle" role="group" aria-label="Вид расписания">
                    <button class="view-btn active" type="button" data-view="days" aria-label="Дни" title="Дни" aria-pressed="true">
                        <svg class="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
                            <path d="M9 6h11M9 12h11M9 18h11"/>
                            <circle cx="4" cy="6" r="1.1" fill="currentColor" stroke="none"/>
                            <circle cx="4" cy="12" r="1.1" fill="currentColor" stroke="none"/>
                            <circle cx="4" cy="18" r="1.1" fill="currentColor" stroke="none"/>
                        </svg>
                    </button>
                    <button class="view-btn" type="button" data-view="month" aria-label="Месяц" title="Месяц" aria-pressed="false">
                        <svg class="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                            <rect x="3" y="5" width="18" height="16" rx="2"/>
                            <path d="M3 10h18M8 3v4M16 3v4"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div id="calendar-content"><p class="cal-loading">Загрузка…</p></div>
            <div class="calendar-legend">
                <div class="legend-item"><span class="legend-dot dot-liturgy"></span><span class="legend-text">Литургия</span></div>
                <div class="legend-item"><span class="legend-dot dot-vigil"></span><span class="legend-text">Всенощное</span></div>
                <div class="legend-item"><span class="legend-dot dot-default"></span><span class="legend-text">Молебен</span></div>
                <div class="legend-item"><span class="legend-dot dot-feast"></span><span class="legend-text">Праздник</span></div>
            </div>
        </div>`;const c=r.querySelector("#calendar-content"),d=r.querySelector("#calMonth"),h=r.querySelectorAll(".view-btn");h.forEach(l=>l.addEventListener("click",()=>{s.view=l.dataset.view,h.forEach(u=>{const m=u===l;u.classList.toggle("active",m),u.setAttribute("aria-pressed",m?"true":"false")}),$()})),r.querySelector("#calPrev").addEventListener("click",()=>p(-1)),r.querySelector("#calNext").addEventListener("click",()=>p(1));function p(l){let u=s.month+l,m=s.year;u<0?(u=11,m-=1):u>11&&(u=0,m+=1),s.month=u,s.year=m,s.expanded=!1,f()}async function f(){if(c.innerHTML='<p class="cal-loading">Загрузка…</p>',d.textContent=`${oe[s.month]} ${s.year}`,o=await ue(s.year,s.month),o&&o.month&&(d.textContent=o.month),o&&o.days){const l=new Date;if(l.getFullYear()===s.year&&l.getMonth()===s.month&&o.days[l.getDate()])i=l.getDate();else{const u=Object.keys(o.days).map(Number).sort((m,w)=>m-w);i=u.length?u[0]:1}}else i=null;$()}function $(){if(!o||!o.days){c.innerHTML=`<div class="cal-empty">Расписание на ${oe[s.month].toLowerCase()} ${s.year} пока не опубликовано.</div>`;return}s.view==="days"?Z():Q()}function L(l){const w=(7-new Date(s.year,s.month,l).getDay())%7;return l+w}function T(l){const u=k(L(l));return u?u.replace("-я",""):""}function k(l){if(!o.weeks)return"";const u=o.weeks[l];if(!u)return"";const m=u.match(/(\d+)-я/);return m?`${m[1]}-я`:""}function v(l){if(!o.weeks)return"";const u=o.weeks[L(l)];return u?u.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function I(){var w;const l=new Date;if(l.getFullYear()!==s.year||l.getMonth()!==s.month)return null;const u=Object.keys(o.days).map(Number).filter(g=>Array.isArray(o.days[g].services)&&o.days[g].services.length).sort((g,M)=>g-M);if(!u.length)return null;const m=l.getDate();return u.includes(m)?m:(w=u.find(g=>g>m))!=null?w:u[u.length-1]}function O(l,u){const w=new Date(s.year,s.month,l).getDay();let g="day-cell";(w===0||w===6)&&(g+=" weekend"),w===0&&(g+=" sunday");const M=o.days[l];M&&M.type==="feast"&&(g+=" feast-day"),l===u&&(g+=" today"),i===l&&(g+=" selected");let S=`<div class="${g}" data-day="${l}">`;return S+=`<div class="day-number">${l}</div>`,M&&M.services&&(S+='<div class="day-services">',M.services.forEach(x=>{let y="dot-default",b="М";x.includes("Литургия")?(y="dot-liturgy",b="Л"):x.includes("Всенощное")?(y="dot-vigil",b="В"):x.includes("Заупокойная")&&(y="dot-default",b="З");const C=x.match(/\d{1,2}:\d{2}/),q=C?C[0]:"";S+=`<div class="service-item"><span class="dot ${y}"></span><span class="service-time">${q}<span class="service-abbr"> ${b}</span></span></div>`}),S+="</div>"),S+="</div>",S}function Q(){const l=s.year,u=s.month,m=new Date(l,u+1,0).getDate(),w=new Date(l,u,1).getDay(),g=w===0?6:w-1,M=new Date,S=M.getFullYear()===l&&M.getMonth()===u?M.getDate():null,x=ne.map((E,H)=>`<div class="weekday${H>=5?" weekend":""}">${E}</div>`).join(""),y=g+m,b=Math.ceil(y/7),C=new Date(l,u,0).getDate();let q="";for(let E=0;E<b;E++){let H="";for(let B=0;B<7;B++){const A=E*7+B-g+1;if(A>=1&&A<=m)H+=O(A,S);else{const W=A<1?-1:1,N=A<1?C+A:A-m,_=new Date(l,u+W,N),j=`Перейти к ${N} ${re[_.getMonth()]} ${_.getFullYear()}`;H+=`<div class="day-cell day-cell--other" data-month-shift="${W}" role="button" tabindex="0" aria-label="${j}"><div class="day-number">${N}</div></div>`}}q+=`<div class="calendar-week">${H}</div>`}c.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks">
                        <div class="calendar-weekdays">${x}</div>
                        <div class="calendar-weeks">${q}</div>
                    </div>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,be(c.querySelector("#selected-day-card-container")),c.querySelectorAll(".day-cell[data-day]").forEach(E=>{E.addEventListener("click",()=>{i=parseInt(E.dataset.day,10),Q()})}),c.querySelectorAll(".day-cell--other[data-month-shift]").forEach(E=>{const H=Number(E.dataset.monthShift),B=()=>p(H);E.addEventListener("click",B),E.addEventListener("keydown",A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),B())})})}function be(l){const u=i!=null?o.days[i]:null,m=document.createElement("div");if(m.className="selected-day-card",!u)m.innerHTML=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const w=new Date(s.year,s.month,i);let g="";u.services.forEach(b=>{const C=b.match(/\d{1,2}:\d{2}/),q=C?C[0]:"",E=(C?b.replace(C[0],""):b).trim();g+=`
                    <div class="card-service-item">
                        <span class="dot ${J(b)}"></span>
                        <span class="card-service-name">${E}</span>
                        ${q?`<span class="card-service-time">${q}</span>`:""}
                    </div>`});const M=T(i)?`Неделя ${T(i)}-я`:"",S=M?`<div class="card-week">${M}</div>`:"",x=u.saint?`<div class="card-saint">${u.saint}</div>`:"";let y="";u.notes&&u.notes.length>0&&(y=`<div class="card-notes">${u.notes.map(b=>`<p>${b}</p>`).join("")}</div>`),m.innerHTML=`
                <div class="card-header">
                    <div class="card-date">${i} ${re[s.month]}</div>
                    <div class="card-weekday">${Xe[w.getDay()]}</div>
                </div>
                <div class="card-body">
                    <div class="card-services">${g}</div>
                    ${S}
                    ${x}
                    ${y}
                </div>`}l.innerHTML="",l.appendChild(m),requestAnimationFrame(()=>m.classList.add("visible"))}function J(l){return l.includes("Литургия")?"dot-liturgy":l.includes("Всенощное")?"dot-vigil":"dot-default"}const ke=7;function Z(){const l=new Date(s.year,s.month+1,0).getDate(),u=I(),m=Object.keys(o.days).map(Number).filter(y=>y>=1&&y<=l).sort((y,b)=>y-b),w=m.length>ke,g=new Date,M=new Date(g.getFullYear(),g.getMonth(),g.getDate());let S=`<div class="schedule-list${s.expanded?" is-expanded":""}">`;m.forEach(y=>{const b=o.days[y];if(!b)return;const C=new Date(s.year,s.month,y),q=ne[(C.getDay()+6)%7],E=b.type==="feast",H=y===u,B=v(y),A=C<M,N=(Array.isArray(b.services)?b.services:[]).map(j=>{const P=j.match(/\d{1,2}:\d{2}/),ee=P?P[0]:"",$e=(P?j.replace(P[0],""):j).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${J(j)}"></span>
                        <span class="schedule-service-name">${$e}</span>
                        ${ee?`<span class="schedule-service-time">${ee}</span>`:""}
                    </div>`}).join(""),_=["schedule-row"];E&&_.push("feast-day"),H?_.push("current-day"):A&&_.push("is-past"),S+=`
                <div class="${_.join(" ")}" data-day="${y}"${H?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(y).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${q})</span>
                    </div>
                    <div class="schedule-saints">
                        ${B?`<div class="schedule-week">${B}</div>`:""}
                        ${b.saint||""}
                    </div>
                    <div class="schedule-services">${N}</div>
                </div>`}),S+="</div>",w&&(S+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${s.expanded}">
                        ${s.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),c.innerHTML=S;const x=c.querySelector("#scheduleExpand");x&&x.addEventListener("click",()=>{s.expanded=!s.expanded,Z()}),requestAnimationFrame(X)}function X(){if(s.view!=="days"||s.expanded)return;const l=c.querySelector(".schedule-list"),u=c.querySelector(".schedule-row.current-day");if(!l||!u)return;const m=l.getBoundingClientRect(),w=window.innerHeight||document.documentElement.clientHeight;if(!m.height||m.top>=w||m.bottom<=0)return;const g=u.getBoundingClientRect(),M=g.top-m.top+l.scrollTop-(l.clientHeight-g.height)/2,S=Math.max(0,l.scrollHeight-l.clientHeight),x=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);l.scrollTo({top:Math.max(0,Math.min(M,S)),behavior:x?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(u=>{u.some(m=>m.isIntersecting)&&requestAnimationFrame(X)},{threshold:.15}).observe(r),f()}async function tt(e){const t=document.getElementById(e);if(!t)return;let a="v0.0.0";try{const c=await fetch("./sw.js");if(c.ok){const h=(await c.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);h&&h[1]&&(a=h[1])}}catch(c){console.warn("Не удалось получить версию из sw.js",c)}const r="toprotor@protonmail.com",n=encodeURIComponent("Предложение по улучшению сайта храма"),s=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),o=`mailto:${r}?subject=${n}&body=${s}`;t.innerHTML=`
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
                            <a href="${o}">Обратная связь</a>
                        </div>
                    </div>
                </div>

                <div class="footer-bottom">
                    <span>&copy; ${new Date().getFullYear()} Храм Георгия Победоносца, рп Монино</span>
                    <span class="footer-meta-links">
                        <span>Версия: ${a}</span>
                        <a href="${o}">Обратная связь</a>
                    </span>
                </div>

                <!-- Мобильный компактный блок: версия, обратная связь, ВКонтакте -->
                <div class="footer-mobile">
                    <span class="footer-mobile-version">Версия ${a}</span>
                    <div class="footer-mobile-links">
                        <a class="footer-mobile-feedback" href="${o}">
                            <svg class="footer-mobile-mail-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none">
                                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/>
                                <path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span>Предложить улучшение</span>
                        </a>
                        <a class="footer-mobile-vk" href="https://vk.com/hrammonino" target="_blank" rel="noopener noreferrer" aria-label="Храм Георгия Победоносца во ВКонтакте">
                            <span class="footer-mobile-vk-icon"></span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    `;const i=t.querySelector(".footer-mobile-vk-icon");i&&i.appendChild(me("./assets/icons/contacts-icons.svg","icon-vk"))}const at={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"};async function st(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Ce(),a=e.dataset.tab;if(!(a&&a!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,n)=>{const s=at[r.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${n===0?" active":""}"
                                data-stage="${n}"
                                aria-pressed="${n===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${r.year||`Период ${n+1}`}</strong>
                            ${s?`<span class="history-stage-chip-hint">${s}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((r,n)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${n}"${n===0?"":" hidden"}>
                    <div class="history-cards">
                        ${rt(r)}
                    </div>
                </div>
            `).join("")}
        </div>
    `,nt(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const n=r.closest(".history-period"),s=r.closest(".history-period-media");s&&s.remove(),n&&n.classList.add("history-period--no-media")})})}}function nt(e){const t=[...e.querySelectorAll(".history-stage-chip")],a=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!a.length)return;const r=n=>{t.forEach((o,i)=>{const c=i===n;o.classList.toggle("active",c),o.setAttribute("aria-pressed",c?"true":"false")}),a.forEach((o,i)=>{o.hidden=i!==n});const s=t[n];s&&s.scrollIntoView&&s.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((n,s)=>{n.addEventListener("click",()=>r(s))})}function rt(e){const t=!!(e.image&&!e.placeholder),a=t?`<div class="history-period-media">
               <img src="${e.image}" alt="${e.alt||e.title||""}" loading="lazy">
           </div>`:"";return`
        <article class="history-period${t?"":" history-period--no-media"}">
            ${a}
            <div class="history-period-body">
                ${e.year?`<div class="history-period-year">${e.year}</div>`:""}
                <h3 class="history-period-title">${e.title||""}</h3>
                ${e.text?`<p class="history-period-text">${e.text}</p>`:""}
                ${e.note?`<p class="history-period-note">${e.note}</p>`:""}
            </div>
        </article>
    `}async function ot(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const[t,a]=await Promise.all([Be(),R()]),r=e.dataset.tab;if(r&&r!=="rector")return;const n=Array.isArray(t)?t.find(c=>/настоятел/i.test(c.role||""))||t[0]:null;if(!n){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}const s=a&&a.email?a.email:"",o=a&&a.phone?a.phone:"";e.innerHTML=`
        <article class="rector-card">
            ${it(n)}
            <div class="rector-body">
                ${n.role?`<div class="rector-role">${n.role}</div>`:""}
                <h3 class="rector-name">${n.name||""}</h3>
                ${n.description?`<p class="rector-desc">${n.description}</p>`:""}
                ${s||o?`
                <div class="rector-contacts">
                    ${s?`<a class="rector-contact" href="mailto:${s}">${s}</a>`:""}
                    ${o?`<a class="rector-contact" href="tel:${o.replace(/[^\d+]/g,"")}">${o}</a>`:""}
                </div>`:""}
            </div>
        </article>
    `;const i=e.querySelector(".rector-photo img");i&&i.addEventListener("error",()=>{const c=document.createElement("div");c.className="rector-photo rector-photo--placeholder",c.textContent="✥";const d=i.closest(".rector-photo");d&&d.replaceWith(c)})}function it(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}async function ct(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Ie(),a=e.dataset.tab;if(a&&a!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((n,s)=>(n.level||0)-(s.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(dt).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(n=>{n.addEventListener("error",()=>{const s=n.closest(".hierarchy-step-photo");s&&s.remove()})})}function lt(e){return e?/^(https?:)?\/\//i.test(e)||e.startsWith("/")||e.startsWith("./")?e:`./${e}`:""}function dt(e){const t=lt(e.image),a=t?`<div class="hierarchy-step-photo">
               <img src="${t}" alt="${e.organization||""}" loading="lazy">
           </div>`:"",r=e.site?`<a class="hierarchy-step-site" href="${e.site}" target="_blank" rel="noopener">${e.site}</a>`:"";return`
        <li class="hierarchy-step">
            ${a}
            <div class="hierarchy-step-body">
                <h3 class="hierarchy-step-org">${e.organization||""}</h3>
                ${e.head?`<p class="hierarchy-step-head"><span class="hierarchy-step-label">Глава:</span> ${e.head}</p>`:""}
                ${e.cathedral?`<p class="hierarchy-step-meta">${e.cathedral}</p>`:""}
                ${r}
            </div>
        </li>
    `}async function ut(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await He(),a=e.dataset.tab;if(a&&a!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],n=t&&Array.isArray(t.links)?t.links.filter(o=>o&&o.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const s=ht(t.image);e.innerHTML=`
        <article class="patron">
            ${s?`
            <div class="patron-media">
                <img src="${s}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${r.length?`<div class="patron-life">${r.map(o=>`<p>${o}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${n.length?`
                <div class="patron-links">
                    ${n.map(o=>`<a class="patron-link" href="${o.url}" target="_blank" rel="noopener">${o.label||o.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(o=>{const i=()=>{const c=o.closest(".patron-media");c&&c.remove()};if(o.complete&&o.naturalWidth===0){i();return}o.addEventListener("error",i)})}function ht(e){return e?/^(https?:)?\/\//i.test(e)||e.startsWith("/")||e.startsWith("./")?e:`./${e}`:""}const pt=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"/images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Протоиерей Александр Буков — постоянный настоятель с 2004 года.",image:"/images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"/images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"/images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],mt={history:st,rector:ot,hierarchy:ct,patron:ut};function vt(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${pt.map(c=>`
                <button type="button" class="church-hub-card${c.modifier?" "+c.modifier:""}" data-section="${c.section}">
                    <span class="church-hub-media">
                        <img src="${c.image}" alt="${c.alt}" loading="lazy">
                    </span>
                    <span class="church-hub-body">
                        <span class="church-hub-title">${c.title}</span>
                        <span class="church-hub-desc">${c.desc}</span>
                    </span>
                </button>
            `).join("")}
        </div>
        <div class="church-screen" hidden>
            <button type="button" class="church-back-btn">← Назад к разделам</button>
            <div class="church-screen-content"></div>
        </div>
    `;const a=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),n=t.querySelector(".church-screen-content"),s=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const h=c.closest(".church-hub-media");h&&h.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const o=()=>{r.hidden=!0,a.hidden=!1,delete n.dataset.tab,n.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=c=>{const d=mt[c];d&&(a.hidden=!0,r.hidden=!1,n.dataset.tab=c,n.innerHTML="",d(n),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>i(c.dataset.section))}),s.addEventListener("click",o)}async function ft(e){const t=document.getElementById(e);if(!t)return;const[a,r]=await Promise.all([R(),he()]);a&&a.requisites&&a.requisites.organization&&String(a.requisites.organization);const n=r&&r.schedule_info,s=n&&n.title?String(n.title):"",o=n&&Array.isArray(n.items)?n.items.filter(c=>c&&(c.name||c.time)):[];s&&o.length&&`${s}${o.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",h=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&h?" — ":""}${h}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
        <section class="church-hero" aria-labelledby="church-hero-title" style="--church-hero-image: url('${i}')">
            <div class="church-hero-content">
                <div class="eyebrow church-hero-kicker">Церковь Георгия Победоносца · Монино</div>
                <h1 class="church-hero-title" id="church-hero-title">О храме</h1>
                <p class="church-hero-subtitle">
                    История храма, его архитектура и сегодняшняя жизнь прихода
                    на территории бывшего военного гарнизона в Монино.
                </p>
            </div>
        </section>
      
    `}async function gt(e){const t=document.getElementById(e);if(!t)return;const[a,r]=await Promise.all([R(),he()]);if(!a){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const n=a.working_hours.map(v=>`<li>${v}</li>`).join(""),s=r&&r.schedule_info,o=s&&s.title?String(s.title):"",i=s&&Array.isArray(s.items)?s.items.filter(v=>v&&(v.name||v.time)):[],c=o&&i.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${o}</h3>
                                <ul class="contacts-schedule-list">
                                    ${i.map(v=>{const I=v.name?`<strong>${v.name}</strong>`:"",O=v.time?String(v.time):"";return`<li class="contacts-schedule-item">${I}${I&&O?" — ":""}${O}</li>`}).join("")}
                                </ul>
                            </div>`:"",d="55.828678, 38.201837",[h,p]=d.split(",").map(v=>v.trim()),f=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${p},${h}`}];t.innerHTML=`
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
                            <ul class="info-hours">${n}</ul>
                            ${c}
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${a.directions}</p>
                                <div class="map-links">
                                    ${f.map(v=>`<a href="${v.url}" target="_blank" rel="noopener" class="btn-route">${v.label}</a>`).join("")}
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
    `;const $="./assets/icons/contacts-icons.svg",L=document.getElementById("social-vk");L&&L.appendChild(me($,"icon-vk","icon-social-small"));const T=document.getElementById("directionsToggle"),k=document.getElementById("directionsContent");T&&k&&T.addEventListener("click",()=>{const v=k.classList.toggle("expanded");T.textContent=v?"Скрыть":"Как добраться"})}function Y(e){const t=document.getElementById("infoModal");t&&t.remove();const a=document.createElement("div");a.id="infoModal",a.className="modal-overlay",e.type&&a.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(i=>`<li>${i}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;a.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(a),setTimeout(()=>a.classList.add("active"),10);const n=a.querySelector(".modal-close"),s=a.querySelector(".info-btn"),o=()=>{a.classList.remove("active"),setTimeout(()=>a.remove(),300)};n.addEventListener("click",o),s.addEventListener("click",o),a.addEventListener("click",i=>{i.target===a&&o()})}async function yt(e){const t=document.getElementById(e);if(!t)return;const a={html:`<p>«Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного, дабы всякий верующий в Него, не погиб, но имел жизнь вечную».</p>
               <a href="https://azbyka.ru/biblia/?Jn.3:16" target="_blank" rel="noopener">(Ин. 3:16)</a>`};t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;const r=s=>{const o=document.getElementById("az_quote_wrap");if(!o)return;let i=s.link||"https://azbyka.ru/biblia";if(!s.link&&s.html){const c=String(s.html).match(/href="([^"]+)"/);c&&c[1]&&(i=c[1])}o.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
            
            <!-- Явная кнопка на Азбуку -->
            <div class="quote-actions">
                <a href="${i}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `},n=await je();r(n||a)}function bt(e,t=null){if(!e)return t;const a=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return a&&a[1]?a[1]:t}function fe(e,t,a={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:n="",showButton:s=!0,buttonText:o="Читать на Азбуке.ру →"}=a,i=t.link||bt(t.html,null),c=s&&!!i;return e.innerHTML=`
        <div class="azbyka-widget ${n}">
            <div class="azbyka-label">${r}</div>
            <div class="azbyka-text">${t.html}</div>
            ${c?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${o}
                    </a>
                </div>`:""}
        </div>
    `,!0}function ge(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function ye(e,t={}){if(!e)return;const{label:a,modifier:r="",message:n="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:o="Перейти на Азбуку.ру →"}=t;e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--empty ${r}">
            <div class="azbyka-label">${a}</div>
            <p class="azbyka-empty">${n}</p>
            ${s?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${o}
                    </a>
                </div>`:""}
        </div>
    `}const U="Вопрос дня";async function kt(e){const t=document.getElementById(e);if(!t)return;ge(t,U);const a=await Ne();if(!a){ye(t,{label:U,modifier:"azbyka-question",message:"Вопрос дня сейчас недоступен — Азбука.ру не отвечает."});return}fe(t,a,{label:U,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const V="Термин дня";async function $t(e){const t=document.getElementById(e);if(!t)return;ge(t,V);const a=await ze();if(!a){ye(t,{label:V,modifier:"azbyka-term",message:"Термин дня сейчас недоступен — Азбука.ру не отвечает."});return}fe(t,a,{label:V,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const wt="https://azbyka.ru/days/widgets/presentations.json",K="Святые дня",Lt=12e3;async function Mt(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${K}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const a=await St(Lt),r=a&&typeof a.presentations=="string"?a.presentations.trim():"";if(!r)throw new Error("Пустой ответ");Et(t,a.imgs,r)}catch(a){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",a),Tt(t)}}}async function St(e){const t=new AbortController,a=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),n=await fetch(`${wt}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!n.ok)throw new Error(`HTTP ${n.status}`);return await n.json()}finally{clearTimeout(a)}}function Et(e,t,a){const r=Array.isArray(t)?t.filter(Boolean):[],n=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${K}</div>
        <div class="azbyka-saints-body">
            ${n?`<div class="days-image">${n}</div>`:""}
            ${a}
        </div>
    `,e.querySelectorAll("a[href]").forEach(s=>{s.target||(s.target="_blank",s.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(s=>{if(s.style.width="",s.style.height="",s.style.maxWidth="",s.removeAttribute("width"),s.removeAttribute("height"),!s.alt){const o=s.closest("a");s.alt=o&&o.title||"Икона святого дня"}s.loading="lazy",s.decoding="async"})}function Tt(e){e.innerHTML=`
        <div class="azbyka-label">${K}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}const xt=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],At=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Ct(e){const t=e%10,a=e%100;return t===1&&a!==11?"день":t>=2&&t<=4&&(a<12||a>14)?"дня":"дней"}function It(e){const t=new Date;t.setHours(0,0,0,0);const a=new Date(e);a.setHours(0,0,0,0);const r=Math.round((a-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Ct(r)}`}async function Ht(e){const t=document.getElementById(e);if(!t)return;const a=await pe(1);if(!a.length){t.innerHTML="";return}const r=a[0],n=`${At[r.date.getDay()]}, ${r.day} ${xt[r.monthIndex]||""}`,s=It(r.date),o=a.map(i=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${i.time||"—:—"}</span>
            <span class="mob-svc-name">${i.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="kicker">Ближайшая служба</div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${n}</span>
                <span class="mob-nearest-until">${s}</span>
            </div>
            <ul class="mob-nearest-list">${o}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `}const Dt={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},qt="Все";async function Bt(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const r=(await Ae()||[]).filter(p=>p&&p.src&&!p.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const n=[],s={};r.forEach(p=>{const f=p.category;!f||n.includes(f)||(n.push(f),s[f]=p.categoryLabel||Dt[f]||f.replace(/_/g," "))});let o="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${n.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${ie("all",qt,r.length,!0)}
                    ${n.map(p=>ie(p,s[p],r.filter(f=>f.category===p).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${r.map(_t).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const i=t.querySelector(".gallery-grid"),c=t.querySelector(".gallery-filters"),d=t.querySelector("[data-gallery-empty]"),h=()=>o==="all"?r:r.filter(p=>p.category===o);jt({filters:c,grid:i,empty:d,getVisiblePhotos:h,setActiveCategory:p=>{o=p}}),Nt(t),zt({grid:i,photos:r,getVisiblePhotos:h})}function ie(e,t,a,r=!1){return`
        <button type="button" class="gallery-filter${r?" active":""}"
                data-category="${e}" aria-pressed="${r?"true":"false"}">
            ${t} <span class="gallery-filter-count">${a}</span>
        </button>`}function _t(e,t){const a=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${a||"Открыть фотографию"}">
            <img src="${e.src}" alt="${a}" loading="lazy">
        </button>`}function jt({filters:e,grid:t,empty:a,getVisiblePhotos:r,setActiveCategory:n}){e&&e.addEventListener("click",s=>{const o=s.target.closest(".gallery-filter");if(!o)return;const i=o.dataset.category||"all";n(i),e.querySelectorAll(".gallery-filter").forEach(c=>{const d=c===o;c.classList.toggle("active",d),c.setAttribute("aria-pressed",d?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(c=>{const d=i==="all"||c.dataset.category===i;c.hidden=!d}),a&&(a.hidden=r().length>0)})}function Nt(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const a=()=>{const r=t.closest(".gallery-item"),n=document.createElement("span");n.className="gallery-item-placeholder",n.textContent="✥",t.replaceWith(n),r&&(r.dataset.broken="1",r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){a();return}t.addEventListener("error",a)})}function zt({grid:e,photos:t,getVisiblePhotos:a}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографии"),r.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>
        <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
        <img class="gallery-lightbox-img" alt="">
        <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
        <p class="gallery-lightbox-caption" hidden></p>
    `,document.body.appendChild(r);const n=r.querySelector(".gallery-lightbox-img"),s=r.querySelector(".gallery-lightbox-caption"),o=r.querySelector(".gallery-lightbox-close"),i=r.querySelector('[data-dir="prev"]'),c=r.querySelector('[data-dir="next"]');let d=[],h=0,p=!1;const f=()=>{const k=d[h];if(!k)return;n.src=k.src;const v=k.alt||"";n.alt=v,s.textContent=v,s.hidden=!v;const I=d.length>1;i.hidden=!I,c.hidden=!I},$=k=>{d.length<=1||(h=(h+k+d.length)%d.length,f())},L=k=>{d=a(),d.length&&(h=d.indexOf(t[k]),h<0&&(h=0),f(),r.hidden=!1,p=!0,document.body.classList.add("gallery-lightbox-open"))},T=()=>{p&&(r.hidden=!0,p=!1,n.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"))};e.addEventListener("click",k=>{const v=k.target.closest(".gallery-item");if(!v||v.dataset.broken==="1")return;const I=Number(v.dataset.index);Number.isInteger(I)&&L(I)}),o.addEventListener("click",T),i.addEventListener("click",()=>$(-1)),c.addEventListener("click",()=>$(1)),r.addEventListener("click",k=>{k.target===r&&T()}),document.addEventListener("keydown",k=>{p&&(k.key==="Escape"?T():k.key==="ArrowLeft"?$(-1):k.key==="ArrowRight"&&$(1))})}const ce="install_prompt_shown";function Ot(e){try{return localStorage.getItem(e)}catch{return null}}function Pt(e,t){try{localStorage.setItem(e,t)}catch{}}function Rt(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Ot(ce))return;const t=window.navigator.userAgent.toLowerCase(),a=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!a&&!r)return;let n=null,s=null,o=!1;const i=document.createElement("div");i.className="install-prompt",document.body.appendChild(i);const c=()=>{o=!0,i.classList.remove("visible"),Pt(ce,"true"),setTimeout(()=>i.remove(),300)},d=h=>{if(o||s===h)return;s=h;let p="",f="";a?(p='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',f='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(h==="native"?(p="Нажмите кнопку ниже, чтобы установить приложение.",f=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(p="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",f='<button type="button" class="install-prompt-close">Понятно</button>')),i.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${p}</p>
                </div>
                <div class="install-prompt-actions">
                    ${f}
                </div>
            </div>
        `;const $=i.querySelector(".install-prompt-close");$&&$.addEventListener("click",c);const L=i.querySelector("#nativeInstallBtn");L&&L.addEventListener("click",async()=>{n&&(n.prompt(),await n.userChoice,n=null,c())}),setTimeout(()=>i.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",h=>{h.preventDefault(),n=h,d("native")}),window.addEventListener("appinstalled",()=>{n=null,c()}),setTimeout(()=>{s||d("fallback")},2e3)}const Wt=["home","services","calendar","church","gallery","contacts"];function Ft(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":Wt.includes(t)?t:"home"}let le=!1;function de(){const e=Ft();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!le&&(le=!0,Bt("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;xe("header-root"),Fe("hero-root"),Je("mobile-nav-root"),yt("azbyka-quote-root"),Ht("home-nearest-root"),kt("azbyka-question-root"),$t("azbyka-term-root"),Mt("azbyka-saints-root"),ft("church-intro"),vt("church-root"),gt("contacts-root"),Ze("services-welcome-root",!0),et("calendar-root",e.getFullYear(),e.getMonth()),tt("footer-root"),window.addEventListener("hashchange",de),de(),Rt(),await Ut()});async function Ut(){if(!localStorage.getItem("welcome_shown")){Y({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await se();r&&localStorage.setItem("app_version",r.version);return}const t=await se();let a=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(Y({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),a=!0),localStorage.setItem("app_version",t.version)),a||await Vt()}async function Vt(){const e=await qe(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let a=[];try{a=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{a=[]}Array.isArray(a)||(a=[]);const r=Date.now(),n=t.find(s=>{if(!s||s.enabled===!1||s.id&&a.includes(s.id))return!1;if(s.until){const o=Date.parse(s.until);if(!Number.isNaN(o)&&r>o)return!1}return!0});n&&(Y({type:n.type||"announcement",title:n.title,message:n.message,items:n.items,buttonText:n.buttonText,thanksText:n.thanksText}),n.id&&(a.push(n.id),localStorage.setItem("seen_announcements",JSON.stringify(a))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
