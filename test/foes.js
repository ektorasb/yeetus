// Bop, grab and yeet an Urnling; Thornhead cannot be bopped; falling and losing all feathers
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(JSON.stringify(await p.evaluate(()=>{QUIET=true;const out={};const st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};
let G=newGame(),h=G.hero,u=G.ents.find(e=>e.k==='urn'),t=G.ents.find(e=>e.k==='thorn');
h.x=u.x;h.y=u.y-60;st(G,60);out.bop=[u.st,h.form];st(G,100);st(G,3,{yeet:1});out.grab=[h.held===u.id,u.st];st(G,30);st(G,3,{yeet:1});out.air=u.st;st(G,200);out.after=u.st;
h.x=t.x;h.y=t.y-50;h.vy=0;st(G,45);out.thorn=[t.st,h.form];
G=newGame();h=G.hero;st(G,10);for(let i=0;i<3;i++){h.x=24*16;h.y=300;h.vx=0;st(G,300);out['fall'+i]=[G.mode,h.form,Math.round(h.x/16)]}
return out})),p.errs);await b.close()})()
