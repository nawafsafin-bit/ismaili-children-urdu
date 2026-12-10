/* المعلمون والمعلمات — الحجز وطلبات التقديم.
   كل البيانات تُحفظ على جهاز المستخدم فقط (localStorage)، بلا خادم وبلا حسابات.
   لا أسعار هنا: الدفع باتفاق كتابي لاحقًا مع صاحب المنصة. */
(function () {
  'use strict';

  function load(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }
  function save(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  var BOOKINGS_KEY = 'ismaili_bookings';
  var APPS_KEY = 'ismaili_teacher_apps';

  function renderBookings() {
    var box = document.getElementById('myBookings');
    if (!box) return;
    var list = load(BOOKINGS_KEY);
    if (!list.length) {
      box.innerHTML = '';
      return;
    }
    var html = '<div class="form-card"><h3>حجوزاتي على هذا الجهاز</h3>';
    list.forEach(function (b, i) {
      html += '<div class="booking-item"><b>حجز ' + esc(b.ref) + '</b> — ' +
        esc(b.child) + ' (' + esc(b.gender) + ') مع ' + esc(b.teacher) + ' — ' +
        esc(b.subject) + ' — الوقت المفضل: ' + esc(b.time) +
        ' <button class="link-btn" type="button" data-cancel="' + i + '">إلغاء الحجز</button></div>';
    });
    html += '<p class="muted">هذه الحجوزات محفوظة على جهازك فقط، ولم تُرسل إلى أحد بعد. يتواصل معك صاحب المنصة لتأكيدها.</p></div>';
    box.innerHTML = html;
    box.querySelectorAll('[data-cancel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var l = load(BOOKINGS_KEY);
        l.splice(parseInt(btn.getAttribute('data-cancel'), 10), 1);
        save(BOOKINGS_KEY, l);
        renderBookings();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderBookings();

    document.querySelectorAll('[data-teacher]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sel = document.getElementById('bkTeacher');
        if (sel) sel.value = btn.getAttribute('data-teacher');
        var form = document.getElementById('bookingForm');
        if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    var bk = document.getElementById('bookingForm');
    if (bk) bk.addEventListener('submit', function (e) {
      e.preventDefault();
      var gender = '';
      var g = bk.querySelector('input[name="bkGender"]:checked');
      if (g) gender = g.value;
      var list = load(BOOKINGS_KEY);
      var ref = 'حجز-' + (Date.now() % 1000000);
      list.push({
        ref: ref,
        teacher: document.getElementById('bkTeacher').value,
        subject: document.getElementById('bkSubject').value,
        gender: gender,
        child: document.getElementById('bkChild').value.trim(),
        parent: document.getElementById('bkParent').value.trim(),
        time: document.getElementById('bkTime').value,
        note: document.getElementById('bkNote').value.trim(),
        date: new Date().toISOString().slice(0, 10)
      });
      save(BOOKINGS_KEY, list);
      var msg = document.getElementById('bkMsg');
      if (msg) msg.textContent = 'تم حفظ حجزك (' + ref + ') على جهازك. سيتواصل معك صاحب المنصة لتأكيد المعلم والوقت، والاتفاق على الدفع يكون كتابيًا لاحقًا.';
      bk.reset();
      renderBookings();
    });

    var ap = document.getElementById('applyForm');
    if (ap) ap.addEventListener('submit', function (e) {
      e.preventDefault();
      var subjects = [];
      ap.querySelectorAll('input[name="apSubj"]:checked').forEach(function (c) {
        subjects.push(c.value);
      });
      var list = load(APPS_KEY);
      list.push({
        name: document.getElementById('apName').value.trim(),
        who: document.getElementById('apWho').value,
        subjects: subjects,
        exp: document.getElementById('apExp').value.trim(),
        contact: document.getElementById('apContact').value.trim(),
        date: new Date().toISOString().slice(0, 10)
      });
      save(APPS_KEY, list);
      var msg = document.getElementById('apMsg');
      if (msg) msg.textContent = 'تم حفظ طلبك على جهازك. يراجعه صاحب المنصة، ويتواصل معك قبل نشر اسمك كمعلم أو معلمة.';
      ap.reset();
    });
  });
})();
