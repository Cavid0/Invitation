type Vars = Record<string, string>;
import type { DesignId } from './config';

export const DESIGN_TOKENS: Record<DesignId, Vars> = {
  modern: {
    '--paper': '#FBFAF7',
    '--paper-card': '#FFFFFF',
    '--ink': '#1C1B1A',
    '--ink-soft': '#7A756D',
    '--gold': '#A98B4F',
    '--gold-deep': '#8A7136',
    '--gold-line': 'rgba(28, 27, 26, 0.14)',
    '--accent': '#1C1B1A'
  },
  glow: {
    '--paper': '#FDF8EE',
    '--paper-card': '#FFFEFA',
    '--ink': '#4A3A24',
    '--ink-soft': '#9A855F',
    '--gold': '#D9A94B',
    '--gold-deep': '#B9862E',
    '--gold-line': 'rgba(217, 169, 75, 0.32)',
    '--accent': '#D9A94B'
  },
  gold: {
    '--paper': '#2A1E0E',
    '--paper-card': '#352813',
    '--ink': '#F1DFAE',
    '--ink-soft': '#C9AE72',
    '--gold': '#D9BC7A',
    '--gold-deep': '#EAD9A0',
    '--gold-line': 'rgba(217, 188, 122, 0.35)',
    '--accent': '#D9BC7A'
  },
  burgundy: {
    '--paper': '#2E0B11',
    '--paper-card': '#3A1017',
    '--ink': '#F3E4C8',
    '--ink-soft': '#C7A98B',
    '--gold': '#D9BC7A',
    '--gold-deep': '#E8D5A3',
    '--gold-line': 'rgba(217, 188, 122, 0.4)',
    '--accent': '#E8D5A3'
  },
  lilac: {
    '--paper': '#F7F5FA',
    '--paper-card': '#FFFFFF',
    '--ink': '#4A4458',
    '--ink-soft': '#8B84A0',
    '--gold': '#9A8FBF',
    '--gold-deep': '#6E6390',
    '--gold-line': 'rgba(154, 143, 191, 0.35)',
    '--accent': '#9A8FBF'
  },
  goldrose: {
    '--paper': '#0C1524',
    '--paper-card': '#12203A',
    '--ink': '#E7EDF6',
    '--ink-soft': '#9FB0C7',
    '--gold': '#D9BC7A',
    '--gold-deep': '#EAD9A0',
    '--gold-line': 'rgba(217, 188, 122, 0.32)',
    '--accent': '#D9BC7A'
  },
  rings: {
    '--paper': '#FCFAF5',
    '--paper-card': '#FFFFFF',
    '--ink': '#3E3A32',
    '--ink-soft': '#8C857A',
    '--gold': '#C2A24E',
    '--gold-deep': '#9A7C2E',
    '--gold-line': 'rgba(194, 162, 78, 0.35)',
    '--accent': '#C2A24E'
  },
  emerald: {
    '--paper': '#0E2A1E',
    '--paper-card': '#143526',
    '--ink': '#EDE6C8',
    '--ink-soft': '#A8B89C',
    '--gold': '#D9BC7A',
    '--gold-deep': '#EAD9A0',
    '--gold-line': 'rgba(217, 188, 122, 0.32)',
    '--accent': '#EAD9A0'
  },
  royal: {
    '--paper': '#211708',
    '--paper-card': 'rgba(26, 19, 9, 0.72)',
    '--ink': '#F3EAD8',
    '--ink-soft': '#C0B291',
    '--gold': '#D9BC7A',
    '--gold-deep': '#EAD9A0',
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
  drapery: {
    '--paper': '#F0E6DF', '--paper-card': '#F6EEE8', '--ink': '#3A2320', '--ink-soft': '#9C847E',
    '--gold': '#A86860', '--gold-deep': '#8A4A44', '--burgundy': '#773131',
    '--gold-line': 'rgba(119, 49, 49, 0.35)', '--accent': '#C9A24B'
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
  couple: {
    '--paper': '#F0E6DF', '--paper-card': '#F6EEE8', '--ink': '#4A1218', '--ink-soft': '#A87E84',
    '--gold': '#B0868E', '--gold-deep': '#8A4A52', '--burgundy': '#660710',
    '--gold-line': 'rgba(102, 7, 16, 0.32)', '--accent': '#C9A24B'
  },
  nightgown: {
    '--paper': '#17090C', '--paper-card': '#241016', '--ink': '#F2E2C8', '--ink-soft': '#B08A70',
    '--gold': '#C9A24B', '--gold-deep': '#A9852F', '--burgundy': '#7E2233',
    '--gold-line': 'rgba(201, 162, 75, 0.42)', '--accent': '#C48A9A'
  },
  pinkart: {
    '--paper': '#F3D8D6', '--paper-card': '#FAECEA', '--ink': '#1B1917', '--ink-soft': '#9C8886',
    '--gold': '#D49AA6', '--gold-deep': '#B07888', '--burgundy': '#8A4448',
    '--gold-line': 'rgba(212, 154, 166, 0.4)', '--accent': '#9CB08A'
  },
  darkbloom: {
    '--paper': '#1F070B', '--paper-card': '#3A1A20', '--ink': '#2E1418', '--ink-soft': '#8A6A64',
    '--gold': '#C9A24B', '--gold-deep': '#A9842F', '--burgundy': '#7E2233',
    '--gold-line': 'rgba(201, 162, 75, 0.4)', '--accent': '#C48A9A'
  },
  swanwaltz: {
    '--paper': '#EFE8DE', '--paper-card': '#F6F1E9', '--ink': '#2E2C29', '--ink-soft': '#98908A',
    '--gold': '#B8913E', '--gold-deep': '#97802E', '--burgundy': '#8A5A54',
    '--gold-line': 'rgba(184, 145, 62, 0.42)', '--accent': '#8FA37F'
  },
  nightflora: {
    '--paper': '#1A0D0E', '--paper-card': '#2A1618', '--ink': '#F2E2C8', '--ink-soft': '#B08A70',
    '--gold': '#D9BC7A', '--gold-deep': '#B0823E', '--burgundy': '#7E2233',
    '--gold-line': 'rgba(217, 188, 122, 0.4)', '--accent': '#C48A9A'
  },
  dusk: {
    '--paper': '#2A1412', '--paper-card': '#3A201C', '--ink': '#4A2A20', '--ink-soft': '#A88474',
    '--gold': '#C98A5E', '--gold-deep': '#A86A44', '--burgundy': '#58201E',
    '--gold-line': 'rgba(201, 138, 94, 0.4)', '--accent': '#C9A24B'
  },
  plaincream: {
    '--paper': '#E8E0D4', '--paper-card': '#F0EADC', '--ink': '#5A4A38', '--ink-soft': '#A89478',
    '--gold': '#B8913E', '--gold-deep': '#97802E', '--burgundy': '#8A5A48',
    '--gold-line': 'rgba(184, 145, 62, 0.4)', '--accent': '#9CB08A'
  }};

export const DESIGN_BG: Record<DesignId, { local: string; remote: string; veil: string }> = {
  gold: {
    local: '/bg/gold.jpg',
    remote: 'https://images.unsplash.com/photo-1618434958571-459c9c972ae8?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(20,12,4,0.72), rgba(20,12,4,0.55) 45%, rgba(20,12,4,0.78))'
  },
  modern: {
    local: '/bg/modern.jpg',
    remote: 'https://images.unsplash.com/photo-1566041510394-cf7c8fe21800?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(251,250,247,0.9), rgba(251,250,247,0.82) 50%, rgba(251,250,247,0.92))'
  },
  emerald: {
    local: '/bg/emerald.jpg',
    remote: 'https://images.unsplash.com/photo-1678851168042-cc40b9f93a8f?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(8,26,18,0.78), rgba(8,26,18,0.6) 45%, rgba(8,26,18,0.82))'
  },
  glow: {
    local: '/bg/glow.jpg',
    remote: 'https://images.unsplash.com/photo-1519750783826-e2420f4d687f?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(46,28,10,0.68), rgba(46,28,10,0.5) 45%, rgba(46,28,10,0.74))'
  },
  burgundy: {
    local: '/bg/burgundy.jpg',
    remote: 'https://images.unsplash.com/photo-1519750783826-e2420f4d687f?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(46,28,10,0.68), rgba(46,28,10,0.5) 45%, rgba(46,28,10,0.74))'
  },
  lilac: {
    local: '/bg/lilac.jpg',
    remote: 'https://images.unsplash.com/photo-1589186118523-34c03029a4b3?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(250,248,250,0.85), rgba(250,248,250,0.76) 50%, rgba(250,248,250,0.88))'
  },
  goldrose: {
    local: '/bg/goldrose.jpg',
    remote: 'https://images.unsplash.com/photo-1590931303249-fa88833766fc?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(8,14,26,0.8), rgba(8,14,26,0.62) 45%, rgba(8,14,26,0.84))'
  },
  rings: {
    local: '/bg/rings.jpg',
    remote: 'https://images.unsplash.com/photo-1628926379972-1e4de3f0e95a?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(252,250,245,0.82), rgba(252,250,245,0.68) 45%, rgba(252,250,245,0.86))'
  },

  royal: {
    local: '/bg/royal.jpg',
    remote: 'https://images.unsplash.com/photo-1516565349308-c76fe36a115c?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(26, 10, 8, 0.78), rgba(26, 10, 8, 0.6) 45%, rgba(26, 10, 8, 0.84))'
  },
  garden: {
    local: '/bg/garden.jpg',
    remote: 'https://images.unsplash.com/photo-1781438150201-50aae7557825?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(250, 249, 242, 0.72), rgba(250, 249, 242, 0.58) 45%, rgba(250, 249, 242, 0.78))'
  },
  beach: {
    local: '/bg/beach.jpg',
    remote: 'https://images.unsplash.com/photo-1518022525094-218670c9b745?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(251, 250, 246, 0.68), rgba(251, 250, 246, 0.54) 45%, rgba(251, 250, 246, 0.76))'
  },
  champagne: {
    local: '/bg/champagne.jpg',
    remote: 'https://images.unsplash.com/photo-1780432478362-96fac052084a?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(252, 248, 240, 0.8), rgba(252, 248, 240, 0.66) 45%, rgba(252, 248, 240, 0.84))'
  },
  boho: {
    local: '/bg/boho.jpg',
    remote: 'https://images.unsplash.com/photo-1649615644692-b26f39484243?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(250, 243, 234, 0.74), rgba(250, 243, 234, 0.6) 45%, rgba(250, 243, 234, 0.78))'
  },
  botanical: {
    local: '/bg/botanical.jpg',
    remote: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(250, 248, 245, 0.84), rgba(250, 248, 245, 0.74) 45%, rgba(250, 248, 245, 0.86))'
  },
  pinkbow: {
    local: '/bg/pinkbow.jpg',
    remote: '/bg/pinkbow.jpg',
    veil: 'none'
  },
  embroidery: {
    local: '/bg/embroidery.jpg',
    remote: '/bg/embroidery.jpg',
    veil: 'none'
  },
  swan: {
    local: '/bg/swan.jpg',
    remote: '/bg/swan.jpg',
    veil: 'none'
  },
  linenarch: {
    local: '/bg/linenarch.jpg',
    remote: '/bg/linenarch.jpg',
    veil: 'none'
  },
  ribbon: {
    local: '/bg/ribbon.jpg',
    remote: '/bg/ribbon.jpg',
    veil: 'none'
  },
  memories: {
    local: '/bg/memories.jpg',
    remote: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(20, 18, 16, 0.6), rgba(20, 18, 16, 0.45) 45%, rgba(20, 18, 16, 0.65))'
  },
  album: {
    local: '/bg/album.jpg',
    remote: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(239, 233, 220, 0.55), rgba(239, 233, 220, 0.42) 45%, rgba(239, 233, 220, 0.6))'
  },
  cinema: {
    local: '/bg/cinema.jpg',
    remote: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(15, 13, 11, 0.55), rgba(15, 13, 11, 0.38) 45%, rgba(15, 13, 11, 0.6))'
  },
  rosearch: {
    local: '/bg/rosearch.jpg',
    remote: '/bg/rosearch.jpg',
    veil: 'none'
  },
  blushgate: {
    local: '/bg/blushgate.jpg',
    remote: '/bg/blushgate.jpg',
    veil: 'none'
  },
  petal: {
    local: '/bg/petal.jpg',
    remote: '/bg/petal.jpg',
    veil: 'none'
  },
  drapery: {
    local: '/bg/drapery.jpg',
    remote: '/bg/drapery.jpg',
    veil: 'none'
  },
  greylinen: {
    local: '/bg/greylinen.jpg',
    remote: '/bg/greylinen.jpg',
    veil: 'none'
  },
  candle: {
    local: '/bg/candle.jpg',
    remote: '/bg/candle.jpg',
    veil: 'none'
  },
  banquet: {
    local: '/bg/banquet.jpg',
    remote: '/bg/banquet.jpg',
    veil: 'none'
  },
  couple: {
    local: '/bg/couple.jpg',
    remote: '/bg/couple.jpg',
    veil: 'none'
  },
  nightgown: {
    local: '/bg/nightgown.jpg',
    remote: '/bg/nightgown.jpg',
    veil: 'none'
  },
  pinkart: {
    local: '/bg/pinkart.jpg',
    remote: '/bg/pinkart.jpg',
    veil: 'none'
  },
  darkbloom: {
    local: '/bg/darkbloom.jpg',
    remote: '/bg/darkbloom.jpg',
    veil: 'none'
  },
  swanwaltz: {
    local: '/bg/swanwaltz.jpg',
    remote: '/bg/swanwaltz.jpg',
    veil: 'none'
  },
  nightflora: {
    local: '/bg/nightflora.jpg',
    remote: '/bg/nightflora.jpg',
    veil: 'none'
  },
  dusk: {
    local: '/bg/dusk.jpg',
    remote: '/bg/dusk.jpg',
    veil: 'none'
  },
  plaincream: {
    local: '/bg/plaincream.jpg',
    remote: '/bg/plaincream.jpg',
    veil: 'none'
  }
};

const DARK_PAPER_DESIGNS: DesignId[] = ['gold', 'burgundy', 'goldrose', 'emerald', 'royal', 'nightgown', 'darkbloom', 'nightflora', 'dusk'];

export function designWash(id: DesignId): string {
  return DARK_PAPER_DESIGNS.includes(id)
    ? 'linear-gradient(180deg, rgba(26, 20, 14, 0.99), rgba(15, 11, 8, 0.99))'
    : 'linear-gradient(180deg, rgba(248, 242, 231, 0.99), rgba(238, 228, 209, 0.99))';
}

/** Çərçivə/arka İÇİ mətn sahəsi (şəkil nisbətində %) — bot analizindən. null = adi layout */
export const FRAME_ZONE: Partial<Record<DesignId, { x0: number; y0: number; x1: number; y1: number } | null>> = {
  pinkbow: { x0: 17, y0: 17, x1: 83, y1: 83 },
  embroidery: { x0: 12, y0: 15, x1: 84, y1: 86 },
  swan: { x0: 14, y0: 28, x1: 86, y1: 80 },
  linenarch: { x0: 18, y0: 27, x1: 82, y1: 83 },
  ribbon: { x0: 14, y0: 24, x1: 88, y1: 80 },
  rosearch: { x0: 8, y0: 28, x1: 92, y1: 75 },
  blushgate: { x0: 8, y0: 27, x1: 92, y1: 77 },
  petal: { x0: 8, y0: 34, x1: 92, y1: 76 },
  drapery: { x0: 35, y0: 34, x1: 96, y1: 82 },
  greylinen: { x0: 8, y0: 30, x1: 92, y1: 76 },
  candle: { x0: 8, y0: 30, x1: 92, y1: 72 },
  banquet: { x0: 10, y0: 30, x1: 90, y1: 76 },
  couple: { x0: 6, y0: 26, x1: 62, y1: 70 },
  nightgown: { x0: 22, y0: 34, x1: 70, y1: 78 },
  pinkart: { x0: 8, y0: 30, x1: 92, y1: 75 },
  darkbloom: { x0: 34, y0: 36, x1: 95, y1: 72 },
  swanwaltz: { x0: 14, y0: 30, x1: 86, y1: 76 },
  nightflora: { x0: 20, y0: 34, x1: 64, y1: 82 },
  dusk: { x0: 18, y0: 26, x1: 84, y1: 80 }
};

export const DESIGN_FONT: Record<DesignId, 'cool' | 'flat' | 'modern' | 'script'> = {
  modern: 'modern',
  glow: 'cool',
  gold: 'cool',
  burgundy: 'cool',
  lilac: 'flat',
  goldrose: 'cool',
  rings: 'cool',
  emerald: 'cool',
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
  rosearch: 'script', blushgate: 'cool', petal: 'modern', drapery: 'script', greylinen: 'modern',
  candle: 'script', banquet: 'cool', couple: 'script', nightgown: 'script', pinkart: 'modern',
  darkbloom: 'cool', swanwaltz: 'modern', nightflora: 'cool', dusk: 'cool', plaincream: 'modern'
};
