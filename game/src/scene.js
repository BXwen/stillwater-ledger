import { SPOTS, clamp } from './config.js';
import { SPECIES, fishById } from './species.js';
import { drawFish } from './fish-art.js';

const themes={
 DAWN:['#809b9b','#e8c997','#ffdf99','#649d96','#215d65','#526e70'],
 NOON:['#7eb2c0','#e0e4bc','#fff0b4','#5fae9e','#256d74','#6f9392'],
 GOLDEN:['#ab9693','#f5ba81','#ffe0a0','#64978c','#305a65','#7b7f80'],
 DUSK:['#63718e','#c59893','#f0cb99','#54778a','#223e59','#59677b'],
 NIGHT:['#253a59','#63728a','#e6e5c1','#335c72','#142e46','#3b536b']
};
function polygon(c,pts,fill){c.fillStyle=fill;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
function ellipse(c,x,y,rx,ry,fill){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();}
function pine(c,x,y,size,color){c.fillStyle=color;c.fillRect(x-2,y-size*.9,4,size);for(let k=0;k<4;k++)polygon(c,[[x,y-size+k*size*.16],[x-size*(.16+k*.035),y-size*.47+k*size*.15],[x+size*(.16+k*.035),y-size*.47+k*size*.15]],color);}
export function rodTip(s){return s.phase==='fight'?{x:556,y:264}:s.phase==='catch'?{x:445,y:200}:{x:540+s.gear.rod*7,y:273};}
export function fightingFish(s){const jump=s.shot==='cover'||Math.sin(s.phaseTime*1.5)>.62;return{x:s.bobber.x,y:s.bobber.y-(jump?72+Math.sin(s.phaseTime*1.5)*18:0),jump};}

export function drawScene(c,s){
 const colors=themes[s.period],night=s.period==='NIGHT',late=night||s.period==='DUSK';
 let g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,colors[0]);g.addColorStop(.73,colors[1]);g.addColorStop(1,colors[2]);c.fillStyle=g;c.fillRect(0,0,1280,720);
 // A broad, low sun establishes the composition before any foreground details.
 const sunX=s.spot===2?944:910,sunY=late?174:194;
 g=c.createRadialGradient(sunX,sunY,12,sunX,sunY,190);g.addColorStop(0,late?'#fff0c429':'#ffe6b86a');g.addColorStop(1,'#ffe8bb00');c.fillStyle=g;c.fillRect(sunX-200,0,400,390);
 ellipse(c,sunX,sunY,late?31:51,late?31:51,colors[2]);
 if(night){ellipse(c,sunX+14,sunY-12,27,27,colors[0]);for(let i=0;i<55;i++){c.globalAlpha=.3+(i%4)*.15;ellipse(c,(i*233+97)%1280,65+(i*47)%160,i%7===0?1.8:1,i%7===0?1.8:1,'#fff0cf');}c.globalAlpha=1;}
 // Soft cloud ribbons; all texture is analytic, never random at render time.
 for(let i=0;i<8;i++){const x=((i*217+s.time*2) % 1550)-160,y=107+(i*31)%105;c.globalAlpha=.12+(i%3)*.03;ellipse(c,x,y,75+(i%3)*37,7,'#fff4d8');ellipse(c,x+52,y+5,92,5,'#fff4d8');}c.globalAlpha=1;
 polygon(c,[[0,289],[81,231],[143,256],[268,137],[401,260],[489,191],[604,281],[736,156],[884,275],[1014,191],[1132,282],[1211,219],[1280,264],[1280,360],[0,360]],colors[5]);
 polygon(c,[[143,256],[268,137],[345,210],[278,193],[258,207],[235,189]],late?'#b6c7ca':'#e5e5d6');
 polygon(c,[[604,281],[736,156],[821,224],[750,200],[728,216],[700,199]],late?'#a8bbc4':'#f0ead7');
 polygon(c,[[383,290],[489,191],[537,238],[495,225],[480,242],[465,227]],'#c7d4ce');
 polygon(c,[[884,275],[1014,191],[1080,246],[1021,223],[1004,234],[985,221]],late?'#a3b7c3':'#e6e4d4');
 polygon(c,[[0,301],[147,270],[252,293],[387,260],[540,301],[676,277],[802,304],[938,262],[1100,299],[1280,269],[1280,361],[0,361]],late?'#3c6470':'#5c8379');
 for(let i=0;i<74;i++){const x=i*18-6,size=26+(i*19)%51;pine(c,x,326+(i%3)*4,size,late?'#294c5b':'#3e7067');}
 for(let i=0;i<45;i++)pine(c,i*30-5,343,23+(i*13)%38,late?'#234b56':'#2f645d');
 g=c.createLinearGradient(0,302,0,364);g.addColorStop(0,'#c9dfce00');g.addColorStop(.6,late?'#c7d4d42c':'#eef0cc69');g.addColorStop(1,'#d9dfca00');c.fillStyle=g;c.fillRect(0,300,1280,70);
 // Lake and the reflected mountain shapes occupy more than half the frame.
 g=c.createLinearGradient(0,344,0,720);g.addColorStop(0,colors[3]);g.addColorStop(.28,SPOTS[s.spot].tint);g.addColorStop(1,colors[4]);c.fillStyle=g;c.fillRect(0,344,1280,376);
 c.save();c.beginPath();c.rect(0,344,1280,376);c.clip();
 c.globalAlpha=.12;polygon(c,[[508,344],[736,454],[904,344]],'#dfe9cc');polygon(c,[[114,344],[268,438],[431,344]],'#e0e0cc');c.globalAlpha=1;
 for(let i=0;i<32;i++){const yy=354+i*10.8,width=20+i*4+Math.sin(i*2)*24,x=sunX-width/2+Math.sin(i*6.4+s.time*.45)*22;c.globalAlpha=(late?.15:.23)*(1-i/43);ellipse(c,x,yy,width,1.1+i*.055,colors[2]);}c.globalAlpha=1;
 // Long aquatic shafts and deep silhouettes hint at the world below the float.
 for(let i=0;i<7;i++){polygon(c,[[300+i*147,347],[328+i*147,347],[480+i*151,720],[358+i*151,720]],late?'#e3efd304':'#dcf5bf09');}
 for(let i=0;i<9;i++){const f=SPECIES[(i*3+s.spot)%12],x=490+((i*153+s.time*(i%2?-12:15))%740+740)%740,y=438+(i*49)%208;c.save();c.globalAlpha=.15+(i%3)*.04;drawFish(c,f,x,y,65+i%3*25,i%2?Math.PI+.08:.06,true);c.restore();}
 if(s.phase==='bite'){c.save();c.globalAlpha=.40;drawFish(c,s.fish,s.bobber.x+13,s.bobber.y+61,250,-.13,true);c.restore();}
 for(let i=0;i<63;i++){const x=(i*191+Math.sin(s.time*.4+i)*11)%1280,y=356+(i*67)%362;c.strokeStyle=i%4?'#cde7cb17':'#d5edcf3b';c.lineWidth=i%3===0?2:1;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+16,y-2,x+27+(i%5)*8,y);c.stroke();}
 c.restore();
 drawBank(c,s,late);
 drawDock(c,s,late);
 drawTackle(c,s);
 // Fine vignette pulls attention to the open water and the catch.
 g=c.createRadialGradient(660,370,260,640,350,800);g.addColorStop(0,'#052f3400');g.addColorStop(.7,'#082b3010');g.addColorStop(1,'#081f3255');c.fillStyle=g;c.fillRect(0,0,1280,720);
}
function drawBank(c,s,late){
 polygon(c,[[0,534],[90,524],[170,554],[238,602],[256,720],[0,720]],late?'#1e4344':'#315d4b');
 polygon(c,[[1134,644],[1220,598],[1280,587],[1280,720],[1091,720]],late?'#1a3e43':'#2b5b4c');
 // Lily pads with wedge-shaped cuts and a single blossom.
 for(let i=0;i<14;i++){const right=i>5,x=right?1020+(i*57)%260:40+(i*67)%210,y=right?573+(i*31)%137:461+(i*27)%104,r=11+(i%4)*4;c.save();c.translate(x,y);c.scale(1,.37);c.fillStyle=late?'#356558':'#548c62';c.beginPath();c.moveTo(0,0);c.arc(0,0,r,.2,6);c.closePath();c.fill();c.strokeStyle='#96b98366';c.beginPath();c.moveTo(0,0);c.lineTo(-r*.8,-r*.3);c.stroke();c.restore();}
 ellipse(c,1101,613,16,5,'#b5bc88');for(let i=0;i<6;i++){c.save();c.translate(1101,608);c.rotate(i*Math.PI/3);ellipse(c,0,-5,4,10,late?'#aeb6a6':'#f0cebf');c.restore();}ellipse(c,1101,608,4,3,'#edc66f');
 for(let i=0;i<(s.spot===1?45:26);i++){const right=i%2===0,x=right?1208+(i*23)%83:(i*31)%120,y=right?624+(i*17)%97:569+(i*13)%115,len=40+(i*29)%113;c.strokeStyle=late?'#2b5753':i%3?'#527c52':'#78915c';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-16,y-len*.6,x-8+(i%3)*9,y-len);c.stroke();if(i%3===0){c.strokeStyle='#6d5740';c.lineWidth=7;c.beginPath();c.moveTo(x-8,y-len+3);c.lineTo(x-8,y-len-22);c.stroke();}}
}
function drawDock(c,s,late){
 // Perspective planks lead straight to the angler, leaving the right side to the lake.
 polygon(c,[[0,611],[421,497],[485,546],[67,720],[0,720]],'#18383a55');
 polygon(c,[[0,600],[419,485],[476,528],[0,717]],late?'#624e42':'#98724b');
 polygon(c,[[0,717],[476,528],[476,547],[0,737]],'#513f34');
 for(let i=0;i<13;i++){const t=i/13,x=419*(1-t),y=485+115*t,w=57+130*t;polygon(c,[[x,y],[x+w,y+43],[x+w-17,y+50],[x-21,y+6]],i%2?(late?'#7c604a':'#ba8b55'):(late?'#88684e':'#c49a65'));c.strokeStyle='#593e2f99';c.lineWidth=2;c.beginPath();c.moveTo(x,y+4);c.lineTo(x+w,y+46);c.stroke();for(let j=0;j<3;j++){c.strokeStyle='#e6bc7c25';c.beginPath();c.moveTo(x+8+j*6,y+12+j*8);c.lineTo(x+w-9,y+35+j*3);c.stroke();}}
 for(const [x,y] of [[81,610],[365,518],[446,534]]){ellipse(c,x+3,y+17,12,8,'#203a3a55');c.fillStyle='#604733';c.fillRect(x-8,y-43,16,65);ellipse(c,x,y-43,10,5,'#d1a16a');c.strokeStyle='#d2ac7944';c.beginPath();c.moveTo(x-3,y-39);c.lineTo(x-3,y+17);c.stroke();}
 // The amber pool is visible at dusk, and grows with the lantern upgrade.
 if(late||s.gear.lantern){const g=c.createRadialGradient(256,509,1,256,509,130+s.gear.lantern*22);g.addColorStop(0,'#ffd17b48');g.addColorStop(1,'#ffd17b00');c.fillStyle=g;c.fillRect(80,340,360,350);}
 c.strokeStyle='#3e473c';c.lineWidth=4;c.beginPath();c.moveTo(255,492);c.lineTo(255,460);c.quadraticCurveTo(255,446,268,450);c.stroke();
 polygon(c,[[243,477],[271,477],[276,509],[240,509]],'#e8b567');polygon(c,[[247,481],[268,481],[270,504],[245,504]],late?'#ffde8b':'#f1ce87');polygon(c,[[238,477],[254,465],[274,477]],'#34433d');c.fillStyle='#34433d';c.fillRect(239,506,37,6);c.fillRect(254,478,4,30);
 // Bucket, tackle box, boots, ochre coat, neckerchief, and a broad felt hat.
 ellipse(c,307,541,21,8,'#143c3d55');c.fillStyle='#476e6a';c.fillRect(290,518,33,23);ellipse(c,306,517,17,6,'#8fb5a1');ellipse(c,306,518,12,3,'#21484a');
 polygon(c,[[344,493],[366,492],[381,508],[352,510]],'#263c3b');polygon(c,[[390,487],[407,486],[425,498],[395,504]],'#273d3b');
 c.strokeStyle='#384d48';c.lineWidth=17;c.beginPath();c.moveTo(373,453);c.lineTo(359,491);c.moveTo(392,451);c.lineTo(400,489);c.stroke();
 polygon(c,[[361,389],[390,381],[410,418],[399,462],[358,464],[351,424]],'#c18a47');polygon(c,[[361,391],[373,386],[377,455],[359,459]],'#e4b264');
 c.strokeStyle='#dfb36d';c.lineWidth=16;c.beginPath();c.moveTo(389,400);c.lineTo(418,418);c.lineTo(438,395);c.stroke();c.strokeStyle='#f0c69b';c.lineWidth=10;c.beginPath();c.moveTo(431,402);c.lineTo(443,389);c.stroke();
 ellipse(c,379,372,14,19,'#e0b68a');polygon(c,[[365,381],[383,383],[390,398],[373,395]],'#638d80');
 ellipse(c,377,357,33,8,'#474d3e');polygon(c,[[356,356],[362,336],[388,337],[398,357]],'#56614b');c.strokeStyle='#b6a46a';c.lineWidth=4;c.beginPath();c.moveTo(359,352);c.lineTo(395,352);c.stroke();ellipse(c,390,372,2,2,'#35463d');
 // Upgrades change shaft length, ferrules, and the reel's brass size.
 const tip=rodTip(s);c.strokeStyle=s.gear.rod?'#e3b65f':'#674b33';c.lineWidth=4+s.gear.rod*.6;c.beginPath();c.moveTo(438,397);
 if(s.phase==='fight')c.bezierCurveTo(445,290,494,179,tip.x,tip.y);else c.quadraticCurveTo(s.phase==='catch'?400:484,240,tip.x,tip.y);c.stroke();
 c.strokeStyle='#fae2a5';c.lineWidth=1.2;c.beginPath();c.moveTo(441,391);c.quadraticCurveTo(480,273,tip.x,tip.y);c.stroke();
 ellipse(c,435,409,8+s.gear.reel*2,8+s.gear.reel*2,'#dab36b');ellipse(c,435,409,4,4,'#344c47');
}
function drawTackle(c,s){
 const tip=rodTip(s);
 if(['casting','waiting','bite','fight'].includes(s.phase)){
  const fish=s.phase==='fight'?fightingFish(s):null,target=fish?.jump?{x:fish.x+75,y:fish.y-19}:s.bobber;
  c.strokeStyle='#fff2c6';c.lineWidth=s.phase==='fight'?2:1.3;c.beginPath();c.moveTo(tip.x,tip.y);if(s.phase==='fight')c.lineTo(target.x,target.y);else c.quadraticCurveTo((tip.x+target.x)/2,Math.max(tip.y,target.y)-20,target.x,target.y);c.stroke();
  if(fish?.jump){
   // A large surfaced fish is the focal point of the fight, with a reflected wake.
   ellipse(c,fish.x, s.bobber.y+8,105,14,'#d9f2cd25');
   for(let i=0;i<11;i++){const a=i/10*Math.PI;c.strokeStyle='#dff5d5b0';c.lineWidth=3;c.beginPath();c.moveTo(fish.x+(i-5)*17,s.bobber.y+6);c.quadraticCurveTo(fish.x+(i-5)*23,s.bobber.y-45-Math.sin(a)*26,fish.x+(i-5)*26,s.bobber.y-9);c.stroke();}
   drawFish(c,s.fish,fish.x,fish.y,245,-.26);
  }else if(s.phase==='fight'){c.save();c.globalAlpha=.55;drawFish(c,s.fish,s.bobber.x,s.bobber.y+21,180,-.1,true);c.restore();}
  if(s.phase!=='fight'){
   const dip=s.phase==='bite'?9:Math.sin(s.time*3)*2,x=s.bobber.x,y=s.bobber.y+dip;
   ellipse(c,x,y+5,18,4,'#e4f5d75c');c.strokeStyle='#e4c47d';c.lineWidth=2;c.beginPath();c.moveTo(x,y-22);c.lineTo(x,y+6);c.stroke();ellipse(c,x,y-1,6,11,'#f5e4b8');c.save();c.beginPath();c.rect(x-8,y-14,16,12);c.clip();ellipse(c,x,y-1,6,11,'#e97955');c.restore();
  }
 }
 if(s.phase==='idle'||s.phase==='charging'){
  const x=s.aim.x,y=s.aim.y;c.strokeStyle='#ffebac99';c.lineWidth=1.5;c.setLineDash([5,7]);c.beginPath();c.ellipse(x,y,23,8,0,0,7);c.stroke();c.setLineDash([]);c.beginPath();c.moveTo(x-8,y);c.lineTo(x+8,y);c.moveTo(x,y-5);c.lineTo(x,y+5);c.stroke();
 }
}
