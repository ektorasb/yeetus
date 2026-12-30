// Chapter 3: every idol can be reached and left again, starting on the way before it. args: LEVEL(8-12) IDOL(0-2) [SEED] [SECONDS]. Expect done and back true
const {open}=require('./lib'),fs=require('fs');const src=fs.readFileSync(__dirname+'/plan9.js','utf8'),WAY=eval('({'+src.match(/const WAY=\{([\s\S]*?)\};\n/)[1]+'})');
const VIA={'8.0':[[66,25]],'8.1':[[150,18]],'8.2':[[258,21],[258,16]],'9.0':[[163,15],[167,12],[176,11]],'9.1':[[223,18]],'9.2':[[280,18],[280,8]],'10.0':[[129,28]],'10.1':[[173,30]],'10.2':[[271,24],[284,20]],
 '11.0':[[176,32],[176,24]],'11.1':[[283,12]],'11.2':[[318,30],[324,26],[331,21],[322,16]],'12.0':[[64,27]],'12.1':[[149,26]],'12.2':[[180,29]]};     // ways to it: [tile, row he stands on]; the first is where he starts
const WALL={'9.0':[194,10],'10.1':[168,29]};         // cracked walls in front of an idol
(async()=>{const{b,p}=await open();const[lv,g,seed,secs]=[+process.argv[2],+process.argv[3],+process.argv[4]||1,+process.argv[5]||60];
console.log(lv,g,JSON.stringify(await p.evaluate(([lv,g,seed,W,via,wall,secs])=>{QUIET=true;loadLevel(lv);const r=rng(seed*9+g),G=newGame(2),h=G.hero,I=G.ents.filter(e=>e.k==='idol')[g],ix=I.x/16,iy=I.y/16;
 const V=[...via.slice(1),[ix,iy+1]],q=via[0],after=W.find(w=>w[0]>Math.max(ix,q[0])+9)||W[W.length-1];G.v=0;
 h.x=q[0]*16;h.y=q[1]*16-34;G.cp={x:h.x,y:h.y};for(let i=0;i<40;i++)stepGame(G,{});
 let got=false,back=false,steps=0;const trace=[],t0=performance.now();const inside=S=>S.mode==='play';
 const tick=(S,i)=>{const tap=i.r&&!S.wr?1:i.l&&!S.wl?-1:0;S.wr=i.r;S.wl=i.l;stepGame(S,{...i,tap});stepGame(S,i);const q=V[S.v];if(S.v<V.length-1&&Math.abs(S.hero.x+5-q[0]*16-8)<22&&Math.abs(S.hero.y+24-q[1]*16)<22)S.v++;};
 const run=(S,a,max)=>{let m=0;for(const s of a)for(let i=0;i<s.n&&m<max;i++,m++)tick(S,{l:s.l,r:s.r,jump:s.jump,yeet:s.yeet&&i<3})};
 while(!back&&performance.now()-t0<secs*1000){let bs=-1e9,ba;for(let k=0;k<(got?50:70);k++){const S=structuredClone(G),a=[];for(let m=0;m<105;){const z=r();if(z>.86){const d=r()<.6;a.push({l:!d,r:d,jump:r()<.6,n:3},{jump:r()<.6,n:3},{l:!d,r:d,jump:r()<.6,n:14});m+=20;continue}const s={l:z<.32,r:z>.45,jump:r()<.55,yeet:r()<.13,n:r()<.25?25+(r()*45|0):5+(r()*20|0)};a.push(s);m+=s.n}
  run(S,a,105);const f=S.hero;let v=inside(S)?0:-3000;v+=f.form*100+r()*30;
  if(S.idols[g])v+=6000-Math.hypot(f.x-after[0]*16,f.y+24-after[1]*16);
  else if(wall&&S.tiles[wall[1]*LW+wall[0]]===4){const c=S.ents.filter(e=>['crate','alarm'].includes(e.k)&&Math.abs(e.x/16-wall[0])<24);if(f.held>=0)v+=900-Math.min(600,Math.abs(f.x-wall[0]*16+Math.sign(q[0]-wall[0])*-50)+Math.abs(f.y+12-wall[1]*16-8));else v+=300*S.v-Math.min(600,Math.hypot(f.x+5-V[S.v][0]*16-8,f.y+24-V[S.v][1]*16),...(S.v>=V.length-2?c.filter(e=>e.st!=='gone').map(e=>Math.hypot(e.x-f.x,e.y-f.y)):[]));for(const e of c)if(e.st==='thrown')v+=700-Math.min(600,2*Math.hypot(e.x-wall[0]*16,e.y-wall[1]*16))}
  else v+=(wall?1500:0)+S.v*400-Math.hypot(f.x+5-V[S.v][0]*16-8,(f.y+24-V[S.v][1]*16)*1.3);if(v>bs){bs=v;ba=a}}
  run(G,ba,30);if(++steps%6===0)trace.push([(h.x/16).toFixed(0),((h.y+24)/16).toFixed(0),G.v].join('/'));got=!!G.idols[g];back=got&&(h.x>after[0]*16-20)&&G.mode==='play'}
 return{idol:[+ix.toFixed(),+iy.toFixed()],to:after,done:got,back,at:[+(h.x/16).toFixed(1),+((h.y+24)/16).toFixed(1)],time:+G.time.toFixed(0),form:h.form,...(back?{}:{trace:trace.slice(-30).join(' ')})}},[lv,g,seed,WAY[lv].at,VIA[lv+'.'+g],WALL[lv+'.'+g],secs])),p.errs);await b.close()})()
