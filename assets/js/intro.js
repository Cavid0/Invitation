'use strict';

(function () {
  if (new URLSearchParams(location.search).get('admin') === 'true') {
    location.replace(location.pathname.replace(/index\.html$/, '') + 'config.html');
    return;
  }
  var Intro = (function () {
    var sceneEl, fxCanvas, spark, dust, timerIds = [], finished = false;

    function later(fn, ms) { var id = setTimeout(fn, ms); timerIds.push(id); return id; }
    function clearTimers() { timerIds.forEach(clearTimeout); timerIds.length = 0; }

    function template() {
      var t = WeddingConfig.queryParam('template');
      return ['envelope', 'car', 'curtain'].indexOf(t) !== -1 ? t : 'envelope';
    }

    function reduced() {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function centerOf(el) {
      var r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }

    /* ---------- ENVELOPE ---------- */
    function bindEnvelope(scene) {
      var seal = scene.querySelector('.env-seal');
      var opened = false;
      function open(e) {
        if (opened) return;
        opened = true;
        var pt = (e && e.clientX !== undefined) ? { x: e.clientX, y: e.clientY } : centerOf(seal);
        seal.classList.remove('pulse');
        spark.spawnBurst(pt.x, pt.y, 34, 1.25);
        later(function () { spark.spawnBurst(pt.x, pt.y - 8, 20, 0.9); }, 180);
        seal.classList.add('broken');
        later(function () { scene.classList.add('is-open'); }, 210);
        later(finish, 3050);
      }
      scene.addEventListener('click', open);
    }

    /* ---------- CAR ---------- */
    function bindCar(scene) {
      var wrap = scene.querySelector('.car-wrap');
      var trail = ParticleEngine.trail();
      var launched = false;
      var carW = Math.min(window.innerWidth * 0.92, 620);

      function launch() {
        if (launched) return;
        launched = true;
        var y = scene.getBoundingClientRect().bottom - window.innerHeight * 0.09 - window.innerHeight * 0.14;
        trail.start(-carW * 0.4, y);
        scene.classList.add('is-open');

        var t0 = performance.now(), dur = 3500, delay = 250;
        function tick(now) {
          var el = now - t0 - delay;
          if (el < 0) el = 0;
          var p = Math.min(el / dur, 1);
          var eased = 1 - Math.pow(1 - p, 2.6);
          var x = -carW * 0.55 + eased * (window.innerWidth + carW * 1.25);
          trail.moveEmitter(x - carW * 0.34, y + (Math.random() - 0.5) * 8);
          if (p < 1) requestAnimationFrame(tick);
          else trail.stopEmitting();
        }
        requestAnimationFrame(tick);

        later(finish, 4600);
      }
      scene.addEventListener('click', launch);
    }

    /* ---------- CURTAIN ---------- */
    function bindCurtain(scene) {
      var tassel = scene.querySelector('.tassel');
      var glow = scene.querySelector('.curtain-glow');
      var opened = false;

      function open(e) {
        if (opened) return;
        opened = true;
        var pt = (e && e.clientX !== undefined && e.clientY !== undefined && (e.clientX || e.clientY))
          ? { x: e.clientX, y: e.clientY } : centerOf(tassel);
        spark.spawnBurst(pt.x, pt.y, 36, 1.3);
        later(function () { spark.spawnBurst(pt.x, pt.y - 14, 22, 1); }, 160);
        later(function () { spark.spawnBurst(pt.x, pt.y + 10, 16, 0.8); }, 340);
        tassel.classList.add('rise');
        later(function () {
          scene.classList.add('is-open');
          later(function () { glow.classList.add('fade-back'); }, 2100);
        }, 240);
        later(finish, 3900);
      }
      scene.addEventListener('click', open);
      var sx = null;
      scene.addEventListener('touchstart', function (e) {
        sx = e.touches[0].clientX;
      }, { passive: true });
      scene.addEventListener('touchmove', function (e) {
        if (sx !== null && !opened && Math.abs(e.touches[0].clientX - sx) > 42) open(e.touches[0]);
      }, { passive: true });
    }

    /* ---------- FINISH / REVEAL ---------- */
    function finish() {
      if (finished) return;
      finished = true;
      var scene = sceneEl.querySelector('.scene:not([hidden])');
      if (scene) {
        scene.classList.add('fade-out');
        later(function () {
          ParticleEngine.destroyAll();
          sceneEl.classList.add('gone');
          document.body.classList.add('revealed');
          document.dispatchEvent(new CustomEvent('wedding:revealed'));
        }, reduced() ? 60 : 800);
      } else {
        ParticleEngine.destroyAll();
        sceneEl.classList.add('gone');
        document.body.classList.add('revealed');
        document.dispatchEvent(new CustomEvent('wedding:revealed'));
      }
    }

    function skip() {
      clearTimers();
      ParticleEngine.destroyAll();
      sceneEl.classList.add('gone');
      document.body.classList.add('revealed');
      document.dispatchEvent(new CustomEvent('wedding:revealed'));
    }

    function applyScenePhotos() {
      var cfg = WeddingConfig.load();
      var carImg = sceneEl.querySelector('.car-photo');
      if (carImg) {
        carImg.addEventListener('error', function () { carImg.classList.add('img-failed'); });
        carImg.src = cfg.carPhotoUrl;
      }
      sceneEl.querySelectorAll('.velvet img').forEach(function (im) {
        im.addEventListener('error', function () { im.style.display = 'none'; });
        im.src = cfg.curtainPhotoUrl;
      });
    }

    function init() {
      sceneEl = document.getElementById('intro');
      if (!sceneEl) return;
      fxCanvas = document.getElementById('intro-fx');
      if (fxCanvas) ParticleEngine.init(fxCanvas);
      spark = ParticleEngine.spark();
      applyScenePhotos();

      var t = template();
      var scene = sceneEl.querySelector('.scene-' + t);
      if (!scene) { skip(); return; }
      scene.hidden = false;

      if (t === 'envelope') {
        dust = ParticleEngine.dust({ count: 30, sizeScale: 0.85 });
        dust.init();
        bindEnvelope(scene);
      } else if (t === 'car') {
        dust = ParticleEngine.dust({ count: 40, sizeScale: 1 });
        dust.init();
        bindCar(scene);
      } else {
        dust = ParticleEngine.dust({ count: 26, sizeScale: 0.8 });
        dust.init();
        bindCurtain(scene);
      }

      if (WeddingConfig.queryParam('skipintro') === '1') skip();
    }

    return { init: init };
  })();

  document.addEventListener('DOMContentLoaded', Intro.init);
})();
