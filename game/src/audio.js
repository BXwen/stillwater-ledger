let context;
export function sound(s,type){
 if(s.muted||s.frozen)return;
 try{context ||= new(window.AudioContext||window.webkitAudioContext)();if(context.state==='suspended')context.resume();
 const notes={cast:[260,130],splash:[140,65],bite:[660,990],hook:[420,800],catch:[523,784],miss:[190,90],buy:[700,1050],reel:[180,220]}[type]||[400,600];
 notes.forEach((freq,i)=>{const o=context.createOscillator(),g=context.createGain(),at=context.currentTime+i*.09;o.type=type==='splash'?'triangle':'sine';o.frequency.setValueAtTime(freq,at);o.frequency.exponentialRampToValueAtTime(freq*.72,at+.22);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.09,at+.01);g.gain.exponentialRampToValueAtTime(.0001,at+.28);o.connect(g);g.connect(context.destination);o.start(at);o.stop(at+.3);});
 }catch{/* Silent fallback when the browser has no audio device. */}
}
