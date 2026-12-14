import { COLORS as C, SPOTS, clock, text, glass, roundRect, clamp } from './config.js';
import { safeZone } from './reeling.js';
export function button(c,s,x,y,w,h,label,action,active=false){roundRect(c,x,y,w,h,12,active?C.gold:'#ffffff0b',active?'#ffe0a0':'#cde6ce35');text(c,label,x+w/2,y+h/2+7,19,active?C.ink:C.cream,'sans-serif','center');s.buttons.push({x,y,w,h,action});}
export function drawHud(c,s){
 s.buttons=[];
 glass(c,24,22,1232,84);text(c,'STILLWATER LEDGER',46,55,21,C.cream,'Georgia');text(c,'A LITTLE LUCK. A GOOD DAY.',47,81,13,C.muted);
 c.strokeStyle='#c9dec437';for(const x of [365,559,754]){c.beginPath();c.moveTo(x,42);c.lineTo(x,84);c.stroke();}
 text(c,clock(s.minutes),389,65,32);text(c,s.period,391,88,13,C.gold);
 roundRect(c,584,43,30,30,15,C.gold);text(c,'¢',599,66,23,C.ink,'Georgia','center');text(c,s.coins.toLocaleString('en-US'),627,69,29);text(c,'COINS',628,89,12,C.muted);
 text(c,String(s.count).padStart(2,'0'),780,68,32,C.mint);text(c,'FISH LANDED',833,58,14,C.muted);text(c,`${Object.keys(s.log).length} / 12 species`,833,82,16);
 button(c,s,1001,42,73,44,'L  Log','log',s.panel==='log');button(c,s,1083,42,87,44,'B  Shop','shop',s.panel==='shop');button(c,s,1179,42,29,44,'H','help');button(c,s,1214,42,28,44,s.muted?'♪̸':'♪','mute');
 // The spot rail doubles as navigation and a clear habitat label in every frame.
 glass(c,24,119,579,52);SPOTS.forEach((spot,i)=>button(c,s,31+i*190,125,185,40,`${i+1}  ${spot.name}`,`spot:${i}`,s.spot===i));
 if(!s.panel&&s.phase!=='catch'&&s.phase!=='summary'){
  if(s.phase==='fight')drawFight(c,s);
  else if(s.phase==='bite'){
   const x=s.bobber.x,y=s.bobber.y;
   c.save();c.shadowColor='#ffe09a';c.shadowBlur=25;roundRect(c,x-31,y-139,62,69,19,C.gold);text(c,'!',x,y-88,54,C.ink,'Georgia','center');c.restore();
   glass(c,775,527,445,110);text(c,'THE WATER IS TALKING.',798,560,18,C.gold);text(c,'BITE!  Hook it now.',798,597,31);text(c,'Press SPACE or click',798,622,18,C.muted);
  }else{
   glass(c,742,557,490,83);const title=s.phase==='charging'?`CAST POWER  ${Math.round(s.power*100)}%`:s.phase==='waiting'?'A little patience. A little luck.':s.phase==='casting'?'Find a quiet pocket of water.':'Cast a line. Keep a story.';
   text(c,title,767,590,25,C.cream,'Georgia');text(c,s.phase==='waiting'?'Wait for the dip · then press SPACE':'Aim with mouse / arrows · hold SPACE to cast',767,620,18,C.muted);
   if(s.phase==='charging'){roundRect(c,765,647,442,8,4,'#1c4245');roundRect(c,765,647,Math.max(1,s.power*442),8,4,C.gold);}
  }
  if(s.shot==='bite'||['waiting','bite'].includes(s.phase))drawBait(c,s);
 }
 drawQuests(c,s);
 if(s.messageTime>0&&!s.frozen&&!s.panel&&!s.help&&s.phase!=='catch'&&s.phase!=='summary'){glass(c,382,186,516,43);text(c,s.message,640,214,17,C.cream,'sans-serif','center');}
}
function drawFight(c,s){
 glass(c,666,513,566,130);
 const z=safeZone(s);text(c,'RAINBOW ON THE LINE',688,544,15,C.gold);text(c,s.fish.name,688,578,31,C.cream,'Georgia');text(c,s.surge?'SURGE · ease the line':'HOLD to reel · RELEASE to ease',1208,543,17,s.surge?C.red:C.muted,'sans-serif','right');
 const x=916,y=565,w=290;roundRect(c,x,y,w,16,8,'#d57b63');roundRect(c,x+w*z.low,y,w*(z.high-z.low),16,4,C.mint);roundRect(c,x+w*clamp(s.tension,0,1)-4,y-5,8,26,4,C.cream);
 text(c,'LINE TENSION',x,y+38,13,C.muted);text(c,'SAFE ZONE',x+w/2,y+12,11,C.ink,'sans-serif','center');
 text(c,'FISH ENERGY',688,609,12,C.muted);roundRect(c,688,620,190,5,3,'#ffffff20');roundRect(c,688,620,Math.max(1,190*s.stamina),5,3,C.gold);
 text(c,`STRAIN ${Math.round(s.strain*100)}%`,1208,627,13,s.strain>.6?C.red:C.muted,'sans-serif','right');
}
function drawBait(c,s){glass(c,30,303,290,179);text(c,'READ THE WATER',50,334,16,C.gold);text(c,SPOTS[s.spot].name,50,365,29,C.cream,'Georgia');text(c,`Cast ${Math.round(s.castPower*100)}%  /  ${s.depth.toFixed(1)} m`,50,401,22);text(c,s.gear.bait?'Firefly bait · enhanced':'Wild bait · natural drift',50,432,18,C.muted);text(c,'Watch for a sinking float.',50,459,17,C.muted);}
function drawQuests(c,s){
 glass(c,24,666,1232,40);text(c,'FIELD NOTES',44,692,15,C.gold);
 const quests=[`Catch 3 fish  ${Math.min(3,s.count)}/3`,`Land a 2 kg fish  ${s.best>=2?'✓':'○'}`,`Find the Moon Koi  ${s.log.moon?'✓':'○'}`];quests.forEach((q,i)=>{text(c,q,205+i*292,692,18,i===0&&s.count>=3||i===1&&s.best>=2||i===2&&s.log.moon?C.mint:C.cream);});
 text(c,'H  Field guide',1229,692,15,C.muted,'sans-serif','right');
}
