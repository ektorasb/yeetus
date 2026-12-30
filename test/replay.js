// Plays a recorded run and lays pictures from it side by side. args: LEVEL PICTURES FORM OUT [from to, 0 to 1]. Prints the result and the time one frame takes
const {open}=require('./lib'),fs=require('fs');(async()=>{const[L,N=9,F=0,out='/tmp/replay.png',A=0,B=1]=process.argv.slice(2);const{b,p}=await open({d:3});
const rec=JSON.parse(fs.readFileSync(`/tmp/rec${L}.json`));
const r=await p.evaluate(([rec,L,N,F,A,B])=>{for(let i=0;i<LEVELS.length;i++)best[i]=999;__f(3);ui.touch=true;const t0=performance.now();begin(L);const load=performance.now()-t0;__f(1);if(F)game.hero.form=F;
 const W=N>1?Math.min(3,N):1,H=Math.ceil(N/W),c=mk(VW*W,VH*H),x=c2d(c);let k=0,slow=0,sum=0,worst=[];const at=[...Array(N).keys()].map(i=>Math.floor(rec.length*(A+(B-A)*(i+.5)/N)));
 rec.forEach((v,i)=>{if(v<0)endTalk(game);else{if(v&1&&!input.left)arrowTaps.push(-1);if(v&2&&!input.right)arrowTaps.push(1);input.left=!!(v&1);input.right=!!(v&2);input.jump=!!(v&4);input.yeet=!!(v&8);const t=performance.now();__f(1);const d=performance.now()-t;sum+=d;worst.push(d);}if(at.includes(i)){x.drawImage(game.mode==='talk'?buf:buf,(k%W)*VW,Math.floor(k/W)*VH);k++;}});
 worst.sort((a,b)=>b-a);const m=game.mode;return{u:c.toDataURL(),mode:m,time:game.time,load:Math.round(load),frame:+(sum/rec.length).toFixed(2),worst:worst.slice(0,5).map(v=>Math.round(v)),x:game.hero.x/16}},[rec,+L,+N,+F,+A,+B]);
fs.writeFileSync(out,Buffer.from(r.u.split(',')[1],'base64'));delete r.u;console.log(L,JSON.stringify(r),p.errs.slice(0,5));await b.close()})()
