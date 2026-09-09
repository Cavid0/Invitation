'use client';

import type { DesignId } from '@/lib/config';

export default function DesignEmblem({ design, initials, size = 'md' }: { design: DesignId; initials?: string; size?: 'sm' | 'md' }) {
  const cls = `emblem emblem-${size} emblem-for-${design}`;
  const mono = (initials || 'B&G').toUpperCase();

  switch (design) {
    case 'rings':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 120 78" fill="none">
            <circle cx="46" cy="42" r="26" stroke="var(--gold)" strokeWidth="3" />
            <circle cx="74" cy="42" r="26" stroke="var(--gold)" strokeWidth="3" opacity="0.9" />
            <path d="M60 10 C57.4 6.8 52.4 7.6 52.4 11.2 C52.4 14 56 16.6 60 19 C64 16.6 67.6 14 67.6 11.2 C67.6 7.6 62.6 6.8 60 10 Z" fill="var(--gold)" />
            <circle cx="46" cy="42" r="29" stroke="var(--gold)" strokeWidth="0.8" opacity="0.45" />
            <circle cx="74" cy="42" r="29" stroke="var(--gold)" strokeWidth="0.8" opacity="0.45" />
          </svg>
        </div>
      );
    case 'deco':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 120 100" fill="none">
            <circle cx="50" cy="46" r="20" stroke="var(--gold)" strokeWidth="1.8" />
            <circle cx="70" cy="46" r="20" stroke="var(--gold-deep)" strokeWidth="1.8" />
            <path d="M56 38 C54.4 36 51.4 36.6 51.4 39 C51.4 40.8 53.6 42.4 56 43.8 C58.4 42.4 60.6 40.8 60.6 39 C60.6 36.6 57.6 36 56 38 Z" fill="var(--accent)" />
            <g stroke="var(--gold)" strokeWidth="1.1" strokeLinecap="round">
              <path d="M28 82 L92 82" />
              <path d="M36 87 L84 87" opacity="0.6" />
              <path d="M18 76 L24 76 M96 76 L102 76" />
              <path d="M30 72 L26 68 M90 72 L94 68" opacity="0.7" />
            </g>
          </svg>
        </div>
      );
    case 'gold':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="var(--gold)" strokeWidth="1.6" />
            <circle cx="50" cy="50" r="39" stroke="var(--gold)" strokeWidth="0.7" opacity="0.55" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
              const r1 = 39, r2 = 46, rad = (a * Math.PI) / 180;
              return <line key={a} x1={50 + Math.cos(rad) * r1} y1={50 + Math.sin(rad) * r1} x2={50 + Math.cos(rad) * r2} y2={50 + Math.sin(rad) * r2} stroke="var(--gold)" strokeWidth="1.6" />;
            })}
            <text x="50" y="58.5" textAnchor="middle" fontSize="24" fontFamily="Georgia, 'Times New Roman', serif" fill="var(--gold-deep)" letterSpacing="1">{mono}</text>
          </svg>
        </div>
      );
    case 'lilac':
    case 'goldrose':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 110 100" fill="none">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse key={a} cx="55" cy="38" rx="11" ry="17" transform={`rotate(${a} 55 55)`} stroke="var(--gold)" strokeWidth="1.3" fill="none" opacity="0.85" />
            ))}
            <circle cx="55" cy="55" r="6.5" fill="var(--gold)" />
            <path d="M55 66 C55 78 50 84 42 90 M55 66 C55 78 60 84 68 90" stroke="var(--gold)" strokeWidth="1" opacity="0.7" />
            <path d="M14 50 C22 42 34 40 44 44 M96 50 C88 42 76 40 66 44" stroke="var(--gold)" strokeWidth="1" opacity="0.55" />
          </svg>
        </div>
      );
    case 'emerald':
    case 'burgundy':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 120 100" fill="none">
            <g stroke="var(--gold)" strokeWidth="1.3" fill="none">
              <path d="M60 88 C60 62 48 42 26 30" />
              <path d="M60 88 C60 62 72 42 94 30" />
            </g>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <ellipse cx={38 - i * 5.5} cy={44 - i * 12} rx="4" ry="9" transform={`rotate(${-38 - i * 6} ${38 - i * 5.5} ${44 - i * 12})`} fill="var(--gold)" opacity="0.8" />
                <ellipse cx={82 + i * 5.5} cy={44 - i * 12} rx="4" ry="9" transform={`rotate(${38 + i * 6} ${82 + i * 5.5} ${44 - i * 12})`} fill="var(--gold)" opacity="0.8" />
              </g>
            ))}
            <circle cx="60" cy="34" r="3" fill="var(--gold)" />
            <path d="M52 30 Q60 24 68 30" stroke="var(--gold)" strokeWidth="1" fill="none" />
          </svg>
        </div>
      );
    case 'teatro':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 120 100" fill="none">
            <path d="M22 84 C30 58 34 34 32 14 L60 26 L88 14 C86 34 90 58 98 84" stroke="var(--gold)" strokeWidth="1.6" fill="none" />
            <path d="M40 84 C46 64 48 44 47 28 L60 34 L73 28 C72 44 74 64 80 84" stroke="var(--gold)" strokeWidth="1" fill="none" opacity="0.6" />
            <circle cx="60" cy="52" r="9" stroke="var(--gold)" strokeWidth="1.4" fill="none" />
            <path d="M60 45 C58.4 43 55.4 43.6 55.4 46 C55.4 47.8 57.6 49.4 60 50.8 C62.4 49.4 64.6 47.8 64.6 46 C64.6 43.6 61.6 43 60 45 Z" fill="var(--accent)" />
          </svg>
        </div>
      );
    case 'royal':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 120 100" fill="none">
            <path d="M60 30 L50 18 L54 10 L60 14 L66 10 L70 18 Z" fill="var(--gold)" />
            <path d="M42 52 C42 44 48 38 56 38 C59 38 61 40 60 42 C58 40 54 41 54 45 C54 49 58 52 60 54 C62 52 66 49 66 45 C66 41 62 40 60 42 C59 40 61 38 64 38 C72 38 78 44 78 52 C78 64 66 72 60 76 C54 72 42 64 42 52 Z" fill="var(--gold)" opacity="0.92" />
            <path d="M36 78 C24 74 18 64 18 52 M84 78 C96 74 102 64 102 52" stroke="var(--gold)" strokeWidth="1.2" fill="none" />
            <ellipse cx="26" cy="66" rx="3.4" ry="7" transform="rotate(-40 26 66)" fill="var(--gold)" opacity="0.7" />
            <ellipse cx="94" cy="66" rx="3.4" ry="7" transform="rotate(40 94 66)" fill="var(--gold)" opacity="0.7" />
            <ellipse cx="21" cy="54" rx="3" ry="6.4" transform="rotate(-18 21 54)" fill="var(--gold)" opacity="0.5" />
            <ellipse cx="99" cy="54" rx="3" ry="6.4" transform="rotate(18 99 54)" fill="var(--gold)" opacity="0.5" />
          </svg>
        </div>
      );
    case 'champagne':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 120 100" fill="none">
            <g stroke="var(--gold)" strokeWidth="1.6" fill="none" strokeLinecap="round">
              <path d="M38 22 C38 40 42 52 48 58 L52 54 C46 48 44 36 45 22 Z" />
              <path d="M82 22 C82 40 78 52 72 58 L68 54 C74 48 76 36 75 22 Z" />
              <path d="M48 58 L44 80 M72 58 L76 80" />
              <path d="M38 78 H84" />
            </g>
            <path d="M56 34 C54.4 32 51.4 32.6 51.4 35 C51.4 36.8 53.6 38.4 56 39.8 C58.4 38.4 60.6 36.8 60.6 35 C60.6 32.6 57.6 32 56 34 Z" fill="var(--accent)" />
            <path d="M40 16 l2 3 M45 12 l1.4 2.6 M78 16 l-2 3 M73 12 l-1.4 2.6" stroke="var(--gold)" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'garden':
    case 'boho':
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 120 100" fill="none">
            <path d="M60 88 C60 66 60 46 60 30" stroke="var(--gold)" strokeWidth="1.3" />
            <path d="M60 66 C50 62 44 54 44 44 C54 46 60 54 60 66 Z" fill="var(--gold)" opacity="0.75" />
            <path d="M60 66 C70 62 76 54 76 44 C66 46 60 54 60 66 Z" fill="var(--gold)" opacity="0.75" />
            <path d="M60 46 C52 42 48 34 48 26 C56 28 60 36 60 46 Z" fill="var(--gold)" opacity="0.55" />
            <path d="M60 46 C68 42 72 34 72 26 C64 28 60 36 60 46 Z" fill="var(--gold)" opacity="0.55" />
            <circle cx="60" cy="26" r="5" stroke="var(--gold)" strokeWidth="1.3" fill="none" />
            <path d="M30 88 H90" stroke="var(--gold)" strokeWidth="1" opacity="0.6" />
          </svg>
        </div>
      );
    case 'beach':
      return (
        <div className={`${cls} emblem-flat`} aria-hidden="true">
          <svg viewBox="0 0 120 64" fill="none">
            <circle cx="60" cy="30" r="14" stroke="var(--gold)" strokeWidth="1.4" />
            <path d="M20 44 Q40 38 60 44 T100 44" stroke="var(--gold)" strokeWidth="1.2" fill="none" />
            <path d="M28 52 Q44 47 60 52 T92 52" stroke="var(--gold)" strokeWidth="0.9" fill="none" opacity="0.6" />
          </svg>
          <span className="emblem-rule" />
        </div>
      );
    case 'botanical':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="41" stroke="var(--gold)" strokeWidth="1" opacity="0.55" strokeDasharray="2.4 3.2" />
            <g stroke="var(--accent)" strokeWidth="1.4" fill="none" strokeLinecap="round">
              <path d="M60 12 C60 24 60 34 60 40" />
              <path d="M60 30 C52 27 47 21 46 14 C53 15 58 21 60 30 Z" fill="var(--accent)" opacity="0.75" />
              <path d="M60 30 C68 27 73 21 74 14 C67 15 62 21 60 30 Z" fill="var(--accent)" opacity="0.75" />
              <path d="M60 42 C52 39 46 34 44 27 C51 28 57 33 60 42 Z" fill="var(--accent)" opacity="0.55" />
              <path d="M60 42 C68 39 74 34 76 27 C69 28 63 33 60 42 Z" fill="var(--accent)" opacity="0.55" />
              <path d="M60 86 C52 84 45 79 42 72 M60 86 C68 84 75 79 78 72" opacity="0.7" />
              <path d="M60 100 C60 108 60 112 60 116" opacity="0.8" />
              <path d="M60 106 C54 104 50 100 49 95 C55 96 58 100 60 106 Z" fill="var(--accent)" opacity="0.5" />
              <path d="M60 106 C66 104 70 100 71 95 C65 96 62 100 60 106 Z" fill="var(--accent)" opacity="0.5" />
            </g>
            <ellipse cx="60" cy="48" rx="7.5" ry="9" fill="var(--bloom, #C77B96)" opacity="0.28" />
            <circle cx="60" cy="44" r="3.4" fill="var(--gold)" />
          </svg>
        </div>
      );
    case 'modern':
      return (
        <div className={`${cls} emblem-flat`} aria-hidden="true">
          <span className="emblem-mono">{mono}</span>
          <span className="emblem-rule" />
        </div>
      );
    default:
      return (
        <div className={cls} aria-hidden="true">
          <svg viewBox="0 0 110 100" fill="none">
            <path d="M55 82 C36 68 22 55 22 38 C22 26 31 20 40 20 C46 20 51.5 23.4 55 28.6 C58.5 23.4 64 20 70 20 C79 20 88 26 88 38 C88 55 74 68 55 82 Z" stroke="var(--gold)" strokeWidth="1.6" fill="none" />
            <text x="55" y="52" textAnchor="middle" fontSize="17" fontFamily="Georgia, serif" fill="var(--gold-deep)">{mono}</text>
            <circle cx="55" cy="90" r="2" fill="var(--gold)" />
          </svg>
        </div>
      );
  }
}
