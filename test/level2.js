
// Emberjar, shield, doors, drum
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(JSON.stringify(await p.evaluate(()=>{QUIET=true;loadLevel(1);const o={},st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})},px=n=>LEVEL.parts.slice(0,n).reduce((a,q)=>a+q.width,0)*16;
let G=newGame(),h=G.hero,j=G.ents.find(e=>e.k==='jar');h.x=j.x-90;h.y=11*16-24;const y0=h.y;st(G,1200);o.jarHits=[h.form,G.mode];
G=newGame();h=G.hero;j=G.ents.find(e=>e.k==='jar');h.x=j.x;h.y=j.y-50;st(G,50);o.bop=j.st;st(G,40);st(G,3,{yeet:1});o.held=h.held===j.id;st(G,20);st(G,3,{yeet:1});st(G,200);o.after=j.st;
G=newGame();h=G.hero;const d=BASE.doors[1];const pl=G.ents.find(e=>e.k==='plate');h.x=pl.x+18;h.y=pl.y-30;st(G,60);o.doorOpen=G.door[1];h.x=d.x+3;h.y=d.y+d.h-24;st(G,300);o.standingInDoor=[G.door[1],h.x-d.x];h.x-=60;st(G,200);o.closed=G.door[1];
G=newGame();h=G.hero;const dr=G.ents.find(e=>e.k==='drum');h.x=dr.x-20;h.y=dr.y-14;st(G,20);const base=h.y;let m=base;for(let i=0;i<150;i++){st(G,1,{r:i<30});m=Math.min(m,h.y)}o.drumHeight=base-m;
// carry a crate through a volley
G=newGame();h=G.hero;j=G.ents.find(e=>e.k==='jar');const c=G.ents.filter(e=>e.k==='crate').find(e=>e.x>px(2));h.x=c.x-14;h.y=11*16-24;h.dir=1;st(G,10);st(G,3,{yeet:1});o.shieldHeld=h.held===c.id;h.x=j.x-80;st(G,900);o.shield=[h.form,h.held===c.id];
return o})),p.errs);await b.close()})()
