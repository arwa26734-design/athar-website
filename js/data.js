export const text = (ar, en) => ({ ar, en });
const img = (name) => `/images/${name}.webp`;

export const pages = [
  { id:'index', title:text('للفن حياة أخرى','Art lives beyond the frame'), description:text('نحوّل الفن والتصوير والحكايات الثقافية إلى تجارب ومنتجات فنية تُقتنى وتبقى.','We turn art, photography, and cultural stories into experiences and objects worth keeping.'), image:img('hero') },
  { id:'about', title:text('حكايتنا مع الأثر','Our story'), description:text('أثر شركة إبداعية تنطلق من الثقافة والفن لتصنع تجارب ومنتجات تحمل معنى، وتقرّب الفن من تفاصيل الحياة اليومية.','ATHAR is a creative company making meaningful experiences and objects that bring art into everyday life.'), image:img('studio') },
  { id:'services', title:text('الخدمات الإبداعية','Creative services'), description:text('من الفكرة الأولى إلى القطعة الأخيرة، نعمل معكم لنمنح الفن والثقافة شكلاً جديداً.','From the first idea to the finishing touch, we give art and culture a new form.'), image:img('textile') },
  { id:'partners', title:text('شركاء الأثر','Our partners'), description:text('نتعاون مع جهات تشاركنا الإيمان بأن الثقافة تنمو حين نتبادل الخبرة ونصنع معاً.','We work with organisations that believe culture grows when we share knowledge and make things together.'), image:'' },
  { id:'news', title:text('الأخبار والفعاليات','News & events'), description:text('إصدارات جديدة، ولقاءات، ومشاهد من كواليس العمل في أثر.','New releases, gatherings, and a look behind the scenes at ATHAR.'), image:img('photo') },
  { id:'contact', title:text('التواصل والدعم','Contact & support'), description:text('لديك فكرة، أو استفسار، أو مشروع تودّ أن نتعاون فيه؟ يسعدنا أن نسمع منك.','Have an idea, a question, or a project to share? We’d love to hear from you.'), image:'' },
];

export const services = [
  { id:'experiences', title:text('التجارب الفنية','Artistic experiences'), description:text('نصمّم معارض وتركيبات فنية تدعو الجمهور إلى المشاركة والاكتشاف.','We design exhibitions and installations that invite audiences to take part and discover something new.'), body:text('نطوّر الفكرة معكم، ونصوغ رحلة الزائر، ونختار المواد وطرق العرض التي تخدم العمل والمكان.','We develop the concept with you, map the visitor journey, and choose materials and display methods that suit the work and the space.'), image:img('textile') },
  { id:'storytelling', title:text('الحكايات الثقافية','Cultural storytelling'), description:text('نبحث في الذاكرة المحلية ونروي حكاياتها بوسائط بصرية معاصرة.','We explore local memory and tell its stories through contemporary visual media.'), body:text('نجمع الشهادات والمواد الأرشيفية، ثم نحوّلها إلى سرد بصري يصلح للنشر أو العرض أو التوثيق.','We gather oral histories and archival material and shape them into visual narratives for publication, exhibition, or documentation.'), image:img('studio') },
  { id:'photography', title:text('التصوير الفوتوغرافي','Photography'), description:text('نلتقط تفاصيل الأمكنة والأعمال ونوثّقها بأسلوب يوصل إحساسها.','We photograph places and artworks with attention to the details that give them character.'), body:text('تشمل الخدمة التصوير التحريري، وتوثيق الفعاليات والمعارض، وإعداد صور المنتجات للنشر والطباعة.','We offer editorial photography, exhibition and event documentation, and product imagery for print and digital publishing.'), image:img('photo') },
  { id:'editions', title:text('المنتجات الفنية','Art editions'), description:text('نطوّر مطبوعات وإصدارات محدودة وقطعاً فنية يمكن اقتناؤها.','We develop prints, limited editions, and art objects to collect and live with.'), body:text('نعمل مع الفنانين والحرفيين على التصميم والنماذج الأولية واختيار الخامات والتغليف.','We work with artists and makers on design, prototyping, materials, and packaging.'), image:img('objects') },
  { id:'projects', title:text('المشاريع الثقافية الإبداعية','Creative cultural projects'), description:text('نرافق المؤسسات في تطوير مشاريع ثقافية تستجيب لمكانها وجمهورها.','We help institutions develop cultural projects that respond to their place and audience.'), body:text('من البحث ووضع التصوّر إلى تخطيط البرنامج وإخراج المواد البصرية، نشارككم العمل في كل مرحلة.','From research and concept development to programming and visual direction, we work with you at each stage.'), image:img('hero') },
];

export const partners = [
  { id:'roaa', title:text('رُؤى للفنون','Roaa Arts'), description:text('مساحة للمعارض والممارسات الفنية المعاصرة.','A space for exhibitions and contemporary artistic practice.'), mark:'✳', image:'' },
  { id:'mihrab', title:text('استوديو مدار','Madar Studio'), description:text('استوديو يعنى بالتصميم البصري والسرد الثقافي.','A studio focused on visual design and cultural storytelling.'), mark:'◈', image:'' },
  { id:'archive', title:text('أرشيف المكان','Place Archive'), description:text('مبادرة توثّق الذاكرة البصرية للأماكن.','An initiative documenting the visual memory of places.'), mark:'◎', image:'' },
  { id:'loom', title:text('نسيج للحِرف','Naseej Craft'), description:text('مجتمع من الصنّاع يستكشف إمكانات الحرفة المعاصرة.','A community of makers exploring contemporary craft.'), mark:'▧', image:'' },
];

export const news = [
  { id:'threads', type:'news', date:'2026-10-18', status:'published', image:img('studio'), title:text('ما يرويه النسيج','What textiles can tell us'), description:text('قراءة في العمل مع القماش بوصفه مادةً تحمل ذاكرة المكان.','A reflection on working with fabric as a material that holds the memory of place.'), body:text('يبدأ العمل بملامسة الخامة: كيف تستجيب للضوء، وكيف تتغيّر مع الحركة، وما الذي تتركه في ذاكرة من يراها. في هذا المشروع استكشفنا كيف يمكن لطبقات قليلة من القماش أن تعيد تعريف فضاء كامل.\n\nتكشف الصور من الاستوديو عن الاختبارات الأولى، من درجات الصبغة إلى طريقة تعليق كل قطعة وعلاقتها بالفراغ المحيط بها.','The work begins with the material: how it responds to light, changes with movement, and stays with those who see it. In this project we explored how a few layers of cloth can redefine an entire space.\n\nPhotographs from the studio reveal the first tests, from the shades of dye to the way each piece hangs and relates to the space around it.') },
  { id:'seeing', type:'event', date:'2026-09-24', status:'published', image:img('photo'), title:text('ورشة: النظر من جديد','Workshop: learning to look again'), description:text('لقاء عملي حول التصوير والتفاصيل التي قد تفوتنا في الأماكن المألوفة.','A practical gathering on photography and the details we overlook in familiar places.'), body:text('بدأت الورشة بجولة قصيرة يُصوّر فيها المشاركون الظلال والخطوط والتفاصيل المعمارية. ثم عدنا إلى الاستوديو لمراجعة الصور ومناقشة أثر اختيار المسافة وزاوية الالتقاط على الحكاية.\n\nاختتم اللقاء باختيار صورة لكل مشارك وتأمّل ما لم يكن يلاحظه في المكان من قبل.','The workshop opened with a short walk to photograph shadows, lines, and architectural details. Back in the studio, we reviewed the images and discussed how distance and viewpoint shape a story.\n\nEach participant chose an image and reflected on what they had never noticed about the place before.') },
  { id:'objects', type:'news', date:'2026-08-12', status:'published', image:img('objects'), title:text('إصدارات تُقتنى','Objects to live with'), description:text('نظرة إلى مجموعة صغيرة من القطع التي تجمع بين الحرفة والتصميم.','A look at a small collection of pieces that bring craft and design together.'), body:text('طوّرنا هذه المجموعة بالتعاون مع صُنّاع يعملون على الخزف يدوياً. تركنا أثر اليد والاختلافات بين القطع ظاهرة، فهذه التفاصيل هي التي تمنح كل قطعة شخصيتها.\n\nصُمّمت المجموعة لتعيش مع مقتنيها، لا لتبقى خلف الزجاج.','We developed this collection with makers who work in clay by hand. We kept the marks and differences visible because those details give each piece its character.\n\nThe pieces are designed to live with their owners, not to stay behind glass.') },
];

export const settings = {
  name:text('أثر','ATHAR'),
  bio:text('شركة إبداعية تعمل عند تقاطع الفن والثقافة، وتقدّم تجارب ومنتجات تجعل الفن أقرب إلى الحياة.','A creative company working at the intersection of art and culture, creating experiences and objects that bring art closer to everyday life.'),
  location:text('الرياض، المملكة العربية السعودية','Riyadh, Saudi Arabia'),
  email:'hello@athar.example', phone:'+966 00 000 0000', logo:'', instagram:'', linkedin:'',
};

export const studioImage = img('studio');

export const samples = {
  pages, services, partners, news, settings, media:[], activity:[],
  messages:[{id:'sample-message',name:'نورة العتيبي',email:'noura@example.com',subject:'استفسار عن التعاون',message:'مرحباً بفريق أثر، أرغب في التعرّف على خدماتكم لتطوير تجربة فنية في معرضنا القادم.',date:'2026-10-19T09:00:00Z',status:'unread'}],
  users:[{id:'sample-admin',name:'مدير الموقع',email:'admin@example.com',role:'admin'},{id:'sample-editor',name:'محرّر المحتوى',email:'editor@example.com',role:'editor'}],
};
