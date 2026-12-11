// المنصة الدينية الإسماعيلية — أسئلة وأجوبة وبحث بسيط، بلا خادم.
(function () {
  'use strict';

  // --- Menu (shared by every page: same nav, same behaviour) ---
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav && !nav.dataset.menuReady) {
    nav.dataset.menuReady = '1';
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    var isOpen = function () { return nav.classList.contains('open'); };
    setMenu(false);
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(!isOpen());
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', function (e) {
      if (isOpen() && !nav.contains(e.target) && e.target !== menuBtn) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { setMenu(false); menuBtn.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1150) setMenu(false);
    });
  }

  // --- Search index (page content) ---
  var INDEX = [
    { title: 'سورة الفاتحة', text: 'أول سورة في القرآن، حمد الله وطلب الطريق المستقيم', anchor: '#quran' },
    { title: 'سورة الإخلاص', text: 'الله واحد، هو السند للجميع، وليس له مثيل', anchor: '#quran' },
    { title: 'النبي آدم عليه السلام', text: 'أول إنسان، علّمه الله أسماء الأشياء', anchor: '#stories' },
    { title: 'النبي نوح عليه السلام', text: 'نبي السفينة، الطوفان، الصبر والتوكل على الله', anchor: '#stories' },
    { title: 'النبي إبراهيم عليه السلام', text: 'بنى الكعبة، وطاعة الله', anchor: '#stories' },
    { title: 'النبي موسى عليه السلام', text: 'النجاة من فرعون، طريق في البحر', anchor: '#stories' },
    { title: 'النبي عيسى عليه السلام', text: 'ابن مريم، معجزات الله', anchor: '#stories' },
    { title: 'النبي محمد ﷺ', text: 'آخر الأنبياء، نزل عليه القرآن، الهجرة إلى المدينة', anchor: '#stories' },
    { title: 'الصدق', text: 'من الأخلاق الحسنة، قل الصدق دائمًا', anchor: '#akhlaq' },
    { title: 'مساعدة الآخرين', text: 'من الأخلاق الحسنة، ساعد صديقك', anchor: '#akhlaq' },
    { title: 'احترام الوالدين', text: 'من الأخلاق الحسنة، اسمع كلام والديك', anchor: '#akhlaq' },
    { title: 'يوم الجمعة', text: 'أفضل أيام الأسبوع، صلاة الجمعة، ذكر الله', anchor: '#days' },
    { title: 'شهر رمضان', text: 'شهر الصيام، نزل فيه القرآن', anchor: '#days' },
    { title: 'ليلة القدر', text: 'ليلة في رمضان نزل فيها القرآن، الدعاء', anchor: '#days' },
    { title: 'عيد الفطر', text: 'فرحة انتهاء رمضان، الثياب الجديدة', anchor: '#days' },
    { title: 'عيد الأضحى', text: 'الأضحية، تذكر تضحية النبي إبراهيم', anchor: '#days' },
    { title: 'يوم عرفة', text: 'أعظم أيام الحج، الدعاء', anchor: '#days' },
    { title: 'العشر الأوائل من ذي الحجة', text: 'من أفضل أيام السنة، الأعمال الصالحة', anchor: '#days' },
    { title: 'دعاء — ربنا آتنا', text: 'خير الدنيا والآخرة، البقرة 201', anchor: '#duas' },
    { title: 'دعاء — للوالدين', text: 'رب اغفر لي ولوالدي، نوح 28', anchor: '#duas' },
    { title: 'قبل الأكل', text: 'بسم الله', anchor: '#duas' },
    { title: 'قبل النوم', text: 'بسمك اللهم أموت وأحيا', anchor: '#duas' },
    { title: 'الإمام علي عليه السلام', text: 'ابن عم النبي ﷺ وصهره، من أوائل من آمنوا، الشجاعة والعلم والحكمة', anchor: '#history' },
    { title: 'الإمام الحسين عليه السلام — كربلاء', text: 'استشهد في كربلاء يوم عاشوراء، 10 محرم سنة 61هـ، الثبات على الحق', anchor: '#history' },
    { title: 'نجران — تراث إسلامي عريق', text: 'منطقة ذات تاريخ إسلامي عريق، ومن أعلامها قس بن ساعدة', anchor: '#history' },
    { title: 'حب أهل البيت عليهم السلام', text: 'نحب آل بيت النبي ﷺ، ونتعلم من سيرتهم الخير والرحمة', anchor: '#history' },
    { title: 'قبيلة يام', text: 'من قبائل نجران العريقة، الكرم والشجاعة وحماية أهلها', anchor: '#history' },
    { title: 'المكتبة', text: 'فهرس الكتب الخمسة عشر، وما أخذ منها وما استبعد ولماذا', anchor: 'library.html' },
    { title: 'صحيفة الصلاة', text: 'بنية صحيفة الصلاة بأجزائها الأربعة: الطهارة والصلاة والتطوعات والأيام الفاضلة والأدعية', anchor: 'sahifa.html' },
    { title: 'دعائم الإسلام', text: 'فهرس جزأي دعائم الإسلام للقاضي النعمان، 34 كتابا', anchor: 'daaim.html' },
    { title: 'أيام وليالي السنة', text: 'مناسبات السنة بالترتيب: عاشوراء ورجب وشعبان ورمضان وعرفة والغدير', anchor: 'days.html' },
    { title: 'ليالي رمضان وليلة القدر', text: 'الغسل في ليالي 17 و19 و21، التهجد، ليلة القدر، دعاء الوداع', anchor: 'ramadan.html' },
    { title: 'منسك العمرة', text: 'خطوات العمرة العشر من البداية حتى الوداع، والتلبية', anchor: 'umrah.html' },
    { title: 'الصحيفة السجادية', text: 'أدعية الإمام زين العابدين، وما تحقق منها وما يكمله العلماء', anchor: 'sajjadiya.html' },
    { title: 'فضائل أمير المؤمنين علي', text: 'مواضيع قصص للأطفال عن علي وفاطمة والحسن والحسين', anchor: 'ali.html' },
    { title: 'الوضوء والصلاة للأولاد', text: 'خطوات الوضوء ودعاء كل عضو، أركانه وسننه، التيمم، الصلوات الخمس وجدولها وتعقيب الفجر', anchor: 'wudu.html' },
    { title: 'خطوات الوضوء', text: 'غسل اليدين والمضمضة والاستنشاق والوجه واليدين ومسح الرأس والأذنين والرقبة والرجلين', anchor: 'wudu.html#tahara' },
    { title: 'التيمم', text: 'وضوء الضرورة لمن لم يجد الماء، بتراب نقي، وكيفيته', anchor: 'wudu.html#tahara' },
    { title: 'الصلوات الخمس', text: 'الظهر والعصر والمغرب والعشاء والفجر، سبع عشرة ركعة فريضة، وجدول القراءة جهرا وسرا', anchor: 'wudu.html#salah' },
    { title: 'تعقيب فرض الفجر', text: 'دعاء بعد صلاة الفجر، ثم الانصراف بمسح الوجه ثلاث مرات', anchor: 'wudu.html#salah' }
  ];

  var searchInput = document.getElementById('searchInput');
  var searchBtn = document.getElementById('searchBtn');
  var searchResults = document.getElementById('searchResults');

  function doSearch() {
    if (!searchInput || !searchResults) return;
    var q = searchInput.value.trim();
    if (!q) { searchResults.innerHTML = ''; return; }
    var hits = INDEX.filter(function (item) {
      return item.title.indexOf(q) !== -1 || item.text.indexOf(q) !== -1;
    });
    if (!hits.length) {
      searchResults.innerHTML = '<div class="result-card"><h3>لم نجد شيئًا</h3><p>هذه الكلمة ليست في المنصة. جرّب كلمة أخرى.</p></div>';
      return;
    }
    searchResults.innerHTML = hits.map(function (item) {
      return '<div class="result-card"><h3><a href="' + item.anchor + '">' + item.title + '</a></h3><p>' + item.text + '</p></div>';
    }).join('');
  }
  if (searchBtn) searchBtn.addEventListener('click', doSearch);
  if (searchInput) searchInput.addEventListener('input', doSearch);

  // --- Quiz (6 questions, all from this page) ---
  var QUIZ = [
    { q: 'ما فضيلة من فضائل الإمام علي عليه السلام؟', opts: ['من أوائل من آمنوا بالنبي ﷺ، وعُرف بالشجاعة والعلم', 'عاش في مصر', 'كان يبني السفن'], a: 0 },
    { q: 'متى استشهد الإمام الحسين عليه السلام؟', opts: ['10 محرم سنة 61هـ في كربلاء', '10 رمضان سنة 40هـ', '1 شوال سنة 61هـ'], a: 0 },
    { q: 'كم عدد آيات سورة الإخلاص؟', opts: ['ثلاث', 'أربع', 'سبع'], a: 1 },
    { q: 'ماذا بنى النبي نوح عليه السلام؟', opts: ['مسجدًا', 'سفينة', 'قصرًا'], a: 1 },
    { q: 'ما ليلة القدر؟', opts: ['ليلة في رمضان نزل فيها القرآن', 'أول ليلة في شعبان', 'ليلة عيد الفطر'], a: 0 },
    { q: 'الصدق من ماذا؟', opts: ['الأخلاق الحسنة', 'اللعب', 'السفر'], a: 0 }
  ];

  var qi = 0, score = 0, answered = false;
  var qEl = document.getElementById('quizQ');
  var oEl = document.getElementById('quizOpts');
  var mEl = document.getElementById('quizMsg');
  var sEl = document.getElementById('quizScore');
  var nBtn = document.getElementById('quizNext');

  function showQ() {
    answered = false;
    if (qi >= QUIZ.length) {
      qEl.textContent = 'انتهت اللعبة! نتيجتك: ' + score + ' / ' + QUIZ.length;
      oEl.innerHTML = '';
      mEl.textContent = score === QUIZ.length ? 'أحسنت! كل الإجابات صحيحة!' : 'عمل جيد! العب مرة أخرى وأجب عن كل الأسئلة بشكل صحيح.';
      sEl.textContent = '';
      nBtn.textContent = 'العب مرة أخرى';
      return;
    }
    var item = QUIZ[qi];
    qEl.textContent = 'السؤال ' + (qi + 1) + ' / ' + QUIZ.length + ': ' + item.q;
    mEl.textContent = '';
    oEl.innerHTML = '';
    item.opts.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-opt';
      b.textContent = opt;
      b.addEventListener('click', function () {
        if (answered) return;
        answered = true;
        if (i === item.a) {
          b.classList.add('correct');
          score++;
          mEl.textContent = 'صحيح! أحسنت!';
        } else {
          b.classList.add('wrong');
          mEl.textContent = 'إجابة خاطئة — الإجابة الصحيحة هي: ' + item.opts[item.a];
          var kids = oEl.children;
          if (kids[item.a]) kids[item.a].classList.add('correct');
        }
        sEl.textContent = 'نتيجتك حتى الآن: ' + score + ' / ' + (qi + 1);
      });
      oEl.appendChild(b);
    });
    nBtn.textContent = 'السؤال التالي';
  }

  if (nBtn) {
    nBtn.addEventListener('click', function () {
      if (qi >= QUIZ.length) { qi = 0; score = 0; }
      else if (!answered) { mEl.textContent = 'اختر إجابة أولًا، ثم انتقل إلى السؤال التالي.'; return; }
      else { qi++; }
      showQ();
    });
  }
  if (qEl) showQ();
})();
