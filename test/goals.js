
// Level 2: each idol can be reached, and nobody gets trapped. arg: goal number
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(process.argv[2],JSON.stringify(await p.evaluate(async g=>{QUIET=true;loadLevel(1);const px=n=>LEVEL.parts.slice(0,n).reduce((a,q)=>a+q.width,0)*16,r=rng(g+3);
const goals=[{x:px(0)+12*16,y:12*16,idol:0},{x:px(3)+24*16,y:9*16,idol:1},{x:px(5)+27*16,y:10*16,idol:2,crate:1},{x:px(4)+21*16,y:10*16,back:px(4)+9*16},{x:px(1)+20*16,y:8*16,back:px(1)+8*16}],q=goals[g];
let G=newGame();const h=G.hero;h.x=q.x;h.y=q.y-16;for(let i=0;i<60;i++)stepGame(G,{});const I=q.idol!==undefined?G.ents.filter(e=>e.k==='idol')[q.idol]:null;
const done=S=>I?S.idols[q.idol]:S.hero.x<q.back;const wall=S=>S.tiles.reduce((a,t)=>a+(t===4),0);
const score=S=>{let v=done(S)?1e5:0;if(S.mode==='out')v-=2000;v+=S.hero.form*100;if(I){v-=Math.hypot(S.hero.x-I.x,S.hero.y-I.y);if(q.crate){v-=wall(S)*300;if(wall(S)&&S.hero.held>=0)v+=100-Math.abs(S.hero.x-(I.x-70));}}else v-=S.hero.x+S.hero.y*.3;return v};
const t0=performance.now();let n=0;while(!done(G)&&performance.now()-t0<50000){let bs=-1e9,ba;for(let k=0;k<60;k++){const S=structuredClone(G),a=[];for(let i=0,m=0;m<80;i++){const z=r(),s={l:z<.42,r:z>.58,jump:r()<.55,yeet:r()<.15,n:5+(r()*20|0)};a.push(s);m+=s.n;}
 for(const s of a)for(let i=0;i<s.n*2&&!done(S);i++)stepGame(S,{...s,yeet:s.yeet&&i<6});const v=score(S);if(v>bs){bs=v;ba=a}}
 let m=0;for(const s of ba)for(let i=0;i<s.n&&m<30;i++,m++)for(let z=0;z<2;z++)stepGame(G,{...s,yeet:s.yeet&&i<3});n++;}
return{done:!!done(G),time:G.time,mode:G.mode}},+process.argv[2])),p.errs);await b.close()})()
