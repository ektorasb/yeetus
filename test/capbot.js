// A bot fights Captain Skarl from the fire in front of the deck. args: SEED FORM [PHASE]. Expect "win"; hurt counts how often it was hit
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([seed,form,phase])=>{QUIET=true;PHYS.BOSS_RETRY=true;loadLevel(7);const r=rng(seed),t0=performance.now(),A=BASE.arena;
 let G=newGame(form);const h0=G.hero,fire=G.ents.find(e=>e.k==='fire'&&e.part===A.part);h0.x=fire.x+3;h0.y=A.floor-24;for(let i=0;i<20;i++)stepGame(G,{});
 while(G.mode!=='talk'){stepGame(G,{r:1});if(G.t>20)return{no:1}}endTalk(G);if(phase>1){G.boss.phase=phase;G.boss.hp=golemLeft(phase-1)}
 const seg=()=>{const q=r();return{l:q<.4,r:q>=.4&&q<.8,jump:r()<.5,yeet:r()<.14,n:5+(r()*24|0)}};
 const tick=(S,i)=>{stepGame(S,i);if(S.mode==='play')stepGame(S,i)};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:s.l,r:s.r,jump:s.jump,yeet:s.yeet&&i<3};tick(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(S.mode!=='play')return}};
 const score=S=>{const h=S.hero,b=S.boss;if(S.mode==='talk')return 1e7;let v=-b.hp*1000+h.form*700;if(S.mode==='out')v-=6000;const hx=h.x+5;
  if(b.phase===2){v+=Math.min(170,A.floor-h.y-24)*1.5-Math.min(...ventsOf(A).map(c=>Math.abs(c*16+8-hx)))*(h.y+24<A.floor-112?0:.5);if(h.y+24<A.floor-112)v+=120-Math.abs(hx-b.x)*.6}
  else{const kegs=S.ents.filter(e=>e.keg&&e.st==='idle'&&e.fuse>.5);if(h.held>=0)v+=170-Math.abs(Math.abs(hx-b.x)-75)*.5;else if(kegs.length)v-=Math.min(...kegs.map(e=>Math.abs(e.x+7-hx)))*.4;else v-=60+Math.abs(Math.abs(hx-b.x)-110)*.2;if(b.phase===3&&b.st==='dizzy')v-=Math.abs(hx-b.x)*.5}
  return v};
 let rec=[],hits=0,last=form,log=[],hp=G.boss.hp;
 while(G.mode==='play'&&performance.now()-t0<150000){let bs=-1e9,ba;
  for(let k=0;k<44;k++){const S=structuredClone(G),a=[];for(let n=0;n<100;){const s=seg();a.push(s);n+=s.n}run(S,a,100);const v=score(S);if(v>bs){bs=v;ba=a}}
  run(G,ba,24,rec);if(G.hero.form<last){hits++;log.push('hurt:'+G.boss.st+G.boss.phase)}last=G.hero.form;if(G.boss.hp!==hp){hp=G.boss.hp;log.push(hp+'@'+G.time.toFixed(1))}}
 return{mode:G.mode==='talk'?'win':G.mode,time:+G.time.toFixed(1),hp:G.boss.hp,form:G.hero.form,hurt:hits,log:log.join(' '),rec,ms:performance.now()-t0|0}},[+process.argv[2]||1,+process.argv[3]||1,+process.argv[4]||1]);
fs.writeFileSync(`/tmp/cap-${process.argv[2]||1}.json`,JSON.stringify(res.rec));delete res.rec;console.log(process.argv.slice(2).join(' '),JSON.stringify(res),p.errs);await b.close()})()
