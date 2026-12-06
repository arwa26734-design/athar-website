import { demo } from './demo-store.js';
import { sections, editorSections, roles, pageNames } from './admin-schema.js';
import { brand, icon, escape, picture, dateLabel, safeImage, safeLink } from './ui.js';

const app = document.querySelector('#app');
const page = document.body.dataset.page;
const section = sections[page];
const roleKey = 'athar-preview:role';
let role;
try { role = sessionStorage.getItem(roleKey); } catch {}
const canOpen = route => role === 'admin' || (role === 'editor' && editorSections.includes(route));
const canAdd = ['services','partners','news','users'].includes(page) && canOpen(page);
const canDelete = role === 'admin' && ['services','partners','news','messages','users'].includes(page);
const recordTitle = item => item.title?.ar ?? item.subject ?? item.name ?? '';
const statusText = { published:'منشور', draft:'مسودة', read:'مقروءة', unread:'غير مقروءة' };
let search = '';
let filter = 'all';
let toast = '';
let toastStyle = 'success';
let openedBy;

function notify(label, style = 'success') {
  toast = label;
  toastStyle = style;
  const notice = app.querySelector('#admin-feedback');
  if (notice) { notice.className = `feedback ${style}`; notice.textContent = label; }
}

function login() {
  return `<main class="login-grid"><div class="login-art">${picture('/images/studio.webp','',1200,'login-image',true)}<div><p class="eyebrow"><span></span> ATHAR STUDIO</p><p class="login-quote">مساحة لصناعة الأثر<span>.</span></p></div></div><div class="login-side">${brand(demo.get('settings'))}<section><p class="eyebrow"><span></span>إدارة الموقع</p><h1>لوحة تحكّم أثر</h1><p>اختر دوراً لاستكشاف لوحة التحكم في هذه المعاينة.</p><form id="demo-login"><fieldset><legend>الدخول التجريبي</legend><label class="role-choice"><input type="radio" name="role" value="admin" checked><span><strong>مدير الموقع</strong><small>إدارة المحتوى والإعدادات والمستخدمين والرسائل</small></span></label><label class="role-choice"><input type="radio" name="role" value="editor"><span><strong>محرّر المحتوى</strong><small>إضافة المحتوى وتعديله دون الوصول إلى الإعدادات</small></span></label></fieldset><button type="submit" class="button">الدخول إلى المعاينة ${icon('arrow','directional')}</button><p id="login-error" class="feedback error" role="status"></p></form><p class="note">هذه واجهة تجريبية بلا حسابات أو كلمات مرور. لا تستخدم بيانات حقيقية.</p></section><a href="/" class="more">${icon('arrow','directional')} العودة إلى الموقع</a></div></main>`;
}

function overview() {
  const activity = demo.get('activity');
  const counts = [['pages','الصفحات'],['services','الخدمات'],['partners','الشركاء'],['news','الأخبار والفعاليات'],['messages','رسائل التواصل']].filter(([key]) => canOpen(key));
  return `<div class="stat-grid">${counts.map(([key,label]) => `<a href="/admin/${key}.html" class="stat"><span class="stat-icon">${icon(sections[key].icon)}</span><strong>${new Intl.NumberFormat('ar').format(demo.get(key).length)}</strong><span>${label}</span></a>`).join('')}</div><section class="admin-panel activity-panel"><h2>النشاط الأخير</h2>${activity.length ? `<ul class="activity">${activity.slice(0,8).map(item => `<li><span>${escape(item.label)}</span><time datetime="${escape(item.date)}">${dateLabel(item.date,'ar')}</time></li>`).join('')}</ul>` : '<p class="empty">لا توجد تغييرات بعد. تبدأ قائمة النشاط بالظهور بعد تعديل المحتوى أو استقبال رسالة تجريبية.</p>'}</section>`;
}

function rows() {
  const records = demo.get(page).filter(item => {
    const values = [recordTitle(item), item.title?.en, item.name, item.email, page === 'pages' ? pageNames[item.id] : ''];
    return values.some(value => String(value ?? '').toLowerCase().includes(search.toLowerCase())) && (filter === 'all' || [item.status,item.role].includes(filter));
  });
  return records.length ? records.map(item => {
    const key = escape(item.id);
    const summary = page === 'pages' ? pageNames[item.id] : item.email || item.title?.en || '';
    const detail = page === 'users' ? roles[item.role] : page === 'pages' ? 'صفحة ثابتة' : page === 'news' ? `${item.type === 'event' ? 'فعالية' : 'خبر'} · ${dateLabel(item.date,'ar')}` : page === 'messages' ? dateLabel(item.date,'ar') : '—';
    return `<tr><th scope="row"><div class="row-title">${safeImage(item.image) ? picture(item.image,'',96,'row-thumb') : `<span class="row-thumb row-symbol">${icon(section.icon)}</span>`}<div><strong>${escape(recordTitle(item))}</strong>${summary ? `<small>${escape(summary)}</small>` : ''}</div></div></th><td>${escape(detail)}</td><td>${item.status ? `<span class="pill ${escape(item.status)}">${statusText[item.status]}</span>` : '—'}</td><td><div class="row-actions"><button type="button" data-action="view" data-id="${key}">عرض</button>${section.fields ? `<button type="button" data-action="edit" data-id="${key}">تعديل</button>` : item.status === 'unread' ? `<button type="button" data-action="read" data-id="${key}">تحديد كمقروءة</button>` : ''}${canDelete ? `<button type="button" data-action="delete" data-id="${key}">حذف</button>` : ''}</div></td></tr>`;
  }).join('') : '<tr><td colspan="4"><p class="empty">لا توجد نتائج مطابقة.</p></td></tr>';
}

function list() {
  const choices = page === 'news' ? {draft:'مسودة',published:'منشور'} : page === 'messages' ? {unread:'غير مقروءة',read:'مقروءة'} : page === 'users' ? roles : null;
  const columns = page === 'users' ? 'الدور' : ['news','messages'].includes(page) ? 'التاريخ والتفاصيل' : 'التصنيف';
  return `<section class="admin-panel listing" aria-label="${section.title}"><div class="table-toolbar"><label class="search-box">${icon('search')}<input class="input" id="admin-search" type="search" placeholder="بحث في السجلات…" aria-label="بحث في السجلات" value="${escape(search)}"></label>${choices ? `<select class="input" id="admin-filter" aria-label="تصفية النتائج"><option value="all">عرض الكل</option>${Object.entries(choices).map(([key,label]) => `<option value="${key}"${filter === key ? ' selected' : ''}>${label}</option>`).join('')}</select>` : ''}</div><div class="table-scroll" tabindex="0" role="region" aria-label="جدول ${section.title}"><table><thead><tr><th scope="col">${page === 'messages' ? 'الموضوع' : 'العنوان / الاسم'}</th><th scope="col">${columns}</th><th scope="col">الحالة</th><th scope="col">الإجراءات</th></tr></thead><tbody id="table-body">${rows()}</tbody></table></div></section>${page === 'users' ? '<div class="permission-grid"><article class="admin-panel"><h2>مدير الموقع</h2><p>يدير الإعدادات والصفحات والخدمات والشركاء والأخبار والرسائل والمستخدمين والصلاحيات.</p></article><article class="admin-panel"><h2>محرّر المحتوى</h2><p>يعدّل الصفحات، ويضيف ويحرّر الخدمات والشركاء والأخبار. لا يمكنه حذف السجلات أو إدارة الإعدادات والرسائل والمستخدمين.</p></article></div>' : ''}`;
}

function input(key, label, kind, value, required = true, lang = '') {
  const common = `name="${key}" ${required ? 'required' : ''}${lang === 'en' || ['url','email','tel'].includes(kind) ? ' dir="ltr"' : ''}${lang ? ` lang="${lang}"` : ''}`;
  return `<label class="field"><span>${label}</span>${kind === 'textarea' ? `<textarea ${common} rows="4" maxlength="12000">${escape(value)}</textarea>` : `<input type="${kind}" ${common} ${kind === 'date' ? '' : 'maxlength="600"'} value="${escape(value)}">`}</label>`;
}

function renderFields(record) {
  return section.fields.map(([key,label,kind,choices]) => {
    const value = record[key] ?? '';
    if (kind.startsWith('localized')) {
      const type = kind === 'localizedArea' ? 'textarea' : 'text';
      return `<div class="field-grid">${input(`${key}.ar`,`${label} (العربية)`,type,value.ar ?? '',true,'ar')}${input(`${key}.en`,`${label} (English)`,type,value.en ?? '',true,'en')}</div>`;
    }
    if (kind === 'image') return `<fieldset class="media-field"><legend>${label}</legend>${value ? picture(value,'',340,'media-preview') : ''}${input(`${key}.url`,'رابط الصورة أو مسارها في الموقع','text',value.startsWith('data:') ? '' : value,false)}<label class="field"><span>رفع صورة للمعاينة (حتى 600 كيلوبايت)</span><input type="file" accept="image/png,image/jpeg,image/webp,image/gif" name="${key}.file"></label>${value ? `<label class="remove-media"><input name="${key}.remove" type="checkbox"> إزالة الصورة الحالية</label>` : ''}</fieldset>`;
    if (kind === 'select') return `<label class="field"><span>${label}</span><select name="${key}" required>${Object.entries(choices).map(([option,caption]) => `<option value="${option}"${option === value ? ' selected' : ''}>${caption}</option>`).join('')}</select></label>`;
    return input(key,label,kind,value,kind !== 'url');
  }).join('');
}

function editorForm(record, isSettings = false) {
  return `<form class="record-form" data-id="${escape(record.id ?? '')}">${renderFields(record)}<div class="form-actions"><button type="submit" class="button">حفظ التغييرات</button>${isSettings ? '' : '<button type="button" class="button button-outline" data-action="close">إلغاء</button>'}</div><p class="feedback error" role="status"></p></form>`;
}

function render() {
  if (page === 'login') { app.innerHTML = login(); return; }
  if (!Object.hasOwn(roles,role)) { location.replace('/admin/login.html'); return; }
  const settings = demo.get('settings');
  const allowed = canOpen(page);
  app.innerHTML = `<a class="skip" href="#admin-main">انتقل إلى المحتوى</a><div class="admin-shell"><aside class="sidebar" id="admin-sidebar">${brand(settings,'/admin/dashboard.html')}<p class="sidebar-label">مساحة الإدارة</p><nav aria-label="أقسام لوحة التحكم">${Object.entries(sections).filter(([key]) => canOpen(key)).map(([key,details]) => `<a href="/admin/${key}.html"${page === key ? ' aria-current="page"' : ''}>${icon(details.icon)}${details.title}</a>`).join('')}</nav><div class="sidebar-actions"><a href="/">${icon('globe')} عرض الموقع</a><button type="button" data-action="logout">${icon('exit')} خروج من المعاينة</button></div></aside><div class="admin-workspace"><header class="admin-bar"><button type="button" class="icon-button admin-toggle" aria-label="قائمة الإدارة" aria-controls="admin-sidebar" aria-expanded="false" data-action="sidebar">${icon('menu')}</button><span>لوحة تحكّم أثر</span><span class="role-pill">${roles[role]}</span></header><main id="admin-main" tabindex="-1" class="admin-main"><div class="admin-banner">معاينة واجهة فقط — التغييرات متاحة في هذا التبويب، ولا تُنشر على الموقع.</div><div class="admin-heading"><div><p class="eyebrow"><span></span> مساحة الإدارة</p><h1>${allowed ? section.title : 'هذا القسم غير متاح لهذا الدور'}</h1><p>${allowed ? section.description : 'أنت في معاينة محرّر المحتوى. يمكنك إدارة الصفحات والخدمات والشركاء والأخبار.'}</p></div>${canAdd ? `<button type="button" class="button" data-action="add">${icon('plus')} إضافة ${section.item}</button>` : ''}</div><p id="admin-feedback" class="feedback ${toastStyle}" role="status">${escape(toast)}</p>${!allowed ? '<a class="button" href="/admin/dashboard.html">العودة إلى الرئيسية</a>' : page === 'dashboard' ? overview() : page === 'settings' ? `<section class="admin-panel settings-panel"><h2>الهوية وبيانات التواصل</h2>${editorForm(settings,true)}</section>` : list()}</main></div></div><dialog class="admin-dialog" aria-labelledby="dialog-title"><div id="dialog-content"></div></dialog>`;
}

function showDialog(title, body, control) {
  const dialog = app.querySelector('dialog');
  openedBy = control;
  dialog.querySelector('#dialog-content').innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${title}</h2><button type="button" class="icon-button" data-action="close" aria-label="إغلاق">${icon('close')}</button></div>${body}`;
  dialog.addEventListener('close',() => openedBy?.focus(),{once:true});
  dialog.showModal();
}

function view(record) {
  if (page === 'messages') return `<dl class="detail-list"><dt>المرسل</dt><dd>${escape(record.name)}</dd><dt>البريد الإلكتروني</dt><dd dir="ltr">${escape(record.email)}</dd><dt>التاريخ</dt><dd>${dateLabel(record.date,'ar')}</dd><dt>الرسالة</dt><dd>${escape(record.message)}</dd></dl>${record.status === 'unread' ? `<button type="button" class="button" data-action="read" data-id="${escape(record.id)}">تحديد كمقروءة</button>` : ''}`;
  return `<dl class="detail-list">${section.fields.map(([key,label,kind,choices]) => {
    const value = record[key];
    return `<dt>${label}</dt><dd>${kind === 'image' ? value ? picture(value,'',440,'media-preview') : '—' : kind.startsWith('localized') ? `${escape(value?.ar)}<p dir="ltr" lang="en">${escape(value?.en)}</p>` : kind === 'date' ? dateLabel(value,'ar') : escape(choices?.[value] || value || '—')}</dd>`;
  }).join('')}</dl>`;
}

function saveList(records, message) {
  demo.set(page,records);
  demo.activity(message);
  notify(message);
  const dialog = app.querySelector('dialog');
  if (dialog.open) dialog.close();
  app.querySelector('#table-body').innerHTML = rows();
  app.querySelector('#admin-search').focus({preventScroll:true});
}

function syncMedia(id, fields, record) {
  const media = demo.get('media').filter(item => item.entity !== page || item.owner !== id);
  for (const [key,label,kind] of fields) {
    if (kind === 'image' && record[key]) media.push({id:`${page}:${id}:${key}`,entity:page,owner:id,field:key,label,source:record[key].startsWith('data:') ? 'upload' : 'url'});
  }
  try { demo.set('media',media); } catch {}
}

app.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const {action,id} = control.dataset;
  if (action === 'logout') {
    sessionStorage.removeItem(roleKey);
    location.assign('/admin/login.html');
    return;
  }
  if (action === 'sidebar') {
    const open = control.getAttribute('aria-expanded') === 'true';
    control.setAttribute('aria-expanded',String(!open));
    control.innerHTML = icon(open ? 'menu' : 'close');
    if (!open) app.querySelector('.sidebar nav a').focus();
    return;
  }
  if (action === 'close') { app.querySelector('dialog').close(); return; }
  if (!canOpen(page) || !['pages','services','partners','news','users','messages'].includes(page)) return;
  const records = demo.get(page);
  const record = records.find(item => item.id === id);
  if (action === 'add' && canAdd) showDialog(`إضافة ${section.item}`,editorForm({date:new Date().toISOString().slice(0,10)}),control);
  else if (action === 'edit' && record && section.fields) showDialog(`تعديل ${section.item}`,editorForm(record),control);
  else if (action === 'view' && record) showDialog(escape(recordTitle(record)),view(record),control);
  else if (action === 'delete' && record && canDelete) showDialog('تأكيد الحذف',`<p>هل تريد حذف «${escape(recordTitle(record))}» من هذه المعاينة؟</p><div class="form-actions"><button type="button" class="button button-outline" data-action="close">إلغاء</button><button type="button" class="button" data-action="confirm-delete" data-id="${escape(id)}">حذف السجل</button></div>`,control);
  else if (action === 'confirm-delete' && record && canDelete) {
    try { saveList(records.filter(item => item.id !== id),'حُذف السجل.'); syncMedia(id,[],{}); } catch { notify('تعذّر حذف السجل.','error'); }
  } else if (action === 'read' && record && page === 'messages' && role === 'admin') {
    try { saveList(records.map(item => item.id === id ? {...item,status:'read'} : item),'حُدّثت حالة الرسالة إلى مقروءة.'); } catch { notify('تعذّر تحديث الرسالة.','error'); }
  }
});

app.addEventListener('input', event => {
  if (event.target.id === 'admin-search') { search = event.target.value.trim(); app.querySelector('#table-body').innerHTML = rows(); }
});
app.addEventListener('change', event => {
  if (event.target.id === 'admin-filter') { filter = event.target.value; app.querySelector('#table-body').innerHTML = rows(); }
});
app.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || app.querySelector('dialog')?.open) return;
  const toggle = app.querySelector('.admin-toggle[aria-expanded="true"]');
  if (toggle) { toggle.click(); toggle.focus(); }
});

function fileData(file) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('تعذّرت قراءة الصورة.'));
    reader.readAsDataURL(file);
  });
}

async function updatedRecord(form, base) {
  const values = new FormData(form);
  const record = {...base};
  for (const [key,label,kind] of section.fields) {
    if (kind.startsWith('localized')) {
      record[key] = {ar:values.get(`${key}.ar`).trim(),en:values.get(`${key}.en`).trim()};
      if (!record[key].ar || !record[key].en) throw new Error(`أدخل ${label} باللغتين.`);
    } else if (kind === 'image') {
      const file = values.get(`${key}.file`);
      const address = values.get(`${key}.url`).trim();
      if (file.size) {
        if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 600 * 1024) throw new Error('اختر صورة بصيغة PNG أو JPG أو WebP أو GIF لا تتجاوز 600 كيلوبايت.');
        record[key] = await fileData(file);
      } else if (values.has(`${key}.remove`)) record[key] = '';
      else if (address) {
        if (!safeImage(address) || address.startsWith('data:')) throw new Error('استخدم رابط صورة يبدأ بـ https:// أو مساراً مثل /images/hero.webp.');
        record[key] = address;
      } else if (!base[key]?.startsWith('data:')) record[key] = '';
    } else {
      const value = values.get(key).trim();
      if (kind !== 'url' && !value) throw new Error(`أدخل ${label}.`);
      if (kind === 'url' && value && !safeLink(value)) throw new Error(`استخدم رابطاً يبدأ بـ https:// لحقل ${label}.`);
      record[key] = value;
    }
  }
  return record;
}

app.addEventListener('submit', async event => {
  const form = event.target;
  if (form.id === 'demo-login' && page === 'login') {
    event.preventDefault();
    const selected = new FormData(form).get('role');
    if (!Object.hasOwn(roles,selected)) return;
    try { sessionStorage.setItem(roleKey,selected); location.assign('/admin/dashboard.html'); }
    catch { form.querySelector('#login-error').textContent = 'المعاينة تتطلب السماح بتخزين بيانات التبويب في المتصفّح.'; }
    return;
  }
  if (!form.matches('.record-form')) return;
  event.preventDefault();
  if (!canOpen(page) || !section.fields) return;
  const submit = form.querySelector('[type="submit"]');
  const feedback = form.querySelector('.feedback');
  submit.disabled = true;
  feedback.textContent = '';
  try {
    if (page === 'settings') {
      const record = await updatedRecord(form,demo.get('settings'));
      demo.set('settings',record);
      syncMedia('site',section.fields,record);
      demo.activity('حُفظت إعدادات الموقع.');
      notify('حُفظت إعدادات الموقع في المعاينة.');
      render();
      app.querySelector('#admin-main').focus({preventScroll:true});
    } else {
      const records = demo.get(page);
      const base = records.find(item => item.id === form.dataset.id);
      if (!base && !canAdd) return;
      const record = await updatedRecord(form,base ?? {id:crypto.randomUUID()});
      if (page === 'users' && records.some(item => item.id !== record.id && item.email.toLowerCase() === record.email.toLowerCase())) throw new Error('هذا البريد الإلكتروني مُستخدم بالفعل في سجلات المعاينة.');
      saveList(base ? records.map(item => item.id === record.id ? record : item) : [record,...records],base ? 'حُفظت التغييرات.' : 'أُضيف السجل إلى المعاينة.');
      syncMedia(record.id,section.fields,record);
    }
  } catch (error) {
    feedback.textContent = error instanceof DOMException ? 'تعذّر الحفظ. تحقّق من إعدادات المتصفّح أو استخدم صورة أصغر.' : error.message;
  } finally { submit.disabled = false; }
});

render();
