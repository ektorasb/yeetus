// Level 4: every idol can be reached and left again. arg: 0-2. Expect done and back true
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(process.argv[2],JSON.stringify(await p.evaluate(g=>{QUIET=true;loadLevel(3);const q=[{x:60,y:32,out:[66,22]},{x:127,y:18,crate:1,out:[134,19]},{x:148,y:22,out:[156,23]}][g],r=rng(g+5),G=newGame(),h=G.hero,I=G.ents.filter(e=>e.k==='idol')[g];h.x=q.x*16;h.y=q.y*16-10;for(let i=0;i<40;i++)stepGame(G,{});
const wall=S=>S.tiles.reduce((a,t,i)=>a+(t===4),0);let got=false,back=false;const t0=performance.now();
while(!back&&performance.now()-t0<50000){let bs=-1e9,ba;for(let k=0;k<60;k++){const S=structuredClone(G),a=[];for(let m=0;m<80;){const z=r(),s={l:z<.45,r:z>.55,jump:r()<.5,yeet:r()<.15,n:5+(r()*20|0)};a.push(s);m+=s.n}
 for(const s of a)for(let i=0;i<s.n*2;i++)stepGame(S,{...s,yeet:s.yeet&&i<6});const f=S.hero;let v=S.mode==='out'?-3000:0;v+=f.form*100;
 if(!S.idols[g]){v-=Math.hypot(f.x-I.x,f.y+10-I.y);if(q.crate){v-=wall(S)*300;if(wall(S)&&f.held>=0)v+=120}}else v+=2000-Math.hypot(f.x-q.out[0]*16,f.y+24-(q.out[1]+1)*16);if(v>bs){bs=v;ba=a}}
 let m=0;for(const s of ba)for(let i=0;i<s.n&&m<30;i++,m++)for(let z=0;z<2;z++)stepGame(G,{...s,yeet:s.yeet&&i<3});got=!!G.idols[g];back=got&&h.ground&&Math.hypot(h.x-q.out[0]*16,h.y+24-(q.out[1]+1)*16)<30}
return{done:got,back,time:G.time,form:h.form}},+process.argv[2])),p.errs);await b.close()})()
