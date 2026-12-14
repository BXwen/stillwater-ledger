import { clamp, SPOTS } from './config.js';
import { chooseFish } from './species.js';
import { setPhase, advanceDay, notify, finishTurn } from './state.js';
import { burst, ripple } from './effects.js';
import { sound } from './audio.js';
export function beginCharge(s){if(s.phase!=='idle'||s.panel||s.help)return;s.power=.08;setPhase(s,'charging');sound(s,'cast');}
export function releaseCast(s){
 if(s.phase!=='charging')return;
 s.castPower=s.power;const reach=(.36+s.power*.64)*(1+s.gear.rod*.18);
 s.castStart={x:422,y:382};s.castTarget={x:clamp(422+(s.aim.x-422)*reach,500,1170),y:clamp(s.aim.y,352,556)};
 s.depth=+(SPOTS[s.spot].depth*(.65+s.power*.45)).toFixed(1);s.fish=chooseFish(s);advanceDay(s);s.biteAt=2.8+s.random()*3.5;s.biteWindow=1.05+s.gear.bait*.08;setPhase(s,'casting');
}
export function hook(s){
 if(s.phase==='waiting')return miss(s,'Too soon. Wait for the bobber to dip.');
 if(s.phase!=='bite')return;
 s.tension=.43;s.stamina=1;s.strain=0;s.surge=0;setPhase(s,'fight');burst(s,s.bobber.x,s.bobber.y);sound(s,'hook');notify(s,'Fish on! Hold to reel · release to ease.',3);
}
export function miss(s,message){burst(s,s.bobber.x,s.bobber.y,'water',8);notify(s,message);sound(s,'miss');finishTurn(s);}
export function updateCasting(s,dt){
 if(s.phase==='charging')s.power=clamp(s.power+dt*.55,0,1);
 if(s.phase==='casting'){
  const t=clamp(s.phaseTime/.9,0,1);s.bobber={x:s.castStart.x+(s.castTarget.x-s.castStart.x)*t,y:s.castStart.y+(s.castTarget.y-s.castStart.y)*t-Math.sin(t*Math.PI)*180};
  if(t>=1){setPhase(s,'waiting');ripple(s,s.bobber.x,s.bobber.y);burst(s,s.bobber.x,s.bobber.y);sound(s,'splash');notify(s,'Watch the float. Let the lake come to you.');}
 }
 if(s.phase==='waiting'&&s.phaseTime>=s.biteAt){setPhase(s,'bite');ripple(s,s.bobber.x,s.bobber.y,22);sound(s,'bite');notify(s,'BITE! Press SPACE to hook!',1.2);}
 if(s.phase==='bite'&&s.phaseTime>s.biteWindow)miss(s,'A moment too late. The fish slipped away.');
 if(['waiting','bite'].includes(s.phase)&&Math.floor(s.phaseTime*3)!==Math.floor((s.phaseTime-dt)*3))ripple(s,s.bobber.x,s.bobber.y,8);
}
