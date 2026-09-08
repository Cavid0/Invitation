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
  | 'deco';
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
  photoUrl: string;
  musicUrl: string;
  opening: OpeningId;
  design: DesignId;
  lang: Lang;
}

export const OPENING_IDS: OpeningId[] = ['envelope', 'curtain', 'gift', 'door'];
export const DESIGN_IDS: DesignId[] = [
  'modern', 'glow', 'gold', 'burgundy', 'lilac',
  'goldrose', 'rings', 'photobg', 'emerald', 'deco'
];

export const DEFAULT_DATA: WeddingData = {
  groom: '',
  bride: '',
  dateISO: '',
  time: '18:00',
  venueName: '',
  lat: 40.409264,
  lng: 49.867092,
  placeQuery: '',
  photoUrl: '',
  musicUrl: '',
  opening: 'envelope',
  design: 'modern',
  lang: 'az'
};

export const DEFAULT_MUSIC =
  'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heartwarming.mp3';

export const DEFAULT_PHOTO =
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80';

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

function b64EncodeUTF8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function b64DecodeUTF8(str: string): string {
  const binary = atob(str);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodeData(data: WeddingData): string {
  const minimal: Partial<WeddingData> = { ...data };
  const keys = Object.keys(minimal) as (keyof WeddingData)[];
  keys.forEach((k) => {
    if (minimal[k] === DEFAULT_DATA[k]) delete minimal[k];
  });
  return b64EncodeUTF8(JSON.stringify(minimal));
}

export function decodeData(hash: string): WeddingData | null {
  try {
    if (!hash.startsWith('c=')) return null;
    const obj = JSON.parse(b64DecodeUTF8(decodeURIComponent(hash.slice(2))));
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
  return `${origin}/p/${slug}#c=${encodeURIComponent(encodeData(data))}`;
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
    const m = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (m) return { lat: parseFloat(m[1]), lng: parseFloat(m[2]) };
    const q = url.match(/[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (q) return { lat: parseFloat(q[1]), lng: parseFloat(q[2]) };
    return null;
  } catch {
    return null;
  }
}
