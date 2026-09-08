'use client';

import { useEffect, useRef, useState } from 'react';
import PremiumCar from './PremiumCar';
import { Sky, Hills, TreeLine, RoadsideItems, Road, VenueGate } from './RoadLayers';
import './car.css';

const GATE_PROGRESS = 0.82;

export default function OpeningCar({ onArrive }: { onArrive: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const speedRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [arrived, setArrived] = useState(false);
  const arrivedRef = useRef(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    let raf = 0;
    let lastY: number | null = null;

    const loop = () => {
      const p = progressRef.current;
      const braking = p > GATE_PROGRESS ? Math.max(0, (p - GATE_PROGRESS) / (1 - GATE_PROGRESS)) : 0;
      const target = arrivedRef.current ? 0 : 0.016 * (1 - braking * 0.94);
      speedRef.current += (target - speedRef.current) * 0.08;
      if (speedRef.current < 0.0004) speedRef.current = 0;

      progressRef.current = Math.min(1, p + speedRef.current);
      setProgress(progressRef.current);
      raf = requestAnimationFrame(loop);
    };
    loop();

    const boost = (d: number) => {
      if (arrivedRef.current) return;
      const p = progressRef.current;
      const braking = p > GATE_PROGRESS ? Math.max(0, (p - GATE_PROGRESS) / (1 - GATE_PROGRESS)) : 0;
      speedRef.current = Math.min(0.05, speedRef.current + d * (1 - braking * 0.9));
    };

    const onTouchStart = (ev: TouchEvent) => {
      lastY = ev.touches[0].clientY;
    };
    const onTouchMove = (ev: TouchEvent) => {
      if (lastY === null) return;
      const dy = lastY - ev.touches[0].clientY;
      lastY = ev.touches[0].clientY;
      boost(dy / 900);
      ev.preventDefault();
    };
    const onWheel = (ev: WheelEvent) => boost(ev.deltaY / 900);
    const onPointerDown = () => boost(0.02);

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('wheel', onWheel, { passive: true });
    el.addEventListener('pointerdown', onPointerDown);

    const arriveTimer = setInterval(() => {
      if (!arrivedRef.current && progressRef.current >= 0.985) {
        arrivedRef.current = true;
        setArrived(true);
        setTimeout(onArrive, 2600);
      }
    }, 120);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(arriveTimer);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onPointerDown);
    };
  }, [onArrive]);

  const gateVisible = progress > GATE_PROGRESS;
  const carBob = Math.sin(progress * 240) * 0.9;

  return (
    <div className="scene-car2" ref={wrapRef}>
      <div className="car-world">
        <Sky />
        <Hills />
        <TreeLine />
        <RoadsideItems progress={progress} />
        <Road progress={progress} />
        <VenueGate active={gateVisible} />
        <div className="car-actor" style={{ transform: `translateY(${carBob}px)` }}>
          <PremiumCar />
        </div>
        <div className="car-hud">
          <span className="car-hud-bar"><span style={{ width: `${progress * 100}%` }} /></span>
          <span className="car-hud-txt">Aşağı sürüşdürün</span>
        </div>
        {arrived && <div className="car-arrive-flash" />}
      </div>
    </div>
  );
}
