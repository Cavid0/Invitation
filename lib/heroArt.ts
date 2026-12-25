import type { DesignId } from './config';

const flower = (x: number, y: number, r: number, a: string, b: string, c: string) =>
  `<g transform="translate(${x} ${y})">${[0,1,2,3,4,5,6].map(k=>`<ellipse cy="${-r*.62}" rx="${r*.36}" ry="${r*.5}" transform="rotate(${k*51.4})" fill="${a}"/>`).join('')}${[0,1,2,3,4].map(k=>`<ellipse cy="${-r*.34}" rx="${r*.25}" ry="${r*.33}" transform="rotate(${k*72+20})" fill="${b}"/>`).join('')}<circle r="${r*.16}" fill="${c}"/></g>`;

function branch(p: number[], n: number, len: number, cols: string[], stem: string, fruit?: string) {
  const at=(t: number)=>{const u=1-t,f=(k: number)=>u*u*u*p[k]+3*u*u*t*p[k+2]+3*u*t*t*p[k+4]+t*t*t*p[k+6];return [f(0),f(1)]};
  let o=`<path d="M${p[0]} ${p[1]}C${p.slice(2).join(' ')}" fill="none" stroke="${stem}" stroke-width=".7" stroke-linecap="round"/>`;
  for(let i=1;i<=n;i++){
    const t=i/n,[x,y]=at(t),[a,b]=at(t-.02),g=Math.atan2(y-b,x-a)*180/Math.PI,s=i%2?1:-1,l=len*(1-.4*t)*(1+(i%3)*.08),w=l*.17;
    const r=i===n?g:g+s*42;
    o+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)})"><path d="M0 0C${l*.3} ${-w} ${l*.75} ${-w} ${l} 0 ${l*.75} ${w} ${l*.3} ${w} 0 0Z" fill="${cols[i%cols.length]}"/><path d="M0 0H${l*.85}" stroke="${stem}" stroke-width=".18" opacity=".5"/></g>`;
    if(fruit&&i%4===2)o+=`<ellipse cx="${x+s*2.6}" cy="${y+3}" rx="1.9" ry="2.5" fill="${fruit}"/>`;
  }
  return o;
}
const sheet = (body: string, par = 'xMidYMid slice') => `<svg viewBox="0 0 100 211" preserveAspectRatio="${par}">${body}</svg>`;
const corners = (body: string) => `${body}<g transform="matrix(-1 0 0 1 100 0)">${body}</g>`;
const BUTA='M6-24C2-17 16-8 16 6 16 17 8 24-1 24-12 24-18 15-17 5-15-9 0-9 6-24Z';
const buta = (x: number, y: number, s: number, r: number, c: string, o = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="none" stroke="${c}" opacity="${o}"><path d="${BUTA}" stroke-width="1.5"/><path d="${BUTA}" transform="translate(0 2.5) scale(.76)" stroke-width="1.1" stroke-dasharray="1.6 2" stroke-linecap="round"/><path d="${BUTA}" transform="translate(-.2 5) scale(.5)" fill="${c}" fill-opacity=".28" stroke-width="1"/><circle cx="-1" cy="11" r="2.6" fill="${c}" stroke="none"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${-1+5*Math.cos(a/57.3)}" cy="${11+5*Math.sin(a/57.3)}" r="1" fill="${c}" stroke="none"/>`).join('')}</g>`;
const photo = (name: string) => `<img src="/bg/${name}.jpg" alt="" loading="lazy">`;
const BACKDROP = {
modern: () => photo('modern'),glow: () => photo('glow'),gold: () => photo('gold'),lilac: () => photo('lilac'),goldrose: () => photo('goldrose'),rings: () => photo('rings'),
burgundy(uid: string) {
const i = `dm${uid}`;return `<svg><defs><pattern id="${i}" width="64" height="92" patternUnits="userSpaceOnUse"><g id="${i}a" fill="#8A3446" opacity=".34"><path d="M32 4C40 14 46 18 46 28 46 37 39 42 32 46 25 42 18 37 18 28 18 18 24 14 32 4ZM32 16C28 22 25 24 25 29 25 34 28 36 32 38 36 36 39 34 39 29 39 24 36 22 32 16Z" fill-rule="evenodd"/><path d="M14 40C8 36 4 30 5 22 12 24 17 31 14 40ZM50 40C56 36 60 30 59 22 52 24 47 31 50 40Z"/></g><use href="#${i}a" x="-32" y="46"/><use href="#${i}a" x="32" y="46"/></pattern></defs><rect width="100%" height="100%" fill="url(#${i})"/></svg>${sheet(`<g fill="none" stroke="#D8B478"><rect x="5" y="5" width="90" height="201" stroke-width=".5"/>${[[1,1,0,0],[-1,1,100,0],[1,-1,0,211],[-1,-1,100,211]].map(m=>`<g transform="matrix(${m[0]} 0 0 ${m[1]} ${m[2]} ${m[3]})"><path d="M8 24V8H24" stroke-width=".4"/><path d="M8 20C16 20 20 16 20 8M11 11C17 11 17 17 12 16" stroke-width=".7"/><circle cx="24" cy="8" r="1" fill="#D8B478"/><circle cx="8" cy="24" r="1" fill="#D8B478"/></g>`).join('')}</g>`,'xMidYMid meet')}`},
emerald(){return photo('emerald')+sheet(`<g fill="none" stroke="#CFB375"><path d="M6 205V52C6 26 26 10 50 6 74 10 94 26 94 52V205Z" stroke-width=".6"/><path d="M9 202V53C9 29 28 13 50 9.4 72 13 91 29 91 53V202Z" stroke-width=".3"/></g>${corners(branch([50,16,40,18,30,24,22,38],11,9,['#CFB375','#B4975A'],'#CFB375'))}`,'xMidYMid meet')},
olive(){const c=['#7D8757','#94A06E','#69744A'];return sheet(branch([-6,2,20,8,48,10,82,30],17,17,c,'#5A5438','#4B3F4C')+branch([-6,10,4,30,8,44,10,68],11,14,c,'#5A5438','#4B3F4C')+branch([106,211,82,204,52,204,20,186],16,17,c,'#5A5438','#4B3F4C')+branch([106,204,100,192,97,184,95,174],7,12,c,'#5A5438'))},
porcelain(){const c=['#3E639D','#7391BE','#5478AE'],half=branch([50,12,34,12,18,20,8,50],15,12,c,'#355992')+branch([50,18,40,22,32,28,30,42],7,9,c,'#355992')+flower(20,20,10,'#8FA9CF','#355992','#E3E5E3')+flower(9,41,6.5,'#7391BE','#24406E','#E3E5E3');const g=corners(half)+flower(50,17,15,'#7391BE','#24406E','#E3E5E3');return sheet(g+`<g transform="translate(0 211) scale(1 -1)">${g}</g>`)},
shebeke(uid: string) {
const i = `sh${uid}`;const star=(x: number, y: number, f: string)=>{let d='';for(let k=0;k<16;k++){const a=k*Math.PI/8,r=k%2?10.8:14.1;d+=(k?'L':'M')+(x+r*Math.cos(a)).toFixed(2)+' '+(y+r*Math.sin(a)).toFixed(2)}return `<path d="${d}Z" fill="${f}"/><path d="M${x-5} ${y-5}h10v10h-10Z" transform="rotate(45 ${x} ${y})" fill="#E2BE79" opacity=".75"/>`};
return sheet(`<defs><pattern id="${i}" width="56.4" height="56.4" patternUnits="userSpaceOnUse" patternTransform="scale(.44)"><rect width="56.4" height="56.4" fill="#C98F4A"/><g stroke="#4A2C1B" stroke-width="2.2" stroke-linejoin="round">${star(14.1,14.1,'#2F6B69')}${star(42.3,14.1,'#9C3B34')}${star(14.1,42.3,'#9C3B34')}${star(42.3,42.3,'#2F6B69')}</g></pattern></defs><rect width="100" height="211" fill="url(#${i})"/><rect width="100" height="211" fill="#3a2214" opacity=".18"/>`)},
buta(){let o='';for(let y=0;y<9;y++)for(let x=0;x<5;x++)o+=buta(x*25+(y%2?12:0),y*27,.2,(x+y)%2?20:-20,'#F3CE8E',.22);
let e='';for(let y=16;y<200;y+=10)e+=`<path d="M4.5 ${y}l2-2.6 2 2.6-2 2.6Z" fill="#F3CE8E"/>`;
return sheet(o+corners(buta(27,25,.68,150,'#F3CE8E')+buta(27,188,.62,30,'#F3CE8E')+`<path d="M3 0V211M10 0V211" stroke="#F3CE8E" stroke-width=".4"/>`+e))}
};
const EMBLEM: Partial<Record<DesignId, string>> = {
modern:'<svg viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="14" cy="12" r="10"/><circle cx="26" cy="12" r="10"/></svg>',
glow:'<svg viewBox="0 0 60 40" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M30 36C16 26 10 20 10 12.5 10 7 14 4 18.500 4 23 4 27.500 6.500 30 11 32.500 6.500 37 4 41.500 4 46 4 50 7 50 12.500 50 20 44 26 30 36Z"/><path d="M30 28C22 22 17.500 18.500 17.500 14 17.500 11.500 19 10.500 21 10.500" stroke-linecap="round"/></svg>',
gold:'<svg viewBox="0 0 60 30" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 15H20M40 15H60"/><path d="M30 4L38 15 30 26 22 15Z"/><path d="M30 9L34.500 15 30 21 25.500 15Z" fill="currentColor"/></svg>',
burgundy:'<svg viewBox="0 0 90 30" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"><path d="M45 24C36 8 22 4 14 12 8 19 16 26 21 20 24 16 20 13 18 15M45 24C54 8 68 4 76 12 82 19 74 26 69 20 66 16 70 13 72 15"/><path d="M45 5C48 9 50 11 50 14.500 50 18 47.500 19 45 22 42.500 19 40 18 40 14.500 40 11 42 9 45 5Z" fill="currentColor"/></svg>',
shebeke:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.300"><rect x="9" y="9" width="22" height="22"/><rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)"/><circle cx="20" cy="20" r="4" fill="currentColor"/></svg>',
emerald:'<svg viewBox="0 0 60 30" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="25" cy="15" r="11"/><circle cx="35" cy="15" r="11"/><path d="M0 15H10M50 15H60"/></svg>'
};

export type HeroDesign = keyof typeof BACKDROP;

export function isHeroDesign(id: DesignId): id is HeroDesign {
  return id in BACKDROP;
}

export function heroBackdrop(id: HeroDesign, uid: string): string {
  return BACKDROP[id](uid);
}

export function heroEmblem(id: HeroDesign): string | undefined {
  return EMBLEM[id];
}
