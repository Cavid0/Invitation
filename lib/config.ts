export type OpeningId = 'envelope' | 'curtain' | 'gift' | 'door';
export type DesignId =
  | 'modern'
  | 'glow'
  | 'gold'
  | 'burgundy'
  | 'lilac'
  | 'goldrose'
  | 'rings'
  | 'photobg'
  | 'emerald'
  | 'deco'
  | 'teatro'
  | 'royal'
  | 'garden'
  | 'beach'
  | 'champagne'
  | 'boho'
  | 'botanical'
  | 'pinkbow'
  | 'embroidery'
  | 'swan'
  | 'linenarch'
  | 'ribbon'
  | 'memories'
  | 'album'
  | 'cinema';
export type Lang = 'az' | 'en';

export interface WeddingData {
  groom: string;
  bride: string;
  dateISO: string; // yyyy-mm-dd
  time: string; // HH:mm
  venueName: string;
  lat: number;
  lng: number;
  placeQuery: string;
  musicUrl: string;
  opening: OpeningId;
  design: DesignId;
  lang: Lang;
  gallery?: string[];
}

export const OPENING_IDS: OpeningId[] = ['envelope', 'curtain', 'gift', 'door'];
export const DESIGN_IDS: DesignId[] = [
  'modern', 'glow', 'gold', 'burgundy', 'lilac',
  'goldrose', 'rings', 'photobg', 'emerald', 'deco',
  'teatro', 'royal', 'garden', 'beach', 'champagne', 'boho', 'botanical',
  'pinkbow', 'embroidery', 'swan', 'linenarch', 'ribbon',
  'memories', 'album', 'cinema'
];

/** Qalereya (istifadəçi şəkil yükləməsi) olan dizaynlar */
export const GALLERY_DESIGNS: DesignId[] = ['memories', 'album', 'cinema'];
/** KV-də saxlanılan qalereya slot limiti (Upstash 1MB sərhədi üçün) */
export const GALLERY_MAX_SLOTS = 6;
export const GALLERY_MAX_ITEM_KB = 160;
export const GALLERY_MAX_TOTAL_KB = 900;

export const DEFAULT_DATA: WeddingData = {
  groom: '',
  bride: '',
  dateISO: '',
  time: '18:00',
  venueName: '',
  lat: 40.409264,
  lng: 49.867092,
  placeQuery: '',
  musicUrl: '',
  opening: 'envelope',
  design: 'modern',
  lang: 'az'
};

export const DEFAULT_MUSIC =
  'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heartwarming.mp3';

export function slugify(input: string): string {
  const map: Record<string, string> = {
    ə: 'e', ı: 'i', ö: 'o', ü: 'u', ş: 's', ç: 'c', ğ: 'g',
    Ä: 'e', Ö: 'o', Ü: 'u', Ş: 's', Ç: 'c', Ğ: 'g', İ: 'i'
  };
  return input
    .toLowerCase()
    .replace(/[əöüışçğİ]/g, (ch) => map[ch] || ch)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

function b64DecodeUTF8(str: string): string {
  const binary = atob(str);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function decodeData(hash: string): WeddingData | null {
  try {
    if (!hash.startsWith('c=')) return null;
    const raw = decodeURIComponent(hash.slice(2));
    try {
      const decoded = b64urlDecodeUTF8(raw);
      if (decoded.includes('|')) {
        const compact = parsePipe(decoded.split('|'));
        if (compact) return compact;
      }
    } catch {
      // not compact format — fall through to legacy JSON
    }
    const obj = JSON.parse(b64DecodeUTF8(raw));
    if (!obj || typeof obj !== 'object') return null;
    const merged: WeddingData = { ...DEFAULT_DATA, ...obj };
    if ((merged.opening as string) === 'car') merged.opening = 'envelope';
    if (!OPENING_IDS.includes(merged.opening)) merged.opening = DEFAULT_DATA.opening;
    return merged;
  } catch {
    return null;
  }
}

export function buildShareLink(origin: string, slug: string, data: WeddingData): string {
  return `${origin}/p/${slug}#c=${encodeCompact(data)}`;
}

// ---- compact pipe format: groom|bride|date|time|venue|lat|lng|place|music|opening|design|lang
function b64urlEncodeUTF8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlDecodeUTF8(str: string): string {
  let s = str.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const binary = atob(s);
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodeCompact(d: WeddingData): string {
  const parts = [
    d.groom,
    d.bride,
    d.dateISO,
    d.time === DEFAULT_DATA.time ? '' : d.time,
    d.venueName,
    d.lat.toFixed(5),
    d.lng.toFixed(5),
    d.placeQuery,
    d.musicUrl === DEFAULT_MUSIC ? '' : d.musicUrl.replace(/^https?:\/\//, ''),
    d.opening === DEFAULT_DATA.opening ? '' : d.opening,
    d.design === DEFAULT_DATA.design ? '' : d.design,
    d.lang === DEFAULT_DATA.lang ? '' : d.lang
  ];
  const joined = parts.join('|').replace(/\|*$/, '');
  return b64urlEncodeUTF8(joined);
}

function parsePipe(p: string[]): WeddingData | null {
  try {
    if (p.length < 8) return null;
    while (p.length < 12) p.push('');
    const lat = parseFloat(p[5]);
    const lng = parseFloat(p[6]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    return {
      groom: p[0], bride: p[1], dateISO: p[2],
      time: p[3] || DEFAULT_DATA.time,
      venueName: p[4], lat, lng, placeQuery: p[7],
      musicUrl: p[8] ? (/^https?:/.test(p[8]) ? p[8] : `https://${p[8]}`) : DEFAULT_MUSIC,
      opening: (OPENING_IDS as string[]).includes(p[9]) ? (p[9] as OpeningId) : DEFAULT_DATA.opening,
      design: ((DESIGN_IDS as string[]).includes(p[10]) ? p[10] : DEFAULT_DATA.design) as DesignId,
      lang: p[11] === 'en' ? 'en' : 'az'
    };
  } catch {
    return null;
  }
}

export function formatEventDate(dateISO: string, time: string, lang: Lang): string {
  if (!dateISO) return '';
  const d = new Date(dateISO + 'T' + (time || '18:00') + ':00');
  if (isNaN(d.getTime())) return '';
  const monthsAZ = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
  const monthsEN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const daysAZ = ['Bazar', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə'];
  const daysEN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const m = lang === 'az' ? monthsAZ : monthsEN;
  const w = lang === 'az' ? daysAZ : daysEN;
  const day = d.getDate();
  const month = m[d.getMonth()];
  const year = d.getFullYear();
  const weekday = w[d.getDay()];
  if (lang === 'az') return `${day} ${month} ${year} (${weekday}), ${time}`;
  return `${weekday}, ${month} ${day}, ${year} · ${time}`;
}

export function parseGoogleMapsUrl(url: string): { lat: number; lng: number } | null {
  try {
    const d3 = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
    if (d3) return { lat: parseFloat(d3[1]), lng: parseFloat(d3[2]) };
    const m = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]) };
    const q = url.match(/[?&](?:q|query|destination|center|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (q) return { lat: parseFloat(q[1]), lng: parseFloat(q[2]) };
    return null;
  } catch {
    return null;
  }
}
