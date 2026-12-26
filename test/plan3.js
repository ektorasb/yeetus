// Level 3 bot: follows waypoints up and down the chimneys. args: SEED [nowall]. Writes /tmp/rec2-SEED.json. With "nowall" wall jumps are off: expect it never to win
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([seed,mode])=>{QUIET=true;loadLevel(2);if(mode==='nowall')PHYS.WALL_ON=false;const r=rng(seed),t0=performance.now();
 const W=[[10,28],[19,27],[20,24],[24,21],[38,21],[51,20],[52,16],[55,13],[63,13],[65,9],[69,6],[82,6],[96,9],[96,17],[100,19],[122,19],[139,18],[140,13],[144,10],[151,10],[163,10],[176,10],[181,7],[185,4],[193,4],[198,5],[203,6],[209,8],[227,8],[236,14],[242,15],[246,22],[262,23],[267,22],[267,16],[268,10],[273,6],[279,6],[292,6]].map(([x,y])=>({x:x*16+8,y:y*16+16}));
 const from=+(mode>0?mode:0);let G=newGame();G.wp=from;if(from){const q=W[from-1];G.hero.x=q.x-5;G.hero.y=q.y-26;G.cp={x:q.x-5,y:q.y-26}}
 const seg=()=>{const q=r();return{l:q<.36,r:q>=.36&&q<.95,jump:r()<.55,yeet:r()<.12,n:5+(r()*20|0)}};
 const tick=(S,i)=>{stepGame(S,i);stepGame(S,i);if(S.mode==='play'){const q=W[S.wp];if(q&&Math.abs(S.hero.x+5-q.x)<20&&Math.abs(S.hero.y+24-q.y)<22)S.wp++}};
 const run=(S,a,max,out)=>{let n=0;for(const s of a)for(let i=0;i<s.n&&n<max;i++,n++){const inp={l:s.l,r:s.r,jump:s.jump,yeet:s.yeet&&i<3};tick(S,inp);if(out)out.push((inp.l?1:0)|(inp.r?2:0)|(inp.jump?4:0)|(inp.yeet?8:0));if(S.mode==='win')return}};
 const score=S=>{const h=S.hero,q=W[Math.min(S.wp,W.length-1)];if(S.mode==='win')return 1e7-S.time*100;let v=S.wp*1000-Math.hypot(h.x+5-q.x,(h.y+24-q.y)*1.6);if(S.mode==='out')v-=3000;v+=h.form*150+S.shards*4+Object.keys(S.lit).length*1500;
  const near=S.ents.some(e=>e.k==='seal'&&e.st!=='lit'&&Math.abs(e.x-h.x)<260&&Math.abs(e.y-h.y)<90);if(near)v+=h.held>=0?150:0;else if(h.held>=0)v-=60;return v};
 let rec=[],stuck=0,top=0,log=[];
 while(G.mode!=='win'&&performance.now()-t0<100000){let bs=-1e9,ba;const N=stuck>5?130:50;
  for(let k=0;k<N;k++){const S=structuredClone(G),a=[];for(let n=0;n<90;){const s=seg();a.push(s);n+=s.n}run(S,a,90);const v=score(S);if(v>bs){bs=v;ba=a}}
  const w=G.wp;run(G,ba,30,rec);if(G.wp>top){top=G.wp;stuck=0;log.push(top+':'+G.time.toFixed(0)+'/'+G.hero.form)}else stuck++}
 return{mode:G.mode,time:G.time,wp:G.wp,shards:G.shards,tot:BASE.totals,idols:G.idols,coins:G.coins,at:[G.hero.x/16,G.hero.y/16],log:log.join(' '),rec,ms:performance.now()-t0}},[+process.argv[2]||1,process.argv[3]||'']);
if(!process.argv[3])fs.writeFileSync(`/tmp/rec2-${process.argv[2]||1}.json`,JSON.stringify(res.rec));delete res.rec;console.log(process.argv[2],process.argv[3]||'',JSON.stringify(res),p.errs);await b.close()})()
