const title = ['title','العنوان','localized'];
const description = ['description','الوصف المختصر','localizedArea'];
const image = ['image','الصورة','image'];

export const sections = {
  dashboard:{ title:'الرئيسية', icon:'home', description:'تابع محتوى موقع أثر وما جرى في هذه المعاينة.' },
  pages:{ title:'الصفحات والمحتوى', item:'صفحة', icon:'page', description:'حدّث عناوين الصفحات العامة ونصوصها وصورها باللغتين.', fields:[title,description,image] },
  services:{ title:'إدارة الخدمات', item:'خدمة', icon:'services', description:'أدر الخدمات الإبداعية المعروضة في موقع أثر.', fields:[title,description,['body','التفاصيل','localizedArea'],image] },
  partners:{ title:'إدارة الشركاء', item:'شريك', icon:'partners', description:'حدّث أسماء الشركاء وتعريفاتهم وشعاراتهم.', fields:[['title','اسم الشريك','localized'],description,['image','شعار الشريك','image']] },
  news:{ title:'إدارة الأخبار', item:'خبر أو فعالية', icon:'news', description:'اكتب المقالات وأضف الفعاليات وحدّد تاريخ النشر وحالته.',
    fields:[title,description,['body','محتوى المقال','localizedArea'],['type','النوع','select',{news:'خبر',event:'فعالية'}],['status','حالة النشر','select',{draft:'مسودة',published:'منشور'}],['date','تاريخ النشر','date'],['image','صورة الغلاف','image']] },
  messages:{ title:'رسائل التواصل', item:'رسالة', icon:'mail', description:'اطّلع على الرسائل التجريبية الواردة من نموذج التواصل في هذا التبويب.' },
  users:{ title:'المستخدمون والصلاحيات', item:'مستخدم', icon:'partners', description:'اعرض الأدوار وعدّل سجلات المستخدمين التجريبية. لا تنشئ هذه السجلات حسابات دخول حقيقية.',
    fields:[['name','الاسم','text'],['email','البريد الإلكتروني','email'],['role','الدور','select',{editor:'محرّر محتوى',admin:'مدير الموقع'}]] },
  settings:{ title:'إعدادات الموقع', icon:'settings', description:'حدّث هوية أثر وبيانات الشركة وطرق التواصل التي تظهر في الموقع العام.',
    fields:[['name','اسم الموقع','localized'],['bio','نبذة عن الشركة','localizedArea'],['location','الموقع الجغرافي','localized'],['email','البريد الإلكتروني','email'],['phone','رقم الهاتف','tel'],['instagram','رابط إنستغرام','url'],['linkedin','رابط لينكدإن','url'],['logo','شعار الموقع','image']] },
};

export const editorSections = ['dashboard','pages','services','partners','news'];
export const roles = { admin:'مدير الموقع', editor:'محرّر المحتوى' };
export const pageNames = {index:'الصفحة الرئيسية',about:'عن أثر',services:'الخدمات',partners:'الشركاء',news:'الأخبار والفعاليات',contact:'التواصل والدعم'};
