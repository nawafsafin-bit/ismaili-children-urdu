/* والدین کے ساتھ بچوں کی نگرانی — والدین کا ڈیش بورڈ۔
   تمام ڈیٹا صرف والدین کے اپنے آلے پر محفوظ ہوتا ہے (localStorage)، کوئی سرور نہیں، کوئی اکاؤنٹ نہیں۔ */
(function () {
  'use strict';

  var KEY = 'ismaili_children';
  var TRACKS = [
    { id: 'sahifa', name: 'صحیفہ حفظ کرنا' },
    { id: 'prayer', name: 'نماز' },
    { id: 'arabic', name: 'عربی زبان' }
  ];
  var LEVELS = ['شروع نہیں کیا', 'شروع کیا', 'آگے بڑھ رہا ہے', 'اچھا', 'بہترین'];

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function render() {
    var box = document.getElementById('childrenList');
    var list = load();
    if (box) {
      if (!list.length) {
        box.innerHTML = '<p class="muted" style="margin-top:18px">ابھی کوئی بچہ رجسٹر نہیں ہوا۔ اوپر والے فارم سے اپنا بچہ شامل کریں۔</p>';
      } else {
        var html = '';
        list.forEach(function (child, ci) {
          html += '<div class="child-card"><h3>' + esc(child.name) + ' — ' + child.age + ' سال</h3>';
          TRACKS.forEach(function (t) {
            var cur = child.tracks[t.id] || 0;
            html += '<div class="track"><div class="track-label"><span>' + t.name + '</span><span>' + LEVELS[cur] + '</span></div><div class="levels">';
            LEVELS.forEach(function (lv, li) {
              html += '<button type="button" class="level-btn' + (li === cur ? ' active' : '') +
                '" data-child="' + ci + '" data-track="' + t.id + '" data-level="' + li + '">' + lv + '</button>';
            });
            html += '</div></div>';
          });
          html += '<p style="margin-top:14px"><button class="link-btn" type="button" data-remove="' + ci + '">اس بچے کو حذف کریں</button></p></div>';
        });
        box.innerHTML = html;
        box.querySelectorAll('[data-track]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var l = load();
            var c = l[parseInt(btn.getAttribute('data-child'), 10)];
            if (!c) return;
            c.tracks[btn.getAttribute('data-track')] = parseInt(btn.getAttribute('data-level'), 10);
            save(l);
            render();
          });
        });
        box.querySelectorAll('[data-remove]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var l = load();
            l.splice(parseInt(btn.getAttribute('data-remove'), 10), 1);
            save(l);
            render();
          });
        });
      }
    }

    var sum = document.getElementById('weeklySummary');
    if (sum) {
      if (!list.length) {
        sum.innerHTML = '<p>پہلے بچہ شامل کریں، ہر شعبے میں اس کا درجہ طے کریں، اور ہفتے کا خلاصہ یہاں ظاہر ہوگا۔</p>';
      } else {
        var out = '';
        list.forEach(function (child) {
          var worst = null, worstLevel = 99, best = null, bestLevel = -1;
          TRACKS.forEach(function (t) {
            var lv = child.tracks[t.id] || 0;
            if (lv < worstLevel) { worstLevel = lv; worst = t; }
            if (lv > bestLevel) { bestLevel = lv; best = t; }
          });
          out += '<p><b>' + esc(child.name) + ':</b> ' +
            'اس کا سب سے اچھا شعبہ ' + best.name + ' ہے (' + LEVELS[bestLevel] + ')۔ ' +
            (worstLevel < 4
              ? 'اس ہفتے اس کے ساتھ ' + worst.name + ' (' + LEVELS[worstLevel] + ') پر توجہ دیں — ہر دن دس منٹ کافی ہیں۔'
              : 'اس نے تمام شعبوں میں بہترین درجہ حاصل کر لیا ہے — اس ہفتے مل کر وہ دہرائیں جو اس نے حفظ کیا ہے۔') +
            '</p>';
        });
        sum.innerHTML = out;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    render();
    var form = document.getElementById('childForm');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var list = load();
      list.push({
        name: document.getElementById('chName').value.trim(),
        age: parseInt(document.getElementById('chAge').value, 10),
        tracks: { sahifa: 0, prayer: 0, arabic: 0 },
        added: new Date().toISOString().slice(0, 10)
      });
      save(list);
      var msg = document.getElementById('chMsg');
      if (msg) msg.textContent = 'بچہ شامل ہو گیا۔ نیچے ہر شعبے میں اس کا درجہ طے کریں۔';
      form.reset();
      render();
    });
  });
})();
