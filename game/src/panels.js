import { COLORS as C, GEAR, glass, text, roundRect } from './config.js';
import { SPECIES, rarityName } from './species.js';
import { drawFish } from './fish-art.js';
import { button } from './hud.js';
export function drawPanels(c,s){
 if(s.phase==='catch'&&s.catch)drawCatch(c,s);
 if(s.panel==='log'||s.panel==='shop'||s.panel==='ledger')drawLedger(c,s);
 if(s.phase==='summary')drawSummary(c,s);
 if(s.help)drawHelp(c,s);
}
function drawCatch(c,s){
 const a=s.catch;
 glass(c,657,185,572,459,true);text(c,'A MOMENT WORTH KEEPING',687,222,16,'#637766');
 if(a.isBest){roundRect(c,1038,204,168,31,8,'#b8673d');text(c,'✦  NEW BEST',1122,226,18,'#fff0cc','sans-serif','center');}
 // The warm medallion gives pale fish a strong edge at contact-sheet size.
 const g=c.createRadialGradient(940,342,4,940,342,208);g.addColorStop(0,'#f6d88b');g.addColorStop(1,'#f6d88b00');c.fillStyle=g;c.fillRect(706,237,490,214);
 drawFish(c,a.fish,946,315,320,-.07);
 text(c,a.fish.name.toUpperCase(),943,480,35,C.ink,'Georgia','center');text(c,`${'★'.repeat(a.fish.rarity)}  ${rarityName(a.fish.rarity)}`,943,505,20,'#a57129','sans-serif','center');
 text(c,`${a.weight.toFixed(1)} kg`,705,543,43,C.ink,'Georgia');text(c,`${a.length} cm`,895,543,27,'#6b7a69','Georgia');text(c,`+${a.coins}`,1178,543,40,'#a36a24','Georgia','right');text(c,'COINS',1178,565,14,'#7b8268','sans-serif','right');
 c.strokeStyle='#435b4d30';c.beginPath();c.moveTo(690,577);c.lineTo(1196,577);c.stroke();
 text(c,'Recorded. Treasured. A fine catch.',690,612,18,'#5f7467');button(c,s,1062,588,139,39,'Keep fishing →','continue',true);
}
function drawLedger(c,s){
 const both=s.panel==='ledger';
 // Both panels share the same components whether opened separately or in the dusk shot.
 if(s.panel==='log'||both){
  const x=both?34:160,w=both?740:840;glass(c,x,191,w,451);text(c,'THE DAY’S LEDGER',x+24,229,29,C.cream,'Georgia');text(c,`${Object.keys(s.log).length} / 12 discovered`,x+w-24,228,18,C.mint,'sans-serif','right');
  const cellW=(w-58)/4,cellH=103;
  SPECIES.forEach((f,i)=>{const xx=x+23+(i%4)*(cellW+4),yy=248+Math.floor(i/4)*cellH,record=s.log[f.id];roundRect(c,xx,yy,cellW,96,12,record?'#a4c9aa16':'#0828305c');c.save();if(!record)c.globalAlpha=.55;drawFish(c,f,xx+cellW/2,yy+25,74,0,!record);c.restore();text(c,f.name,xx+cellW/2,yy+71,17,record?C.cream:'#8aa59d','sans-serif','center');text(c,record?`${record.best.toFixed(1)} kg · ${record.count} caught`:'Undiscovered',xx+cellW/2,yy+90,14,record?C.gold:'#758f88','sans-serif','center');});
  text(c,'DAY EARNINGS',x+25,612,17,C.muted);text(c,`${s.earnings.toLocaleString('en-US')} coins`,x+w-27,614,31,C.gold,'Georgia','right');
 }
 if(s.panel==='shop'||both){
  const x=both?791:710,w=both?455:520;glass(c,x,191,w,451);text(c,'THE TACKLE SHOP',x+23,229,28,C.cream,'Georgia');
  GEAR.forEach((g,i)=>{const y=249+i*80,level=s.gear[g.key],price=g.base*(level+1);roundRect(c,x+17,y,w-34,73,13,'#d6e6b50b');text(c,g.name,x+31,y+27,22);text(c,`Lv ${level}/3 · ${g.detail}`,x+31,y+53,15,C.muted);button(c,s,x+w-121,y+15,90,42,level>=3?'MAX':`${price} ¢`,`buy:${g.key}`,level<3&&s.coins>=price);});
  text(c,'Small upgrades. Bigger stories.',x+25,612,18,C.gold);
 }
 if(!s.frozen)button(c,s,1122,127,111,40,'Close ×','close');
}
function drawHelp(c,s){
 c.fillStyle='#0b2537ad';c.fillRect(0,0,1280,720);glass(c,260,131,760,499,true);text(c,'Welcome to Stillwater',640,183,40,C.ink,'Georgia','center');text(c,'A quiet lake. A line to follow.',640,215,21,'#637967','Georgia','center');
 const lines=[['01  FIND YOUR WATER','Mouse or arrows to aim. 1 / 2 / 3 changes spot.'],['02  CAST & LISTEN','Hold SPACE or mouse, release. Press when the float dips.'],['03  READ THE FIGHT','Hold to reel. Release to ease. Keep tension in green.'],['04  KEEP A LEDGER','L opens your log. B buys gear. M toggles sound.']];
 lines.forEach(([a,b],i)=>{text(c,a,300,263+i*69,17,'#a1783d');text(c,b,300,292+i*69,20,C.ink);});
 text(c,'Fish change with the light. Explore until 22:00.',640,557,19,'#637967','sans-serif','center');button(c,s,510,579,260,36,'H  Return to the lake','help',true);
}
function drawSummary(c,s){
 c.fillStyle='#0b25377a';c.fillRect(0,0,1280,720);glass(c,330,173,620,432,true);text(c,'One day. Many stories.',640,231,42,C.ink,'Georgia','center');text(c,'THE LAKE WILL BE HERE TOMORROW',640,268,16,'#7b8669','sans-serif','center');text(c,`${s.count} fish  ·  ${Object.keys(s.log).length} species`,640,334,30,C.ink,'Georgia','center');text(c,`${s.earnings} coins earned`,640,395,40,'#a37229','Georgia','center');text(c,`Best catch: ${s.best.toFixed(1)} kg`,640,440,24,'#657665','sans-serif','center');button(c,s,472,490,336,55,'R  Begin a new day','restart',true);text(c,'Every cast leaves a little memory.',640,578,19,'#7c856a','Georgia','center');
}
