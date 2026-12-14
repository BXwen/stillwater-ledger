export const W = 1280, H = 720;
export const COLORS = { ink: '#17343b', cream: '#fff0ce', muted: '#b9c9bd', gold: '#f4c76c', mint: '#9ed7b5', red: '#f38371', glass: 'rgba(19,47,54,.90)' };
export const SPOTS = [
  { name: 'Dock shallows', subtitle: 'Clear water · gentle currents', depth: 2.4, tint: '#4b9b94' },
  { name: 'Reed bay', subtitle: 'Sheltered reeds · lively water', depth: 4.1, tint: '#548f76' },
  { name: 'Deep ledge', subtitle: 'Cold water · heavy fighters', depth: 9.6, tint: '#357b90' }
];
export const GEAR = [
  { key: 'rod', name: 'Willow rod', detail: '+18% casting reach', base: 80 },
  { key: 'reel', name: 'Brass reel', detail: 'Wider safe tension', base: 100 },
  { key: 'bait', name: 'Firefly bait', detail: '+rare fish attraction', base: 70 },
  { key: 'lantern', name: 'Amber lantern', detail: '+night catch value', base: 90 }
];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function period(m) { return m < 600 ? 'DAWN' : m < 900 ? 'NOON' : m < 1080 ? 'GOLDEN' : m < 1170 ? 'DUSK' : 'NIGHT'; }
export function clock(m) { return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`; }
export function roundRect(c,x,y,w,h,r=18,fill,stroke) { c.beginPath(); c.roundRect(x,y,w,h,r); if(fill){c.fillStyle=fill;c.fill();} if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();} }
export function text(c,value,x,y,size=20,color=COLORS.cream,font='sans-serif',align='left') { c.fillStyle=color;c.font=`${font==='Georgia'?'':'600 '}${size}px ${font}`;c.textAlign=align;c.fillText(value,x,y);c.textAlign='left'; }
export function glass(c,x,y,w,h,light=false) { c.save();c.shadowColor='#09292c55';c.shadowBlur=22;c.shadowOffsetY=8;roundRect(c,x,y,w,h,20,light?'#ffefd5f5':COLORS.glass,light?'#fff9e3':'#d4ecce35');c.restore(); }
