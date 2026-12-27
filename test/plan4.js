// Level 4 bot: follows waypoints to the golem's hall, then fights. args: SEED [nowall]. Writes /tmp/rec3-SEED.json. With "nowall" wall jumps are off: expect it never to win
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([seed,mode])=>{QUIET=true;loadLevel(3);if(mode==='nowall')PHYS.WALL_ON=false;const r=rng(seed),t0=performance.now(),A=BASE.arena;
 const W=[[8,40],[17,40],[22,40],[22,36],[27,33],[36,33],[46,33],[56,33],[61,33],[61,27],[62,23],[67,22],[74,22],[79,21],[85,22],[92,22],[98,28],[107,28],[117,28],[118,25],[118,20],[124,19],[133,19],[141,19],[148,23],[158,23],[161,22,1],[165,23],[172,23],[175,23],[175,18],[175,14],[181,12],[189,12],[193,12],[200,12],[207,12],[212,12]].map(([x,y,d])=>({x:x*16+8,y:y*16+16,d}));
 const from=+(mode>0?mode:0);let G=newGame();G.wp=from;if(from){const q=W[from-1];G.hero.x=q.x-5;G.hero.y=q.y-26;G.cp={x:q.x-5,y:q.y-26}}
 const seg=()=>{const q=r(),w=G.boss.shut?.4:.36;return{l:q<w,r:q>=w&&q<(G.boss.shut?.8:.95),jump:r()<.52,yeet:r()<.13,n:5+(r()*20|0)}};
 const plate=BASE.ents.find(e=>e.k==='plate'&&e.part===3),open3=S=>(S.door[3]||0)>.5&&S.ents.some(e=>e.k==='crate'&&e.st==='idle'&&overlap(e,plate,1));      // held open by a crate
 const tick=(S,i)=>{stepGame(S,i);stepGame(S,i);if(S.mode==='play'){const q=W[S.wp];if(q&&Math.abs(S.hero.x+5-q.x)<20&&Math.abs(S.hero.y+24-q.y)<22&&(!q.d||(open3(S)&&S.hero.held<0)))S.wp++}};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:s.l,r:s.r,jump:s.jump,yeet:s.yeet&&i<3};tick(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(S.mode==='win'||S.mode==='talk')return}};
 const fight=S=>{const h=S.hero,b=S.boss;let v=1e6-b.hp*1000+h.form*700;if(S.mode==='out')v-=6000;const hx=h.x+5;
  if(b.phase<3){const gems=S.ents.filter(e=>e.gem&&e.st==='idle');if(h.held>=0)v+=170-Math.abs(Math.abs(hx-b.x)-75)*.5;else if(gems.length)v-=Math.min(...gems.map(e=>Math.abs(e.x+7-hx)))*.4;else v-=60+Math.abs(Math.abs(hx-b.x)-110)*.2;}
  else{const px=Math.abs(hx-A.l+16)<Math.abs(hx-A.r-16)?A.l-16:A.r+16;v+=(A.floor-h.y-24)*1.2-Math.abs(hx-px)*.3}return v};
 const score=S=>{const h=S.hero,q=W[Math.min(S.wp,W.length-1)];if(S.mode==='win'||S.mode==='talk')return 1e7-S.time*100;if(S.boss.shut)return fight(S);let v=S.wp*1000-Math.hypot(h.x+5-q.x,(h.y+24-q.y)*1.6);if(S.mode==='out')v-=3000;v+=h.form*150+S.shards*4;
  if(q.d){const best=Math.min(...S.ents.filter(e=>e.k==='crate'&&e.part===3).map(e=>Math.abs(e.x+7-W[26].x)));v+=(h.held>=0?80:0)-best*.6+(open3(S)?900:0)-(open3(S)&&h.held>=0?300:0)}else if(h.held>=0)v-=60;return v};
 let rec=[],stuck=0,top=0,log=[],talks=0;
 while(G.mode!=='win'&&performance.now()-t0<150000){
  if(G.mode==='talk'){talks++;if(talks===1)rec.push(-1);else{rec.push(-2);}endTalk(G);continue;}
  let bs=-1e9,ba;const N=stuck>5?130:50;
  for(let k=0;k<N;k++){const S=structuredClone(G),a=[];for(let n=0;n<90;){const s=seg();a.push(s);n+=s.n}run(S,a,90);const v=score(S);if(v>bs){bs=v;ba=a}}
  run(G,ba,G.boss.shut?24:30,rec);if(G.wp>top){top=G.wp;stuck=0;log.push(top+':'+G.time.toFixed(0)+'/'+G.hero.form)}else stuck++}
 return{mode:G.mode,time:G.time,wp:G.wp,hp:G.boss.hp,shards:G.shards,tot:BASE.totals,idols:G.idols,coins:G.coins,at:[G.hero.x/16,G.hero.y/16],log:log.join(' '),rec,ms:performance.now()-t0}},[+process.argv[2]||1,process.argv[3]||'']);
if(!process.argv[3])fs.writeFileSync(`/tmp/rec3-${process.argv[2]||1}.json`,JSON.stringify(res.rec));delete res.rec;console.log(process.argv[2],process.argv[3]||'',JSON.stringify(res),p.errs);await b.close()})()
