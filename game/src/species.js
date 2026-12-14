// One table supplies ecology, fight behavior, and the fish artist's visual vocabulary.
const make=(id,name,rarity,min,max,price,depth,times,spots,strength,color,accent,shape,pattern)=>({id,name,rarity,min,max,price,depth,times,spots,strength,color,accent,shape,pattern});
export const SPECIES = [
make('bluegill','Bluegill',1,.2,1.1,18,1,['DAWN','NOON','GOLDEN'],[9,5,1],.6,'#6aaeb0','#edb86c','round','gill'),
make('perch','Perch',1,.3,1.5,22,2,['DAWN','NOON'],[7,9,2],.8,'#a9b968','#f58e50','oval','bars'),
make('carp','Carp',1,1,5,25,3,['DAWN','NOON','GOLDEN'],[8,8,2],1,'#be9859','#e3c48c','round','scales'),
make('catfish','Catfish',1,1,6,28,5,['DUSK','NIGHT'],[4,8,6],1.1,'#718a83','#c6d0b0','long','whiskers'),
make('trout','Rainbow Trout',2,.8,3.8,42,3,['DAWN','GOLDEN'],[8,3,7],1.2,'#9fcab6','#e58188','oval','rainbow'),
make('pike','Pike',2,1.5,7,44,4,['DAWN','NOON'],[2,8,7],1.4,'#7fa889','#ecd582','long','spots'),
make('bass','Bass',2,.7,4.5,40,2,['NOON','GOLDEN'],[7,9,4],1.2,'#8ea866','#d5ddb3','oval','stripe'),
make('koi','Koi',2,.6,3.5,48,2,['DAWN','GOLDEN'],[6,7,1],1,'#f0d8ae','#dd774c','round','patches'),
make('golden','Golden Carp',3,2,6,50,4,['GOLDEN','DUSK'],[3,7,4],1.4,'#edb64c','#fff0a3','round','scales'),
make('sturgeon','Sturgeon',3,3,12,62,9,['DAWN','DUSK'],[1,1,10],1.6,'#9aadb0','#e0dfc6','sturgeon','armor'),
make('moon','Moon Koi',4,1,5,120,3,['NIGHT'],[5,9,2],1.5,'#d6e3e8','#8eb4e9','round','moon'),
make('eel','Storm Eel',4,2,8,140,9,['DUSK'],[0,0,10],1.9,'#6b869f','#a7e9ed','eel','lightning')
];
export const fishById=id=>SPECIES.find(f=>f.id===id);
export const rarityName=n=>['','COMMON','UNCOMMON','RARE','LEGENDARY'][n];
export function chooseFish(s) {
 const weights=SPECIES.map(f=>{ if((f.id==='moon'&&s.period!=='NIGHT')||(f.id==='eel'&&(s.period!=='DUSK'||s.spot!==2)))return 0; return f.spots[s.spot]*(f.times.includes(s.period)?3:.35)*(f.rarity>2?.18+s.gear.bait*.13+(s.period==='NIGHT'?s.gear.lantern*.08:0):1); });
 let n=s.random()*weights.reduce((a,b)=>a+b,0);return SPECIES.find((f,i)=>(n-=weights[i])<=0)||SPECIES[0];
}
