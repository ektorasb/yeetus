// Bot for the dash tryout: follows waypoints and taps arrows twice to dash, as a thumb would. args: SEED [nodash | noglide | nowall | start waypoint] [SECONDS]
// Run with PAGE=path of the tryout's index.html. Writes /tmp/rec0.json for touch.js and replay.js.
// The course can also be finished without a dash (gliding helps over its gaps). Use the way it taps arrows (seg, tick) for the bots of chapter 3.
const {open}=require('./lib'),fs=require('fs');
const WAY={0:[[10,15],[27,15],[35,15],[50,15],[58,15],[70,15],[85,15],[105,15],[112,15],[120,15],[134,15],[150,15],[160,15],[172,15],[180,15],[196,15],[207,15],[218,15],[230,15],[248,15],[256,12],[256,8],[262,7],[271,15],[286,15],[306,15],[326,15]]};
(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([lv,seed,mode,way,secs])=>{QUIET=true;loadLevel(lv);if(mode==='nowall')PHYS.WALL_ON=false;if(mode==='noglide')PHYS.GLIDE_ON=false;if(mode==='nodash')PHYS.DASH_ON=false;const r=rng(seed),t0=performance.now();
 const W=way.map(([x,y])=>({x:x*16+8,y:y*16+16})),from=+(mode>0?mode:0);let G=newGame(1);G.wp=from;if(from){const q=W[from-1];G.hero.x=q.x-5;G.hero.y=q.y-26;G.cp={x:q.x-5,y:q.y-26}}
 const seg=()=>{const q=r();if(q>.8){const d=r()<.88,j=r()<.6,z={l:!d,r:d,jump:j};return[{...z,n:3},{jump:j,n:3},{...z,n:12+(r()*14|0)}]}return[{l:q<.2,r:q>=.2&&q<.93,jump:r()<.6,yeet:r()<.1,n:r()<.25?25+(r()*50|0):5+(r()*20|0)}]};
 const end=S=>S.mode==='win'||S.mode==='talk';
 const tick=(S,i)=>{const tap=i.r&&!S.wr?1:i.l&&!S.wl?-1:0;S.wr=i.r;S.wl=i.l;stepGame(S,{...i,tap});stepGame(S,i);if(S.mode==='play'){const q=W[S.wp];if(q&&Math.abs(S.hero.x+5-q.x)<24&&Math.abs(S.hero.y+24-q.y)<26)S.wp++}};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:!!s.l,r:!!s.r,jump:!!s.jump,yeet:!!s.yeet&&i<3};tick(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(end(S))return}};
 const plate=BASE.ents.find(e=>e.k==='plate'),dead=S=>S.hero.y>(W[Math.min(S.wp,W.length-1)].y+190);
 const score=S=>{const h=S.hero,q=W[Math.min(S.wp,W.length-1)];if(end(S))return 1e7-S.time*100;let v=S.wp*1000-Math.hypot(h.x+5-q.x,(h.y+24-q.y)*1.4);if(S.mode==='out')v-=6000;v+=h.form*250+S.shards*3+Object.keys(S.lit).length*2500;if(h.ground)v+=25;
  if(plate&&S.wp>1&&S.wp<7&&Math.abs(h.x-plate.x)<620){const on=S.ents.some(e=>e.k==='crate'&&e.st==='idle'&&overlap(e,plate,1)),cr=S.ents.filter(e=>e.k==='crate'&&e.part===plate.part);if(on)v+=1500;else{v=h.form*250+S.wp*1000-1200+Object.keys(S.lit).length*2500-(S.mode==='out'?6000:0)+(h.held>=0?700-Math.abs(h.x+5-plate.x-22):-Math.min(...cr.map(e=>e.st==='gone'?300:Math.hypot(e.x-h.x,e.y-h.y)+Math.abs(e.x-plate.x-15)*.9)));}
  return v}
  const seal=S.ents.find(e=>e.k==='seal'&&e.st!=='lit'&&h.x>e.x-330);      // first the seal, then the gate
  if(seal){v=S.wp*1000+h.form*250+Object.keys(S.lit).length*2500-(S.mode==='out'?6000:0);if(h.held>=0)v+=600-Math.abs(h.x-seal.x+90)*.7-Math.abs(h.y-seal.y-30)*1.6;else v-=Math.min(400,...S.ents.filter(e=>e.k==='crate'&&e.part===seal.part&&e.st==='idle').map(e=>Math.hypot(e.x-h.x,e.y-h.y)));for(const e of S.ents)if(e.st==='thrown')v+=400-Math.hypot(e.x-seal.x,e.y-seal.y)*2;return v}
  if(h.held>=0)v-=60;return v};
 let rec=[],stuck=0,top=from,log=[],lost=0;
 while(!end(G)&&performance.now()-t0<secs*1000){let bs=-1e9,ba;const N=stuck>5?120:45;
  for(let k=0;k<N;k++){const S=structuredClone(G),a=[];for(let n=0;n<105;){for(const s of seg()){a.push(s);n+=s.n}}run(S,a,105);const v=score(S);if(v>bs){bs=v;ba=a}}
  const f=G.hero.form;run(G,ba,30,rec);if(G.mode==='out'){lost++;if(G.lost)G.wp=0}if(G.wp>top){top=G.wp;stuck=0;log.push(top+':'+G.time.toFixed(0)+'/'+G.hero.form)}else stuck++}
 return{door:[G.door,G.ents.filter(e=>e.k==='crate'&&e.part===1).map(e=>[e.st,+(e.x/16).toFixed(1),+(e.y/16).toFixed(1)]),G.hero.held],done:end(G),mode:G.mode,time:G.time,wp:G.wp+'/'+W.length,shards:G.shards+'/'+BASE.totals.shards,idols:G.idols,coins:G.coins,lost,at:[+(G.hero.x/16).toFixed(1),+((G.hero.y+24)/16).toFixed(1)],log:log.join(' '),rec,ms:Math.round(performance.now()-t0)}},[0,+process.argv[2]||1,process.argv[3]||'',WAY[0],+process.argv[4]||50]);
if(!process.argv[3]&&res.done)fs.writeFileSync('/tmp/rec0.json',JSON.stringify(res.rec));delete res.rec;console.log(process.argv.slice(2).join(' '),JSON.stringify(res),p.errs);await b.close()})()
