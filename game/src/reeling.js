import { clamp } from './config.js';
import { settle, notify, finishTurn } from './state.js';
import { burst, ripple } from './effects.js';
import { sound } from './audio.js';
export const safeZone=s=>({low:.30-s.gear.reel*.025,high:.70+s.gear.reel*.035});
export function updateReeling(s,dt){
 if(s.phase!=='fight')return;
 const strength=s.fish.strength,z=safeZone(s);
 s.surge=Math.sin(s.phaseTime*2.1)*Math.sin(s.phaseTime*.7)>.52?1:0;
 s.tension=clamp(s.tension+dt*((s.held?.27:-.24)+s.surge*.15*strength+Math.sin(s.phaseTime*3.2)*.07),.02,1);
 const safe=s.tension>=z.low&&s.tension<=z.high;
 if(safe)s.stamina=Math.max(0,s.stamina-dt*(s.held?.16:.035)/(strength*.85));
 else s.stamina=clamp(s.stamina+dt*.012,0,1);
 s.strain=clamp(s.strain+dt*(s.tension>z.high?(s.tension-z.high)*1.8:s.tension<z.low?.06:-.13),0,1);
 if(Math.floor(s.phaseTime*5)!==Math.floor((s.phaseTime-dt)*5)&&s.held)sound(s,'reel');
 if(Math.floor(s.phaseTime*2)!==Math.floor((s.phaseTime-dt)*2))ripple(s,s.bobber.x,s.bobber.y,22);
 if(s.strain>=1){notify(s,s.tension<z.low?'Slack line. The fish shook the hook.':'The line snapped! Ease off during a surge.',4);sound(s,'miss');burst(s,s.bobber.x,s.bobber.y);finishTurn(s);}
 else if(s.stamina<=0){settle(s,s.fish);burst(s,880,360,'gold',45);sound(s,'catch');}
}
