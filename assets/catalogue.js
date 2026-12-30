/* SkillBridge: courses page, course pages and registration form.
   Everything about a course (name, price, sub-levels, open or not) comes from one list, the public_catalogue view. */
(function () {
  'use strict';
  var S = window.SB, el = S.el, ar = S.lang === 'ar', NS = 'http://www.w3.org/2000/svg';
  var TX = ar ? {
    courses: 'الدورات', home: 'الرئيسية', h1: 'المستويات والدورات والأسعار', langs: { en: 'الإنجليزية', it: 'الإيطالية' }, pickLang: 'اختر اللغة', lx: { en: { map: 'برنامج الإنجليزية للكبار', f1: 'خمسة أسابيع من الإنجليزية', check: 'مرحبًا، أرغب في تحديد مستواي في اللغة الإنجليزية مجانًا.', above: 'مرحبًا، أبحث عن دورة إنجليزية في مستوى C1 أو C2.' }, it: { map: 'برنامج الإيطالية للكبار', f1: 'خمسة أسابيع من الإيطالية', check: 'مرحبًا، أرغب في تحديد مستواي في اللغة الإيطالية مجانًا.', above: 'مرحبًا، أبحث عن دورة إيطالية في مستوى C1 أو C2.' } },
    opt: { local: 'الدورة المحلية', foreign: 'الدورة الدولية' }, optT: { local: 'مع معلّم محلي', foreign: 'مع معلّم إيطالي، لغته الأم الإيطالية' }, optS: { local: 'محلية', foreign: 'دولية' }, choose: 'اختر دورتك', teacher: 'المعلّم', itMap: 'كل قوس يمثّل مستوى فرعيًا مدته 5 أسابيع. المستويات نفسها متاحة في دورتين: دورة محلية مع معلّم محلي ورسومها بالدينار، ودورة دولية مع معلّم إيطالي ورسومها بالدولار.', itHome: 'الإيطالية: المستويات نفسها، مع معلّم محلي أو معلّم إيطالي', each: 'لكل مستوى فرعي', cur: { LYD: 'الرسوم بالدينار', USD: 'الرسوم بالدولار', EUR: 'الرسوم باليورو' },
    intro: 'كل مستوى رئيسي يتفرع إلى مستويات فرعية، مدة كل منها 5 أسابيع. اضغط أي دائرة لتعرف محتواها وسعرها. أما نقطة بدايتك فيحددها المعلّم.',
    check: 'اطلب تحديد مستواك مجانًا', checkP: 'عبر واتساب. يخبرك المعلّم بالمستوى الفرعي الذي تبدأ منه.', browse: 'تصفّح المستويات',
    shut: 'غير مفتوح الآن', noneHere: 'لا توجد دورة في هذا المستوى الآن. أخبرنا بهدفك وسنرد عليك عبر واتساب.', all: 'رجوع إلى كل المستويات', more: 'كل تفاصيل المستوى',
    soon: 'يفتح قريبًا. سجّل اهتمامك وسنخبرك بموعد أول مجموعة.', soonS: 'يفتح قريبًا', soonC: 'تفتح قريبًا', life: 'في حياتك اليومية:', work: 'في العمل:', interest: 'سجّل اهتمامك', draft: '[نص أولي: محتوى الإيطالية ورسومها بانتظار الاعتماد]',
    otherH: 'دورات أخرى', above: 'تحتاج مستوى C1 أو C2؟', aboveP: 'لا توجد دورة مفتوحة في هذين المستويين الآن. أخبرنا بهدفك.', tell: 'راسلنا',
    who: 'المتعلّم', tongue: 'اللغة', fmt: 'طريقة الدراسة', any: 'الكل', adult: 'كبار', child: 'أطفال', en: 'الإنجليزية', it: 'الإيطالية', group: 'مجموعة', one: 'فردي',
    ask: 'الرسوم عند الطلب', f1p: 'مستوى فرعي واحد: حصة مباشرة مدتها ساعتان مع استراحة قصيرة، 4 أيام في الأسبوع، ضمن مجموعة من طالبين إلى 5 طلاب، مع ساعتي تدريب في الأسبوع يحددهما معلّمك ويراجعهما. يمكنك الدفع على دفعتين.', f1s: 'خمسة أسابيع، في كل أسبوع 4 حصص، مدة كل حصة ساعتان',
   
    startH: 'كيف تبدأ', s1: 'الإنجليزية أو الإيطالية للكبار: ابدأ بتحديد مستواك', s1p: 'راسلنا عبر واتساب، ويخبرك المعلّم بالمستوى الفرعي الذي تبدأ منه، مجانًا.', s2: 'المحادثة أو الإنجليزية للأطفال: سجّل مباشرة', s2p: 'اختر الدورة في نموذج التسجيل وسنتواصل معك.', s3: 'اسألنا عبر واتساب', s3p: 'مكالمات وواتساب:',
    register: 'سجّل في هذه الدورة', askWa: 'اسأل عبر واتساب', whole: 'للمستوى كاملًا', For: 'لمن', Group: 'المجموعة', Classes: 'الحصص', Practice: 'التدريب', Length: 'المدة', Start: 'موعد البدء', Cert: 'الشهادة',
    adults: 'الكبار', kids: 'الأطفال', group35: 'من طالبين إلى 5 طلاب، مباشرة عبر الإنترنت', groupOn: 'مجموعة، عبر الإنترنت', oneOn: 'فردي مع المعلّم، عبر الإنترنت', practice: 'ساعتان في الأسبوع، يحددهما معلّمك ويراجعهما', length: '5 أسابيع لكل مستوى فرعي', next: 'لا توجد مجموعة مفتوحة الآن. نضعك في أقرب مجموعة.', agree: 'نتواصل معك للاتفاق على موعد البدء.', certFull: 'للمستوى الكامل، برقم مرجعي يمكن التحقق منه', certAtt: 'إفادة حضور',
    subsH: { 2: 'المستويان الفرعيان', 3: 'المستويات الفرعية الثلاثة' }, doH: 'ما ستتمكن من فعله', joinH: 'كيف تنضم', j1: 'اطلب تحديد مستواك عبر واتساب، مجانًا، أو أرسل نموذج التسجيل.', j2: 'يخبرك المعلّم بالمستوى الفرعي الذي تبدأ منه.', j3: 'تدفع رسوم كل مستوى فرعي على حدة، ويمكنك الدفع على دفعتين.',
    certH: 'شهادتك', stopH: 'إذا توقفت قبل نهاية المستوى', stop: 'يمكنك طلب إفادة حضور للمستويات الفرعية التي أنهيتها بحضور 70% على الأقل. وإذا عدت لاحقًا، تبقى محسوبة لك.', cmpH: 'المستويات الأربعة', c: ['المستوى', 'المستويات الفرعية', 'المدة', 'رسوم المستوى الفرعي', 'رسوم المستوى كاملًا'],
    r: 'التسجيل', rp: 'اختر الدورة وأخبرنا كيف نتواصل معك.', rc: 'أي دورة تريد؟', g1: 'الإنجليزية للكبار', g2: 'الإنجليزية للأطفال', g3: 'الإيطالية للكبار', inGroup: 'حصص جماعية', sets: 'يحدد المعلّم مستواك', oneT: 'فردي', unsure: 'لست متأكدًا، أرشدوني', how: 'كيف تحب أن نرشدك؟', w1: 'تحديد مستوى مجاني عبر واتساب', w1p: 'يتواصل معك معلّم، ثم نقترح دورة تناسب مستواك.', w2: 'اتصلوا بي', w2p: 'نتحدث معك عن هدفك ومستواك ثم نقترح دورة.',
    lvH: 'مستواك', lvP: 'لا تختار المستوى بنفسك. بعد إرسال التسجيل يتواصل معك معلّم عبر واتساب لتحديد مستواك مجانًا، ويخبرك بالمستوى الفرعي الذي تبدأ منه. تُمنح الشهادة بعد إتمام المستوى الكامل.', nxH: 'الخطوة التالية', nxP: 'نتواصل معك لتأكيد الرسوم وموعد البدء قبل أي دفع.', b2H: 'أنت تسجّل اهتمامك بدورة ', b2P: 'تفتح هذه الدورة قريبًا. يخبرك المعلّم بمستواك، ونخبرك بموعد أول مجموعة. لا تدفع شيئًا الآن.', b2x: 'أريد التسجيل في دورة أخرى',
    you: 'بياناتك', name: 'الاسم الكامل', phone: 'الهاتف أو واتساب', email: 'البريد الإلكتروني (اختياري)', age: 'الفئة العمرية', ages: [['', 'اختر'], ['under18', 'أقل من 18'], ['18-25', 'من 18 إلى 25'], ['26-40', 'من 26 إلى 40'], ['over40', 'أكثر من 40']], gname: 'اسم ولي الأمر', gphone: 'هاتف ولي الأمر',
    consent: 'أوافق على أن يستخدم SkillBridge هذه البيانات للتواصل معي بشأن تسجيلي.', send: 'أرسل التسجيل', sending: 'جارٍ الإرسال…', after: 'نتواصل معك لتأكيد المجموعة، ثم تدفع قبل بداية المستوى الفرعي الأول.', after2: 'لا تدفع شيئًا الآن. نتواصل معك أولًا.',
    e: { bad_name: 'اكتب اسمك الكامل.', bad_phone: 'اكتب رقم هاتف صحيحًا، مثل ‎+218 91 234 5678.', bad_email: 'تأكد من البريد الإلكتروني، أو اتركه فارغًا.', bad_age: 'اختر فئتك العمرية.', bad_guardian: 'اكتب اسم ولي الأمر ورقم هاتفه.', no_consent: 'ضع علامة الموافقة حتى نتمكن من التواصل معك.', bad_course: 'هذه الدورة غير مفتوحة الآن. اختر دورة أخرى.', too_many: 'وصلتنا عدة تسجيلات من هذا الرقم اليوم. راسلنا عبر واتساب.', busy: 'لم يُرسل التسجيل. حاول بعد دقائق أو راسلنا عبر واتساب.' }, fix: 'راجع الحقول المعلّمة ثم أرسل مرة أخرى.',
    ok: 'وصلنا تسجيلك', okRef: 'رقم التسجيل:', okC: 'سيتواصل معك معلّم عبر واتساب لتحديد مستواك وتأكيد مجموعتك.', okO: 'سنتواصل معك لتأكيد الرسوم وموعد البدء.', okI: 'سجّلنا اهتمامك، وسنخبرك عند افتتاح أول مجموعة.', okA: 'سنتواصل معك لنقترح الدورة المناسبة.', okWa: 'راسلنا الآن عبر واتساب', okMsg: 'مرحبًا، أرسلت تسجيلي في موقع SkillBridge، ورقمه', okBack: 'رجوع إلى الدورات',
    fail: 'تعذّر تحميل الدورات. أعد تحميل الصفحة، أو راسلنا عبر واتساب:', loading: 'جارٍ التحميل…', gone: 'هذه الدورة غير موجودة.', courseMsg: 'مرحبًا، لدي سؤال عن دورة: '
  } : {
    courses: 'Courses', home: 'Home', h1: 'Levels, courses and prices', langs: { en: 'English', it: 'Italian' }, pickLang: 'Choose the language', lx: { en: { map: 'English for adults', f1: 'Five weeks of English', check: 'Hello, I would like a free level check for English.', above: 'Hello, I am looking for an English course at C1 or C2.' }, it: { map: 'Italian for adults', f1: 'Five weeks of Italian', check: 'Hello, I would like a free level check for Italian.', above: 'Hello, I am looking for an Italian course at C1 or C2.' } },
    opt: { local: 'Local course', foreign: 'International course' }, optT: { local: 'with a local teacher', foreign: 'with a native Italian teacher' }, optS: { local: 'Local', foreign: 'International' }, choose: 'Choose your course', teacher: 'Teacher', itMap: 'Each arch is one sub-level of 5 weeks. The same levels come in two courses: a local course with a local teacher, priced in Libyan dinars, and an international course with a native Italian teacher, priced in US dollars.', itHome: 'Italian: the same levels, with a local or a native Italian teacher', each: 'per sub-level', cur: { LYD: 'Priced in Libyan dinars', USD: 'Priced in US dollars', EUR: 'Priced in euros' },
    intro: 'Each main level branches into sub-levels of 5 weeks. Press any circle to see what it teaches and what it costs. A teacher sets your own starting point.',
    check: 'Ask for your free level check', checkP: 'On WhatsApp. A teacher tells you the sub-level where you start.', browse: 'Browse the levels',
    shut: 'Not open yet', noneHere: 'No course is open at this level now. Tell us your goal and we will answer on WhatsApp.', all: 'Back to all levels', more: 'Full details of this level',
    soon: 'Opening soon. Register your interest and we will tell you when the first group starts.', soonS: 'Opening soon', soonC: 'Opening soon', life: 'In daily life:', work: 'At work:', interest: 'Register your interest', draft: '[Draft: the Italian outcomes and fees are waiting for approval]',
    otherH: 'Other courses', above: 'Need C1 or C2?', aboveP: 'No course is open at these levels now. Tell us your goal.', tell: 'Message us',
    who: 'Learner', tongue: 'Language', fmt: 'Format', any: 'All', adult: 'Adults', child: 'Children', en: 'English', it: 'Italian', group: 'Group', one: 'One to one',
    ask: 'Fee on request', f1p: 'One sub-level: a live two-hour class with a short break, 4 days a week, in a group of 2 to 5 students, plus 2 hours of practice a week that your teacher sets and checks. You can pay in two payments.', f1s: 'Five weeks, 4 classes a week, 2 hours each',
   
    startH: 'How to start', s1: 'English or Italian for adults: begin with a level check', s1p: 'Message us on WhatsApp, and a teacher tells you the sub-level where you start. It is free.', s2: 'Conversation, or English for children: register directly', s2p: 'Choose the course in the registration form and we will contact you.', s3: 'Ask us on WhatsApp', s3p: 'Calls and WhatsApp:',
    register: 'Register for this course', askWa: 'Ask on WhatsApp', whole: 'for the whole level', For: 'For', Group: 'Group', Classes: 'Classes', Practice: 'Practice', Length: 'Length', Start: 'Start date', Cert: 'Certificate',
    adults: 'Adults', kids: 'Children', group35: '2 to 5 students, live online', groupOn: 'Group, live online', oneOn: 'One to one with the teacher, live online', practice: '2 hours a week, set and checked by your teacher', length: '5 weeks for each sub-level', next: 'No group is open now. We place you in the next one.', agree: 'We contact you to agree the start date.', certFull: 'For the full level, with a reference number that can be verified', certAtt: 'Statement of Attendance',
    subsH: { 2: 'The two sub-levels', 3: 'The three sub-levels' }, doH: 'What you will be able to do', joinH: 'How you join', j1: 'Ask for your free level check on WhatsApp, or send the registration form.', j2: 'A teacher tells you the sub-level where you start.', j3: 'You pay for one sub-level at a time, in two payments if you prefer.',
    certH: 'Your certificate', stopH: 'If you stop before the end of the level', stop: 'You can ask for a Statement of Attendance for the sub-levels you finished with at least 70% attendance. If you come back later, they still count.', cmpH: 'The four levels', c: ['Level', 'Sub-levels', 'Length', 'Fee per sub-level', 'Fee for the level'],
    r: 'Register', rp: 'Choose a course and tell us how to reach you.', rc: 'Which course would you like?', g1: 'English for adults', g2: 'English for children', g3: 'Italian for adults', inGroup: 'Group class', sets: 'A teacher sets your level', oneT: 'One to one', unsure: 'I’m not sure, please advise me', how: 'How would you like us to help?', w1: 'Free level check on WhatsApp', w1p: 'A teacher contacts you, then we suggest a course that fits your level.', w2: 'Contact me', w2p: 'We talk about your goal and level, then suggest a course.',
    lvH: 'Your level', lvP: 'You don’t choose the level yourself. After you send this form, a teacher contacts you on WhatsApp for a free level check and tells you the sub-level where you start. The certificate is awarded after completing the full level.', nxH: 'What happens next', nxP: 'We contact you to confirm the fee and the start date before any payment.', b2H: 'You are registering your interest in ', b2P: 'This course opens soon. A teacher tells you your level, and we tell you when the first group starts. You pay nothing now.', b2x: 'I want to register for another course',
    you: 'Your details', name: 'Full name', phone: 'Phone or WhatsApp', email: 'Email (optional)', age: 'Age group', ages: [['', 'Choose'], ['under18', 'Under 18'], ['18-25', '18 to 25'], ['26-40', '26 to 40'], ['over40', 'Over 40']], gname: 'Name of parent or guardian', gphone: 'Phone of parent or guardian',
    consent: 'I agree that SkillBridge may use these details to contact me about my registration.', send: 'Send registration', sending: 'Sending…', after: 'We contact you to confirm the group. You then pay before your first sub-level starts.', after2: 'You pay nothing now. We contact you first.',
    e: { bad_name: 'Write your full name.', bad_phone: 'Write a correct phone number, for example +218 91 234 5678.', bad_email: 'Check the email address, or leave it empty.', bad_age: 'Choose your age group.', bad_guardian: 'Write the name and phone number of a parent or guardian.', no_consent: 'Tick the box so that we can contact you.', bad_course: 'This course is not open now. Choose another one.', too_many: 'We received several registrations from this number today. Message us on WhatsApp.', busy: 'The registration was not sent. Try again in a few minutes, or message us on WhatsApp.' }, fix: 'Check the marked fields, then send again.',
    ok: 'We received your registration', okRef: 'Registration number:', okC: 'A teacher will contact you on WhatsApp to check your level and confirm your group.', okO: 'We will contact you to confirm the fee and the start date.', okI: 'We noted your interest and will tell you when the first group opens.', okA: 'We will contact you and suggest the right course.', okWa: 'Message us now on WhatsApp', okMsg: 'Hello, I sent a registration on the SkillBridge website. Its number is', okBack: 'Back to the courses',
    fail: 'The courses could not be loaded. Reload the page, or message us on WhatsApp:', loading: 'Loading…', gone: 'This course does not exist.', courseMsg: 'Hello, I have a question about this course: '
  };
  var RING = 'M236 14C216-10 158-14 130 12c-24 24-26 70-10 96 18 28 78 36 110 14 28-20 36-66 20-94C240 10 222 0 200-8';
  var FIVE = 'M9 7c0 34 2 70 -3 102M28 12c1 34 -3 70 -1 103M53 6c1 34 -2 70 -3 103M70 9c0 34 -3 70 -2 102M113 10c0 34 -3 70 3 102M138 6c-2 34 2 70 2 100M159 6c1 34 1 70 0 103M176 7c-3 34 1 70 3 99M220 8c0 34 -2 70 1 102M240 10c-1 34 1 70 3 101M266 7c-3 34 1 70 1 99M287 7c-1 34 -3 70 1 101M330 6c1 34 -3 70 1 103M347 9c2 34 1 70 0 104M373 8c0 34 1 70 0 102M390 8c-2 34 3 70 -2 100M436 12c-2 34 -3 70 1 100M454 10c0 34 -1 70 2 102M476 8c1 34 -3 70 -3 103M498 9c-2 34 3 70 -1 100', TWELVE = 'M8 10C12 60 4 110 9 158M52 8c-4 52 4 98 0 150M96 11c3 50-4 96 1 146M141 8c-3 56 3 104-1 150M184 10c4 48-3 106 1 148M229 9c-4 52 3 98-1 149M272 8c3 56-3 100 1 151M317 11c-3 48 3 102-1 147M360 9c4 52-4 100 0 149M405 8c-4 50 3 104 0 151M448 10c3 52-3 98 1 148M493 9c-4 50 4 106 0 150';

  /* ---------- small helpers ---------- */
  function pt(o, k) { return o[k + (ar ? '_ar' : '_en')] || o[k + '_en'] || ''; }
  function svg(box, attrs) { var n = document.createElementNS(NS, 'svg'); n.setAttribute('viewBox', box); for (var k in attrs) n.setAttribute(k, attrs[k]); for (var i = 2; i < arguments.length; i++) n.appendChild(arguments[i]); return n; }
  function path(d, attrs) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); for (var k in attrs || {}) p.setAttribute(k, attrs[k]); return p; }
  function bdi(s) { return el('bdi', { dir: 'ltr', text: s }); }
  function lyd(n, cur) { var v = Number(n).toLocaleString('en-US'); if (!ar) return v + ' ' + (cur || 'LYD'); if (cur && cur !== 'LYD' && cur !== 'USD') return S.money(n, cur); var last = Number(n) % 100, w = cur === 'USD' ? ['دولارات', 'دولارًا', 'دولار'] : ['دنانير', 'دينارًا', 'دينار']; return v + ' ' + (last >= 3 && last <= 10 ? w[0] : last >= 11 ? w[1] : w[2]); }
  function subs(n) { return ar ? (n === 2 ? 'مستويان فرعيان' : n + ' مستويات فرعية') : n + ' sub-levels'; }
  function weeks(n) { return ar ? n + (n <= 10 ? ' أسابيع' : ' أسبوعًا') : n + ' weeks'; }
  function hours(m) { return ar ? (m === 120 ? 'ساعتان' : m === 60 ? 'ساعة' : m + ' دقيقة') : (m === 120 ? '2 hours' : m === 60 ? '1 hour' : m + ' minutes'); }
  function sessions(c) { return ar ? c.sessions + ' حصة، مدة كل حصة ' + hours(c.minutes) : c.sessions + ' sessions of ' + hours(c.minutes); }
  function wa(msg, cls, text) { var a = el('a', { class: cls, href: '#contact', text: text }); S.waLink(msg).then(function (u) { if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; } }); return a; }
  function phoneLine(label) { var b = bdi(''), p = el('span', null, label + ' ', b); S.settings().then(function (st) { b.textContent = S.phoneText(st.whatsapp); }); return p; }
  function load() { return Promise.all([S.get('public_catalogue', 'select=*&order=sort.asc'), S.get('public_levels', 'select=*&order=sort.asc')]).then(function (r) { return { courses: r[0], levels: r[1], prog: levelsOf(r[0]), others: r[0].filter(function (c) { return !c.sub_levels; }) }; }); }
  function levelsOf(list) {
    var out = [], by = {};
    list.filter(function (c) { return c.sub_levels > 0; }).forEach(function (c) { var k = c.language + c.cefr; (by[k] = by[k] || []).push(c); if (by[k].length === 1) out.push(k); });
    return out.map(function (k) { var o = by[k].sort(function (a, b) { return (a.teacher_type === 'foreign') - (b.teacher_type === 'foreign'); }), c = Object.create(o[0]); c.opts = o; var op = o.filter(function (x) { return x.enrol_state !== 'soon'; }); c.enrol_state = op.length ? 'open' : 'soon'; c.slug = (op[0] || o[0]).slug; return c; });
  }
  function inLang(D, lg) { return D.prog.filter(function (c) { return c.language === lg; }); }
  function fee(c) { return c.price == null ? TX.ask : lyd(c.price, c.currency); }
  function failed(root) { S.clear(root).appendChild(el('div', { class: 'wrap', style: 'padding:60px 0' }, el('p', { class: 'notice' }, phoneLine(T_('fail'))))); }
  function T_(k) { return TX[k]; }
  function level(D, code) { return D.levels.filter(function (v) { return v.code === code; })[0] || { code: code, name_en: '', name_ar: '' }; }

  /* ---------- arches ---------- */
  function archPath(n) {
    var d = 'M0 0H100V100';
    for (var i = n - 1; i >= 0; i--) { var w = 100 / n, r = (i + 0.93) * w, l = (i + 0.07) * w; d += 'H' + r.toFixed(2) + 'C' + (r - w * 0.08).toFixed(2) + ' 72 ' + (l + w * 0.08).toFixed(2) + ' 72 ' + l.toFixed(2) + ' 100'; }
    return d + 'H0Z';
  }
  function span(D, c, fill, ink) {
    var prog = c.sub_levels > 0, two = prog && c.opts.length > 1;
    return el('a', { class: 'span', href: 'course.html#' + c.slug, style: '--f:' + fill + ';--k:' + ink },
      svg('0 0 100 100', { preserveAspectRatio: 'none', 'aria-hidden': 'true' }, path(prog ? archPath(c.sub_levels) : 'M0 0H100V76H95V100H88V76H12V100H5V76H0Z')),
      el('span', null, el('strong', { text: pt(c, 'title') }), c.cefr ? el('em', { text: pt(level(D, c.cefr), 'name') }) : null,
        prog ? [el('span', { class: 'names' }, names(c).map(function (x) { return el('span', { text: x }); })), el('span', { text: ar ? weeks(c.weeks) + ' لكل منها' : weeks(c.weeks) + ' each' }), two ? c.opts.map(function (o) { return el('span', { class: 'two' }, el('b', { text: TX.optS[o.teacher_type] }), ' ', fee(o)); }) : el('span', { text: c.price == null ? TX.ask : fee(c) + (ar ? ' لكل منها' : ' each') })]
          : [el('span', { text: (c.audience === 'child' ? TX.child : TX.adult) + (ar ? '، ' : ', ') + (c.format === 'one' ? TX.one : TX.group).toLowerCase() }), el('span', { text: ar ? c.sessions + ' حصة' : c.sessions + ' sessions' }), el('span', { text: ar ? 'الحصة ' + c.minutes + ' دقيقة' : c.minutes + ' min each' }), el('span', { text: c.price == null ? TX.ask : lyd(c.price, c.currency) })],
        c.enrol_state === 'soon' ? el('u', { text: TX.soonS }) : null));
  }
  function bridge(D, short, lg) {
    var b = el('div', { class: 'bridge' + (short ? ' short' : '') + (lg === 'it' ? ' it' : '') }), list = inLang(D, lg);
    list.forEach(function (c, i) {
      var a = span(D, c, lg === 'it' ? '#2a7f6b' : '#2c6db4', '#ffffff'); a.style.gridColumn = i + 1; c._node = a;
      b.appendChild(el('div', { class: 'pin', style: 'grid-column:' + (i + 1) }, el('span', { text: pt(level(D, c.cefr), 'name') }), el('div', { class: 'dot', text: c.cefr })));
      b.appendChild(el('div', { class: 'rung' }, el('div', { class: 'dot', 'aria-hidden': 'true', text: c.cefr }), a));
    });
    if (!short) {
      D.levels.slice(list.length).forEach(function (v, i) { b.appendChild(el('div', { class: 'pin', style: 'grid-column:' + (list.length + 1 + i) }, el('span', { text: pt(v, 'name') }), el('div', { class: 'dot none', text: v.code }))); });
      b.appendChild(svg('0 0 160 60', { class: 'dash', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, path('M4 12C40 8 70 15 100 10S140 13 157 9M30 14c1 14-2 28 0 40M84 13c-2 16 2 28 0 42M136 12c1 14-1 30 0 42', { fill: 'none', stroke: '#fff', 'stroke-width': 2, 'stroke-dasharray': '7 7', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' })));
    }
    return b;
  }
  function names(c) { return c.parts.map(function (p) { return pt(p, 'name'); }); }
  function parts(c, on) { return el('ol', { class: 'parts' }, c.parts.map(function (p) { return el('li', { class: on === p.n ? 'on' : null }, el('i', { text: pt(p, 'name') }), el('div', null, el('p', null, el('b', { text: TX.life }), ' ', pt(p, 'life')), el('p', null, el('b', { text: TX.work }), ' ', pt(p, 'work')))); })); }
  function draft(c) { return c.parts.some(function (p) { return !p.confirmed; }) ? el('p', { class: 'draft', text: TX.draft }) : null; }
  function priceLine(D, lg) {
    if (lg === 'it') return TX.itMap;
    var a = inLang(D, lg).filter(function (c) { return c.price != null; }), last = a.length - 1;
    var t = a.map(function (c, i) { return ar ? (i ? 'و' : '') + lyd(c.price) + ' في ' + c.cefr : (i === last && last ? 'and ' : '') + (i ? Number(c.price).toLocaleString('en-US') : lyd(c.price)) + ' at ' + c.cefr; }).join(ar ? '، ' : ', ');
    if (!a.length) return '';
    return ar ? 'كل قوس يمثّل مستوى فرعيًا مدته 5 أسابيع، لذلك تبدو المستويات الأعلى أطول. رسوم المستوى الفرعي ' + t + ' الذي يدرّسه معلّمون أكثر خبرة.' : 'Each arch is one sub-level of 5 weeks, so the higher levels are longer. A sub-level costs ' + t + ', which more experienced teachers teach.';
  }

  /* ---------- courses page ---------- */
  function catalogue(root) {
    S.mount('courses', { crumbs: [[TX.home, 'index.html'], [TX.courses]], onBack: function () { if (!cur) return false; show(null); return true; } });
    var D, lg = 'en', cur = null, part = null, cells = {}, panel = el('div', { class: 'panel light', id: 'panel' }), f = { who: 'all', fmt: 'all' };
    function show(code, n) {
      cur = code; part = n || null;
      Object.keys(cells).forEach(function (k) { var x = cells[k]; x.big.setAttribute('aria-pressed', k === code && !part ? 'true' : k === code ? 'true' : 'false'); x.kids.forEach(function (b, i) { b.setAttribute('aria-pressed', k === code && part === i + 1 ? 'true' : 'false'); }); });
      if (!code) panel.remove(); else { fillPanel(code); cells[code].node.after(panel); }
      try { history.replaceState(history.state, '', code ? '#' + (lg === 'it' ? 'it-' : '') + code.toLowerCase() : lg === 'it' ? '#it' : location.pathname.split('/').pop() || 'courses.html'); } catch (e) {}
      dim();
    }
    function fillPanel(code) {
      var v = level(D, code), c = inLang(D, lg).filter(function (x) { return x.cefr === code; })[0], name = pt(v, 'name'), one = el('div', null, el('button', { type: 'button', class: 'cbtn out shutb', text: TX.all, onclick: function () { show(null); cells[code].big.focus(); } }), el('h2', null, bdi(code), ' ' + name), el('p', { class: 'can', text: pt(v, 'can') }));
      S.clear(panel).appendChild(one); panel.setAttribute('dir', ar ? 'rtl' : 'ltr');
      if (!c) { one.appendChild(el('p', { text: TX.noneHere })); one.appendChild(wa(TX.lx[lg].above, 'cbtn ink', TX.tell)); return; }
      var two = c.opts.length > 1, f0 = fee(c);
      one.appendChild(el('p', { text: ar ? subs(c.sub_levels) + '. مدة كل منها ' + weeks(c.weeks) + '، ' + c.classes_per_week + ' أيام في الأسبوع، ' + hours(c.minutes) + ' في اليوم مع استراحة قصيرة، وساعتا تدريب في الأسبوع يراجعهما معلّمك.' + (two ? '' : ' الرسوم ' + f0 + ' لكل مستوى فرعي.') : subs(c.sub_levels) + ', each ' + weeks(c.weeks) + (two ? '' : ' and ' + f0) + '. Classes are ' + c.classes_per_week + ' days a week, ' + hours(c.minutes) + ' a day with a short break, plus ' + c.practice_hours + ' hours of practice a week that your teacher checks.' }));
      one.appendChild(el('p', null, el('b', { text: ar ? 'يكتمل المستوى ' + code + ' بعد مستوى «' + names(c).pop() + '»، والشهادة تُمنح للمستوى الكامل.' : 'Level ' + code + ' is complete after ' + names(c).pop() + '. The certificate is awarded for the full level.' })));
      if (two) one.appendChild(el('div', { class: 'opts' }, c.opts.map(function (o) { return el('a', { href: 'course.html#' + o.slug }, el('b', { text: TX.opt[o.teacher_type] }), el('span', { text: TX.optT[o.teacher_type] }), el('strong', { text: fee(o) + (o.price == null ? '' : ' ' + TX.each) }), o.enrol_state === 'soon' ? el('em', { text: TX.soonC }) : null); })));
      if (c.enrol_state === 'soon' && !two) { one.appendChild(el('p', { class: 'soonbox', text: TX.soon })); one.appendChild(el('a', { class: 'cbtn ink', href: 'register.html#' + c.slug, text: TX.interest })); }
      if (!two) one.appendChild(el('a', { href: 'course.html#' + c.slug, text: TX.more }));
      panel.appendChild(el('div', null, el('h3', { text: TX.doH }), parts(c, part), draft(c)));
    }
    function dim() {
      D.prog.concat(D.others).forEach(function (c) { if (c._node) c._node.classList.toggle('dim', !((!cur || c.cefr === cur) && (f.who === 'all' || f.who === c.audience) && (f.fmt === 'all' || f.fmt === c.format))); });
    }
    function filter(key, opts) {
      var box = el('div'); [['all', TX.any]].concat(opts).forEach(function (o) { box.appendChild(el('button', { type: 'button', 'aria-pressed': o[0] === 'all' ? 'true' : 'false', text: o[1], onclick: function (e) { f[key] = o[0]; box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === e.currentTarget ? 'true' : 'false'); }); dim(); } })); });
      return el('div', { role: 'group', 'aria-label': TX[key] }, el('span', { text: TX[key] }), box);
    }
    function draw() {
      var L = TX.lx[lg], more = D.others.filter(function (c) { return c.language === lg; }), has = inLang(D, 'it').length;
      cur = null; part = null; cells = {}; f = { who: 'all', fmt: 'all' }; S.clear(root); root.className = 'cat';
      var sw = has ? el('div', { class: 'langs', role: 'group', 'aria-label': TX.pickLang }, ['en', 'it'].map(function (k) { return el('button', { type: 'button', 'aria-pressed': k === lg ? 'true' : 'false', text: TX.langs[k], onclick: function () { if (k === lg) return; lg = k; draw(); show(null); root.querySelector('.langs [aria-pressed=true]').focus(); } }); })) : null;
      var tree = el('div', { class: 'tree', role: 'group', 'aria-label': TX.browse });
      D.levels.forEach(function (v, i) {
        var c = inLang(D, lg).filter(function (x) { return x.cefr === v.code; })[0], name = pt(v, 'name'), kids = [], d1 = ar ? 'rtl' : 'ltr';
        var big = el('button', { type: 'button', class: 'big' + (c ? '' : ' none'), 'aria-pressed': 'false', onclick: function () { show(cur === v.code && !part ? null : v.code); if (cur) panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, el('b', { text: v.code }), el('span', { dir: d1, text: name }),
          svg('0 0 200 200', { class: 'ring', 'aria-hidden': 'true' }, (function () { var g = document.createElementNS(NS, 'g'); g.setAttribute('transform', 'translate(-170.7 13.6) scale(1.44)'); g.appendChild(path(RING, { fill: 'none', stroke: '#e8a13a', 'stroke-width': 4.4, 'stroke-linecap': 'round' })); return g; })()));
        var node = el('div', { class: 'lv' + (c ? '' : ' half') }, big);
        if (c) {
          var row = el('div', { class: 'kids', dir: d1 });
          c.parts.forEach(function (p) { var b = el('button', { type: 'button', class: 'small', 'aria-pressed': 'false', dir: d1, 'aria-label': pt(p, 'name'), onclick: function () { show(v.code, p.n); panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, el('b', { text: String(p.n) }), el('span', { text: pt(p, 'name').replace(/ \d$/, '') })); kids.push(b); row.appendChild(el('div', { class: 'kid' }, b)); });
          node.appendChild(el('div', { class: 'trunk', 'aria-hidden': 'true' })); node.appendChild(row);
        } else node.appendChild(el('span', { class: 'shut', dir: d1, text: TX.shut }));
        cells[v.code] = { node: node, big: big, kids: kids }; tree.appendChild(node);
      });
      root.appendChild(el('div', { class: 'wrap' }, el('div', { class: 'chero' }, el('div', null, el('h1', { text: TX.h1 }), el('p', { text: TX.intro })), el('div', null, wa(L.check, 'cbtn', TX.check), el('span', { text: TX.checkP }))), sw, tree));
      var color = function (c) { return c.audience === 'child' ? ['#dbe8f6', '#0f2447'] : ['#2c6db4', '#ffffff']; };
      root.appendChild(el('section', { class: 'map deep', id: 'prices' }, el('div', { class: 'wrap' },
        el('div', { class: 'maphead' }, el('div', null, el('h2', { text: L.map }), el('p', { text: priceLine(D, lg) })), more.length ? el('div', { class: 'filters' }, filter('who', [['adult', TX.adult], ['child', TX.child]]), filter('fmt', [['group', TX.group], ['one', TX.one]])) : null),
        bridge(D, false, lg), more.length ? [el('h3', { text: TX.otherH }), el('div', { class: 'others' }, more.map(function (c) { var k = color(c); return (c._node = span(D, c, k[0], k[1])); }))] : null, inLang(D, lg).some(draft) ? draft(inLang(D, lg)[0]) : null,
        el('div', { class: 'need' }, el('b', { text: TX.above }), el('span', { text: TX.aboveP }), wa(L.above, 'cbtn out', TX.tell)))));
      root.appendChild(el('section', null, el('div', { class: 'wrap weeks' }, el('div', null, el('h2', { text: L.f1 }), el('p', { text: TX.f1p })), el('div', null, svg('0 0 510 120', { class: 'strokes', role: 'img', 'aria-label': TX.f1s }, path(FIVE)), el('p', { text: TX.f1s })))));
      function step(a, b, p) { a.className = ''; a.textContent = ''; a.appendChild(el('b', { text: b })); a.appendChild(typeof p === 'string' ? el('span', { text: p }) : p); return el('li', null, a); }
      root.appendChild(el('section', { class: 'start light' }, el('div', { class: 'wrap' }, el('h2', { text: TX.startH }), el('ul', null, step(wa(L.check, '', ''), TX.s1, TX.s1p), step(el('a', { href: 'register.html' }), TX.s2, TX.s2p), step(wa('', '', ''), TX.s3, phoneLine(TX.s3p))))));
    }
    load().then(function (d) {
      var h = location.hash.slice(1).toUpperCase(); D = d; if (/^IT(-|$)/.test(h) && inLang(D, 'it').length) { lg = 'it'; h = h.slice(3); }
      draw(); if (cells[h]) show(h);
    }).catch(function (e) { if (window.console) console.error(e); failed(root); });
  }

  /* ---------- one course ---------- */
  function course(root) {
    var D, bar = { crumbs: [[TX.home, 'index.html'], [TX.courses, 'courses.html'], ['']] };
    S.mount('courses', bar);
    function draw() {
      var slug = location.hash.slice(1) || 'a1', o = D.courses.filter(function (x) { return x.slug === slug; })[0], c = o && o.sub_levels ? D.prog.filter(function (x) { return x.opts.indexOf(o) >= 0; })[0] : o, L = o && TX.lx[o.language] || TX.lx.en;
      S.clear(root); root.className = 'cat';
      if (!c) { S.crumb(TX.courses); root.appendChild(el('div', { class: 'wrap', style: 'padding:60px 0' }, el('p', { text: TX.gone }), el('p', { style: 'margin-top:18px' }, el('a', { class: 'cbtn', href: 'courses.html', text: TX.okBack })))); return; }
      var title = pt(c, 'title'), prog = c.sub_levels > 0, v = c.cefr ? level(D, c.cefr) : null, name = v ? pt(v, 'name') : '', soon = o.enrol_state === 'soon', two = prog && c.opts.length > 1;
      S.crumb(title); document.title = title + ' | SkillBridge International';
      var glyph = null;
      if (v) { glyph = svg('0 0 84 128', { width: 78, height: 119, 'aria-hidden': 'true' }); D.levels.forEach(function (x, i) { var k = document.createElementNS(NS, 'circle'); k.setAttribute('cx', i % 2 ? 64 : 20); k.setAttribute('cy', 20 + 44 * Math.floor(i / 2)); k.setAttribute('r', 18); if (x.code === c.cefr) k.setAttribute('class', 'f'); glyph.appendChild(k); }); }
      var facts = [[TX.For, c.audience === 'child' ? TX.kids : TX.adults]].concat(two ? [[TX.teacher, TX.optT[o.teacher_type].replace(/^(with a |مع )/, '').replace(/^./, function (x) { return x.toUpperCase(); })]] : [], [[TX.Group, prog ? TX.group35 : c.format === 'one' ? TX.oneOn : TX.groupOn]]);
      if (prog) facts.push([TX.Classes, ar ? c.classes_per_week + ' أيام في الأسبوع، ' + hours(c.minutes) + ' في اليوم مع استراحة قصيرة' : c.classes_per_week + ' days a week, ' + hours(c.minutes) + ' a day with a short break'], [TX.Practice, TX.practice], [TX.Length, TX.length], [TX.Start, soon ? TX.soon : TX.next], [TX.Cert, TX.certFull]);
      else { facts.push([TX.Classes, sessions(c)], [TX.Start, TX.agree]); if (c.course_type === 'conversation') facts.push([TX.Cert, TX.certAtt]); }
      var reg = el('a', { class: 'cbtn ' + (prog && !soon ? 'out' : 'ink'), href: 'register.html#' + o.slug, text: soon ? TX.interest : TX.register }), chk = prog && !soon ? wa(L.check, 'cbtn ink', TX.check) : wa(TX.courseMsg + title, 'cbtn out', TX.askWa);
      root.appendChild(el('div', { class: 'wrap chead' },
        el('div', null, el('div', { class: 'ctitle' }, glyph, el('h1', null, title, name ? el('span', { text: name }) : null)), el('p', { class: 'sum', text: pt(c, 'text') }),
          prog ? svg('0 0 510 120', { class: 'strokes', role: 'img', 'aria-label': TX.f1s }, path(FIVE)) : c.sessions === 12 ? svg('0 0 520 ' + (c.minutes > 90 ? 166 : 120), { class: 'strokes', role: 'img', 'aria-label': sessions(c) }, path(c.minutes > 90 ? TWELVE : 'M8 10C10 44 6 76 9 112M52 8c-3 34 3 70 0 104M96 11c2 36-3 66 1 100M141 8c-2 40 2 72-1 105M184 10c3 34-2 74 1 102M229 9c-3 38 2 68-1 104M272 8c2 40-2 70 1 105M317 11c-2 34 2 72-1 101M360 9c3 38-3 70 0 103M405 8c-3 36 2 72 0 105M448 10c2 38-2 68 1 102M493 9c-3 36 3 74 0 104')) : null, el('p', { text: prog ? TX.f1s : sessions(c) })),
        el('aside', { class: 'light' }, two ? el('div', { class: 'opts pickopt', role: 'group', 'aria-label': TX.choose }, c.opts.map(function (x) { return el('a', { href: '#' + x.slug, onclick: function () { if (x !== o) D.keep = true; }, 'aria-current': x === o ? 'true' : null }, el('b', { text: TX.opt[x.teacher_type] }), el('span', { text: TX.optT[x.teacher_type] }), el('strong', { text: fee(x) }), x.enrol_state === 'soon' ? el('em', { text: TX.soonC }) : null); })) : null, el('p', { class: 'fee', text: fee(o) + (prog && o.price != null ? ' ' + TX.each : '') }), prog && o.price != null ? el('p', { text: lyd(o.price * c.sub_levels, o.currency) + ' ' + TX.whole }) : null,
          el('dl', { class: 'facts' }, facts.map(function (x) { return el('div', null, el('dt', { text: x[0] }), el('dd', { text: x[1] })); })), prog && !soon ? [chk, reg] : [reg, chk])));
      if (!prog) return;
      root.appendChild(el('section', { class: 'duo deep' }, el('div', { class: 'wrap' }, el('div', null, el('h2', { text: TX.doH }), parts(c), draft(c)), el('div', null, el('h2', { text: TX.joinH }), el('ol', { class: 'join' }, el('li', { text: TX.j1 }), el('li', { text: TX.j2 }), el('li', { text: TX.j3 }))))));
      root.appendChild(el('section', { class: 'duo light' }, el('div', { class: 'wrap' }, el('div', null, el('h2', { text: TX.certH }), el('p', { text: ar ? 'تُمنح شهادة SkillBridge بعد إتمام المستوى الكامل: ' + TX.subsH[c.sub_levels] + '، وحضور 70% على الأقل، و60% في التقييم النهائي.' : 'The SkillBridge certificate is awarded for the full level: ' + (c.sub_levels === 2 ? 'both' : 'all three') + ' sub-levels, at least 70% attendance and 60% in the final assessment.' })), el('div', { class: 'side' }, el('h3', { text: TX.stopH }), el('p', { text: TX.stop })))));
      root.appendChild(el('section', { class: 'wrap lvtable' }, el('h2', { text: TX.cmpH }), el('table', { class: two ? 'two' : null }, el('thead', null, el('tr', null, TX.c.map(function (x) { return el('th', { scope: 'col', text: x }); }))),
        el('tbody', null, inLang(D, c.language).map(function (x) { function col(k) { return el('td', null, x.opts.map(function (y) { return el('span', { class: 'ln' }, x.opts.length > 1 ? el('b', { text: TX.optS[y.teacher_type] + ' ' }) : null, y.price == null ? TX.ask : lyd(y.price * k, y.currency)); })); } return el('tr', { class: x === c ? 'on' : null }, el('th', { scope: 'row' }, el('a', { href: '#' + x.slug, 'aria-current': x === c ? 'page' : null }, bdi(x.cefr)), el('span', { text: pt(level(D, x.cefr), 'name') })), el('td', null, names(x).map(function (n) { return el('span', { class: 'ln', text: n }); })), el('td', { text: weeks(x.weeks * x.sub_levels) }), col(1), col(x.sub_levels)); })))));
    }
    load().then(function (d) { D = d; draw(); window.addEventListener('hashchange', function () { if (location.hash === '#contact') return; var y = D.keep; draw(); if (!y) scrollTo(0, 0); D.keep = false; }); }).catch(function (e) { if (window.console) console.error(e); failed(root); });
  }

  /* ---------- registration ---------- */
  function register(root) {
    S.mount('register', { crumbs: [[TX.home, 'index.html'], [TX.courses, 'courses.html'], [TX.r]] });
    var KEY = 'sb_reg_draft', saved = {}; try { saved = JSON.parse(sessionStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
    load().then(function (D) {
      S.clear(root); root.className = 'cat reg';
      var hash = location.hash.slice(1), want = D.courses.filter(function (c) { return c.slug === hash; })[0], interest = want && want.enrol_state === 'soon' ? want : null;
      function code(c) { return c.language === 'it' ? (c.teacher_type === 'foreign' ? 'group-it-int' : 'group-it') : 'group'; }
      var pick = want ? (want.sub_levels ? code(want) : want.slug) : saved.pick || 'group', way = saved.way || 'check';
      var form = el('form', { novalidate: true }), info = el('div'), ways = el('fieldset'), errs = {}, top = el('p', { class: 'ferr', role: 'alert' }), note = el('p');
      function radio(id, title, sub, cls) { var i = el('input', { type: 'radio', name: 'course', value: id, checked: pick === id ? true : null, onchange: function () { pick = id; interest = null; paint(); keep(); } }); return el('label', { class: 'pick' + (cls ? ' ' + cls : '') }, i, el('span', null, el('b', { text: title }), sub ? el('span', { text: sub }) : null)); }
      function group(name, items) { return items.length ? el('div', { class: 'rgroup' }, el('strong', { text: name }), el('div', null, items)) : null; }
      function detail(c) { return (c.cefr ? pt(level(D, c.cefr), 'name') + (ar ? '، ' : ', ') : '') + (c.format === 'one' ? '' : (ar ? TX.group : c.cefr ? TX.group.toLowerCase() : TX.group) + (ar ? '، ' : ', ')) + (ar ? c.sessions + ' حصة' : c.sessions + ' sessions'); }
      var itAll = [].concat.apply([], inLang(D, 'it').map(function (c) { return c.opts; })), itOpts = ['local', 'foreign'].map(function (t) { return itAll.filter(function (o) { return o.teacher_type === t; })[0]; }).filter(Boolean);
      function soonNow(o) { return !itAll.some(function (x) { return x.teacher_type === o.teacher_type && x.enrol_state === 'open'; }); }
      function waiting() { return itOpts.some(function (o) { return code(o) === pick && soonNow(o); }); }
      var by = function (t) { return D.others.filter(t); };
      var list = el('fieldset', null, el('legend', { text: TX.rc }),
        group(TX.g1, [radio('group', TX.inGroup, TX.group35)].concat(by(function (c) { return c.language === 'en' && c.audience === 'adult'; }).map(function (c) { return radio(c.slug, c.format === 'one' ? TX.oneT : pt(c, 'title'), c.format === 'one' ? TX.sets : detail(c)); }))),
        group(TX.g2, by(function (c) { return c.audience === 'child'; }).map(function (c) { return radio(c.slug, pt(c, 'title'), detail(c)); })),
        group(TX.g3, itOpts.map(function (o) { return radio(code(o), TX.opt[o.teacher_type], TX.optT[o.teacher_type] + (ar ? '، ' : ', ') + TX.cur[o.currency].toLowerCase().replace('libyan', 'Libyan').replace('us d', 'US d') + (soonNow(o) ? (ar ? '، ' : ', ') + TX.soonC.toLowerCase() : '')); })), radio('u', TX.unsure, '', 'unsure'));
      ways.appendChild(el('legend', { text: TX.how }));
      [['check', TX.w1, TX.w1p], ['talk', TX.w2, TX.w2p]].forEach(function (w) { ways.appendChild(el('label', { class: 'pick way' }, el('input', { type: 'radio', name: 'way', value: w[0], checked: way === w[0] ? true : null, onchange: function () { way = w[0]; keep(); } }), el('span', null, el('b', { text: w[1] }), el('span', { text: w[2] })))); });
      function paint() {
        ways.hidden = pick !== 'u'; info.hidden = pick === 'u'; S.clear(info); list.hidden = !!interest;
        if (interest) { info.appendChild(el('h2', { text: TX.b2H + pt(interest, 'title') + (interest.language === 'it' ? (ar ? '، ' : ', ') + (ar ? TX.opt[interest.teacher_type] : TX.opt[interest.teacher_type].toLowerCase()) : '') })); info.appendChild(el('p', { text: TX.b2P })); info.appendChild(el('p', { style: 'margin-top:12px' }, el('button', { type: 'button', class: 'cbtn out', text: TX.b2x, onclick: function () { interest = null; try { history.replaceState(history.state, '', 'register.html'); } catch (e) {} paint(); } }))); }
        else if (waiting()) { info.appendChild(el('h2', { text: TX.soonC })); info.appendChild(el('p', { text: TX.b2P })); }
        else { var lv = /^group/.test(pick) || pick === 'one-to-one'; info.appendChild(el('h2', { text: lv ? TX.lvH : TX.nxH })); info.appendChild(el('p', { text: lv ? TX.lvP : TX.nxP })); }
        note.textContent = /^group/.test(pick) && !interest && !waiting() ? TX.after : TX.after2;
      }
      function field(key, label, node) { var id = 'f_' + key, s = errs[key] = el('small', { id: id + '_e' }); node.id = id; node.setAttribute('aria-describedby', id + '_e'); if (saved[key]) node.value = saved[key]; node.addEventListener('input', keep); return el('label', { for: id }, label, node, s); }
      var F = { name: el('input', { type: 'text', autocomplete: 'name', maxlength: 100 }), phone: el('input', { type: 'tel', dir: 'ltr', autocomplete: 'tel', placeholder: '+218', maxlength: 25 }), email: el('input', { type: 'email', dir: 'ltr', autocomplete: 'email', maxlength: 200 }), age: el('select', null, TX.ages.map(function (a) { return el('option', { value: a[0], text: a[1] }); })), gname: el('input', { type: 'text', maxlength: 100 }), gphone: el('input', { type: 'tel', dir: 'ltr', placeholder: '+218', maxlength: 25 }) };
      var hp = el('input', { type: 'text', tabindex: '-1', autocomplete: 'off' }), ok = el('input', { type: 'checkbox' }), okErr = el('p', { class: 'ferr' });
      var g1 = field('gname', TX.gname, F.gname), g2 = field('gphone', TX.gphone, F.gphone);
      function keep() { var o = { pick: pick, way: way }; Object.keys(F).forEach(function (k) { o[k] = F[k].value; }); try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} g1.hidden = g2.hidden = F.age.value !== 'under18'; }
      F.age.addEventListener('change', keep);
      var btn = el('button', { type: 'submit', class: 'cbtn', text: TX.send });
      form.append(list, ways, info, el('fieldset', null, el('legend', { text: TX.you }), el('div', { class: 'fgrid' }, field('name', TX.name, F.name), field('phone', TX.phone, F.phone), field('email', TX.email, F.email), field('age', TX.age, F.age), g1, g2),
        el('label', { class: 'hpot', 'aria-hidden': 'true' }, 'Website', hp), el('label', { class: 'agree' }, ok, el('span', { text: TX.consent })), okErr), el('div', null, top, el('div', { class: 'sendrow' }, btn, note)));
      paint(); keep();
      function mark(k, msg) { errs[k].textContent = msg || ''; F[k].setAttribute('aria-invalid', msg ? 'true' : 'false'); }
      function check() {
        var bad = [], ph = /^[0-9+() -]{6,25}$/, v = function (k) { return F[k].value.trim(); };
        [['name', v('name').length < 2 && TX.e.bad_name], ['phone', !(ph.test(v('phone')) && v('phone').replace(/\D/g, '').length >= 7) && TX.e.bad_phone], ['email', v('email') && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email')) && TX.e.bad_email], ['age', !v('age') && TX.e.bad_age],
          ['gname', v('age') === 'under18' && v('gname').length < 2 && TX.e.bad_guardian], ['gphone', v('age') === 'under18' && !ph.test(v('gphone')) && TX.e.bad_phone]].forEach(function (x) { mark(x[0], x[1]); if (x[1]) bad.push(F[x[0]]); });
        okErr.textContent = ok.checked ? '' : TX.e.no_consent; if (!ok.checked) bad.push(ok);
        return bad;
      }
      form.addEventListener('submit', function (e) {
        e.preventDefault(); var bad = check(); top.textContent = bad.length ? TX.fix : ''; if (bad.length) { bad[0].focus(); return; }
        btn.disabled = true; btn.textContent = TX.sending;
        /* 'group' = English in a group, 'group-it' and 'group-it-int' = Italian, local or international; the teacher sets the level afterwards */
        var slug = interest ? interest.slug : pick === 'u' ? null : pick;
        S.rpc('submit_registration', { p: { course: slug, advice_way: pick === 'u' ? way : null, full_name: F.name.value, phone: F.phone.value, email: F.email.value, age_group: F.age.value, guardian_name: F.gname.value, guardian_phone: F.gphone.value, consent: true, lang: S.lang, website: hp.value } }).then(function (r) {
          try { sessionStorage.removeItem(KEY); } catch (x) {}
          var msg = r.kind === 'interest' ? TX.okI : r.kind === 'advice' ? TX.okA : r.kind === 'group' || pick === 'one-to-one' ? TX.okC : TX.okO;
          var h = el('h2', { tabindex: '-1', text: TX.ok });
          form.replaceWith(el('div', { class: 'done light' }, h, el('p', null, TX.okRef + ' ', el('b', null, bdi(r.ref))), el('p', { text: msg }), wa(TX.okMsg + ' ' + r.ref, 'cbtn ink', TX.okWa), el('a', { href: 'courses.html', text: TX.okBack }))); h.focus(); h.scrollIntoView({ block: 'center' });
        }).catch(function (x) { btn.disabled = false; btn.textContent = TX.send; top.textContent = TX.e[x && x.message] || TX.e.busy; });
      });
      root.append(el('h1', { text: TX.r }), el('p', { text: TX.rp }), form);
    }).catch(function (e) { if (window.console) console.error(e); failed(root); });
  }

  /* the four levels, for the home page */
  function strip(target) { load().then(function (D) { S.clear(target).appendChild(bridge(D, true, 'en')); if (inLang(D, 'it').length) target.appendChild(el('p', { class: 'itlink' }, el('a', { class: 'cbtn out', href: 'courses.html#it', text: TX.itHome }))); }).catch(function () { S.clear(target); }); }

  window.SBCatalogue = { catalogue: catalogue, course: course, register: register, strip: strip };
})();
