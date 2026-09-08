export interface ParticleSystem {
  burst(x: number, y: number, count: number, power: number): void;
  destroy(): void;
}

export function initParticles(canvas: HTMLCanvasElement): {
  spark: ParticleSystem;
  destroyAll: () => void;
} {
  const ctx = canvas.getContext('2d')!;
  let dpr = 1, w = 0, h = 0, running = false, rafId = 0;
  const parts: Array<{
    x: number; y: number; vx: number; vy: number; life: number;
    decay: number; size: number; tw: number; color: string;
  }> = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function loop() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.985; p.vy *= 0.985;
      p.life -= p.decay;
      p.tw += 0.25;
      if (p.life <= 0 || p.x < -30 || p.x > w + 30 || p.y > h + 30) {
        parts.splice(i, 1);
        continue;
      }
      const fl = 0.65 + 0.35 * Math.sin(p.tw);
      const al = Math.max(0, p.life * fl);
      const r = p.size * (0.5 + p.life * 0.6) * 3.2;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, `rgba(255, 236, 190, ${(al * 0.95).toFixed(3)})`);
      g.addColorStop(0.35, `rgba(${p.color}, ${(al * 0.55).toFixed(3)})`);
      g.addColorStop(1, `rgba(${p.color}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    if (parts.length === 0) { running = false; return; }
    rafId = requestAnimationFrame(loop);
  }

  const spark: ParticleSystem = {
    burst(x, y, count = 26, power = 1) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (Math.random() * 2.6 + 0.6) * power;
        parts.push({
          x, y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - Math.random() * 0.6,
          life: 1, decay: Math.random() * 0.012 + 0.012,
          size: Math.random() * 2.6 + 0.8,
          tw: Math.random() * Math.PI * 2,
          color: Math.random() < 0.72 ? '255, 216, 140' : '255, 244, 214'
        });
      }
      if (parts.length > 240) parts.splice(0, parts.length - 240);
      if (!running) { running = true; rafId = requestAnimationFrame(loop); }
    },
    destroy() { parts.length = 0; }
  };

  function destroyAll() {
    parts.length = 0;
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    ctx.clearRect(0, 0, w, h);
    window.removeEventListener('resize', resize);
  }

  return { spark, destroyAll };
}

export const CAR_PHOTO_URL =
  'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80';
export const CURTAIN_PHOTO_URL =
  'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80';
