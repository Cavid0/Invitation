'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { WeddingData } from '@/lib/config';
import { tr } from '@/lib/i18n';
import { initParticles, CAR_PHOTO_URL, CURTAIN_PHOTO_URL } from './particles';
import type { ParticleSystem } from './particles';
import './openings.css';

const ENVELOPE_DURATION = 3050;
const GIFT_DURATION = 2900;
const DOOR_DURATION = 3200;
const CURTAIN_DURATION = 3900;

export default function OpeningStage({ data, onDone }: { data: WeddingData; onDone: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const sparkRef = useRef<ParticleSystem | null>(null);
  const [phase, setPhase] = useState<'scene' | 'trans' | 'leaving'>('scene');
  const t = useMemo(() => tr(data.lang), [data.lang]);
  const names = `${data.groom} & ${data.bride}`;

  useEffect(() => {
    const canvas = fxRef.current;
    if (!canvas) return;
    const { spark, destroyAll } = initParticles(canvas);
    sparkRef.current = spark;
    return () => destroyAll();
  }, []);


  function toTransition() {
    setPhase('trans');
  }

  function openEnvelope(e: React.MouseEvent) {
    const scene = stageRef.current?.querySelector('.scene-env');
    const seal = scene?.querySelector('.env-seal') as HTMLElement;
    if (!scene || !seal || scene.classList.contains('open')) return;
    const rect = seal.getBoundingClientRect();
    sparkRef.current?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34, 1.25);
    setTimeout(() => sparkRef.current?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2 - 8, 20, 0.9), 180);
    seal.classList.remove('pulse');
    seal.classList.add('broken');
    setTimeout(() => scene.classList.add('open'), 210);
    setTimeout(toTransition, ENVELOPE_DURATION);
  }

  function openGift(e: React.MouseEvent) {
    const scene = stageRef.current?.querySelector('.scene-gift');
    const bow = scene?.querySelector('.gift-bow') as HTMLElement;
    if (!scene || scene.classList.contains('open')) return;
    const rect = bow?.getBoundingClientRect();
    if (rect) sparkRef.current?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30, 1.2);
    scene.classList.add('open');
    setTimeout(() => {
      if (rect) sparkRef.current?.burst(rect.left + rect.width / 2, rect.top, 26, 1.4);
    }, 700);
    setTimeout(toTransition, GIFT_DURATION);
  }

  function openDoor(e: React.MouseEvent) {
    const scene = stageRef.current?.querySelector('.scene-door');
    if (!scene || scene.classList.contains('open')) return;
    scene.classList.add('open');
    const rect = (scene.querySelector('.door-knob') as HTMLElement)?.getBoundingClientRect();
    if (rect) setTimeout(() => sparkRef.current?.burst(rect.left, rect.top + 8, 22, 1), 1200);
    setTimeout(toTransition, DOOR_DURATION);
  }

  function openCurtain(pt?: { x: number; y: number }) {
    const scene = stageRef.current?.querySelector('.scene-curtain');
    if (!scene || scene.classList.contains('open')) return;
    const tassel = scene.querySelector('.tassel') as HTMLElement;
    const rect = tassel.getBoundingClientRect();
    const x = pt?.x ?? rect.left + rect.width / 2;
    const y = pt?.y ?? rect.top + rect.height / 2;
    sparkRef.current?.burst(x, y, 36, 1.3);
    setTimeout(() => sparkRef.current?.burst(x, y - 14, 22, 1), 160);
    setTimeout(() => sparkRef.current?.burst(x, y + 10, 16, 0.8), 340);
    tassel.classList.add('rise');
    setTimeout(() => scene.classList.add('open'), 240);
    setTimeout(() => scene.querySelector('.curtain-glow')?.classList.add('fade-back'), 2340);
    setTimeout(toTransition, CURTAIN_DURATION);
  }

  function CarScene({ onRisen }: { onRisen: () => void }) {
    const worldRef = useRef<HTMLDivElement>(null);
    const carRef = useRef<HTMLDivElement>(null);
    const risenRef = useRef(false);

    useEffect(() => {
      const world = worldRef.current;
      const car = carRef.current;
      const el = stageRef.current;
      if (!world || !car || !el) return;

      let raf = 0;
      let progress = 0;
      let lastY: number | null = null;
      let cleanup: (() => void) | null = null;

      const render = () => {
        world.style.transform = `translateY(${-progress * 92}vh)`;
        car.style.transform = `translateX(calc(-50% + ${-95 + progress * 300}vw)) rotate(${progress * 0.4 - 0.2}deg)`;
      };

      const step = () => {
        render();
        raf = requestAnimationFrame(step);
      };
      step();

      const finish = () => {
        if (risenRef.current) return;
        risenRef.current = true;
        onRisen();
      };

      const addDelta = (d: number) => {
        if (risenRef.current) return;
        progress = Math.min(1, Math.max(0, progress + d));
        if (progress >= 1) finish();
      };

      const onTouchStart = (ev: TouchEvent) => {
        lastY = ev.touches[0].clientY;
      };
      const onTouchMove = (ev: TouchEvent) => {
        if (lastY === null) return;
        const dy = lastY - ev.touches[0].clientY;
        lastY = ev.touches[0].clientY;
        addDelta(dy / 2600);
        ev.preventDefault();
      };
      const onWheel = (ev: WheelEvent) => addDelta(ev.deltaY / 2400);

      el.addEventListener('touchstart', onTouchStart, { passive: true });
      el.addEventListener('touchmove', onTouchMove, { passive: false });
      el.addEventListener('wheel', onWheel, { passive: true });

      cleanup = () => {
        cancelAnimationFrame(raf);
        el.removeEventListener('touchstart', onTouchStart);
        el.removeEventListener('touchmove', onTouchMove);
        el.removeEventListener('wheel', onWheel);
      };

      return cleanup;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
      <div className="scene-car">
        <div className="car-world" ref={worldRef}>
          <div className="car-scene">
            <div className="streetlamp lamp-l" />
            <div className="streetlamp lamp-r" />
            <div className="road grain">
              <div className="road-tex" />
              <div className="road-edge top" />
              <div className="road-center" />
              <div className="road-edge bottom" />
            </div>
            <div className="headlight-beam" />
            <div className="car-wrap" ref={carRef}>
              <img
                className="car-photo" alt=""
                src={CAR_PHOTO_URL}
                onError={(ev) => (ev.target as HTMLImageElement).classList.add('img-failed')}
              />
              <div className="car-fallback">
                <svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="fb-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FDFDFB" /><stop offset="0.5" stopColor="#E8E8E6" /><stop offset="1" stopColor="#C9C9C6" /></linearGradient>
                    <linearGradient id="fb-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E2A33" /><stop offset="1" stopColor="#0D141B" /></linearGradient>
                  </defs>
                  <path d="M40 205 Q40 175 90 168 L150 160 Q210 120 260 112 L400 112 Q470 118 520 160 L585 172 Q615 180 612 200 L608 212 Q600 222 580 222 L70 220 Q42 220 40 205 Z" fill="url(#fb-body)" />
                  <path d="M175 158 Q225 126 268 120 L395 120 Q455 126 495 158 L400 166 L200 166 Z" fill="url(#fb-glass)" />
                  <circle cx="160" cy="220" r="34" fill="#101114" /><circle cx="160" cy="220" r="17" fill="#3A3D42" />
                  <circle cx="500" cy="220" r="34" fill="#101114" /><circle cx="500" cy="220" r="17" fill="#3A3D42" />
                </svg>
              </div>
              <div className="car-glow" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const hint =
    data.opening === 'car'
      ? t.openHintScroll
      : t.openHintTap;

  function renderScene(): React.ReactNode {
    switch (data.opening) {
      case 'envelope':
        return (
          <div className="scene scene-env" onClick={openEnvelope}>
            <div className="env-wrap grain">
              <div className="envelope">
                <div className="env-back grain" />
                <div className="env-card">
                  <div className="env-card-inner grain">
                    <div className="env-card-orn">
                      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M60 14 C55 8.5 46.5 10 46.5 16 C46.5 21 54.5 26.5 60 30 C65.5 26.5 73.5 21 73.5 16 C73.5 10 65 8.5 60 14 Z" fill="#C9A24B" />
                        <path d="M18 38 H102" stroke="#C9A24B" strokeWidth="0.8" />
                        <path d="M30 44 H90" stroke="#C9A24B" strokeWidth="0.8" />
                        <circle cx="60" cy="50" r="2.4" fill="#C9A24B" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="env-front grain" />
                <div className="env-flap">
                  <div className="flap-face flap-front grain" />
                  <div className="flap-face flap-back grain" />
                </div>
                <div className="env-seal pulse">
                  <svg viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 33 C11 26 4.5 21 4.5 13.5 4.5 8.6 8.2 6 11.9 6 c3.4 0 6.2 1.9 8.1 4.6 C21.9 7.9 24.7 6 28.1 6 31.8 6 35.5 8.6 35.5 13.5 35.5 21 29 26 20 33 Z" fill="#C9A24B" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        );
      case 'car':
        return <CarScene onRisen={toTransition} />;
      case 'curtain':
        return (
          <div className="scene scene-curtain" onClick={(e) => openCurtain({ x: e.clientX, y: e.clientY })}>
            <div className="curtain-glow" />
            {(['left', 'right'] as const).map((side) => (
              <div key={side} className={`curtain ${side}`}>
                <div className="velvet">
                  <img
                    alt="" src={CURTAIN_PHOTO_URL}
                    onError={(ev) => ((ev.target as HTMLImageElement).style.display = 'none')}
                  />
                  <div className="folds" />
                  <div className="sheen" />
                  <div className="valance" />
                </div>
                <div className="fringe" />
              </div>
            ))}
            <div className="tassel">
              <div className="cord c1" />
              <div className="cord c2" />
              <div className="tassel-knot" />
              <div className="tassel-skirt" />
            </div>
          </div>
        );
      case 'gift':
        return (
          <div className="scene scene-gift" onClick={openGift}>
            <div className="gift-wrap grain">
              <div className="gift-inner-glow" />
              <div className="gift-box" />
              <div className="gift-lid" />
              <div className="gift-bow">
                <div className="loop l" />
                <div className="loop r" />
                <div className="knot" />
              </div>
            </div>
          </div>
        );
      case 'door':
        return (
          <div className="scene scene-door" onClick={openDoor}>
            <div className="door-frame">
              <div className="door-arch" />
              <div className="door-light" />
              <div className="door">
                <div className="door-face" />
                <div className="door-knob" />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  const sceneEl = useMemo(() => renderScene(), []);

  useEffect(() => {
    document.body.classList.add('locked');
    return () => document.body.classList.remove('locked');
  }, []);

  useEffect(() => {
    if (phase !== 'leaving') return;
    stageRef.current?.classList.add('leaving');
    const id = setTimeout(onDone, 850);
    return () => clearTimeout(id);
  }, [phase, onDone]);

  return (
    <div ref={stageRef} className="stage">
      {sceneEl}
      {phase !== 'scene' && (
        <div className={`trans ${phase === 'trans' ? 'show' : ''} ${phase === 'leaving' ? 'leaving' : ''}`}>
          <svg className="trans-heart" viewBox="0 0 24 24" fill="url(#tg)">
            <defs>
              <linearGradient id="tg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E8D5A3" /><stop offset="0.5" stopColor="#C9A24B" /><stop offset="1" stopColor="#8F6D26" />
              </linearGradient>
            </defs>
            <path d="M12 21C6 16 2 12.5 2 8.6 2 5.8 4.2 4 6.6 4c2 0 3.6 1.1 4.4 2.7h2C13.8 5.1 15.4 4 17.4 4 19.8 4 22 5.8 22 8.6c0 3.9-4 7.4-10 12.4z" />
          </svg>
          <div className="trans-names">{names}</div>
          <p className="trans-sub">{t.transSubtitle}</p>
          <button
            className="trans-scroll" type="button"
            onClick={() => setPhase('leaving')}
            aria-label={data.lang === 'az' ? 'Dəvətnaməyə keç' : 'Go to invitation'}
          >
            <svg viewBox="0 0 18 30" fill="none" stroke="#D9BC7A" strokeWidth="1.6" strokeLinecap="round">
              <path d="M9 2 V24" /><path d="M3 19 L9 26 L15 19" />
            </svg>
            {data.lang === 'az' ? 'Keç' : 'Go'}
          </button>
        </div>
      )}
      {phase === 'scene' && <div className="hint-pill">{hint}</div>}
      <canvas ref={fxRef} className="fx" />
    </div>
  );
}
