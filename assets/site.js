/* =====================================================================
 ZHIP & ZHEP, shared site bootstrap
 - Injects nav, footer, mobile drawer into every page
 - Renders service-detail pages from a shared catalog
 - Wires up mobile menu, smooth scroll, FAQ accordion
 ===================================================================== */

const SITE = {
 brand: 'ZH Partners',
 brandLong: 'ZHIP & ZHEP',
 phone: '070 – 7620180',
 phoneDial: 'tel:0707620180',
 email: 'info@zhip.nl',
 emailLink: 'mailto:info@zhip.nl',
 address: 'Verrijn Stuartlaan 18, Den Haag',
 region: 'Zuid-Holland',
 hours: '24/7 bereikbaar, geen voorrijkosten in de avond',
 kvk: '88123456',
 btw: 'NL004563021B01'
};

/* ===================== NAV STRUCTURE ===================== */
const NAV = [
 { label: 'Home', href: 'index.html' },
 { label: 'Over ons', href: 'over-ons.html' },
 { label: 'Diensten', href: 'diensten.html' },
 { label: 'Reviews', href: 'reviews.html' },
 { label: 'Contact', href: 'contact.html' }
];

/* ===================== SERVICE CATALOG ===================== */
const SERVICES = {
 'cv-ketel-storing': {
 brand: 'ZHIP',
 icon: '🔥',
 title: 'CV-ketel storing',
 eyebrow: 'CV & verwarming',
 h1: 'CV-ketel storing? Binnen 60 minuten ter plaatse.',
 intro: '24/7 spoedreparatie aan álle merken: Vaillant, Remeha, Nefit, Intergas, ATAG, Bosch, Daalderop en Vaillant ecoTEC. Vaste voorrijprijs, eerlijke diagnose, oplossing in één bezoek.',
 image: 'cv',
 when: [
 'Foutcode of storingsmelding op het display',
 'Geen warm water of geen verwarming',
 'CV-ketel maakt veel lawaai of klopt',
 'Drukverlies / ketel valt steeds uit',
 'Pilotvlam blijft niet branden',
 'Lekkage onder de ketel'
 ],
 what: [
 { h: 'Eerlijke diagnose binnen 30 minuten', p: 'Een ervaren installateur stelt op locatie de oorzaak vast en bespreekt de oplossing, vaste voorrijprijs, geen verrassingen.' },
 { h: 'Originele onderdelen op voorraad', p: 'Onze servicewagens zijn voorzien van originele onderdelen voor de meest voorkomende merken, zodat we je ketel meestal in één bezoek herstellen.' },
 { h: 'Garantie op werk én onderdelen', p: 'Op iedere reparatie krijg je 12 maanden garantie. Op vervangen onderdelen geldt de fabrieksgarantie van het merk.' }
 ],
 pricing: { from: '€ 95,–', label: 'Voorrijden + storingsdiagnose' },
 related: ['cv-onderhoud', 'loodgieter-spoed', 'spoedservice']
 },
 'loodgieter-spoed': {
 brand: 'ZHIP',
 icon: '🔧',
 title: 'Loodgieter spoed',
 eyebrow: 'Loodgieterswerk',
 h1: 'Spoedloodgieter, 7 dagen per week beschikbaar.',
 intro: 'Verstoppingen, lekkages, kapotte kranen of een ondergelopen badkamer? Onze loodgieters zijn 24/7 inzetbaar in heel Zuid-Holland en lossen de meeste klussen in één bezoek op.',
 image: 'plumber',
 when: [
 'Verstopte afvoer, gootsteen of toilet',
 'Lekkende kraan of leiding',
 'Kapotte boiler of geiser',
 'Vervanging sanitair (wc, douche, wastafel)',
 'Ondergelopen vloer of plafond',
 'Reukoverlast door riolering'
 ],
 what: [
 { h: 'Direct ontstoppen met camera-inspectie', p: 'We sporen verstoppingen op met een rioolcamera en lossen ze veilig en snel op, zonder graafwerk waar mogelijk.' },
 { h: 'Reparaties aan koper, PE en rvs', p: 'Lekken aan koperen, PE en rvs leidingen worden vakkundig gesoldeerd, geperst of vervangen volgens de actuele bouwvoorschriften.' },
 { h: 'Vervanging en installatie sanitair', p: 'Van toilet tot complete badkamer, we adviseren, leveren en plaatsen met garantie op installatie.' }
 ],
 pricing: { from: '€ 95,–', label: 'Voorrijden + arbeidsuur' },
 related: ['waterlekkage', 'cv-ketel-storing', 'spoedservice']
 },
 'waterlekkage': {
 brand: 'ZHIP',
 icon: '💧',
 title: 'Waterlekkage',
 eyebrow: 'Lekdetectie',
 h1: 'Waterlekkage, gevonden zonder hak- en breekwerk.',
 intro: 'Met thermografische camera, akoestische detectie en tracergas vinden we het lek precies, meestal binnen één bezoek. Pas dán wordt er gericht gerepareerd, dus minimale schade aan vloer en wand.',
 image: 'leak',
 when: [
 'Stijgende waterrekening zonder verklaring',
 'Vochtplekken op muur, vloer of plafond',
 'Watertikkende meter terwijl niemand water gebruikt',
 'Schimmel of muffe geur',
 'Loslatende tegels of plinten',
 'Druppelend geluid in de muur'
 ],
 what: [
 { h: 'Lekdetectie zonder slopen', p: 'We werken met warmtebeeldcamera, akoestische lekdetector en stikstofgas zodat we het lek lokaliseren zónder grootschalig hak- en breekwerk.' },
 { h: 'Schaderapport voor je verzekering', p: 'Je ontvangt een schriftelijk rapport met foto’s en exacte locatie, direct te gebruiken bij je verzekeraar.' },
 { h: 'Reparatie en herstel in één traject', p: 'Wij repareren het lek én herstellen het sanitaire werk; je hoeft geen tweede vakman te bellen.' }
 ],
 pricing: { from: '€ 145,–', label: 'Lekdetectie incl. rapport' },
 related: ['daklekkage', 'loodgieter-spoed', 'spoedservice']
 },
 'daklekkage': {
 brand: 'ZHIP',
 icon: '🏠',
 title: 'Daklekkage',
 eyebrow: 'Daken & dakdekkers',
 h1: 'Daklekkage, provisorisch dichtgezet binnen het uur.',
 intro: 'Bij hevige regen of storm gaat de telefoon roodgloeiend. Wij komen direct, zetten het lek tijdelijk waterdicht en plannen daarna een definitieve reparatie. Plat dak, schuin dak, dakkapel of dakraam, we doen het allemaal.',
 image: 'roof',
 when: [
 'Vochtplek op het plafond na regen',
 'Druppelend water in de dakkapel of dakraam',
 'Losse dakpannen of beschadigde nokken',
 'Scheuren in bitumen / EPDM op plat dak',
 'Verstopte dakgoot of regenpijp',
 'Stormschade aan boeiboord of zink'
 ],
 what: [
 { h: 'Spoedafdichting in noodweer', p: 'Tijdelijke noodafdichting met EPDM-membraan of dakdoek zodat verdere waterschade onmiddellijk stopt.' },
 { h: 'Definitief herstel in dakdekkerskwaliteit', p: 'Onze dakdekkers werken volgens de richtlijnen van Nederlandse Dakbedekkers Associatie en met materialen die 20+ jaar meegaan.' },
 { h: 'Inspectie en preventief onderhoud', p: 'Vooraf inspecteren we ook de dakgoten, slabben en kilgoten, we vertellen je wat over 1–3 jaar aandacht vraagt.' }
 ],
 pricing: { from: '€ 165,–', label: 'Spoed-afdichting + inspectie' },
 related: ['waterlekkage', 'loodgieter-spoed', 'cv-onderhoud']
 },
 'cv-onderhoud': {
 brand: 'ZHIP',
 icon: '🛠️',
 title: 'CV-onderhoud',
 eyebrow: 'Preventief onderhoud',
 h1: 'CV-onderhoud, voor minder storingen en lagere stookkosten.',
 intro: 'Een jaarlijks goed onderhouden CV-ketel verbruikt tot 15% minder gas, gaat 5 tot 8 jaar langer mee, en geeft minder storingen in de winter. Wij komen langs op een vast moment en geven na afloop een keurmerk-rapport af voor je verzekering.',
 image: 'maintenance',
 when: [
 'Ketel ouder dan één jaar, jaarlijks aanbevolen',
 'Bij verkoop of overdracht van je woning',
 'Voor de winter, ideaal in september/oktober',
 'Bij hoge gasrekening',
 'Voor de geldigheid van je opstalverzekering',
 'Bij vermoeden van koolmonoxide'
 ],
 what: [
 { h: 'Volledige check + reiniging', p: 'Wij controleren rookgasafvoer, branders, sensoren, expansievat, ontluchtingsafsluiters, druk en lekkages, en reinigen waar nodig.' },
 { h: 'CO-meting en veiligheidstest', p: 'Met onze gekalibreerde rookgasanalyser meten we koolmonoxide en rendement. Je ontvangt het meetrapport per e-mail.' },
 { h: 'Onderhoudscontract met korting', p: 'Vanaf € 8,50 per maand: jaarlijks onderhoud, voorrang bij storingen, geen voorrijkosten en korting op reparaties.' }
 ],
 pricing: { from: '€ 89,–', label: 'Standaard onderhoudsbeurt' },
 related: ['cv-ketel-storing', 'loodgieter-spoed', 'spoedservice']
 },
 'elektrastoring': {
 brand: 'ZHEP',
 icon: '⚡',
 title: 'Elektrastoring',
 eyebrow: 'Elektrotechniek',
 h1: 'Geen stroom? ZHEP staat 24/7 voor je klaar.',
 intro: 'Of het nu een aardlek-uitval is, een doorgeslagen automaat, een rokende stekker of een complete stroomstoring, onze elektromonteurs zijn 24/7 inzetbaar en gecertificeerd om iedere storing volgens NEN 1010 op te lossen.',
 image: 'electric',
 when: [
 'Aardlekschakelaar valt herhaaldelijk uit',
 'Volledige stroomuitval in huis',
 'Stopcontact of schakelaar wordt warm',
 'Stekker of stopcontact rookt of brandt',
 'Apparaat geeft schokken bij aanraken',
 'Lampen flikkeren of vallen weg'
 ],
 what: [
 { h: 'Veilige eerste hulp', p: 'Eerst stroomvrij maken, daarna meten en diagnosticeren. We werken alleen aan spanningloze installaties, veiligheid voor jou en monteur eerst.' },
 { h: 'Reparatie volgens NEN 1010', p: 'Iedere reparatie voldoet aan de actuele Nederlandse veiligheidsnorm. Je ontvangt een installatierapport voor de verzekering.' },
 { h: 'Vervangen of upgraden van componenten', p: 'Van enkele automaat tot volledige groepenkast, we werken met hoogwaardige merken zoals Hager, ABB en Schneider.' }
 ],
 pricing: { from: '€ 95,–', label: 'Voorrijden + diagnose' },
 related: ['groepenkast-vervangen', 'kortsluiting-oplossen', 'spoedservice']
 },
 'groepenkast-vervangen': {
 brand: 'ZHEP',
 icon: '🔌',
 title: 'Groepenkast vervangen',
 eyebrow: 'Groepenkast',
 h1: 'Groepenkast vervangen, veilig, modern, in één dag.',
 intro: 'Heb je nog een groepenkast met smeltveiligheden of zonder aardlek? Bij verkoop, verzekering of zonnepanelen wordt een moderne, NEN 1010-conforme kast steeds vaker verplicht. Wij vervangen ‘m in één werkdag, inclusief afmelden bij de netbeheerder.',
 image: 'panel',
 when: [
 'Oude kast met smeltveiligheden / keramische zekeringen',
 'Geen aardlekschakelaar aanwezig',
 'Bij plaatsing zonnepanelen, warmtepomp of laadpaal',
 'Bij verkoop of taxatie van de woning',
 'Te weinig groepen voor moderne apparatuur',
 'Verzekering eist vernieuwing'
 ],
 what: [
 { h: 'Vrijblijvend offertebezoek', p: 'We meten je huidige installatie op, bespreken het aantal groepen en je toekomstplannen (laadpaal, warmtepomp) en geven een vaste prijsopgave.' },
 { h: 'Plaatsing in één werkdag', p: 'Je zit gemiddeld 3–4 uur zonder stroom. We werken net en hangen de oude kast tijdelijk om als dat nodig is.' },
 { h: 'Inclusief installatierapport', p: 'Je ontvangt een NEN 1010 installatierapport voor verzekering, makelaar of taxateur.' }
 ],
 pricing: { from: '€ 875,–', label: 'Standaard 3-fase kast (4 groepen)' },
 related: ['elektrastoring', 'kortsluiting-oplossen', 'spoedservice']
 },
 'kortsluiting-oplossen': {
 brand: 'ZHEP',
 icon: '🔍',
 title: 'Kortsluiting oplossen',
 eyebrow: 'Storing zoeken',
 h1: 'Kortsluiting? Wij sporen het op.',
 intro: 'Vaak ligt de oorzaak van een steeds uitvallende automaat niet bij de kast zelf, maar bij één defect apparaat, een vochtig stopcontact of een aangetaste leiding in de muur. Met meetapparatuur lokaliseren wij snel de bron.',
 image: 'shortcircuit',
 when: [
 'Aardlek slaat onmiddellijk weer uit',
 'Eén groep blijft uitvallen',
 'Schroeischade aan stopcontact zichtbaar',
 'Vocht in muurcontactdoos (badkamer/keuken)',
 'Pas verbouwd, sindsdien storing',
 'Apparaat veroorzaakt uitval'
 ],
 what: [
 { h: 'Systematisch uitsluiten', p: 'We meten groep voor groep, ontkoppelen apparaten één voor één, en sluiten geleidelijk uit waar de fout zit.' },
 { h: 'Geen onnodige sloop', p: 'Met isolatieweerstand-meting en lijnzoeker beperken we breekwerk tot het strikt noodzakelijke.' },
 { h: 'Reparatie of vervanging', p: 'Aangetaste leidingen worden vervangen, vochtige doosjes opnieuw afgekit of verplaatst, en het geheel opnieuw conform NEN 1010 in gebruik genomen.' }
 ],
 pricing: { from: '€ 95,–', label: 'Voorrijden + storingzoeken' },
 related: ['elektrastoring', 'groepenkast-vervangen', 'spoedservice']
 }
};

/* ===================== TOP-LEVEL DOM HELPERS ===================== */
function el(tag, attrs = {}, ...children) {
 const e = document.createElement(tag);
 for (const [k, v] of Object.entries(attrs)) {
 if (k === 'class') e.className = v;
 else if (k === 'html') e.innerHTML = v;
 else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
 else e.setAttribute(k, v);
 }
 for (const c of children) {
 if (c == null) continue;
 e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
 }
 return e;
}

function currentPage() {
 const p = location.pathname.split('/').pop() || 'index.html';
 return p === '' ? 'index.html' : p;
}

/* ===================== NAV (top) ===================== */
function renderNav() {
 const host = document.getElementById('site-header');
 if (!host) return;

 const cur = currentPage();
 const isActive = (href) => href === cur;
 const submenuActive = (sub) => sub && sub.some(s => isActive(s.href));

 host.innerHTML = `
 <header class="nav-shell">
 <div class="nav-inner">
 <a href="index.html" class="nav-logo" aria-label="Naar ZH Partners home">
 <span class="nav-logo-marks" aria-hidden="true">
 <img src="assets/img/zhip-logo.png" alt="ZHIP" class="nav-logo-img"
 onerror="this.onerror=null;this.src='assets/img/zhip-logo.svg';" />
 <span class="nav-logo-divider"></span>
 <img src="assets/img/zhep-logo.png" alt="ZHEP" class="nav-logo-img"
 onerror="this.onerror=null;this.src='assets/img/zhep-logo.svg';" />
 </span>
 <span class="nav-logo-text">
 <span class="nav-logo-name">ZH Partners</span>
 <span class="nav-logo-sub">Zuid-Holland</span>
 </span>
 </a>

 <nav class="nav-links" aria-label="Hoofdnavigatie">
 ${NAV.map(item => {
 if (item.submenu) {
 const open = submenuActive(item.submenu);
 return `
 <div class="nav-item nav-item-drop ${open ? 'is-current' : ''}">
 <button type="button" class="nav-link" aria-expanded="false" aria-haspopup="true">
 ${item.label}
 <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
 </button>
 <div class="nav-dropdown" role="menu">
 ${item.submenu.map(s => `
 <a href="${s.href}" class="nav-drop-item ${isActive(s.href) ? 'is-active' : ''}">
 ${s.icon ? `<span class="nav-drop-icon">${s.icon}</span>` : ''}
 <span class="nav-drop-label">
 ${s.label}
 ${s.brand ? `<span class="nav-drop-brand brand-${s.brand.toLowerCase()}">${s.brand === 'BOTH' ? '24/7' : s.brand}</span>` : ''}
 </span>
 </a>
 `).join('')}
 </div>
 </div>
 `;
 }
 return `
 <a href="${item.href}" class="nav-link ${isActive(item.href) ? 'is-active' : ''}">${item.label}</a>
 `;
 }).join('')}
 </nav>

 <div class="nav-cta-group">
 <a href="spoedservice.html" class="nav-spoed" aria-label="Naar spoedservice 24/7">
 <span class="nav-spoed-pulse"></span>
 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
 Spoedservice
 </a>
 <a href="contact.html" class="nav-cta">Offerte aanvragen
 <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
 </a>
 <button id="navBurger" class="nav-burger" aria-label="Open menu" aria-expanded="false">
 <span></span><span></span><span></span>
 </button>
 </div>
 </div>
 </header>
 `;

 /* Drawer (mobile) */
 const drawer = el('div', { id: 'navDrawer', class: 'drawer' });
 drawer.innerHTML = `
 <div class="drawer-panel" role="dialog" aria-label="Navigatie">
 <div class="drawer-head">
 <a href="index.html" class="drawer-logo">
 <span class="nav-logo-marks">
 <img src="assets/img/zhip-logo.png" alt="ZHIP" class="nav-logo-img"
 onerror="this.onerror=null;this.src='assets/img/zhip-logo.svg';" />
 <span class="nav-logo-divider"></span>
 <img src="assets/img/zhep-logo.png" alt="ZHEP" class="nav-logo-img"
 onerror="this.onerror=null;this.src='assets/img/zhep-logo.svg';" />
 </span>
 <span class="nav-logo-name" style="font-size: 16px">ZH Partners</span>
 </a>
 <button id="drawerClose" class="drawer-close" aria-label="Sluit menu">
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6l-12 12"/></svg>
 </button>
 </div>
 <div class="drawer-scroll">
 ${NAV.map(item => {
 if (item.submenu) {
 return `
 <div class="drawer-group">
 <div class="drawer-group-title">${item.label}</div>
 ${item.submenu.map(s => `
 <a href="${s.href}" class="drawer-link ${isActive(s.href) ? 'is-active' : ''}">
 ${s.icon ? `<span class="drawer-icon">${s.icon}</span>` : ''}
 ${s.label}
 </a>
 `).join('')}
 </div>
 `;
 }
 return `<a href="${item.href}" class="drawer-link drawer-link-top ${isActive(item.href) ? 'is-active' : ''}">${item.label}</a>`;
 }).join('')}
 </div>
 <div class="drawer-foot">
 <a href="spoedservice.html" class="drawer-phone" style="background: rgba(204,0,0,0.08); color: var(--c-red)">
 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
 Spoedservice 24/7
 </a>
 <a href="contact.html" class="drawer-cta">Offerte aanvragen →</a>
 </div>
 </div>
 `;
 document.body.appendChild(drawer);

 /* Wire up burger + drawer */
 const burger = document.getElementById('navBurger');
 const closeBtn = document.getElementById('drawerClose');
 const open = () => { drawer.classList.add('is-open'); burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
 const close = () => { drawer.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
 burger.addEventListener('click', open);
 closeBtn.addEventListener('click', close);
 drawer.addEventListener('click', (e) => { if (e.target === drawer) close(); });
 drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
 document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

 /* Dropdowns: open on hover desktop, click toggle for keyboard/touch */
 document.querySelectorAll('.nav-item-drop').forEach(item => {
 const btn = item.querySelector('.nav-link');
 btn.addEventListener('click', (e) => {
 e.preventDefault();
 const isOpen = item.classList.toggle('is-open');
 btn.setAttribute('aria-expanded', String(isOpen));
 });
 });
 document.addEventListener('click', (e) => {
 if (!e.target.closest('.nav-item-drop')) {
 document.querySelectorAll('.nav-item-drop.is-open').forEach(i => i.classList.remove('is-open'));
 }
 });

 /* Sticky shrink on scroll */
 const navShell = host.querySelector('.nav-shell');
 const onScroll = () => navShell.classList.toggle('is-scrolled', window.scrollY > 8);
 window.addEventListener('scroll', onScroll, { passive: true });
 onScroll();
}

/* ===================== FOOTER ===================== */
function renderFooter() {
 const host = document.getElementById('site-footer');
 if (!host) return;

 /* Services list voor de footer (niet langer in NAV submenu) */
 const services = [
 { label: 'CV-ketel storing', href: 'cv-ketel-storing.html' },
 { label: 'Loodgieter spoed', href: 'loodgieter-spoed.html' },
 { label: 'Waterlekkage', href: 'waterlekkage.html' },
 { label: 'Daklekkage', href: 'daklekkage.html' },
 { label: 'CV-onderhoud', href: 'cv-onderhoud.html' },
 { label: 'Elektrastoring', href: 'elektrastoring.html' },
 { label: 'Groepenkast', href: 'groepenkast-vervangen.html' },
 { label: 'Kortsluiting', href: 'kortsluiting-oplossen.html' },
 { label: 'Spoedservice 24/7', href: 'spoedservice.html' }
 ];

 host.innerHTML = `
 <footer class="ft">
 <div class="ft-pre">
 <div class="ft-pre-inner">
 <div class="ft-pre-text">
 <div class="ft-pre-eyebrow">24/7 spoedservice</div>
 <h3 class="ft-pre-title">Storing nu? Eén belletje is genoeg.</h3>
 <p class="ft-pre-sub">Onze servicewagens staan 7 dagen per week paraat, dag en nacht. Vaste voorrijprijs, eerlijke diagnose, oplossing meestal in één bezoek.</p>
 </div>
 <div class="ft-pre-cta">
 <a href="${SITE.phoneDial}" class="btn-emergency">
 <span class="btn-emergency-pulse"></span>
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
 <span><span class="btn-emergency-label">SPOED</span><span class="btn-emergency-num">${SITE.phone}</span></span>
 </a>
 <a href="contact.html" class="btn-secondary">Offerte aanvragen →</a>
 </div>
 </div>
 </div>

 <div class="ft-main">
 <div class="ft-grid">
 <div class="ft-col ft-col-brand">
 <a href="index.html" class="ft-logo">
 <span class="ft-logo-marks">
 <img src="assets/img/zhip-logo.png" alt="ZHIP" class="ft-logo-img"
 onerror="this.onerror=null;this.src='assets/img/zhip-logo.svg';" />
 <span class="ft-logo-divider"></span>
 <img src="assets/img/zhep-logo.png" alt="ZHEP" class="ft-logo-img"
 onerror="this.onerror=null;this.src='assets/img/zhep-logo.svg';" />
 </span>
 <span class="nav-logo-name" style="color:#fff">ZH Partners</span>
 </a>
 <p class="ft-about">Twee gespecialiseerde labels voor installatie- en elektrotechniek in Zuid-Holland. Vakkundig, betrouwbaar en 24/7 bereikbaar.</p>
 <div class="ft-trust">
 <span class="ft-trust-pill">Erkend installateur</span>
 <span class="ft-trust-pill">NEN 1010 conform</span>
 <span class="ft-trust-pill">9.2 / 10 op reviews</span>
 </div>
 </div>

 <div class="ft-col">
 <div class="ft-col-title">Diensten</div>
 <ul class="ft-list">
 ${services.map(s => `<li><a href="${s.href}">${s.label}</a></li>`).join('')}
 </ul>
 </div>

 <div class="ft-col">
 <div class="ft-col-title">Bedrijf</div>
 <ul class="ft-list">
 <li><a href="over-ons.html">Over ons</a></li>
 <li><a href="reviews.html">Klantbeoordelingen</a></li>
 <li><a href="over-ons.html#faq">Veelgestelde vragen</a></li>
 <li><a href="locaties.html">Werkgebied</a></li>
 <li><a href="blog.html">Kennisbank</a></li>
 <li><a href="contact.html">Contact</a></li>
 </ul>
 </div>

 <div class="ft-col">
 <div class="ft-col-title">Bereikbaarheid</div>
 <ul class="ft-contact">
 <li>
 <span class="ft-contact-icon">📞</span>
 <a href="${SITE.phoneDial}"><strong>${SITE.phone}</strong><br><span class="ft-contact-sub">24/7 spoednummer</span></a>
 </li>
 <li>
 <span class="ft-contact-icon">✉️</span>
 <a href="${SITE.emailLink}">${SITE.email}<br><span class="ft-contact-sub">Reactie binnen 4 uur</span></a>
 </li>
 <li>
 <span class="ft-contact-icon">📍</span>
 <span>${SITE.address}<br><span class="ft-contact-sub">${SITE.region} en omgeving</span></span>
 </li>
 </ul>
 </div>
 </div>

 <div class="ft-bottom">
 <div class="ft-bottom-left">
 © 2025 ${SITE.brand}, ${SITE.brandLong}. Alle rechten voorbehouden.
 </div>
 <div class="ft-bottom-right">
 <span>KvK ${SITE.kvk}</span>
 <span>BTW ${SITE.btw}</span>
 <a href="#">Algemene voorwaarden</a>
 <a href="#">Privacybeleid</a>
 </div>
 </div>
 </div>
 </footer>
 `;
}

/* ===================== SERVICE PAGE RENDER ===================== */
function renderServicePage() {
 const main = document.querySelector('main[data-service]');
 if (!main) return;
 const slug = main.dataset.service;
 const svc = SERVICES[slug];
 if (!svc) return;

 document.title = `${svc.title}, ${svc.brand} ${SITE.brandLong} | ${SITE.region}`;

 const related = svc.related.map(r => {
 if (r === 'spoedservice') {
 return { href: 'spoedservice.html', icon: '🚨', title: 'Spoedservice 24/7', sub: 'Direct hulp bij urgente storingen' };
 }
 const o = SERVICES[r];
 return o ? { href: r + '.html', icon: o.icon, title: o.title, sub: o.eyebrow } : null;
 }).filter(Boolean);

 main.innerHTML = `
 <!-- HERO -->
 <section class="svc-hero brand-${svc.brand.toLowerCase()}">
 <div class="container">
 <nav class="breadcrumb" aria-label="Kruimelpad">
 <a href="index.html">Home</a>
 <span class="bc-sep">/</span>
 <a href="diensten.html">Diensten</a>
 <span class="bc-sep">/</span>
 <span>${svc.title}</span>
 </nav>
 <div class="svc-hero-grid">
 <div>
 <div class="eyebrow eyebrow-${svc.brand.toLowerCase()}">
 <span class="eyebrow-dot"></span>
 ${svc.eyebrow}
 <span class="eyebrow-brand">${svc.brand}</span>
 </div>
 <h1 class="svc-hero-title">${svc.h1}</h1>
 <p class="svc-hero-sub">${svc.intro}</p>
 <div class="svc-hero-cta">
 <a href="${SITE.phoneDial}" class="btn-emergency">
 <span class="btn-emergency-pulse"></span>
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
 Bel direct ${SITE.phone}
 </a>
 <a href="contact.html" class="btn-ghost">Offerte aanvragen</a>
 </div>
 <div class="svc-hero-trust">
 <span>✓ Vaste voorrijprijs</span>
 <span>✓ Garantie op werk</span>
 <span>✓ 7 dagen per week</span>
 </div>
 </div>
 <div class="svc-hero-card">
 ${illustration(svc.image, svc.brand)}
 <div class="svc-pricecard">
 <div class="svc-pricecard-row">
 <span class="svc-pricecard-label">${svc.pricing.label}</span>
 <span class="svc-pricecard-from">vanaf</span>
 </div>
 <div class="svc-pricecard-amount">${svc.pricing.from}</div>
 <div class="svc-pricecard-note">incl. BTW · in heel ${SITE.region}</div>
 </div>
 </div>
 </div>
 </div>
 </section>

 <!-- WANNEER BELLEN -->
 <section class="svc-when">
 <div class="container">
 <div class="svc-when-grid">
 <div>
 <div class="eyebrow eyebrow-${svc.brand.toLowerCase()}"><span class="eyebrow-dot"></span>Wanneer ons bellen</div>
 <h2 class="h2">Komt dit je bekend voor?</h2>
 <p class="lede">Eén of meer van deze signalen is reden om ons direct te bellen. Hoe sneller we erbij zijn, hoe minder vervolgschade.</p>
 </div>
 <ul class="check-list">
 ${svc.when.map(w => `
 <li>
 <span class="check-list-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span>
 ${w}
 </li>
 `).join('')}
 </ul>
 </div>
 </div>
 </section>

 <!-- WAT WE DOEN -->
 <section class="svc-what">
 <div class="container">
 <div class="eyebrow eyebrow-${svc.brand.toLowerCase()} eyebrow-center"><span class="eyebrow-dot"></span>Onze aanpak</div>
 <h2 class="h2 h2-center">Vakwerk, transparante stappen.</h2>
 <div class="svc-what-grid">
 ${svc.what.map((w, i) => `
 <article class="svc-what-card">
 <div class="svc-what-num">0${i + 1}</div>
 <h3 class="svc-what-h">${w.h}</h3>
 <p class="svc-what-p">${w.p}</p>
 </article>
 `).join('')}
 </div>
 </div>
 </section>

 <!-- PROCES (4 stappen) -->
 <section class="svc-steps">
 <div class="container">
 <div class="svc-steps-head">
 <div class="eyebrow eyebrow-${svc.brand.toLowerCase()}"><span class="eyebrow-dot"></span>Hoe het werkt</div>
 <h2 class="h2">Van melding tot oplossing in 4 stappen.</h2>
 </div>
 <ol class="step-rail">
 <li>
 <span class="step-num">1</span>
 <h4>Bel of app</h4>
 <p>24/7 bereikbaar via ${SITE.phone} of WhatsApp. Je krijgt direct een vakman aan de lijn.</p>
 </li>
 <li>
 <span class="step-num">2</span>
 <h4>Plan inzet</h4>
 <p>We bespreken het probleem, geven een ETA en sturen de juiste monteur op pad, gemiddeld binnen 60 minuten.</p>
 </li>
 <li>
 <span class="step-num">3</span>
 <h4>Diagnose ter plekke</h4>
 <p>Eerlijke diagnose, vaste voorrijprijs en transparante offerte, pas na jouw OK gaan we aan de slag.</p>
 </li>
 <li>
 <span class="step-num">4</span>
 <h4>Oplossen + garantie</h4>
 <p>Reparatie in één bezoek waar mogelijk, mét garantie op werk en onderdelen.</p>
 </li>
 </ol>
 </div>
 </section>

 <!-- RELATED -->
 <section class="svc-related">
 <div class="container">
 <div class="eyebrow eyebrow-${svc.brand.toLowerCase()}"><span class="eyebrow-dot"></span>Misschien ook interessant</div>
 <h2 class="h2">Andere diensten</h2>
 <div class="rel-grid">
 ${related.map(r => `
 <a href="${r.href}" class="rel-card">
 <span class="rel-icon">${r.icon}</span>
 <span>
 <div class="rel-title">${r.title}</div>
 <div class="rel-sub">${r.sub}</div>
 </span>
 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
 </a>
 `).join('')}
 </div>
 </div>
 </section>
 `;
}

/* ===================== SERVICE ILLUSTRATION SVG ===================== */
function illustration(kind, brand) {
 const isZhep = brand === 'ZHEP';
 const accent = isZhep ? '#FFD23F' : '#4A9FD4';
 const ill = {
 cv: `<svg viewBox="0 0 320 240" class="svc-ill"><rect x="80" y="40" width="160" height="160" rx="14" fill="#fff" stroke="#1A2B6B" stroke-width="3"/><rect x="100" y="60" width="120" height="60" rx="6" fill="#F4F8FC" stroke="#1A5FAD"/><circle cx="115" cy="90" r="6" fill="#CC0000"/><circle cx="135" cy="90" r="6" fill="${accent}"/><circle cx="155" cy="90" r="6" fill="#1A5FAD"/><rect x="100" y="135" width="120" height="50" rx="4" fill="#F4F8FC" stroke="#1A5FAD" stroke-dasharray="4 3"/><path d="M120 160 q5-10 10 0 t10 0 t10 0 t10 0 t10 0" stroke="#CC0000" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M160 30 v-15 M160 220 v15 M70 120 h-15 M250 120 h15" stroke="#1A2B6B" stroke-width="3" stroke-linecap="round"/></svg>`,
 plumber: `<svg viewBox="0 0 320 240" class="svc-ill"><circle cx="160" cy="120" r="90" fill="#F4F8FC"/><path d="M70 120 q40 -50 90 -50 q50 0 90 50" stroke="#1A2B6B" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="155" y="50" width="10" height="40" fill="#1A5FAD"/><circle cx="160" cy="44" r="14" fill="#CC0000"/><path d="M120 150 l30 30 l50 -50" stroke="${accent}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 leak: `<svg viewBox="0 0 320 240" class="svc-ill"><path d="M40 80 h240" stroke="#1A2B6B" stroke-width="6" stroke-linecap="round"/><path d="M40 80 h240" stroke="#1A5FAD" stroke-width="2"/><circle cx="160" cy="80" r="3" fill="#CC0000"/><path d="M160 90 q-3 12 0 20 q3 12 0 24 q-3 12 0 24 q3 12 0 24" stroke="${accent}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M155 200 q5 -8 10 0 q-5 8 -10 0" fill="${accent}"/><rect x="100" y="200" width="120" height="20" rx="3" fill="#F4F8FC" stroke="#1A2B6B" stroke-width="2"/></svg>`,
 roof: `<svg viewBox="0 0 320 240" class="svc-ill"><path d="M40 160 L160 60 L280 160 Z" fill="#1A2B6B"/><path d="M55 160 L160 78 L265 160" fill="none" stroke="${accent}" stroke-width="2"/><rect x="80" y="160" width="160" height="50" fill="#fff" stroke="#1A2B6B" stroke-width="3"/><rect x="140" y="180" width="40" height="30" fill="#1A5FAD"/><path d="M210 100 q-5 10 0 18 q5 -8 0 -18" fill="${accent}"/><circle cx="210" cy="125" r="3" fill="${accent}"/></svg>`,
 maintenance: `<svg viewBox="0 0 320 240" class="svc-ill"><circle cx="160" cy="120" r="80" fill="#F4F8FC" stroke="#1A2B6B" stroke-width="3"/><circle cx="160" cy="120" r="55" fill="none" stroke="#1A5FAD" stroke-width="2" stroke-dasharray="6 4"/><circle cx="160" cy="120" r="30" fill="#1A2B6B"/><path d="M160 92 v6 M160 142 v6 M132 120 h6 M182 120 h6" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><path d="M150 110 l20 20 M170 110 l-20 20" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/></svg>`,
 electric: `<svg viewBox="0 0 320 240" class="svc-ill"><path d="M170 40 L120 130 L165 130 L140 200 L210 100 L165 100 L190 40 Z" fill="${accent}" stroke="#1A2B6B" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="80" r="6" fill="#CC0000"/><circle cx="260" cy="180" r="6" fill="#1A5FAD"/><path d="M40 200 q40 -20 80 0" stroke="#1A2B6B" stroke-width="2" fill="none" stroke-dasharray="3 3"/></svg>`,
 panel: `<svg viewBox="0 0 320 240" class="svc-ill"><rect x="90" y="40" width="140" height="160" rx="6" fill="#F4F8FC" stroke="#1A2B6B" stroke-width="3"/><rect x="105" y="55" width="110" height="20" rx="2" fill="#1A2B6B"/><circle cx="120" cy="65" r="4" fill="#4BAE4F"/><circle cx="135" cy="65" r="4" fill="${accent}"/><g transform="translate(105,90)"><rect width="22" height="40" rx="3" fill="#fff" stroke="#1A5FAD" stroke-width="2"/><rect x="6" y="10" width="10" height="20" rx="1" fill="${accent}"/></g><g transform="translate(135,90)"><rect width="22" height="40" rx="3" fill="#fff" stroke="#1A5FAD" stroke-width="2"/><rect x="6" y="14" width="10" height="20" rx="1" fill="#1A5FAD"/></g><g transform="translate(165,90)"><rect width="22" height="40" rx="3" fill="#fff" stroke="#1A5FAD" stroke-width="2"/><rect x="6" y="6" width="10" height="20" rx="1" fill="#CC0000"/></g><g transform="translate(195,90)"><rect width="22" height="40" rx="3" fill="#fff" stroke="#1A5FAD" stroke-width="2"/><rect x="6" y="12" width="10" height="20" rx="1" fill="${accent}"/></g><rect x="105" y="145" width="110" height="40" rx="2" fill="#fff" stroke="#1A5FAD" stroke-width="2"/></svg>`,
 shortcircuit: `<svg viewBox="0 0 320 240" class="svc-ill"><rect x="100" y="80" width="120" height="80" rx="6" fill="#fff" stroke="#1A2B6B" stroke-width="3"/><circle cx="135" cy="120" r="4" fill="#1A5FAD"/><circle cx="155" cy="120" r="4" fill="#1A5FAD"/><circle cx="175" cy="120" r="4" fill="#1A5FAD"/><circle cx="195" cy="120" r="4" fill="#1A5FAD"/><path d="M155 80 L155 50 L195 50 L195 30" stroke="#1A2B6B" stroke-width="2.5" fill="none"/><path d="M40 200 L80 150 L70 150 L120 90" stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="200" r="6" fill="#CC0000"/></svg>`
 };
 return `<div class="svc-illwrap brand-${brand.toLowerCase()}">${ill[kind] || ill.cv}</div>`;
}

/* ===================== FAQ ACCORDION ===================== */
function wireFaq() {
 document.querySelectorAll('[data-faq]').forEach(item => {
 const btn = item.querySelector('.faq-q');
 btn.addEventListener('click', () => {
 const isOpen = item.classList.toggle('is-open');
 btn.setAttribute('aria-expanded', String(isOpen));
 });
 });
}

/* ===================== REVEAL-ON-SCROLL ===================== */
function wireReveal() {
 const els = document.querySelectorAll('[data-reveal]');
 if (!('IntersectionObserver' in window) || !els.length) {
 els.forEach(e => e.classList.add('is-visible'));
 return;
 }
 const io = new IntersectionObserver((entries) => {
 entries.forEach(e => {
 if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
 });
 }, { threshold: 0.12 });
 els.forEach(e => io.observe(e));
}

/* ===================== SCROLL PROGRESS BAR ===================== */
function wireScrollProgress() {
 const bar = el('div', { class: 'scroll-progress' });
 document.body.appendChild(bar);
 const onScroll = () => {
 const h = document.documentElement;
 const max = (h.scrollHeight - h.clientHeight) || 1;
 const pct = Math.min(100, (h.scrollTop / max) * 100);
 bar.style.width = pct + '%';
 };
 window.addEventListener('scroll', onScroll, { passive: true });
 onScroll();
}

/* ===================== NUMBER COUNTER (in-view) ===================== */
function wireCounters() {
 const els = document.querySelectorAll('[data-counter]');
 if (!els.length) return;
 const animate = (node) => {
 const target = parseFloat(node.dataset.counter);
 const decimals= parseInt(node.dataset.decimals || '0', 10);
 const prefix = node.dataset.prefix || '';
 const suffix = node.dataset.suffix || '';
 const dur = parseInt(node.dataset.dur || '1500', 10);
 const start = performance.now();
 const ease = (t) => 1 - Math.pow(1 - t, 3);
 const tick = (now) => {
 const t = Math.min(1, (now - start) / dur);
 const v = target * ease(t);
 node.textContent = prefix + v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + suffix;
 if (t < 1) requestAnimationFrame(tick);
 else node.textContent = prefix + target.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + suffix;
 };
 requestAnimationFrame(tick);
 };
 if (!('IntersectionObserver' in window)) { els.forEach(animate); return; }
 const io = new IntersectionObserver(entries => {
 entries.forEach(e => {
 if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
 });
 }, { threshold: 0.4 });
 els.forEach(n => io.observe(n));
}

/* ===================== SPOTLIGHT (radial gradient follows cursor) ===================== */
function wireSpotlight() {
 document.querySelectorAll('.spotlight-card').forEach(card => {
 card.addEventListener('mousemove', (e) => {
 const r = card.getBoundingClientRect();
 card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
 card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
 });
 });
}

/* ===================== MAGNETIC BUTTON ===================== */
function wireMagnetic() {
 const STRENGTH = 0.25;
 document.querySelectorAll('.magnetic').forEach(btn => {
 btn.addEventListener('mousemove', (e) => {
 const r = btn.getBoundingClientRect();
 const x = (e.clientX - r.left - r.width / 2) * STRENGTH;
 const y = (e.clientY - r.top - r.height / 2) * STRENGTH;
 btn.style.transform = `translate(${x}px, ${y}px)`;
 });
 btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
 });
}

/* ===================== MARQUEE (auto-duplicate for seamless loop) ===================== */
function wireMarquee() {
 document.querySelectorAll('.marquee').forEach(m => {
 const track = m.querySelector('.marquee-track');
 if (!track) return;
 if (track.dataset.duplicated === '1') return;
 track.innerHTML = track.innerHTML + track.innerHTML;
 track.dataset.duplicated = '1';
 });
}

/* ===================== HERO WORD REVEAL ===================== */
function wireWordReveal() {
 document.querySelectorAll('[data-word-reveal]').forEach(node => {
 if (node.dataset.processed === '1') return;
 const text = node.textContent.trim();
 const words = text.split(/(\s+)/);
 node.textContent = '';
 let idx = 0;
 words.forEach(part => {
 if (/^\s+$/.test(part)) {
 node.appendChild(document.createTextNode(part));
 } else {
 const span = document.createElement('span');
 span.className = 'w';
 span.style.setProperty('--i', idx);
 span.textContent = part;
 node.appendChild(span);
 idx++;
 }
 });
 node.dataset.processed = '1';
 });
}

/* ===================== SVG ICON HELPER (for nav dropdown etc.) ===================== */
const ICONS = {
 'cv-ketel-storing': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="9" cy="7" r="1" fill="currentColor"/><circle cx="12" cy="7" r="1" fill="currentColor"/><circle cx="15" cy="7" r="1" fill="currentColor"/><path d="M9 14c.7-1 1.3-1 2-1.5s.7-1.5 0-2.5c1 0 2 .8 2 2 0 1-.5 1.5 0 2.5"/></svg>',
 'loodgieter-spoed': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
 'waterlekkage': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
 'daklekkage': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
 'cv-onderhoud': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
 'elektrastoring': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
 'groepenkast-vervangen': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="8" y2="13"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="16" y1="8" x2="16" y2="13"/><line x1="6" y1="17" x2="18" y2="17"/></svg>',
 'kortsluiting-oplossen': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20.5" y1="20.5" x2="16.5" y2="16.5"/><polyline points="9 11 11 9 11 13 13 11"/></svg>',
 'spoedservice': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
};
function svgIcon(slug) { return ICONS[slug] || ''; }

/* Replace emoji icons in nav dropdown with SVG */
function upgradeNavIcons() {
 document.querySelectorAll('.nav-drop-icon').forEach(el => {
 const a = el.closest('a');
 if (!a) return;
 const slug = a.getAttribute('href').replace('.html', '');
 const svg = svgIcon(slug);
 if (svg) {
 el.innerHTML = svg;
 el.style.fontSize = '0';
 el.querySelector('svg').style.width = '18px';
 el.querySelector('svg').style.height = '18px';
 }
 });
 document.querySelectorAll('.drawer-icon').forEach(el => {
 const a = el.closest('a');
 if (!a) return;
 const slug = a.getAttribute('href').replace('.html', '');
 const svg = svgIcon(slug);
 if (svg) {
 el.innerHTML = svg;
 el.style.fontSize = '0';
 el.querySelector('svg').style.width = '14px';
 el.querySelector('svg').style.height = '14px';
 }
 });
}

/* ===================== BOOT ===================== */
document.addEventListener('DOMContentLoaded', () => {
 renderNav();
 renderServicePage();
 renderFooter();
 wireFaq();
 wireScrollProgress();
 wireMarquee();
 wireWordReveal();
 wireCounters();
 wireSpotlight();
 wireMagnetic();
 upgradeNavIcons();
 wireReveal();
});
