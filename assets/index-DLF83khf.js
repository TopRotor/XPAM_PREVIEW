(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();function ge(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function ye(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function G(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,a=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return a&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const be=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,ke=`<img class="brand-symbol brand-logo" src="${be}" alt="" aria-hidden="true">`,$e=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],we=$e.filter(e=>e.page!=="calendar");function Le(e){const t=document.getElementById(e);if(!t)return;ge(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${ke}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${we.map(n=>`<a href="${n.href}" data-page="${n.page}" class="${n.page==="home"?"active":""}">${n.label}</a>`).join("")}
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
    `;const a=document.getElementById("themeToggle"),r=n=>{const s=n==="dark";a.setAttribute("aria-pressed",String(s)),a.setAttribute("aria-label",s?"Включить светлую тему":"Включить тёмную тему")};r(G()),a.addEventListener("click",()=>{r(ye())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(G())})}const _=new Map;async function E(e){if(_.has(e))return _.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const a=await t.json();return _.set(e,a),a}async function Me(){try{const e=await E("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Se(){try{const e=await E("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Ee(){try{const e=await E("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Te(){try{return await E("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Ae(e){return String(e).padStart(2,"0")}const K=new Set;async function se(e,t){const a=new Date,r=Number.isInteger(e)?e:a.getFullYear(),n=Number.isInteger(t)?t:a.getMonth(),s=[`./data/schedule/${r}/${Ae(n+1)}.json`,`./data/schedule/${r}/${n+1}.json`];for(const o of s)if(!K.has(o))try{const i=await E(o);return i&&i.year===void 0&&(i.year=r),i&&i.monthIndex===void 0&&(i.monthIndex=n),i}catch{K.add(o)}return null}async function q(){try{return await E("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function Q(){try{return await E("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function xe(){try{const e=await E("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function Ce(){try{const e=await E("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function ne(e=3){const t=await se();if(!t||!t.days)return[];const{year:a,monthIndex:r}=t,n=new Date;n.setHours(0,0,0,0);const s=Object.keys(t.days).map(Number).sort((v,g)=>v-g),o=(v,g)=>{const y=new Date(a,r,v);return(g.services||[]).map(M=>{const w=M.match(/(\d{1,2}:\d{2})/);return{date:y,day:v,monthIndex:r,time:w?w[1]:"",name:(w?M.replace(w[0],""):M).trim(),saint:g.saint||""}})},i=(v,g)=>{const y=[];let M=0;for(const w of v){const A=t.days[w];if(!(!A||!Array.isArray(A.services)||!A.services.length)&&(y.push(...o(w,A)),M+=1,M>=g))break}return y},c=s.filter(v=>{const g=t.days[v];return!g||!Array.isArray(g.services)||!g.services.length?!1:new Date(a,r,v)>=n});let h=i(c,e);return h.length||(h=i(s,e)),h}const Ie="https://azbyka.ru/wp-json/az/v1";async function O(e){try{const t=await fetch(`${Ie}/${e}`,{headers:{Accept:"application/json"}});if(!t.ok)throw new Error(`HTTP ${t.status}`);const a=await t.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(t){return console.warn(`[dataService] Азбука (${e}) недоступна:`,t),null}}function He(){return O("bquote-of-day")}function De(){return O("question-of-day")}function Be(){return O("term-of-day")}function qe(){return"./images/common/hero.jpg"}function _e(e,t,a=""){const r="http://www.w3.org/2000/svg",n=document.createElementNS(r,"svg");a&&n.setAttribute("class",a),n.setAttribute("aria-hidden","true"),n.setAttribute("focusable","false");const s=document.createElementNS(r,"use");return s.setAttribute("href",`${e}#${t}`),n.appendChild(s),n}const re=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Ne=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${re}</svg>`,je=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],ze=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Oe(e){const t=document.getElementById(e);if(!t)return;const a=qe();let r=[];try{r=await ne(1)}catch{r=[]}const n=r.length?r[0]:null,s=n?`${je[n.date.getDay()]}, ${n.day} ${ze[n.monthIndex]}`:"",o=r.length===1?`<div class="note-time">${n.time||"—:—"}</div>
           <div class="note-type">${n.name}</div>`:`<ul class="note-services">
               ${r.map(c=>`
                   <li class="note-service">
                       <span class="note-service-time">${c.time||"—:—"}</span>
                       <span class="note-service-name">${c.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Ne}<span>Русская православная церковь</span></div>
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
    `;const i=t.querySelector(".hero");if(i){const c=new URL(a,document.baseURI).href;i.style.setProperty("--hero-image",`url("${c}")`)}}const Pe=new URL("./assets/icons/chram.png",document.baseURI).href,I={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${re}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Pe}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},Re=[{href:"#home",page:"home",label:"Главная",icon:I.home},{href:"#services",page:"services",label:"Службы",icon:I.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:I.calendar},{href:"#church",page:"church",label:"О храме",icon:I.about}],We=Re.filter(e=>e.page!=="calendar"),Fe=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],Ue=["gallery","contacts"];function Ve(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function Ye(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Fe.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${We.map(i=>`
                <a href="${i.href}" data-page="${i.page}" class="${i.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${i.icon}</span>
                    <span class="mobile-nav-label">${i.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${I.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const a=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),n=document.getElementById("mobileMoreBackdrop"),s=()=>{const i=a.classList.contains("open"),c=Ue.includes(Ve());r.classList.toggle("active",i||c),r.setAttribute("aria-expanded",String(i)),n&&n.classList.toggle("open",i)},o=()=>{a.classList.remove("open"),s()};r.addEventListener("click",()=>{a.classList.toggle("open"),s()}),n&&n.addEventListener("click",o),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",o)}),q().then(i=>{const c=i&&i.social&&i.social.vk;if(!c)return;const h=document.createElement("a");h.href=c,h.textContent="Группа ВКонтакте",h.target="_blank",h.rel="noopener noreferrer",h.addEventListener("click",o),a.appendChild(h)}).catch(()=>{}),window.addEventListener("hashchange",o),s()}function Ge(e,t={}){const a=document.getElementById(e);if(!a)return;const r=typeof t=="boolean"?t:!!t.compact,n=new Date().getHours();let s="Добро пожаловать";n>=5&&n<12?s="Доброе утро":n>=12&&n<18?s="Добрый день":s="Добрый вечер";const o=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],h=`${o.getDate()} ${c[o.getMonth()]}, ${i[o.getDay()]}`;a.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${h}</p>
            <h1 class="welcome-title">${s},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const J=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Ke=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Qe=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Z=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];async function Je(e,t,a){const r=document.getElementById(e);if(!r)return;const n=new Date,s={year:Number.isInteger(t)?t:n.getFullYear(),month:Number.isInteger(a)?a:n.getMonth(),view:"days",expanded:!1};let o=null,i=null;r.innerHTML=`
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <div class="cal-nav">
                    <button class="cal-nav-btn" id="calPrev" type="button" aria-label="Предыдущий месяц">‹</button>
                    <h2 class="cal-month-label" id="calMonth"></h2>
                    <button class="cal-nav-btn" id="calNext" type="button" aria-label="Следующий месяц">›</button>
                </div>
                <div class="view-toggle">
                    <button class="view-btn active" type="button" data-view="days">Дни</button>
                    <button class="view-btn" type="button" data-view="month">Месяц</button>
                </div>
            </div>
            <div id="calendar-content"><p class="cal-loading">Загрузка…</p></div>
            <div class="calendar-legend">
                <div class="legend-item"><span class="legend-dot dot-liturgy"></span><span class="legend-text">Литургия</span></div>
                <div class="legend-item"><span class="legend-dot dot-vigil"></span><span class="legend-text">Всенощное</span></div>
                <div class="legend-item"><span class="legend-dot dot-default"></span><span class="legend-text">Молебен</span></div>
                <div class="legend-item"><span class="legend-dot dot-feast"></span><span class="legend-text">Праздник</span></div>
            </div>
        </div>`;const c=r.querySelector("#calendar-content"),h=r.querySelector("#calMonth"),v=r.querySelectorAll(".view-btn");v.forEach(l=>l.addEventListener("click",()=>{s.view=l.dataset.view,v.forEach(d=>d.classList.toggle("active",d===l)),M()})),r.querySelector("#calPrev").addEventListener("click",()=>g(-1)),r.querySelector("#calNext").addEventListener("click",()=>g(1));function g(l){let d=s.month+l,u=s.year;d<0?(d=11,u-=1):d>11&&(d=0,u+=1),s.month=d,s.year=u,s.expanded=!1,y()}async function y(){if(c.innerHTML='<p class="cal-loading">Загрузка…</p>',h.textContent=`${Z[s.month]} ${s.year}`,o=await se(s.year,s.month),o&&o.month&&(h.textContent=o.month),o&&o.days){const l=new Date;if(l.getFullYear()===s.year&&l.getMonth()===s.month&&o.days[l.getDate()])i=l.getDate();else{const d=Object.keys(o.days).map(Number).sort((u,b)=>u-b);i=d.length?d[0]:1}}else i=null;M()}function M(){if(!o||!o.days){c.innerHTML=`<div class="cal-empty">Расписание на ${Z[s.month].toLowerCase()} ${s.year} пока не опубликовано.</div>`;return}s.view==="days"?F():R()}function w(l){const b=(7-new Date(s.year,s.month,l).getDay())%7;return l+b}function A(l){const d=P(w(l));return d?d.replace("-я",""):""}function P(l){if(!o.weeks)return"";const d=o.weeks[l];if(!d)return"";const u=d.match(/(\d+)-я/);return u?`${u[1]}-я`:""}function le(l){if(!o.weeks)return"";const d=o.weeks[w(l)];return d?d.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function de(){var b;const l=new Date;if(l.getFullYear()!==s.year||l.getMonth()!==s.month)return null;const d=Object.keys(o.days).map(Number).filter(m=>Array.isArray(o.days[m].services)&&o.days[m].services.length).sort((m,f)=>m-f);if(!d.length)return null;const u=l.getDate();return d.includes(u)?u:(b=d.find(m=>m>u))!=null?b:d[d.length-1]}function ue(l){const u=new Date(s.year,s.month,l).getDay();let b="day-cell";(u===0||u===6)&&(b+=" weekend"),u===0&&(b+=" sunday");const m=o.days[l];m&&m.type==="feast"&&(b+=" feast-day"),i===l&&(b+=" selected");let f=`<div class="${b}" data-day="${l}">`;return f+=`<div class="day-number">${l}</div>`,m&&m.services&&(f+='<div class="day-services">',m.services.forEach($=>{let L="dot-default",k="М";$.includes("Литургия")?(L="dot-liturgy",k="Л"):$.includes("Всенощное")?(L="dot-vigil",k="В"):$.includes("Заупокойная")&&(L="dot-default",k="З");const p=$.match(/\d{1,2}:\d{2}/),S=p?p[0]:"";f+=`<div class="service-item"><span class="dot ${L}"></span><span class="service-time">${S}<span class="service-abbr"> ${k}</span></span></div>`}),f+="</div>"),f+="</div>",f}function R(){const l=s.year,d=s.month,u=new Date(l,d+1,0).getDate(),b=new Date(l,d,1).getDay(),m=b===0?6:b-1;let f="";f+='<div class="week-col"></div>',f+=J.map(p=>`<div class="weekday">${p}</div>`).join("");const $=m+u,L=(7-$%7)%7,k=$+L;for(let p=0;p<k;p++){if(p%7===0){const x=p+6-m+1,C=x>=1&&x<=u?P(x):"";f+=`<div class="week-label-cell">${C?`<span class="week-label">${C}</span>`:""}</div>`}const T=p-m+1;T>=1&&T<=u?f+=ue(T):f+='<div class="day-cell empty"></div>'}c.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks">${f}</div>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,he(c.querySelector("#selected-day-card-container")),c.querySelectorAll(".day-cell[data-day]").forEach(p=>{p.addEventListener("click",()=>{i=parseInt(p.dataset.day,10),R()})})}function he(l){const d=i!=null?o.days[i]:null,u=document.createElement("div");if(u.className="selected-day-card",!d)u.innerHTML=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const b=new Date(s.year,s.month,i);let m="";d.services.forEach(p=>{const S=p.match(/\d{1,2}:\d{2}/),T=S?S[0]:"",x=(S?p.replace(S[0],""):p).trim();m+=`
                    <div class="card-service-item">
                        <span class="dot ${W(p)}"></span>
                        <span class="card-service-name">${x}</span>
                        ${T?`<span class="card-service-time">${T}</span>`:""}
                    </div>`});const f=A(i)?`Неделя ${A(i)}-я`:"",$=f?`<div class="card-week">${f}</div>`:"",L=d.saint?`<div class="card-saint">${d.saint}</div>`:"";let k="";d.notes&&d.notes.length>0&&(k=`<div class="card-notes">${d.notes.map(p=>`<p>${p}</p>`).join("")}</div>`),u.innerHTML=`
                <div class="card-header">
                    <div class="card-date">${i} ${Qe[s.month]}</div>
                    <div class="card-weekday">${Ke[b.getDay()]}</div>
                </div>
                <div class="card-body">
                    <div class="card-services">${m}</div>
                    ${$}
                    ${L}
                    ${k}
                </div>`}l.innerHTML="",l.appendChild(u),requestAnimationFrame(()=>u.classList.add("visible"))}function W(l){return l.includes("Литургия")?"dot-liturgy":l.includes("Всенощное")?"dot-vigil":"dot-default"}const pe=7;function F(){const l=new Date(s.year,s.month+1,0).getDate(),d=de(),u=Object.keys(o.days).map(Number).filter(k=>k>=1&&k<=l).sort((k,p)=>k-p),b=u.length>pe,m=new Date,f=new Date(m.getFullYear(),m.getMonth(),m.getDate());let $=`<div class="schedule-list${s.expanded?" is-expanded":""}">`;u.forEach(k=>{const p=o.days[k];if(!p)return;const S=new Date(s.year,s.month,k),T=J[(S.getDay()+6)%7],x=p.type==="feast",C=k===d,V=le(k),me=S<f,ve=(Array.isArray(p.services)?p.services:[]).map(D=>{const B=D.match(/\d{1,2}:\d{2}/),Y=B?B[0]:"",fe=(B?D.replace(B[0],""):D).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${W(D)}"></span>
                        <span class="schedule-service-name">${fe}</span>
                        ${Y?`<span class="schedule-service-time">${Y}</span>`:""}
                    </div>`}).join(""),H=["schedule-row"];x&&H.push("feast-day"),C?H.push("current-day"):me&&H.push("is-past"),$+=`
                <div class="${H.join(" ")}" data-day="${k}"${C?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(k).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${T})</span>
                    </div>
                    <div class="schedule-saints">
                        ${V?`<div class="schedule-week">${V}</div>`:""}
                        ${p.saint||""}
                    </div>
                    <div class="schedule-services">${ve}</div>
                </div>`}),$+="</div>",b&&($+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${s.expanded}">
                        ${s.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),c.innerHTML=$;const L=c.querySelector("#scheduleExpand");L&&L.addEventListener("click",()=>{s.expanded=!s.expanded,F()}),requestAnimationFrame(U)}function U(){if(s.view!=="days"||s.expanded)return;const l=c.querySelector(".schedule-list"),d=c.querySelector(".schedule-row.current-day");if(!l||!d)return;const u=l.getBoundingClientRect(),b=window.innerHeight||document.documentElement.clientHeight;if(!u.height||u.top>=b||u.bottom<=0)return;const m=d.getBoundingClientRect(),f=m.top-u.top+l.scrollTop-(l.clientHeight-m.height)/2,$=Math.max(0,l.scrollHeight-l.clientHeight),L=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);l.scrollTo({top:Math.max(0,Math.min(f,$)),behavior:L?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(d=>{d.some(u=>u.isIntersecting)&&requestAnimationFrame(U)},{threshold:.15}).observe(r),y()}async function Ze(e){const t=document.getElementById(e);if(!t)return;let a="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const h=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);h&&h[1]&&(a=h[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const r="toprotor@protonmail.com",n=encodeURIComponent("Предложение по улучшению сайта храма"),s=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
            </div>
        </footer>
    `}const Xe={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"};async function et(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Se(),a=e.dataset.tab;if(!(a&&a!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,n)=>{const s=Xe[r.id]||"";return`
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
                        ${at(r)}
                    </div>
                </div>
            `).join("")}
        </div>
    `,tt(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const n=r.closest(".history-period"),s=r.closest(".history-period-media");s&&s.remove(),n&&n.classList.add("history-period--no-media")})})}}function tt(e){const t=[...e.querySelectorAll(".history-stage-chip")],a=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!a.length)return;const r=n=>{t.forEach((o,i)=>{const c=i===n;o.classList.toggle("active",c),o.setAttribute("aria-pressed",c?"true":"false")}),a.forEach((o,i)=>{o.hidden=i!==n});const s=t[n];s&&s.scrollIntoView&&s.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((n,s)=>{n.addEventListener("click",()=>r(s))})}function at(e){const t=!!(e.image&&!e.placeholder),a=t?`<div class="history-period-media">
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
    `}async function st(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const[t,a]=await Promise.all([Ce(),q()]),r=e.dataset.tab;if(r&&r!=="rector")return;const n=Array.isArray(t)?t.find(c=>/настоятел/i.test(c.role||""))||t[0]:null;if(!n){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}const s=a&&a.email?a.email:"",o=a&&a.phone?a.phone:"";e.innerHTML=`
        <article class="rector-card">
            ${nt(n)}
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
    `;const i=e.querySelector(".rector-photo img");i&&i.addEventListener("error",()=>{const c=document.createElement("div");c.className="rector-photo rector-photo--placeholder",c.textContent="✥";const h=i.closest(".rector-photo");h&&h.replaceWith(c)})}function nt(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}async function rt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Ee(),a=e.dataset.tab;if(a&&a!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((n,s)=>(n.level||0)-(s.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(it).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(n=>{n.addEventListener("error",()=>{const s=n.closest(".hierarchy-step-photo");s&&s.remove()})})}function ot(e){return e?/^(https?:)?\/\//i.test(e)||e.startsWith("/")||e.startsWith("./")?e:`./${e}`:""}function it(e){const t=ot(e.image),a=t?`<div class="hierarchy-step-photo">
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
    `}async function ct(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Te(),a=e.dataset.tab;if(a&&a!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],n=t&&Array.isArray(t.links)?t.links.filter(o=>o&&o.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const s=lt(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(o=>{const i=()=>{const c=o.closest(".patron-media");c&&c.remove()};if(o.complete&&o.naturalWidth===0){i();return}o.addEventListener("error",i)})}function lt(e){return e?/^(https?:)?\/\//i.test(e)||e.startsWith("/")||e.startsWith("./")?e:`./${e}`:""}const dt={history:"История",rector:"Настоятель",hierarchy:"Иерархия",patron:"Святой Георгий"},ut={history:et,rector:st,hierarchy:rt,patron:ct};function ht(){const e=document.querySelector(".church-tabs"),t=document.getElementById("church-tab-content");if(!e||!t)return;const a=[...e.querySelectorAll(".church-tab")],r=s=>{a.forEach(c=>{const h=c.dataset.tab===s;c.classList.toggle("active",h),c.setAttribute("aria-selected",h?"true":"false")}),t.dataset.tab=s;const o=ut[s];if(o){o(t);return}const i=dt[s]||s;t.innerHTML=`<p class="church-tab-stub">Раздел в разработке: ${i}</p>`};a.forEach(s=>{s.addEventListener("click",()=>r(s.dataset.tab))});const n=a.find(s=>s.classList.contains("active"))||a[0];n&&r(n.dataset.tab)}async function pt(e){const t=document.getElementById(e);if(!t)return;const a=await q();a&&a.requisites&&a.requisites.organization&&String(a.requisites.organization);const r=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}async function mt(e){const t=document.getElementById(e);if(!t)return;const a=await q();if(!a){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const r=a.working_hours.map(y=>`<li>${y}</li>`).join(""),n="55.828678, 38.201837",[s,o]=n.split(",").map(y=>y.trim()),i=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${n}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${n}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${o},${s}`}];t.innerHTML=`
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
                            <ul class="info-hours">${r}</ul>
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${a.directions}</p>
                                <div class="map-links">
                                    ${i.map(y=>`<a href="${y.url}" target="_blank" rel="noopener" class="btn-route">${y.label}</a>`).join("")}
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
    `;const c="./assets/icons/contacts-icons.svg",h=document.getElementById("social-vk");h&&h.appendChild(_e(c,"icon-vk","icon-social-small"));const v=document.getElementById("directionsToggle"),g=document.getElementById("directionsContent");v&&g&&v.addEventListener("click",()=>{const y=g.classList.toggle("expanded");v.textContent=y?"Скрыть":"Как добраться"})}function z(e){const t=document.getElementById("infoModal");t&&t.remove();const a=document.createElement("div");a.id="infoModal",a.className="modal-overlay",e.type&&a.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(i=>`<li>${i}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;a.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(a),setTimeout(()=>a.classList.add("active"),10);const n=a.querySelector(".modal-close"),s=a.querySelector(".info-btn"),o=()=>{a.classList.remove("active"),setTimeout(()=>a.remove(),300)};n.addEventListener("click",o),s.addEventListener("click",o),a.addEventListener("click",i=>{i.target===a&&o()})}async function vt(e){const t=document.getElementById(e);if(!t)return;const a={html:`<p>«Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного, дабы всякий верующий в Него, не погиб, но имел жизнь вечную».</p>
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
        `},n=await He();r(n||a)}function ft(e,t=null){if(!e)return t;const a=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return a&&a[1]?a[1]:t}function oe(e,t,a={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:n="",showButton:s=!0,buttonText:o="Читать на Азбуке.ру →"}=a,i=t.link||ft(t.html,null),c=s&&!!i;return e.innerHTML=`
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
    `,!0}function ie(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function ce(e,t={}){if(!e)return;const{label:a,modifier:r="",message:n="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:o="Перейти на Азбуку.ру →"}=t;e.innerHTML=`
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
    `}const N="Вопрос дня";async function gt(e){const t=document.getElementById(e);if(!t)return;ie(t,N);const a=await De();if(!a){ce(t,{label:N,modifier:"azbyka-question",message:"Вопрос дня сейчас недоступен — Азбука.ру не отвечает."});return}oe(t,a,{label:N,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const j="Термин дня";async function yt(e){const t=document.getElementById(e);if(!t)return;ie(t,j);const a=await Be();if(!a){ce(t,{label:j,modifier:"azbyka-term",message:"Термин дня сейчас недоступен — Азбука.ру не отвечает."});return}oe(t,a,{label:j,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const bt=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],kt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function $t(e){const t=e%10,a=e%100;return t===1&&a!==11?"день":t>=2&&t<=4&&(a<12||a>14)?"дня":"дней"}function wt(e){const t=new Date;t.setHours(0,0,0,0);const a=new Date(e);a.setHours(0,0,0,0);const r=Math.round((a-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${$t(r)}`}async function Lt(e){const t=document.getElementById(e);if(!t)return;const a=await ne(1);if(!a.length){t.innerHTML="";return}const r=a[0],n=`${kt[r.date.getDay()]}, ${r.day} ${bt[r.monthIndex]||""}`,s=wt(r.date),o=a.map(i=>`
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
    `}const Mt={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},St="Все фото";async function Et(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const r=(await Me()||[]).filter(o=>o&&o.src&&!o.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const n=[],s={};r.forEach(o=>{const i=o.category||"other";n.includes(i)||(n.push(i),s[i]=o.categoryLabel||Mt[i]||i.replace(/_/g," "))}),t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                ${X("all",St,r.length,!0)}
                ${n.map(o=>X(o,s[o],r.filter(i=>(i.category||"other")===o).length)).join("")}
            </div>

            <div class="gallery-grid">
                ${r.map(Tt).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `,At(t),xt(t)}function X(e,t,a,r=!1){return`
        <button type="button" class="gallery-filter${r?" active":""}"
                data-category="${e}" aria-pressed="${r?"true":"false"}">
            ${t} <span class="gallery-filter-count">${a}</span>
        </button>`}function Tt(e){const t=e.title||"";return`
        <figure class="gallery-card" data-category="${e.category||"other"}">
            <a class="gallery-card-link" href="${e.src}" target="_blank" rel="noopener"
               aria-label="${t||"Открыть фотографию"}">
                <img src="${e.src}" alt="${e.alt||t}" loading="lazy">
            </a>
            ${t?`<figcaption class="gallery-card-caption">${t}</figcaption>`:""}
        </figure>`}function At(e){const t=e.querySelector(".gallery-filters"),a=e.querySelector("[data-gallery-empty]");!t||!a||t.addEventListener("click",r=>{const n=r.target.closest(".gallery-filter");if(!n)return;const s=n.dataset.category;t.querySelectorAll(".gallery-filter").forEach(i=>{const c=i===n;i.classList.toggle("active",c),i.setAttribute("aria-pressed",c?"true":"false")});let o=0;e.querySelectorAll(".gallery-card").forEach(i=>{const c=s==="all"||i.dataset.category===s;i.hidden=!c,c&&(o+=1)}),a.hidden=o>0})}function xt(e){e.querySelectorAll(".gallery-card img").forEach(t=>{const a=()=>{const r=document.createElement("div");r.className="gallery-card-placeholder",r.textContent="✥";const n=t.closest(".gallery-card-link");n?n.replaceWith(r):t.replaceWith(r)};if(t.complete&&t.naturalWidth===0){a();return}t.addEventListener("error",a)})}const ee="install_prompt_shown";function Ct(e){try{return localStorage.getItem(e)}catch{return null}}function It(e,t){try{localStorage.setItem(e,t)}catch{}}function Ht(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Ct(ee))return;const t=window.navigator.userAgent.toLowerCase(),a=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!a&&!r)return;let n=null,s=null,o=!1;const i=document.createElement("div");i.className="install-prompt",document.body.appendChild(i);const c=()=>{o=!0,i.classList.remove("visible"),It(ee,"true"),setTimeout(()=>i.remove(),300)},h=v=>{if(o||s===v)return;s=v;let g="",y="";a?(g='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',y='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(v==="native"?(g="Нажмите кнопку ниже, чтобы установить приложение.",y=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(g="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",y='<button type="button" class="install-prompt-close">Понятно</button>')),i.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${g}</p>
                </div>
                <div class="install-prompt-actions">
                    ${y}
                </div>
            </div>
        `;const M=i.querySelector(".install-prompt-close");M&&M.addEventListener("click",c);const w=i.querySelector("#nativeInstallBtn");w&&w.addEventListener("click",async()=>{n&&(n.prompt(),await n.userChoice,n=null,c())}),setTimeout(()=>i.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",v=>{v.preventDefault(),n=v,h("native")}),window.addEventListener("appinstalled",()=>{n=null,c()}),setTimeout(()=>{s||h("fallback")},2e3)}const Dt=["home","services","calendar","church","gallery","contacts"];function Bt(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":Dt.includes(t)?t:"home"}let te=!1;function ae(){const e=Bt();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!te&&(te=!0,Et("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;Le("header-root"),Oe("hero-root"),Ye("mobile-nav-root"),vt("azbyka-quote-root"),Lt("home-nearest-root"),gt("azbyka-question-root"),yt("azbyka-term-root"),pt("church-intro"),ht(),mt("contacts-root"),Ge("services-welcome-root",!0),Je("calendar-root",e.getFullYear(),e.getMonth()),Ze("footer-root"),window.addEventListener("hashchange",ae),ae(),Ht(),await qt()});async function qt(){if(!localStorage.getItem("welcome_shown")){z({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await Q();r&&localStorage.setItem("app_version",r.version);return}const t=await Q();let a=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(z({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),a=!0),localStorage.setItem("app_version",t.version)),a||await _t()}async function _t(){const e=await xe(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let a=[];try{a=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{a=[]}Array.isArray(a)||(a=[]);const r=Date.now(),n=t.find(s=>{if(!s||s.enabled===!1||s.id&&a.includes(s.id))return!1;if(s.until){const o=Date.parse(s.until);if(!Number.isNaN(o)&&r>o)return!1}return!0});n&&(z({type:n.type||"announcement",title:n.title,message:n.message,items:n.items,buttonText:n.buttonText,thanksText:n.thanksText}),n.id&&(a.push(n.id),localStorage.setItem("seen_announcements",JSON.stringify(a))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
