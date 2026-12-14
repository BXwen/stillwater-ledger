export function ripple(s,x,y,size=12){s.ripples.push({x,y,size,age:0});}
export function burst(s,x,y,kind='water',count=18){for(let i=0;i<count;i++){const a=s.random()*Math.PI*2,speed=40+s.random()*140;s.particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-70,age:0,life:.6+s.random(),kind,size:2+s.random()*4});}}
export function updateEffects(s,dt){for(const r of s.ripples){r.age+=dt;r.size+=dt*32;}s.ripples=s.ripples.filter(r=>r.age<1.8);for(const p of s.particles){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*140;}s.particles=s.particles.filter(p=>p.age<p.life);}
export function drawEffects(c,s){
 for(const r of s.ripples){c.strokeStyle=`rgba(225,255,222,${Math.max(0,.65-r.age*.35)})`;c.lineWidth=2;c.beginPath();c.ellipse(r.x,r.y,r.size,r.size*.25,0,0,7);c.stroke();}
 for(const p of s.particles){c.globalAlpha=Math.max(0,1-p.age/p.life);c.fillStyle=p.kind==='gold'?'#ffe294':'#d8f7e1';c.beginPath();c.ellipse(p.x,p.y,p.size,p.size*(p.kind==='gold'?1:1.8),0,0,7);c.fill();}c.globalAlpha=1;
 if(['DUSK','NIGHT'].includes(s.period))for(let i=0;i<35;i++){const x=(i*113+61)%1250,y=300+(i*73)%350,a=.5+.4*Math.sin(i+s.time*1.3);c.shadowColor='#ffe99b';c.shadowBlur=12;c.fillStyle=`rgba(255,232,145,${a})`;c.beginPath();c.arc(x+Math.sin(s.time+i)*9,y+Math.cos(s.time*.7+i)*7,2,0,7);c.fill();}c.shadowBlur=0;
}
