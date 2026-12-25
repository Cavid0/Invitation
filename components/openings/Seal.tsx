const WAX = ['#A83E54', '#7A2033', '#4C0F1D', '#6E1A2C', '#460D1A', '#C4697B', '#E9BFC0', '#3C0A16'];
const BRASS = ['#FBE7B4', '#CFA24E', '#86602A', '#B98C3E', '#7A571F', '#FFF0C4', '#5A1322', '#F3D692'];
const BLOB =
  'M51 3C64 1 73 9 82 16c9 8 15 18 14 32-1 12 1 22-8 32-8 10-20 16-34 17-13 1-25-3-35-12C9 76 3 65 4 51 4 38 7 27 16 17 26 7 38 5 51 3Z';

export default function Seal({ id, initials, brass = false }: { id: string; initials: [string, string]; brass?: boolean }) {
  const c = brass ? BRASS : WAX;
  const text = (
    <>
      {initials[0]}
      <tspan fontSize="17">&amp;</tspan>
      {initials[1]}
    </>
  );
  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <radialGradient id={`${id}-wax`} cx=".36" cy=".28" r=".85">
          <stop stopColor={c[0]} />
          <stop offset=".5" stopColor={c[1]} />
          <stop offset="1" stopColor={c[2]} />
        </radialGradient>
      </defs>
      <path d={BLOB} fill="#2A070F" opacity=".35" transform="translate(2 5)" />
      <path d={BLOB} fill={`url(#${id}-wax)`} />
      <circle cx="50" cy="50" r="33" fill={c[3]} stroke={c[4]} strokeWidth="2.5" />
      <path d="M19 61A33 33 0 0 0 81 61" fill="none" stroke={c[5]} strokeWidth="1.6" opacity=".8" />
      <path d="M17 34C23 21 34 13 48 12" fill="none" stroke="#F0C4CB" strokeWidth="3" strokeLinecap="round" opacity=".5" />
      <g fontFamily="Georgia, 'Times New Roman', serif" textAnchor="middle" fontSize="27">
        <text x="50" y="58.6" fill={c[7]}>{text}</text>
        <text x="50" y="60" fill={c[6]}>{text}</text>
      </g>
    </svg>
  );
}
