/* متابعة الأطفال مع الأهالي — لوحة الوالدين.
   كل البيانات تُحفظ على جهاز الوالدين فقط (localStorage)، بلا خادم وبلا حسابات. */
(function () {
  'use strict';

  var KEY = 'ismaili_children';
  var TRACKS = [
    { id: 'sahifa', name: 'حفظ الصحيفة' },
    { id: 'prayer', name: 'الصلاة' },
    { id: 'arabic', name: 'اللغة العربية' }
  ];
  var LEVELS = ['لم يبدأ', 'بدأ', 'يتقدم', 'جيد', 'ممتاز'];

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
        box.innerHTML = '<p class="muted" style="margin-top:18px">لا يوجد أطفال مسجلون بعد. أضف طفلك من النموذج أعلاه.</p>';
      } else {
        var html = '';
        list.forEach(function (child, ci) {
          html += '<div class="child-card"><h3>' + esc(child.name) + ' — ' + child.age + ' سنوات</h3>';
          TRACKS.forEach(function (t) {
            var cur = child.tracks[t.id] || 0;
            html += '<div class="track"><div class="track-label"><span>' + t.name + '</span><span>' + LEVELS[cur] + '</span></div><div class="levels">';
            LEVELS.forEach(function (lv, li) {
              html += '<button type="button" class="level-btn' + (li === cur ? ' active' : '') +
                '" data-child="' + ci + '" data-track="' + t.id + '" data-level="' + li + '">' + lv + '</button>';
            });
            html += '</div></div>';
          });
          html += '<p style="margin-top:14px"><button class="link-btn" type="button" data-remove="' + ci + '">حذف هذا الطفل</button></p></div>';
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
        sum.innerHTML = '<p>أضف طفلًا أولًا، وحدد مستواه في كل مسار، وسيظهر ملخص الأسبوع هنا.</p>';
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
            'أفضل مسار عنده هو ' + best.name + ' (' + LEVELS[bestLevel] + '). ' +
            (worstLevel < 4
              ? 'هذا الأسبوع ركّز معه على ' + worst.name + ' (' + LEVELS[worstLevel] + ') — عشر دقائق كل يوم تكفي.'
              : 'أنجز كل المسارات بمستوى ممتاز — هذا الأسبوع راجعوا معًا ما حفظه.') +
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
      if (msg) msg.textContent = 'تمت إضافة الطفل. حدد مستواه في كل مسار بالأسفل.';
      form.reset();
      render();
    });
  });
})();
