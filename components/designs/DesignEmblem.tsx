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
    case 'pinkbow':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <g stroke="var(--gold-deep)" strokeWidth="2" strokeLinejoin="round" fill="rgba(217, 140, 164, 0.32)">
              <path d="M60 58 C46 44 30 40 26 48 C22 56 34 64 48 64 C40 68 36 76 40 82 C45 88 56 78 60 68 C64 78 75 88 80 82 C84 76 80 68 72 64 C86 64 98 56 94 48 C90 40 74 44 60 58 Z" />
            </g>
            <circle cx="60" cy="58" r="5.5" fill="var(--gold-deep)" />
            <path d="M57 66 L52 84 M63 66 L68 84" stroke="var(--gold-deep)" strokeWidth="2.2" strokeLinecap="round" />
            <g stroke="var(--accent)" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.85">
              <path d="M26 96 C34 92 42 92 48 96 M72 96 C80 92 88 92 94 96" />
              <ellipse cx="32" cy="92" rx="2.6" ry="4" transform="rotate(-28 32 92)" fill="var(--accent)" opacity="0.55" stroke="none" />
              <ellipse cx="88" cy="92" rx="2.6" ry="4" transform="rotate(28 88 92)" fill="var(--accent)" opacity="0.55" stroke="none" />
            </g>
          </svg>
        </div>
      );
    case 'embroidery':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <path d="M60 112 C60 96 60 84 60 72" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M60 82 C52 80 46 74 44 66 M60 82 C68 80 74 74 76 66" stroke="var(--accent)" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
            <g>
              <circle cx="60" cy="38" r="10" fill="none" stroke="var(--bloom, #D9A0B4)" strokeWidth="1.6" />
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (i * Math.PI) / 4;
                const x = 60 + Math.cos(a) * 10, y = 38 + Math.sin(a) * 10;
                const x2 = 60 + Math.cos(a) * 17, y2 = 38 + Math.sin(a) * 17;
                return <circle key={i} cx={(x + x2) / 2} cy={(y + y2) / 2} r="2" fill="var(--gold)" />;
              })}
              <circle cx="60" cy="38" r="4" fill="var(--gold-deep)" />
              <path d="M60 51 C57 47 52 48 52 51.4 C52 54 55.4 56.4 60 58.6 C64.6 56.4 68 54 68 51.4 C68 48 63 47 60 51 Z" fill="var(--bloom, #D9A0B4)" opacity="0.6" />
            </g>
            <g stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" opacity="0.8">
              <path d="M34 58 C40 55 44 50 45 44 M86 58 C80 55 76 50 75 44" />
              <circle cx="33" cy="60" r="1.7" fill="var(--gold)" stroke="none" />
              <circle cx="87" cy="60" r="1.7" fill="var(--gold)" stroke="none" />
              <circle cx="45" cy="42" r="1.7" fill="var(--gold)" stroke="none" />
              <circle cx="75" cy="42" r="1.7" fill="var(--gold)" stroke="none" />
            </g>
          </svg>
        </div>
      );
    case 'swan':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <g fill="var(--paper-card)" stroke="var(--gold)" strokeWidth="1.3" strokeLinecap="round">
              <path d="M46 78 C34 78 26 68 26 56 C26 46 32 38 40 36 C36 42 34 48 36 54 C38 60 44 64 52 64 C58 64 62 60 64 54 C66 60 66 68 60 74 C56 78 51 78 46 78 Z" />
              <path d="M74 78 C86 78 94 68 94 56 C94 46 88 38 80 36 C84 42 86 48 84 54 C82 60 76 64 68 64 C62 64 58 60 56 54 C54 60 54 68 60 74 C64 78 69 78 74 78 Z" />
            </g>
            <path d="M40 36 C42 30 46 27 50 28 C48 31 47 34 47 37 M80 36 C78 30 74 27 70 28 C72 31 73 34 73 37" stroke="var(--gold)" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M50 28 L44 30 L50 32 Z" fill="var(--gold-deep)" />
            <path d="M70 28 L76 30 L70 32 Z" fill="var(--gold-deep)" />
            <circle cx="60" cy="84" r="2.2" fill="var(--bloom, #C48A9A)" />
            <path d="M52 92 C56 90 64 90 68 92 M48 97 C55 94 65 94 72 97" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
            <circle cx="60" cy="30" r="1.8" fill="var(--gold)" />
            <path d="M60 14 L57 19 H63 Z" fill="var(--gold)" opacity="0.8" />
          </svg>
        </div>
      );
    case 'linenarch':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <path d="M30 108 V54 C30 36 43 22 60 22 C77 22 90 36 90 54 V108" stroke="var(--gold)" strokeWidth="1.6" />
            <path d="M38 108 V56 C38 42 48 30 60 30 C72 30 82 42 82 56 V108" stroke="var(--gold)" strokeWidth="1.1" opacity="0.65" />
            <g stroke="var(--accent)" strokeWidth="1.3" strokeLinecap="round" fill="none">
              <path d="M30 78 C24 74 20 68 20 60 M90 78 C96 74 100 68 100 60" opacity="0.8" />
              <path d="M30 92 C23 89 18 82 18 74 M90 92 C97 89 102 82 102 74" opacity="0.6" />
            </g>
            <ellipse cx="24" cy="66" rx="2.6" ry="4.4" transform="rotate(-32 24 66)" fill="var(--accent)" opacity="0.7" />
            <ellipse cx="96" cy="66" rx="2.6" ry="4.4" transform="rotate(32 96 66)" fill="var(--accent)" opacity="0.7" />
            <ellipse cx="22" cy="80" rx="2.4" ry="4" transform="rotate(-24 22 80)" fill="var(--burgundy)" opacity="0.5" />
            <ellipse cx="98" cy="80" rx="2.4" ry="4" transform="rotate(24 98 80)" fill="var(--burgundy)" opacity="0.5" />
          </svg>
        </div>
      );
    case 'ribbon':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <path d="M32 100 V52 C32 38 43 26 60 26 C77 26 88 38 88 52 V100" fill="rgba(255, 251, 250, 0.9)" stroke="var(--gold)" strokeWidth="1.4" />
            <g stroke="var(--gold-deep)" strokeWidth="2" strokeLinejoin="round" fill="rgba(227, 167, 184, 0.4)">
              <path d="M60 34 C52 26 40 24 37 30 C34 36 42 42 52 42 C46 45 44 51 47 55 C51 59 58 52 60 46 C62 52 69 59 73 55 C76 51 74 45 68 42 C78 42 86 36 83 30 C80 24 68 26 60 34 Z" />
            </g>
            <circle cx="60" cy="36" r="4" fill="var(--gold-deep)" />
            <path d="M57 42 L53 54 M63 42 L67 54" stroke="var(--gold-deep)" strokeWidth="2" strokeLinecap="round" />
            <g stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" opacity="0.8">
              <path d="M40 88 C46 84 52 84 56 88 M64 88 C70 84 76 84 82 88" />
              <ellipse cx="44" cy="84" rx="2.2" ry="3.6" transform="rotate(-26 44 84)" fill="var(--accent)" opacity="0.6" stroke="none" />
              <ellipse cx="76" cy="84" rx="2.2" ry="3.6" transform="rotate(26 76 84)" fill="var(--accent)" opacity="0.6" stroke="none" />
            </g>
          </svg>
        </div>
      );
    case 'memories':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <rect x="24" y="30" width="72" height="60" rx="5" stroke="var(--gold)" strokeWidth="1.6" />
            {Array.from({ length: 5 }).map((_, i) => (
              <circle key={i} cx={30 + i * 15} cy="34" r="2.6" fill="none" stroke="var(--gold)" strokeWidth="1" />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <circle key={i} cx={30 + i * 15} cy="86" r="2.6" fill="none" stroke="var(--gold)" strokeWidth="1" />
            ))}
            <rect x="40" y="44" width="40" height="32" rx="2" fill="var(--gold)" opacity="0.22" />
            <path d="M40 44 L80 44" stroke="var(--gold)" strokeWidth="1" />
            <path d="M52 60 L64 52 L64 68 Z" fill="var(--gold)" />
            <circle cx="60" cy="60" r="14" stroke="var(--gold)" strokeWidth="1.2" opacity="0.6" />
          </svg>
        </div>
      );
    case 'album':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <g transform="rotate(-6 52 62)">
              <rect x="30" y="40" width="44" height="44" rx="2.5" fill="var(--paper-card)" stroke="var(--gold)" strokeWidth="1.2" />
              <rect x="35" y="45" width="34" height="26" fill="var(--gold)" opacity="0.24" />
            </g>
            <g transform="rotate(4 70 66)">
              <rect x="48" y="44" width="44" height="44" rx="2.5" fill="var(--paper-card)" stroke="var(--gold)" strokeWidth="1.3" />
              <rect x="53" y="49" width="34" height="26" fill="var(--accent)" opacity="0.4" />
              <circle cx="70" cy="62" r="6" fill="none" stroke="var(--gold)" strokeWidth="1.1" />
              <path d="M56 84 C60 80 80 80 84 84" stroke="var(--gold)" strokeWidth="1.1" opacity="0.7" />
            </g>
            <path d="M40 30 h40" stroke="var(--gold)" strokeWidth="1" strokeDasharray="3 4" opacity="0.6" />
          </svg>
        </div>
      );
    case 'cinema':
      return (
        <div className={cls} aria-hidden="true">
          <svg className="emblem-svg" viewBox="0 0 120 120" fill="none">
            <g transform="rotate(-8 60 60)">
              <rect x="26" y="42" width="68" height="36" rx="3" fill="var(--gold)" opacity="0.16" stroke="var(--gold)" strokeWidth="1.5" />
              <path d="M26 42 L94 42" stroke="var(--gold)" strokeWidth="1.5" />
              <rect x="26" y="42" width="14" height="14" fill="var(--gold)" opacity="0.5" />
              <rect x="80" y="64" width="14" height="14" fill="var(--gold)" opacity="0.5" />
              <path d="M26 42 L50 66 M40 42 L64 66 M54 42 L78 66 M68 42 L94 66" stroke="var(--gold)" strokeWidth="1" opacity="0.55" />
              <path d="M26 56 H94" stroke="var(--gold)" strokeWidth="1" opacity="0.4" />
            </g>
            <path d="M46 86 C52 90 68 90 74 86" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
            <circle cx="46" cy="84" r="2" fill="var(--gold)" />
            <circle cx="74" cy="84" r="2" fill="var(--gold)" />
          </svg>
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
