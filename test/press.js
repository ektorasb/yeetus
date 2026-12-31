// Dashing under the presses of levels 10, 11 and 13: from every distance and at every moment. A press must never go through Yeetus, and a dash must never hurt.
// Prints for each press how often he comes out on the other side: with a dash, by running, and by running after the stop bell. Every line must say ok
const {open}=require('./lib');(async()=>{const{b,p}=await open({d:1});
const out=await p.evaluate(()=>{QUIET=true;const res=[],ok=(n,q,x='')=>res.push((q?'ok   ':'FAIL ')+n+'  '+x);
 for(const L of LEVELS.map((v,i)=>i).filter(i=>LEVELS[i].chapter===3)){loadLevel(L);BASE.ents.forEach((e,id)=>{if(e.k!=='press')return;
  const every=e.every,n={dash:0,run:0,rest:0},all={dash:0,run:0,rest:0};let deep=0,hurtDash=0,hurtRun=0,late=0,wait=0;
  for(const how of['dash','run','rest'])for(let back=2;back<=30;back+=4)for(let q=0;q<24;q++){
   const G=newGame(3),H=G.hero,E=G.ents[id];G.ents.forEach(o=>{if(o.foe||o.k==='crate')o.st='gone'});Object.assign(H,{x:E.x-H.w-back,y:E.lo-H.h-.01,ground:true});
   G.m=(q/24*every+(-E.at%every+every)%every+every)*BEAT;E.bot=pressAt(E,G.m/BEAT);if(how==='rest')G.bell=PHYS.BELL_BEATS*BEAT;const m0=G.m;all[how]++;let out=false,far=0;
   for(let i=0;i<120*.75;i++){const was=H.form;stepGame(G,{r:1,l:0,jump:0,yeet:0,tap:how==='dash'&&(i===1||i===4)?1:0});
    const inX=Math.min(H.x+H.w,E.x+E.w)-Math.max(H.x,E.x),inY=E.bot-H.y;if(inX>0&&inY>0&&G.mode==='play')deep=Math.max(deep,Math.min(inX,inY));
    if(H.form<was){if(how==='dash'&&H.x<E.x+E.w&&H.dashWait>PHYS.DASH_WAIT-PHYS.DASH_GRACE)hurtDash++;if(how!=='rest')hurtRun++;break;}
    if(E.wait>0)wait++;if(H.x>=E.x+E.w){n[how]++;break;}}
   }
  const name='level '+(L+1)+' press at column '+E0(e)+', '+e.w/16+' wide';
  ok(name+': never goes through him',deep<=6.1,deep.toFixed(1)+' px');ok(name+': a dash never hurts',!hurtDash,`dash ${n.dash}/${all.dash}, running ${n.run}/${all.run}, bell ${n.rest}/${all.rest}`);
 });}function E0(e){return Math.round(e.x/16)}return res;});
console.log(out.join('\n'),p.errs);process.exitCode=out.some(q=>q.startsWith('FAIL'))||p.errs.length?1:0;await b.close()})()
