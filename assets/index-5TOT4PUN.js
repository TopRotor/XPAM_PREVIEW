(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();function Ee(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function xe(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function ae(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,a=window.matchMedia("(min-width: 1024px)").matches;let n=e==="dark"||!e&&t?"dark":"light";return a&&(n="light"),document.body.classList.toggle("dark-theme",n==="dark"),n}const Te=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,Ae=`<img class="brand-symbol" src="${Te}" alt="" aria-hidden="true">`,Ce=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],He=Ce.filter(e=>e.page!=="calendar");function Ie(e){const t=document.getElementById(e);if(!t)return;Ee(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Ae}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${He.map(s=>`<a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">${s.label}</a>`).join("")}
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
    `;const a=document.getElementById("themeToggle"),n=s=>{const r=s==="dark";a.setAttribute("aria-pressed",String(r)),a.setAttribute("aria-label",r?"Включить светлую тему":"Включить тёмную тему")};n(ae()),a.addEventListener("click",()=>{n(xe())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{n(ae())})}const W=new Map;async function q(e){if(W.has(e))return W.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const a=await t.json();return W.set(e,a),a}async function qe(){try{const e=await q("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function De(){try{const e=await q("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Be(){try{const e=await q("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function _e(){try{return await q("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function je(e){return String(e).padStart(2,"0")}const se=new Set;async function ve(e,t){const a=new Date,n=Number.isInteger(e)?e:a.getFullYear(),s=Number.isInteger(t)?t:a.getMonth(),r=[`./data/schedule/${n}/${je(s+1)}.json`,`./data/schedule/${n}/${s+1}.json`];for(const i of r)if(!se.has(i))try{const o=await q(i);return o&&o.year===void 0&&(o.year=n),o&&o.monthIndex===void 0&&(o.monthIndex=s),o}catch{se.add(i)}return null}async function fe(){try{return await q("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function R(){try{return await q("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function ne(){try{return await q("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function ze(){try{const e=await q("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function Ne(){try{const e=await q("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function ye(e=3){const t=await ve();if(!t||!t.days)return[];const{year:a,monthIndex:n}=t,s=new Date;s.setHours(0,0,0,0);const r=Object.keys(t.days).map(Number).sort((d,h)=>d-h),i=(d,h)=>{const v=new Date(a,n,d);return(h.services||[]).map(g=>{const L=g.match(/(\d{1,2}:\d{2})/);return{date:v,day:d,monthIndex:n,time:L?L[1]:"",name:(L?g.replace(L[0],""):g).trim(),saint:h.saint||""}})},o=(d,h)=>{const v=[];let g=0;for(const L of d){const x=t.days[L];if(!(!x||!Array.isArray(x.services)||!x.services.length)&&(v.push(...i(L,x)),g+=1,g>=h))break}return v},c=r.filter(d=>{const h=t.days[d];return!h||!Array.isArray(h.services)||!h.services.length?!1:new Date(a,n,d)>=s});let l=o(c,e);return l.length||(l=o(r,e)),l}const Oe="https://azbyka.ru/wp-json/az/v1",Pe=12e3;async function K(e){const t=new AbortController,a=setTimeout(()=>t.abort(),Pe);try{const n=await fetch(`${Oe}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!n.ok)throw new Error(`HTTP ${n.status}`);const s=await n.json();return!s||!s.html?null:{html:String(s.html),link:typeof s.link=="string"?s.link:null,title:typeof s.title=="string"?s.title:""}}catch(n){return console.warn(`[dataService] Азбука (${e}) недоступна:`,n),null}finally{clearTimeout(a)}}function Re(){return K("bquote-of-day")}function Fe(){return K("question-of-day")}function We(){return K("term-of-day")}function Ue(){return"./images/common/hero.jpg"}function ge(e,t,a=""){const n="http://www.w3.org/2000/svg",s=document.createElementNS(n,"svg");a&&s.setAttribute("class",a),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false");const r=document.createElementNS(n,"use");return r.setAttribute("href",`${e}#${t}`),s.appendChild(r),s}const be=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Ye=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${be}</svg>`,Ve=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ge=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Ke(e){const t=document.getElementById(e);if(!t)return;const a=Ue();let n=[];try{n=await ye(1)}catch{n=[]}const s=n.length?n[0]:null,r=s?`${Ve[s.date.getDay()]}, ${s.day} ${Ge[s.monthIndex]}`:"",i=n.length===1?`<div class="note-time">${s.time||"—:—"}</div>
           <div class="note-type">${s.name}</div>`:`<ul class="note-services">
               ${n.map(c=>`
                   <li class="note-service">
                       <span class="note-service-time">${c.time||"—:—"}</span>
                       <span class="note-service-name">${c.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Ye}<span>Русская православная церковь</span></div>
                <h1>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · рабочий посёлок Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${s?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${r}</div>
                    ${i}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const o=t.querySelector(".hero");if(o){const c=new URL(a,document.baseURI).href;o.style.setProperty("--hero-image",`url("${c}")`)}}const Qe=new URL("./assets/icons/chram.png",document.baseURI).href,N={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${be}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Qe}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},Xe=[{href:"#home",page:"home",label:"Главная",icon:N.home},{href:"#services",page:"services",label:"Службы",icon:N.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:N.calendar},{href:"#church",page:"church",label:"О храме",icon:N.about}],Je=Xe.filter(e=>e.page!=="calendar"),Ze=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],et=["gallery","contacts"];function tt(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function at(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Ze.map(o=>`<a href="${o.href}">${o.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Je.map(o=>`
                <a href="${o.href}" data-page="${o.page}" class="${o.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${o.icon}</span>
                    <span class="mobile-nav-label">${o.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${N.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const a=document.getElementById("mobileMore"),n=document.getElementById("mobileMoreBtn"),s=document.getElementById("mobileMoreBackdrop"),r=()=>{const o=a.classList.contains("open"),c=et.includes(tt());n.classList.toggle("active",o||c),n.setAttribute("aria-expanded",String(o)),s&&s.classList.toggle("open",o)},i=()=>{a.classList.remove("open"),r()};n.addEventListener("click",()=>{a.classList.toggle("open"),r()}),s&&s.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(o=>{o.addEventListener("click",i)}),R().then(o=>{const c=o&&o.social&&o.social.vk;if(!c)return;const l=document.createElement("a");l.href=c,l.textContent="Группа ВКонтакте",l.target="_blank",l.rel="noopener noreferrer",l.addEventListener("click",i),a.appendChild(l)}).catch(()=>{}),window.addEventListener("hashchange",i),r()}function st(e,t={}){const a=document.getElementById(e);if(!a)return;const n=typeof t=="boolean"?t:!!t.compact,s=new Date().getHours();let r="Добро пожаловать";s>=5&&s<12?r="Доброе утро":s>=12&&s<18?r="Добрый день":r="Добрый вечер";const i=new Date,o=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],l=`${i.getDate()} ${c[i.getMonth()]}, ${o[i.getDay()]}`;a.innerHTML=`
        <div class="welcome-block${n?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${l}</p>
            <h1 class="welcome-title">${r},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const re=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],nt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],oe=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],ie=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];async function rt(e,t,a){const n=document.getElementById(e);if(!n)return;const s=new Date,r={year:Number.isInteger(t)?t:s.getFullYear(),month:Number.isInteger(a)?a:s.getMonth(),view:"days",expanded:!1};let i=null,o=null;n.innerHTML=`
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
        </div>`;const c=n.querySelector("#calendar-content"),l=n.querySelector("#calMonth"),d=n.querySelectorAll(".view-btn");d.forEach(u=>u.addEventListener("click",()=>{r.view=u.dataset.view,d.forEach(p=>{const m=p===u;p.classList.toggle("active",m),p.setAttribute("aria-pressed",m?"true":"false")}),g()})),n.querySelector("#calPrev").addEventListener("click",()=>h(-1)),n.querySelector("#calNext").addEventListener("click",()=>h(1));function h(u){let p=r.month+u,m=r.year;p<0?(p=11,m-=1):p>11&&(p=0,m+=1),r.month=p,r.year=m,r.expanded=!1,v()}async function v(){if(c.innerHTML='<p class="cal-loading">Загрузка…</p>',l.textContent=`${ie[r.month]} ${r.year}`,i=await ve(r.year,r.month),i&&i.month&&(l.textContent=i.month),i&&i.days){const u=new Date;if(u.getFullYear()===r.year&&u.getMonth()===r.month)o=u.getDate();else{const m=Object.keys(i.days).map(Number).sort((w,f)=>w-f);o=m.length?m[0]:1}}else o=null;g()}function g(){if(!i||!i.days){c.innerHTML=`<div class="cal-empty">Расписание на ${ie[r.month].toLowerCase()} ${r.year} пока не опубликовано.</div>`;return}r.view==="days"?Z():X()}function L(u){const w=(7-new Date(r.year,r.month,u).getDay())%7;return u+w}function x(u){const p=$(L(u));return p?p.replace("-я",""):""}function $(u){if(!i.weeks)return"";const p=i.weeks[u];if(!p)return"";const m=p.match(/(\d+)-я/);return m?`${m[1]}-я`:""}function y(u){if(!i.weeks)return"";const p=i.weeks[L(u)];return p?p.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function H(){var w;const u=new Date;if(u.getFullYear()!==r.year||u.getMonth()!==r.month)return null;const p=Object.keys(i.days).map(Number).filter(f=>Array.isArray(i.days[f].services)&&i.days[f].services.length).sort((f,M)=>f-M);if(!p.length)return null;const m=u.getDate();return p.includes(m)?m:(w=p.find(f=>f>m))!=null?w:p[p.length-1]}function O(u,p){const w=new Date(r.year,r.month,u).getDay();let f="day-cell";(w===0||w===6)&&(f+=" weekend"),w===0&&(f+=" sunday");const M=i.days[u];M&&M.type==="feast"&&(f+=" feast-day"),u===p&&(f+=" today"),o===u&&(f+=" selected");let S=`<div class="${f}" data-day="${u}">`;return S+=`<div class="day-number">${u}</div>`,M&&M.services&&(S+='<div class="day-services">',M.services.forEach(T=>{let b="dot-default",k="М";T.includes("Литургия")?(b="dot-liturgy",k="Л"):T.includes("Всенощное")?(b="dot-vigil",k="В"):T.includes("Заупокойная")&&(b="dot-default",k="З");const C=T.match(/\d{1,2}:\d{2}/),D=C?C[0]:"";S+=`<div class="service-item"><span class="dot ${b}"></span><span class="service-time">${D}<span class="service-abbr"> ${k}</span></span></div>`}),S+="</div>"),S+="</div>",S}function X(){const u=r.year,p=r.month,m=new Date(u,p+1,0).getDate(),w=new Date(u,p,1).getDay(),f=w===0?6:w-1,M=new Date,S=M.getFullYear()===u&&M.getMonth()===p?M.getDate():null,T=re.map((E,I)=>`<div class="weekday${I>=5?" weekend":""}">${E}</div>`).join(""),b=f+m,k=Math.ceil(b/7),C=new Date(u,p,0).getDate();let D="";for(let E=0;E<k;E++){let I="";for(let B=0;B<7;B++){const A=E*7+B-f+1;if(A>=1&&A<=m)I+=O(A,S);else{const F=A<1?-1:1,z=A<1?C+A:A-m,_=new Date(u,p+F,z),j=`Перейти к ${z} ${oe[_.getMonth()]} ${_.getFullYear()}`;I+=`<div class="day-cell day-cell--other" data-month-shift="${F}" role="button" tabindex="0" aria-label="${j}"><div class="day-number">${z}</div></div>`}}D+=`<div class="calendar-week">${I}</div>`}c.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks">
                        <div class="calendar-weekdays">${T}</div>
                        <div class="calendar-weeks">${D}</div>
                    </div>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,Le(c.querySelector("#selected-day-card-container")),c.querySelectorAll(".day-cell[data-day]").forEach(E=>{E.addEventListener("click",()=>{o=parseInt(E.dataset.day,10),X()})}),c.querySelectorAll(".day-cell--other[data-month-shift]").forEach(E=>{const I=Number(E.dataset.monthShift),B=()=>h(I);E.addEventListener("click",B),E.addEventListener("keydown",A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),B())})})}function Le(u){const p=o!=null?i.days[o]:null,m=document.createElement("div");if(m.className="selected-day-card",!p)m.innerHTML=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const w=new Date(r.year,r.month,o);let f="";Array.isArray(p.services)&&p.services.forEach(k=>{const C=k.match(/\d{1,2}:\d{2}/),D=C?C[0]:"",E=(C?k.replace(C[0],""):k).trim();f+=`
                        <div class="card-service-item">
                            <span class="dot ${J(k)}"></span>
                            <span class="card-service-name">${E}</span>
                            ${D?`<span class="card-service-time">${D}</span>`:""}
                        </div>`});const M=x(o)?`Неделя ${x(o)}-я`:"",S=M?`<div class="card-week">${M}</div>`:"",T=p.saint?`<div class="card-saint">${p.saint}</div>`:"";let b="";p.notes&&p.notes.length>0&&(b=`<div class="card-notes">${p.notes.map(k=>`<p>${k}</p>`).join("")}</div>`),m.innerHTML=`
                <div class="card-header">
                    <div class="card-date">${o} ${oe[r.month]}</div>
                    <div class="card-weekday">${nt[w.getDay()]}</div>
                </div>
                <div class="card-body">
                    <div class="card-services">${f}</div>
                    ${S}
                    ${T}
                    ${b}
                </div>`}u.innerHTML="",u.appendChild(m),requestAnimationFrame(()=>m.classList.add("visible"))}function J(u){return u.includes("Литургия")?"dot-liturgy":u.includes("Всенощное")?"dot-vigil":"dot-default"}const Me=7;function Z(){const u=new Date(r.year,r.month+1,0).getDate(),p=H(),m=Object.keys(i.days).map(Number).filter(b=>b>=1&&b<=u).sort((b,k)=>b-k),w=m.length>Me,f=new Date,M=new Date(f.getFullYear(),f.getMonth(),f.getDate());let S=`<div class="schedule-list${r.expanded?" is-expanded":""}">`;m.forEach(b=>{const k=i.days[b];if(!k)return;const C=new Date(r.year,r.month,b),D=re[(C.getDay()+6)%7],E=k.type==="feast",I=b===p,B=y(b),A=C<M,z=(Array.isArray(k.services)?k.services:[]).map(j=>{const P=j.match(/\d{1,2}:\d{2}/),te=P?P[0]:"",Se=(P?j.replace(P[0],""):j).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${J(j)}"></span>
                        <span class="schedule-service-name">${Se}</span>
                        ${te?`<span class="schedule-service-time">${te}</span>`:""}
                    </div>`}).join(""),_=["schedule-row"];E&&_.push("feast-day"),I?_.push("current-day"):A&&_.push("is-past"),S+=`
                <div class="${_.join(" ")}" data-day="${b}"${I?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(b).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${D})</span>
                    </div>
                    <div class="schedule-saints">
                        ${B?`<div class="schedule-week">${B}</div>`:""}
                        ${k.saint||""}
                    </div>
                    <div class="schedule-services">${z}</div>
                </div>`}),S+="</div>",w&&(S+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${r.expanded}">
                        ${r.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),c.innerHTML=S;const T=c.querySelector("#scheduleExpand");T&&T.addEventListener("click",()=>{r.expanded=!r.expanded,Z()}),requestAnimationFrame(ee)}function ee(){if(r.view!=="days"||r.expanded)return;const u=c.querySelector(".schedule-list"),p=c.querySelector(".schedule-row.current-day");if(!u||!p)return;const m=u.getBoundingClientRect(),w=window.innerHeight||document.documentElement.clientHeight;if(!m.height||m.top>=w||m.bottom<=0)return;const f=p.getBoundingClientRect(),M=f.top-m.top+u.scrollTop-(u.clientHeight-f.height)/2,S=Math.max(0,u.scrollHeight-u.clientHeight),T=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);u.scrollTo({top:Math.max(0,Math.min(M,S)),behavior:T?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(p=>{p.some(m=>m.isIntersecting)&&requestAnimationFrame(ee)},{threshold:.15}).observe(n),v()}async function ot(e){const t=document.getElementById(e);if(!t)return;let a="v0.0.0";try{const c=await fetch("./sw.js");if(c.ok){const d=(await c.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(a=d[1])}}catch(c){console.warn("Не удалось получить версию из sw.js",c)}const n="toprotor@protonmail.com",s=encodeURIComponent("Предложение по улучшению сайта храма"),r=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${n}?subject=${s}&body=${r}`;t.innerHTML=`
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

                <!-- Мобильный компактный блок: версия, обратная связь, ВКонтакте -->
                <div class="footer-mobile">
                    <span class="footer-mobile-version">Версия ${a}</span>
                    <div class="footer-mobile-links">
                        <a class="footer-mobile-feedback" href="${i}">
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
    `;const o=t.querySelector(".footer-mobile-vk-icon");o&&o.appendChild(ge("./assets/icons/contacts-icons.svg","icon-vk"))}const it={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},ce=50;async function ct(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await De(),a=e.dataset.tab;if(!(a&&a!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((n,s)=>{const r=it[n.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${s===0?" active":""}"
                                data-stage="${s}"
                                aria-pressed="${s===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${n.year||`Период ${s+1}`}</strong>
                            ${r?`<span class="history-stage-chip-hint">${r}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((n,s)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${s}"${s===0?"":" hidden"}>
                    <div class="history-cards">
                        ${dt(n)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,lt(e),e.querySelectorAll(".history-period-media img").forEach(n=>{n.addEventListener("error",()=>{const s=n.closest(".history-period"),r=n.closest(".history-period-media");r&&r.remove(),s&&s.classList.add("history-period--no-media")})})}}function lt(e){const t=[...e.querySelectorAll(".history-stage-chip")],a=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!a.length)return;const n=e.querySelector('[data-stage-nav="prev"]'),s=e.querySelector('[data-stage-nav="next"]');let r=Math.max(0,t.findIndex(o=>o.classList.contains("active")));const i=o=>{if(o<0||o>=a.length)return;r=o,t.forEach((l,d)=>{const h=d===o;l.classList.toggle("active",h),l.setAttribute("aria-pressed",h?"true":"false")}),a.forEach((l,d)=>{l.hidden=d!==o}),n&&(n.disabled=o===0),s&&(s.disabled=o===a.length-1);const c=t[o];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((o,c)=>{o.addEventListener("click",()=>i(c))}),n&&n.addEventListener("click",()=>i(r-1)),s&&s.addEventListener("click",()=>i(r+1)),n&&(n.disabled=r===0),s&&(s.disabled=r===a.length-1),a.forEach(o=>{let c=null,l=null;o.addEventListener("touchstart",d=>{if(d.touches.length!==1){c=null,l=null;return}c=d.touches[0].clientX,l=d.touches[0].clientY},{passive:!0}),o.addEventListener("touchend",d=>{if(c===null)return;const h=d.changedTouches&&d.changedTouches[0],v=h?h.clientX-c:0,g=h?h.clientY-l:0;c=null,l=null,!(Math.abs(g)>Math.abs(v))&&(v<=-ce?i(r+1):v>=ce&&i(r-1))},{passive:!0}),o.addEventListener("touchcancel",()=>{c=null,l=null},{passive:!0})})}function dt(e){const t=!!(e.image&&!e.placeholder),a=t?`<div class="history-period-media">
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
    `}async function ut(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const[t,a]=await Promise.all([Ne(),R()]),n=e.dataset.tab;if(n&&n!=="rector")return;const s=Array.isArray(t)?t.find(c=>/настоятел/i.test(c.role||""))||t[0]:null;if(!s){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}const r=a&&a.email?a.email:"",i=a&&a.phone?a.phone:"";e.innerHTML=`
        <article class="rector-card">
            ${ht(s)}
            <div class="rector-body">
                ${s.role?`<div class="rector-role">${s.role}</div>`:""}
                <h3 class="rector-name">${s.name||""}</h3>
                ${s.description?`<p class="rector-desc">${s.description}</p>`:""}
                ${pt(s)}
                ${r||i?`
                <div class="rector-contacts">
                    ${r?`<a class="rector-contact" href="mailto:${r}">${r}</a>`:""}
                    ${i?`<a class="rector-contact" href="tel:${i.replace(/[^\d+]/g,"")}">${i}</a>`:""}
                </div>`:""}
            </div>
        </article>
    `;const o=e.querySelector(".rector-photo img");o&&o.addEventListener("error",()=>{const c=document.createElement("div");c.className="rector-photo rector-photo--placeholder",c.textContent="✥";const l=o.closest(".rector-photo");l&&l.replaceWith(c)})}function ht(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function pt(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const a=Array.isArray(e.awards)&&e.awards.length?`
            <div class="rector-fact rector-fact--awards">
                <dt class="rector-fact-label">Награды</dt>
                <dd class="rector-fact-value">
                    <ul class="rector-awards">
                        ${e.awards.map(n=>`
                            <li class="rector-award">
                                <span class="rector-award-year">${n.year}</span>
                                <span class="rector-award-text">${n.text}</span>
                            </li>
                        `).join("")}
                    </ul>
                </dd>
            </div>`:"";return!t.length&&!a?"":`
        <dl class="rector-facts">
            ${t.map(([n,s])=>`
                <div class="rector-fact">
                    <dt class="rector-fact-label">${n}</dt>
                    <dd class="rector-fact-value">${s}</dd>
                </div>
            `).join("")}
            ${a}
        </dl>
    `}async function mt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Be(),a=e.dataset.tab;if(a&&a!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const n=[...t].sort((s,r)=>(s.level||0)-(r.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${n.map(ft).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(s=>{s.addEventListener("error",()=>{const r=s.closest(".hierarchy-step-photo");r&&r.remove()})})}function vt(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function ft(e){const t=vt(e.image),a=t?`<div class="hierarchy-step-photo">
               <img src="${t}" alt="${e.organization||""}" loading="lazy">
           </div>`:"",n=e.site?`<a class="hierarchy-step-site" href="${e.site}" target="_blank" rel="noopener">${e.site}</a>`:"";return`
        <li class="hierarchy-step">
            ${a}
            <div class="hierarchy-step-body">
                <h3 class="hierarchy-step-org">${e.organization||""}</h3>
                ${e.head?`<p class="hierarchy-step-head"><span class="hierarchy-step-label">Глава:</span> ${e.head}</p>`:""}
                ${e.cathedral?`<p class="hierarchy-step-meta">${e.cathedral}</p>`:""}
                ${n}
            </div>
        </li>
    `}async function yt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await _e(),a=e.dataset.tab;if(a&&a!=="patron")return;const n=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],s=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!n.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const r=gt(t.image);e.innerHTML=`
        <article class="patron">
            ${r?`
            <div class="patron-media">
                <img src="${r}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${n.length?`<div class="patron-life">${n.map(i=>`<p>${i}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${s.length?`
                <div class="patron-links">
                    ${s.map(i=>`<a class="patron-link" href="${i.url}" target="_blank" rel="noopener">${i.label||i.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const o=()=>{const c=i.closest(".patron-media");c&&c.remove()};if(i.complete&&i.naturalWidth===0){o();return}i.addEventListener("error",o)})}function gt(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const bt=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],kt={history:ct,rector:ut,hierarchy:mt,patron:yt};function $t(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${bt.map(c=>`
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
    `;const a=t.querySelector(".church-hub"),n=t.querySelector(".church-screen"),s=t.querySelector(".church-screen-content"),r=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const l=()=>{const d=c.closest(".church-hub-media");d&&d.remove()};if(c.complete&&c.naturalWidth===0){l();return}c.addEventListener("error",l)});const i=()=>{n.hidden=!0,a.hidden=!1,delete s.dataset.tab,s.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},o=c=>{const l=kt[c];l&&(a.hidden=!0,n.hidden=!1,s.dataset.tab=c,s.innerHTML="",l(s),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>o(c.dataset.section))}),r.addEventListener("click",i)}async function wt(e){const t=document.getElementById(e);if(!t)return;const[a,n]=await Promise.all([R(),fe()]);a&&a.requisites&&a.requisites.organization&&String(a.requisites.organization);const s=n&&n.schedule_info,r=s&&s.title?String(s.title):"",i=s&&Array.isArray(s.items)?s.items.filter(c=>c&&(c.name||c.time)):[];r&&i.length&&`${r}${i.map(c=>{const l=c.name?`<strong>${c.name}</strong>`:"",d=c.time?String(c.time):"";return`<li class="church-schedule-item">${l}${l&&d?" — ":""}${d}</li>`}).join("")}`;const o=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
        <section class="church-hero" aria-labelledby="church-hero-title" style="--church-hero-image: url('${o}')">
            <div class="church-hero-content">
                <div class="eyebrow church-hero-kicker">Церковь Георгия Победоносца · Монино</div>
                <h1 class="church-hero-title" id="church-hero-title">О храме</h1>
                <p class="church-hero-subtitle">
                    История храма, его архитектура и сегодняшняя жизнь прихода
                    на территории бывшего военного гарнизона в Монино.
                </p>
            </div>
        </section>
      
    `}async function Lt(e){const t=document.getElementById(e);if(!t)return;const[a,n]=await Promise.all([R(),fe()]);if(!a){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const s=a.working_hours.map(y=>`<li>${y}</li>`).join(""),r=n&&n.schedule_info,i=r&&r.title?String(r.title):"",o=r&&Array.isArray(r.items)?r.items.filter(y=>y&&(y.name||y.time)):[],c=i&&o.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${i}</h3>
                                <ul class="contacts-schedule-list">
                                    ${o.map(y=>{const H=y.name?`<strong>${y.name}</strong>`:"",O=y.time?String(y.time):"";return`<li class="contacts-schedule-item">${H}${H&&O?" — ":""}${O}</li>`}).join("")}
                                </ul>
                            </div>`:"",l="55.828678, 38.201837",[d,h]=l.split(",").map(y=>y.trim()),v=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${l}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${l}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${h},${d}`}];t.innerHTML=`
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
                                    ${v.map(y=>`<a href="${y.url}" target="_blank" rel="noopener" class="btn-route">${y.label}</a>`).join("")}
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
    `;const g="./assets/icons/contacts-icons.svg",L=document.getElementById("social-vk");L&&L.appendChild(ge(g,"icon-vk","icon-social-small"));const x=document.getElementById("directionsToggle"),$=document.getElementById("directionsContent");x&&$&&x.addEventListener("click",()=>{const y=$.classList.toggle("expanded");x.textContent=y?"Скрыть":"Как добраться"})}function G(e){const t=document.getElementById("infoModal");t&&t.remove();const a=document.createElement("div");a.id="infoModal",a.className="modal-overlay",e.type&&a.classList.add(`info-modal--${e.type}`);const n=e.items?`<ul class="info-list">${e.items.map(o=>`<li>${o}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;a.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${n}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(a),setTimeout(()=>a.classList.add("active"),10);const s=a.querySelector(".modal-close"),r=a.querySelector(".info-btn"),i=()=>{a.classList.remove("active"),setTimeout(()=>a.remove(),300)};s.addEventListener("click",i),r.addEventListener("click",i),a.addEventListener("click",o=>{o.target===a&&i()})}const U={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"};async function Mt(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;const a=r=>{const i=document.getElementById("az_quote_wrap");if(!i)return;let o=r.link||"https://azbyka.ru/biblia";if(!r.link&&r.html){const c=String(r.html).match(/href="([^"]+)"/);c&&c[1]&&(o=c[1])}i.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${r.html}
            </div>
            
            <!-- Явная кнопка на Азбуку -->
            <div class="quote-actions">
                <a href="${o}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `},n=()=>{const r=document.getElementById("az_quote_wrap");r&&(r.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${U.text}</blockquote>
                <cite class="quote-fallback-source">${U.source}</cite>
            </div>
            <div class="quote-actions">
                <a href="${U.link}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `)};let s=null;try{s=await Re()}catch(r){console.warn("[Quote] Цитата дня Азбуки недоступна:",r)}s&&s.html?a(s):n()}function St(e,t=null){if(!e)return t;const a=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return a&&a[1]?a[1]:t}function ke(e,t,a={}){if(!e||!t||!t.html)return!1;const{label:n,modifier:s="",showButton:r=!0,buttonText:i="Читать на Азбуке.ру →"}=a,o=t.link||St(t.html,null),c=r&&!!o;return e.innerHTML=`
        <div class="azbyka-widget ${s}">
            <div class="azbyka-label">${n}</div>
            <div class="azbyka-text">${t.html}</div>
            ${c?`
                <div class="azbyka-actions">
                    <a href="${o}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${i}
                    </a>
                </div>`:""}
        </div>
    `,!0}function $e(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function we(e,t={}){if(!e)return;const{label:a,modifier:n="",heading:s="",text:r="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:o="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,l=!!(s||r),d=l?`
            <div class="azbyka-text azbyka-fallback">
                ${s?`<h3 class="azbyka-fallback-title">${s}</h3>`:""}
                ${r?`<p class="azbyka-fallback-text">${r}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,h=["azbyka-widget",l?"":"azbyka-widget--empty",n].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${h}">
            <div class="azbyka-label">${a}</div>
            ${d}
            ${o?`
                <div class="azbyka-actions">
                    <a href="${o}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const Y="Вопрос дня",le={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function Et(e){const t=document.getElementById(e);if(!t)return;$e(t,Y);let a=null;try{a=await Fe()}catch(n){console.warn("[Question] Вопрос дня Азбуки недоступен:",n)}if(!a){we(t,{label:Y,modifier:"azbyka-question",heading:le.heading,text:le.text});return}ke(t,a,{label:Y,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const V="Термин дня",de={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function xt(e){const t=document.getElementById(e);if(!t)return;$e(t,V);let a=null;try{a=await We()}catch(n){console.warn("[Term] Термин дня Азбуки недоступен:",n)}if(!a){we(t,{label:V,modifier:"azbyka-term",heading:de.heading,text:de.text});return}ke(t,a,{label:V,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Tt="https://azbyka.ru/days/widgets/presentations.json",Q="Святые дня",At=12e3;async function Ct(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${Q}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const a=await Ht(At),n=a&&typeof a.presentations=="string"?a.presentations.trim():"";if(!n)throw new Error("Пустой ответ");It(t,a.imgs,n)}catch(a){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",a),qt(t)}}}async function Ht(e){const t=new AbortController,a=setTimeout(()=>t.abort(),e);try{const n=new URLSearchParams({image:"1",prevNextLinks:"0"}),s=await fetch(`${Tt}?${n.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}finally{clearTimeout(a)}}function It(e,t,a){const n=Array.isArray(t)?t.filter(Boolean):[],s=n.length?n[Math.floor(Math.random()*n.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${Q}</div>
        <div class="azbyka-saints-body">
            ${s?`<div class="days-image">${s}</div>`:""}
            ${a}
        </div>
    `,e.querySelectorAll("a[href]").forEach(r=>{r.target||(r.target="_blank",r.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(r=>{if(r.style.width="",r.style.height="",r.style.maxWidth="",r.removeAttribute("width"),r.removeAttribute("height"),!r.alt){const i=r.closest("a");r.alt=i&&i.title||"Икона святого дня"}r.loading="lazy",r.decoding="async"})}function qt(e){e.innerHTML=`
        <div class="azbyka-label">${Q}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}const Dt=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Bt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function _t(e){const t=e%10,a=e%100;return t===1&&a!==11?"день":t>=2&&t<=4&&(a<12||a>14)?"дня":"дней"}function jt(e){const t=new Date;t.setHours(0,0,0,0);const a=new Date(e);a.setHours(0,0,0,0);const n=Math.round((a-t)/864e5);return n<=0?"сегодня":n===1?"завтра":n===2?"послезавтра":`через ${n} ${_t(n)}`}async function zt(e){const t=document.getElementById(e);if(!t)return;const a=await ye(1);if(!a.length){t.innerHTML="";return}const n=a[0],s=`${Bt[n.date.getDay()]}, ${n.day} ${Dt[n.monthIndex]||""}`,r=jt(n.date),i=a.map(o=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${o.time||"—:—"}</span>
            <span class="mob-svc-name">${o.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="kicker">Ближайшая служба</div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${s}</span>
                <span class="mob-nearest-until">${r}</span>
            </div>
            <ul class="mob-nearest-list">${i}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `}const Nt={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Ot="Все";async function Pt(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const n=(await qe()||[]).filter(h=>h&&h.src&&!h.placeholder);if(!n.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const s=[],r={};n.forEach(h=>{const v=h.category;!v||s.includes(v)||(s.push(v),r[v]=h.categoryLabel||Nt[v]||v.replace(/_/g," "))});let i="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${s.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${ue("all",Ot,n.length,!0)}
                    ${s.map(h=>ue(h,r[h],n.filter(v=>v.category===h).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${n.map(Rt).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const o=t.querySelector(".gallery-grid"),c=t.querySelector(".gallery-filters"),l=t.querySelector("[data-gallery-empty]"),d=()=>i==="all"?n:n.filter(h=>h.category===i);Ft({filters:c,grid:o,empty:l,getVisiblePhotos:d,setActiveCategory:h=>{i=h}}),Wt(t),Ut({grid:o,photos:n,getVisiblePhotos:d})}function ue(e,t,a,n=!1){return`
        <button type="button" class="gallery-filter${n?" active":""}"
                data-category="${e}" aria-pressed="${n?"true":"false"}">
            ${t} <span class="gallery-filter-count">${a}</span>
        </button>`}function Rt(e,t){const a=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${a||"Открыть фотографию"}">
            <img src="${e.src}" alt="${a}" loading="lazy">
        </button>`}function Ft({filters:e,grid:t,empty:a,getVisiblePhotos:n,setActiveCategory:s}){e&&e.addEventListener("click",r=>{const i=r.target.closest(".gallery-filter");if(!i)return;const o=i.dataset.category||"all";s(o),e.querySelectorAll(".gallery-filter").forEach(c=>{const l=c===i;c.classList.toggle("active",l),c.setAttribute("aria-pressed",l?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(c=>{const l=o==="all"||c.dataset.category===o;c.hidden=!l}),a&&(a.hidden=n().length>0)})}function Wt(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const a=()=>{const n=t.closest(".gallery-item"),s=document.createElement("span");s.className="gallery-item-placeholder",s.textContent="✥",t.replaceWith(s),n&&(n.dataset.broken="1",n.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){a();return}t.addEventListener("error",a)})}function Ut({grid:e,photos:t,getVisiblePhotos:a}){const n=document.createElement("div");n.className="gallery-lightbox",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Просмотр фотографии"),n.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>
        <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
        <img class="gallery-lightbox-img" alt="">
        <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
        <p class="gallery-lightbox-caption" hidden></p>
    `,document.body.appendChild(n);const s=n.querySelector(".gallery-lightbox-img"),r=n.querySelector(".gallery-lightbox-caption"),i=n.querySelector(".gallery-lightbox-close"),o=n.querySelector('[data-dir="prev"]'),c=n.querySelector('[data-dir="next"]');let l=[],d=0,h=!1;const v=()=>{const $=l[d];if(!$)return;s.src=$.src;const y=$.alt||"";s.alt=y,r.textContent=y,r.hidden=!y;const H=l.length>1;o.hidden=!H,c.hidden=!H},g=$=>{l.length<=1||(d=(d+$+l.length)%l.length,v())},L=$=>{l=a(),l.length&&(d=l.indexOf(t[$]),d<0&&(d=0),v(),n.hidden=!1,h=!0,document.body.classList.add("gallery-lightbox-open"))},x=()=>{h&&(n.hidden=!0,h=!1,s.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"))};e.addEventListener("click",$=>{const y=$.target.closest(".gallery-item");if(!y||y.dataset.broken==="1")return;const H=Number(y.dataset.index);Number.isInteger(H)&&L(H)}),i.addEventListener("click",x),o.addEventListener("click",()=>g(-1)),c.addEventListener("click",()=>g(1)),n.addEventListener("click",$=>{$.target===n&&x()}),document.addEventListener("keydown",$=>{h&&($.key==="Escape"?x():$.key==="ArrowLeft"?g(-1):$.key==="ArrowRight"&&g(1))})}const he="install_prompt_shown";function Yt(e){try{return localStorage.getItem(e)}catch{return null}}function Vt(e,t){try{localStorage.setItem(e,t)}catch{}}function Gt(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Yt(he))return;const t=window.navigator.userAgent.toLowerCase(),a=/iphone|ipad|ipod/.test(t),n=/android/.test(t);if(!a&&!n)return;let s=null,r=null,i=!1;const o=document.createElement("div");o.className="install-prompt",document.body.appendChild(o);const c=()=>{i=!0,o.classList.remove("visible"),Vt(he,"true"),setTimeout(()=>o.remove(),300)},l=d=>{if(i||r===d)return;r=d;let h="",v="";a?(h='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',v='<button type="button" class="install-prompt-close">Понятно</button>'):n&&(d==="native"?(h="Нажмите кнопку ниже, чтобы установить приложение.",v=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(h="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",v='<button type="button" class="install-prompt-close">Понятно</button>')),o.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${h}</p>
                </div>
                <div class="install-prompt-actions">
                    ${v}
                </div>
            </div>
        `;const g=o.querySelector(".install-prompt-close");g&&g.addEventListener("click",c);const L=o.querySelector("#nativeInstallBtn");L&&L.addEventListener("click",async()=>{s&&(s.prompt(),await s.userChoice,s=null,c())}),setTimeout(()=>o.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",d=>{d.preventDefault(),s=d,l("native")}),window.addEventListener("appinstalled",()=>{s=null,c()}),setTimeout(()=>{r||l("fallback")},2e3)}const Kt=["home","services","calendar","church","gallery","contacts"];function Qt(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":Kt.includes(t)?t:"home"}let pe=!1;function me(){const e=Qt();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!pe&&(pe=!0,Pt("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;Ie("header-root"),Ke("hero-root"),at("mobile-nav-root"),Mt("azbyka-quote-root"),zt("home-nearest-root"),Et("azbyka-question-root"),xt("azbyka-term-root"),Ct("azbyka-saints-root"),wt("church-intro"),$t("church-root"),Lt("contacts-root"),st("services-welcome-root",!0),rt("calendar-root",e.getFullYear(),e.getMonth()),ot("footer-root"),window.addEventListener("hashchange",me),me(),Gt(),await Xt()});async function Xt(){if(!localStorage.getItem("welcome_shown")){G({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const n=await ne();n&&localStorage.setItem("app_version",n.version);return}const t=await ne();let a=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(G({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),a=!0),localStorage.setItem("app_version",t.version)),a||await Jt()}async function Jt(){const e=await ze(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let a=[];try{a=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{a=[]}Array.isArray(a)||(a=[]);const n=Date.now(),s=t.find(r=>{if(!r||r.enabled===!1||r.id&&a.includes(r.id))return!1;if(r.until){const i=Date.parse(r.until);if(!Number.isNaN(i)&&n>i)return!1}return!0});s&&(G({type:s.type||"announcement",title:s.title,message:s.message,items:s.items,buttonText:s.buttonText,thanksText:s.thanksText}),s.id&&(a.push(s.id),localStorage.setItem("seen_announcements",JSON.stringify(a))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
