// A player with slow, sloppy reactions fights Captain Skarl again and again, to see how hard it is. args: FIGHTS FORM DELAY(seconds) MISS(0-1)
const {open}=require('./lib');(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([N,form,delay,miss])=>{QUIET=true;loadLevel(7);const A=BASE.arena,P=PHYS,out=[],causes={},phT=[0,0,0];
 let why='';const hurt0=hurt;hurt=(G,d)=>{why=(new Error().stack.match(/at (touchCaptain|blast|stepBalls)/)||[])[1];return hurt0(G,d)};for(let run=0;run<N;run++){const r=rng(run*77+5);let G=newGame(form);const fire=G.ents.find(e=>e.k==='fire'&&e.part===A.part);G.hero.x=fire.x+3;G.hero.y=A.floor-24;for(let i=0;i<20;i++)stepGame(G,{});while(G.mode!=='talk')stepGame(G,{r:1});endTalk(G);
  const D=Math.round(delay*(.7+r()*.6)*60),lag=D/60,off=(r()-.5)*36,old=[],careless={},at=[];let jumpT=0,wait=0,last=form,n=0,gl=0;
  const skip=(k,p=miss)=>careless[k]===undefined?careless[k]=r()<p:careless[k];
  while(G.mode==='play'&&n<60*240){n++;const h=G.hero,b0=G.boss;phT[b0.phase-1]++;
   old.push({...b0,balls:b0.balls.map(o=>({...o})),kegs:G.ents.filter(e=>e.keg&&e.st!=='gone').map(e=>({...e}))});if(old.length>D+1)old.shift();
   const b=old[0],hx=h.x+5,floor=h.ground&&h.y+24>A.floor-2,held=h.held>=0;let go=0,yeet=false,jump=jumpT-->0,danger=false;const hop=s=>{jumpT=Math.round(s*60);jump=true},away=x=>hx<x?(hx>A.x0+16?-1:1):(hx<A.x1-16?1:-1);
   for(const o of b.balls){const v=P.BALL_SPEED[b.phase-1],T=((hx-o.x)*o.d-lag*v)/v;if(T>0&&T<.22&&floor&&!skip('b'+b.n+o.d,miss*.6))hop(.25)}
   if(b.st==='charge'&&b.t>P.CAP_WINDUP[b.phase-1]){const v=P.CAP_DASH[b.phase-1],T=((hx-b.x)*b.dir-lag*v)/v;if(T>.1&&T<.5&&floor&&!skip('c'+b.n))hop(.45);if(!floor&&T<.4){go=-b.dir;danger=true}}
   for(const e of b.kegs)if(e.id!==h.held&&Math.abs(e.x+7-hx)<40&&(e.st==='drop'&&Math.abs(e.x+7-hx)<20||e.st==='idle'&&e.fuse<.9)&&!skip('k'+e.id+Math.round(b.n))){go=away(e.x+7);danger=true}
   if(b.phase!==2&&b.st!=='dizzy'&&b.st!=='charge'&&Math.abs(b.x-hx)<44){go=hx<b.x?-1:1;if((go<0?hx<A.x0+20:hx>A.x1-20)&&floor){go=-go;hop(.4)}danger=true}
   if(!danger){
    if(b.phase===2){ // to the nearer wind, up, glide over, slam
     const vs=ventsOf(A),v=[(vs[0]+vs[1]+1)*8,(vs[2]+vs[3]+1)*8].sort((p,q)=>Math.abs(p-hx)-Math.abs(q-hx))[0],d=b0.x-hx;
     if(held)yeet=n%8<2;
     else if(h.y+24<A.floor-150&&Math.abs(d)<190||gl>0&&h.y+24<b0.y-50){gl=1;go=Math.abs(d)>4?Math.sign(d):0;jump=Math.abs(d)>16;if(Math.abs(d)<=14&&h.glide)jump=false;}
     else{gl=0;if(Math.abs(v-hx)>7)go=Math.sign(v-hx);if(h.ground&&Math.abs(v-hx)<20)hop(.2)}
    }else if(b.phase===3&&b.st==='dizzy'&&!held){const d=b.x-hx;if(Math.abs(d)>12)go=Math.sign(d);if(floor&&Math.abs(d)<66)hop(.4);if(!h.ground&&Math.abs(d)<16&&h.vy>-60&&!jump)jump=true;}
    else if(held){const d=b.x-hx,want=80+off;if(b.phase===3&&b.st!=='dizzy'&&G.ents[h.held].fuse>1)go=0;else if(Math.abs(d)<want-26)go=d>0?-1:1;else if(Math.abs(d)>want+30)go=Math.sign(d);else if(h.dir!==Math.sign(d))go=Math.sign(d);else if(wait--<=0){yeet=true;wait=8}if(G.ents[h.held].fuse<.7&&n%6<2)yeet=true;}
    else if(b.phase===1){const g=G.ents.filter(e=>e.keg&&e.st==='idle'&&e.fuse>1.1&&Math.abs(e.x+7-b.x)>46).sort((p,q)=>Math.abs(p.x-hx)-Math.abs(q.x-hx))[0];
     if(g){const d=g.x+7-hx;if(Math.abs(d)>13)go=Math.sign(d);else if(h.dir!==Math.sign(d)&&Math.abs(d)>4)go=Math.sign(d);else if(h.near>=0&&wait--<=0){yeet=true;wait=10}}}
   }
   const inp={l:go<0,r:go>0,jump:!!jump,yeet};stepGame(G,inp);if(G.mode==='play')stepGame(G,inp);if(h.form<last)at.push(why+b0.phase+b0.st+(Math.abs(b0.x-h.x-5)<20?'near':'')+(h.ground?'G':h.vy<0?'up':'dn'));last=h.form;}
  if(G.mode==='out')at.push('LOST:'+why+G.boss.phase);out.push([G.mode==='talk'?1:0,G.time,G.boss.hp]);for(const c of at)causes[c]=(causes[c]||0)+1}
 const w=out.filter(o=>o[0]);return{won:w.length+'/'+N,time:w.length?w.reduce((a,o)=>a+o[1],0)/w.length:0,lostAt:out.filter(o=>!o[0]).map(o=>o[2]).join(''),slow:out.filter(o=>o[1]>200).length,phase:phT.map(v=>+(v/60/N).toFixed(1)),causes}},[+process.argv[2]||30,+process.argv[3]||2,+process.argv[4]||.25,+process.argv[5]||.1]);
console.log(process.argv.slice(2).join(' '),JSON.stringify(res),p.errs);await b.close()})()
