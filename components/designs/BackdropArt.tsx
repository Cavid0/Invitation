'use client';

import { useState } from 'react';
import type { DesignId } from '@/lib/config';
import { DESIGN_BG } from '@/lib/designs';

const TONE: Record<DesignId, { a: string; b: string; c: string; leaf: string; bloom: string }> = {
  modern: { a: '#FBFAF7', b: '#F1EEE6', c: '#E7E2D4', leaf: '#B9B39F', bloom: '#A98B4F' },
  glow: { a: '#FDF8EE', b: '#F9EDD4', c: '#F3DFB6', leaf: '#D9BC7A', bloom: '#D9A94B' },
  gold: { a: '#2A1E0E', b: '#3A2A14', c: '#4A3618', leaf: '#8A6D2C', bloom: '#D9BC7A' },
  burgundy: { a: '#2E0B11', b: '#3E1018', c: '#52121D', leaf: '#7E2233', bloom: '#D9BC7A' },
  lilac: { a: '#F7F5FA', b: '#EFECF6', c: '#E5E0F0', leaf: '#B9B0D4', bloom: '#9A8FBF' },
  goldrose: { a: '#FBF5EC', b: '#F5EADB', c: '#EDDCC4', leaf: '#C9A24B', bloom: '#C08A3E' },
  rings: { a: '#FCFAF5', b: '#F4EFE2', c: '#EAE2CC', leaf: '#C2A24E', bloom: '#C2A24E' },
  emerald: { a: '#0E2A1E', b: '#123526', c: '#17422F', leaf: '#2C5A42', bloom: '#D9BC7A' },
  royal: { a: '#260E0B', b: '#331110', c: '#421615', leaf: '#7E2233', bloom: '#E0B36A' },
  garden: { a: '#FBF9F2', b: '#F2F1E4', c: '#E7EAD4', leaf: '#8A9A5B', bloom: '#C77B96' },
  beach: { a: '#FBFAF6', b: '#EEF4F6', c: '#DDEBEF', leaf: '#6FA3B8', bloom: '#E0B36A' },
  champagne: { a: '#FDF9F1', b: '#F6EFDF', c: '#EDE3CC', leaf: '#C9B27E', bloom: '#D9A85C' },
  boho: { a: '#FAF3EA', b: '#F3E8D8', c: '#EADCC6', leaf: '#C09058', bloom: '#B5714F' },
  botanical: { a: '#FAF8F5', b: '#F2F0E6', c: '#E6E8D8', leaf: '#93A17C', bloom: '#C9A24B' },
  pinkbow: { a: '#FDF4F4', b: '#FBE7EC', c: '#F3D5DE', leaf: '#9CB08A', bloom: '#D98CA4' },
  embroidery: { a: '#F7F1E6', b: '#EFE5D2', c: '#E2D2B8', leaf: '#C9B77E', bloom: '#D9A0B4' },
  swan: { a: '#FBF6EC', b: '#F2E6D2', c: '#E8D8BE', leaf: '#8FA37F', bloom: '#C48A9A' },
  linenarch: { a: '#F6F3EC', b: '#EAE4D6', c: '#DCD2BE', leaf: '#B4788A', bloom: '#B8923E' },
  ribbon: { a: '#FBEEF0', b: '#F7DEE4', c: '#EFCDD8', leaf: '#A8B4A0', bloom: '#E3A7B8' },
  memories: { a: '#141210', b: '#1E1B18', c: '#2A241E', leaf: '#8A7A5A', bloom: '#C9A24B' },
  album: { a: '#EFE9DC', b: '#E4DBC8', c: '#D8CCB0', leaf: '#8A9A6E', bloom: '#A89050' },
  cinema: { a: '#0F0D0B', b: '#1A1614', c: '#262019', leaf: '#6E6248', bloom: '#D9BC7A' },
  rosearch: { a: '#F7F3EE', b: '#EFDAD2', c: '#E2C4BA', leaf: '#A09080', bloom: '#B08A78' },
  blushgate: { a: '#F3D8D6', b: '#E8C0BE', c: '#D8A4A4', leaf: '#9C8A84', bloom: '#C48A94' },
  petal: { a: '#FDF2F4', b: '#F4E0E4', c: '#E8C8D0', leaf: '#A89098', bloom: '#D49AA8' },
  drapery: { a: '#F0E6DF', b: '#D8C4BC', c: '#B89AA0', leaf: '#8A6A64', bloom: '#A86860' },
  greylinen: { a: '#EAE5E1', b: '#DCD4CE', c: '#C8BCB4', leaf: '#8E8884', bloom: '#A89878' },
  candle: { a: '#ECDDD5', b: '#DCC4B4', c: '#C8A894', leaf: '#9C8078', bloom: '#C48A78' },
  banquet: { a: '#F4D6D5', b: '#E4C0BE', c: '#D09898', leaf: '#A89090', bloom: '#C48A94' },
  couple: { a: '#F0E6DF', b: '#DCC0BC', c: '#B89AA0', leaf: '#8A6A64', bloom: '#B0868E' },
  nightgown: { a: '#17090C', b: '#241016', c: '#33201E', leaf: '#7E2233', bloom: '#C9A24B' },
  pinkart: { a: '#F4D6D4', b: '#E6C0BE', c: '#D09898', leaf: '#9C8886', bloom: '#D49AA6' },
  darkbloom: { a: '#1F070B', b: '#33131A', c: '#482028', leaf: '#7E2233', bloom: '#D9BC7A' },
  swanwaltz: { a: '#EFE8DE', b: '#E2D6C2', c: '#D0C0A6', leaf: '#8FA37F', bloom: '#B8913E' },
  nightflora: { a: '#1A0D0E', b: '#2A1618', c: '#3C2426', leaf: '#7E2233', bloom: '#D9BC7A' },
  dusk: { a: '#2A1412', b: '#3A201C', c: '#4E2C24', leaf: '#7E4A34', bloom: '#EFD2BC' },
  plaincream: { a: '#E8E0D4', b: '#DCD2BE', c: '#CCC0A6', leaf: '#A89478', bloom: '#B8913E' }
};

function Rose({ bloom, dark }: { bloom: string; dark: string }) {
  return (
    <g>
      {[30, 22, 14, 7].map((r, i) => (
        <circle key={i} r={r} fill="none" stroke={i % 2 ? bloom : dark} strokeWidth="2.4" opacity={0.9 - i * 0.12} />
      ))}
    </g>
  );
}

function Stem({ leaf, bloom, flip }: { leaf: string; bloom: string; flip?: boolean }) {
  return (
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      <path d="M0 0 C10 -18 8 -38 2 -56" stroke={leaf} strokeWidth="1.6" fill="none" />
      <ellipse cx="9" cy="-16" rx="7" ry="3" transform="rotate(-28 9 -16)" fill={leaf} opacity="0.8" />
      <ellipse cx="6" cy="-34" rx="6.4" ry="2.8" transform="rotate(-14 6 -34)" fill={leaf} opacity="0.66" />
      <g transform="translate(2 -62)">
        <Rose bloom={bloom} dark={leaf} />
      </g>
    </g>
  );
}

function RingsPattern({ tone }: { tone: string }) {
  return (
    <g stroke={tone} fill="none" strokeWidth="1.1" opacity="0.4">
      <circle cx="-58" cy="-70" r="17" />
      <circle cx="-40" cy="-70" r="17" />
      <circle cx="-58" cy="-70" r="12" opacity="0.6" />
      <circle cx="58" cy="-70" r="17" />
      <circle cx="76" cy="-70" r="17" />
      <circle cx="67" cy="-70" r="12" opacity="0.6" />
      <circle cx="-58" cy="80" r="17" />
      <circle cx="-40" cy="80" r="17" />
      <circle cx="58" cy="80" r="17" />
      <circle cx="76" cy="80" r="17" />
    </g>
  );
}

function SvgArt({ design }: { design: DesignId }) {
  const t = TONE[design];

  if (design === 'modern') {
    return (
      <svg className="design-bg" aria-hidden="true" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="800" fill={t.a} />
        <rect x="26" y="26" width="348" height="748" fill="none" stroke={t.c} strokeWidth="1" />
        <circle cx="200" cy="120" r="2.6" fill={t.bloom} />
      </svg>
    );
  }

  if (design === 'glow') {
    return (
      <svg className="design-bg design-bg-glow" aria-hidden="true" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="glowB" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor={t.c} stopOpacity="0.95" />
            <stop offset="60%" stopColor={t.b} />
            <stop offset="100%" stopColor={t.a} />
          </radialGradient>
        </defs>
        <rect width="400" height="800" fill="url(#glowB)" />
        {[
          [60, 140, 5], [330, 110, 3.4], [110, 90, 2.4], [280, 200, 4.4], [40, 300, 2.8],
          [350, 330, 3], [200, 60, 2.2], [80, 700, 3.4], [330, 660, 2.6], [180, 740, 2.2]
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#FFF6DC" opacity="0.5" className="bokeh-dot" style={{ animationDelay: `${i * 0.7}s` }} />
        ))}
      </svg>
    );
  }

  if (design === 'gold') {
    return (
      <svg className="design-bg" aria-hidden="true" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="800" fill={t.a} />
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={`M${i * 36} 0 L${i * 36 + 18} 26 L${i * 36} 52 Z`} fill="none" stroke={t.leaf} strokeWidth="1" opacity="0.5" />
        ))}
        <rect x="14" y="14" width="372" height="772" fill="none" stroke={t.leaf} strokeWidth="1.4" opacity="0.7" />
        <rect x="20" y="20" width="360" height="760" fill="none" stroke={t.bloom} strokeWidth="0.7" opacity="0.5" />
      </svg>
    );
  }

  if (design === 'burgundy' || design === 'emerald') {
    return (
      <svg className="design-bg" aria-hidden="true" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`vlt-${design}`} cx="50%" cy="36%" r="80%">
            <stop offset="0%" stopColor={t.c} />
            <stop offset="70%" stopColor={t.b} />
            <stop offset="100%" stopColor={t.a} />
          </radialGradient>
          <pattern id={`dm-${design}`} width="46" height="46" patternUnits="userSpaceOnUse">
            <path d="M23 4 C27 10 33 12 39 12 C33 16 30 22 30 28 C26 22 19 20 13 20 C19 16 22 10 23 4 Z" fill="none" stroke={t.leaf} strokeWidth="0.9" opacity="0.5" />
            <circle cx="23" cy="40" r="1.4" fill={t.leaf} opacity="0.4" />
          </pattern>
        </defs>
        <rect width="400" height="800" fill={`url(#vlt-${design})`} />
        <rect width="400" height="800" fill={`url(#dm-${design})`} />
        <rect x="12" y="12" width="376" height="776" fill="none" stroke={t.bloom} strokeWidth="1.2" opacity="0.75" />
      </svg>
    );
  }

  if (design === 'lilac' || design === 'goldrose') {
    return (
      <svg className="design-bg" aria-hidden="true" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="800" fill={t.a} />
        {[
          [52, 160, false, 0.9], [350, 220, true, 0.9],
          [44, 660, false, 0.75], [358, 600, true, 0.75]
        ].map(([x, y, flip, op], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(0.9)`} opacity={op as number}>
            <Stem leaf={t.leaf} bloom={t.bloom} flip={flip as boolean} />
          </g>
        ))}
        {design === 'goldrose' && (
          <g transform="translate(200 410)" opacity="0.16">
            <Rose bloom={t.bloom} dark={t.leaf} />
          </g>
        )}
      </svg>
    );
  }

  if (design === 'rings') {
    return (
      <svg className="design-bg" aria-hidden="true" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="800" fill={t.a} />
        <g transform="translate(200 400)"><RingsPattern tone={t.leaf} /></g>
        <g transform="translate(200 40)"><RingsPattern tone={t.leaf} /></g>
        <g transform="translate(200 760)"><RingsPattern tone={t.leaf} /></g>
      </svg>
    );
  }

  return (
    <svg className="design-bg" aria-hidden="true" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="800" fill={t.a} />
      <g opacity="0.5">
        <circle cx="200" cy="330" r="120" fill={t.b} />
        <circle cx="90" cy="520" r="70" fill={t.c} opacity="0.5" />
        <circle cx="320" cy="540" r="60" fill={t.b} opacity="0.6" />
      </g>
    </svg>
  );
}

export default function BackdropArt({ design }: { design: DesignId }) {
  const bg = DESIGN_BG[design];
  const [stage, setStage] = useState<'local' | 'remote' | 'svg'>(bg.local ? 'local' : 'remote');

  if (stage === 'svg') return <SvgArt design={design} />;

  return (
    <div className={`design-bg design-bg-photo ${bg.veil === 'none' ? 'design-bg-plain' : ''}`}>
      <img
        src={stage === 'local' ? bg.local : bg.remote}
        alt=""
        draggable={false}
        loading="lazy"
        onError={() => setStage(stage === 'local' ? 'remote' : 'svg')}
      />
      {bg.veil !== 'none' && <div className="design-veil" style={{ background: bg.veil }} />}
    </div>
  );
}
