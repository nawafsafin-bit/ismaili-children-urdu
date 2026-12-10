/* فاطمی جدول کیلنڈر — صرف حسابی ہے، سرکاری اعلان نہیں۔
   اصول: مہینے 30 اور 29 دن کے حساب سے بدلتے ہیں؛ محرم 30، صفر 29، ربیع الاول 30،
   ربیع الثانی 29، جمادی الاولٰی 30، جمادی الثانیہ 29، رجب 30، شعبان 29،
   رمضان 30، شوال 29، ذوالقعدہ 30، ذوالحجہ 29 (کبیسہ سال میں 30)۔
   30 سال کے دور میں 11 کبیسہ سال: 2، 5، 8، 10، 13، 16، 19، 21، 24، 27، 29۔
   آغاز: 1 محرم سن 1 ہجری = جولین دن 1948439۔
   نوٹ: بعض فاطمی جدول ایک دن کے فرق سے مختلف ہو سکتے ہیں؛ جماعت کا اعلان ہی فیصلہ کن ہے۔ */
(function () {
  'use strict';

  var EPOCH = 1948439; // JD of 1 Muharram 1 AH
  var LEAP_YEARS = [2, 5, 8, 10, 13, 16, 19, 21, 24, 27, 29];

  var MONTHS = [
    'محرم', 'صفر', 'ربیع الاول', 'ربیع الثانی',
    'جمادی الاولٰی', 'جمادی الثانیہ', 'رجب', 'شعبان',
    'رمضان', 'شوال', 'ذوالقعدہ', 'ذوالحجہ'
  ];
  var WEEKDAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];

  function isLeap(year) {
    var r = ((year - 1) % 30) + 1;
    return LEAP_YEARS.indexOf(r) !== -1;
  }
  function leapsBefore(year) {
    var n = year - 1;
    var count = 11 * Math.floor(n / 30);
    var rem = n % 30;
    for (var i = 0; i < LEAP_YEARS.length; i++) {
      if (LEAP_YEARS[i] <= rem) count++;
    }
    return count;
  }
  function monthLength(year, month) {
    if (month === 12) return isLeap(year) ? 30 : 29;
    return month % 2 === 1 ? 30 : 29;
  }
  function daysBeforeYear(year) {
    return (year - 1) * 354 + leapsBefore(year);
  }
  function daysBeforeMonth(year, month) {
    var d = 0;
    for (var m = 1; m < month; m++) d += monthLength(year, m);
    return d;
  }
  function fatimidToJD(year, month, day) {
    return EPOCH + daysBeforeYear(year) + daysBeforeMonth(year, month) + (day - 1);
  }
  function jdToFatimid(jd) {
    var days = jd - EPOCH;
    var year = 1;
    while (days >= (isLeap(year) ? 355 : 354)) {
      days -= isLeap(year) ? 355 : 354;
      year++;
    }
    var month = 1;
    while (days >= monthLength(year, month)) {
      days -= monthLength(year, month);
      month++;
    }
    return { year: year, month: month, day: days + 1 };
  }
  function gregToJD(y, m, d) {
    var a = Math.floor((14 - m) / 12);
    var yy = y + 4800 - a;
    var mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy +
      Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  function jdToGreg(jd) {
    var l = jd + 68569;
    var n = Math.floor(4 * l / 146097);
    l -= Math.floor((146097 * n + 3) / 4);
    var i = Math.floor(4000 * (l + 1) / 1461001);
    l -= Math.floor(1461 * i / 4) - 31;
    var j = Math.floor(80 * l / 2447);
    var day = l - Math.floor(2447 * j / 80);
    l = Math.floor(j / 11);
    var month = j + 2 - 12 * l;
    var year = 100 * (n - 49) + i + l;
    return { year: year, month: month, day: day };
  }
  function gregWeekday(y, m, d) {
    return new Date(y, m - 1, d).getDay(); // 0 = Sunday
  }
  function gregLabel(g) {
    return g.day + '/' + g.month + '/' + g.year;
  }

  var OCCASIONS = [
    { month: 1, day: 10, name: 'عاشورا', text: '10 محرم — اس دن کربلا میں امام حسین علیہ السلام کی شہادت ہوئی، سن 61 ہجری۔' },
    { month: 3, day: 12, name: 'میلاد النبی', text: '12 ربیع الاول — نبی محمد ﷺ کی ولادت کی یاد۔' },
    { month: 9, day: 1, name: 'رمضان کا پہلا دن', text: '1 رمضان — روزوں کے مہینے کی شروعات، اسی میں قرآن نازل ہوا۔' },
    { month: 9, day: 27, name: 'لیلۃ القدر', text: '27 رمضان کی رات — اس رات قرآن نازل ہوا، اس میں دعا کرتے ہیں اور نماز پڑھتے ہیں۔' },
    { month: 10, day: 1, name: 'عید الفطر', text: '1 شوال — رمضان کے ختم ہونے کی خوشی، رشتہ داروں سے ملتے ہیں اور غریبوں کو دیتے ہیں۔' },
    { month: 12, day: 9, name: 'یوم عرفہ', text: '9 ذوالحجہ — حج کا سب سے بڑا دن، حاجی عرفات میں کھڑے ہوتے ہیں۔' },
    { month: 12, day: 10, name: 'عید الاضحیٰ', text: '10 ذوالحجہ — قربانی کا دن، حضرت ابراہیم علیہ السلام کی قربانی یاد کرتے ہیں۔' }
  ];

  function render() {
    var now = new Date();
    var todayJD = gregToJD(now.getFullYear(), now.getMonth() + 1, now.getDate());
    var f = jdToFatimid(todayJD);
    var g = jdToGreg(todayJD);

    var todayEl = document.getElementById('todayDate');
    if (todayEl) {
      todayEl.textContent = f.day + ' ' + MONTHS[f.month - 1] + ' ' + f.year + 'ھ — مطابق ' + gregLabel(g) + 'م';
    }

    var titleEl = document.getElementById('monthTitle');
    if (titleEl) {
      titleEl.textContent = MONTHS[f.month - 1] + ' ' + f.year + 'ھ';
    }

    var grid = document.getElementById('monthGrid');
    if (grid) {
      var len = monthLength(f.year, f.month);
      var firstJD = fatimidToJD(f.year, f.month, 1);
      var firstGreg = jdToGreg(firstJD);
      var startDay = gregWeekday(firstGreg.year, firstGreg.month, firstGreg.day); // 0 = Sunday
      var html = '<table class="cal-table"><thead><tr>';
      for (var w = 0; w < 7; w++) html += '<th>' + WEEKDAYS[w] + '</th>';
      html += '</tr></thead><tbody><tr>';
      var cell = 0;
      for (var b = 0; b < startDay; b++) { html += '<td class="cal-empty"></td>'; cell++; }
      for (var d = 1; d <= len; d++) {
        var jd = firstJD + (d - 1);
        var gg = jdToGreg(jd);
        var cls = (d === f.day) ? ' class="cal-today"' : '';
        html += '<td' + cls + '><b>' + d + '</b><small>' + gg.day + '/' + gg.month + '</small></td>';
        cell++;
        if (cell % 7 === 0 && d < len) html += '</tr><tr>';
      }
      while (cell % 7 !== 0) { html += '<td class="cal-empty"></td>'; cell++; }
      html += '</tr></tbody></table>';
      grid.innerHTML = html;
    }

    var occList = document.getElementById('occasions');
    if (occList) {
      var items = [];
      OCCASIONS.forEach(function (o) {
        var jd = fatimidToJD(f.year, o.month, o.day);
        var fy = f.year;
        if (jd < todayJD) {
          jd = fatimidToJD(f.year + 1, o.month, o.day);
          fy = f.year + 1;
        }
        items.push({ jd: jd, fy: fy, o: o });
      });
      items.sort(function (a, b) { return a.jd - b.jd; });
      var out = '';
      items.forEach(function (it) {
        var gg = jdToGreg(it.jd);
        var left = it.jd - todayJD;
        var when = left === 0 ? 'آج' : (left + ' دن بعد');
        out += '<div class="card"><h3>' + it.o.name + '</h3>' +
          '<p><b>' + it.o.day + ' ' + MONTHS[it.o.month - 1] + ' ' + it.fy + 'هـ</b> — الموافق ' + gregLabel(gg) + 'م (' + when + ')</p>' +
          '<p>' + it.o.text + '</p></div>';
      });
      occList.innerHTML = out;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
