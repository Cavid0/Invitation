'use strict';

var ParticleEngine = (function () {
  var canvas, ctx, dpr, w, h, running = false, rafId = 0, systems = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function loop() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    var alive = false;
    for (var i = 0; i < systems.length; i++) {
      if (systems[i].active) { systems[i].step(); alive = true; }
    }
    if (!alive) { stop(); return; }
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function ensureLoop() {
    if (!running) { running = true; rafId = requestAnimationFrame(loop); }
  }

  function SparkSystem(opts) {
    this.parts = [];
    this.active = false;
    this.opts = opts || {};
  }

  SparkSystem.prototype.spawnBurst = function (x, y, count, power) {
    count = count || 26;
    power = power || 1;
    for (var i = 0; i < count; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = (Math.random() * 2.6 + 0.6) * power;
      this.parts.push({
        x: x, y: y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - Math.random() * 0.6,
        life: 1, decay: Math.random() * 0.012 + 0.012,
        size: Math.random() * 2.6 + 0.8,
        tw: Math.random() * Math.PI * 2,
        color: Math.random() < 0.72 ? '255, 216, 140' : '255, 244, 214'
      });
    }
    if (this.parts.length > 220) this.parts.splice(0, this.parts.length - 220);
    this.active = true;
    ensureLoop();
  };

  SparkSystem.prototype.step = function () {
    ctx.globalCompositeOperation = 'lighter';
    for (var i = this.parts.length - 1; i >= 0; i--) {
      var p = this.parts[i];
      p.x += p.vx; p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.985; p.vy *= 0.985;
      p.life -= p.decay;
      p.tw += 0.25;
      if (p.life <= 0 || p.x < -30 || p.x > w + 30 || p.y > h + 30) {
        this.parts.splice(i, 1);
        continue;
      }
      var fl = 0.65 + 0.35 * Math.sin(p.tw);
      var al = Math.max(0, p.life * fl);
      var r = p.size * (0.5 + p.life * 0.6);
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.2);
      g.addColorStop(0, 'rgba(255, 236, 190,' + (al * 0.95).toFixed(3) + ')');
      g.addColorStop(0.35, 'rgba(' + p.color + ',' + (al * 0.55).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + p.color + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    this.active = this.parts.length > 0;
  };

  SparkSystem.prototype.destroy = function () { this.active = false; this.parts.length = 0; };

  function DustSystem(opts) {
    this.parts = [];
    this.active = false;
    this.count = (opts && opts.count) || 42;
    this.warm = (opts && opts.warm) !== false;
    this.sizeScale = (opts && opts.sizeScale) || 1;
  }

  DustSystem.prototype.init = function () {
    this.parts.length = 0;
    for (var i = 0; i < this.count; i++) {
      this.parts.push({
        x: Math.random() * w, y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.5) * this.sizeScale,
        vy: -(Math.random() * 0.22 + 0.06),
        vx: (Math.random() - 0.5) * 0.16,
        tw: Math.random() * Math.PI * 2,
        ts: Math.random() * 0.02 + 0.008,
        base: Math.random() * 0.35 + 0.15
      });
    }
    this.active = true;
    ensureLoop();
  };

  DustSystem.prototype.step = function () {
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < this.parts.length; i++) {
      var p = this.parts[i];
      p.x += p.vx + Math.sin(p.tw * 0.7) * 0.08;
      p.y += p.vy;
      p.tw += p.ts;
      if (p.y < -12) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -12) p.x = w + 10;
      if (p.x > w + 12) p.x = -10;
      var al = p.base * (0.55 + 0.45 * Math.sin(p.tw));
      var col = this.warm ? '212, 175, 108' : '232, 232, 238';
      var r = p.r * 2.4;
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, 'rgba(' + col + ',' + al.toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + col + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    this.active = true;
  };

  DustSystem.prototype.destroy = function () { this.active = false; this.parts.length = 0; };

  function TrailSystem() {
    this.parts = [];
    this.active = false;
    this.emitX = -999;
    this.emitY = 0;
    this.emitting = false;
  }

  TrailSystem.prototype.start = function (x, y) {
    this.emitX = x; this.emitY = y; this.emitting = true; this.active = true;
    ensureLoop();
  };

  TrailSystem.prototype.moveEmitter = function (x, y) { this.emitX = x; this.emitY = y; };

  TrailSystem.prototype.stopEmitting = function () { this.emitting = false; };

  TrailSystem.prototype.step = function () {
    ctx.globalCompositeOperation = 'lighter';
    if (this.emitting) {
      for (var j = 0; j < 5; j++) {
        this.parts.push({
          x: this.emitX + (Math.random() - 0.5) * 26,
          y: this.emitY + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 1.4 - 0.7,
          vy: (Math.random() - 0.5) * 1.6 + 0.25,
          life: 1,
          decay: Math.random() * 0.016 + 0.011,
          size: Math.random() * 2.8 + 1,
          tw: Math.random() * Math.PI * 2,
          color: Math.random() < 0.75 ? '255, 216, 140' : '255, 246, 220'
        });
      }
      if (this.parts.length > 240) this.parts.splice(0, this.parts.length - 240);
    }
    for (var i = this.parts.length - 1; i >= 0; i--) {
      var p = this.parts[i];
      p.x += p.vx; p.y += p.vy;
      p.vy += 0.03;
      p.life -= p.decay;
      p.tw += 0.22;
      if (p.life <= 0) { this.parts.splice(i, 1); continue; }
      var fl = 0.6 + 0.4 * Math.sin(p.tw);
      var al = Math.max(0, p.life * fl);
      var r = p.size * (0.5 + p.life * 0.7);
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
      g.addColorStop(0, 'rgba(255, 238, 196,' + (al * 0.9).toFixed(3) + ')');
      g.addColorStop(0.4, 'rgba(' + p.color + ',' + (al * 0.5).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + p.color + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    this.active = this.parts.length > 0 || this.emitting;
  };

  TrailSystem.prototype.destroy = function () { this.active = false; this.parts.length = 0; this.emitting = false; };

  function init(el) {
    canvas = el;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', function () {
      resize();
      for (var i = 0; i < systems.length; i++) {
        if (systems[i] instanceof DustSystem && systems[i].active) systems[i].init();
      }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else ensureLoop();
    });
  }

  return {
    init: init,
    spark: function () { var s = new SparkSystem(); systems.push(s); return s; },
    dust: function (o) { var s = new DustSystem(o); systems.push(s); return s; },
    trail: function () { var s = new TrailSystem(); systems.push(s); return s; },
    stop: stop,
    destroyAll: function () {
      for (var i = 0; i < systems.length; i++) systems[i].destroy();
      systems.length = 0;
      stop();
      if (ctx) ctx.clearRect(0, 0, w, h);
    }
  };
})();
