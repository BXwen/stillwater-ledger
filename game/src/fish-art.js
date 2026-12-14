// Each species has its own outline, fins, and markings, including in the water.
export function drawFish(c,fish,x,y,size=100,angle=0,shadow=false){
 if(!fish)return;c.save();c.translate(x,y);c.rotate(angle);c.scale(size/200,size/200);
 const long=['long','sturgeon'].includes(fish.shape),eel=fish.shape==='eel',h=fish.shape==='round'?54:long?30:40;
 const body=shadow?'#183f46':fish.color,accent=shadow?'#37635e':fish.accent;
 c.lineJoin='round';c.lineCap='round';c.lineWidth=3;c.strokeStyle=shadow?'#143d43':'#32574e';
 // The forked tail and individual dorsal profiles make even the shadows legible.
 c.fillStyle=accent;c.beginPath();c.moveTo(-66,-6);c.quadraticCurveTo(-86,-18,-114,-43);c.lineTo(-105,-5);c.lineTo(-115,36);c.quadraticCurveTo(-86,24,-65,8);c.closePath();c.fill();c.stroke();
 c.beginPath();c.moveTo(-40,-h*.6);
 if(fish.id==='perch'||fish.id==='bass') {for(let i=0;i<7;i++){c.lineTo(-40+i*14,-h-22-(i%2)*9);c.lineTo(-32+i*14,-h*.8);}}
 else if(fish.id==='sturgeon'){c.lineTo(-15,-h-26);c.lineTo(23,-h*.8);}
 else {c.quadraticCurveTo(-7,-h-38,35,-h*.65);}
 c.closePath();c.fill();c.stroke();
 c.beginPath();c.moveTo(-24,h*.6);c.quadraticCurveTo(-10,h+31,14,h+19);c.lineTo(29,h*.6);c.fill();c.stroke();
 c.fillStyle=body;c.beginPath();
 if(eel){c.moveTo(91,-10);c.bezierCurveTo(40,-47,-12,37,-69,-3);c.bezierCurveTo(-101,-20,-126,-6,-125,7);c.bezierCurveTo(-81,2,-70,53,-22,33);c.bezierCurveTo(25,13,53,37,91,11);}
 else if(fish.shape==='sturgeon'){c.moveTo(103,0);c.lineTo(66,-16);c.bezierCurveTo(14,-49,-44,-29,-74,-8);c.lineTo(-74,8);c.bezierCurveTo(-25,32,22,35,65,15);c.closePath();}
 else {c.moveTo(91,0);c.bezierCurveTo(77,-h,5,-h*1.42,-56,-h*.56);c.quadraticCurveTo(-76,-h*.2,-72,0);c.quadraticCurveTo(-76,h*.2,-56,h*.56);c.bezierCurveTo(3,h*1.35,77,h,91,0);}
 c.closePath();c.fill();c.stroke();
 c.save();c.clip();
 if(!shadow){const g=c.createLinearGradient(0,-h,0,h);g.addColorStop(0,'#ffffff35');g.addColorStop(.48,'#ffffff00');g.addColorStop(1,'#ffffff88');c.fillStyle=g;c.fillRect(-140,-70,260,140);}
 c.fillStyle=accent;c.strokeStyle=accent;
 switch(fish.pattern){
 case 'rainbow':c.lineWidth=16;c.beginPath();c.moveTo(-72,3);c.quadraticCurveTo(0,-10,85,1);c.stroke();c.fillStyle=shadow?accent:'#30594e';for(let i=0;i<30;i++){const px=-57+(i*31)%134,py=-27+(i*17)%52;c.beginPath();c.arc(px,py,1.9,0,7);c.fill();}break;
 case 'bars':for(let i=0;i<6;i++){c.beginPath();c.moveTo(-55+i*23,-50);c.lineTo(-45+i*23,9+i%2*11);c.lineTo(-33+i*23,-50);c.fill();}break;
 case 'stripe':c.lineWidth=12;c.beginPath();c.moveTo(-80,1);c.lineTo(90,0);c.stroke();break;
 case 'patches':for(let i=0;i<5;i++){c.beginPath();c.ellipse(-52+i*31,Math.sin(i*3)*24,17,23,.7,0,7);c.fill();}break;
 case 'moon':c.beginPath();c.arc(19,-15,24,0,7);c.fill();c.fillStyle=body;c.beginPath();c.arc(29,-23,22,0,7);c.fill();break;
 case 'lightning':c.lineWidth=4;c.beginPath();c.moveTo(-100,9);for(let i=0;i<9;i++)c.lineTo(-80+i*20,i%2?12:-9);c.stroke();break;
 case 'armor':for(let i=0;i<7;i++){c.beginPath();c.moveTo(-58+i*19,-2);c.lineTo(-49+i*19,-15);c.lineTo(-40+i*19,-2);c.lineTo(-49+i*19,9);c.closePath();c.fill();}break;
 case 'scales':c.lineWidth=1.5;for(let row=0;row<5;row++)for(let j=0;j<9;j++){c.beginPath();c.arc(-67+j*17+(row%2)*8,-37+row*18,10,0,Math.PI);c.stroke();}break;
 case 'spots':for(let i=0;i<17;i++){c.beginPath();c.ellipse(-60+(i*33)%133,-20+(i*21)%41,5,2.5,-.4,0,7);c.fill();}break;
 case 'gill':c.fillStyle=shadow?accent:'#234d6d';c.beginPath();c.ellipse(38,1,13,23,.2,0,7);c.fill();break;
 }
 c.restore();
 // Gill plate, pectoral fin, eye, and the catfish's barbels.
 c.strokeStyle=shadow?'#285451':'#4b695a';c.lineWidth=2;c.beginPath();c.moveTo(49,-h*.65);c.quadraticCurveTo(23,0,49,h*.67);c.stroke();
 c.fillStyle=accent;c.beginPath();c.moveTo(27,5);c.quadraticCurveTo(-13,9,-7,33);c.quadraticCurveTo(20,29,27,5);c.fill();c.stroke();
 if(!shadow){c.fillStyle='#f9efcd';c.beginPath();c.arc(66,-10,8,0,7);c.fill();c.fillStyle='#17373b';c.beginPath();c.arc(68,-10,4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(69,-12,1.5,0,7);c.fill();}
 if(fish.pattern==='whiskers'){c.strokeStyle=accent;c.lineWidth=2;for(const sign of [-1,1]){c.beginPath();c.moveTo(81,6);c.quadraticCurveTo(111,sign*24,122,sign*38);c.stroke();c.beginPath();c.moveTo(70,12);c.quadraticCurveTo(90,39*sign,105,38*sign);c.stroke();}}
 c.restore();
}
