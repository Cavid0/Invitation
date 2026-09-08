'use client';

const SKY = '#2A1620';
const SKY_MID = '#4A2430';
const SKY_GLOW = '#8A4535';
const HILL = '#1C0F14';
const TREE = '#160B10';
const ROAD = '#232025';
const ASPHALT_DARK = '#1B191E';
const GRASS_DARK = '#101812';
const GRASS = '#1A281C';
const GOLD = '#E4C57F';

export function Sky() {
  return (
    <div className="car-sky" aria-hidden="true">
      <div className="car-sun" />
      <svg className="car-clouds" viewBox="0 0 800 300" preserveAspectRatio="none">
        {[
          [120, 60, 1], [420, 40, 0.7], [640, 90, 0.9], [280, 130, 0.55]
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity="0.1">
            <ellipse cx="0" cy="0" rx="90" ry="18" fill="#F2D9C4" />
            <ellipse cx="40" cy="-12" rx="60" ry="14" fill="#F2D9C4" />
          </g>
        ))}
      </svg>
      <svg className="car-birds" viewBox="0 0 200 60">
        {[[30, 20], [60, 12], [95, 24]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} q6 -6 12 0 M${x + 14} ${y - 4} q6 -6 12 0`} stroke={GOLD} strokeWidth="1.4" fill="none" opacity="0.4" />
        ))}
      </svg>
    </div>
  );
}

export function Hills() {
  return (
    <svg className="car-layer car-hills" viewBox="0 0 800 140" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 140 L0 78 Q80 30 160 66 Q240 96 330 58 Q420 24 520 62 Q620 96 700 56 Q760 30 800 60 L800 140 Z" fill={HILL} />
      <path d="M0 140 L0 100 Q120 66 240 96 Q360 122 480 92 Q600 66 720 98 Q770 110 800 100 L800 140 Z" fill={TREE} opacity="0.85" />
    </svg>
  );
}

export function TreeLine() {
  return (
    <svg className="car-layer car-treeline" viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 26 }).map((_, i) => {
        const x = i * 32 + (i % 3) * 6;
        const h = 26 + ((i * 13) % 30);
        const w = 14 + ((i * 7) % 10);
        return (
          <g key={i} opacity="0.95">
            <ellipse cx={x} cy={90 - h / 2} rx={w} ry={h / 2} fill={TREE} />
            <ellipse cx={x + w / 2} cy={90 - h / 2 + 4} rx={w * 0.7} ry={h / 2.4} fill="#1F1218" />
          </g>
        );
      })}
    </svg>
  );
}

export function RoadsideItems({ progress }: { progress: number }) {
  const items = Array.from({ length: 9 });
  const shift = (progress * 900) % 100;
  return (
    <div className="car-roadside" aria-hidden="true">
      {items.map((_, i) => {
        const base = i * 100 - shift;
        const left = i % 2 === 0;
        return (
          <div key={i} className={`rs-pair ${left ? 'rs-left' : 'rs-right'}`} style={{ bottom: `${-10 + ((base % 300) / 300) * 118}vh`, transform: `scale(${0.34 + ((base % 300) / 300) * 1.5})` }}>
            <svg className="rs-tree" viewBox="0 0 60 110">
              <rect x="27" y="66" width="6" height="42" rx="2.6" fill="#241612" />
              <ellipse cx="30" cy="42" rx="26" ry="26" fill="#18261C" />
              <ellipse cx="22" cy="48" rx="15" ry="14" fill="#1F2F23" />
              <ellipse cx="38" cy="52" rx="13" ry="12" fill="#14201A" />
            </svg>
            <svg className="rs-lamp" viewBox="0 0 26 130">
              <rect x="11.5" y="14" width="3.4" height="116" fill="#3A342C" />
              <path d="M13 14 Q13 6 22 6" stroke="#3A342C" strokeWidth="3.4" fill="none" />
              <ellipse cx="23" cy="7" rx="5" ry="3" fill="#FFE9B8" />
              <path d="M13 16 L4 58 L23 58 Z" fill="#FFDF9E" opacity="0.12" />
            </svg>
            <svg className="rs-grass" viewBox="0 0 80 54">
              {Array.from({ length: 14 }).map((_, j) => {
                const gx = j * 5.5 + 4;
                const gh = 18 + ((j * 17) % 30);
                const sway = j % 2 ? 3 : -3;
                return <path key={j} d={`M${gx} 54 Q${gx + sway} ${54 - gh / 2} ${gx + sway * 2} ${54 - gh}`} stroke={j % 3 ? GRASS : '#243626'} strokeWidth="2.2" fill="none" className="grass-blade" style={{ animationDelay: `${j * 0.18}s` }} />;
              })}
              <circle cx="16" cy="36" r="2.6" fill={GOLD} opacity="0.6" />
              <circle cx="58" cy="30" r="2.2" fill="#C46A6A" opacity="0.7" />
              <circle cx="66" cy="42" r="2.4" fill={GOLD} opacity="0.5" />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

export function Road({ progress }: { progress: number }) {
  return (
    <div className="car-road" aria-hidden="true">
      <div className="car-road-plane">
        <div className="road-tex" style={{ backgroundPositionY: `${progress * 2200}px` }} />
        <div className="road-dashes" style={{ backgroundPositionY: `${progress * 1900}px` }} />
        <div className="road-edge road-edge-l" style={{ backgroundPositionY: `${progress * 2200}px` }} />
        <div className="road-edge road-edge-r" style={{ backgroundPositionY: `${progress * 2200}px` }} />
      </div>
      <div className="road-side-l" />
      <div className="road-side-r" />
    </div>
  );
}

export function VenueGate({ active }: { active: boolean }) {
  return (
    <div className={`car-gate ${active ? 'show' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 420 300">
        <defs>
          <linearGradient id="gate-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F2E0AE" />
            <stop offset="1" stopColor="#8F6D26" />
          </linearGradient>
          <radialGradient id="gate-glow" cx="50%" cy="70%" r="70%">
            <stop offset="0%" stopColor="#FFE9B8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFE9B8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="210" cy="290" rx="200" ry="120" fill="url(#gate-glow)" />
        <path d="M60 300 L60 120 Q60 30 210 30 Q360 30 360 120 L360 300" fill="none" stroke="url(#gate-gold)" strokeWidth="10" />
        <path d="M60 120 Q60 30 210 30 Q360 30 360 120" fill="none" stroke="url(#gate-gold)" strokeWidth="6" />
        <rect x="52" y="118" width="316" height="10" rx="5" fill="url(#gate-gold)" />
        <text x="210" y="106" textAnchor="middle" fontSize="21" fontFamily="Georgia, serif" fill="#F2E0AE" letterSpacing="2">EVEREST HALL</text>
        <g stroke="url(#gate-gold)" strokeWidth="4" opacity="0.9">
          <line x1="128" y1="128" x2="128" y2="300" />
          <line x1="292" y1="128" x2="292" y2="300" />
        </g>
        <g stroke="url(#gate-gold)" strokeWidth="2" opacity="0.55">
          <line x1="128" y1="170" x2="292" y2="170" />
          <line x1="128" y1="222" x2="292" y2="222" />
        </g>
        <path d="M128 128 Q210 150 292 128" stroke="#C43B3B" strokeWidth="5" fill="none" />
        <circle cx="210" cy="143" r="7" fill="#C43B3B" />
        {[[100, 150], [320, 150], [210, 26], [80, 96], [340, 96]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4" fill="#FFE9B8" className="gate-light" style={{ animationDelay: `${i * 0.4}s` }} />
          </g>
        ))}
      </svg>
    </div>
  );
}
