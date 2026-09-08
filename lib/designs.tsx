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
  frame: 'wreath' | 'arch' | 'lines' | 'laurel' | 'deco' | 'rings' | 'minimal';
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
    '--paper': '#FBF5EC',
    '--paper-card': '#FFFCF5',
    '--ink': '#5A4632',
    '--ink-soft': '#A08A6E',
    '--gold': '#C08A3E',
    '--gold-deep': '#96681F',
    '--gold-line': 'rgba(192, 138, 62, 0.35)',
    '--accent': '#C08A3E'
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
    remote: 'https://images.pexels.com/photos/3373176/pexels-photo-3373176.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(20,12,4,0.72), rgba(20,12,4,0.55) 45%, rgba(20,12,4,0.78))'
  },
  modern: {
    local: '/bg/modern.jpg',
    remote: 'https://images.pexels.com/photos/8015516/pexels-photo-8015516.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(250,249,245,0.88), rgba(250,249,245,0.8) 50%, rgba(250,249,245,0.9))'
  },
  emerald: {
    local: '/bg/emerald.jpg',
    remote: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(8,26,18,0.78), rgba(8,26,18,0.6) 45%, rgba(8,26,18,0.82))'
  },
  deco: {
    local: '/bg/deco.jpg',
    remote: 'https://images.pexels.com/photos/17262454/pexels-photo-17262454.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(16,12,7,0.78), rgba(16,12,7,0.62) 45%, rgba(16,12,7,0.84))'
  },
  burgundy: {
    local: '/bg/burgundy.jpg',
    remote: 'https://images.pexels.com/photos/9965894/pexels-photo-9965894.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(30,6,10,0.76), rgba(30,6,10,0.58) 45%, rgba(30,6,10,0.8))'
  },
  rings: {
    local: '/bg/rings.jpg',
    remote: 'https://images.pexels.com/photos/11591916/pexels-photo-11591916.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(28,20,8,0.74), rgba(28,20,8,0.56) 45%, rgba(28,20,8,0.8))'
  },
  glow: {
    local: '/bg/glow.jpg',
    remote: 'https://images.unsplash.com/photo-1519750783826-e2420f4d687f?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(46,28,10,0.68), rgba(46,28,10,0.5) 45%, rgba(46,28,10,0.74))'
  },
  goldrose: {
    local: '/bg/goldrose.jpg',
    remote: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(60,40,26,0.62), rgba(60,40,26,0.44) 45%, rgba(60,40,26,0.7))'
  },
  lilac: {
    local: '/bg/lilac.jpg',
    remote: 'https://images.pexels.com/photos/5040817/pexels-photo-5040817.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(250,248,250,0.85), rgba(250,248,250,0.76) 50%, rgba(250,248,250,0.88))'
  },
  photobg: {
    local: '/bg/photobg.jpg',
    remote: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1600&q=80',
    veil: 'linear-gradient(180deg, rgba(24,18,14,0.7), rgba(24,18,14,0.52) 45%, rgba(24,18,14,0.78))'
  }
};

export const DESIGN_FRAME: Record<DesignId, DesignDef['frame']> = {
  modern: 'arch',
  glow: 'wreath',
  gold: 'lines',
  burgundy: 'laurel',
  lilac: 'wreath',
  goldrose: 'wreath',
  rings: 'rings',
  photobg: 'minimal',
  emerald: 'laurel',
  deco: 'deco'
};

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
