(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function a(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(s){if(s.ep)return;s.ep=!0;const n=a(s);fetch(s.href,n)}})();function ke(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function $e(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function ee(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,a=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return a&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const we=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,Le=`<img class="brand-symbol brand-logo" src="${we}" alt="" aria-hidden="true">`,Me=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Se=Me.filter(e=>e.page!=="calendar");function Ee(e){const t=document.getElementById(e);if(!t)return;ke(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Le}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Se.map(s=>`<a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">${s.label}</a>`).join("")}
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
    `;const a=document.getElementById("themeToggle"),r=s=>{const n=s==="dark";a.setAttribute("aria-pressed",String(n)),a.setAttribute("aria-label",n?"Включить светлую тему":"Включить тёмную тему")};r(ee()),a.addEventListener("click",()=>{r($e())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(ee())})}const F=new Map;async function D(e){if(F.has(e))return F.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const a=await t.json();return F.set(e,a),a}async function xe(){try{const e=await D("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Te(){try{const e=await D("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Ae(){try{const e=await D("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Ce(){try{return await D("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function He(e){return String(e).padStart(2,"0")}const te=new Set;async function de(e,t){const a=new Date,r=Number.isInteger(e)?e:a.getFullYear(),s=Number.isInteger(t)?t:a.getMonth(),n=[`./data/schedule/${r}/${He(s+1)}.json`,`./data/schedule/${r}/${s+1}.json`];for(const o of n)if(!te.has(o))try{const i=await D(o);return i&&i.year===void 0&&(i.year=r),i&&i.monthIndex===void 0&&(i.monthIndex=s),i}catch{te.add(o)}return null}async function Ie(){try{return await D("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function R(){try{return await D("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function ae(){try{return await D("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function De(){try{const e=await D("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function qe(){try{const e=await D("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function ue(e=3){const t=await de();if(!t||!t.days)return[];const{year:a,monthIndex:r}=t,s=new Date;s.setHours(0,0,0,0);const n=Object.keys(t.days).map(Number).sort((p,h)=>p-h),o=(p,h)=>{const g=new Date(a,r,p);return(h.services||[]).map($=>{const L=$.match(/(\d{1,2}:\d{2})/);return{date:g,day:p,monthIndex:r,time:L?L[1]:"",name:(L?$.replace(L[0],""):$).trim(),saint:h.saint||""}})},i=(p,h)=>{const g=[];let $=0;for(const L of p){const x=t.days[L];if(!(!x||!Array.isArray(x.services)||!x.services.length)&&(g.push(...o(L,x)),$+=1,$>=h))break}return g},c=n.filter(p=>{const h=t.days[p];return!h||!Array.isArray(h.services)||!h.services.length?!1:new Date(a,r,p)>=s});let u=i(c,e);return u.length||(u=i(n,e)),u}const Be="https://azbyka.ru/wp-json/az/v1";async function G(e){try{const t=await fetch(`${Be}/${e}`,{headers:{Accept:"application/json"}});if(!t.ok)throw new Error(`HTTP ${t.status}`);const a=await t.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(t){return console.warn(`[dataService] Азбука (${e}) недоступна:`,t),null}}function _e(){return G("bquote-of-day")}function je(){return G("question-of-day")}function Ne(){return G("term-of-day")}function ze(){return"./images/common/hero.jpg"}function he(e,t,a=""){const r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg");a&&s.setAttribute("class",a),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false");const n=document.createElementNS(r,"use");return n.setAttribute("href",`${e}#${t}`),s.appendChild(n),s}const pe=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Oe=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${pe}</svg>`,Pe=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Re=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function We(e){const t=document.getElementById(e);if(!t)return;const a=ze();let r=[];try{r=await ue(1)}catch{r=[]}const s=r.length?r[0]:null,n=s?`${Pe[s.date.getDay()]}, ${s.day} ${Re[s.monthIndex]}`:"",o=r.length===1?`<div class="note-time">${s.time||"—:—"}</div>
           <div class="note-type">${s.name}</div>`:`<ul class="note-services">
               ${r.map(c=>`
                   <li class="note-service">
                       <span class="note-service-time">${c.time||"—:—"}</span>
                       <span class="note-service-name">${c.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Oe}<span>Русская православная церковь</span></div>
                <h1>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · рабочий посёлок Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${s?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${n}</div>
                    ${o}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const i=t.querySelector(".hero");if(i){const c=new URL(a,document.baseURI).href;i.style.setProperty("--hero-image",`url("${c}")`)}}const Fe=new URL("./assets/icons/chram.png",document.baseURI).href,z={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${pe}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Fe}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},Ue=[{href:"#home",page:"home",label:"Главная",icon:z.home},{href:"#services",page:"services",label:"Службы",icon:z.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:z.calendar},{href:"#church",page:"church",label:"О храме",icon:z.about}],Ve=Ue.filter(e=>e.page!=="calendar"),Ye=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],Ge=["gallery","contacts"];function Ke(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function Qe(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Ye.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Ve.map(i=>`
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
    `;const a=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),s=document.getElementById("mobileMoreBackdrop"),n=()=>{const i=a.classList.contains("open"),c=Ge.includes(Ke());r.classList.toggle("active",i||c),r.setAttribute("aria-expanded",String(i)),s&&s.classList.toggle("open",i)},o=()=>{a.classList.remove("open"),n()};r.addEventListener("click",()=>{a.classList.toggle("open"),n()}),s&&s.addEventListener("click",o),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",o)}),R().then(i=>{const c=i&&i.social&&i.social.vk;if(!c)return;const u=document.createElement("a");u.href=c,u.textContent="Группа ВКонтакте",u.target="_blank",u.rel="noopener noreferrer",u.addEventListener("click",o),a.appendChild(u)}).catch(()=>{}),window.addEventListener("hashchange",o),n()}function Je(e,t={}){const a=document.getElementById(e);if(!a)return;const r=typeof t=="boolean"?t:!!t.compact,s=new Date().getHours();let n="Добро пожаловать";s>=5&&s<12?n="Доброе утро":s>=12&&s<18?n="Добрый день":n="Добрый вечер";const o=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],u=`${o.getDate()} ${c[o.getMonth()]}, ${i[o.getDay()]}`;a.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${u}</p>
            <h1 class="welcome-title">${n},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const ne=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Ze=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],se=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],re=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];async function Xe(e,t,a){const r=document.getElementById(e);if(!r)return;const s=new Date,n={year:Number.isInteger(t)?t:s.getFullYear(),month:Number.isInteger(a)?a:s.getMonth(),view:"days",expanded:!1};let o=null,i=null;r.innerHTML=`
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
        </div>`;const c=r.querySelector("#calendar-content"),u=r.querySelector("#calMonth"),p=r.querySelectorAll(".view-btn");p.forEach(l=>l.addEventListener("click",()=>{n.view=l.dataset.view,p.forEach(d=>{const m=d===l;d.classList.toggle("active",m),d.setAttribute("aria-pressed",m?"true":"false")}),$()})),r.querySelector("#calPrev").addEventListener("click",()=>h(-1)),r.querySelector("#calNext").addEventListener("click",()=>h(1));function h(l){let d=n.month+l,m=n.year;d<0?(d=11,m-=1):d>11&&(d=0,m+=1),n.month=d,n.year=m,n.expanded=!1,g()}async function g(){if(c.innerHTML='<p class="cal-loading">Загрузка…</p>',u.textContent=`${re[n.month]} ${n.year}`,o=await de(n.year,n.month),o&&o.month&&(u.textContent=o.month),o&&o.days){const l=new Date;if(l.getFullYear()===n.year&&l.getMonth()===n.month&&o.days[l.getDate()])i=l.getDate();else{const d=Object.keys(o.days).map(Number).sort((m,w)=>m-w);i=d.length?d[0]:1}}else i=null;$()}function $(){if(!o||!o.days){c.innerHTML=`<div class="cal-empty">Расписание на ${re[n.month].toLowerCase()} ${n.year} пока не опубликовано.</div>`;return}n.view==="days"?J():K()}function L(l){const w=(7-new Date(n.year,n.month,l).getDay())%7;return l+w}function x(l){const d=k(L(l));return d?d.replace("-я",""):""}function k(l){if(!o.weeks)return"";const d=o.weeks[l];if(!d)return"";const m=d.match(/(\d+)-я/);return m?`${m[1]}-я`:""}function v(l){if(!o.weeks)return"";const d=o.weeks[L(l)];return d?d.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function H(){var w;const l=new Date;if(l.getFullYear()!==n.year||l.getMonth()!==n.month)return null;const d=Object.keys(o.days).map(Number).filter(f=>Array.isArray(o.days[f].services)&&o.days[f].services.length).sort((f,M)=>f-M);if(!d.length)return null;const m=l.getDate();return d.includes(m)?m:(w=d.find(f=>f>m))!=null?w:d[d.length-1]}function O(l,d){const w=new Date(n.year,n.month,l).getDay();let f="day-cell";(w===0||w===6)&&(f+=" weekend"),w===0&&(f+=" sunday");const M=o.days[l];M&&M.type==="feast"&&(f+=" feast-day"),l===d&&(f+=" today"),i===l&&(f+=" selected");let S=`<div class="${f}" data-day="${l}">`;return S+=`<div class="day-number">${l}</div>`,M&&M.services&&(S+='<div class="day-services">',M.services.forEach(T=>{let y="dot-default",b="М";T.includes("Литургия")?(y="dot-liturgy",b="Л"):T.includes("Всенощное")?(y="dot-vigil",b="В"):T.includes("Заупокойная")&&(y="dot-default",b="З");const C=T.match(/\d{1,2}:\d{2}/),q=C?C[0]:"";S+=`<div class="service-item"><span class="dot ${y}"></span><span class="service-time">${q}<span class="service-abbr"> ${b}</span></span></div>`}),S+="</div>"),S+="</div>",S}function K(){const l=n.year,d=n.month,m=new Date(l,d+1,0).getDate(),w=new Date(l,d,1).getDay(),f=w===0?6:w-1,M=new Date,S=M.getFullYear()===l&&M.getMonth()===d?M.getDate():null,T=ne.map((E,I)=>`<div class="weekday${I>=5?" weekend":""}">${E}</div>`).join(""),y=f+m,b=Math.ceil(y/7),C=new Date(l,d,0).getDate();let q="";for(let E=0;E<b;E++){let I="";for(let B=0;B<7;B++){const A=E*7+B-f+1;if(A>=1&&A<=m)I+=O(A,S);else{const W=A<1?-1:1,N=A<1?C+A:A-m,_=new Date(l,d+W,N),j=`Перейти к ${N} ${se[_.getMonth()]} ${_.getFullYear()}`;I+=`<div class="day-cell day-cell--other" data-month-shift="${W}" role="button" tabindex="0" aria-label="${j}"><div class="day-number">${N}</div></div>`}}q+=`<div class="calendar-week">${I}</div>`}c.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks">
                        <div class="calendar-weekdays">${T}</div>
                        <div class="calendar-weeks">${q}</div>
                    </div>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,fe(c.querySelector("#selected-day-card-container")),c.querySelectorAll(".day-cell[data-day]").forEach(E=>{E.addEventListener("click",()=>{i=parseInt(E.dataset.day,10),K()})}),c.querySelectorAll(".day-cell--other[data-month-shift]").forEach(E=>{const I=Number(E.dataset.monthShift),B=()=>h(I);E.addEventListener("click",B),E.addEventListener("keydown",A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),B())})})}function fe(l){const d=i!=null?o.days[i]:null,m=document.createElement("div");if(m.className="selected-day-card",!d)m.innerHTML=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const w=new Date(n.year,n.month,i);let f="";d.services.forEach(b=>{const C=b.match(/\d{1,2}:\d{2}/),q=C?C[0]:"",E=(C?b.replace(C[0],""):b).trim();f+=`
                    <div class="card-service-item">
                        <span class="dot ${Q(b)}"></span>
                        <span class="card-service-name">${E}</span>
                        ${q?`<span class="card-service-time">${q}</span>`:""}
                    </div>`});const M=x(i)?`Неделя ${x(i)}-я`:"",S=M?`<div class="card-week">${M}</div>`:"",T=d.saint?`<div class="card-saint">${d.saint}</div>`:"";let y="";d.notes&&d.notes.length>0&&(y=`<div class="card-notes">${d.notes.map(b=>`<p>${b}</p>`).join("")}</div>`),m.innerHTML=`
                <div class="card-header">
                    <div class="card-date">${i} ${se[n.month]}</div>
                    <div class="card-weekday">${Ze[w.getDay()]}</div>
                </div>
                <div class="card-body">
                    <div class="card-services">${f}</div>
                    ${S}
                    ${T}
                    ${y}
                </div>`}l.innerHTML="",l.appendChild(m),requestAnimationFrame(()=>m.classList.add("visible"))}function Q(l){return l.includes("Литургия")?"dot-liturgy":l.includes("Всенощное")?"dot-vigil":"dot-default"}const ye=7;function J(){const l=new Date(n.year,n.month+1,0).getDate(),d=H(),m=Object.keys(o.days).map(Number).filter(y=>y>=1&&y<=l).sort((y,b)=>y-b),w=m.length>ye,f=new Date,M=new Date(f.getFullYear(),f.getMonth(),f.getDate());let S=`<div class="schedule-list${n.expanded?" is-expanded":""}">`;m.forEach(y=>{const b=o.days[y];if(!b)return;const C=new Date(n.year,n.month,y),q=ne[(C.getDay()+6)%7],E=b.type==="feast",I=y===d,B=v(y),A=C<M,N=(Array.isArray(b.services)?b.services:[]).map(j=>{const P=j.match(/\d{1,2}:\d{2}/),X=P?P[0]:"",be=(P?j.replace(P[0],""):j).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${Q(j)}"></span>
                        <span class="schedule-service-name">${be}</span>
                        ${X?`<span class="schedule-service-time">${X}</span>`:""}
                    </div>`}).join(""),_=["schedule-row"];E&&_.push("feast-day"),I?_.push("current-day"):A&&_.push("is-past"),S+=`
                <div class="${_.join(" ")}" data-day="${y}"${I?' aria-current="date"':""}>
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
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${n.expanded}">
                        ${n.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),c.innerHTML=S;const T=c.querySelector("#scheduleExpand");T&&T.addEventListener("click",()=>{n.expanded=!n.expanded,J()}),requestAnimationFrame(Z)}function Z(){if(n.view!=="days"||n.expanded)return;const l=c.querySelector(".schedule-list"),d=c.querySelector(".schedule-row.current-day");if(!l||!d)return;const m=l.getBoundingClientRect(),w=window.innerHeight||document.documentElement.clientHeight;if(!m.height||m.top>=w||m.bottom<=0)return;const f=d.getBoundingClientRect(),M=f.top-m.top+l.scrollTop-(l.clientHeight-f.height)/2,S=Math.max(0,l.scrollHeight-l.clientHeight),T=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);l.scrollTo({top:Math.max(0,Math.min(M,S)),behavior:T?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(d=>{d.some(m=>m.isIntersecting)&&requestAnimationFrame(Z)},{threshold:.15}).observe(r),g()}async function et(e){const t=document.getElementById(e);if(!t)return;let a="v0.0.0";try{const c=await fetch("./sw.js");if(c.ok){const p=(await c.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);p&&p[1]&&(a=p[1])}}catch(c){console.warn("Не удалось получить версию из sw.js",c)}const r="toprotor@protonmail.com",s=encodeURIComponent("Предложение по улучшению сайта храма"),n=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),o=`mailto:${r}?subject=${s}&body=${n}`;t.innerHTML=`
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
    `;const i=t.querySelector(".footer-mobile-vk-icon");i&&i.appendChild(he("./assets/icons/contacts-icons.svg","icon-vk"))}const tt={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"};async function at(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Te(),a=e.dataset.tab;if(!(a&&a!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,s)=>{const n=tt[r.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${s===0?" active":""}"
                                data-stage="${s}"
                                aria-pressed="${s===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${r.year||`Период ${s+1}`}</strong>
                            ${n?`<span class="history-stage-chip-hint">${n}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((r,s)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${s}"${s===0?"":" hidden"}>
                    <div class="history-cards">
                        ${st(r)}
                    </div>
                </div>
            `).join("")}
        </div>
    `,nt(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const s=r.closest(".history-period"),n=r.closest(".history-period-media");n&&n.remove(),s&&s.classList.add("history-period--no-media")})})}}function nt(e){const t=[...e.querySelectorAll(".history-stage-chip")],a=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!a.length)return;const r=s=>{t.forEach((o,i)=>{const c=i===s;o.classList.toggle("active",c),o.setAttribute("aria-pressed",c?"true":"false")}),a.forEach((o,i)=>{o.hidden=i!==s});const n=t[s];n&&n.scrollIntoView&&n.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,n)=>{s.addEventListener("click",()=>r(n))})}function st(e){const t=!!(e.image&&!e.placeholder),a=t?`<div class="history-period-media">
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
    `}async function rt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const[t,a]=await Promise.all([qe(),R()]),r=e.dataset.tab;if(r&&r!=="rector")return;const s=Array.isArray(t)?t.find(c=>/настоятел/i.test(c.role||""))||t[0]:null;if(!s){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}const n=a&&a.email?a.email:"",o=a&&a.phone?a.phone:"";e.innerHTML=`
        <article class="rector-card">
            ${ot(s)}
            <div class="rector-body">
                ${s.role?`<div class="rector-role">${s.role}</div>`:""}
                <h3 class="rector-name">${s.name||""}</h3>
                ${s.description?`<p class="rector-desc">${s.description}</p>`:""}
                ${n||o?`
                <div class="rector-contacts">
                    ${n?`<a class="rector-contact" href="mailto:${n}">${n}</a>`:""}
                    ${o?`<a class="rector-contact" href="tel:${o.replace(/[^\d+]/g,"")}">${o}</a>`:""}
                </div>`:""}
            </div>
        </article>
    `;const i=e.querySelector(".rector-photo img");i&&i.addEventListener("error",()=>{const c=document.createElement("div");c.className="rector-photo rector-photo--placeholder",c.textContent="✥";const u=i.closest(".rector-photo");u&&u.replaceWith(c)})}function ot(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}async function it(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Ae(),a=e.dataset.tab;if(a&&a!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((s,n)=>(s.level||0)-(n.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(lt).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(s=>{s.addEventListener("error",()=>{const n=s.closest(".hierarchy-step-photo");n&&n.remove()})})}function ct(e){return e?/^(https?:)?\/\//i.test(e)||e.startsWith("/")||e.startsWith("./")?e:`./${e}`:""}function lt(e){const t=ct(e.image),a=t?`<div class="hierarchy-step-photo">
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
    `}async function dt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Ce(),a=e.dataset.tab;if(a&&a!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],s=t&&Array.isArray(t.links)?t.links.filter(o=>o&&o.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const n=ut(t.image);e.innerHTML=`
        <article class="patron">
            ${n?`
            <div class="patron-media">
                <img src="${n}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${r.length?`<div class="patron-life">${r.map(o=>`<p>${o}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${s.length?`
                <div class="patron-links">
                    ${s.map(o=>`<a class="patron-link" href="${o.url}" target="_blank" rel="noopener">${o.label||o.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(o=>{const i=()=>{const c=o.closest(".patron-media");c&&c.remove()};if(o.complete&&o.naturalWidth===0){i();return}o.addEventListener("error",i)})}function ut(e){return e?/^(https?:)?\/\//i.test(e)||e.startsWith("/")||e.startsWith("./")?e:`./${e}`:""}const ht=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"/images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Протоиерей Александр Буков — постоянный настоятель с 2004 года.",image:"/images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"/images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"/images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],pt={history:at,rector:rt,hierarchy:it,patron:dt};function mt(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${ht.map(c=>`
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
    `;const a=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),s=t.querySelector(".church-screen-content"),n=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const u=()=>{const p=c.closest(".church-hub-media");p&&p.remove()};if(c.complete&&c.naturalWidth===0){u();return}c.addEventListener("error",u)});const o=()=>{r.hidden=!0,a.hidden=!1,delete s.dataset.tab,s.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=c=>{const u=pt[c];u&&(a.hidden=!0,r.hidden=!1,s.dataset.tab=c,s.innerHTML="",u(s),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>i(c.dataset.section))}),n.addEventListener("click",o)}async function vt(e){const t=document.getElementById(e);if(!t)return;const a=await R();a&&a.requisites&&a.requisites.organization&&String(a.requisites.organization);const r=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
        <section class="church-hero" aria-labelledby="church-hero-title" style="--church-hero-image: url('${r}')">
            <div class="church-hero-content">
                <div class="eyebrow church-hero-kicker">Наш приход · Монино</div>
                <h1 class="church-hero-title" id="church-hero-title">О храме</h1>
                <p class="church-hero-subtitle">
                    История храма, его архитектура и сегодняшняя жизнь прихода
                    на территории военного гарнизона в Монино.
                </p>
            </div>
        </section>
      
    `}async function gt(e){const t=document.getElementById(e);if(!t)return;const[a,r]=await Promise.all([R(),Ie()]);if(!a){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const s=a.working_hours.map(v=>`<li>${v}</li>`).join(""),n=r&&r.schedule_info,o=n&&n.title?String(n.title):"",i=n&&Array.isArray(n.items)?n.items.filter(v=>v&&(v.name||v.time)):[],c=o&&i.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${o}</h3>
                                <ul class="contacts-schedule-list">
                                    ${i.map(v=>{const H=v.name?`<strong>${v.name}</strong>`:"",O=v.time?String(v.time):"";return`<li class="contacts-schedule-item">${H}${H&&O?" — ":""}${O}</li>`}).join("")}
                                </ul>
                            </div>`:"",u="55.828678, 38.201837",[p,h]=u.split(",").map(v=>v.trim()),g=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${u}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${u}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${h},${p}`}];t.innerHTML=`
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
                            <ul class="info-hours">${s}</ul>
                            ${c}
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${a.directions}</p>
                                <div class="map-links">
                                    ${g.map(v=>`<a href="${v.url}" target="_blank" rel="noopener" class="btn-route">${v.label}</a>`).join("")}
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
    `;const $="./assets/icons/contacts-icons.svg",L=document.getElementById("social-vk");L&&L.appendChild(he($,"icon-vk","icon-social-small"));const x=document.getElementById("directionsToggle"),k=document.getElementById("directionsContent");x&&k&&x.addEventListener("click",()=>{const v=k.classList.toggle("expanded");x.textContent=v?"Скрыть":"Как добраться"})}function Y(e){const t=document.getElementById("infoModal");t&&t.remove();const a=document.createElement("div");a.id="infoModal",a.className="modal-overlay",e.type&&a.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(i=>`<li>${i}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;a.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(a),setTimeout(()=>a.classList.add("active"),10);const s=a.querySelector(".modal-close"),n=a.querySelector(".info-btn"),o=()=>{a.classList.remove("active"),setTimeout(()=>a.remove(),300)};s.addEventListener("click",o),n.addEventListener("click",o),a.addEventListener("click",i=>{i.target===a&&o()})}async function ft(e){const t=document.getElementById(e);if(!t)return;const a={html:`<p>«Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного, дабы всякий верующий в Него, не погиб, но имел жизнь вечную».</p>
               <a href="https://azbyka.ru/biblia/?Jn.3:16" target="_blank" rel="noopener">(Ин. 3:16)</a>`};t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;const r=n=>{const o=document.getElementById("az_quote_wrap");if(!o)return;let i=n.link||"https://azbyka.ru/biblia";if(!n.link&&n.html){const c=String(n.html).match(/href="([^"]+)"/);c&&c[1]&&(i=c[1])}o.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${n.html}
            </div>
            
            <!-- Явная кнопка на Азбуку -->
            <div class="quote-actions">
                <a href="${i}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `},s=await _e();r(s||a)}function yt(e,t=null){if(!e)return t;const a=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return a&&a[1]?a[1]:t}function me(e,t,a={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:s="",showButton:n=!0,buttonText:o="Читать на Азбуке.ру →"}=a,i=t.link||yt(t.html,null),c=n&&!!i;return e.innerHTML=`
        <div class="azbyka-widget ${s}">
            <div class="azbyka-label">${r}</div>
            <div class="azbyka-text">${t.html}</div>
            ${c?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${o}
                    </a>
                </div>`:""}
        </div>
    `,!0}function ve(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function ge(e,t={}){if(!e)return;const{label:a,modifier:r="",message:s="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:n="https://azbyka.ru/",linkText:o="Перейти на Азбуку.ру →"}=t;e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--empty ${r}">
            <div class="azbyka-label">${a}</div>
            <p class="azbyka-empty">${s}</p>
            ${n?`
                <div class="azbyka-actions">
                    <a href="${n}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${o}
                    </a>
                </div>`:""}
        </div>
    `}const U="Вопрос дня";async function bt(e){const t=document.getElementById(e);if(!t)return;ve(t,U);const a=await je();if(!a){ge(t,{label:U,modifier:"azbyka-question",message:"Вопрос дня сейчас недоступен — Азбука.ру не отвечает."});return}me(t,a,{label:U,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const V="Термин дня";async function kt(e){const t=document.getElementById(e);if(!t)return;ve(t,V);const a=await Ne();if(!a){ge(t,{label:V,modifier:"azbyka-term",message:"Термин дня сейчас недоступен — Азбука.ру не отвечает."});return}me(t,a,{label:V,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const $t=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],wt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Lt(e){const t=e%10,a=e%100;return t===1&&a!==11?"день":t>=2&&t<=4&&(a<12||a>14)?"дня":"дней"}function Mt(e){const t=new Date;t.setHours(0,0,0,0);const a=new Date(e);a.setHours(0,0,0,0);const r=Math.round((a-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Lt(r)}`}async function St(e){const t=document.getElementById(e);if(!t)return;const a=await ue(1);if(!a.length){t.innerHTML="";return}const r=a[0],s=`${wt[r.date.getDay()]}, ${r.day} ${$t[r.monthIndex]||""}`,n=Mt(r.date),o=a.map(i=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${i.time||"—:—"}</span>
            <span class="mob-svc-name">${i.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="kicker">Ближайшая служба</div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${s}</span>
                <span class="mob-nearest-until">${n}</span>
            </div>
            <ul class="mob-nearest-list">${o}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `}const Et={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},xt="Все";async function Tt(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const r=(await xe()||[]).filter(h=>h&&h.src&&!h.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const s=[],n={};r.forEach(h=>{const g=h.category;!g||s.includes(g)||(s.push(g),n[g]=h.categoryLabel||Et[g]||g.replace(/_/g," "))});let o="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${s.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${oe("all",xt,r.length,!0)}
                    ${s.map(h=>oe(h,n[h],r.filter(g=>g.category===h).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${r.map(At).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const i=t.querySelector(".gallery-grid"),c=t.querySelector(".gallery-filters"),u=t.querySelector("[data-gallery-empty]"),p=()=>o==="all"?r:r.filter(h=>h.category===o);Ct({filters:c,grid:i,empty:u,getVisiblePhotos:p,setActiveCategory:h=>{o=h}}),Ht(t),It({grid:i,photos:r,getVisiblePhotos:p})}function oe(e,t,a,r=!1){return`
        <button type="button" class="gallery-filter${r?" active":""}"
                data-category="${e}" aria-pressed="${r?"true":"false"}">
            ${t} <span class="gallery-filter-count">${a}</span>
        </button>`}function At(e,t){const a=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${a||"Открыть фотографию"}">
            <img src="${e.src}" alt="${a}" loading="lazy">
        </button>`}function Ct({filters:e,grid:t,empty:a,getVisiblePhotos:r,setActiveCategory:s}){e&&e.addEventListener("click",n=>{const o=n.target.closest(".gallery-filter");if(!o)return;const i=o.dataset.category||"all";s(i),e.querySelectorAll(".gallery-filter").forEach(c=>{const u=c===o;c.classList.toggle("active",u),c.setAttribute("aria-pressed",u?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(c=>{const u=i==="all"||c.dataset.category===i;c.hidden=!u}),a&&(a.hidden=r().length>0)})}function Ht(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const a=()=>{const r=t.closest(".gallery-item"),s=document.createElement("span");s.className="gallery-item-placeholder",s.textContent="✥",t.replaceWith(s),r&&(r.dataset.broken="1",r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){a();return}t.addEventListener("error",a)})}function It({grid:e,photos:t,getVisiblePhotos:a}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографии"),r.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>
        <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
        <img class="gallery-lightbox-img" alt="">
        <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
        <p class="gallery-lightbox-caption" hidden></p>
    `,document.body.appendChild(r);const s=r.querySelector(".gallery-lightbox-img"),n=r.querySelector(".gallery-lightbox-caption"),o=r.querySelector(".gallery-lightbox-close"),i=r.querySelector('[data-dir="prev"]'),c=r.querySelector('[data-dir="next"]');let u=[],p=0,h=!1;const g=()=>{const k=u[p];if(!k)return;s.src=k.src;const v=k.alt||"";s.alt=v,n.textContent=v,n.hidden=!v;const H=u.length>1;i.hidden=!H,c.hidden=!H},$=k=>{u.length<=1||(p=(p+k+u.length)%u.length,g())},L=k=>{u=a(),u.length&&(p=u.indexOf(t[k]),p<0&&(p=0),g(),r.hidden=!1,h=!0,document.body.classList.add("gallery-lightbox-open"))},x=()=>{h&&(r.hidden=!0,h=!1,s.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"))};e.addEventListener("click",k=>{const v=k.target.closest(".gallery-item");if(!v||v.dataset.broken==="1")return;const H=Number(v.dataset.index);Number.isInteger(H)&&L(H)}),o.addEventListener("click",x),i.addEventListener("click",()=>$(-1)),c.addEventListener("click",()=>$(1)),r.addEventListener("click",k=>{k.target===r&&x()}),document.addEventListener("keydown",k=>{h&&(k.key==="Escape"?x():k.key==="ArrowLeft"?$(-1):k.key==="ArrowRight"&&$(1))})}const ie="install_prompt_shown";function Dt(e){try{return localStorage.getItem(e)}catch{return null}}function qt(e,t){try{localStorage.setItem(e,t)}catch{}}function Bt(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Dt(ie))return;const t=window.navigator.userAgent.toLowerCase(),a=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!a&&!r)return;let s=null,n=null,o=!1;const i=document.createElement("div");i.className="install-prompt",document.body.appendChild(i);const c=()=>{o=!0,i.classList.remove("visible"),qt(ie,"true"),setTimeout(()=>i.remove(),300)},u=p=>{if(o||n===p)return;n=p;let h="",g="";a?(h='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',g='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(p==="native"?(h="Нажмите кнопку ниже, чтобы установить приложение.",g=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(h="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",g='<button type="button" class="install-prompt-close">Понятно</button>')),i.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${h}</p>
                </div>
                <div class="install-prompt-actions">
                    ${g}
                </div>
            </div>
        `;const $=i.querySelector(".install-prompt-close");$&&$.addEventListener("click",c);const L=i.querySelector("#nativeInstallBtn");L&&L.addEventListener("click",async()=>{s&&(s.prompt(),await s.userChoice,s=null,c())}),setTimeout(()=>i.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",p=>{p.preventDefault(),s=p,u("native")}),window.addEventListener("appinstalled",()=>{s=null,c()}),setTimeout(()=>{n||u("fallback")},2e3)}const _t=["home","services","calendar","church","gallery","contacts"];function jt(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":_t.includes(t)?t:"home"}let ce=!1;function le(){const e=jt();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!ce&&(ce=!0,Tt("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;Ee("header-root"),We("hero-root"),Qe("mobile-nav-root"),ft("azbyka-quote-root"),St("home-nearest-root"),bt("azbyka-question-root"),kt("azbyka-term-root"),vt("church-intro"),mt("church-root"),gt("contacts-root"),Je("services-welcome-root",!0),Xe("calendar-root",e.getFullYear(),e.getMonth()),et("footer-root"),window.addEventListener("hashchange",le),le(),Bt(),await Nt()});async function Nt(){if(!localStorage.getItem("welcome_shown")){Y({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await ae();r&&localStorage.setItem("app_version",r.version);return}const t=await ae();let a=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(Y({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),a=!0),localStorage.setItem("app_version",t.version)),a||await zt()}async function zt(){const e=await De(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let a=[];try{a=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{a=[]}Array.isArray(a)||(a=[]);const r=Date.now(),s=t.find(n=>{if(!n||n.enabled===!1||n.id&&a.includes(n.id))return!1;if(n.until){const o=Date.parse(n.until);if(!Number.isNaN(o)&&r>o)return!1}return!0});s&&(Y({type:s.type||"announcement",title:s.title,message:s.message,items:s.items,buttonText:s.buttonText,thanksText:s.thanksText}),s.id&&(a.push(s.id),localStorage.setItem("seen_announcements",JSON.stringify(a))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
