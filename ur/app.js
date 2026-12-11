// اسماعیلی دینی پلیٹ فارم — سادہ سوال جواب اور تلاش، بغیر سرور کے۔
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
    { title: 'سورۃ الفاتحہ', text: 'قرآن کی پہلی سورت، اللہ کی تعریف اور سیدھا راستہ مانگنا', anchor: '#quran' },
    { title: 'سورۃ الاخلاص', text: 'اللہ ایک ہے، سب کا سہارا ہے، کوئی اس جیسا نہیں', anchor: '#quran' },
    { title: 'حضرت آدم علیہ السلام', text: 'پہلے انسان، اللہ نے انہیں چیزوں کے نام سکھائے', anchor: '#stories' },
    { title: 'حضرت نوح علیہ السلام', text: 'کشتی والے نبی، سیلاب، صبر اور اللہ پر بھروسہ', anchor: '#stories' },
    { title: 'حضرت ابراہیم علیہ السلام', text: 'کعبہ بنایا، اللہ کی فرمانبرداری', anchor: '#stories' },
    { title: 'حضرت موسیٰ علیہ السلام', text: 'فرعون سے نجات، سمندر میں راستہ', anchor: '#stories' },
    { title: 'حضرت عیسیٰ علیہ السلام', text: 'حضرت مریم کے بیٹے، اللہ کے معجزے', anchor: '#stories' },
    { title: 'حضرت محمد ﷺ', text: 'آخری نبی، قرآن نازل ہوا، مدینہ ہجرت', anchor: '#stories' },
    { title: 'سچ بولنا', text: 'اچھے اخلاق، ہمیشہ سچ بولیں', anchor: '#akhlaq' },
    { title: 'دوسروں کی مدد کرنا', text: 'اچھے اخلاق، دوست کی مدد کریں', anchor: '#akhlaq' },
    { title: 'والدین کا احترام', text: 'اچھے اخلاق، ماں باپ کی بات سنیں', anchor: '#akhlaq' },
    { title: 'حضرت علی علیہ السلام', text: 'نبی ﷺ کے چچا زاد بھائی اور داماد، ایمان لانے والوں میں سب سے پہلے، بہادری اور علم', anchor: '#history' },
    { title: 'امام حسین علیہ السلام — کربلا', text: 'کربلا میں یوم عاشورہ، 10 محرم 61ھ کو شہید ہوئے، حق پر ثابت رہنا', anchor: '#history' },
    { title: 'نجران — پرانا اسلامی ورثہ', text: 'پرانی اسلامی تاریخ والا علاقہ، مشہور شخصیات میں قس بن ساعدہ', anchor: '#history' },
    { title: 'اہل بیت علیہم السلام سے محبت', text: 'نبی ﷺ کے اہل بیت سے محبت، ان کی زندگی سے خیر اور رحم سیکھتے ہیں', anchor: '#history' },
    { title: 'قبیلہ یام', text: 'نجران کے پرانے قبیلوں میں سے، سخاوت اور بہادری', anchor: '#history' },
    { title: 'جمعہ', text: 'ہفتے کا بہترین دن، نماز جمعہ، اللہ کا ذکر', anchor: '#days' },
    { title: 'رمضان', text: 'روزوں کا مہینہ، قرآن نازل ہوا', anchor: '#days' },
    { title: 'لیلۃ القدر', text: 'رمضان کی رات، قرآن نازل ہوا، دعا', anchor: '#days' },
    { title: 'عید الفطر', text: 'رمضان کے بعد خوشی، نئے کپڑے', anchor: '#days' },
    { title: 'عید الاضحیٰ', text: 'قربانی، حضرت ابراہیم کی یاد', anchor: '#days' },
    { title: 'یوم عرفہ', text: 'حج کا بڑا دن، دعا', anchor: '#days' },
    { title: 'ذوالحجہ کے دس دن', text: 'سال کے بہترین دن، نیک کام', anchor: '#days' },
    { title: 'دعا — رَبَّنَا آتِنَا', text: 'دنیا اور آخرت کی بھلائی، البقرہ 201', anchor: '#duas' },
    { title: 'دعا — والدین کے لیے', text: 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ، نوح 28', anchor: '#duas' },
    { title: 'کھانے سے پہلے', text: 'بسم اللہ', anchor: '#duas' },
    { title: 'سونے سے پہلے', text: 'بسمک اللھم اموت و احیا', anchor: '#duas' },
    { title: 'لائبریری', text: 'پندرہ کتابوں کی فہرست، ہر کتاب سے کیا لیا گیا اور کیا چھوڑا گیا اور کیوں', anchor: 'library.html' },
    { title: 'صحیفہ الصلوٰۃ', text: 'صحیفہ الصلوٰۃ کی بناوٹ، چار حصوں میں: طہارت و نماز، تطوعات، فضیلت والے دن، دعائیں', anchor: 'sahifa.html' },
    { title: 'دعائم الاسلام', text: 'قاضی النعمان کی دعائم الاسلام کے دونوں حصوں کی فہرست، 34 کتابیں', anchor: 'daaim.html' },
    { title: 'سال کے دن اور راتیں', text: 'سال کی مناسبتیں ترتیب سے: عاشوراء، رجب، شعبان، رمضان، عرفہ، غدیر', anchor: 'days.html' },
    { title: 'رمضان کی راتیں اور لیلۃ القدر', text: '17، 19 اور 21 کی راتوں میں غسل، تہجد، لیلۃ القدر، وداع کی دعا', anchor: 'ramadan.html' },
    { title: 'عمرہ', text: 'عمرہ کے دس قدم، شروع سے وداع تک، اور تلبیہ', anchor: 'umrah.html' },
    { title: 'صحیفہ سجادیہ', text: 'امام زین العابدین کی دعائیں، جو کچھ تصدیق ہوا اور جو علماء مکمل کریں گے', anchor: 'sajjadiya.html' },
    { title: 'امیر المومنین علی کی فضیلتیں', text: 'علی، فاطمہ، حسن اور حسین کے بارے میں بچوں کی کہانیوں کے موضوعات', anchor: 'ali.html' },
    { title: 'بچوں کے لیے وضو اور نماز', text: 'وضو کے مراحل اور ہر عضو کی دعا، اس کے ارکان و سنتیں، تیمم، پانچ نمازیں اور ان کا جدول اور تعقیب فجر', anchor: 'wudu.html' },
    { title: 'وضو کے مراحل', text: 'ہاتھ دھونا، کلی، ناک میں پانی، چہرہ، ہاتھ، سر، کان، گردن اور پاؤں کا مسح', anchor: 'wudu.html#tahara' },
    { title: 'تیمم', text: 'ضرورت کا وضو جسے پانی نہ ملے، پاک صاف مٹی سے، اور اس کا طریقہ', anchor: 'wudu.html#tahara' },
    { title: 'پانچ نمازیں', text: 'ظہر، عصر، مغرب، عشاء اور فجر، سترہ رکعتیں فرض، اور جہر و سر کی قراءت کا جدول', anchor: 'wudu.html#salah' },
    { title: 'تعقیب فرض فجر', text: 'فجر کی نماز کے بعد کی دعا، پھر چہرے کا مسح تین بار', anchor: 'wudu.html#salah' }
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
      searchResults.innerHTML = '<div class="result-card"><h3>کچھ نہیں ملا</h3><p>یہ لفظ پلیٹ فارم میں نہیں ہے۔ کوئی اور لفظ آزمائیں۔</p></div>';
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
    { q: 'حضرت علی علیہ السلام کی فضیلت کیا ہے؟', opts: ['نبی ﷺ پر ایمان لانے والوں میں سب سے پہلے، بہادری اور علم کے لیے جانے جاتے تھے', 'مصر میں رہتے تھے', 'کشتیاں بناتے تھے'], a: 0 },
    { q: 'امام حسین علیہ السلام کب شہید ہوئے؟', opts: ['10 محرم 61ھ، کربلا میں', '10 رمضان 40ھ', '1 شوال 61ھ'], a: 0 },
    { q: 'سورۃ الاخلاص میں کتنی آیات ہیں؟', opts: ['تین', 'چار', 'سات'], a: 1 },
    { q: 'حضرت نوح علیہ السلام نے کیا بنائی؟', opts: ['مسجد', 'کشتی', 'محل'], a: 1 },
    { q: 'لیلۃ القدر کیا ہے؟', opts: ['رمضان کی وہ رات جس میں قرآن نازل ہوا', 'شعبان کی پہلی رات', 'عید الفطر کی رات'], a: 0 },
    { q: 'سچ بولنا کس چیز میں آتا ہے؟', opts: ['اچھے اخلاق', 'کھیل', 'سفر'], a: 0 }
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
      qEl.textContent = 'کھیل ختم! آپ کا نمبر: ' + score + ' / ' + QUIZ.length;
      oEl.innerHTML = '';
      mEl.textContent = score === QUIZ.length ? 'شاباش! سب صحیح!' : 'اچھا کام! دوبارہ کھیلیں اور سب صحیح کریں۔';
      sEl.textContent = '';
      nBtn.textContent = 'دوبارہ کھیلیں';
      return;
    }
    var item = QUIZ[qi];
    qEl.textContent = 'سوال ' + (qi + 1) + ' / ' + QUIZ.length + ': ' + item.q;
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
          mEl.textContent = 'صحیح! شاباش!';
        } else {
          b.classList.add('wrong');
          mEl.textContent = 'غلط جواب — صحیح جواب ہے: ' + item.opts[item.a];
          var kids = oEl.children;
          if (kids[item.a]) kids[item.a].classList.add('correct');
        }
        sEl.textContent = 'نمبر اب تک: ' + score + ' / ' + (qi + 1);
      });
      oEl.appendChild(b);
    });
    nBtn.textContent = 'اگلا سوال';
  }

  if (nBtn) {
    nBtn.addEventListener('click', function () {
      if (qi >= QUIZ.length) { qi = 0; score = 0; }
      else if (!answered) { mEl.textContent = 'پہلے جواب چنیں، پھر اگلا سوال۔'; return; }
      else { qi++; }
      showQ();
    });
  }
  if (qEl) showQ();
})();
