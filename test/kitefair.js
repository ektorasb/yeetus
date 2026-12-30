// Is every kite fair? A player who doesn't look at the kites runs past each of them many times. Whenever a kite starts to shake, the player goes on
// as planned for a reaction time, then tries to get away. args: LEVEL(4-7) [RUNS] [REACTION seconds]. trapped: dives nobody could have avoided (want 0);
// lostAnyway: the same, but the player was already falling into the sky without any kite; hits: how many of the passes cost a form if the player never reacts at all
const {open}=require('./lib'),fs=require('fs');const src=fs.readFileSync(__dirname+'/plan5.js','utf8'),WAY=eval('({'+src.match(/const WAY=\{([\s\S]*?)\};\n/)[1]+'})');
(async()=>{const{b,p}=await open();const lv=+process.argv[2],N=+process.argv[3]||12,react=+process.argv[4]||.3;
console.log(JSON.stringify(await p.evaluate(([lv,N,react,W])=>{QUIET=true;loadLevel(lv);let real=null,why='';const hurt0=hurt;hurt=(S,d)=>{if(S===real)why=/stepFoe/.test(new Error().stack)?'foe':'other';return hurt0(S,d)};const out=[],R=Math.round(react*60);
 const tick=(S,i)=>{stepGame(S,i);if(S.mode==='play')stepGame(S,i)};
 BASE.ents.filter(e=>e.k==='kite').forEach(K=>{const kx=K.x/16,res={kite:LEVELS[lv].parts[K.part].name+' '+Math.round(kx),passes:0,dives:0,trapped:0,lostAnyway:0,hits:0,falls:0,past:0};
  const fire=spots(LEVELS.indexOf(LEVEL)).filter(e=>e.x<K.x-32).sort((a,b)=>b.x-a.x)[0];let k0=0;W.forEach(([x,y],i)=>{if(x<=fire.x/16+3)k0=i});const kEnd=W.findIndex(([x])=>x>kx+7);
  for(let run=0;run<N;run++){const r=rng(run*31+7),G=newGame(2),h=G.hero;h.x=fire.x+3;h.y=fire.y+fire.h-25;real=G;G.cp={x:h.x,y:h.y};G.t=r()*9;for(const e of spots(LEVELS.indexOf(LEVEL)))if(e.x<h.x)G.lit[e.part]=1;for(let i=0;i<30+(r()*60|0);i++)tick(G,{});G.wp=k0;
   const blind=S=>{const C=structuredClone(S);for(const e of C.ents)if(e.k==='kite')Object.assign(e,{st:'gone',t:-1e9});return C};
   const seg=()=>{const q=r();return{l:q<.12,r:q>=.12&&q<.95,jump:r()<.6,n:r()<.25?25+(r()*50|0):6+(r()*20|0)}};
   const plan=()=>{let bs=-1e9,ba;const B=blind(G);for(let k=0;k<36;k++){const S=structuredClone(B),a=[];S.wp=G.wp;for(let n=0;n<100;){const s=seg();for(let i=0;i<s.n;i++)a.push(s);n+=s.n}
     for(const i of a.slice(0,100)){tick(S,i);const q=W[S.wp];if(q&&Math.abs(S.hero.x+5-q[0]*16-8)<24&&Math.abs(S.hero.y+24-q[1]*16-16)<30)S.wp++;if(S.mode!=='play')break}
     const q=W[Math.min(S.wp,W.length-1)];const v=S.wp*1000-Math.hypot(S.hero.x+5-q[0]*16,S.hero.y+24-q[1]*16-16)-(S.mode==='play'?0:9000)+S.hero.form*300;if(v>bs){bs=v;ba=a}}return ba};
   res.passes++;let hurtRun=0,n=0;const seen={};
   while(G.mode==='play'&&n<60*25&&G.wp<kEnd){const a=plan();for(let i=0;i<26&&G.mode==='play';i++,n++){const inp=a[i];const acts=G.ents.map(e=>e.k==='kite'?e.act:0),f=h.form;tick(G,inp);
     const q=W[G.wp];if(q&&Math.abs(h.x+5-q[0]*16-8)<24&&Math.abs(h.y+24-q[1]*16-16)<30)G.wp++;
     for(const e of G.ents)if(e.k==='kite'&&e.act===1&&acts[e.id]===0){res.dives++;
       const escape=gone=>{const T=structuredClone(G);T.hero.safeT=0;if(gone)Object.assign(T.ents[e.id],{st:'gone',t:-1e9});let ok=true;for(let j=1;j<=R&&ok;j++){tick(T,a[i+j]||a[a.length-1]);if(T.mode!=='play'||T.hero.form<h.form)ok=false}
       if(ok){ok=false;for(let k=0;k<220&&!ok;k++){const S=structuredClone(T);let m=0,safe=true;while(m<130&&safe){const s=seg();if(r()<.3){s.l=!s.l;s.r=!s.r}for(let j=0;j<s.n&&safe;j++,m++){tick(S,s);if(S.mode!=='play'||S.hero.form<h.form)safe=false}}ok=safe}}return ok};
       if(!escape(false)){if(escape(true))res.trapped++;else res.lostAnyway++}}
     if(h.form<f){if(why==='foe'&&G.ents.some(e=>e.k==='kite'&&Math.hypot(e.x-h.x,e.y-h.y)<40))hurtRun=1;else res.falls++;why='';h.form=2}}}
   res.hits+=hurtRun;if(G.wp>=kEnd)res.past++}
  out.push(res)});return out},[lv,N,react,WAY[lv]])),p.errs);await b.close()})()
