import { clamp, W, H, SPOTS } from './config.js';
import { beginCharge, releaseCast, hook } from './casting.js';
import { buy, finishTurn, notify } from './state.js';
import { sound } from './audio.js';
export function bindInput(canvas,getState,restart,redraw){
 let space=false,pointer=false;
 const point=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};};
 function act(s,action){
  if(action==='help')s.help=!s.help;
  else if(action==='mute')s.muted=!s.muted;
  else if(action==='log'||action==='shop')s.panel=s.panel===action?null:action;
  else if(action==='close'){s.panel=null;s.help=false;}
  else if(action==='continue')finishTurn(s);
  else if(action==='restart')restart();
  else if(action.startsWith('buy:')){buy(s,action.slice(4));sound(s,'buy');}
  else if(action.startsWith('spot:')&&s.phase==='idle'){s.spot=+action.slice(5);notify(s,SPOTS[s.spot].subtitle);}
 }
 function press(s){if(s.help||s.panel)return;if(s.phase==='catch'){finishTurn(s);return;}if(s.phase==='waiting'||s.phase==='bite')hook(s);else beginCharge(s);}
 canvas.addEventListener('pointermove',e=>{const s=getState();if(s.frozen)return;const p=point(e);s.aim={x:clamp(p.x,490,1180),y:clamp(p.y,352,550)};canvas.style.cursor=s.buttons.some(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h)?'pointer':'crosshair';});
 canvas.addEventListener('pointerdown',e=>{const s=getState();if(s.frozen)return;e.preventDefault();canvas.focus();const p=point(e),b=[...s.buttons].reverse().find(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h);if(b){act(s,b.action);redraw();return;}pointer=true;canvas.setPointerCapture(e.pointerId);s.held=true;press(s);});
 const up=()=>{const s=getState();if(s.frozen)return;pointer=false;s.held=space;releaseCast(s);};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 window.addEventListener('keydown',e=>{const s=getState();if(s.frozen)return;const key=e.key.toLowerCase();if([' ','arrowleft','arrowright','arrowup','arrowdown'].includes(key))e.preventDefault();if(e.repeat&&key===' ')return;
  if(key===' '){space=true;s.held=true;press(s);}
  else if(key==='h')act(s,'help');else if(key==='l')act(s,'log');else if(key==='b')act(s,'shop');else if(key==='m')act(s,'mute');else if(key==='escape')act(s,'close');else if(key==='r'&&s.phase==='summary')restart();
  else if(['1','2','3'].includes(key))act(s,`spot:${+key-1}`);
  else if(key.startsWith('arrow')){s.aim.x=clamp(s.aim.x+(key==='arrowleft'?-25:key==='arrowright'?25:0),490,1180);s.aim.y=clamp(s.aim.y+(key==='arrowup'?-12:key==='arrowdown'?12:0),352,550);}
 });
 window.addEventListener('keyup',e=>{if(e.key===' '){space=false;const s=getState();s.held=pointer;if(!s.frozen)releaseCast(s);}});
 window.addEventListener('blur',()=>{space=false;pointer=false;const s=getState();s.held=false;if(!s.frozen)releaseCast(s);});
}
