// Bot for chapter 3: follows waypoints ([tile, row he stands on]) and taps arrows twice to dash, as a thumb would.
// args: LEVEL (8 to 12) SEED [SECONDS] [START WAYPOINT | nodash | noglide]. A finished run from the start is written to /tmp/recN.json for replay.js, touch.js and checkpoint.js
const {open}=require('./lib'),fs=require('fs');
const WAY={
 8:{at:[[12,25],[28,25],[32,25],[38,25],[60,25],[73,25],[84,22],[92,25],[105,25],[113,22],[121,21],[135,21],[142,21],[150,18],[159,18],[168,18],[178,21],[192,21],[215,21],[240,21],[258,21],[275,21],[288,21],[295,26],[305,26],[318,26],[326,23],[335,21],[355,21],[366,17],[376,21],[386,21]]},
 9:{at:[[12,20],[24,20],[34,20],[44,19],[57,18],[64,18],[71,18],[77,18],[84,18],[92,18],[101,18],[112,20],[128,20],[140,20],[150,20],[160,18],[172,18],[184,18],[197,18],[214,18],[228,18],[240,18],[250,18],[260,18],[266,18],[271,18],[277,18],[282,18],[288,18],[293,18],[299,18],[307,18],[322,19],[332,19],[343,16],[352,16],[372,16],[388,16],[396,16],[404,16]]},
 10:{at:[[14,38],[23,34],[24,30],[32,28],[45,28],[60,28],[80,28],[90,28],[98,28],[106,28],[113,24],[121,24],[129,24],[137,24],[148,22],[166,22],[171,30],[183,30],[198,30],[199,26],[204,22],[214,22],[232,22],[250,22],[262,22],[271,20],[284,20],[296,20],[305,20],[320,20],[334,18],[345,20],[358,20],[372,20],[386,20],[400,20],[408,20]],walls:[[82,27],[352,19],[392,15]]},
 11:{at:[[14,46],[23,43],[25,41],[31,38],[44,38],[62,38],[72,35],[86,32],[96,32],[106,32],[114,32],[126,32],[136,32],[146,32],[168,32],[176,32],[176,26],[176,20],[182,16],[198,16],[206,16],[225,16],[243,16],[252,16],[259,18],[267,16],[275,14],[283,12],[300,20],[311,30],[318,30],[324,26],[331,21],[322,16],[328,12],[336,11],[346,10],[362,10],[386,7],[396,10]]},
 12:{at:[[13,32],[20,32],[40,32],[54,32],[64,27],[74,28],[86,24],[97,26],[112,26],[130,26],[140,26],[150,26],[157,26],[163,22],[170,18],[181,15],[190,15],[198,15],[206,15],[214,15]],walls:[[145,25]],bell:1,back:[15,19,14]}};
(async()=>{const{b,p}=await open();const lv=+process.argv[2],opt=process.argv[5]||'';
const res=await p.evaluate(async([lv,seed,mode,way,secs])=>{QUIET=true;loadLevel(lv);if(mode==='noglide')PHYS.GLIDE_ON=false;if(mode==='nodash')PHYS.DASH_ON=false;const r=rng(seed),t0=performance.now();
 const W=way.at.map(([x,y])=>({x:x*16+8,y:y*16})),walls=way.walls||[],from=+(mode>0?mode:0);let G=newGame(1);G.wp=from;if(from){const q=W[from-1];G.hero.x=q.x-5;G.hero.y=q.y-26;G.cp={x:q.x-5,y:q.y-26}}
 const seg=()=>{const q=r();if(q>.84){const d=r()<.88,j=r()<.6,z={l:!d,r:d,jump:j};return[{...z,n:3},{jump:j,n:3},{...z,n:12+(r()*14|0)}]}return[{l:q<.2,r:q>=.2&&q<.93-.13*(r()<.5),jump:r()<.55,yeet:r()<.13,n:r()<.25?25+(r()*50|0):5+(r()*20|0)}]};
 const end=S=>S.mode==='win'||S.mode==='talk'||(S.boss&&S.boss.shut);
 const tick=(S,i)=>{const tap=i.r&&!S.wr?1:i.l&&!S.wl?-1:0;S.wr=i.r;S.wl=i.l;stepGame(S,{...i,tap});stepGame(S,i);if(S.mode==='play'){const q=W[S.wp];if(q&&Math.abs(S.hero.x+5-q.x)<24&&Math.abs(S.hero.y+24-q.y)<26)S.wp++;const k=way.back;if(k&&S.wp>=k[0]&&S.wp<k[0]+3&&S.hero.y+24>k[1]*16)S.wp=k[2]-1}};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:!!s.l,r:!!s.r,jump:!!s.jump,yeet:!!s.yeet&&i<3};tick(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(end(S))return}};
 const plate=BASE.ents.find(e=>e.k==='plate'),bell=BASE.ents.find(e=>e.k==='bell');
 const fetch=(S,k,tx,ty,near,part)=>{const h=S.hero;let v=0;                 // reward for bringing something of kind k to (tx, ty) and throwing it there
  if(h.held>=0&&k.includes(S.ents[h.held].k))v+=700-Math.min(500,Math.abs(h.x+5-tx+near)*.8+Math.max(0,h.y+12-ty)*.8);else v-=Math.min(400,...S.ents.filter(e=>k.includes(e.k)&&e.part===part&&!['gone','thrown'].includes(e.st)).map(e=>Math.hypot(e.x-h.x,e.y-h.y)));
  for(const e of S.ents)if(e.st==='thrown'&&k.includes(e.k))v+=500-Math.min(400,Math.hypot(e.x+7-tx,e.y+7-ty)*2);return v};
 const score=S=>{const h=S.hero,q=W[Math.min(S.wp,W.length-1)];if(end(S))return 1e7-S.time*100;const base=S.wp*1000+h.form*250+Object.keys(S.lit).length*2500-(S.mode==='out'?6000:0);let v=base-Math.hypot(h.x+5-q.x,(h.y+24-q.y)*1.4)+S.shards*3;if(h.ground)v+=25;
  let open=0;for(const[x,y]of walls)if(S.tiles[y*LW+x]!==4)open++;v+=open*1500;
  const wall=walls.find(([x,y])=>S.tiles[y*LW+x]===4&&h.x<x*16&&h.x>x*16-480);if(wall)return base+open*1500+fetch(S,['alarm'],wall[0]*16,wall[1]*16+8,50,BASE.partOf[wall[0]]);
  if(plate&&Math.abs(h.x-plate.x)<320&&h.x<plate.x+200){const on=S.ents.some(e=>e.k==='crate'&&e.st==='idle'&&overlap(e,plate,1));if(on)v+=1500;else return base+fetch(S,['crate'],plate.x+8,plate.y,22,plate.part)}
  if(bell&&S.wp>0&&h.x<37*16){if(S.bell>0)v+=1500;else return base-S.wp*1000+fetch(S,['crate'],bell.x+8,bell.y+8,50,0)}
  const seal=S.ents.find(e=>e.k==='seal'&&e.st!=='lit'&&h.x>e.x-330);      // first the seal, then the gate
  if(seal)return base+open*1500+fetch(S,['crate','bug','bird','alarm','guard'],seal.x+8,seal.y+8,70,seal.part);
  if(h.held>=0)v-=60;return v};
 let rec=[],stuck=0,top=from,log=[],lost=0,steps=0,trace=[];
 while(!end(G)&&performance.now()-t0<secs*1000){let bs=-1e9,ba;const N=stuck>5?110:40;
  for(let k=0;k<N;k++){const S=structuredClone(G),a=[];for(let n=0;n<105;){for(const s of seg()){a.push(s);n+=s.n}}run(S,a,105);const v=score(S);if(v>bs){bs=v;ba=a}}
  run(G,ba,30,rec);if(G.mode==='out'){lost++;if(G.lost)G.wp=0}if(G.wp>top){top=G.wp;stuck=0;log.push(top+':'+G.time.toFixed(0)+'/'+G.hero.form)}else stuck++;if(++steps%8===0)trace.push([(G.hero.x/16).toFixed(0),((G.hero.y+24)/16).toFixed(0),G.wp].join('/'))}
 return{done:end(G),mode:G.mode,time:+G.time.toFixed(1),wp:G.wp+'/'+W.length,shards:G.shards+'/'+BASE.totals.shards,idols:G.idols.join(''),coins:G.coins,lost,form:G.hero.form,foes:mode?G.ents.filter(e=>e.k==='alarm'&&e.part===BASE.partOf[Math.floor(G.hero.x/16)]).map(e=>[e.st,(e.x/16).toFixed(1),e.t.toFixed(1),(e.fuse||0).toFixed(1)].join('/')).join(' '):0,at:[+(G.hero.x/16).toFixed(1),+((G.hero.y+24)/16).toFixed(1)],log:log.join(' '),...(mode?{trace:trace.join(' ')}:{}),rec,ms:Math.round(performance.now()-t0)}},[lv,+process.argv[3]||1,opt,WAY[lv],+process.argv[4]||55]);
if(!opt&&res.done)fs.writeFileSync(`/tmp/rec${lv}.json`,JSON.stringify(res.rec));delete res.rec;console.log(process.argv.slice(2).join(' '),JSON.stringify(res),p.errs);await b.close()})()
