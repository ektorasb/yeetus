// Whole level in one picture, in two or three strips. arg: LEVEL -> /tmp/map0.png ...
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open({d:1});
const n=await p.evaluate(L=>{__f(2);QUIET=true;begin(L);const W=LW*T,H=LH*T;VW=W;window.big=mk(W,H);g=big.getContext('2d');g.fillStyle=LOOK.sky[3];g.fillRect(0,0,W,H);cam.x=cam.y=0;ui.touch=false;hintT=0;drawWorld(game);return Math.ceil(W/1700)},+process.argv[2]||0);
for(let i=0;i<n;i++){const u=await p.evaluate(i=>{const c=mk(1700,LH*T);c.getContext('2d').drawImage(big,-i*1700,0);return c.toDataURL()},i);fs.writeFileSync(`/tmp/map${i}.png`,Buffer.from(u.split(',')[1],'base64'))}
console.log(n,p.errs);await b.close()})()
