// Level 3: can a chimney be passed without wall jumps (crates allowed)? args: 0-5 [boost: with the ability always on]. Expect "past":false
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(process.argv[2],JSON.stringify(await p.evaluate(([g,boost])=>{QUIET=true;loadLevel(2);PHYS.WALL_ON=false;const[sx,sy,gx,gy]=[[12,28,22,21],[45,21,54,13],[60,13,67,6],[128,19,142,10],[172,10,184,4],[258,23,270,6]][g],r=rng(g+3),t0=performance.now();let ok=false,hi=99;
while(performance.now()-t0<40000&&!ok){const G=newGame(3),h=G.hero;if(boost){dropForm=()=>true;G.hero.form=3;G.hero.pow=1e9}h.x=sx*16;h.y=sy*16-8;G.cp={x:h.x,y:h.y};
 for(let n=0;n<25&&!ok;n++){let bs=-1e9,ba;for(let k=0;k<50;k++){const S=structuredClone(G),a=[];for(let m=0;m<100;){const z=r(),s={l:z<.42,r:z>.5,jump:r()<.6,yeet:r()<.2,n:4+(r()*18|0)};a.push(s);m+=s.n}
  let top=99;for(const s of a)for(let i=0;i<s.n*2;i++){stepGame(S,{...s,yeet:s.yeet&&i<6});if(S.mode==='play')top=Math.min(top,(S.hero.y+24)/16)}
  const v=-top*20-Math.abs(S.hero.x/16-(n%4===3?gx-8:gx-3))*4-(S.mode==='out'?500:0)+r()*30+(S.hero.held>=0?15:0);if(v>bs){bs=v;ba=a}}
  for(const s of ba)for(let i=0;i<s.n*2;i++){stepGame(G,{...s,yeet:s.yeet&&i<6});const f=(h.y+24)/16;if(G.mode==='play'&&h.x>(gx-8)*16&&h.x<(gx+12)*16)hi=Math.min(hi,f);if(G.mode==='play'&&h.ground&&h.x>=gx*16-8&&h.x<(gx+14)*16&&f<=gy+1.05)ok=true}}}
return{past:ok,highest:+hi.toFixed(1),wanted:gy+1}},[+process.argv[2],process.argv[3]])),p.errs);await b.close()})()
