import { studioImage } from './data.js';
import { demo } from './demo-store.js';
import { brand, dateLabel, escape, icon, picture, safeImage, safeLink } from './ui.js';

const app = document.querySelector('#app');
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
let language = params.get('lang') === 'en' ? 'en' : 'ar';
let slide = 0;
let filter = 'all';
let formDraft;
const tr = (ar,en) => language === 'ar' ? ar : en;
const local = (value) => value?.[language] ?? '';
const display = (value) => escape(local(value));
const siteSettings = demo.get('settings');
const pageData = demo.get('pages');
const nav = [
  ['index','الرئيسية','Home'], ['about','عن أثر','About'], ['services','الخدمات','Services'],
  ['partners','الشركاء','Partners'], ['news','الأخبار والفعاليات','News & events'], ['contact','التواصل والدعم','Contact & support'],
];

function url(target, values = {}) {
  const query = new URLSearchParams(values);
  if (language === 'en') query.set('lang','en');
  const search = query.toString();
  return `${target === 'index' ? '/' : `/${target}.html`}${search ? `?${search}` : ''}`;
}

const arrow = () => icon('arrow','directional');
const button = (label, href, variant = '') => `<a class="button ${variant}" href="${href}">${label}${arrow()}</a>`;
const more = (label,href) => `<a class="more" href="${href}">${label} ${arrow()}</a>`;
const eyebrow = (label) => `<p class="eyebrow"><span></span>${label}</p>`;
const heading = (label, title, action = '') => `<div class="section-head"><div>${eyebrow(label)}<h2>${title}</h2></div>${action}</div>`;

function header() {
  return `<a class="skip" href="#main">${tr('انتقل إلى المحتوى','Skip to content')}</a><header class="site-header"><div class="wrap header-inner">
    ${brand(siteSettings,url('index'))}
    <nav id="site-nav" aria-label="${tr('التنقل الرئيسي','Main navigation')}">${nav.map(([key,ar,en]) => `<a href="${url(key)}"${key === page || (page === 'article' && key === 'news') ? ' aria-current="page"' : ''}>${tr(ar,en)}</a>`).join('')}</nav>
    <div class="header-actions"><div class="language" aria-label="${tr('اللغة','Language')}">${icon('globe')}<button type="button" data-language="ar" lang="ar" aria-pressed="${language === 'ar'}">العربية</button><span></span><button type="button" data-language="en" lang="en" aria-pressed="${language === 'en'}">English</button></div><button type="button" class="icon-button nav-toggle" aria-controls="site-nav" aria-expanded="false" aria-label="${tr('قائمة التنقل','Navigation menu')}">${icon('menu')}</button></div>
  </div></header>`;
}

function socials() {
  return [['instagram','Instagram','إنستغرام','https://www.instagram.com/'],['linkedin','LinkedIn','لينكدإن','https://www.linkedin.com/']].map(([key,en,ar,fallback]) => `<a class="social" href="${escape(safeLink(siteSettings[key]) || fallback)}" target="_blank" rel="noopener noreferrer" aria-label="${tr(ar,en)}${safeLink(siteSettings[key]) ? '' : tr(' (رابط عام)',' (platform homepage)')}">${icon(key)}</a>`).join('');
}

function footer() {
  return `<footer class="site-footer"><div class="wrap footer-grid"><div>${brand(siteSettings,url('index'))}<p>${display(siteSettings.bio)}</p><div class="socials">${socials()}</div></div><div><h2>${tr('استكشف أثر','Explore ATHAR')}</h2>${nav.filter(([key]) => key !== 'index').map(([key,ar,en]) => `<a href="${url(key)}">${tr(ar,en)}</a>`).join('')}</div><div><h2>${tr('تواصل معنا','Get in touch')}</h2><a href="mailto:${escape(siteSettings.email)}" dir="ltr">${escape(siteSettings.email)}</a><a class="telephone" href="tel:${escape(siteSettings.phone.replace(/[^+\d]/g,''))}" dir="ltr">${escape(siteSettings.phone)}</a><p>${display(siteSettings.location)}</p></div></div><div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} ${display(siteSettings.name)}. ${tr('جميع الحقوق محفوظة.','All rights reserved.')}</span><a href="/admin/login.html">${tr('لوحة التحكم','Administration')}</a></div></footer>`;
}

const contactCTA = () => `<section class="contact-band"><div class="wrap contact-inner"><div>${eyebrow(tr('لنبدأ من هنا','START HERE'))}<h2>${tr('لكل أثر حكاية. لنكتب حكايتكم.','Every mark has a story. Let’s make yours.')}</h2></div>${button(tr('تواصل معنا','Get in touch'),url('contact'),'button-light')}</div></section>`;

const getNews = () => demo.get('news').filter(item => item.status === 'published').sort((first,second) => second.date.localeCompare(first.date));
const newsType = (type) => type === 'event' ? tr('فعالية','Event') : tr('خبر','News');
const empty = () => `<p class="empty">${tr('لا يوجد محتوى لعرضه حالياً.','There’s nothing to show here yet.')}</p>`;

function serviceGrid(items) {
  return items.length ? `<div class="cards service-cards">${items.map((item,index) => `<article class="card"><a class="card-visual" tabindex="-1" aria-hidden="true" href="${url('services',{id:item.id})}">${picture(item.image,'',650)}<span class="index-tag" dir="ltr">${String(index + 1).padStart(2,'0')}</span></a><div class="card-body"><h3>${display(item.title)}</h3><p>${display(item.description)}</p>${more(tr('التفاصيل','Details'),url('services',{id:item.id}))}</div></article>`).join('')}</div>` : empty();
}

function partnerGrid(items, compact = false) {
  return items.length ? `<div class="partner-grid${compact ? ' compact' : ''}">${items.map(item => `<article class="partner"><div class="partner-mark" aria-hidden="true">${safeImage(item.image) ? picture(item.image,'',360) : escape(item.mark || '◈')}</div><h3>${display(item.title)}</h3>${compact ? '' : `<p>${display(item.description)}</p>`}</article>`).join('')}</div>` : empty();
}

function newsGrid(items) {
  return items.length ? `<div class="cards news-cards">${items.map(item => `<article class="card"><a class="card-visual" href="${url('article',{id:item.id})}" aria-hidden="true" tabindex="-1">${picture(item.image,'',700)}</a><div class="card-body"><div class="article-meta"><span>${newsType(item.type)}</span><time datetime="${escape(item.date)}">${dateLabel(item.date,language)}</time></div><h3>${display(item.title)}</h3><p>${display(item.description)}</p>${more(tr('اقرأ المزيد','Read more'),url('article',{id:item.id}))}</div></article>`).join('')}</div>` : empty();
}

function hero() {
  const homePage = pageData.find(item => item.id === 'index');
  const slides = [
    { image:homePage.image, alt:tr('تركيب فني من قماش أزرق وبنفسجي معلّق في فضاء معماري','Blue and violet fabric suspended in an architectural space'), kicker:tr('استوديو إبداعي للفن والثقافة','AN INDEPENDENT ART & CULTURE STUDIO'), title:local(homePage.title) === tr('للفن حياة أخرى','Art lives beyond the frame') ? tr('للفن حياة<br>أخرى<span>.</span>','Art lives beyond<br>the frame<span>.</span>') : display(homePage.title), description:display(homePage.description), target:'services', action:tr('استكشف خدماتنا','Explore our services') },
    { image:studioImage, alt:tr('تركيب من النسيج البنفسجي في صالة عرض','A violet textile installation in a gallery'), kicker:tr('من الاستوديو','FROM THE STUDIO'), title:tr('حكايات تتّخذ<br>شكلاً<span>.</span>','Stories take<br>shape<span>.</span>'), description:tr('نستكشف كيف يحمل الضوء والنسيج والفراغ ذاكرة المكان.','We explore how light, fabric and space hold the memory of a place.'), target:'news', action:tr('تابع أخبارنا','Read our news') },
    { image:'/images/objects.webp', alt:tr('قطع خزفية يدوية على منصات حجرية','Handmade ceramics on stone plinths'), kicker:tr('إصدارات أثر','ATHAR EDITIONS'), title:tr('فنٌّ يُقتنى<br>ويُعاش<span>.</span>','Art to collect<br>and live with<span>.</span>'), description:tr('قطع وإصدارات مقرّبة من الحياة اليومية، صُمّمت لتبقى.','Objects and editions designed to find a place in everyday life.'), target:'services', action:tr('تعرّف على خدماتنا','Discover our services') },
  ];
  const current = slides[slide];
  return `<section class="hero" aria-label="${tr('مختارات من أثر','ATHAR highlights')}"><div class="hero-media" data-slide="${slide}">${picture(current.image,current.alt,1920,'hero-image',true)}</div><div class="wrap hero-inner"><div class="hero-copy" aria-live="polite">${eyebrow(current.kicker)}<h1>${current.title}</h1><p class="hero-description">${current.description}</p><div class="hero-links">${button(current.action,url(current.target))}<a class="secondary" href="${url('about')}">${tr('تعرّف علينا','About ATHAR')}</a></div></div><div class="hero-controls" dir="ltr"><button type="button" data-slide-step="-1" aria-label="${tr('الشريحة السابقة','Previous slide')}">${icon('left')}</button><b>0${slide + 1}</b><span></span><small>0${slides.length}</small><button type="button" data-slide-step="1" aria-label="${tr('الشريحة التالية','Next slide')}">${icon('right')}</button></div><span class="hero-credit" dir="ltr">ATHAR STUDIO <b> / </b> 0${slide + 1}</span></div></section>`;
}

function home() {
  const allServices = demo.get('services');
  const picks = ['experiences','photography','editions'].map(id => allServices.find(item => item.id === id)).filter(Boolean);
  return `<div id="hero-slot">${hero()}</div>
    <section class="wrap section intro"><div>${eyebrow(tr('مساحة للفن والثقافة','ART & CULTURE'))}<h2>${tr('نصنع من الفن أثراً','We make art that stays')}</h2></div><div><p>${display(siteSettings.bio)}</p>${more(tr('المزيد عن أثر','More about ATHAR'),url('about'))}</div></section>
    <section class="section services-band"><div class="wrap">${heading(tr('ما نقدّمه','WHAT WE DO'),tr('خدماتنا الإبداعية','Our creative services'),more(tr('جميع الخدمات','All services'),url('services')))}${serviceGrid((picks.length ? picks : allServices).slice(0,3))}</div></section>
    <section class="wrap section split home-about">${picture(studioImage,tr('عمل نسيجي معلّق في صالة العرض','Suspended textile artwork in a gallery'),950,'split-image')}<div>${eyebrow(tr('عن أثر','ABOUT ATHAR'))}<h2>${tr('نرى الفن جزءاً من الحياة','We see art as part of life')}</h2><p>${display(pageData.find(item => item.id === 'about').description)}</p>${button(tr('اكتشف حكايتنا','Discover our story'),url('about'),'button-outline')}</div></section>
    <section class="partners-band section"><div class="wrap">${heading(tr('نعمل معاً','WORKING TOGETHER'),tr('شركاء الأثر','Our partners'),more(tr('تعرّف على الشركاء','Meet our partners'),url('partners')))}${partnerGrid(demo.get('partners').slice(0,4),true)}</div></section>
    <section class="wrap section">${heading(tr('من يوميات أثر','THE ATHAR JOURNAL'),tr('الأخبار والفعاليات','News & events'),more(tr('جميع الأخبار','All news'),url('news')))}${newsGrid(getNews().slice(0,3))}</section>${contactCTA()}`;
}

function pageHeader(key) {
  const details = pageData.find(item => item.id === key);
  return `<section class="page-head"><div class="wrap page-head-inner${details.image ? ' with-image' : ''}"><div><nav class="breadcrumbs" aria-label="${tr('مسار التنقل','Breadcrumb')}"><a href="${url('index')}">${tr('الرئيسية','Home')}</a><span>/</span><span>${display(details.title)}</span></nav><h1>${display(details.title)}</h1><p>${display(details.description)}</p></div>${details.image ? picture(details.image,'',850,'page-image') : ''}</div></section>`;
}

const about = () => `${pageHeader('about')}<section class="wrap section split about-story"><div>${eyebrow(tr('هويتنا الفنية','OUR ARTISTIC IDENTITY'))}<h2>${tr('بين الذاكرة والشكل','Between memory and form')}</h2><p>${tr('نبدأ من ملاحظة صغيرة: ملمس قماش، صورة قديمة، أو حكاية من مكان مألوف. ثم نعمل مع الفنانين والمصوّرين والصُنّاع لنترجمها إلى تجربة يمكن زيارتها أو قطعة يمكن اقتناؤها.','We begin with a small observation: the texture of a fabric, an old photograph, or a story from a familiar place. We work with artists, photographers, and makers to turn it into an experience you can visit or an object you can take home.')}</p></div>${picture('/images/textile.webp',tr('نسيج شفاف وزجاج بنفسجي','Sheer textile and violet glass'),800,'split-image')}</section><section class="services-band section"><div class="wrap">${heading(tr('ما يوجّه عملنا','WHAT GUIDES OUR WORK'),tr('رؤيتنا ورسالتنا','Our vision and mission'))}<div class="values-grid">${[[tr('الرؤية','Vision'),tr('أن يجد الفن والثقافة مكاناً طبيعياً في تفاصيل الحياة اليومية.','For art and culture to have a natural place in everyday life.')],[tr('الرسالة','Mission'),tr('أن نحول الحكايات والفن والتصوير إلى تجارب ومنتجات تعكس سياقها وتبقى مع أصحابها.','To turn stories, art, and photography into experiences and objects that reflect where they come from and stay with their owners.')],[tr('الأهداف','Goals'),tr('دعم الصنّاع، وتطوير إصدارات فنية، وبناء شراكات تثري المشهد الثقافي.','Support makers, develop art editions, and build partnerships that enrich cultural life.')],[tr('القيم','Values'),tr('الفضول، والإتقان، واحترام الذاكرة المحلية، والعمل بروح الشراكة.','Curiosity, craftsmanship, respect for local memory, and genuine collaboration.')]].map(([title,description],index) => `<article><small dir="ltr">0${index + 1}</small><h3>${title}</h3><p>${description}</p></article>`).join('')}</div></div></section>${contactCTA()}`;

function services() {
  const records = demo.get('services');
  const selected = records.find(item => item.id === params.get('id'));
  if (!params.has('id')) return `${pageHeader('services')}<section class="wrap section">${serviceGrid(records)}</section>${contactCTA()}`;
  return `<section class="wrap section detail">${more(tr('العودة إلى الخدمات','Back to services'),url('services'))}${selected ? `<div class="split">${picture(selected.image,'',950,'split-image')}<div>${eyebrow(tr('خدمات أثر','ATHAR SERVICES'))}<h1>${display(selected.title)}</h1><p class="lead">${display(selected.description)}</p><p class="prose">${display(selected.body)}</p>${button(tr('استفسر عن الخدمة','Ask about this service'),url('contact'))}</div></div>` : `<h1>${tr('الخدمة غير متاحة','Service not found')}</h1>`}</section>${contactCTA()}`;
}

const partners = () => `${pageHeader('partners')}<section class="wrap section">${partnerGrid(demo.get('partners'))}<p class="note">${tr('الأسماء والشعارات المعروضة أمثلة توضيحية.','The partner names and logos shown are illustrative placeholders.')}</p></section>${contactCTA()}`;

const newsList = () => newsGrid(getNews().filter(item => filter === 'all' || item.type === filter));
const news = () => `${pageHeader('news')}<section class="wrap section"><div class="filters" aria-label="${tr('تصفية الأخبار والفعاليات','Filter news and events')}">${[['all',tr('الكل','All')],['news',tr('الأخبار','News')],['event',tr('الفعاليات','Events')]].map(([value,label]) => `<button type="button" data-filter="${value}" aria-pressed="${filter === value}">${label}</button>`).join('')}</div><div id="news-list" aria-live="polite">${newsList()}</div><p class="note">${tr('هذه الأخبار والفعاليات أمثلة توضيحية.','These news items and events are illustrative examples.')}</p></section>${contactCTA()}`;

function article() {
  const item = getNews().find(entry => entry.id === params.get('id'));
  return `<article class="wrap section article">${more(tr('العودة إلى الأخبار والفعاليات','Back to news & events'),url('news'))}${item ? `<div class="article-title"><div class="article-meta"><span>${newsType(item.type)}</span><time datetime="${escape(item.date)}">${dateLabel(item.date,language)}</time></div><h1>${display(item.title)}</h1><p class="lead">${display(item.description)}</p></div>${picture(item.image,'',1300,'article-image',true)}<div class="article-prose">${local(item.body).split(/\n\s*\n/).map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}</div>` : `<h1>${tr('المقال غير متاح','Article not found')}</h1>`}</article>`;
}

const field = (key, label, input) => `<label class="field" for="contact-${key}"><span>${label} <span aria-hidden="true">*</span></span>${input}<small id="contact-${key}-error" class="field-error"></small></label>`;

function contact() {
  return `${pageHeader('contact')}<section class="wrap section contact-grid"><aside><h2>${tr('قنوات التواصل','Contact details')}</h2><dl><dt>${tr('البريد الإلكتروني','Email')}</dt><dd><a class="telephone" href="mailto:${escape(siteSettings.email)}" dir="ltr">${escape(siteSettings.email)}</a></dd><dt>${tr('الهاتف','Phone')}</dt><dd><a class="telephone" href="tel:${escape(siteSettings.phone.replace(/[^+\d]/g,''))}" dir="ltr">${escape(siteSettings.phone)}</a></dd><dt>${tr('الموقع','Location')}</dt><dd>${display(siteSettings.location)}</dd></dl><div class="socials">${socials()}</div><p class="note">${tr('بيانات التواصل الحالية توضيحية إلى حين اعتماد القنوات الرسمية.','The current contact details are placeholders until official channels are provided.')}</p></aside><form id="contact-form" class="form-panel" novalidate><h2>${tr('أرسل رسالة','Send a message')}</h2><p class="note">${tr('هذه نسخة تجريبية. استخدم بيانات وهمية؛ لا تُرسل الرسالة إلى فريق أثر.','This is a demo. Use fictional details; your message is not sent to ATHAR.')}</p><div class="field-grid">${field('name',tr('الاسم الكامل','Full name'),'<input name="name" id="contact-name" autocomplete="name" required maxlength="120" aria-describedby="contact-name-error">')}${field('email',tr('البريد الإلكتروني','Email address'),'<input name="email" id="contact-email" type="email" autocomplete="email" dir="ltr" required maxlength="200" aria-describedby="contact-email-error">')}</div>${field('subject',tr('الموضوع','Subject'),'<input id="contact-subject" name="subject" required maxlength="160" aria-describedby="contact-subject-error">')}${field('message',tr('الرسالة','Message'),'<textarea id="contact-message" name="message" rows="5" required maxlength="3000" aria-describedby="contact-message-error"></textarea>')}<button class="button" type="submit">${tr('إرسال الرسالة','Submit message')}${arrow()}</button><p id="form-feedback" class="feedback" role="status"></p></form></section>`;
}

const renderers = {index:home,about,services,partners,news,article,contact};

function render() {
  document.documentElement.lang = language;
  document.documentElement.dir = tr('rtl','ltr');
  const selected = page === 'article' ? getNews().find(item => item.id === params.get('id')) : page === 'services' && params.has('id') ? demo.get('services').find(item => item.id === params.get('id')) : pageData.find(item => item.id === page);
  document.title = `${local(selected?.title) || nav.find(([key]) => key === page)?.[tr(1,2)] || tr('تفاصيل المقال','Article details')} | ${local(siteSettings.name)}`;
  app.innerHTML = `${header()}<main id="main" tabindex="-1">${renderers[page]()}</main>${footer()}`;
  if (formDraft) Object.entries(formDraft).forEach(([key,value]) => { app.querySelector(`#contact-${key}`).value = value; });
}

app.addEventListener('click', event => {
  const control = event.target.closest('button');
  if (!control) return;
  if (control.dataset.language && control.dataset.language !== language) {
    const form = document.querySelector('#contact-form');
    if (form) formDraft = Object.fromEntries(new FormData(form));
    language = control.dataset.language;
    if (language === 'en') params.set('lang','en'); else params.delete('lang');
    history.replaceState(null,'',`${location.pathname}${params.size ? `?${params}` : ''}${location.hash}`);
    render();
    app.querySelector(`[data-language="${language}"]`).focus({preventScroll:true});
  } else if (control.classList.contains('nav-toggle')) {
    const open = control.getAttribute('aria-expanded') === 'true';
    control.setAttribute('aria-expanded',String(!open));
    control.innerHTML = icon(open ? 'menu' : 'close');
    if (!open) app.querySelector('#site-nav a').focus();
  } else if (control.dataset.slideStep) {
    slide = (slide + Number(control.dataset.slideStep) + 3) % 3;
    app.querySelector('#hero-slot').innerHTML = hero();
    app.querySelector(`[data-slide-step="${control.dataset.slideStep}"]`).focus({preventScroll:true});
  } else if (control.dataset.filter) {
    filter = control.dataset.filter;
    app.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed',String(item === control)));
    app.querySelector('#news-list').innerHTML = newsList();
  }
});

app.addEventListener('keydown', event => {
  const menu = app.querySelector('.nav-toggle');
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { menu.click(); menu.focus(); }
});

app.addEventListener('submit', event => {
  if (event.target.id !== 'contact-form') return;
  event.preventDefault();
  const form = event.target;
  const fields = Object.fromEntries([...new FormData(form)].map(([key,value]) => [key,value.trim()]));
  let firstInvalid;
  const feedback = form.querySelector('#form-feedback');
  feedback.textContent = '';
  for (const [key,value] of Object.entries(fields)) {
    const input = form.elements.namedItem(key);
    const error = !value ? tr('هذا الحقل مطلوب.','This field is required.') : key === 'email' && input.validity.typeMismatch ? tr('أدخل بريداً إلكترونياً صالحاً.','Enter a valid email address.') : '';
    input.setAttribute('aria-invalid',String(Boolean(error)));
    form.querySelector(`#contact-${key}-error`).textContent = error;
    if (error && !firstInvalid) firstInvalid = input;
  }
  if (firstInvalid) { firstInvalid.focus(); return; }
  try {
    demo.set('messages',[{...fields,id:crypto.randomUUID(),date:new Date().toISOString(),status:'unread'},...demo.get('messages')]);
    demo.activity('رسالة تواصل جديدة (تجريبية)');
    form.reset();
    formDraft = undefined;
    feedback.className = 'feedback success';
    feedback.textContent = tr('حُفظت الرسالة في معاينة هذا التبويب فقط. لم تُرسل إلى أثر.','Your message was saved in this tab’s preview only. It was not sent to ATHAR.');
  } catch {
    feedback.className = 'feedback error';
    feedback.textContent = tr('تعذّر حفظ الرسالة في المعاينة. تحقّق من إعدادات المتصفّح وحاول مجدداً.','The message could not be saved in preview. Check your browser settings and try again.');
  }
});

render();
