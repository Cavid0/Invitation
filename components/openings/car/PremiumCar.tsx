export default function PremiumCar() {
  return (
    <div className="pcar" aria-hidden="true">
      <svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rc-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.5" stopColor="#F4F4F2" />
            <stop offset="0.85" stopColor="#DCDCDA" />
            <stop offset="1" stopColor="#C2C2BF" />
          </linearGradient>
          <linearGradient id="rc-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EDEDED" />
            <stop offset="1" stopColor="#D2D2CF" />
          </linearGradient>
          <linearGradient id="rc-window" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2E3D47" />
            <stop offset="0.55" stopColor="#121A21" />
            <stop offset="1" stopColor="#070B0F" />
          </linearGradient>
          <linearGradient id="rc-chrome" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8E9398" />
            <stop offset="0.35" stopColor="#FFFFFF" />
            <stop offset="0.6" stopColor="#C4C9CE" />
            <stop offset="1" stopColor="#767C82" />
          </linearGradient>
          <linearGradient id="rc-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8A5A22" />
            <stop offset="0.4" stopColor="#E4C57F" />
            <stop offset="0.62" stopColor="#C9A24B" />
            <stop offset="1" stopColor="#7A4E1C" />
          </linearGradient>
          <radialGradient id="rc-tailglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF7A62" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#FF7A62" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="rc-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="180" cy="286" rx="150" ry="13" fill="url(#rc-shadow)" />

        <g className="pcar-body-sway">
          <path d="M52 252 L308 252 L308 196 Q308 184 292 181 L250 176 Q244 148 218 142 L142 142 Q116 148 110 176 L68 181 Q52 184 52 196 Z" fill="url(#rc-roof)" />
          <path d="M118 176 Q124 154 144 150 L216 150 Q236 154 242 176 Z" fill="url(#rc-window)" />
          <path d="M180 152 L180 174" stroke="#39424A" strokeWidth="3" opacity="0.8" />
          <path d="M128 172 Q180 166 232 172 L232 176 L128 176 Z" fill="#1C252C" opacity="0.9" />

          <path d="M46 252 L314 252 L314 190 Q314 176 296 173 L252 168 Q244 140 216 134 L144 134 Q116 140 108 168 L64 173 Q46 176 46 190 Z" fill="url(#rc-body)" />

          <path d="M62 196 L298 196" stroke="url(#rc-chrome)" strokeWidth="2.6" opacity="0.9" />

          <path d="M60 208 L300 208 L300 236 L60 236 Z" fill="#F8F8F6" />
          <path d="M60 208 L300 208" stroke="#B9B9B6" strokeWidth="1" opacity="0.7" />

          <g className="pcar-ribbon">
            <path d="M120 184 L240 184 L240 194 L120 194 Z" fill="url(#rc-ribbon)" />
            <g transform="translate(180 178)">
              <path d="M0 0 C-8 -13 -24 -9 -19 3 C-16 10 -6 10 0 0 Z" fill="#E4C57F" />
              <path d="M0 0 C8 -13 24 -9 19 3 C16 10 6 10 0 0 Z" fill="#C9A24B" />
              <circle r="4" fill="#A9853B" />
              <path d="M-2 4 L-6 16 M2 4 L6 16" stroke="#C9A24B" strokeWidth="2.4" />
            </g>
          </g>

          <g>
            <ellipse cx="86" cy="224" rx="17" ry="13" fill="url(#rc-tailglow)" />
            <ellipse cx="274" cy="224" rx="17" ry="13" fill="url(#rc-tailglow)" />
            <rect x="66" y="214" width="40" height="16" rx="7" fill="#B33232" />
            <rect x="70" y="217" width="30" height="9" rx="4.5" fill="#FF7A62" />
            <rect x="254" y="214" width="40" height="16" rx="7" fill="#B33232" />
            <rect x="258" y="217" width="30" height="9" rx="4.5" fill="#FF7A62" />
          </g>

          <rect x="146" y="238" width="68" height="16" rx="4" fill="#F4F4F2" stroke="url(#rc-chrome)" strokeWidth="1.4" />
          <rect x="154" y="242" width="52" height="8" rx="2" fill="#EDE6C8" />
          <text x="180" y="249" textAnchor="middle" fontSize="7" fontFamily="Georgia, serif" fill="#6B1A28" fontWeight="bold">İ &amp; A</text>

          <path d="M40 254 L320 254 L318 264 Q318 270 306 270 L54 270 Q42 270 42 264 Z" fill="url(#rc-chrome)" opacity="0.95" />

          <rect x="30" y="296" width="0" height="0" fill="none" />
        </g>

        <g className="pcar-wheel-spin" style={{ transformOrigin: '88px 272px' }}>
          <ellipse cx="88" cy="272" rx="26" ry="24" fill="#0D0E11" />
          <ellipse cx="88" cy="272" rx="15" ry="14" fill="url(#rc-chrome)" />
          <rect x="86.6" y="260" width="2.8" height="24" fill="#2A2E33" />
        </g>
        <g className="pcar-wheel-spin" style={{ transformOrigin: '272px 272px' }}>
          <ellipse cx="272" cy="272" rx="26" ry="24" fill="#0D0E11" />
          <ellipse cx="272" cy="272" rx="15" ry="14" fill="url(#rc-chrome)" />
          <rect x="270.6" y="260" width="2.8" height="24" fill="#2A2E33" />
        </g>
      </svg>
    </div>
  );
}
