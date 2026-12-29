(function () {
  var STRANDS = ['Banking & Finance', 'Economics', 'Accounting', 'E-commerce', 'The Business Environment', 'Administration & Management', 'Not sure yet'];
  var W = {
    en: {
      kicker: 'SkillBridge Business English · Contributors',
      title: 'Add a section to SkillBridge Business English',
      subtitle: 'A three-book Business English series for Arab learners. Write one or two pages in your field, in Arabic or English, and it is published under your name.',
      cta: 'Send your section', cta2: 'See sample pages',
      series_h: 'The series and where your section goes',
      series_p: 'Each book covers the same strands at a higher level, so learners meet every subject again as their English grows. Your section can go into any of the three books.',
      b1: 'Book One', b1_p: 'First steps in business English. Designed unit by unit.',
      b2: 'Book Two', b2_p: 'Everyday work in the strands, at a working level. In preparation.',
      b3: 'Book Three', b3_p: 'Professional practice and real cases. In preparation.',
      strands_h: 'The strands',
      strands: ['Banking & Finance', 'Economics', 'Accounting', 'E-commerce', 'The Business Environment', 'Administration & Management'],
      how_h: 'How your section appears',
      how: ['It sits inside the unit that matches your field, as a feature box with your name and title.', 'Your name is listed in the book’s Contributors section, with your photo if you choose.', 'You see the edited version and approve it before it is printed.'],
      samples_h: 'Sample pages from Book One',
      samples_p: 'Swipe through six pages. Tap a page to open it full size.',
      pages: ['Book One cover', 'A welcome to contributors', 'Unit 4 opening page', 'A reading page from Unit 4', 'How a specialist’s section looks', 'The three books'],
      pdf: 'Download the six pages as a PDF (2 MB)',
      steps_h: 'How it works',
      steps: ['<b>Choose the book and strand</b> that fit your field, or leave the choice to us.', '<b>Write one or two pages</b> in Arabic or English, and paste them or upload a file.', '<b>We translate and adapt it</b> to the book’s level, then send it back for your approval.', '<b>It is published</b> in the book, with your name in the Contributors section.'],
      form_h: 'Send your section',
      form_p: 'We only ask for what appears in the book, and one way to reach you.',
      f_name: 'Your name, as it should appear *', h_name: 'For example: Khalid Al-Mansouri',
      f_atitle: 'Title, as it should appear', h_atitle: 'For example: Dr. or Prof.',
      f_field: 'Field of specialty *', h_field: 'For example: Islamic banking, international trade.',
      f_inst: 'University or institution (optional)', h_inst: 'Only if you want it shown with your name.',
      f_book: 'Which book? *', books: [['1', 'Book One · \u2066A2+\u2069'], ['2', 'Book Two · \u2066B1\u2069'], ['3', 'Book Three · \u2066B2\u2069'], ['any', 'Any book, you decide']],
      f_strand: 'Strand *', h_strand: 'The subject area your section belongs to.',
      strand_labels: ['Banking & Finance', 'Economics', 'Accounting', 'E-commerce', 'The Business Environment', 'Administration & Management', 'Not sure yet'],
      f_stitle: 'Title of your section (optional)',
      f_body: 'Your section', h_body: 'Paste your text here, in Arabic or English.',
      or: 'or',
      f_file: 'Upload a file', h_file: 'PDF or Word, up to 10 MB.',
      f_credit: 'How should we credit you? *', credits: [['name', 'Name only'], ['name_photo', 'Name with photo']],
      f_photo: 'Your photo *', h_photo: 'JPG, PNG or WebP, up to 3 MB.',
      f_contact: 'Email or WhatsApp number *', h_contact: 'One way to reach you about your section. It is never published.',
      consent: 'This section is my own work. SkillBridge International may edit and translate it for the book’s level and publish it in SkillBridge Business English under my name (and photo, if I chose it). I approve the final version before it is printed. I keep the copyright; SkillBridge publishes it first, and after two years I may republish it elsewhere, crediting the book. Sending it does not guarantee that it will be used.',
      send: 'Send my section', sending: 'Sending…',
      privacy: 'Your contact detail is used only to reach you about your section and is not shared.',
      e_missing: 'Please fill in the fields marked *.', e_contact: 'Please enter a valid email address or WhatsApp number.',
      e_none: 'Please paste your section or upload a file.', e_long: 'The text is too long. Please upload it as a file instead.',
      e_consent: 'Please tick the consent statement.', e_photo_needed: 'Please add your photo, or choose name only.',
      e_photo: 'The photo must be a JPG, PNG or WebP file under 3 MB.', e_file: 'The file must be a PDF or Word file under 10 MB.',
      e_upload: 'The file could not be uploaded. Please try again.',
      e_too_many: 'We have already received three sections from you today. Please try again tomorrow.', e_busy: 'Please try again in a few minutes.',
      e_generic: 'Something went wrong. Please try again, or contact us on WhatsApp.',
      done_h: 'Thank you for your section', done_p: 'We have received it safely. We will contact you once it has been translated and adapted, so you can approve it.', done_code: 'Your reference code'
    },
    ar: {
      kicker: 'SkillBridge Business English · المساهمون',
      title: 'أضِف قسمًا إلى سلسلة SkillBridge Business English',
      subtitle: 'سلسلة من ثلاثة كتب في الإنجليزية للأعمال موجّهة للمتعلّم العربي. اكتب صفحة أو صفحتين في تخصصك، بالعربية أو بالإنجليزية، وتُنشر باسمك.',
      cta: 'أرسل قسمك', cta2: 'شاهد صفحات من الكتاب',
      series_h: 'السلسلة وأين يوضع قسمك',
      series_p: 'يتناول كل كتاب المحاور نفسها بمستوى أعلى، فيعود المتعلّم إلى كل موضوع كلما تقدّمت لغته. ويمكن أن يدخل قسمك في أيٍّ من الكتب الثلاثة.',
      b1: 'الكتاب الأول', b1_p: 'الخطوات الأولى في إنجليزية الأعمال. صُمّم وحدةً وحدة.',
      b2: 'الكتاب الثاني', b2_p: 'العمل اليومي في المحاور بمستوى متوسط. قيد الإعداد.',
      b3: 'الكتاب الثالث', b3_p: 'الممارسة المهنية وحالات حقيقية. قيد الإعداد.',
      strands_h: 'المحاور',
      strands: ['الصيرفة والتمويل', 'الاقتصاد', 'المحاسبة', 'التجارة الإلكترونية', 'بيئة الأعمال', 'الإدارة'],
      how_h: 'كيف يظهر قسمك',
      how: ['يوضع داخل الوحدة التي تناسب تخصصك، في إطار خاص يحمل اسمك ولقبك.', 'يُذكر اسمك في قسم المساهمين بالكتاب، مع صورتك إن رغبت.', 'تطّلع على النسخة المحرّرة وتوافق عليها قبل الطباعة.'],
      samples_h: 'صفحات من الكتاب الأول',
      samples_p: 'مرّر بين ست صفحات، واضغط على أي صفحة لفتحها بحجمها الكامل.',
      pages: ['غلاف الكتاب الأول', 'كلمة ترحيب بالمساهمين', 'الصفحة الأولى من الوحدة 4', 'صفحة قراءة من الوحدة 4', 'كيف يبدو قسم المختص', 'الكتب الثلاثة'],
      pdf: 'تحميل الصفحات الست بصيغة PDF (2 ميغابايت)',
      steps_h: 'كيف تسير العملية',
      steps: ['<b>اختر الكتاب والمحور</b> المناسبين لتخصصك، أو اترك الاختيار لنا.', '<b>اكتب صفحة أو صفحتين</b> بالعربية أو بالإنجليزية، والصقها أو ارفعها في ملف.', '<b>نترجمه ونكيّفه</b> مع مستوى الكتاب، ثم نعيده إليك لتوافق عليه.', '<b>يُنشر في الكتاب</b> واسمك في قسم المساهمين.'],
      form_h: 'أرسل قسمك',
      form_p: 'لا نطلب إلا ما يظهر في الكتاب، ووسيلة واحدة للتواصل معك.',
      f_name: 'اسمك كما تريده أن يظهر *', h_name: 'مثلًا: خالد المنصوري',
      f_atitle: 'اللقب كما تريده أن يظهر', h_atitle: 'مثلًا: د. أو أ.د.',
      f_field: 'التخصص *', h_field: 'مثلًا: الصيرفة الإسلامية، التجارة الدولية.',
      f_inst: 'الجامعة أو المؤسسة (اختياري)', h_inst: 'فقط إن رغبت في ظهورها مع اسمك.',
      f_book: 'أي كتاب؟ *', books: [['1', 'الكتاب الأول · \u2066A2+\u2069'], ['2', 'الكتاب الثاني · \u2066B1\u2069'], ['3', 'الكتاب الثالث · \u2066B2\u2069'], ['any', 'أي كتاب، والاختيار لكم']],
      f_strand: 'المحور *', h_strand: 'المجال الذي ينتمي إليه قسمك.',
      strand_labels: ['الصيرفة والتمويل', 'الاقتصاد', 'المحاسبة', 'التجارة الإلكترونية', 'بيئة الأعمال', 'الإدارة', 'لم أحدّد بعد'],
      f_stitle: 'عنوان قسمك (اختياري)',
      f_body: 'قسمك', h_body: 'الصق النص هنا، بالعربية أو بالإنجليزية.',
      or: 'أو',
      f_file: 'ارفع ملفًا', h_file: 'PDF أو Word، حتى 10 ميغابايت.',
      f_credit: 'كيف تريد أن يُذكر اسمك؟ *', credits: [['name', 'الاسم فقط'], ['name_photo', 'الاسم مع الصورة']],
      f_photo: 'صورتك *', h_photo: 'JPG أو PNG أو WebP، حتى 3 ميغابايت.',
      f_contact: 'البريد الإلكتروني أو رقم واتساب *', h_contact: 'وسيلة واحدة للتواصل معك بشأن قسمك، ولا تُنشر.',
      consent: 'هذا القسم من عملي. ويحق لـ SkillBridge International تحريره وترجمته بما يناسب مستوى الكتاب ونشره في سلسلة SkillBridge Business English باسمي (ومع صورتي إن اخترت ذلك)، على أن أوافق على الصيغة النهائية قبل الطباعة. وأحتفظ بحقوق التأليف؛ فتنشره SkillBridge أولًا، ويحق لي بعد سنتين إعادة نشره في مكان آخر مع الإشارة إلى الكتاب. وأفهم أن الإرسال لا يضمن استخدامه.',
      send: 'أرسل قسمي', sending: 'جارٍ الإرسال…',
      privacy: 'تُستخدم وسيلة التواصل للتواصل معك بشأن قسمك فقط، ولا تُشارك مع أحد.',
      e_missing: 'يرجى تعبئة الحقول المعلّمة بـ *.', e_contact: 'يرجى كتابة بريد إلكتروني أو رقم واتساب صحيح.',
      e_none: 'يرجى لصق قسمك أو رفع ملف.', e_long: 'النص طويل جدًا، يرجى رفعه في ملف.',
      e_consent: 'يرجى التأشير على بند الموافقة.', e_photo_needed: 'يرجى إضافة صورتك، أو اختيار الاسم فقط.',
      e_photo: 'يجب أن تكون الصورة بصيغة JPG أو PNG أو WebP وأقل من 3 ميغابايت.', e_file: 'يجب أن يكون الملف PDF أو Word وأقل من 10 ميغابايت.',
      e_upload: 'تعذّر رفع الملف، يرجى المحاولة مرة أخرى.',
      e_too_many: 'وصلتنا منك اليوم ثلاثة أقسام، يرجى المحاولة غدًا.', e_busy: 'يرجى المحاولة بعد دقائق.',
      e_generic: 'حدث خطأ. حاول مرة أخرى أو تواصل معنا عبر واتساب.',
      done_h: 'شكرًا لك على قسمك', done_p: 'وصلنا قسمك بأمان، وسنتواصل معك بعد ترجمته وتكييفه لتوافق عليه.', done_code: 'رمزك المرجعي'
    }
  };
  var L = SB.lang === 'ar' ? 'ar' : 'en', w = W[L];
  function k(key) { return w[key] !== undefined ? w[key] : W.en[key]; }
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  document.title = k('title') + ' · SkillBridge International';
  document.querySelectorAll('[data-k]').forEach(function (n) { n.textContent = k(n.getAttribute('data-k')); });

  k('strands').forEach(function (s) { $('strands').appendChild(el('span', null, s)); });
  k('how').forEach(function (s, i) { var li = el('li', null, s); li.insertBefore(el('i', null, String(i + 1)), li.firstChild); $('how').appendChild(li); });
  k('steps').forEach(function (s) { var li = el('li'); li.innerHTML = s; $('steps').appendChild(li); });
  k('pages').forEach(function (cap, i) {
    var f = el('figure'), a = el('a'), img = el('img');
    a.href = 'assets/be-sample/p-' + (i + 1) + '.jpg'; a.target = '_blank'; a.rel = 'noopener';
    img.src = a.href; img.alt = cap; img.width = 1100; img.height = 1556; img.loading = i < 2 ? 'eager' : 'lazy';
    a.appendChild(img); f.appendChild(a); f.appendChild(el('figcaption', null, (i + 1) + ' · ' + cap)); $('strip').appendChild(f);
  });

  function radios(id, items) {
    items.forEach(function (it) {
      var l = el('label'), i = el('input'); i.type = 'radio'; i.name = id; i.value = it[0];
      l.appendChild(i); l.appendChild(document.createTextNode(it[1])); $(id).appendChild(l);
    });
  }
  radios('book', k('books')); radios('credit', k('credits'));
  $('strand').appendChild(new Option('', ''));
  k('strand_labels').forEach(function (lab, i) { $('strand').appendChild(new Option(lab, STRANDS[i])); });
  document.querySelectorAll('input[name=credit]').forEach(function (r) { r.addEventListener('change', function () { $('photo_box').hidden = r.value !== 'name_photo' || !r.checked; }); });

  var DRAFT = ['name', 'academic_title', 'field', 'institution', 'section_title', 'body', 'contact'];
  try { var old = JSON.parse(localStorage.getItem('sbe_draft2') || 'null'); if (old) DRAFT.forEach(function (id) { if (old[id] && !$(id).value) $(id).value = old[id]; }); } catch (e) {}
  var tmr; DRAFT.forEach(function (id) { $(id).addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(function () { try { var d = {}; DRAFT.forEach(function (x) { d[x] = $(x).value; }); localStorage.setItem('sbe_draft2', JSON.stringify(d)); } catch (e) {} }, 800); }); });

  SB.mount('');

  function v(id) { return $(id).value.trim(); }
  function picked(name) { var i = document.querySelector('input[name=' + name + ']:checked'); return i ? i.value : ''; }
  function uuid() { return (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); })); }
  var DOCS = { pdf: 1, doc: 1, docx: 1, odt: 1, txt: 1, rtf: 1 };

  $('cf').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('err'); err.textContent = '';
    var credit = picked('credit'), book = picked('book');
    if (v('name').length < 2 || v('field').length < 2 || !v('strand') || !book || !credit || !v('contact')) { err.textContent = k('e_missing'); return; }
    var c = v('contact');
    if (c.indexOf('@') > -1 ? !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c) : !/^\+?[0-9][0-9 ()-]{6,24}$/.test(c)) { err.textContent = k('e_contact'); $('contact').focus(); return; }
    var doc = $('file').files[0], dext = null;
    if (doc) { dext = (doc.name.split('.').pop() || '').toLowerCase(); if (!DOCS[dext] || doc.size > 10485760) { err.textContent = k('e_file'); return; } }
    if (!v('body') && !doc) { err.textContent = k('e_none'); $('body').focus(); return; }
    if (v('body').length > 30000) { err.textContent = k('e_long'); return; }
    var ph = $('photo').files[0], pext = null;
    if (credit === 'name_photo') {
      if (!ph) { err.textContent = k('e_photo_needed'); return; }
      pext = ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' })[ph.type];
      if (!pext || ph.size > 3145728) { err.textContent = k('e_photo'); return; }
    }
    if (!$('consent').checked) { err.textContent = k('e_consent'); return; }
    var b = $('send'); b.disabled = true; b.textContent = k('sending');
    var upDoc = doc ? SB.upload('contributor-files', 'inbox/' + uuid() + '.' + dext, doc) : Promise.resolve(null);
    var upPh = credit === 'name_photo' ? SB.upload('contributor-photos', 'inbox/' + uuid() + '.' + pext, ph) : Promise.resolve(null);
    Promise.all([upDoc, upPh]).then(function (paths) {
      var p = { file_path: paths[0], photo_path: paths[1], website: $('website').value, lang: L, book: book, credit: credit, strand: v('strand'), consent: true };
      ['name', 'academic_title', 'field', 'institution', 'section_title', 'body', 'contact'].forEach(function (id) { p[id] = v(id); });
      return SB.rpc('submit_be_contribution', { p: p });
    }, function () { throw new Error('upload'); }).then(function (r) {
      try { localStorage.removeItem('sbe_draft2'); } catch (e) {}
      var box = $('formbox'); box.innerHTML = '';
      var d = el('div', 'cb-done');
      d.innerHTML = '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#e8a13a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 5c15 0 27 11 27 26S47 59 31 59 5 46 6 31 17 4 33 6"/><path d="M19 33c4 3 7 6 9 10 6-11 12-18 19-23"/></svg>';
      var p2 = el('p', null, k('done_code') + ': '); p2.appendChild(el('span', 'code', r.code));
      d.appendChild(el('h3', null, k('done_h'))); d.appendChild(p2); d.appendChild(el('p', null, k('done_p')));
      box.appendChild(d); box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function (x) {
      var m = String(x && x.message || '');
      var key = m === 'upload' ? 'e_upload' : ({ missing: 'e_missing', contact: 'e_contact', no_contribution: 'e_none', too_long: 'e_long', consent: 'e_consent', photo_needed: 'e_photo_needed', too_many: 'e_too_many', busy: 'e_busy' })[m] || 'e_generic';
      err.textContent = k(key); b.disabled = false; b.textContent = k('send');
    });
  });
})();
