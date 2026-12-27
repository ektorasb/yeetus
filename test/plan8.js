// Level 8 whole: replays /tmp/rec7-SEED.json (from plan5.js 7 SEED) to the captain's door, then a bot fights. args: SEED. Writes /tmp/rec7.json for touch.js; expect "win"
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open();const s=process.argv[2]||1,way=JSON.parse(fs.readFileSync(`/tmp/rec7-${s}.json`));
const res=await p.evaluate(async([way,seed])=>{QUIET=true;loadLevel(7);const r=rng(seed),t0=performance.now(),A=BASE.arena,G=newGame(1),rec=[];
 const put=v=>{const i={l:v&1,r:v>>1&1,jump:v>>2&1,yeet:v>>3&1};stepGame(G,i);stepGame(G,i);rec.push(v)},tick=(S,i)=>{stepGame(S,i);if(S.mode==='play')stepGame(S,i)};
 for(const v of way)put(v);const door=G.hero.x/16;for(let i=0;i<40;i++)put(0);let k=0;while(G.mode==='play'&&!G.boss.shut&&k++<900)put(2);if(G.mode!=='talk')return{door,mode:G.mode,x:G.hero.x/16,rec};
 const seg=()=>{const q=r();return{l:q<.4,r:q>=.4&&q<.8,jump:r()<.5,yeet:r()<.14,n:5+(r()*24|0)}};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:s.l,r:s.r,jump:s.jump,yeet:s.yeet&&i<3};tick(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(S.mode!=='play')return}};
 const score=S=>{const h=S.hero,b=S.boss;if(S.mode==='talk')return 1e7;let v=-b.hp*1000+h.form*700;if(S.mode==='out')v-=6000;const hx=h.x+5;
  if(b.phase===2){v+=Math.min(170,A.floor-h.y-24)*1.5-Math.min(...ventsOf(A).map(c=>Math.abs(c*16+8-hx)))*(h.y+24<A.floor-112?0:.5);if(h.y+24<A.floor-112)v+=120-Math.abs(hx-b.x)*.6}
  else{const kegs=S.ents.filter(e=>e.keg&&e.st==='idle'&&e.fuse>.5);if(h.held>=0)v+=170-Math.abs(Math.abs(hx-b.x)-75)*.5;else if(kegs.length)v-=Math.min(...kegs.map(e=>Math.abs(e.x+7-hx)))*.4;else v-=60+Math.abs(Math.abs(hx-b.x)-110)*.2;if(b.phase===3&&b.st==='dizzy')v-=Math.abs(hx-b.x)*.5}
  return v};
 while(G.mode!=='win'&&G.mode!=='out'&&performance.now()-t0<170000){if(G.mode==='talk'){rec.push(rec.includes(-1)?-2:-1);endTalk(G);continue}
  let bs=-1e9,ba;for(let k=0;k<50;k++){const S=structuredClone(G),a=[];for(let n=0;n<100;){const s=seg();a.push(s);n+=s.n}run(S,a,100);const v=score(S);if(v>bs){bs=v;ba=a}}run(G,ba,24,rec)}
 return{mode:G.mode,time:G.time,form:G.hero.form,hp:G.boss.hp,rec}},[way,+s]);
if(res.mode==='win')fs.writeFileSync('/tmp/rec7.json',JSON.stringify(res.rec));delete res.rec;console.log(JSON.stringify(res),p.errs);await b.close()})()
