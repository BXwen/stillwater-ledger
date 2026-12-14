import { W, H } from './config.js';
import { createState } from './state.js';
import { bindInput } from './input.js';
import { updateCasting } from './casting.js';
import { updateReeling } from './reeling.js';
import { updateEffects, drawEffects } from './effects.js';
import { drawScene } from './scene.js';
import { drawHud } from './hud.js';
import { drawPanels } from './panels.js';
import { composeShot } from './shots.js';

const canvas=document.getElementById('game'),c=canvas.getContext('2d');
const params=new URLSearchParams(location.search),seed=Number(params.get('seed')||1);
let state=createState(seed),last=0,lastStatus='';
canvas.width=W;canvas.height=H;
composeShot(state,params.get('shot'));
document.body.dataset.frozen=String(state.frozen);
function draw(){c.clearRect(0,0,W,H);drawScene(c,state);drawEffects(c,state);drawHud(c,state);drawPanels(c,state);const status=`${state.phase}. ${state.count} fish landed. ${state.coins} coins. ${state.message}`;if(status!==lastStatus){document.getElementById('status').textContent=status;lastStatus=status;}}
function restart(){state=createState(seed);last=0;draw();}
bindInput(canvas,()=>state,restart,draw);
function frame(now){
 const dt=last?Math.min((now-last)/1000,.04):0;last=now;
 if(!state.help&&!state.panel&&state.phase!=='summary'){
  state.time+=dt;state.phaseTime+=dt;state.messageTime=Math.max(0,state.messageTime-dt);updateCasting(state,dt);updateReeling(state,dt);updateEffects(state,dt);
 }
 draw();requestAnimationFrame(frame);
}
draw();if(!state.frozen)requestAnimationFrame(frame);
