import type { ComponentType } from 'react';

type Vars = Record<string, string>;
import type { DesignId } from './config';

export interface DesignArtProps {
  photoUrl: string;
}

export interface DesignDef {
  id: DesignId;
  nameAZ: string;
  nameEN: string;
  badgeAZ: string;
  badgeEN: string;
  tokens: Vars;
  fontClass: 'cool' | 'flat' | 'modern';
  Backdrop: ComponentType<DesignArtProps>;
}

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
  photobg: {
    '--paper': '#F5F1E8',
    '--paper-card': 'rgba(255, 253, 248, 0.94)',
    '--ink': '#332E28',
    '--ink-soft': '#7C7365',
    '--gold': '#B9964F',
    '--gold-deep': '#96762E',
    '--gold-line': 'rgba(185, 150, 79, 0.4)',
    '--accent': '#B9964F'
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
  deco: {
    '--paper': '#14110C',
    '--paper-card': '#1C1812',
    '--ink': '#E6D5A4',
    '--ink-soft': '#B3A276',
    '--gold': '#C9A24B',
    '--gold-deep': '#E6D5A4',
    '--gold-line': 'rgba(201, 162, 75, 0.4)',
    '--accent': '#C9A24B'
  }
};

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
  deco: {
    local: '/bg/deco.jpg',
    remote: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(16,12,7,0.78), rgba(16,12,7,0.62) 45%, rgba(16,12,7,0.84))'
  },
  burgundy: {
    local: '/bg/burgundy.jpg',
    remote: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(30,6,10,0.76), rgba(30,6,10,0.58) 45%, rgba(30,6,10,0.8))'
  },
  rings: {
    local: '/bg/rings.jpg',
    remote: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(252,250,245,0.86), rgba(252,250,245,0.72) 45%, rgba(252,250,245,0.9))'
  },
  glow: {
    local: '/bg/glow.jpg',
    remote: 'https://images.unsplash.com/photo-1519750783826-e2420f4d687f?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(46,28,10,0.68), rgba(46,28,10,0.5) 45%, rgba(46,28,10,0.74))'
  },
  goldrose: {
    local: '/bg/goldrose.jpg',
    remote: 'https://images.unsplash.com/photo-1590931303249-fa88833766fc?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(8,14,26,0.8), rgba(8,14,26,0.62) 45%, rgba(8,14,26,0.84))'
  },
  lilac: {
    local: '/bg/lilac.jpg',
    remote: 'https://images.unsplash.com/photo-1589186118523-34c03029a4b3?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(250,248,250,0.85), rgba(250,248,250,0.76) 50%, rgba(250,248,250,0.88))'
  },
  photobg: {
    local: '/bg/photobg.jpg',
    remote: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(245,241,232,0.86), rgba(245,241,232,0.72) 45%, rgba(245,241,232,0.9))'
  }
};

const DARK_PAPER_DESIGNS: DesignId[] = ['gold', 'burgundy', 'goldrose', 'emerald', 'deco'];

export function designWash(id: DesignId): string {
  return DARK_PAPER_DESIGNS.includes(id)
    ? 'linear-gradient(180deg, rgba(26, 20, 14, 0.99), rgba(15, 11, 8, 0.99))'
    : 'linear-gradient(180deg, rgba(248, 242, 231, 0.99), rgba(238, 228, 209, 0.99))';
}

export const DESIGN_FONT: Record<DesignId, DesignDef['fontClass']> = {
  modern: 'modern',
  glow: 'cool',
  gold: 'cool',
  burgundy: 'cool',
  lilac: 'flat',
  goldrose: 'cool',
  rings: 'cool',
  photobg: 'cool',
  emerald: 'cool',
  deco: 'modern'
};
