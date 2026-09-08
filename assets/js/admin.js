'use strict';

(function () {
  var current = null;
  var toastTimer = 0;

  function $(id) { return document.getElementById(id); }

  function showToast(msg) {
    var t = $('toast');
    if (!t) return;
    $('toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  function fillForm(cfg) {
    $('fGroom').value = cfg.groom;
    $('fBride').value = cfg.bride;
    $('fSubtitle').value = cfg.subtitle;
    $('fVenue').value = cfg.venueName;
    $('fCity').value = cfg.venueCity;
    $('fMaps').value = cfg.mapsUrl;
    $('fMusic').value = cfg.musicUrl;
    $('fPhoto').value = cfg.photoUrl;
    var iso = cfg.eventISO;
    var m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (m) {
      $('fDate').value = m[1] + '-' + m[2] + '-' + m[3];
      $('fTime').value = m[4] + ':' + m[5];
    }
  }

  function collect() {
    var d = $('fDate').value || '2026-10-11';
    var t = $('fTime').value || '18:00';
    var iso = d + 'T' + t + ':00+04:00';
    var cd = [
      'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
      'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'
    ];
    var dayNames = ['Bazar', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə'];
    var dt = new Date(iso);
    var dayName = isNaN(dt.getTime()) ? '' : dayNames[dt.getDay()];
    var dateHuman = parseInt(d.slice(8, 10), 10) + ' ' + cd[parseInt(d.slice(5, 7), 10) - 1] + ' ' + d.slice(0, 4);
    var dateDisplay = dateHuman + ' (' + dayName + ' günü), ' + t;
    var dateShort = dateHuman + ' (' + dayName + ') | ' + t;
    return {
      groom: $('fGroom').value.trim() || 'İlkin',
      bride: $('fBride').value.trim() || 'Anaxanım',
      subtitle: $('fSubtitle').value.trim() || 'Sizi ömrümüzün ən özəl gününə dəvət edirik!',
      eventISO: iso,
      dateDisplay: dateDisplay,
      dateShort: dateShort,
      venueName: $('fVenue').value.trim() || 'Everest Hall',
      venueCity: $('fCity').value.trim() || 'Bakı',
      mapsUrl: $('fMaps').value.trim() || WeddingConfig.DEFAULTS.mapsUrl,
      musicUrl: $('fMusic').value.trim() || WeddingConfig.DEFAULTS.musicUrl,
      musicTitle: WeddingConfig.DEFAULTS.musicTitle,
      photoUrl: $('fPhoto').value.trim() || WeddingConfig.DEFAULTS.photoUrl,
      carPhotoUrl: WeddingConfig.DEFAULTS.carPhotoUrl,
      curtainPhotoUrl: WeddingConfig.DEFAULTS.curtainPhotoUrl
    };
  }

  function refreshLinks(cfg) {
    var links = WeddingConfig.shareLinks(cfg);
    $('linkEnvelope').value = links.envelope;
    $('linkCar').value = links.car;
    $('linkCurtain').value = links.curtain;
    return links;
  }

  function sync() {
    current = collect();
    WeddingConfig.save(current);
    refreshLinks(current);
  }

  function save() {
    sync();
    showToast('Yadda saxlanıldı — linklər yeniləndi');
  }

  function copyText(input) {
    input.select();
    input.setSelectionRange(0, 99999);
    var done = function () { showToast('Link kopyalandı'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(input.value).then(done, function () {
        try { document.execCommand('copy'); done(); } catch (e) { showToast('Kopyalama alınmadı'); }
      });
    } else {
      try { document.execCommand('copy'); done(); } catch (e) { showToast('Kopyalama alınmadı'); }
    }
  }

  function init() {
    current = WeddingConfig.load();
    fillForm(current);
    refreshLinks(current);

    ['fGroom', 'fBride', 'fSubtitle', 'fDate', 'fTime', 'fVenue', 'fCity', 'fMaps', 'fMusic', 'fPhoto'].forEach(function (id) {
      var el = $(id);
      if (el) {
        el.addEventListener('change', save);
        el.addEventListener('input', debounce(sync, 600));
      }
    });

    document.querySelectorAll('.btn-copy').forEach(function (btn) {
      btn.addEventListener('click', function () {
        copyText($(btn.getAttribute('data-target')));
      });
    });

    $('btnPreview').addEventListener('click', function () {
      save();
      var l = WeddingConfig.shareLinks(current);
      window.open(l.envelope, '_blank');
    });

    $('btnReset').addEventListener('click', function () {
      if (confirm('Bütün məlumatlar ilkin vəziyyətə qaytarılsın?')) {
        WeddingConfig.clear();
        current = WeddingConfig.load();
        fillForm(current);
        refreshLinks(current);
        showToast('İlkin məlumatlar bərpa olundu');
      }
    });
  }

  function debounce(fn, ms) {
    var t = 0;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
