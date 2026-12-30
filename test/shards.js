// Chapter 2: can every sun shard be collected? Starting on the way before it, a bot tries for a few seconds. args: LEVEL(4-7) [SECONDS each] [only these: X,Y ...]. Expect missed []
const {open}=require('./lib'),fs=require('fs');const src=fs.readFileSync(__dirname+'/plan5.js','utf8'),WAY=eval('({'+src.match(/const WAY=\{([\s\S]*?)\};\n/)[1]+'})');
(async()=>{const{b,p}=await open();const lv=+process.argv[2],sec=+process.argv[3]||15,only=process.argv.slice(4);
console.log(lv,JSON.stringify(await p.evaluate(([lv,sec,W,only])=>{QUIET=true;loadLevel(lv);const all=BASE.ents.filter(e=>e.k==='shard'&&(!only.length||only.includes((e.x/16).toFixed()+','+(e.y/16).toFixed()))),missed=[],done=new Set();let tries=0;
 for(let round=0;round<2;round++)for(const I of all){if(done.has(I.id))continue;tries++;const r=rng(I.id+round*99),G=newGame(2),h=G.hero,ix=I.x/16;
  // from the fire before it on the second try, from close by on the first
  let k=0;W.forEach(([x,y],i)=>{if(x<ix-3)k=i});k=Math.max(0,k-1);const fire=spots(LEVELS.indexOf(LEVEL)).filter(e=>e.x<I.x-20).sort((a,b)=>b.x-a.x)[0];
  if(round&&fire){h.x=fire.x+3;h.y=fire.y+fire.h-25}else{h.x=W[k][0]*16;h.y=W[k][1]*16-10}G.cp={x:h.x,y:h.y};for(let i=0;i<40;i++)stepGame(G,{});if(G.mode!=='play'&&!round)continue;
  G.wp=round?Math.max(0,W.findIndex(([x])=>x*16>h.x)):k;const got=S=>S.ents[I.id].st!==I.st,t0=performance.now();
  const near=S=>{const q=W[S.wp];if(q&&Math.abs(S.hero.x+5-q[0]*16-8)<26&&Math.abs(S.hero.y+24-q[1]*16-16)<30)S.wp++};
  while(!got(G)&&performance.now()-t0<sec*1000*(round?2:1)){let bs=-1e9,ba;for(let k=0;k<50;k++){const S=structuredClone(G),a=[];for(let m=0;m<100;){const z=r(),s={l:z<.25,r:z>.32,jump:r()<.58,n:r()<.25?25+(r()*45|0):5+(r()*20|0)};a.push(s);m+=s.n}
    let min=1e9;for(const s of a)for(let i=0;i<s.n*2;i++){stepGame(S,s);if(i%4===0){near(S);min=Math.min(min,Math.hypot(S.hero.x-I.x,S.hero.y+8-I.y)+(S.mode==='play'?0:200))}}
    const q=W[Math.min(S.wp,W.length-1)];let v=(S.mode==='out'?-3000:0)+S.hero.form*60+r()*30;if(got(S))v+=1e5;else if(q[0]>ix+3||min<150)v+=S.wp*0+5000-min*3;else v+=S.wp*400-Math.hypot(S.hero.x-q[0]*16,S.hero.y+24-q[1]*16-16);if(v>bs){bs=v;ba=a}}
   let m=0;for(const s of ba)for(let i=0;i<s.n&&m<30;i++,m++)for(let z=0;z<2;z++){stepGame(G,s);near(G)}}
  if(got(G)){done.add(I.id);for(const e of G.ents)if(e.k==='shard'&&e.st!==BASE.ents[e.id].st)done.add(e.id)}else if(round)missed.push([+ix.toFixed(),+(I.y/16).toFixed()])}
 // wind: ride every stream the plain way (run, jump, keep holding) from many take-off points and count its shards
 return{shards:all.length,tries,missed}},[lv,sec,WAY[lv],only])),p.errs);await b.close()})()
