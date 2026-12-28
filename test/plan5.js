// Chapter 2 bot (levels 5 to 8, up to the captain's door): follows waypoints. args: LEVEL(4-7) SEED [nowall | noglide | start waypoint]. Writes /tmp/recLEVEL-SEED.json.
// With "nowall" wall jumps are off, with "noglide" the glide: expect it never to win. Waypoints are [tile across, row of the feet]
const {open}=require('./lib'),fs=require('fs');
const WAY={4:[[8,27],[22,27],[38,27],[60,27],[80,27],[100,27],[110,27],[110,23],[111,17],[115,15],[134,15],[144,15],[154,15],[170,15],[185,15],[196,15],[206,11],[218,11],[228,11],[238,19],[250,19],[268,19],[290,19],[303,19],[305,15],[305,12],[310,11],[317,11],[324,9],[330,5],[338,5],[350,5],[356,5],[362,5],[378,5],[383,5]],
5:[[10,25],[25,25],[42,25],[52,25],[60,25],[75,25],[85,25],[92,25],[105,25],[118,25],[120,20],[120,16],[124,10],[136,10],[146,10],[153,10],[165,11],[177,10],[190,10],[198,10],[205,10],[209,6],[212,2],[222,2],[232,10],[244,10],[253,10],[270,10],[284,10],[298,10],[305,12],[305,18],[306,24],[318,25],[334,25],[345,25],[356,25],[364,25],[372,25],[380,25]],
6:[[10,34],[29,35],[45,37],[56,37],[62,30],[63,20],[70,16],[82,22],[96,22],[108,22],[115,20],[116,13],[120,9],[140,9],[150,9],[164,10],[174,12],[190,13],[202,13],[212,9],[230,9],[248,14],[258,14],[266,12],[276,9],[286,8],[296,12],[306,14],[316,14],[322,18],[334,20],[338,27],[342,37],[350,37],[362,37],[376,37],[376,30],[377,24],[384,23],[388,23],[402,23],[407,23]],
7:[[10,34],[26,34],[42,34],[50,34],[60,33],[68,34],[78,31],[88,31],[100,34],[112,34],[120,34],[121,28],[123,22],[128,22],[139,22],[139,16],[143,13],[152,13],[160,13],[172,7],[184,8],[192,13],[200,14],[214,14]]};
(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([lv,seed,mode,way,secs])=>{QUIET=true;loadLevel(lv);if(mode==='nowall')PHYS.WALL_ON=false;if(mode==='noglide')PHYS.GLIDE_ON=false;const r=rng(seed),t0=performance.now();
 const W=way.map(([x,y])=>({x:x*16+8,y:y*16+16})),from=+(mode>0?mode:0);let G=newGame(1);G.wp=from;if(from){const q=W[from-1];G.hero.x=q.x-5;G.hero.y=q.y-26;G.cp={x:q.x-5,y:q.y-26}}
 const seg=()=>{const q=r();return{l:q<.2,r:q>=.2&&q<.93,jump:r()<.6,yeet:r()<.1,n:r()<.25?25+(r()*50|0):5+(r()*20|0)}};
 const end=S=>S.mode==='win'||S.mode==='talk'||(lv===7&&S.wp>=W.length);
 const tick=(S,i)=>{stepGame(S,i);stepGame(S,i);if(S.mode==='play'){const q=W[S.wp];if(q&&Math.abs(S.hero.x+5-q.x)<24&&Math.abs(S.hero.y+24-q.y)<26)S.wp++}};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:s.l,r:s.r,jump:s.jump,yeet:s.yeet&&i<3};tick(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(end(S))return}};
 const plate=BASE.ents.find(e=>e.k==='plate'),dead=S=>S.hero.y>(W[Math.min(S.wp,W.length-1)].y+190);
 const score=S=>{const h=S.hero,q=W[Math.min(S.wp,W.length-1)];if(end(S))return 1e7-S.time*100;let v=S.wp*1000-Math.hypot(h.x+5-q.x,(h.y+24-q.y)*1.4);if(S.mode==='out')v-=6000;v+=h.form*250+S.shards*3+Object.keys(S.lit).length*2500;if(h.ground)v+=25;
  if(plate&&S.wp>1&&S.wp<7&&Math.abs(h.x-plate.x)<620){const on=S.ents.some(e=>e.k==='crate'&&e.st==='idle'&&overlap(e,plate,1)),cr=S.ents.filter(e=>e.k==='crate'&&e.part===plate.part);if(on)v+=1500;else{v=h.form*250+S.wp*1000-1200+Object.keys(S.lit).length*2500-(S.mode==='out'?6000:0)+(h.held>=0?700-Math.abs(h.x+5-plate.x-22):-Math.min(...cr.map(e=>e.st==='gone'?300:Math.hypot(e.x-h.x,e.y-h.y)+Math.abs(e.x-plate.x-15)*.9)));}
  return v}
  const seal=S.ents.find(e=>e.k==='seal'&&e.st!=='lit'&&h.x>e.x-330);      // first the seal, then the gate
  if(seal){v=S.wp*1000+h.form*250+Object.keys(S.lit).length*2500-(S.mode==='out'?6000:0);if(h.held>=0)v+=600-Math.abs(h.x-seal.x+90)*.7-Math.abs(h.y-seal.y-30)*1.6;else v-=Math.min(400,...S.ents.filter(e=>e.k==='crate'&&e.part===seal.part&&e.st==='idle').map(e=>Math.hypot(e.x-h.x,e.y-h.y)));for(const e of S.ents)if(e.st==='thrown')v+=400-Math.hypot(e.x-seal.x,e.y-seal.y)*2;return v}
  if(h.held>=0)v-=60;return v};
 let rec=[],stuck=0,top=from,log=[],lost=0;
 while(!end(G)&&performance.now()-t0<secs*1000){let bs=-1e9,ba;const N=stuck>5?120:45;
  for(let k=0;k<N;k++){const S=structuredClone(G),a=[];for(let n=0;n<105;){const s=seg();a.push(s);n+=s.n}run(S,a,105);const v=score(S);if(v>bs){bs=v;ba=a}}
  const f=G.hero.form;run(G,ba,30,rec);if(G.mode==='out'){lost++;if(G.lost)G.wp=0}if(G.wp>top){top=G.wp;stuck=0;log.push(top+':'+G.time.toFixed(0)+'/'+G.hero.form)}else stuck++}
 return{door:[G.door,G.ents.filter(e=>e.k==='crate'&&e.part===1).map(e=>[e.st,+(e.x/16).toFixed(1),+(e.y/16).toFixed(1)]),G.hero.held],done:end(G),mode:G.mode,time:G.time,wp:G.wp+'/'+W.length,shards:G.shards+'/'+BASE.totals.shards,idols:G.idols,coins:G.coins,lost,at:[+(G.hero.x/16).toFixed(1),+((G.hero.y+24)/16).toFixed(1)],log:log.join(' '),rec,ms:Math.round(performance.now()-t0)}},[+process.argv[2],+process.argv[3]||1,process.argv[4]||'',WAY[process.argv[2]],+process.argv[5]||150]);
if(!process.argv[4]&&res.done)fs.writeFileSync(`/tmp/rec${process.argv[2]}-${process.argv[3]||1}.json`,JSON.stringify(res.rec));delete res.rec;console.log(process.argv.slice(2).join(' '),JSON.stringify(res),p.errs);await b.close()})()
