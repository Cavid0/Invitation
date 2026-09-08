'use client';

import { useEffect, useRef } from 'react';

export default function Hearts({ color }: { color: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    const hearts: Array<{ x: number; y: number; s: number; v: number; d: number; a: number; p: number }> = [];

    const size = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const make = (y?: number) => ({
      x: Math.random() * w,
      y: y !== undefined ? y : h + 20,
      s: Math.random() * 9 + 4,
      v: Math.random() * 0.32 + 0.12,
      d: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.13 + 0.05,
      p: Math.random() * Math.PI * 2
    });

    const drawHeart = (x: number, y: number, s: number, rot: number, a: number) => {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(s / 10, s / 10);
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-5.2, -2.8, -10, 1, 0, 9.5);
      ctx.bezierCurveTo(10, 1, 5.2, -2.8, 0, 3);
      ctx.fill();
      ctx.restore();
    };

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (let i = 0; i < hearts.length; i++) {
        const p = hearts[i];
        p.y -= p.v;
        p.p += 0.011;
        p.x += p.d + Math.sin(p.p) * 0.22;
        if (p.y < -24) hearts[i] = make();
        drawHeart(p.x, p.y, p.s, Math.sin(p.p) * 0.22, p.a);
      }
      raf = requestAnimationFrame(loop);
    };

    size();
    for (let i = 0; i < 12; i++) hearts.push(make(Math.random() * h));
    window.addEventListener('resize', size);
    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) loop();
    };
    document.addEventListener('visibilitychange', onVis);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [color]);

  return <canvas ref={ref} className="leaf-bg" aria-hidden="true" />;
}
