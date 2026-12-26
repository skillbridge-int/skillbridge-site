(function () {
  var SPECS = ['Banking & Finance', 'Economics', 'Accounting', 'E-commerce', 'The Business Environment', 'Administration & Management', 'English Language & ELT'];
  var W = {
    en: {
      kicker: 'SkillBridge Business English · Academic contributors',
      title: 'Contribute to SkillBridge Business English',
      subtitle: 'A three-book Business English series that takes learners from the Arab region to the wider business world. We invite academics and subject specialists to write, edit or review the parts that match their field, credited under their own name.',
      cta: 'Send your proposal',
      intro1: 'SkillBridge Business English: Finance, Banking & the Business World is a coursebook series by SkillBridge International in three levels: Book One, Foundations (A2+); Book Two, Building Up (B1); and Book Three, Professional (B2). Every level covers the same strands in greater depth, so learners meet each subject again as their English grows.',
      intro2: 'The series is practical. Alongside the language of everyday business, it introduces the operational side of trade: international payments, letters of credit, e-commerce, and the work of exporters, with real examples that start in Libya, Egypt and the Gulf and move on to Europe, the Americas and Asia.',
      intro3: 'A book like this needs real expertise behind every page. We are inviting university academics, researchers and senior practitioners, and specialists in English language teaching, including native speakers of English, to bring their knowledge to the series.',
      intro4: 'You choose the subject and the task. Everything can be done from your own desk, and your contribution is credited in the book’s Contributors section, with your name and, if you wish, your photo.',
      peek_h: 'The series',
      peek_p: 'Book One is designed unit by unit, and Books Two and Three are in preparation. Each book has its own colour, used on the cover and on the frames and boxes inside.',
      pk1: 'Book One · Foundations · A2+', pk2: 'Book Two · Building Up · B1', pk3: 'Book Three · Professional · B2', pk4: 'Inside Book One: ways to pay',
      specs_h: 'Choose your specialty',
      specs_p: 'The series is organised around these fields. Pick the one closest to your expertise; the examples show what the books already cover and where help is most useful.',
      specs: [
        ['Banking & Finance', 'Banking services, international payments and letters of credit, and a section on Islamic finance within the banking unit.'],
        ['Economics', 'Sectors of the economy, trade, comparative and absolute advantage, exchange rates and import-dependent markets.'],
        ['Accounting', 'Costs, prices and invoices, basic financial documents, and the language used to report figures.'],
        ['E-commerce', 'Selling online, digital and mobile payments, cross-border orders and delivery.'],
        ['The Business Environment', 'Types of company, regulation, global trade and the export process from first order to final delivery.'],
        ['Administration & Management', 'Departments and roles, workplace communication, customer service and meetings.'],
        ['English Language & ELT', 'Language accuracy, grading by level, exercises and activities, for holders of MA or PhD degrees in English and native speakers.']
      ],
      kinds_h: 'Three ways to contribute',
      kinds_p: 'You can choose one task or more. Academics decide what they take on.',
      k1_tag: 'Writing', k1_t: 'Write a section', k1_p: 'A reading text, a case study, a set of real-world examples, or a short explanation of a concept in your field, written for the level of the book. The editors adapt the language to the level with you.',
      k2_tag: 'Editing', k2_t: 'Edit language and level', k2_p: 'For English specialists: check the accuracy, naturalness and grading of units, exercises and audio scripts, and suggest improvements.',
      k3_tag: 'Reviewing', k3_t: 'Review the subject content', k3_p: 'For subject specialists: read the units in your field and confirm that terms, figures, processes and examples are accurate and up to date.',
      guide_h: 'What a strong proposal includes',
      guide: ['<b>Your field and the task you choose</b>: writing, editing or reviewing.','<b>Which book or level</b> you have in mind, or say you are open to any.','<b>A short outline</b> of what you would write, or which units you would edit or review.','<b>One concrete example</b> you would use, a case, a document or a process.','<b>The time you can give</b>, so the editors can plan with you.'],
      sample_note: 'Example written by our editors · not a real proposal',
      sample_t: 'Letters of credit, step by step',
      sample_p1: 'I teach international trade finance and would like to write a one-page reading for Book Two on how a letter of credit protects both the importer and the exporter. It would follow one real-style shipment of olive oil from Tunisia to Italy, from the sales contract to payment against documents.',
      sample_p2: 'I can also review the banking unit for accuracy, including the terms used in the Islamic finance section. I could give about six hours a month over the next three months.',
      sample_after: 'This is how a proposal might look. Yours should describe your own field and the task you choose.',
      proc_h: 'How it works',
      steps: ['<b>We confirm receipt.</b> Every proposal gets a reference code, shown when you send it.','<b>The editors read every proposal</b> and match it with the units and levels where it fits best.','<b>We agree the task with you</b>: the scope, the level and a realistic schedule.','<b>Your work is edited for the book’s level and style.</b> Any substantial change is discussed with you, and you approve the final version.','<b>You are credited</b> in the Contributors section, with your name, position and institution, and your photo if you wish.'],
      rights_h: 'Your rights',
      rights: ['<b>You keep the copyright</b> in anything you write. Submitting does not transfer it to SkillBridge.','<b>If your text is used, SkillBridge publishes it first.</b> For two years from first publication, only SkillBridge publishes it; after that you may republish it anywhere, crediting the book.','<b>Your work is always credited to you</b>, under the name you choose.','<b>No guarantee of inclusion.</b> We may not be able to use every proposal, and we will tell you either way.'],
      form_h: 'Send your proposal',
      form_p: 'It takes about 10 minutes. A proposal is enough at this stage; the full text comes later, once the task is agreed.',
      sa: 'A · About you', sb: 'B · Your proposal', sc: 'C · Consent and publication',
      f_full_name: 'Full name *', f_publication_name: 'Name for publication', h_publication_name: 'As it should appear in the book, with your title if you wish (for example, Dr).',
      f_email: 'Email *', f_phone: 'Phone / WhatsApp (optional)', f_country: 'Country *', f_city: 'City',
      f_position: 'Current position *', h_position: 'For example: Associate Professor of Finance, Senior Lecturer in Economics, Head of Trade Finance.', f_organisation: 'University or institution *',
      f_degree: 'Highest degree *', f_field: 'Field of your degree *', h_field: 'For example: Banking and Finance, Applied Linguistics.',
      f_years: 'Years of academic or professional experience *', f_english: 'Your English',
      f_profile: 'Profile link (optional)', h_profile: 'A university page, ORCID, Google Scholar or LinkedIn profile.',
      f_bio: 'Short professional biography *', h_bio: 'About 50–100 words, written in the third person, for the Contributors section.',
      f_photo: 'Professional photo (optional)', h_photo: 'JPG, PNG or WebP, up to 3 MB. Used only if you are credited and you approve.',
      f_category: 'Your specialty *', f_roles: 'What would you like to do? *', f_books: 'Which book? *',
      roles: [['write', 'Write a section'], ['edit', 'Edit language and level'], ['review', 'Review the subject content']],
      books: [['1', 'Book One · Foundations (A2+)'], ['2', 'Book Two · Building Up (B1)'], ['3', 'Book Three · Professional (B2)'], ['any', 'Any book']],
      f_title: 'Proposed topic *', h_title: 'In a few words, for example: letters of credit for importers.',
      f_body: 'Your proposal *', h_body: 'At least 60 words: what you would write, edit or review, and one example you would use.',
      f_context: 'Your availability (optional)', h_context: 'For example: about six hours a month, from February.',
      words: 'words',
      degrees: ['PhD or doctorate', 'Master’s degree', 'Bachelor’s degree and professional qualification', 'Other'],
      years: ['Less than 5', '5–10', '11–20', 'More than 20'],
      english: ['First language', 'Advanced or proficient', 'Other'],
      sc_p: 'Please read and tick each statement. They protect you and the book.',
      consents: [
        ['consent_original', 'Anything I write for the book will be my own original work.'],
        ['consent_rights', 'It will not copy anyone else’s work, and any data or example I use can be published.'],
        ['consent_edit', 'SkillBridge International may edit my work for the book’s level, length and style. Any substantial change will be discussed with me, and I will approve the final version before publication.'],
        ['consent_credit', 'If I am credited, SkillBridge International may publish my name, position, institution and approved biography, and my photo if I sent one.'],
        ['consent_no_guarantee', 'I understand that sending a proposal does not guarantee that it will be used.'],
        ['consent_licence', 'I keep the copyright in anything I write and will always be credited as its author. If it is used, I give SkillBridge International the exclusive right to publish it first, in print and digital editions of SkillBridge Business English, for two years from first publication; after that I may republish it elsewhere, crediting the book, and SkillBridge may keep it in the series and its later editions.']
      ],
      ai_h: 'Use of AI tools (optional)', ai_p: 'Honest answers are welcome and do not count against you.',
      ai: [['none', 'I did not use AI tools.'], ['language', 'I used AI only to check language, grammar or spelling.'], ['ideas', 'I used AI to help with ideas, structure or drafting.'], ['other', 'Other (please explain below).']],
      ai_details: 'Details (optional)',
      send: 'Send my proposal', sending: 'Sending…',
      privacy: 'Your details are used only for the editorial process and, if you agree and are credited, for the Contributors section. They are never published or shared without your consent.',
      e_missing: 'Please fill in all the fields marked *.', e_email: 'Please enter a valid email address.', e_short: 'Your proposal needs at least 60 words.',
      e_long: 'Your proposal is too long. Please keep it under 2,500 words.', e_consent: 'Please tick all six consent statements.',
      e_roles: 'Please choose at least one task.', e_books: 'Please choose at least one book, or Any book.',
      e_photo: 'The photo must be a JPG, PNG or WebP file under 3 MB.', e_upload: 'The photo could not be uploaded. You can send the form without it.',
      e_too_many: 'We have already received three submissions from this email today. Please try again tomorrow.', e_busy: 'Please try again in a few minutes.',
      e_generic: 'Something went wrong. Please try again, or contact us on WhatsApp.',
      saved: 'Draft saved on this device.',
      done_h: 'Thank you for your proposal', done_p: 'We have received it safely. Please keep your reference code. The editors will read your proposal and contact you by email, whatever the decision.', done_code: 'Your reference code'
    },
    ar: {
      kicker: 'SkillBridge Business English · المساهمون الأكاديميون',
      title: 'شارك في سلسلة SkillBridge Business English',
      subtitle: 'سلسلة من ثلاثة كتب في الإنجليزية للأعمال تنتقل بالمتعلّم من المنطقة العربية إلى عالم الأعمال الأوسع. ندعو الأكاديميين والمتخصصين إلى كتابة الأجزاء التي تناسب تخصصهم أو تحريرها أو مراجعتها، مع ذكر أسمائهم عليها.',
      cta: 'أرسل مقترحك',
      intro1: 'سلسلة SkillBridge Business English: Finance, Banking & the Business World سلسلة كتب تعليمية من SkillBridge International في ثلاثة مستويات: الكتاب الأول Foundations (A2+)، والكتاب الثاني Building Up (B1)، والكتاب الثالث Professional (B2). ويتناول كل مستوى المحاور نفسها بعمق أكبر، فيعود المتعلّم إلى كل موضوع كلما تقدّمت لغته.',
      intro2: 'السلسلة عملية؛ فإلى جانب لغة الأعمال اليومية تعرّف المتعلّم بالجانب التشغيلي للتجارة: المدفوعات الدولية، والاعتمادات المستندية، والتجارة الإلكترونية، وعمل المصدّرين، بأمثلة حقيقية تبدأ من ليبيا ومصر والخليج ثم تنتقل إلى أوروبا والأمريكتين وآسيا.',
      intro3: 'كتاب كهذا يحتاج إلى خبرة حقيقية خلف كل صفحة. لذلك ندعو الأكاديميين في الجامعات والباحثين والممارسين ذوي الخبرة، والمتخصصين في تعليم اللغة الإنجليزية ومنهم الناطقون بها لغةً أولى، إلى إثراء السلسلة بمعرفتهم.',
      intro4: 'أنت تختار التخصص والمهمة، ويمكن إنجاز كل شيء من مكتبك، ويُذكر إسهامك في قسم المساهمين بالكتاب باسمك، وبصورتك إن رغبت.',
      peek_h: 'السلسلة',
      peek_p: 'صُمّم الكتاب الأول وحدةً وحدة، والكتابان الثاني والثالث قيد الإعداد. ولكل كتاب لونه الخاص على الغلاف وفي الإطارات والمربعات داخله.',
      pk1: 'الكتاب الأول · Foundations · A2+', pk2: 'الكتاب الثاني · Building Up · B1', pk3: 'الكتاب الثالث · Professional · B2', pk4: 'من داخل الكتاب الأول: وسائل الدفع',
      specs_h: 'اختر تخصصك',
      specs_p: 'تُنظَّم السلسلة حول هذه المجالات. اختر الأقرب إلى خبرتك؛ والأمثلة توضّح ما تغطيه الكتب وأين تكون المساعدة أنفع.',
      specs: [
        ['الصيرفة والتمويل · Banking & Finance', 'الخدمات المصرفية، والمدفوعات الدولية والاعتمادات المستندية، وقسم عن التمويل الإسلامي ضمن وحدة الصيرفة.'],
        ['الاقتصاد · Economics', 'قطاعات الاقتصاد، والتجارة، والميزة النسبية والمطلقة، وأسعار الصرف، والأسواق المعتمدة على الاستيراد.'],
        ['المحاسبة · Accounting', 'التكاليف والأسعار والفواتير، والمستندات المالية الأساسية، ولغة عرض الأرقام.'],
        ['التجارة الإلكترونية · E-commerce', 'البيع عبر الإنترنت، والدفع الرقمي والدفع بالهاتف، والطلبات العابرة للحدود والتوصيل.'],
        ['بيئة الأعمال · The Business Environment', 'أنواع الشركات، والتنظيم، والتجارة العالمية، ومراحل التصدير من أول طلب إلى التسليم.'],
        ['الإدارة · Administration & Management', 'الأقسام والوظائف، والتواصل في العمل، وخدمة العملاء، والاجتماعات.'],
        ['اللغة الإنجليزية وتعليمها · English Language & ELT', 'دقة اللغة، والتدرّج حسب المستوى، والتمارين والأنشطة؛ لحملة الماجستير أو الدكتوراه في الإنجليزية والناطقين بها.']
      ],
      kinds_h: 'ثلاث طرق للمساهمة',
      kinds_p: 'يمكنك اختيار مهمة واحدة أو أكثر؛ فالأكاديمي هو من يقرّر ما يتولّاه.',
      k1_tag: 'كتابة', k1_t: 'كتابة جزء', k1_p: 'نص قراءة، أو دراسة حالة، أو أمثلة واقعية، أو شرح موجز لمفهوم في تخصصك، مكتوب لمستوى الكتاب. ويعمل المحرّرون معك على مواءمة اللغة مع المستوى.',
      k2_tag: 'تحرير', k2_t: 'تحرير اللغة والمستوى', k2_p: 'لمتخصصي اللغة الإنجليزية: مراجعة دقة الوحدات والتمارين ونصوص الاستماع وسلاستها وتدرّجها، واقتراح التحسينات.',
      k3_tag: 'مراجعة', k3_t: 'مراجعة المحتوى العلمي', k3_p: 'للمتخصصين في المجالات: قراءة وحدات تخصصك والتأكد من دقة المصطلحات والأرقام والإجراءات والأمثلة وحداثتها.',
      guide_h: 'ماذا يتضمّن المقترح الجيد؟',
      guide: ['<b>تخصصك والمهمة التي تختارها:</b> كتابة أو تحرير أو مراجعة.','<b>الكتاب أو المستوى</b> الذي تفكّر فيه، أو أنك منفتح على أيٍّ منها.','<b>مخطط موجز</b> لما ستكتبه، أو للوحدات التي ستحرّرها أو تراجعها.','<b>مثال ملموس واحد</b> ستستخدمه: حالة أو مستند أو إجراء.','<b>الوقت الذي تستطيع تخصيصه</b> ليخطّط المحرّرون معك.'],
      sample_note: 'مثال كتبه المحرّرون للتوضيح · ليس مقترحًا حقيقيًا',
      sample_after: 'هكذا قد يبدو المقترح. اكتب أنت عن تخصصك والمهمة التي تختارها، ويُفضّل بالإنجليزية.',
      proc_h: 'كيف تسير العملية',
      steps: ['<b>نؤكّد الاستلام.</b> يحصل كل مقترح على رمز مرجعي يظهر لك عند الإرسال.','<b>يقرأ المحرّرون كل مقترح</b> ويربطونه بالوحدات والمستويات الأنسب له.','<b>نتفق معك على المهمة:</b> نطاقها ومستواها وجدول زمني واقعي.','<b>يُحرَّر عملك بما يناسب مستوى الكتاب وأسلوبه،</b> ويُناقَش معك أي تغيير جوهري، وتوافق على الصيغة النهائية.','<b>يُذكر اسمك</b> في قسم المساهمين مع مسمّاك ومؤسستك، وصورتك إن رغبت.'],
      rights_h: 'حقوقك',
      rights: ['<b>تحتفظ بحقوق التأليف</b> في كل ما تكتبه، ولا يعني الإرسال نقلها إلى SkillBridge.','<b>إن استُخدم نصّك تنشره SkillBridge أولًا.</b> فتنفرد SkillBridge بنشره مدة سنتين من أول نشر، ثم يحق لك إعادة نشره في أي مكان مع الإشارة إلى الكتاب.','<b>يُنسب عملك إليك دائمًا</b> بالاسم الذي تختاره.','<b>لا يُضمن الإدراج.</b> قد لا نتمكّن من استخدام كل مقترح، وسنبلغك بالنتيجة في كل الأحوال.'],
      form_h: 'أرسل مقترحك',
      form_p: 'يستغرق الأمر نحو 10 دقائق. يكفي المقترح في هذه المرحلة، ويأتي النص الكامل لاحقًا بعد الاتفاق على المهمة.',
      sa: 'أ · بياناتك', sb: 'ب · مقترحك', sc: 'ج · الموافقة والنشر',
      f_full_name: 'الاسم الكامل *', f_publication_name: 'الاسم الذي يُنشر', h_publication_name: 'كما يجب أن يظهر في الكتاب، مع اللقب العلمي إن رغبت (مثل د.).',
      f_email: 'البريد الإلكتروني *', f_phone: 'الهاتف / واتساب (اختياري)', f_country: 'البلد *', f_city: 'المدينة',
      f_position: 'المسمّى الحالي *', h_position: 'مثلًا: أستاذ مشارك في التمويل، محاضر أول في الاقتصاد، رئيس قسم تمويل التجارة.', f_organisation: 'الجامعة أو المؤسسة *',
      f_degree: 'أعلى مؤهل علمي *', f_field: 'تخصص المؤهل *', h_field: 'مثلًا: المصارف والتمويل، اللسانيات التطبيقية.',
      f_years: 'سنوات الخبرة الأكاديمية أو المهنية *', f_english: 'مستواك في الإنجليزية',
      f_profile: 'رابط تعريفي (اختياري)', h_profile: 'صفحتك في الجامعة، أو ORCID، أو Google Scholar، أو LinkedIn.',
      f_bio: 'نبذة مهنية قصيرة *', h_bio: 'نحو 50–100 كلمة بصيغة الغائب لقسم المساهمين، ويُفضّل بالإنجليزية.',
      f_photo: 'صورة شخصية مهنية (اختياري)', h_photo: 'JPG أو PNG أو WebP حتى 3 ميغابايت، ولا تُستخدم إلا إذا ذُكر اسمك ووافقت.',
      f_category: 'تخصصك *', f_roles: 'ماذا تودّ أن تفعل؟ *', f_books: 'أي كتاب؟ *',
      roles: [['write', 'كتابة جزء'], ['edit', 'تحرير اللغة والمستوى'], ['review', 'مراجعة المحتوى العلمي']],
      books: [['1', 'الكتاب الأول · Foundations (A2+)'], ['2', 'الكتاب الثاني · Building Up (B1)'], ['3', 'الكتاب الثالث · Professional (B2)'], ['any', 'أي كتاب']],
      f_title: 'الموضوع المقترح *', h_title: 'بكلمات قليلة، مثلًا: الاعتمادات المستندية للمستوردين.',
      f_body: 'مقترحك *', h_body: '60 كلمة على الأقل: ما ستكتبه أو تحرّره أو تراجعه، ومثال واحد ستستخدمه. ويُفضّل بالإنجليزية.',
      f_context: 'الوقت المتاح لك (اختياري)', h_context: 'مثلًا: نحو ست ساعات شهريًا ابتداءً من فبراير.',
      words: 'كلمة',
      degrees: ['دكتوراه', 'ماجستير', 'بكالوريوس مع مؤهل مهني', 'غير ذلك'],
      years: ['أقل من 5', '5–10', '11–20', 'أكثر من 20'],
      english: ['لغة أولى', 'متقدّم أو متمكّن', 'غير ذلك'],
      sc_p: 'يرجى قراءة كل بند والتأشير عليه، فهي تحميك وتحمي الكتاب.',
      consents: [
        ['consent_original', 'كل ما أكتبه للكتاب سيكون من عملي الأصيل.'],
        ['consent_rights', 'لن ينقل عمل غيري، وأي بيانات أو أمثلة أستخدمها قابلة للنشر.'],
        ['consent_edit', 'يحق لـ SkillBridge International تحرير عملي بما يناسب مستوى الكتاب وطوله وأسلوبه، على أن يُناقَش معي أي تغيير جوهري، وأن أوافق على الصيغة النهائية قبل النشر.'],
        ['consent_credit', 'إن ذُكر اسمي يحق لـ SkillBridge International نشر اسمي ومسمّاي ومؤسستي والنبذة المعتمدة، وصورتي إن أرسلتها.'],
        ['consent_no_guarantee', 'أفهم أن إرسال المقترح لا يضمن استخدامه.'],
        ['consent_licence', 'أحتفظ بحقوق التأليف في كل ما أكتبه ويُنسب إليّ تأليفه دائمًا. وإن استُخدم، أمنح SkillBridge International الحق الحصري في نشره أولًا في الطبعات الورقية والرقمية من سلسلة SkillBridge Business English لمدة سنتين من أول نشر، يحق لي بعدها إعادة نشره في مكان آخر مع الإشارة إلى الكتاب، ويحق لـ SkillBridge إبقاؤه في السلسلة وطبعاتها اللاحقة.']
      ],
      ai_h: 'استخدام أدوات الذكاء الاصطناعي (اختياري)', ai_p: 'نرحّب بالإجابة الصادقة ولا تُحتسب ضدّك.',
      ai: [['none', 'لم أستخدم أدوات الذكاء الاصطناعي.'], ['language', 'استخدمتها فقط لتدقيق اللغة أو القواعد أو الإملاء.'], ['ideas', 'استخدمتها للمساعدة في الأفكار أو البناء أو الصياغة.'], ['other', 'غير ذلك (يرجى التوضيح أدناه).']],
      ai_details: 'تفاصيل (اختياري)',
      send: 'أرسل مقترحي', sending: 'جارٍ الإرسال…',
      privacy: 'تُستخدم بياناتك لأغراض التحرير فقط، ولذكر اسمك في قسم المساهمين إن وافقت، ولا تُنشر أو تُشارك دون موافقتك.',
      e_missing: 'يرجى تعبئة جميع الحقول المعلّمة بـ *.', e_email: 'يرجى كتابة بريد إلكتروني صحيح.', e_short: 'يحتاج مقترحك إلى 60 كلمة على الأقل.',
      e_long: 'المقترح طويل جدًا، يرجى ألّا يتجاوز 2,500 كلمة.', e_consent: 'يرجى التأشير على بنود الموافقة الستة جميعها.',
      e_roles: 'يرجى اختيار مهمة واحدة على الأقل.', e_books: 'يرجى اختيار كتاب واحد على الأقل، أو «أي كتاب».',
      e_photo: 'يجب أن تكون الصورة بصيغة JPG أو PNG أو WebP وأقل من 3 ميغابايت.', e_upload: 'تعذّر رفع الصورة، ويمكنك إرسال النموذج دونها.',
      e_too_many: 'وصلتنا اليوم ثلاث مشاركات من هذا البريد، يرجى المحاولة غدًا.', e_busy: 'يرجى المحاولة بعد دقائق.',
      e_generic: 'حدث خطأ. حاول مرة أخرى أو تواصل معنا عبر واتساب.',
      saved: 'حُفظت المسودة على هذا الجهاز.',
      done_h: 'شكرًا لمقترحك', done_p: 'وصلنا مقترحك بأمان. احتفظ بالرمز المرجعي، وسيقرأ المحرّرون مقترحك ويتواصلون معك عبر البريد الإلكتروني أيًّا كان القرار.', done_code: 'رمزك المرجعي'
    }
  };
  var L = SB.lang === 'ar' ? 'ar' : 'en', w = W[L];
  function k(key) { return w[key] !== undefined ? w[key] : W.en[key]; }
  var $ = function (id) { return document.getElementById(id); };
  document.title = k('title') + ' · SkillBridge International';
  document.querySelectorAll('[data-k]').forEach(function (n) { n.textContent = k(n.getAttribute('data-k')); });

  k('specs').forEach(function (s) {
    var d = document.createElement('div'); d.className = 'cb-spec';
    var b = document.createElement('b'); b.textContent = s[0];
    var t = document.createElement('span'); t.textContent = s[1];
    d.appendChild(b); d.appendChild(t); $('specs').appendChild(d);
  });
  ['steps', 'rights'].forEach(function (id) { k(id).forEach(function (s) { var li = document.createElement('li'); li.innerHTML = s; $(id).appendChild(li); }); });
  k('guide').forEach(function (g, i) { var li = document.createElement('li'); var n = document.createElement('span'); n.textContent = i + 1; var t = document.createElement('div'); t.innerHTML = g; li.appendChild(n); li.appendChild(t); $('guide').appendChild(li); });

  function fill(sel, labels, values) { $(sel).appendChild(new Option('', '')); labels.forEach(function (lab, i) { $(sel).appendChild(new Option(lab, values ? values[i] : W.en[sel === 'years_experience' ? 'years' : sel === 'degree' ? 'degrees' : 'english'][i])); }); }
  fill('degree', k('degrees')); fill('years_experience', k('years')); fill('english', k('english'));
  var specLabels = L === 'ar' ? W.ar.specs.map(function (s) { return s[0]; }) : SPECS;
  fill('category', specLabels, SPECS);

  function checks(id, items) {
    items.forEach(function (it) {
      var l = document.createElement('label'); var i = document.createElement('input'); i.type = 'checkbox'; i.name = id; i.value = it[0];
      l.appendChild(i); l.appendChild(document.createTextNode(it[1])); $(id).appendChild(l);
    });
  }
  checks('roles', k('roles')); checks('books', k('books'));

  k('consents').forEach(function (c) {
    var l = document.createElement('label'); l.className = 'cb-check';
    var i = document.createElement('input'); i.type = 'checkbox'; i.id = c[0];
    var s = document.createElement('span'); s.textContent = c[1]; l.appendChild(i); l.appendChild(s); $('consents').appendChild(l);
  });
  k('ai').forEach(function (a) {
    var l = document.createElement('label'); var i = document.createElement('input'); i.type = 'radio'; i.name = 'ai'; i.value = a[0];
    l.appendChild(i); l.appendChild(document.createTextNode(a[1])); $('ai').appendChild(l);
  });

  function wc(s) { s = s.trim(); return s ? s.split(/\s+/).length : 0; }
  function counter(id, out) { var f = function () { $(out).innerHTML = '<b>' + wc($(id).value) + '</b> ' + k('words'); }; $(id).addEventListener('input', f); f(); }
  counter('body', 'body_c'); counter('bio', 'bio_c');

  var DRAFT = ['full_name', 'publication_name', 'email', 'phone', 'country', 'city', 'position', 'organisation', 'field', 'profile_url', 'bio', 'title', 'body', 'context'];
  function store() { try { var d = {}; DRAFT.forEach(function (id) { d[id] = $(id).value; }); localStorage.setItem('sbe_draft', JSON.stringify(d)); $('body_c').innerHTML = '<b>' + wc($('body').value) + '</b> ' + k('words') + ' · ' + k('saved'); } catch (e) {} }
  try { var old = JSON.parse(localStorage.getItem('sbe_draft') || 'null'); if (old) { DRAFT.forEach(function (id) { if (old[id] && !$(id).value) $(id).value = old[id]; }); $('body').dispatchEvent(new Event('input')); $('bio').dispatchEvent(new Event('input')); } } catch (e) {}
  var tmr; DRAFT.forEach(function (id) { $(id).addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(store, 800); }); });

  SB.mount('');

  function v(id) { return $(id).value.trim(); }
  function picked(name) { return [].slice.call(document.querySelectorAll('input[name=' + name + ']:checked')).map(function (i) { return i.value; }); }
  function uuid() { return (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); })); }

  $('cf').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('err'); err.textContent = '';
    var req = ['full_name', 'email', 'country', 'position', 'organisation', 'degree', 'field', 'years_experience', 'bio', 'category', 'title', 'body'];
    for (var i = 0; i < req.length; i++) if (v(req[i]).length < 2) { err.textContent = k('e_missing'); $(req[i]).focus(); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email'))) { err.textContent = k('e_email'); $('email').focus(); return; }
    var roles = picked('roles'), books = picked('books');
    if (!roles.length) { err.textContent = k('e_roles'); return; }
    if (!books.length) { err.textContent = k('e_books'); return; }
    var n = wc(v('body')); if (n < 60) { err.textContent = k('e_short'); $('body').focus(); return; }
    if (n > 2500) { err.textContent = k('e_long'); return; }
    var cs = k('consents').map(function (c) { return c[0]; });
    if (!cs.every(function (id) { return $(id).checked; })) { err.textContent = k('e_consent'); return; }
    var file = $('photo').files[0], ext = null;
    if (file) { ext = ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' })[file.type]; if (!ext || file.size > 3145728) { err.textContent = k('e_photo'); return; } }
    var b = $('send'); b.disabled = true; b.textContent = k('sending');
    var up = file ? SB.upload('contributor-photos', 'inbox/' + uuid() + '.' + ext, file) : Promise.resolve(null);
    up.then(function (path) {
      var ai = document.querySelector('input[name=ai]:checked');
      var p = { photo_path: path, website: $('website').value, lang: L, ai_use: ai ? ai.value : null, ai_use_details: v('ai_use_details'), roles: roles, books: books };
      ['full_name', 'publication_name', 'email', 'phone', 'country', 'city', 'position', 'organisation', 'degree', 'field', 'years_experience', 'english', 'profile_url', 'bio', 'category', 'title', 'body', 'context'].forEach(function (id) { p[id] = v(id); });
      cs.forEach(function (id) { p[id] = true; });
      return SB.rpc('submit_academic_contribution', { p: p });
    }, function () { throw new Error('upload'); }).then(function (r) {
      try { localStorage.removeItem('sbe_draft'); } catch (e) {}
      var box = $('formbox'); box.innerHTML = '';
      var d = document.createElement('div'); d.className = 'cb-done';
      d.innerHTML = '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#e8a13a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 5c15 0 27 11 27 26S47 59 31 59 5 46 6 31 17 4 33 6"/><path d="M19 33c4 3 7 6 9 10 6-11 12-18 19-23"/></svg>';
      var h = document.createElement('h3'); h.textContent = k('done_h');
      var p1 = document.createElement('p'); p1.textContent = k('done_p');
      var p2 = document.createElement('p'); p2.textContent = k('done_code') + ': '; var c = document.createElement('span'); c.className = 'code'; c.textContent = r.code; p2.appendChild(c);
      d.appendChild(h); d.appendChild(p2); d.appendChild(p1); box.appendChild(d); box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function (x) {
      var m = String(x && x.message || '');
      var key = m === 'upload' ? 'e_upload' : /^missing/.test(m) ? 'e_missing' : ({ email: 'e_email', too_short: 'e_short', too_long: 'e_long', consent: 'e_consent', roles: 'e_roles', books: 'e_books', too_many: 'e_too_many', busy: 'e_busy' })[m] || 'e_generic';
      err.textContent = k(key); b.disabled = false; b.textContent = k('send');
    });
  });
})();
