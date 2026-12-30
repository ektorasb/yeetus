// Whole level in one picture per 100 tiles, half size, with a grid of 10 tiles. args: LEVEL [BEATS the machines have run] -> /tmp/map0.png ...
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open({d:1});
const n=await p.evaluate(([L,m])=>{__f(2);QUIET=true;begin(L);ui.touch=false;hintT=0;plain=true;later=[];game.m=m*BEAT;const g0=g,vw=VW;for(let i=0;i<3;i++)stepGame(game,{});window.strips=[];
 for(let k=0;k*100<LW;k++){const w=Math.min(100,LW-k*100)*A,h=LH*A,big=mk(w,h),bx=big.getContext('2d');VW=w;for(let y=0;y<h;y+=240){const cut=mk(w,VH);g=cut.getContext('2d');g.fillStyle=LOOK.sky[3];g.fillRect(0,0,w,VH);cam.x=k*100*T;cam.y=y/Z;drawWorld(game);bx.drawImage(cut,0,0,w,240,0,y,w,240);}
  const o=mk(w/2,h/2),x=o.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(big,0,0,w/2,h/2);x.font='10px sans-serif';for(let i=0;i<100;i+=10){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(i*A/2,0,1,h/2);x.fillStyle='#000';x.fillText(k*100+i,i*A/2+2,10);}for(let j=0;j<LH;j+=5){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,j*A/2,w/2,1);x.fillStyle='#000';x.fillText(j,2,j*A/2+10);}strips.push(o.toDataURL());}
 g=g0;VW=vw;return strips.length},[+process.argv[2]||0,+process.argv[3]||0]);
for(let i=0;i<n;i++)fs.writeFileSync(`/tmp/map${i}.png`,Buffer.from((await p.evaluate(i=>strips[i],i)).split(',')[1],'base64'));
console.log(n,p.errs);await b.close()})()
