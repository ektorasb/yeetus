// Chapter 2: a box over open sky or a ship can be broken. args: LEVEL TX TY. Expect done true
const {open}=require('./lib'),fs=require('fs');const src=fs.readFileSync(__dirname+'/plan5.js','utf8'),WAY=eval('({'+src.match(/const WAY=\{([\s\S]*?)\};\n/)[1]+'})');
(async()=>{const{b,p}=await open();const[lv,g,seed]=[+process.argv[2],+process.argv[3],+process.argv[4]];
console.log(lv,g,JSON.stringify(await p.evaluate(([lv,g,seed,W])=>{QUIET=true;loadLevel(lv);const r=rng(5),G=newGame(2),h=G.hero,I={x:g*16,y:seed*16},ix=g,iy=seed,TI=seed*LW+g;
 let k=0;W.forEach(([x,y],i)=>{if(x<ix-3)k=i});k=Math.max(0,k-1);const q=W[k],after=W.slice(k+1).find(w=>w[0]>ix+6)||W[W.length-1];
 for(const e of spots(LEVELS.indexOf(LEVEL)))if(e.x<q[0]*16)G.lit[e.part]=1;h.x=q[0]*16;h.y=q[1]*16-10;G.cp={x:h.x,y:h.y};for(let i=0;i<40;i++)stepGame(G,{});
 const wall=S=>S.tiles.reduce((a,t,i)=>a+(t===4&&Math.abs(i%LW-ix)<14),0),w0=wall(G);let got=false,back=false;const t0=performance.now();
 while(!back&&performance.now()-t0<70000){let bs=-1e9,ba;for(let k=0;k<60;k++){const S=structuredClone(G),a=[];for(let m=0;m<100;){const z=r(),s={l:z<.35,r:z>.45,jump:r()<.55,yeet:r()<.12,n:r()<.2?25+(r()*40|0):5+(r()*20|0)};a.push(s);m+=s.n}
  for(const s of a)for(let i=0;i<s.n*2;i++)stepGame(S,{...s,yeet:s.yeet&&i<6});const f=S.hero;let v=S.mode==='out'?-3000:0;v+=f.form*100+r()*40;
  if(S.tiles[TI]){v-=Math.hypot(f.x-I.x,f.y-10-I.y);if(w0)v+=(w0-wall(S))*200+(wall(S)===w0&&f.held>=0?120:0)}else v+=2000-Math.hypot(f.x-after[0]*16,f.y+24-(after[1]+1)*16);if(v>bs){bs=v;ba=a}}
  let m=0;for(const s of ba)for(let i=0;i<s.n&&m<30;i++,m++)for(let z=0;z<2;z++)stepGame(G,{...s,yeet:s.yeet&&i<3});got=!G.tiles[TI];back=got}
 return{box:[+ix.toFixed(),+iy.toFixed()],from:q,to:after,done:got,back,at:[+(h.x/16).toFixed(1),+((h.y+24)/16).toFixed(1)],time:+G.time.toFixed(0),form:h.form,cracked:w0}},[lv,g,seed,WAY[lv]])),p.errs);await b.close()})()
