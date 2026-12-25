import { DESIGN_IDS, GALLERY_DESIGNS } from './config';
import type { DesignId } from './config';

type Vars = Record<string, string>;

export const DESIGN_NAMES: Record<DesignId, string> = {
  modern: 'Modern',
  glow: 'Glow',
  gold: 'Gold',
  burgundy: 'Burgundy',
  lilac: 'Lilac',
  goldrose: 'Blue Rose',
  rings: 'Gold Rings',
  emerald: 'Emerald',
  olive: 'Olive Grove',
  porcelain: 'Porcelain',
  shebeke: 'Stained Glass',
  buta: 'Silk Buta',
  royal: 'Royal Palace',
  garden: 'Secret Garden',
  beach: 'Seaside',
  champagne: 'Champagne',
  boho: 'Boho',
  botanical: 'Botanical',
  pinkbow: 'Pink Bow',
  embroidery: 'Embroidery Arch',
  swan: 'Swan Lake',
  linenarch: 'Linen Arch',
  ribbon: 'Ribbon Arch',
  memories: 'Memories',
  album: 'Album',
  cinema: 'Cinema',
  rosearch: 'Rose Arch',
  blushgate: 'Blush Gate',
  petal: 'Petal White',
  greylinen: 'Grey Linen',
  candle: 'Candlelight',
  banquet: 'Banquet',
  swanwaltz: 'Swan Waltz',
  dusk: 'Dusk'
};

export const DESIGN_TOKENS: Record<DesignId, Vars> = {
  modern: {
    '--paper': '#DEDCD7',
    '--paper-card': '#E6E4DF',
    '--ink': '#2B2A29',
    '--ink-soft': '#5F5B56',
    '--gold': '#7A6A50',
    '--gold-deep': '#7A6A50',
    '--burgundy': '#2B2A29',
    '--gold-line': '#2B2A2933',
    '--accent': '#7A6A50'
  },
  glow: {
    '--paper': '#DBC2C5',
    '--paper-card': '#EAD8D9',
    '--ink': '#46303C',
    '--ink-soft': '#674C59',
    '--gold': '#7F4A5C',
    '--gold-deep': '#7F4A5C',
    '--burgundy': '#46303C',
    '--gold-line': '#46303C30',
    '--accent': '#7F4A5C'
  },
  gold: {
    '--paper': '#E3D2B1',
    '--paper-card': '#EFE3CB',
    '--ink': '#46301A',
    '--ink-soft': '#6B5031',
    '--gold': '#8A5F22',
    '--gold-deep': '#8A5F22',
    '--burgundy': '#46301A',
    '--gold-line': '#8A5F2245',
    '--accent': '#8A5F22'
  },
  burgundy: {
    '--paper': '#4A1420',
    '--paper-card': '#581B28',
    '--ink': '#EFDDBF',
    '--ink-soft': '#D2B095',
    '--gold': '#D8B478',
    '--gold-deep': '#D8B478',
    '--burgundy': '#EFDDBF',
    '--gold-line': '#D8B47840',
    '--accent': '#D8B478'
  },
  lilac: {
    '--paper': '#D3CBE0',
    '--paper-card': '#E3DCEC',
    '--ink': '#3E3458',
    '--ink-soft': '#5B5075',
    '--gold': '#66548F',
    '--gold-deep': '#66548F',
    '--burgundy': '#3E3458',
    '--gold-line': '#3E345830',
    '--accent': '#66548F'
  },
  goldrose: {
    '--paper': '#1A253D',
    '--paper-card': '#24314D',
    '--ink': '#E9E4D8',
    '--ink-soft': '#B5BDCE',
    '--gold': '#D0B27A',
    '--gold-deep': '#D0B27A',
    '--burgundy': '#E9E4D8',
    '--gold-line': '#D0B27A45',
    '--accent': '#D0B27A'
  },
  rings: {
    '--paper': '#E5D4B4',
    '--paper-card': '#F0E4CC',
    '--ink': '#4B3620',
    '--ink-soft': '#6B5436',
    '--gold': '#855E22',
    '--gold-deep': '#855E22',
    '--burgundy': '#4B3620',
    '--gold-line': '#4B362030',
    '--accent': '#855E22'
  },
  emerald: {
    '--paper': '#17382C',
    '--paper-card': '#1F4537',
    '--ink': '#EBE3CB',
    '--ink-soft': '#B4C2B0',
    '--gold': '#CFB375',
    '--gold-deep': '#CFB375',
    '--burgundy': '#EBE3CB',
    '--gold-line': '#CFB37545',
    '--accent': '#CFB375'
  },
  olive: {
    '--paper': '#D9DAC6',
    '--paper-card': '#E3E4D3',
    '--ink': '#363D28',
    '--ink-soft': '#565D42',
    '--gold': '#5F6938',
    '--gold-deep': '#5F6938',
    '--burgundy': '#363D28',
    '--gold-line': '#363D2830',
    '--accent': '#5F6938'
  },
  porcelain: {
    '--paper': '#E3E5E3',
    '--paper-card': '#ECEEEC',
    '--ink': '#24406E',
    '--ink-soft': '#4D638A',
    '--gold': '#355992',
    '--gold-deep': '#355992',
    '--burgundy': '#24406E',
    '--gold-line': '#24406E35',
    '--accent': '#355992'
  },
  shebeke: {
    '--paper': '#E0D2B8',
    '--paper-card': '#E9DDC6',
    '--ink': '#3B2A20',
    '--ink-soft': '#66503F',
    '--gold': '#8A4A2B',
    '--gold-deep': '#8A4A2B',
    '--burgundy': '#3B2A20',
    '--gold-line': '#8A4A2B45',
    '--accent': '#8A4A2B'
  },
  buta: {
    '--paper': '#A85F45',
    '--paper-card': '#B36B51',
    '--ink': '#F6E6CF',
    '--ink-soft': '#F3DAC4',
    '--gold': '#F3CE8E',
    '--gold-deep': '#F3CE8E',
    '--burgundy': '#F6E6CF',
    '--gold-line': '#F6E6CF50',
    '--accent': '#F3CE8E'
  },
  royal: {
    '--paper': '#211708',
    '--paper-card': 'rgba(26, 19, 9, 0.72)',
    '--ink': '#F3EAD8',
    '--ink-soft': '#C0B291',
    '--gold': '#D9BC7A',
    '--gold-deep': '#EAD9A0',
    '--burgundy': '#EAD9A0',
    '--gold-line': 'rgba(217, 188, 122, 0.34)',
    '--accent': '#D9BC7A'
  },
  garden: {
    '--paper': '#FBF9F2',
    '--paper-card': '#FFFFFF',
    '--ink': '#33402F',
    '--ink-soft': '#7A8570',
    '--gold': '#8A9A5B',
    '--gold-deep': '#A7B87A',
    '--gold-line': 'rgba(138, 154, 91, 0.3)',
    '--accent': '#6E8B3D'
  },
  beach: {
    '--paper': '#FBFAF6',
    '--paper-card': '#FFFFFF',
    '--ink': '#26414E',
    '--ink-soft': '#6E8794',
    '--gold': '#2C6E8F',
    '--gold-deep': '#4A8FB0',
    '--gold-line': 'rgba(44, 110, 143, 0.28)',
    '--accent': '#2C6E8F'
  },
  champagne: {
    '--paper': '#FAF6EE',
    '--paper-card': '#FFFFFF',
    '--ink': '#5C5040',
    '--ink-soft': '#94897A',
    '--gold': '#B49B66',
    '--gold-deep': '#C9B27E',
    '--gold-line': 'rgba(180, 155, 102, 0.3)',
    '--accent': '#B49B66'
  },
  boho: {
    '--paper': '#FAF3EA',
    '--paper-card': '#FFFFFF',
    '--ink': '#4A3A2E',
    '--ink-soft': '#96826E',
    '--gold': '#B5714F',
    '--gold-deep': '#C98A64',
    '--gold-line': 'rgba(181, 113, 79, 0.28)',
    '--accent': '#B5714F'
  },
  botanical: {
    '--paper': '#FAF8F5',
    '--paper-card': '#FFFDFB',
    '--ink': '#2C2A29',
    '--ink-soft': '#8A857E',
    '--gold': '#C9A24B',
    '--gold-deep': '#B08A3E',
    '--gold-line': 'rgba(212, 175, 55, 0.32)',
    '--accent': '#7E8B6A'
  },
  pinkbow: {
    '--paper': '#FDF4F4',
    '--paper-card': '#FFFEFC',
    '--ink': '#5C3A44',
    '--ink-soft': '#B08A96',
    '--gold': '#D98CA4',
    '--gold-deep': '#C4718C',
    '--burgundy': '#C4718C',
    '--gold-line': 'rgba(217, 140, 164, 0.4)',
    '--accent': '#9CB08A'
  },
  embroidery: {
    '--paper': '#F7F1E6',
    '--paper-card': '#FDFAF3',
    '--ink': '#5A4A3A',
    '--ink-soft': '#A79480',
    '--gold': '#D9B45B',
    '--gold-deep': '#B8913E',
    '--burgundy': '#C98A8E',
    '--gold-line': 'rgba(217, 180, 91, 0.36)',
    '--accent': '#D9A0B4'
  },
  swan: {
    '--paper': '#FBF6EC',
    '--paper-card': '#FFFDF6',
    '--ink': '#4A4034',
    '--ink-soft': '#A08D74',
    '--gold': '#C9A24B',
    '--gold-deep': '#A9842F',
    '--burgundy': '#C48A9A',
    '--gold-line': 'rgba(201, 162, 75, 0.42)',
    '--accent': '#8FA37F'
  },
  linenarch: {
    '--paper': '#F6F3EC',
    '--paper-card': '#FDFBF6',
    '--ink': '#3E3230',
    '--ink-soft': '#96897C',
    '--gold': '#B8923E',
    '--gold-deep': '#96742A',
    '--burgundy': '#7E2F42',
    '--gold-line': 'rgba(184, 146, 62, 0.4)',
    '--accent': '#B4788A'
  },
  ribbon: {
    '--paper': '#FBEEF0',
    '--paper-card': '#FFFBFA',
    '--ink': '#6B4A52',
    '--ink-soft': '#B89AA4',
    '--gold': '#E3A7B8',
    '--gold-deep': '#D18FA4',
    '--burgundy': '#D18FA4',
    '--gold-line': 'rgba(227, 167, 184, 0.45)',
    '--accent': '#A8B4A0'
  },
  memories: {
    '--paper': '#141210',
    '--paper-card': '#1E1B18',
    '--ink': '#F2EAD9',
    '--ink-soft': '#A89878',
    '--gold': '#C9A24B',
    '--gold-deep': '#D9BC7A',
    '--burgundy': '#D9BC7A',
    '--gold-line': 'rgba(201, 162, 75, 0.4)',
    '--accent': '#C9A24B'
  },
  album: {
    '--paper': '#EFE9DC',
    '--paper-card': '#FBF8F0',
    '--ink': '#3E3428',
    '--ink-soft': '#8E8168',
    '--gold': '#A89050',
    '--gold-deep': '#8C7434',
    '--burgundy': '#8C7434',
    '--gold-line': 'rgba(168, 144, 80, 0.4)',
    '--accent': '#5E6B52'
  },
  cinema: {
    '--paper': '#0F0D0B',
    '--paper-card': '#1A1614',
    '--ink': '#F5EFE2',
    '--ink-soft': '#B0A186',
    '--gold': '#D9BC7A',
    '--gold-deep': '#E8D5A3',
    '--burgundy': '#E8D5A3',
    '--gold-line': 'rgba(217, 188, 122, 0.42)',
    '--accent': '#D9BC7A'
  },
  rosearch: {
    '--paper': '#F5EBE6', '--paper-card': '#FBF4F0', '--ink': '#3E322C', '--ink-soft': '#9C8A80',
    '--gold': '#B08A78', '--gold-deep': '#97805E', '--burgundy': '#7A5448',
    '--gold-line': 'rgba(176, 138, 120, 0.4)', '--accent': '#9CB08A'
  },
  blushgate: {
    '--paper': '#F6E1DE', '--paper-card': '#FCF0EE', '--ink': '#2B2220', '--ink-soft': '#94807E',
    '--gold': '#C48A94', '--gold-deep': '#A86874', '--burgundy': '#8A3A44',
    '--gold-line': 'rgba(196, 138, 148, 0.4)', '--accent': '#9CB08A'
  },
  petal: {
    '--paper': '#FBEDF0', '--paper-card': '#FEF7F9', '--ink': '#312728', '--ink-soft': '#A89098',
    '--gold': '#D49AA8', '--gold-deep': '#B07888', '--burgundy': '#8A4854',
    '--gold-line': 'rgba(212, 154, 168, 0.4)', '--accent': '#9CB08A'
  },
  greylinen: {
    '--paper': '#EAE5E1', '--paper-card': '#F2EEEA', '--ink': '#2A2623', '--ink-soft': '#8E8884',
    '--gold': '#A89878', '--gold-deep': '#8A7A5E', '--burgundy': '#6A5A54',
    '--gold-line': 'rgba(168, 152, 120, 0.4)', '--accent': '#9CB08A'
  },
  candle: {
    '--paper': '#EFDCCF', '--paper-card': '#F6E8DE', '--ink': '#2C1F1E', '--ink-soft': '#9C8078',
    '--gold': '#C48A78', '--gold-deep': '#A86858', '--burgundy': '#773131',
    '--gold-line': 'rgba(196, 138, 120, 0.4)', '--accent': '#C9A24B'
  },
  banquet: {
    '--paper': '#F3D8D6', '--paper-card': '#F9EAE8', '--ink': '#332E2D', '--ink-soft': '#A89090',
    '--gold': '#C48A94', '--gold-deep': '#A86874', '--burgundy': '#8A4448',
    '--gold-line': 'rgba(196, 138, 148, 0.38)', '--accent': '#9CB08A'
  },
  swanwaltz: {
    '--paper': '#EFE8DE', '--paper-card': '#F6F1E9', '--ink': '#2E2C29', '--ink-soft': '#98908A',
    '--gold': '#B8913E', '--gold-deep': '#97802E', '--burgundy': '#8A5A54',
    '--gold-line': 'rgba(184, 145, 62, 0.42)', '--accent': '#8FA37F'
  },
  dusk: {
    '--paper': '#2A1412', '--paper-card': '#3A201C', '--ink': '#4A2A20', '--ink-soft': '#A88474',
    '--gold': '#C98A5E', '--gold-deep': '#A86A44', '--burgundy': '#58201E',
    '--gold-line': 'rgba(201, 138, 94, 0.4)', '--accent': '#C9A24B'
  }
};

export const DESIGN_BG: Partial<Record<DesignId, { src: string; veil?: string }>> = {
  royal: { src: '/bg/royal.jpg', veil: 'linear-gradient(180deg, rgba(26, 10, 8, 0.78), rgba(26, 10, 8, 0.6) 45%, rgba(26, 10, 8, 0.84))' },
  garden: { src: '/bg/garden.jpg', veil: 'linear-gradient(180deg, rgba(250, 249, 242, 0.72), rgba(250, 249, 242, 0.58) 45%, rgba(250, 249, 242, 0.78))' },
  beach: { src: '/bg/beach.jpg', veil: 'linear-gradient(180deg, rgba(251, 250, 246, 0.68), rgba(251, 250, 246, 0.54) 45%, rgba(251, 250, 246, 0.76))' },
  champagne: { src: '/bg/champagne.jpg', veil: 'linear-gradient(180deg, rgba(252, 248, 240, 0.8), rgba(252, 248, 240, 0.66) 45%, rgba(252, 248, 240, 0.84))' },
  boho: { src: '/bg/boho.jpg', veil: 'linear-gradient(180deg, rgba(250, 243, 234, 0.74), rgba(250, 243, 234, 0.6) 45%, rgba(250, 243, 234, 0.78))' },
  botanical: { src: '/bg/botanical.jpg', veil: 'linear-gradient(180deg, rgba(250, 248, 245, 0.84), rgba(250, 248, 245, 0.74) 45%, rgba(250, 248, 245, 0.86))' },
  pinkbow: { src: '/bg/pinkbow.jpg' },
  embroidery: { src: '/bg/embroidery.jpg' },
  swan: { src: '/bg/swan.jpg' },
  linenarch: { src: '/bg/linenarch.jpg' },
  ribbon: { src: '/bg/ribbon.jpg' },
  memories: { src: '/bg/memories.jpg', veil: 'linear-gradient(180deg, rgba(20, 18, 16, 0.6), rgba(20, 18, 16, 0.45) 45%, rgba(20, 18, 16, 0.65))' },
  album: { src: '/bg/album.jpg', veil: 'linear-gradient(180deg, rgba(239, 233, 220, 0.55), rgba(239, 233, 220, 0.42) 45%, rgba(239, 233, 220, 0.6))' },
  cinema: { src: '/bg/cinema.jpg', veil: 'linear-gradient(180deg, rgba(15, 13, 11, 0.55), rgba(15, 13, 11, 0.38) 45%, rgba(15, 13, 11, 0.6))' },
  rosearch: { src: '/bg/rosearch.jpg' },
  blushgate: { src: '/bg/blushgate.jpg' },
  petal: { src: '/bg/petal.jpg' },
  greylinen: { src: '/bg/greylinen.jpg' },
  candle: { src: '/bg/candle.jpg' },
  banquet: { src: '/bg/banquet.jpg' },
  swanwaltz: { src: '/bg/swanwaltz.jpg' },
  dusk: { src: '/bg/dusk.jpg' }
};

export const FRAME_ZONE: Partial<Record<DesignId, { x0: number; y0: number; x1: number; y1: number }>> = {
  pinkbow: { x0: 17, y0: 22, x1: 83, y1: 83 },
  embroidery: { x0: 17, y0: 21, x1: 83, y1: 76 },
  swan: { x0: 20, y0: 29, x1: 80, y1: 78 },
  linenarch: { x0: 23, y0: 27, x1: 77, y1: 83 },
  ribbon: { x0: 18, y0: 28, x1: 82, y1: 79 },
  rosearch: { x0: 20, y0: 29, x1: 80, y1: 66 },
  blushgate: { x0: 16, y0: 29, x1: 84, y1: 68 },
  petal: { x0: 14, y0: 36, x1: 86, y1: 78 },
  greylinen: { x0: 17, y0: 33, x1: 83, y1: 72 },
  candle: { x0: 14, y0: 30, x1: 86, y1: 66 },
  banquet: { x0: 17, y0: 30, x1: 83, y1: 70 },
  swanwaltz: { x0: 19, y0: 31, x1: 81, y1: 78 },
  dusk: { x0: 18, y0: 28, x1: 82, y1: 80 }
};

export const DESIGN_FONT: Partial<Record<DesignId, 'cool' | 'flat' | 'modern' | 'script'>> = {
  royal: 'cool',
  garden: 'flat',
  beach: 'flat',
  champagne: 'modern',
  boho: 'flat',
  botanical: 'flat',
  pinkbow: 'script',
  embroidery: 'modern',
  swan: 'cool',
  linenarch: 'modern',
  ribbon: 'script',
  memories: 'cool',
  album: 'flat',
  cinema: 'cool',
  rosearch: 'script', blushgate: 'cool', petal: 'modern', greylinen: 'modern',
  candle: 'script', banquet: 'cool',
  swanwaltz: 'modern', dusk: 'cool'
};

const DARK: DesignId[] = ['burgundy', 'goldrose', 'emerald', 'shebeke', 'royal', 'dusk'];
const FLORAL: DesignId[] = [
  'lilac', 'olive', 'porcelain', 'garden', 'botanical', 'pinkbow', 'embroidery', 'swan',
  'linenarch', 'ribbon', 'rosearch', 'blushgate', 'greylinen', 'candle', 'banquet'
];

export type FilterId = 'all' | 'simple' | 'floral' | 'dark' | 'photo';

export const DESIGN_FILTERS: Record<FilterId, readonly DesignId[]> = {
  all: DESIGN_IDS,
  simple: DESIGN_IDS.filter((id) => ![...DARK, ...FLORAL, ...GALLERY_DESIGNS].includes(id)),
  floral: FLORAL,
  dark: DARK,
  photo: GALLERY_DESIGNS
};

export function isDarkMapDesign(id: DesignId): boolean {
  return ['burgundy', 'goldrose', 'emerald', 'royal', 'dusk', 'memories', 'cinema'].includes(id);
}

export type OpeningTone = 'green' | 'pink' | 'dark';

const PINK_OPENING: DesignId[] = [
  'glow', 'buta', 'album', 'banquet', 'blushgate', 'candle', 'linenarch',
  'petal', 'pinkbow', 'ribbon', 'rosearch', 'swan', 'embroidery'
];

export function openingTone(id: DesignId): OpeningTone {
  if (DARK.includes(id) || id === 'cinema' || id === 'memories') return 'dark';
  return PINK_OPENING.includes(id) ? 'pink' : 'green';
}
