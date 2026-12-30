// Captain Skarl's rules. Expect: hopeless [] (every attack can be avoided from everywhere), retry back at the fire with a full bar
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(JSON.stringify(await p.evaluate(()=>{QUIET=true;const o={},st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};PHYS.BOSS_RETRY=true;loadLevel(7);const A=BASE.arena,fire=BASE.ents.find(e=>e.k==='fire'&&e.part===A.part);
 const atFire=form=>{const G=newGame(form);G.hero.x=fire.x+3;G.hero.y=A.floor-24;st(G,20);return G},enter=G=>{let n=0;while(G.mode==='play'&&!G.boss.shut&&n++<2000)st(G,1,{r:1});return G},ready=form=>{const G=enter(atFire(form));endTalk(G);return G};
 let G=enter(atFire(1)),n=0;while(G.mode==='talk'&&n<9000){st(G,1);n++}o.intro={sec:+(n/120).toFixed(1),then:G.mode,st:G.boss.st};
 G=ready(1);G.boss.phase=2;G.boss.hp=4;st(G,300);const vents=G.tiles.filter((t,i)=>t!==BASE.tiles[i]).length;hurt(G,1);st(G,200);o.retry={vents,mode:G.mode,at:Math.round(G.hero.x-fire.x),hp:G.boss.hp,st:G.boss.st,ventsLeft:G.tiles.filter((t,i)=>t!==BASE.tiles[i]).length,kegs:G.ents.filter(e=>e.keg&&e.st!=='gone').length};
 enter(G);o.retry.talk=G.mode;st(G,240);o.retry.awake=G.boss.st;
 // a hit in each phase, and what must not count
 const set=(ph,s)=>{const G=ready(3);G.boss.phase=ph;G.boss.hp=golemLeft(ph-1);G.boss.st=s;G.boss.t=0;G.boss.y=A.floor;return G},land=G=>{const q=golemBoxes(G.boss).head;Object.assign(G.hero,{x:q.x+9,y:q.y-60,vx:0,vy:0,ground:false});const hp=G.boss.hp;st(G,60);return hp-G.boss.hp},
  keg=G=>{const e=G.ents.find(e=>e.keg);Object.assign(e,{x:G.boss.x-60,y:A.floor-40,vx:250,vy:-40,st:'thrown',t:0,fuse:3});const hp=G.boss.hp;st(G,60);return hp-G.boss.hp};
 o.hits={keg1:keg(set(1,'idle')),land1:land(set(1,'idle')),keg3:keg(set(3,'idle')),keg3stuck:keg(set(3,'dizzy')),land3:land(set(3,'idle')),land3stuck:land(set(3,'dizzy'))};
 // a burning keg in the hands hurts
 G=ready(2);{const e=G.ents.find(e=>e.keg);Object.assign(e,{x:G.hero.x,y:G.hero.y,st:'held',t:0,fuse:.2});G.hero.held=e.id;st(G,60);o.heldKeg={form:G.hero.form,held:G.hero.held,st:e.st}}
 // energy balls, six presses a second
 G=ready(3);G.boss.st='dizzy';G.hero.x=G.boss.x-90;G.hero.dir=1;n=0;const h0=G.boss.hp;st(G,2,{ability:1});while(G.boss.hp>h0-1&&n<1200){G.boss.t=0;G.hero.safeT=1;st(G,1,{ability:n%20<6});n++}o.orbs={sec:+(n/120).toFixed(2),hp:G.boss.hp};
 const bad=[],r=rng(4);let cases=0;
 for(const[ph,at]of[[1,'toss'],[1,'shoot'],[1,'charge'],[2,'fly'],[3,'toss'],[3,'shoot'],[3,'charge']])for(const gale of ph===3?[0,1,-1]:[0])for(const gx of[A.x0+40,A.x,A.x1-40])for(let x=A.x0+12;x<A.x1-8;x+=30){
  if(ph!==2&&Math.abs(x-gx)<50)continue;const Q=ready(1),b=Q.boss;b.phase=ph;b.hp=golemLeft(ph-1);b.x=gx;Q.hero.x=x-5;b.st='idle';b.dir=Math.sign(x-gx)||1;st(Q,30);if(Q.mode!=='play')continue;
  if(ph===2){b.st='fly';b.y=A.floor-PHYS.BOAT_HIGH;b.fly=gx<A.x?-1.5:gx>A.x?1.5:0;b.next=.2;setVents(Q,true)}else{b.st=at;b.t=0;b.n=1}if(gale){b.side=gale;b.galeT=PHYS.GALE_REST+PHYS.GALE_WARN}cases++;let ok=false;
  for(let k=0;k<260&&!ok;k++){const S=structuredClone(Q);let q=0,safe=true;while(q<330&&safe){const z=r(),i={l:z<.42,r:z>.58,jump:r()<.45},m=8+(r()*34|0);for(let j=0;j<m&&safe;j++,q++){st(S,1,i);if(S.mode!=='play')safe=false}}ok=safe}
  if(!ok)bad.push([at+ph,gale,Math.round(gx-A.x0),Math.round(x-A.x0)]);}
 o.cases=cases;o.hopeless=bad;return o})),p.errs);await b.close()})()
