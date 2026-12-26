// Random-shooting player: proves the level can be finished and records the inputs
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([lv,seed])=>{QUIET=true;if(lv)loadLevel(lv);let G=newGame(),rec=[],r=rng(+(seed||5)),log=[],t0=performance.now(),falls=0;
 const seg=()=>{const q=r();return{l:q<.13,r:q>=.13&&q<.9,jump:r()<.5,yeet:r()<.16,n:6+(r()*22|0)}};
 const mk1=()=>{const a=[];let n=0;while(n<78){const s=seg();a.push(s);n+=s.n}return a};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:s.l,r:s.r,jump:s.jump,yeet:s.yeet&&i<3};stepGame(S,inp);stepGame(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(S.mode==='win')return}};
 const plate=S=>S.ents.find(e=>e.k==='plate'&&e.x>S.hero.x-300&&e.x<S.hero.x+200);
 const need=S=>{ // nearest blocking puzzle ahead
  for(const e of S.ents)if(e.k==='seal'&&e.st!=='lit'&&e.x>S.hero.x-260&&e.x<S.hero.x+260)return e;return null};
 const walls=S=>{let c=0;for(const t of S.tiles)if(t===4)c++;return c};
 const score=S=>{const h=S.hero;let v=Math.min(h.x,LW*16);if(S.mode==='win')return 1e6-S.time;if(S.mode==='out')v-=400;v+=h.form*60;v+=Object.keys(S.lit).length*500;
   if(!lv)v-=walls(S)*60;const e=need(S);const W=22+36;if(e||(!lv&&h.x<W*16&&S.tiles[12*LW+W]===4)){if(h.held>=0)v+=70;}
   for(const p of S.ents)if(p.k==='plate'&&S.ents.some(c=>c.k==='crate'&&c.st==='idle'&&overlap(c,p,1)))v+=400;
   const pl=plate(S);if(pl&&h.held>=0&&h.x<pl.x&&!S.plate[pl.part])v+=120;
   const g=S.ents.find(q=>q.k==='gate');if(h.x>g.x+30)v-=(h.x-g.x-30)*2;
   if(!h.ground&&!h.wind&&h.y>210)v-=200;v+=S.shards*4;return v};
 let stuck=0,bestx=0;
 while(G.mode!=='win'&&rec.length<60*400&&performance.now()-t0<90000){
  let bs=-1e9,ba=null;const N=stuck>6?120:45;
  for(let k=0;k<N;k++){const S=structuredClone(G),a=mk1();run(S,a,78);const v=score(S);if(v>bs){bs=v;ba=a}}
  run(G,ba,30,rec);if(G.hero.x>bestx+4){bestx=G.hero.x;stuck=0}else stuck++;
  if(rec.length%600<30)log.push([G.time|0,G.hero.x/16|0,G.hero.form,Object.keys(G.lit).length]);
 }
 return{mode:G.mode,time:G.time,shards:G.shards,idols:G.idols,tot:BASE.totals,yeets:G.yeets,x:G.hero.x/16,log,rec,ms:performance.now()-t0}},[+process.argv[2]||0,+process.argv[3]||0]);
fs.writeFileSync(`/tmp/rec${process.argv[2]||0}${process.argv[3]?'-'+process.argv[3]:''}.json`,JSON.stringify(res.rec));delete res.rec;console.log(JSON.stringify(res),p.errs);await b.close()})()
