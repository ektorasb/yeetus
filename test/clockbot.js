// A bot fights Professor Grumbolt from in front of the hall. args: SEED FORM [PHASE 1 or 2] [SECONDS]. Expect "win"; hurt counts how often it was hit.
// WAY=/tmp/rec12.json (from plan9.js 12 SEED) plays level 13 whole: first that run, then the fight; writes both together to /tmp/rec12.json for replay.js and touch.js
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([seed,form,phase,secs,way])=>{QUIET=true;loadLevel(12);const r=rng(seed),t0=performance.now(),A=BASE.arena;
 let G=newGame(way?1:form),rec=[];
 if(way){let was=0;for(const v of way){const i={l:v&1,r:v>>1&1,jump:v>>2&1,yeet:v>>3&1},tap=v&2&&!(was&2)?1:v&1&&!(was&1)?-1:0;was=v;stepGame(G,{...i,tap});stepGame(G,i);rec.push(v);if(G.mode==='talk')break}let k=0;while(G.mode==='play'&&k++<900){const tap=k===1&&!(was&2)?1:0;stepGame(G,{r:1,tap});stepGame(G,{r:1});rec.push(2);was=2}if(G.mode!=='talk')return{door:G.hero.x/16,mode:G.mode};rec.push(-1)}
 else{G.hero.x=A.x0-60;G.hero.y=A.floor-24.1;G.cp={x:G.hero.x,y:G.hero.y};for(let i=0;i<20;i++)stepGame(G,{});while(G.mode!=='talk'){stepGame(G,{r:1});if(G.t>20)return{no:1}}}
 endTalk(G);form=G.hero.form;if(phase>1){Object.assign(G.boss,{phase:1,hp:3.5,st:'idle'});hitInventor(G)}
 const seg=()=>{const q=r();if(q>.8){const d=r()<.5,j=r()<.3,z={l:!d,r:d,jump:j};return[{...z,n:3},{jump:j,n:3},{...z,n:10+(r()*12|0)}]}return[{l:q<.36,r:q>=.36&&q<.72,jump:r()<.35,yeet:r()<.16,n:5+(r()*24|0)}]};
 const tick=(S,i)=>{const tap=i.r&&!S.wr?1:i.l&&!S.wl?-1:0;S.wr=i.r;S.wl=i.l;stepGame(S,{...i,tap});if(S.mode==='play')stepGame(S,i)};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:!!s.l,r:!!s.r,jump:!!s.jump,yeet:!!s.yeet&&i<3};tick(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(S.mode!=='play')return}};
 const score=S=>{const h=S.hero,b=S.boss;if(S.mode==='talk')return 1e7;let v=-b.hp*1000+h.form*700;if(S.mode==='out')v-=6000;const hx=h.x+5,back=(b.x-hx)*b.dir;
  if(h.held>=0)v+=200-Math.abs(back-85)*.8+(Math.sign(b.x-hx)===h.dir?20:0);else{const w=S.ents.filter(e=>e.wheel&&(e.st==='idle'||e.st==='drop'));v-=w.length?Math.min(...w.map(e=>Math.abs(e.x+7-hx)))*.5:60}
  return v};
 let hits=0,last=form,log=[],hp=G.boss.hp;
 while(G.mode==='play'&&performance.now()-t0<secs*1000){let bs=-1e9,ba;
  for(let k=0;k<44;k++){const S=structuredClone(G),a=[];for(let n=0;n<95;)for(const s of seg()){a.push(s);n+=s.n}run(S,a,95);const v=score(S);if(v>bs){bs=v;ba=a}}
  run(G,ba,24,rec);if(G.hero.form<last){hits++;log.push('hurt:'+G.boss.st+G.boss.phase)}last=G.hero.form;if(G.boss.hp!==hp){hp=G.boss.hp;log.push(hp+'@'+G.time.toFixed(1)+'/'+(G.boss.pos/BAR_LEN).toFixed(1))}}
 return{mode:G.mode==='talk'?'win':G.mode,time:+G.time.toFixed(1),hp:G.boss.hp,form:G.hero.form,hurt:hits,log:log.join(' '),rec,ms:performance.now()-t0|0}},[+process.argv[2]||1,+process.argv[3]||1,+process.argv[4]||1,+process.argv[5]||110,process.env.WAY?JSON.parse(fs.readFileSync(process.env.WAY)):null]);
if(res.mode==='win'&&process.env.WAY)fs.writeFileSync('/tmp/rec12.json',JSON.stringify([...res.rec,-2]));delete res.rec;console.log(process.argv.slice(2).join(' '),JSON.stringify(res),p.errs);await b.close()})()
