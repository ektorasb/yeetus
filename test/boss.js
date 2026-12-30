// The golem's rules. Expect: hopeless [] (every attack can be avoided from everywhere), retry back at the fire with a full bar, lostBefore at the start
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(JSON.stringify(await p.evaluate(()=>{QUIET=true;const o={},st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};PHYS.BOSS_RETRY=true;loadLevel(3);const A=BASE.arena,fire=BASE.ents.find(e=>e.k==='fire'&&e.part===A.part);
 const atFire=form=>{const G=newGame(form);G.hero.x=fire.x+3;G.hero.y=A.floor-24;st(G,20);return G},enter=G=>{let n=0;while(G.mode==='play'&&!G.boss.shut&&n++<2000)st(G,1,{r:1});return G},ready=form=>{const G=enter(atFire(form));endTalk(G);return G};
 // the scene runs by itself; a tap shortens it
 let G=enter(atFire(1)),n=0;while(G.mode==='talk'&&n<9000){st(G,1);n++}o.intro={sec:+(n/120).toFixed(1),then:G.mode,st:G.boss.st};
 G=enter(atFire(1));n=0;while(G.mode==='talk'&&n<9000){st(G,1,{talk:n%40===0});n++}o.introTapped=+(n/120).toFixed(1);
 // losing
 G=ready(1);G.shards=7;st(G,300);G.boss.hp=4;G.boss.phase=2;hurt(G,1);st(G,200);o.retry={mode:G.mode,at:Math.round((G.hero.x-fire.x)),form:G.hero.form,hp:G.boss.hp,st:G.boss.st,door:G.door[A.part],shards:G.shards,time:+G.time.toFixed(1)};
 enter(G);o.retry.talk=G.mode;st(G,240);o.retry.awake=G.boss.st;
 G=ready(2);hurt(G,1);st(G,30);o.form2={mode:G.mode,form:G.hero.form};
 PHYS.BOSS_RETRY=false;G=ready(1);hurt(G,1);st(G,200);o.noRetry=Math.round(G.hero.x-BASE.start.x);PHYS.BOSS_RETRY=true;
 G=newGame(1);G.hero.x=60*16;G.hero.y=33*16-10;st(G,30);hurt(G,1);st(G,200);o.lostBefore=Math.round(G.hero.x-BASE.start.x);
 // energy balls
 G=ready(3);st(G,20);G.hero.x=G.boss.x-90;G.boss.st='dizzy';n=0;while(G.boss.hp>golemLeft(0)-1&&n<40){st(G,20,{ability:1});G.boss.t=0;st(G,20);G.hero.safeT=1;n++}o.orbs={presses:n,hp:G.boss.hp};
 // every attack, from many places: can it be avoided? form 1, 260 random tries each
 const bad=[],r=rng(4);let cases=0;
 for(const[ph,at]of[[1,'slam'],[1,'rain'],[2,'slam'],[2,'charge'],[2,'rain'],[3,'spikes'],[3,'charge'],[3,'slam'],[3,'rain']])for(const gx of[A.l+28,A.x,A.r-28])for(let x=A.x0+8;x<A.x1-8;x+=26){
  if(Math.abs(x-gx)<52)continue;const Q=ready(1);Q.boss.phase=ph;Q.boss.hp=golemLeft(ph-1);Q.boss.x=gx;Q.hero.x=x-5;Q.boss.st='idle';Q.boss.dir=Math.sign(x-gx);st(Q,30);if(Q.mode!=='play')continue;
  Q.boss.st=at==='slam'?'walk':at;Q.boss.t=0;Q.boss.n=1;cases++;let ok=false;
  for(let k=0;k<260&&!ok;k++){const S=structuredClone(Q);let q=0,safe=true;while(q<330&&safe){const z=r(),i={l:z<.42,r:z>.58,jump:r()<.45},m=8+(r()*34|0);for(let j=0;j<m&&safe;j++,q++){st(S,1,i);if(S.mode!=='play')safe=false}}ok=safe}
  if(!ok)bad.push([at+ph,Math.round(gx-A.x0),Math.round(x-A.x0)]);}
 o.cases=cases;o.hopeless=bad;return o})),p.errs);
// on screen: skip with a real tap, win, results, back on the map
const tap=async q=>{const c=await p.evaluate(q=>({x:q.x*view.scale+view.left,y:q.y*view.scale+view.top}),q);await p.touchscreen.tap(c.x,c.y);await p.evaluate(()=>__f(2))};
await p.evaluate(()=>{QUIET=false;__f(3);best[0]=best[1]=best[2]=50;begin(3);const A=BASE.arena,h=game.hero,f=game.ents.find(e=>e.k==='fire'&&e.part===A.part);h.x=f.x+3;h.y=A.floor-24;__f(5);h.x=A.x0+58;held.set(7,{now:'right',jump:false});readInput();__f(60)});
const a1=await p.evaluate(()=>game.mode+':'+game.talk.k);await tap(await p.evaluate(()=>skipAt()));const a2=await p.evaluate(()=>game.mode+':'+game.boss.st);
await p.evaluate(()=>{held.clear();readInput();const b=game.boss;b.phase=3;b.hp=1;b.st='idle';b.t=0;b.inv=0;const h=game.hero,q=golemBoxes(b).head;h.x=q.x+15;h.y=q.y-60;h.vy=0;h.ground=false;__f(30)});const a3=await p.evaluate(()=>game.mode+':'+game.talk.k+' best '+(best[3]>0)+' form '+formOf[3]);
await p.evaluate(()=>{setScreen('pause');__f(2)});await p.screenshot({path:'/tmp/boss-pause.png'});await p.evaluate(()=>{setScreen('play');__f(20)});
await tap(await p.evaluate(()=>skipAt()));await p.evaluate(()=>__f(200));await p.screenshot({path:'/tmp/boss-results.png'});const a4=await p.evaluate(()=>game.mode+' '+Object.keys(menuRows()));
await tap(await p.evaluate(()=>menuRows().next));await p.evaluate(()=>{setScreen('pause');__f(2)});await tap(await p.evaluate(()=>menuRows().levels));const a5=await p.evaluate(()=>screen+' level song '+(SONG===SONGS[4]));await p.screenshot({path:'/tmp/boss-map.png'});
console.log(JSON.stringify([a1,a2,a3,a4,a5]),p.errs);await b.close()})()
