// Kite rules. Expect: fromAbove hurt 0 and missed 0 (coming down on a kite always knocks it out, whatever it is doing), calm hurt 0, standing hurt > 0
const {open}=require('./lib');(async()=>{const{b,p}=await open({d:3});
console.log(JSON.stringify(await p.evaluate(()=>{QUIET=true;loadLevel(6);const o={},tick=(S,i={})=>stepGame(S,i);const K=BASE.ents.filter(e=>e.k==='kite')[0];
 const set=(act,u)=>{const G=newGame(2),e=G.ents[K.id],h=G.hero;h.x=e.x;h.y=e.y-200;for(const q of G.ents)if(q.foe&&q!==e)q.st='gone',q.t=-1e9;e.act=act;e.t=act===2?u*PHYS.SWOOP_TIME:u;e.sx=e.x;e.sy=e.y;e.tx=e.x+60;e.ty=e.y+90;return{G,e,h}};
 const cases=[[0,0],[0,3],[1,.1],[1,.6],[3,.1],...[.02,.1,.2,.3,.4,.5,.58,.65,.8,.95].map(u=>[2,u])];
 const r={n:0,hurt:0,missed:0,bad:[]};
 for(const[act,u]of cases)for(const vy of[-100,0,42,150,300])for(const jump of[0,1])for(let dx=-12;dx<=14;dx+=2)for(const gap of[1,10,24]){const{G,e,h}=set(act,u);tick(G);h.x=e.x+dx;h.y=e.y-24-6-gap;h.vy=vy;h.vx=0;h.ground=false;h.coyote=0;h.pj=true;
  let k=0,over=false;while(k++<150&&e.st==='walk'&&h.form===2&&h.y+24<e.y+40){over=Math.abs(h.x+5-e.x-8)<11;tick(G,{jump})}r.n++;
  if(h.form<2){r.hurt++;r.bad.push(['hurt',act,u,vy,dx,gap,jump])}else if(e.st==='walk'&&over&&h.y+24>=e.y+14&&k<150){r.missed++;r.bad.push(['missed',act,u,vy,dx,gap,jump])}}
 r.bad=r.bad.slice(0,8);o.fromAbove=r;
 // touching a calm or shaking kite from below or from the side does nothing
 let c=0,n=0;for(const[act,u]of[[0,0],[1,.1],[3,.1],[2,.65],[2,.8]])for(let dx=-20;dx<=20;dx+=4)for(const dy of[-10,0,10,16])for(const vy of[-200,0]){const{G,e,h}=set(act,u);tick(G);h.x=e.x+dx;h.y=e.y+dy;h.vy=vy;h.ground=false;n++;for(let i=0;i<40;i++)tick(G,{r:dx<0,l:dx>0});if(h.form<2)c++}o.calm={n,hurt:c};
 // standing still under it does hurt, in time
 {const G=newGame(2),h=G.hero,e=G.ents[K.id];h.x=e.x-40;let y=(e.y/16|0)+1;while(!isSolid(BASE.tiles[y*LW+(h.x/16|0)]))y++;h.y=y*16-24;let t0=0,warn=0;for(let i=0;i<1200&&h.form===2;i++){tick(G);if(e.act===1&&!warn)warn=G.t}o.standing={hurt:h.form<2,secondsAfterWarning:+(G.t-warn).toFixed(2)}}
 return o})),p.errs);
await p.evaluate(()=>{QUIET=false;__f(3);best.fill(50);begin(6);ui.touch=true;const es=game.ents.filter(e=>e.k==='kite'),e=es[0],h=game.hero;for(const q of game.ents)if(q.foe&&!es.includes(q))q.st='gone',q.t=-1e9;h.x=e.x-70;h.y=e.y+30;__f(30);window.K=e;window.K2=es[1];});
const s=async(f,name)=>{await p.evaluate(f);await p.screenshot({path:`/tmp/kite-${name}.png`})};
await s(()=>{K.act=0;K.t=-9;__f(20)},'calm');await s(()=>{K.act=1;K.t=.2;K.tx=K.x-60;K.ty=K.y+50;__f(10)},'warn');await s(()=>{K.act=2;K.t=.3;K.sx=K.x;K.sy=K.y;K.tx=K.x-60;K.ty=K.y+50;__f(6)},'bite');await s(()=>{K.act=0;K.st='stun';K.t=0;__f(2)},'dazed');
console.log(p.errs);await b.close()})()
