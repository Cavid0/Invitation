'use strict';

(function () {
  var cfg = WeddingConfig.load();
  var byId = function (id) { return document.getElementById(id); };
  var toastTimer = 0;

  function setText(el, v) { if (el) el.textContent = v; }

  function renderConfig() {
    setText(byId('names'), cfg.groom + ' & ' + cfg.bride);
    setText(byId('subtitle'), cfg.subtitle);
    setText(byId('venueDate'), cfg.dateShort);
    setText(byId('venueName'), '“' + cfg.venueName + '”, ' + cfg.venueCity);
    var map = byId('mapBtn');
    if (map) map.href = cfg.mapsUrl;
    var img = byId('couplePhoto');
    if (img) {
      img.alt = cfg.groom + ' & ' + cfg.bride;
      img.src = cfg.photoUrl;
    }
  }

  /* ---------- countdown ---------- */
  function startCountdown() {
    var target = new Date(cfg.eventISO).getTime();
    if (isNaN(target)) return;
    var dEl = byId('cdD'), hEl = byId('cdH'), mEl = byId('cdM'), sEl = byId('cdS');
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) {
        setText(dEl, '00'); setText(hEl, '00'); setText(mEl, '00'); setText(sEl, '00');
        clearInterval(iv);
        return;
      }
      var s = Math.floor(diff / 1000);
      setText(dEl, String(Math.floor(s / 86400)));
      setText(hEl, pad(Math.floor(s % 86400 / 3600)));
      setText(mEl, pad(Math.floor(s % 3600 / 60)));
      setText(sEl, pad(s % 60));
    }
    tick();
    var iv = setInterval(tick, 1000);
  }

  /* ---------- hearts canvas ---------- */
  function startHearts() {
    var cv = byId('hearts');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w, h, hearts = [], raf = 0;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    function size() {
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(y) {
      return {
        x: Math.random() * w,
        y: y !== undefined ? y : h + 20,
        s: Math.random() * 9 + 4,
        v: Math.random() * 0.32 + 0.12,
        d: (Math.random() - 0.5) * 0.35,
        a: Math.random() * 0.13 + 0.05,
        p: Math.random() * Math.PI * 2
      };
    }
    function drawHeart(x, y, s, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(s / 10, s / 10);
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-5.2, -2.8, -10, 1, 0, 9.5);
      ctx.bezierCurveTo(10, 1, 5.2, -2.8, 0, 3);
      ctx.fill();
      ctx.restore();
    }
    function loop() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#B9964F';
      for (var i = 0; i < hearts.length; i++) {
        var p = hearts[i];
        p.y -= p.v;
        p.p += 0.011;
        p.x += p.d + Math.sin(p.p) * 0.22;
        if (p.y < -24) hearts[i] = make();
        drawHeart(p.x, p.y, p.s, Math.sin(p.p) * 0.22);
      }
      raf = requestAnimationFrame(loop);
    }
    size();
    for (var i = 0; i < 12; i++) hearts.push(make(Math.random() * h));
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (!raf) loop();
    });
    loop();
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- toast ---------- */
  function showToast(msg) {
    var t = byId('toast');
    if (!t) return;
    byId('toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3600);
  }

  /* ---------- RSVP ---------- */
  function initRsvp() {
    var form = byId('rsvpForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = byId('rsvpName').value.trim();
      if (!name) { showToast('Zəhmət olmasa adınızı yazın 🙏'); byId('rsvpName').focus(); return; }
      var attending = form.querySelector('input[name="attend"]:checked');
      if (!attending) { showToast('Zəhmət olmasa iştirakınızı seçin'); return; }
      var guests = byId('rsvpGuests').value;
      var yes = attending.value === 'yes';
      var msg = yes
        ? 'Təşəkkür edirik, ' + name + '! Sizi gözləyirik 💛'
        : name + ', təəssüfdir — növbəti dəfə mütləq birlikdə olacağıq 🤍';
      if (yes && Number(guests) > 1) msg += ' (' + guests + ' nəfər)';
      showToast(msg);
      form.reset();
    });
  }

  /* ---------- music ---------- */
  function initMusic() {
    var btn = byId('musicBtn');
    var audio = byId('bgm');
    if (!btn || !audio) return;
    var wantPlay = false, unlocked = false, usingFallback = false;

    function src() { return usingFallback ? WeddingConfig.DEFAULTS.musicUrl : cfg.musicUrl; }
    function applySrc() { audio.src = src(); }
    function fallback() {
      if (usingFallback) return;
      usingFallback = true;
      applySrc();
      audio.load();
      if (wantPlay) audio.play().catch(function () {});
    }
    audio.addEventListener('error', fallback);

    function setBtn() {
      btn.classList.toggle('paused', !wantPlay);
      btn.classList.toggle('playing', wantPlay);
      btn.setAttribute('aria-label', wantPlay ? 'Musiqini dayandır' : 'Musiqini başlat');
    }

    function tryPlay() {
      if (!unlocked) return;
      if (audio.paused) audio.play().then(setBtn).catch(function () { wantPlay = false; setBtn(); });
      else setBtn();
    }

    function unlock() {
      if (unlocked) return;
      unlocked = true;
      applySrc();
      audio.load();
      if (wantPlay) tryPlay();
    }

    btn.addEventListener('click', function () {
      wantPlay = !wantPlay;
      if (wantPlay && !unlocked) unlock();
      else if (wantPlay) tryPlay();
      else { audio.pause(); setBtn(); }
    });

    document.addEventListener('wedding:revealed', function () {
      wantPlay = true;
      setBtn();
      unlock();
    });
  }

  function init() {
    renderConfig();
    startCountdown();
    startHearts();
    initReveal();
    initRsvp();
    initMusic();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
