
// With every crate removed, can wall jumps get past a puzzle? args: which [boost: with the ability always on]. Expect "past":false
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(process.argv[2],JSON.stringify(await p.evaluate(async([g,boost])=>{QUIET=true;const L=[[0,1,14,23],[0,3,8,23],[1,1,8,27],[1,4,8,26],[1,4,27,42],[0,1,8,0]][g];if(L[0])loadLevel(L[0]);const r=rng(g+11),px=LEVEL.parts.slice(0,L[1]).reduce((a,q)=>a+q.width,0)*16;
let best=0,ok=false,idol=false;const t0=performance.now();
while(performance.now()-t0<42000&&!ok){let G=newGame();G.ents.forEach(e=>{if(e.k==='crate'||e.foe){e.st='gone';e.hy=9000;e.hx=-9000;e.t=-1e9}});if(boost){dropForm=()=>true;G.hero.form=3;G.hero.pow=1e9}const h=G.hero;h.x=px+L[2]*16;h.y=0;for(let y=19;y>0;y--)if(isSolid(tileAt(G,(px>>4)+L[2],y))&&!isSolid(tileAt(G,(px>>4)+L[2],y-1))&&!isSolid(tileAt(G,(px>>4)+L[2],y-2))){h.y=y*16-24;break}G.safe={x:h.x,y:h.y};G.cp={...G.safe};
const goal=px+L[3]*16,I=L[3]?null:G.ents.find(e=>e.k==='idol');
for(let n=0;n<14&&!ok;n++){let bs=-1e9,ba;for(let k=0;k<50;k++){const S=structuredClone(G),a=[];for(let m=0;m<90;){const z=r(),s={l:z<.45,r:z>.5,jump:r()<.6,n:4+(r()*18|0)};a.push(s);m+=s.n}
let hi=999;for(const s of a)for(let i=0;i<s.n*2;i++){stepGame(S,s);hi=Math.min(hi,S.hero.y)}
const v=(I?-Math.hypot(S.hero.x-I.x,S.hero.y-I.y)*2:S.hero.x-Math.max(0,S.hero.x-goal)*0)-(n%2?S.hero.y*1.5+hi:0)-(S.mode==='out'?900:0)+r()*30+(I&&S.idols[0]?1e4:0);if(v>bs){bs=v;ba=a}}
for(const s of ba)for(let i=0;i<s.n;i++)stepGame(G,s);best=Math.max(best,(h.x-px)/16);if(I?G.idols[0]:h.x>goal&&G.mode==='play'&&h.ground)ok=true}}
return{past:ok,furthest:+best.toFixed(1),wanted:L[3]}},[+process.argv[2],process.argv[3]])),p.errs);await b.close()})()
