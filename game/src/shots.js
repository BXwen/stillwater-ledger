import { fishById } from './species.js';
import { period } from './config.js';
import { burst, ripple, updateEffects } from './effects.js';
export const SHOT_KEYS=['cover','bite','catch','ledger'];
export function composeShot(s,key){
 if(!SHOT_KEYS.includes(key))return false;
 s.frozen=true;s.shot=key;s.time=12.25;s.count=7;s.coins=680;s.earnings=920;s.best=3.6;s.gear={rod:1,reel:1,bait:1,lantern:1};s.questPaid={three:true,heavy:true};s.castPower=.78;s.depth=3.6;
 for(const [id,best,count] of [['bluegill',.8,2],['perch',1.2,1],['carp',2.6,1],['trout',2.4,1],['bass',2.1,1],['koi',1.7,1]])s.log[id]={best,count};
 if(key==='cover'){
  s.minutes=400;s.phase='fight';s.phaseTime=2.8;s.fish=fishById('trout');s.bobber={x:855,y:437};s.tension=.52;s.stamina=.36;s.strain=.12;s.held=true;s.spot=0;
  burst(s,855,439,'water',40);updateEffects(s,.24);for(let i=0;i<4;i++)ripple(s,855,443,39+i*24);
 }else if(key==='bite'){
  s.minutes=750;s.spot=1;s.phase='bite';s.phaseTime=.35;s.fish=fishById('pike');s.bobber={x:832,y:398};s.depth=4.1;s.castPower=.84;
  for(let i=0;i<5;i++)ripple(s,832,410,19+i*23);
 }else if(key==='catch'){
  s.minutes=1054;s.phase='catch';s.fish=fishById('golden');s.count=8;s.coins=920;s.earnings=1160;s.best=4.8;s.log.golden={count:1,best:4.8};
  s.catch={fish:s.fish,weight:4.8,length:61,coins:240,isBest:true};burst(s,925,357,'gold',90);updateEffects(s,.5);
 }else{
  s.minutes=1208;s.phase='idle';s.panel='ledger';s.count=12;s.coins=780;s.earnings=1640;s.log.golden={best:4.8,count:1};s.log.catfish={best:3.2,count:2};s.log.pike={best:3.1,count:2};s.gear={rod:2,reel:1,bait:1,lantern:2};
 }
 s.period=period(s.minutes);s.messageTime=0;return true;
}
