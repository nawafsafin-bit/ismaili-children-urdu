// اسماعیلی بچوں کا دینی پلیٹ فارم — سادہ سوال جواب اور تلاش، بغیر سرور کے۔
(function () {
  'use strict';

  // --- Menu ---
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { nav.classList.toggle('open'); });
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
    { title: 'سلیمانی اسماعیلی — علیحدگی', text: '999ھ / 1592ء میں داوودی بہرہ سے الگ ہوئے، نام سلیمان بن حسن سے', anchor: '#history' },
    { title: 'داعی مطلق', text: 'مذہبی رہنما، 1677ء سے مکرم خاندان سے', anchor: '#history' },
    { title: 'نجران — خشيوہ', text: 'دعوت کا مرکز، پہلے الجمعہ پھر حبونا، اب خشيوہ', anchor: '#history' },
    { title: 'قبیلہ یام', text: 'نجران میں دعوت کا ساتھ دیا، 1934ء میں نجران سعودی عرب میں شامل ہوا', anchor: '#history' },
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
    { title: 'سونے سے پہلے', text: 'بسمک اللھم اموت و احیا', anchor: '#duas' }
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
    { q: 'سلیمانی اسماعیلی کس سے الگ ہوئے؟', opts: ['داوودی بہرہ سے', 'زیدیوں سے', 'نظاریوں سے'], a: 0 },
    { q: 'دعوت کا مرکز اب کہاں ہے؟', opts: ['صنعاء', 'نجران — خشيوہ', 'مکہ'], a: 1 },
    { q: 'داعی مطلق 1677ء سے کس خاندان سے آتے ہیں؟', opts: ['مکرم خاندان', 'یام خاندان', 'صالح خاندان'], a: 0 },
    { q: 'سورۃ الاخلاص میں کتنی آیات ہیں؟', opts: ['تین', 'چار', 'سات'], a: 1 },
    { q: 'حضرت نوح علیہ السلام نے کیا بنائی؟', opts: ['مسجد', 'کشتی', 'محل'], a: 1 },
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
