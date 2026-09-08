'use client';

import { useEffect, useState } from 'react';
import type { DesignId } from '@/lib/config';
import { DEFAULT_PHOTO } from '@/lib/config';
import { DESIGN_FRAME } from '@/lib/designs';

export default function PhotoFrame({
  photoUrl,
  design,
  names
}: {
  photoUrl: string;
  design: DesignId;
  names: string;
}) {
  const [src, setSrc] = useState(photoUrl || DEFAULT_PHOTO);
  useEffect(() => setSrc(photoUrl || DEFAULT_PHOTO), [photoUrl]);
  const kind = DESIGN_FRAME[design];

  return (
    <section className="photo-wrap reveal" aria-label={names}>
      {kind === 'wreath' && <FrameWreath />}
      {kind === 'arch' && <FrameArch />}
      {kind === 'laurel' && <FrameLaurel />}
      {kind === 'deco' && <FrameDeco />}
      {kind === 'rings' && <FrameRings />}
      {kind === 'lines' && <span className="frame-lines" aria-hidden="true" />}
      {kind === 'minimal' && <span className="frame-minimal-ring" aria-hidden="true" />}
      <div className="photo-frame">
        <img src={src} alt={names} loading="lazy" />
      </div>
    </section>
  );
}

function FrameWreath() {
  return (
    <svg className="frame-ring-svg" viewBox="0 0 240 240" fill="none" aria-hidden="true">
      <defs>
        <g id="wb">
          <path d="M0 0 Q26 -7 52 -2" stroke="var(--accent-leaf)" strokeWidth="1.4" fill="none" />
          <ellipse cx="14" cy="-4.4" rx="7.5" ry="3.4" transform="rotate(-18 14 -4.4)" fill="var(--accent-leaf)" />
          <ellipse cx="30" cy="-5.4" rx="7.5" ry="3.4" transform="rotate(-6 30 -5.4)" fill="var(--accent-leaf)" opacity="0.85" />
          <ellipse cx="45" cy="-3.4" rx="7" ry="3.2" transform="rotate(6 45 -3.4)" fill="var(--accent-leaf)" opacity="0.92" />
          <circle cx="54" cy="-2.4" r="2" fill="var(--gold)" />
        </g>
        <g id="gf">
          <circle r="2.6" fill="var(--gold)" opacity="0.8" />
          <circle cx="0" cy="-5" r="2.4" fill="var(--gold)" />
          <circle cx="4.6" cy="2" r="2.4" fill="var(--gold)" />
          <circle cx="-4.6" cy="2" r="2.4" fill="var(--gold)" />
          <circle cx="2.6" cy="4.6" r="2.2" fill="var(--gold)" opacity="0.8" />
          <circle cx="-2.6" cy="4.6" r="2.2" fill="var(--gold)" opacity="0.8" />
        </g>
      </defs>
      <g transform="translate(120 128)">
        {[150, 163, 177, 191, 204].map((a) => (
          <g key={a} transform={`rotate(${a})`}><use href="#wb" /></g>
        ))}
        {[330, 317, 303, 289, 276].map((a) => (
          <g key={a} transform={`rotate(${a})`}><g transform="scale(-1 1)"><use href="#wb" /></g></g>
        ))}
        <use href="#gf" transform="translate(-92 46)" />
        <use href="#gf" transform="translate(92 46) scale(0.85)" />
        <use href="#gf" transform="translate(-70 74) scale(0.7)" />
        <use href="#gf" transform="translate(66 78) scale(0.62)" />
      </g>
    </svg>
  );
}

function FrameArch() {
  return (
    <svg className="frame-arch" viewBox="0 0 200 240" fill="none" aria-hidden="true">
      <path d="M30 236 V96 A70 70 0 0 1 170 96 V236" stroke="var(--gold)" strokeWidth="1.6" fill="none" />
      <path d="M38 236 V98 A62 62 0 0 1 162 98 V236" stroke="var(--gold)" strokeWidth="0.8" fill="none" opacity="0.6" />
    </svg>
  );
}

function FrameLaurel() {
  return (
    <svg className="frame-laurel" viewBox="0 0 240 240" fill="none" aria-hidden="true">
      <g stroke="var(--gold)" strokeWidth="1.6" fill="none" opacity="0.9">
        <path d="M120 20 C150 40 175 78 180 128" />
        <path d="M120 20 C90 40 65 78 60 128" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <ellipse cx={154 + i * 9} cy={44 + i * 18} rx="4.5" ry="11" transform={`rotate(${55 + i * 7} ${154 + i * 9} ${44 + i * 18})`} fill="var(--gold)" opacity="0.75" stroke="none" />
            <ellipse cx={86 - i * 9} cy={44 + i * 18} rx="4.5" ry="11" transform={`rotate(${-55 - i * 7} ${86 - i * 9} ${44 + i * 18})`} fill="var(--gold)" opacity="0.75" stroke="none" />
          </g>
        ))}
        <circle cx="120" cy="222" r="3" fill="var(--gold)" stroke="none" />
        <path d="M104 214 Q120 224 136 214" stroke="var(--gold)" />
      </g>
    </svg>
  );
}

function FrameDeco() {
  return (
    <svg className="frame-ring-svg" viewBox="0 0 240 240" fill="none" aria-hidden="true">
      <g stroke="var(--gold)" strokeWidth="1.4" opacity="0.9">
        <circle cx="120" cy="120" r="106" fill="none" />
        <circle cx="120" cy="120" r="98" fill="none" strokeWidth="0.7" opacity="0.6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const rad = (a * Math.PI) / 180;
          const x1 = 120 + Math.cos(rad) * 98;
          const y1 = 120 + Math.sin(rad) * 98;
          const x2 = 120 + Math.cos(rad) * 106;
          const y2 = 120 + Math.sin(rad) * 106;
          return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="2" />;
        })}
        <path d="M92 10 l28 -8 l28 8 l-28 8 Z" fill="var(--gold)" stroke="none" opacity="0.85" />
      </g>
    </svg>
  );
}

function FrameRings() {
  return (
    <svg className="frame-ring-svg" viewBox="0 0 240 240" fill="none" aria-hidden="true">
      <g stroke="var(--gold)" fill="none" strokeWidth="2" opacity="0.9">
        <circle cx="108" cy="120" r="92" />
        <circle cx="132" cy="120" r="92" />
        <circle cx="120" cy="120" r="103" strokeWidth="1" opacity="0.5" />
      </g>
      <g fill="var(--gold)" opacity="0.9">
        <path d="M120 34 c-3 -4 -9 -3 -9 1.4 0 3 4.5 6 9 8.6 4.5 -2.6 9 -5.6 9 -8.6 0 -4.4 -6 -5.4 -9 -1.4 Z" />
      </g>
    </svg>
  );
}
