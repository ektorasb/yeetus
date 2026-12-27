// A player with slow, sloppy reactions fights the golem again and again, to see how hard it is. args: FIGHTS FORM DELAY(seconds) MISS(0-1)
const {open}=require('./lib');(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([N,form,delay,miss])=>{QUIET=true;loadLevel(3);const A=BASE.arena,out=[],causes={};
 for(let run=0;run<N;run++){const r=rng(run*77+5);let G=newGame(form);const fire=G.ents.find(e=>e.k==='fire'&&e.part===A.part);G.hero.x=fire.x+3;G.hero.y=A.floor-24;for(let i=0;i<20;i++)stepGame(G,{});while(G.mode!=='talk')stepGame(G,{r:1});endTalk(G);
  const lag=delay*(.7+r()*.6),D=Math.round(lag*60),off=(r()-.5)*36,old=[];let idle=0;for(let i=0,k=r()*90|0;i<k;i++)stepGame(G,{});let press={jump:0,yeet:0},wait=0,side=1,shaft=0,hits=0,last=form,careless={};const at=[];
  const skip=(k,p=miss)=>{if(careless[k]===undefined)careless[k]=r()<p;return careless[k]};
  let n=0;while(G.mode==='play'&&n<60*240){n++;
   const h=G.hero,b0=G.boss;old.push({x:b0.x,st:b0.st,t:b0.t,aim:b0.aim,dir:b0.dir,phase:b0.phase,spikes:b0.spikes,n:b0.n,combo:b0.combo,waves:b0.waves.map(w=>({x:w.x,d:w.d})),drops:b0.drops.map(d=>({...d}))});if(old.length>D+1)old.shift();
   const b=old[0],hx=h.x+5,onF=h.ground&&h.y+24>A.floor-2;let go=0,jump=press.jump>0,yeet=false;press.jump--;
   const id=b.st+b.n+b.combo;const hold=(s)=>{press.jump=Math.round(s*60);jump=true};
   const away=x=>hx<x?(hx>A.x0+16?-1:1):(hx<A.x1-16?1:-1);
   let danger=false;
   // things to run from
   if(b.st==='slam'&&b.t<PHYS.GOLEM_RAISE[b.phase-1]&&Math.abs(b.aim-hx)<34&&!skip('s'+id)){go=away(b.aim+(b.x<b.aim?-4:4));danger=true}
   for(const d of[...b.drops,...G.ents.filter(e=>e.gem&&e.st==='drop').map(e=>({x:e.x+7,t:1}))])if(d.t>-.1&&Math.abs(d.x-hx)<17){go=away(d.x);danger=true}
   if(b.st==='charge'&&!skip('c'+b.n)){const left=hx<b.x;if(hx>A.l-8&&hx<A.r+8){go=b.dir<0?(left?-1:(hx-b.x>40?0:1)):(left?(b.x-hx>40?0:-1):1);danger=true}}
   if(['idle','walk','slam','rain','spikes'].includes(b.st)&&Math.abs(b.x-hx)<44&&h.y+24>A.floor-90){go=hx<b.x?-1:1;danger=true}
   for(const w of b.waves){const T=((hx-w.x)*w.d-lag*PHYS.WAVE_SPEED[b.phase-1])/(PHYS.WAVE_SPEED[b.phase-1]);if(T>0&&T<.2&&onF&&!skip('w'+id+w.d,miss*.6))hold(.22)}
   if(b.spikes>=0&&b.spikes+lag>PHYS.SPIKE_WARN-.14+(r()-.5)*.06&&b.spikes+lag<PHYS.SPIKE_WARN+.1&&onF&&!skip('p'+b.n))hold(.4);
   const held=h.held>=0;
   if(!danger){
    if(b.phase<3){
     if(held){const d=b.x-hx,want=(b.phase===2?72:85)+off;if(Math.abs(d)<want-26)go=d>0?-1:1;else if(Math.abs(d)>want+30)go=Math.sign(d);else if(h.dir!==Math.sign(d))go=Math.sign(d);
       else if(b.phase===1||(h.ground?(hold(.3),false):h.vy>-190&&h.y+24<A.floor-20)){if(wait--<=0){yeet=true;wait=8}}}
     else{const g=G.ents.filter(e=>e.gem&&e.st==='idle'&&(Math.abs(e.x+7-b.x)>46)&&e.y+14>A.floor-4).sort((p,q)=>Math.abs(p.x-hx)-Math.abs(q.x-hx))[0];
       if(g){const d=g.x+7-hx;if(Math.abs(d)>13)go=Math.sign(d);else if(h.dir!==Math.sign(d)&&Math.abs(d)>4)go=Math.sign(d);else if(h.near>=0&&wait--<=0){yeet=true;wait=10}}
       else if(Math.abs(b.x-hx)<100)go=hx<b.x?(hx>A.x0+30?-1:0):(hx<A.x1-30?1:0);}
    }else if(b.spikes<0||!onF){ // climb the nearer shaft, wait on the pillar, slam
     const L=Math.abs(hx-A.l)<Math.abs(hx-A.r)||hx<A.l,px=L?A.l-16:A.r+16,wx=L?A.x0+16:A.x1,top=A.floor-112,on=h.ground&&h.y+24<=top+1,s=L?-1:1;
     if(on||(h.y+24<top+2&&Math.abs(hx-px)<90)){const hd=b.x+b.dir*13;
       if(on){if(Math.abs(hd-px)<72&&b.st!=='rain'){go=Math.sign(hd-hx);if(Math.abs(hx-px)>8)hold(.12)}else go=Math.abs(hx-px)>4?Math.sign(px-hx):0}
       else{go=Math.abs(hd-hx)>5?Math.sign(hd-hx):0;if(Math.abs(hd-hx)<17&&!jump&&h.vy>-60)jump=true}}
     else{const inS=L?hx<A.l-32:hx>A.r+32;if(!inS)go=s;
       else if(h.ground){go=side;hold(.3)}
       else if(h.slide){side=-h.slide;if(wait--<=0){hold(.28);wait=5+r()*8|0}go=h.slide}
       else go=h.lock>0?Math.sign(h.vx):Math.sign(h.vx)||side;
       if(h.y+30<top&&!on)go=-s}}
   }
   if(idle<=0&&r()<.006)idle=10+r()*30|0;if(idle-->0&&!danger){go=0;yeet=false}
   const inp={l:go<0,r:go>0,jump:!!jump,yeet};stepGame(G,inp);if(G.mode==='play')stepGame(G,inp);
   if(h.form<last){hits++;at.push(b0.st+b0.phase+(b0.spikes>1?'*':''))}last=h.form;
  }
  if(G.mode==='out')at.push('LOST:'+G.boss.st+G.boss.phase+(G.boss.spikes>1?'*':''));out.push([G.mode==='talk'?1:0,G.time,G.boss.hp]);for(const c of at)causes[c]=(causes[c]||0)+1}
 const w=out.filter(o=>o[0]);return{won:w.length+'/'+N,time:w.length?w.reduce((a,o)=>a+o[1],0)/w.length:0,lostAt:out.filter(o=>!o[0]).map(o=>o[2]).join(''),slow:out.filter(o=>o[1]>200).length,causes}},[+process.argv[2]||30,+process.argv[3]||2,+process.argv[4]||.25,+process.argv[5]||.1]);
console.log(process.argv.slice(2).join(' '),JSON.stringify(res),p.errs);await b.close()})()
