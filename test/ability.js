// Form 3's ability: switching on, balls, 10 seconds, boost, losing it, saving, and the touch button
const {open}=require('./lib');const ok=(n,v,x)=>{console.log(v?'ok  ':'FAIL',n,x===undefined?'':JSON.stringify(x));if(!v)process.exitCode=1;};
(async()=>{const{b,c,p}=await open({d:2});
const r=await p.evaluate(()=>{QUIET=true;const o={},P=PHYS,st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,ability:0,...i})},tap=G=>{st(G,3,{ability:1});st(G,3)};
 const level=(map,f=3)=>{LEVELS.push({name:'T',rows:20,look:'crystalDay',parts:[{name:'x',width:60,top:20-map.length,hints:[],map}]});loadLevel(LEVELS.length-1);LEVELS.pop();const G=newGame(f);st(G,30);return G};
 const flat=x=>[...Array(14).fill(''),x,'#'.repeat(60)];
 for(const f of[1,2]){const G=level(flat('     P'),f);tap(G);o['form'+f]=[G.hero.pow,G.orbs.length]}
 let G=level(flat('     P')),h=G.hero;st(G,2400);o.waits=[h.form,h.pow];const t1=G.time;tap(G);st(G,20);o.on=[h.pow>9.7,G.orbs.length,h.form];
 tap(G);o.ball=G.orbs.length;st(G,420);st(G,300,{ability:1});o.held=[G.orbs.length,h.pow>1];let shots=0;for(let i=0;i<6;i++){const n=G.orbs.length;tap(G);st(G,15);if(G.orbs.length>n)shots++;}o.burst=shots;
 st(G,200);for(let i=0;i<8;i++)tap(G);o.max=G.orbs.length;
 let t=G.time;while(h.pow>0)st(G,1);o.end=[h.form,+(G.time-t1).toFixed(1)];tap(G);o.after=[h.pow,G.mode];
 // the wiggle: four throws, one after the other
 G=level(flat('     P'));tap(G);st(G,20);tap(G);const fly=()=>{const q=G.orbs[0],ys=[],vx=new Set();for(let i=0;i<120&&G.orbs[0]===q;i++){ys.push(+(q.y-q.line).toFixed(2));vx.add(q.vx);st(G,1)}let turns=0,was=0;for(let i=1;i<ys.length;i++){const now=Math.sign(ys[i]-ys[i-1]);if(now&&now!==was){if(was)turns++;was=now}}return{ys,turns,vx:vx.size,big:Math.max(...ys.map(Math.abs)),span:Math.max(...ys)-Math.min(...ys)}};
 const paths=[fly()];for(let n=0;n<3;n++){st(G,40+n);tap(G);paths.push(fly())}o.wig=paths.map(q=>[q.turns,q.vx,q.big,+q.span.toFixed(1)]);o.wigDiff=new Set(paths.map(q=>q.ys.join())).size;o.wigMax=P.ORB_WIGGLE;
 // boost
 const jump=f=>{const G=level(flat('     P'));if(f){tap(G);st(G,30)}const y=G.hero.y;let m=y;for(let i=0;i<100;i++){st(G,1,{jump:1});m=Math.min(m,G.hero.y)}st(G,60);st(G,80,{r:1});return[+(y-m).toFixed(1),Math.round(G.hero.vx)]};o.plain=jump(0);o.boost=jump(1);
 // hit, fall, win
 G=level(flat('     P'));tap(G);st(G,30);hurt(G,1);o.hit=[G.hero.form,G.hero.pow];G=level(flat('     P'));hurt(G,1);o.hitUnused=[G.hero.form];G=level(flat('     P'));tap(G);st(G,30);G.hero.y=999;st(G,200);o.fall=[G.hero.form,G.hero.pow,G.mode];
 // what balls hit
 for(const[c,k]of[['u','urn'],['m','mask'],['e','jar'],['t','thorn'],['C','crate'],['S','seal']]){G=level(flat('     P      '+c));if(k==='mask'||k==='seal')G.ents.forEach(e=>{if(e.k===k){e.y=e.hy=300-12-(k==='seal'?12:0)}});tap(G);G.hero.safeT=1;st(G,20);tap(G);for(let i=0;i<150;i++)st(G,1);o[k]=G.ents.find(e=>e.k===k).st}
 for(const[c,k]of[['B',4],['$',11],['?',12]]){G=level([...Array(12).fill(''),...Array(2).fill('             '+c),'     P       '+c,'#'.repeat(60)]);const n=()=>G.tiles.reduce((a,t)=>a+(t===k),0),n0=n();tap(G);st(G,20);tap(G);st(G,150);o['tile'+k]=[n0,n(),G.orbs.length]}
 // flying enemies: a ball never turns towards them (standing under one misses), a jump to their height hits
 o.fly=[];for(const up of[40,55])for(const jump of[0,1]){G=level(flat('     P'+' '.repeat(12)+'m'));const e=G.ents.find(q=>q.k==='mask');e.hx=e.x=G.hero.x+110;e.hy=e.y=G.hero.y-up;tap(G);st(G,20);let ys=new Set(),hit=0,shot=0;for(let i=0;i<200;i++){G.hero.safeT=1;const near=Math.abs(G.hero.y+11-(e.y+e.h/2))<5;const go=!shot&&(jump?near:i>5);st(G,1,{jump:jump&&i<40?1:0,ability:go?1:0});if(go)shot=1;if(G.orbs[0])ys.add(G.orbs[0].line);if(e.st!=='walk'){hit=1;break}}o.fly.push([up,jump,hit,ys.size])}
 G=level([...Array(13).fill(''),'                   t','     P      ########','#'.repeat(60)]);tap(G);st(G,20);tap(G);st(G,150);o.step=G.ents.find(e=>e.k==='thorn').st;
 // carrying: the crate stays in hand, Throw still throws it
 G=level(flat('     PC'));h=G.hero;st(G,6,{r:1});st(G,20);st(G,3,{yeet:1});st(G,30);const had=h.held>=0;tap(G);st(G,20);tap(G);o.carry=[had,h.held>=0,G.orbs.length];st(G,3,{yeet:1});o.thrown=h.held<0;
 G=level(flat('     P'));tap(G);st(G,20);G.loot.push({x:G.hero.x,y:G.hero.y,w:16,h:8,vx:0,vy:0,hx:0,hy:0,t:1});st(G,5);o.charm=[G.hero.form,G.hero.pow>9,G.coins];
 loadLevel(0);return o});
ok('forms 1 and 2 have no ability',r.form1.join()==='0,0'&&r.form2.join()==='0,0');ok('waits until used',r.waits.join()==='3,0');ok('first press switches on, throws nothing',r.on.join()==='true,0,3',r.on);
ok('next press throws a ball that wiggles around hand height at a steady speed',r.ball===1&&r.wig.every(q=>q[0]>=4&&q[1]===1&&q[2]<=r.wigMax&&q[3]>=6),r.wig);ok('every throw wiggles differently',r.wigDiff===4,r.wigDiff);ok('at most 3 balls',r.max<=3,r.max);ok('holding throws only one',r.held[0]<=1,r.held);ok('chapter 1: a burst of three, then a wait',r.burst===3,r.burst);
ok('ends after 10 s in form 2',r.end[0]===2&&r.end[1]===10&&r.after.join()==='0,play',r.end);ok('small boost: jump height, speed',r.boost[0]>r.plain[0]&&r.boost[1]>r.plain[1],[r.plain,r.boost]);
ok('hit: form 2, ability gone',r.hit.join()==='2,0'&&r.hitUnused[0]===2);ok('fall: the same',r.fall.join()==='2,0,play',r.fall);
ok('knocks out all four enemies',[r.urn,r.mask,r.jar,r.thorn].join()==='gone,gone,gone,gone',[r.urn,r.mask,r.jar,r.thorn]);ok('leaves crates, seals, bricks and boxes alone',r.crate==='idle'&&r.seal!=='lit'&&[r.tile4,r.tile11,r.tile12].every(q=>q[0]>0&&q[0]===q[1]&&!q[2]),[r.crate,r.seal,r.tile4,r.tile11,r.tile12]);
ok('a ball never bends: standing misses a flying enemy, jumping to its height hits it',r.fly.every(q=>q[2]===q[1]&&q[3]===1),r.fly);ok('a step in the ground does not stop it',r.step==='gone',r.step);ok('works while carrying',r.carry.join()==='true,true,1'&&r.thrown,r.carry);ok('a mask charm meanwhile gives coins',r.charm.join()==='3,true,10',r.charm);
// real touches
const cdp=await c.newCDPSession(p),send=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts}),f=n=>p.evaluate(n=>__f(n),n);
const pos=k=>p.evaluate(k=>{const q=buttons()[k];return{x:q.x*view.scale+view.left,y:q.y*view.scale+view.top}},k),S=()=>p.evaluate(()=>({pow:game.hero.pow,orbs:game.orbs.length,form:game.hero.form,vy:game.hero.vy,yeet:input.yeet,jump:input.jump,abi:input.ability,slam:game.hero.slam}));
await p.evaluate(()=>{QUIET=false;begin(0);game.hero.form=2;__f(30)});await p.screenshot({path:'/tmp/a0.png'});const A=await pos('ability'),J=await pos('jump'),R=await pos('right');
await send('touchStart',[{...J,id:1}]);await f(3);await p.evaluate(()=>{setForm(game,3)});await send('touchMove',[{...A,id:1}]);await f(3);let s=await S();ok('a thumb sliding over it does not waste it',s.pow===0&&s.jump,s);await send('touchEnd',[]);await f(50);
await p.screenshot({path:'/tmp/a1.png'});await send('touchStart',[{...R,id:1}]);await send('touchStart',[{...R,id:1},{...A,id:2}]);await f(1);await send('touchEnd',[{...A,id:2}]);await f(10);s=await S();ok('tap while running switches it on',s.pow>9&&s.orbs===0,s);
await send('touchStart',[{...R,id:1},{...A,id:2}]);await f(1);await send('touchEnd',[{...A,id:2}]);await f(12);s=await S();ok('next tap throws',s.orbs===1,s);
await send('touchStart',[{...R,id:1},{...J,id:3}]);await f(6);await send('touchStart',[{...R,id:1},{...J,id:3},{...A,id:2}]);await f(2);s=await S();ok('move, jump and throw a ball with three fingers',s.orbs===2&&s.vy<0&&s.abi,s);await p.screenshot({path:'/tmp/a2.png'});
await p.evaluate(()=>{game.hero.pow=.02});await f(4);await send('touchMove',[{...R,id:1},{...J,id:3},{x:A.x+3,y:A.y+2,id:2}]);await f(2);s=await S();ok('a finger left there when it ends presses nothing else',s.form===2&&!s.yeet,s);await send('touchEnd',[]);
await p.evaluate(()=>{begin(0);game.hero.form=3;const g=game.ents.find(e=>e.k==='gate');game.lit[g.part]=-9;useAbility(game);game.hero.x=g.x+19;game.hero.y=g.y+g.h-24;__f(200)});ok('finishing with it on: next level begins in form 2',await p.evaluate(()=>game.mode==='win'&&startForm(1)===2));
await p.evaluate(()=>{begin(0);game.hero.form=3;const g=game.ents.find(e=>e.k==='gate');game.lit[g.part]=-9;game.hero.x=g.x+19;game.hero.y=g.y+g.h-24;__f(200);choose('next');__f(10)});ok('finishing without using it keeps it for the next level',await p.evaluate(()=>levelNo===1&&game.hero.form===3&&game.hero.pow===0));
ok('no errors',!p.errs.length,p.errs);await b.close()})()
