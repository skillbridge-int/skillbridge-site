/* The level test: questions (language, reading, listening), a short piece of writing, and recorded speaking. */
(function () {
  var ar = SB.lang === 'ar', el = SB.el, root = document.getElementById('root'), KEY = 'sb_level_test_live', LIMIT = 45 * 60, CODE = new URLSearchParams(location.search).get('k') || '';
  var X = ar ? {
    title: 'اختبار تحديد المستوى في الإنجليزية', free: 'اختبار واحد مجاني يحدد المستوى الفرعي الذي تبدأ منه.',
    parts: [['الأسئلة', 'قواعد ومفردات وقراءة واستماع. 40 سؤالًا، من 25 إلى 35 دقيقة. تتغير الأسئلة حسب إجاباتك.'], ['الكتابة', 'رسالة أو نص قصير تكتبه في الصفحة.'], ['التحدث', 'ثلاثة أسئلة تسجّل إجاباتها بصوتك. لا حاجة إلى انتظار معلّم.']],
    after: 'يراجع معلّم كتابتك وتسجيلاتك، وتصلك النتيجة خلال 48 ساعة.', name: 'الاسم الكامل', nameErr: 'اكتب اسمك.', phone: 'رقم واتساب', phoneErr: 'اكتب رقم واتساب صحيحًا مع رمز الدولة، مثل ‎+218 91 234 5678.', agree: 'أوافق على أن يحفظ SkillBridge إجاباتي وتسجيلات صوتي لتحديد مستواي. يمكنني طلب حذفها في أي وقت. إذا كان عمري أقل من 18 سنة فقد وافق وليّ أمري.', agreeErr: 'ضع علامة على الموافقة لتبدأ.', closed: 'يُفتح هذا الاختبار برابط خاص', closedP: 'اطلب الرابط منا على واتساب.', wa: 'راسلنا على واتساب', many: 'أُجري الاختبار بهذا الرقم عدة مرات اليوم. حاول غدًا أو راسلنا على واتساب.', busy: 'يجري الاختبار الآن عدد كبير من الأشخاص. حاول بعد قليل.', net: 'لم نتمكن من الاتصال. إجاباتك محفوظة على هذا الجهاز. تحقق من الإنترنت ثم حاول مرة أخرى.', gone: 'انتهت مدة هذا الاختبار. ابدأ اختبارًا جديدًا.', upl: 'جارٍ حفظ التسجيل…', uplNo: 'لم يُحفظ التسجيل. تحقق من الإنترنت ثم اضغط «حاول مرة أخرى».', begin: 'ابدأ الاختبار', zero: 'أبدأ من الصفر، ولا أعرف الإنجليزية', resume: 'لديك اختبار لم يكتمل.', go: 'أكمل الاختبار', fresh: 'ابدأ من جديد',
    check: 'قبل أن تبدأ', chk: ['اجلس في مكان هادئ، واستخدم سماعات إن أمكن.', 'أجب وحدك، دون قاموس أو مترجم أو مساعدة. إذا بدأت من مستوى أعلى من مستواك فستكون الدروس صعبة عليك.', 'إذا لم تعرف الإجابة فاختر «لا أعرف». لا يمكن الرجوع إلى سؤال سابق.', 'نستخدم إجاباتك وتسجيلاتك لتحديد مستواك فقط، ولا يراها إلا معلّمو SkillBridge وإدارته.'], sound: 'جرّب الصوت', mic: 'جرّب الميكروفون', micOk: 'الميكروفون يعمل.', micNo: 'لا يمكن استخدام الميكروفون هنا. أكمل الاختبار، وسنسجّل جزء التحدث معك لاحقًا على واتساب.', ready: 'أنا جاهز',
    q: 'السؤال', of: 'من 40', left: 'الوقت المتبقي', dunno: 'لا أعرف', next: 'التالي', readT: 'اقرأ النص وأجب عن الأسئلة.', listenT: 'استمع وأجب عن الأسئلة. يمكنك الاستماع مرتين.', play: 'شغّل التسجيل', again: 'استمع مرة أخرى', playing: 'التسجيل يعمل', noplay: 'استمعت مرتين', choose: 'أجب عن كل سؤال أو اختر «لا أعرف».', complete: 'أكمل الجملة.',
    w: 'الكتابة', wp: 'اكتب بالإنجليزية بكلماتك أنت. لا يمكن لصق نص.', target: 'المطلوب', words: 'كلمة', min: 'دقيقة تقريبًا', wfew: 'نصك قصير جدًا. اكتب المزيد إن استطعت، أو تابع.', send: 'احفظ وتابع',
    s: 'التحدث', sp: 'سجّل إجابة لكل سؤال، من 20 ثانية إلى دقيقة. يمكنك إعادة التسجيل مرة واحدة.', rec: 'ابدأ التسجيل', stop: 'أوقف التسجيل', redo: 'سجّل مرة أخرى', saved: 'حُفظت الإجابة', recording: 'يجري التسجيل', later: 'لا أستطيع التسجيل الآن', finish: 'أنهِ الاختبار', need: 'سجّل الإجابات الثلاث، أو اختر «لا أستطيع التسجيل الآن».',
    done: 'وصلتنا إجاباتك', doneP: 'يراجعها معلّم، وتصلك النتيجة على واتساب خلال 48 ساعة.', doneL: 'سنتواصل معك على واتساب لإكمال جزء التحدث.', one: 'تبدأ من Beginner 1 (مبتدئ 1)', oneP: 'هذه الدورة للذين يبدؤون من الصفر. لا تحتاج إلى إكمال الكتابة والتحدث.', see: 'شاهد دورة A1', retry: 'حاول مرة أخرى', saving: 'جارٍ الحفظ…'
  } : {
    title: 'English level test', free: 'One free test that shows the sub-level where you should start.',
    parts: [['Questions', 'Language, reading and listening. 40 questions, 25 to 35 minutes. The questions change with your answers.'], ['Writing', 'A short message or text that you type on the page.'], ['Speaking', 'Three questions. You record your answers, so there is no waiting for a teacher.']],
    after: 'A teacher checks your writing and your recordings. You get your result within 48 hours.', name: 'Full name', nameErr: 'Write your name.', phone: 'WhatsApp number', phoneErr: 'Write a correct WhatsApp number with the country code, like +218 91 234 5678.', agree: 'I agree that SkillBridge keeps my answers and voice recordings to find my level. I can ask for them to be deleted at any time. If I’m under 18, my parent or guardian agrees.', agreeErr: 'Tick the box to agree before you start.', closed: 'This test opens with a private link', closedP: 'Ask us for the link on WhatsApp.', wa: 'Write to us on WhatsApp', many: 'This number has been used for several tests today. Try tomorrow, or write to us on WhatsApp.', busy: 'Many people are taking the test right now. Try again in a little while.', net: 'We couldn’t connect. Your answers are kept on this device. Check your internet and try again.', gone: 'This test has expired. Start a new one.', upl: 'Saving the recording…', uplNo: 'The recording was not saved. Check your internet and press “Try again”.', begin: 'Start the test', zero: 'I’m starting from zero. I don’t know any English', resume: 'You have a test that isn’t finished.', go: 'Continue the test', fresh: 'Start again',
    check: 'Before you start', chk: ['Sit in a quiet place, and use headphones if you can.', 'Answer alone, with no dictionary, translator or help. If you start above your level, the classes will be too difficult for you.', 'If you don’t know an answer, choose “I don’t know”. You can’t go back to an earlier question.', 'We use your answers and recordings only to find your level. Only SkillBridge teachers and managers see them.'], sound: 'Try the sound', mic: 'Try the microphone', micOk: 'Your microphone works.', micNo: 'The microphone can’t be used here. Finish the test, and we will do the speaking part with you later on WhatsApp.', ready: 'I’m ready',
    q: 'Question', of: 'of 40', left: 'Time left', dunno: 'I don’t know', next: 'Next', readT: 'Read the text and answer the questions.', listenT: 'Listen and answer the questions. You can listen twice.', play: 'Play the recording', again: 'Listen again', playing: 'Playing', noplay: 'You have listened twice', choose: 'Answer each question, or choose “I don’t know”.', complete: 'Complete the sentence.',
    w: 'Writing', wp: 'Write in English, in your own words. You can’t paste text.', target: 'Write', words: 'words', min: 'minutes, more or less', wfew: 'Your text is very short. Write more if you can, or continue.', send: 'Save and continue',
    s: 'Speaking', sp: 'Record an answer to each question, from 20 seconds to one minute. You can record each answer again once.', rec: 'Start recording', stop: 'Stop recording', redo: 'Record again', saved: 'Answer saved', recording: 'Recording', later: 'I can’t record now', finish: 'Finish the test', need: 'Record all three answers, or choose “I can’t record now”.',
    done: 'We have your answers', doneP: 'A teacher checks them, and you get your result on WhatsApp within 48 hours.', doneL: 'We will contact you on WhatsApp to do the speaking part.', one: 'You start at Beginner 1', oneP: 'This course is for people who are starting from zero. You don’t need to do the writing and speaking.', see: 'See the A1 course', retry: 'Try again', saving: 'Saving…'
  };
  var S = null, tick = null, wide = { dir: 'ltr', lang: 'en' };
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function forget() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function screen(kids, cls) { clearInterval(tick); SB.clear(root); root.className = 'cat lt'; var w = el('div', { class: 'wrap ' + (cls || '') }, kids); root.appendChild(w); scrollTo(0, 0); var h = w.querySelector('h1,h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } return w; }
  function btn(t, fn, cls) { return el('button', { type: 'button', class: 'cbtn ' + (cls || ''), onclick: fn, text: t }); }
  /* the server keeps the test: it sends each set of questions, checks the answers and decides what comes next */
  function take(v) { var same = v.stage === 'ask' && S.groups && S.n === v.answered; S.id = v.id; S.name = v.name; S.stage = v.stage === 'ask' && !S.ready ? 'check' : v.stage; S.n = v.answered; if (!same) { S.groups = v.groups || null; S.picks = []; S.at = 0; } S.write = v.write || S.write; S.speak = v.speak || S.speak; S.first = v.first; if (v.stage === 'end') S.later = v.later; keep(); }
  function trouble(e) { var m = String(e && e.message); return m === 'too_many' ? X.many : m === 'busy' ? X.busy : m === 'not_open' ? X.closed + '. ' + X.closedP : X.net; }
  function call(fn, args, ok) {          // asks the server, and keeps the student's work if the connection fails
    screen([el('p', { role: 'status', text: X.saving })]);
    SB.rpc(fn, args).then(function (v) { take(v); (ok || resume)(); }, function (e) { if (String(e && e.message) === 'not_found') { forget(); return screen([el('h1', { text: X.gone }), btn(X.fresh, intro)], 'narrow'); } screen([el('h1', { text: X.net }), btn(X.retry, function () { call(fn, args, ok); })], 'narrow'); });
  }

  /* 1. first page */
  function intro() {
    var old = load(), nm = el('input', { id: 'lt_n', type: 'text', autocomplete: 'name', maxlength: 100 }), ph = el('input', { id: 'lt_p', type: 'tel', dir: 'ltr', autocomplete: 'tel', inputmode: 'tel', placeholder: '+218', maxlength: 25 }), ok = el('input', { type: 'checkbox', id: 'lt_c' }), web = el('input', { type: 'text', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true', class: 'lt-hp' }), er = el('p', { class: 'err', role: 'alert' }), busy = false;
    function no(n, t) { er.textContent = t; n.setAttribute('aria-invalid', 'true'); n.focus(); }
    function begin(zero) {
      if (busy) return; er.textContent = ''; [nm, ph, ok].forEach(function (x) { x.removeAttribute('aria-invalid'); });
      if (nm.value.trim().length < 2) return no(nm, X.nameErr); if (!/^[0-9+() -]{6,25}$/.test(ph.value.trim()) || ph.value.replace(/\D/g, '').length < 9) return no(ph, X.phoneErr); if (!ok.checked) return no(ok, X.agreeErr);
      busy = true; er.textContent = X.saving;
      SB.rpc('lt_begin', { p: { name: nm.value.trim(), phone: ph.value.trim(), lang: SB.lang, consent: 'true', zero: zero ? 'true' : '', code: CODE, website: web.value } }).then(function (v) { S = { left: LIMIT }; take(v); resume(); }, function (e) { busy = false; var m = String(e && e.message); er.textContent = m === 'bad_name' ? X.nameErr : m === 'bad_phone' ? X.phoneErr : trouble(e); });
    }
    screen([el('div', { class: 'lt-top' }, el('div', null, el('h1', { text: X.title }), el('p', { class: 'lead', text: X.free }), el('ol', { class: 'lt-parts' }, X.parts.map(function (p) { return el('li', null, el('b', { text: p[0] }), el('span', { text: p[1] })); })), el('p', { text: X.after })),
      el('div', { class: 'light lt-box' }, old && old.id ? [el('p', null, el('b', { text: old.name + (ar ? '، ' : ', ') }), X.resume), btn(X.go, function () { S = old; call('lt_state', { p_id: S.id }); }, 'ink'), btn(X.fresh, function () { forget(); intro(); }, 'out')]
        : [el('label', { for: 'lt_n', text: X.name }), nm, el('label', { for: 'lt_p', text: X.phone }), ph, web, el('label', { class: 'lt-agree' }, ok, el('span', { text: X.agree })), er, btn(X.begin, function () { begin(false); }, 'ink'), btn(X.zero, function () { begin(true); }, 'out')]))]);
  }
  function closed() { SB.settings().then(function (c) { var n = String(c.whatsapp || '').replace(/\D/g, ''); screen([el('h1', { text: X.closed }), el('p', { class: 'lead', text: X.closedP }), n ? el('a', { class: 'cbtn', href: 'https://wa.me/' + n, target: '_blank', rel: 'noopener', text: X.wa }) : null], 'narrow'); }); }
  function resume() { ({ check: check, ask: ask, write: write, speak: speak, end: end }[S.stage] || intro)(); }

  /* 2. sound and microphone */
  function check() {
    var a = new Audio('assets/level-test/01.mp3'), m = el('p', { role: 'status' });
    screen([el('h1', { text: X.check }), el('ul', { class: 'lt-check' }, X.chk.map(function (c) { return el('li', { text: c }); })), el('div', { class: 'row' }, btn(X.sound, function () { a.currentTime = 0; a.play(); setTimeout(function () { a.pause(); }, 6000); }, 'out'),
      btn(X.mic, function () { mic().then(function (s) { s.getTracks().forEach(function (t) { t.stop(); }); S.mic = true; keep(); m.textContent = X.micOk; }, function () { S.mic = false; keep(); m.textContent = X.micNo; }); }, 'out')), m, btn(X.ready, function () { a.pause(); S.ready = true; S.stage = 'ask'; keep(); ask(); })], 'narrow');
  }
  function mic() { return navigator.mediaDevices && window.MediaRecorder ? navigator.mediaDevices.getUserMedia({ audio: true }) : Promise.reject(new Error('none')); }

  /* 3. questions */
  function clock(n) { var f = function () { n.textContent = X.left + ' ' + Math.floor(Math.max(0, S.left) / 60) + ':' + ('0' + Math.max(0, S.left) % 60).slice(-2); }; f(); tick = setInterval(function () { S.left--; if (S.left % 5 === 0) keep(); f(); if (S.left <= 0) { clearInterval(tick); send(true); } }, 1000); }
  function ask() {
    if (S.at >= S.groups.length) return send(false); keep();
    var g = S.groups[S.at], qs = g.items, t = g.text, n = S.n + S.picks.length, er = el('p', { class: 'err', role: 'alert' }), tm = el('span', { class: 'tm' }), shown = Date.now(), audio = null, plays = 0, player = null;
    if (t && t.audio) {
      audio = new Audio(t.audio); player = btn(X.play, function () { if (plays >= 2) return; plays++; player.disabled = true; player.textContent = X.playing; audio.currentTime = 0; audio.play().catch(function () { plays--; ended(); }); }, '');
      var ended = function () { player.disabled = plays >= 2; player.textContent = plays >= 2 ? X.noplay : plays ? X.again : X.play; }; audio.onended = ended;
    }
    var w = screen([el('div', { class: 'lt-bar' }, el('span', { text: X.q + ' ' + (n + 1) + (qs.length > 1 ? (ar ? ' إلى ' : ' to ') + (n + qs.length) : '') + ' ' + X.of }), el('progress', { max: 40, value: n, 'aria-label': X.q }), tm),
      el('h2', { class: 'instr', text: t ? (t.audio ? X.listenT : X.readT) : X.complete }), el('div', { class: t && !t.audio ? 'lt-two' : '' },
        t ? el('div', { class: 'lt-text' + (t.audio ? ' au' : ''), dir: 'ltr', lang: 'en' }, el('h3', { text: t.title }), t.audio ? player : t.body.split('\n').map(function (p) { return el('p', { text: p }); })) : null,
        el('div', { class: 'lt-qs' }, qs.map(function (q, j) {
          return el('fieldset', null, el('legend', Object.assign({ text: q.stem.replace('___', '\u2009_____\u2009') }, wide)), q.options.concat([null]).map(function (o, i) { return el('label', Object.assign({ class: 'pick' + (o === null ? ' dk' : '') }, o === null ? {} : wide), el('input', { type: 'radio', name: 'q' + j, value: o === null ? -1 : i }), el('span', { text: o === null ? X.dunno : o })); }));
        }))), er,
      btn(X.next, function () {
        var ps = qs.map(function (q, j) { var c = w.querySelector('input[name=q' + j + ']:checked'); return c ? Number(c.value) : null; });
        if (ps.indexOf(null) >= 0) { er.textContent = X.choose; return; }
        if (audio) audio.pause(); var sec = Math.round((Date.now() - shown) / 1000 / qs.length);
        qs.forEach(function (q, j) { S.picks.push({ id: q.id, pick: ps[j], sec: sec }); }); S.at++; ask();
      })], 'lt-ask');
    clock(tm);
  }
  function send(timeup) { clearInterval(tick); keep(); call('lt_answer', { p_id: S.id, p_answers: S.picks, p_timeup: timeup }); }

  /* 4. writing */
  function write() {
    var T = S.write, ta = el('textarea', { rows: 11, maxlength: 6000, dir: 'ltr', lang: 'en', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'sentences', 'aria-label': X.w }), c = el('span'), er = el('p', { class: 'err', role: 'alert' }), warned = false;
    ta.value = S.text || ''; function count() { return (ta.value.trim().match(/\S+/g) || []).length; } function show() { c.textContent = count() + ' ' + X.words; }
    ta.oninput = function () { S.text = ta.value; keep(); show(); }; ta.onpaste = ta.ondrop = function (e) { e.preventDefault(); }; show();
    screen([el('h1', { text: X.w }), el('p', { text: X.wp }), el('p', Object.assign({ class: 'lt-prompt', text: T.prompt }, wide)), el('p', { class: 'lt-meta' }, el('span', { text: X.target + ' ' + T.min + (ar ? ' إلى ' : ' to ') + T.max + ' ' + X.words + (ar ? '، ' : ', ') + T.minutes + ' ' + X.min }), c), ta, er,
      btn(X.send, function () { if (count() < T.min / 2 && !warned) { warned = true; er.textContent = X.wfew; return; } S.text = ta.value; keep(); call('lt_write', { p_id: S.id, p_text: ta.value.trim().slice(0, 6000) }); })], 'narrow');
  }

  /* 5. speaking */
  function speak() {
    var P = S.speak, er = el('p', { class: 'err', role: 'alert' }), live = null; S.voice = S.voice || []; var clip = window.LTCLIP = window.LTCLIP || [];
    function box(p, n) {
      var st = el('span', { role: 'status', class: 'st' }), out = el('div', { class: 'row' }), li = el('li', null, el('p', Object.assign({ class: 'lt-prompt', text: p }, wide)), out);
      function idle() { SB.clear(out); var v = S.voice[n]; if (v) { st.textContent = X.saved; if (clip[n]) out.appendChild(el('audio', { controls: true, src: clip[n] })); } else st.textContent = ''; if (!v || v.takes < 2) out.appendChild(btn(v ? X.redo : X.rec, start, v ? 'out' : '')); out.appendChild(st); }
      function store(b, sec) {            // straight to the private folder; only then is the answer counted
        S.up = (S.up || 0) + 1; keep(); var tk = (S.voice[n] ? S.voice[n].takes : 0) + 1, path = S.id + '/' + n + '-' + S.up % 100 + '.' + (/mp4/.test(b.type) ? 'm4a' : /ogg/.test(b.type) ? 'ogg' : 'webm'); live = true; SB.clear(out); out.appendChild(st); st.textContent = X.upl;
        function done() { live = null; clip[n] = URL.createObjectURL(b); S.voice[n] = { n: n, path: path, sec: sec, takes: tk }; er.textContent = ''; keep(); idle(); }
        SB.upload('level-test', path, b).then(done, function () { live = null; er.textContent = X.uplNo; st.textContent = ''; out.insertBefore(btn(X.retry, function () { if (!live) store(b, sec); }), st); });
      }
      function start() {
        if (live) return; er.textContent = '';
        mic().then(function (s) {
          var type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0], r = new MediaRecorder(s, Object.assign({ audioBitsPerSecond: 20000 }, type ? { mimeType: type } : {})), parts = [], t0 = Date.now(), iv;
          live = r; r.ondataavailable = function (e) { parts.push(e.data); };
          r.onstop = function () { clearInterval(iv); s.getTracks().forEach(function (t) { t.stop(); }); store(new Blob(parts, { type: (r.mimeType || type || 'audio/webm').split(';')[0] }), Math.max(1, Math.round((Date.now() - t0) / 1000))); };
          r.start(1000); SB.clear(out); out.appendChild(btn(X.stop, function () { if (r.state !== 'inactive') r.stop(); }, 'stop')); out.appendChild(st); st.textContent = X.recording + ' 0:00';
          iv = setInterval(function () { var q = Math.round((Date.now() - t0) / 1000); st.textContent = X.recording + ' 0:' + ('0' + Math.min(q, 59)).slice(-2); if (q >= 60 && r.state !== 'inactive') r.stop(); }, 500);
        }, function () { er.textContent = X.micNo; });
      }
      idle(); return li;
    }
    function finish(later) { if (live) return; if (!later && P.some(function (p, n) { return !S.voice[n]; })) { er.textContent = X.need; return; } S.later = later; keep(); call('lt_finish', { p_id: S.id, p_voice: S.voice.filter(Boolean).map(function (v) { return { n: v.n, path: v.path, sec: v.sec }; }), p_later: later }); }
    screen([el('h1', { text: X.s }), el('p', { text: X.sp }), el('ol', { class: 'lt-say' }, P.map(box)), er, el('div', { class: 'row' }, btn(X.finish, function () { finish(false); }), btn(X.later, function () { finish(true); }, 'out'))], 'narrow');
  }

  /* 6. the end */
  function end() {
    forget(); var one = S.first;
    screen([el('div', { class: 'light lt-end' }, el('h1', { text: one ? X.one : X.done }), el('p', { text: one ? X.oneP : S.later ? X.doneP + ' ' + X.doneL : X.doneP }), one ? el('a', { class: 'cbtn ink', href: 'course.html#a1', text: X.see }) : null)], 'narrow');
  }
  SB.mount('', { crumbs: [[ar ? 'الرئيسية' : 'Home', 'index.html'], [X.title]] }); document.title = X.title + ' | SkillBridge International';
  var kept = load(); if (kept && kept.id) intro(); else SB.rpc('lt_open', { p_code: CODE }).then(function (ok) { ok ? intro() : closed(); }, function () { screen([el('h1', { text: X.net }), btn(X.retry, function () { location.reload(); })], 'narrow'); });
})();
