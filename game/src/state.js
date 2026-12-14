import { period, GEAR } from './config.js';
export function createState(seed=1) {
 let n=seed>>>0;
 return {random:()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;},time:0,minutes:360,period:'DAWN',spot:0,phase:'idle',phaseTime:0,coins:0,earnings:0,count:0,casts:0,log:{},gear:{rod:0,reel:0,bait:0,lantern:0},aim:{x:820,y:410},power:0,castPower:0,depth:0,bobber:{x:800,y:410},fish:null,catch:null,tension:.48,stamina:1,strain:0,held:false,panel:null,help:false,muted:false,message:'The lake is yours. Make the first cast.',messageTime:5,ripples:[],particles:[],frozen:false,shot:null,buttons:[],questPaid:{},best:0,endPending:false};
}
export function notify(s,message,duration=3){s.message=message;s.messageTime=duration;}
export function setPhase(s,phase){s.phase=phase;s.phaseTime=0;}
export function advanceDay(s){s.casts++;s.minutes=Math.min(1320,s.minutes+38);s.period=period(s.minutes);if(s.minutes>=1320)s.endPending=true;}
export function settle(s,fish){
 const weight=Math.round((fish.min+s.random()*(fish.max-fish.min))*10)/10,length=Math.round(19+Math.sqrt(weight)*(fish.shape==='eel'?39:19));
 const coins=Math.round(weight*fish.price*(s.period==='NIGHT'?1+s.gear.lantern*.15:1)),record=s.log[fish.id]||{count:0,best:0},isBest=weight>record.best;
 record.count++;record.best=Math.max(record.best,weight);s.log[fish.id]=record;s.coins+=coins;s.earnings+=coins;s.count++;s.best=Math.max(s.best,weight);s.catch={fish,weight,length,coins,isBest};
 for(const [done,key,reward] of [[s.count>=3,'three',60],[s.best>=2,'heavy',80],[!!s.log.moon,'moon',200]])if(done&&!s.questPaid[key]){s.questPaid[key]=true;s.coins+=reward;s.earnings+=reward;}
 setPhase(s,'catch');
}
export function buy(s,key){const g=GEAR.find(g=>g.key===key),level=s.gear[key],price=g.base*(level+1);if(level>=3)return notify(s,'Already crafted to perfection.');if(s.coins<price)return notify(s,`Need ${price-s.coins} more coins.`);s.coins-=price;s.gear[key]++;notify(s,`${g.name} upgraded to level ${level+1}.`);}
export function finishTurn(s){setPhase(s,s.endPending?'summary':'idle');s.catch=null;s.panel=null;}
