import { useId } from 'react';
import type { OpeningId } from '@/lib/config';
import type { OpeningTone } from '@/lib/designs';
import Seal from './Seal';

interface SceneProps {
  opening: OpeningId;
  tone: OpeningTone;
  groom: string;
  bride: string;
  subtitle: string;
}

type PartProps = Omit<SceneProps, 'opening'> & { id: string; initials: [string, string] };

const initial = (name: string, fallback: string) => (name.trim()[0] || fallback).toLocaleUpperCase('az');

function Card({ groom, bride, subtitle }: Pick<SceneProps, 'groom' | 'bride' | 'subtitle'>) {
  return (
    <div className="card">
      <div className="txt">
        <b>{groom} &amp; {bride}</b>
        <span>{subtitle}</span>
      </div>
    </div>
  );
}

function Envelope({ id, initials, ...card }: PartProps) {
  const flapLiner = 'M5.5 42.16L46.6 6Q50 3.2 53.4 6L94.5 42.16Z';
  return (
    <div className="scene s-env">
      <div className="env">
        <div className="rear part">
          <div className="shade" />
          <div className="lining">
            <svg viewBox="0 0 100 68" preserveAspectRatio="none">
              <rect width="100" height="68" rx="1" fill="var(--env-dk)" />
              <rect x="2" y="1" width="96" height="60" fill="var(--liner)" />
              <rect x="2" y="1" width="96" height="60" fill={`url(#${id}-print)`} />
            </svg>
          </div>
          <div className="flap-in">
            <svg viewBox="0 0 100 42.16" preserveAspectRatio="none">
              <defs>
                <pattern id={`${id}-print`} width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
                  <g fill="none" stroke="var(--liner-ink)" strokeWidth=".45" strokeLinecap="round">
                    <path d="M2 11C4 8 5 5 4.5 2" />
                    <path d="M4.4 6C6.5 6 7.6 4.8 7.8 3 6 3 4.7 4 4.4 6ZM3.7 8.6C1.8 8 1 6.7 1.2 5 2.9 5.4 3.8 6.7 3.7 8.6Z" fill="var(--liner-ink)" fillOpacity=".28" />
                    <circle cx="10" cy="9.4" r="1.1" fill="var(--liner-ink)" fillOpacity=".55" stroke="none" />
                  </g>
                </pattern>
              </defs>
              <path d="M0 42.16L45.5 2.6Q50-1 54.5 2.6L100 42.16Z" fill="var(--env)" />
              <path d={flapLiner} fill="var(--liner)" />
              <path d={flapLiner} fill={`url(#${id}-print)`} />
            </svg>
          </div>
        </div>
        <Card {...card} />
        <div className="pocket part">
          <svg viewBox="0 0 100 68" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`${id}-pocket`} x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="var(--env-lt)" />
                <stop offset="1" stopColor="var(--env)" />
              </linearGradient>
              <filter id={`${id}-fold`} x="-10%" y="-20%" width="120%" height="140%">
                <feDropShadow dx="0" dy="-.5" stdDeviation=".9" floodOpacity=".38" />
              </filter>
            </defs>
            <path d="M0 1Q0 0 1 .8L50 40 0 68Z" fill="var(--env)" />
            <path d="M100 1Q100 0 99 .8L50 40 100 68Z" fill="var(--env)" />
            <path d="M0 67.4L45.6 33.4Q50 30.4 54.4 33.4L100 67.4Q100 68 99 68H1Q0 68 0 67.4Z" fill={`url(#${id}-pocket)`} filter={`url(#${id}-fold)`} />
          </svg>
        </div>
        <div className="flap">
          <svg viewBox="0 0 100 42.16" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`${id}-flap`} x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="var(--env)" />
                <stop offset="1" stopColor="var(--env-lt)" />
              </linearGradient>
              <filter id={`${id}-drop`} x="-10%" y="-10%" width="120%" height="140%">
                <feDropShadow dx="0" dy="1" stdDeviation="1.1" floodOpacity=".42" />
              </filter>
            </defs>
            <path d="M1 0H99Q100 0 99.4 .8L54.5 39.6Q50 43 45.5 39.6L.6 .8Q0 0 1 0Z" fill={`url(#${id}-flap)`} filter={`url(#${id}-drop)`} />
          </svg>
          <div className="seal"><Seal id={id} initials={initials} /></div>
        </div>
      </div>
    </div>
  );
}

function Gift({ id, tone, ...card }: PartProps) {
  const [light, mid, deep] = tone === 'dark' ? ['#B4536B', '#7A2033', '#4A0F1D'] : ['#FFF5F1', '#E9CDC6', '#B98D87'];
  const satin = `url(#${id}-satin)`;
  const loop = (
    <>
      <path d="M97 78C76 38 34 8 12 24-4 38 10 78 34 86 58 92 82 86 97 78Z" fill={satin} />
      <path d="M92 76C72 58 46 44 26 46 26 62 44 78 62 80 76 81 86 79 92 76Z" fill={deep} opacity=".72" />
      <path d="M90 70C70 46 42 24 20 28" fill="none" stroke={light} strokeWidth="2.4" opacity=".7" strokeLinecap="round" />
    </>
  );
  return (
    <div className="scene s-gift">
      <div className="gift">
        <div className="shade part" />
        <Card {...card} />
        <div className="box-body part"><div className="rib" /></div>
        <div className="lid"><div className="rib" /></div>
        <div className="bow">
          <svg viewBox="0 0 200 120">
            <defs>
              <linearGradient id={`${id}-satin`} x1="0" y1="0" x2=".3" y2="1">
                <stop stopColor={light} />
                <stop offset=".55" stopColor={mid} />
                <stop offset="1" stopColor={deep} />
              </linearGradient>
            </defs>
            <path d="M94 82C80 92 66 104 52 119L74 116 80 120C88 108 96 98 102 86Z" fill={satin} />
            <path d="M106 82C120 92 134 104 148 119L126 116 120 120C112 108 104 98 98 86Z" fill={satin} />
            {loop}
            <g transform="matrix(-1 0 0 1 200 0)">{loop}</g>
            <path d="M87 68Q100 61 113 68 117 80 112 93 100 99 88 93 83 80 87 68Z" fill={satin} stroke={deep} />
            <path d="M95 70Q92 80 95 91M105 70Q108 80 105 91" fill="none" stroke={deep} strokeWidth="1.4" opacity=".6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Curtain({ id, initials }: PartProps) {
  return (
    <div className="scene s-curtain">
      <div className="dim" />
      <div className="drape l" />
      <div className="drape r" />
      <div className="valance">
        <svg viewBox="0 0 300 94" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`${id}-swag`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#4C101D" />
              <stop offset=".6" stopColor="#8E2C42" />
              <stop offset="1" stopColor="#5E1524" />
            </linearGradient>
          </defs>
          {[0, 100, 200].map((x) => (
            <g key={x} transform={`translate(${x} 0)`} fill="none">
              <path d="M-6 0H106C100 62 72 88 50 88S0 62-6 0Z" fill={`url(#${id}-swag)`} />
              {[22, 42, 62].map((y) => (
                <g key={y}>
                  <path d={`M0 ${y * 0.18}C16 ${y + 4} 36 ${y + 12} 50 ${y + 12}S84 ${y + 4} 100 ${y * 0.18}`} stroke="#35090F" strokeWidth="5" opacity=".38" />
                  <path d={`M2 ${y * 0.18 + 7}C18 ${y + 11} 36 ${y + 19} 50 ${y + 19}S82 ${y + 11} 98 ${y * 0.18 + 7}`} stroke="#C25A72" strokeWidth="2" opacity=".35" />
                </g>
              ))}
              <path d="M-4 14C4 66 30 89 50 89S96 66 104 14" stroke="#D9B670" strokeWidth="4.5" strokeDasharray="2 1" />
            </g>
          ))}
        </svg>
      </div>
      <div className="plaque"><Seal id={id} initials={initials} brass /></div>
    </div>
  );
}

const LEAF_COLORS = ['#7F9A79', '#A9BD9E', '#5F7F63'];
const BLOSSOMS = [[150, 1], [180, 1.25], [212, 1], [20, 0.8], [318, 0.75]];

function Door() {
  return (
    <div className="scene s-door">
      <div className="house">
        <div className="casing" />
        <div className="hole">
          <div className="glow" />
          {['l', 'r'].map((side) => (
            <div key={side} className={`leaf ${side}`}>
              <div className="panel a" />
              <div className="panel b" />
              <div className="knob" />
            </div>
          ))}
        </div>
        <div className="wreath">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#6B5A40" strokeWidth="2.5" />
            {Array.from({ length: 30 }, (_, k) => (
              <g key={k} transform={`rotate(${k * 12} 50 50) translate(50 ${12 - ((k % 3) - 1) * 4}) rotate(${k % 2 ? 62 : 118})`}>
                <path d="M0-8C5-4 5 4 0 8-5 4-5-4 0-8Z" fill={LEAF_COLORS[k % 3]} />
              </g>
            ))}
            {BLOSSOMS.map(([angle, size]) => (
              <g key={angle} transform={`rotate(${angle} 50 50) translate(50 12) scale(${size})`}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cy="-4.2" rx="3.7" ry="4.6" transform={`rotate(${a})`} fill={size > 1 ? '#F6E3DF' : '#EBC7C4'} />
                ))}
                <circle r="2.2" fill="#C99A5B" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

const SCENES = { envelope: Envelope, curtain: Curtain, gift: Gift, door: Door };

export default function OpeningScene({ opening, ...props }: SceneProps) {
  const id = useId().replace(/:/g, '');
  const Scene = SCENES[opening];
  return <Scene id={id} initials={[initial(props.groom, 'B'), initial(props.bride, 'G')]} {...props} />;
}
