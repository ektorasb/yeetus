// A player with slow, sloppy reactions fights Professor Grumbolt again and again, to see how hard it is. args: FIGHTS FORM DELAY(seconds) MISS(0-1)
const {open}=require('./lib');(async()=>{const{b,p}=await open();
const res=await p.evaluate(async([N,form,delay,miss])=>{QUIET=true;loadLevel(12);const A=BASE.arena,P=PHYS,out=[],causes={};
 let why='';const hurt0=hurt;hurt=(G,d)=>{why=(new Error().stack.match(/at (touchInventor|stepClockwork|stepInventor)/)||[])[1];return hurt0(G,d)};
 for(let run=0;run<N;run++){const r=rng(run*77+5);let G=newGame(form);Object.assign(G.hero,{x:A.x0-60,y:A.floor-24.1});G.cp={x:G.hero.x,y:G.hero.y};for(let i=0;i<20;i++)stepGame(G,{});while(G.mode!=='talk')stepGame(G,{r:1});endTalk(G);
  const D=Math.round(delay*(.7+r()*.6)*60),lag=D/60,old=[],careless={},at=[];let dashT=0,dashD=0,jumpT=0,wait=0,last=form,n=0,through=0,spot=0,veto=[],bad0=[];
  const skip=(k,p=miss)=>careless[k]===undefined?careless[k]=r()<p:careless[k];
  while(G.mode==='play'&&n<60*300){n++;const h=G.hero,b0=G.boss;
   old.push({...b0,falls:b0.falls.map(o=>({...o})),birds:b0.birds.map(o=>({...o})),waves:b0.waves.map(o=>({...o})),rolls:b0.rolls.map(o=>({...o})),drops:G.ents.filter(e=>e.wheel&&e.st==='drop').map(e=>({...e}))});if(old.length>D+1)old.shift();
   const b=old[0],hx=h.x+5,floor=h.ground&&h.y+24>A.floor-2,held=h.held>=0,bar=b.pos/BAR_LEN;let go=0,yeet=false,jump=jumpT-->0,tap=dashT-->0&&dashT%4===3?dashD:0,danger=false;const dash=d=>{dashT=5;dashD=d;tap=d};const hop=s=>{jumpT=Math.round(s*60);jump=true},away=x=>hx<x?(hx>A.x0+18?-1:1):(hx<A.x1-18?1:-1);
   const front=(hx-b.x)*b.dir,toward=-b.dir;                                    // how far in front of it Yeetus stands; the way through it
   {const bad=[];for(const f of b.falls){const left=(f.land-bar)*BAR_LEN-lag;if(left<1.1&&left>-.15&&!skip('f'+f.x+f.land))bad.push([f.x,left])}      // gears coming down: the nearest free spot
    for(const e of b.drops){const q=P.THROW_GRAVITY,H=A.floor-14-e.y,T=(-e.vy+Math.sqrt(e.vy*e.vy+2*q*Math.max(0,H)))/q;if(T<1&&!skip('d'+e.id+b.n))bad.push([e.x+7+e.vx*T,T])}
    const ok=x=>x>A.x0+7&&x<A.x1-7&&bad.every(q=>Math.abs(q[0]-x)>20);if(!bad.length||(spot&&!ok(spot)))spot=0;if(bad.some(q=>Math.abs(q[0]-hx)<20)&&!spot)for(let i=1;i<120&&!spot;i++)for(const d of[1,-1])if(!spot&&ok(hx+i*d))spot=hx+i*d;
    if(spot){danger=true;go=Math.abs(spot-hx)>3?Math.sign(spot-hx):0}else if(bad.length)veto=bad;bad0=bad;}
   for(const o of b.birds){const v=P.INV_BIRD*o.d*(o.back?-1:1),T=(hx-o.x)/v+Math.max(0,o.wait||0)-lag;if(T>.02&&T<.2&&floor&&!skip('b'+o.x0+o.back+(b.beat|0),miss*.6))hop(.3)}
   if(b.st==='bird'&&front>44&&front<150&&floor){const T=(b.beat+.5-bar)*BAR_LEN+(front-30)/P.INV_BIRD-lag;if(T<.19&&T>.02&&!skip('B'+b.beat+b.n,miss*.6))hop(.3)}      // two ticks, then it comes
   for(const o of b.rolls){const v=P.INV_ROLL*o.d,T=(hx-o.x)/v+Math.max(0,.6-o.t)-lag;if(T>.02&&T<.2&&floor&&!skip('r'+o.d+(bar|0),miss*.6))hop(.25)}
   for(const o of b.waves){const v=P.INV_WAVE*o.d,T=(hx-o.x)/v+Math.max(0,P.INV_GATHER-o.t)-lag;if(T>.0&&T<.2&&(hx-o.x)*o.d>0&&floor&&!skip('w'+o.d+b.beat,miss*.6))hop(.25)}
   if(b.st==='swing'&&b.hand<-30&&front>0&&front<110){const left=(b.beat+1.5-bar)*BAR_LEN-lag;                // the hand is up: through under it, in time
     if(left<.42&&left>.05&&!skip('s'+b.beat+b.n)&&!through){through=toward;dash(toward)}}
   if(through){go=through;danger=true;if((hx-b0.x)*through>50||(b0.st==='hit'||b0.st==='apart')||(hx<A.x0+10||hx>A.x1-10))through=0}      // once started, all the way
   if(b.st==='spin'&&Math.abs(front)<110&&!skip('sp'+b.n)){const left=(b.beat+1.25-bar)*BAR_LEN-lag;if(left<.7){go=away(b.x);if(left<.3&&left>.2&&dashT<0)dash(go);danger=true}}
   if((b.st==='squat'||b.st==='hop')&&Math.abs(b0.x-hx)<44&&!skip('q'+b.n+b.beat)){go=hx<b.x?-1:1;danger=true}
   if(b.st==='apart'&&!danger){go=0;const w=G.ents.filter(e=>e.wheel&&e.st==='idle')[0];if(!held&&w){const d=w.x+7-hx;if(Math.abs(d)>12)go=Math.sign(d);else if(h.near>=0&&wait--<=0){yeet=true;wait=10}}danger=true}
   if(!danger){
    if(held){const d=b.x-hx,want=86;
      if(front<0){if(Math.abs(d)<want-24)go=-Math.sign(d);else if(Math.abs(d)>want+34)go=Math.sign(d);else if(h.dir!==Math.sign(d))go=Math.sign(d);else if(wait--<=0&&b.inv<=0){yeet=true;wait=8}if(go&&(hx<A.x0+14&&go<0||hx>A.x1-14&&go>0)&&Math.abs(d)>46){go=0;if(h.dir!==Math.sign(d))go=Math.sign(d);else if(b.inv<=0&&wait--<=0){yeet=true;wait=8}}}
      else if(b.st==='dizzy'){go=toward;if(front<60&&front>30&&wait--<=0){dash(toward);wait=20}}                // the hand is stuck: run through below
      else if(front<96){if((toward>0?hx-A.x0:A.x1-hx)<26&&['idle','bird','toss','hop'].includes(b.st)){through=toward;dash(toward)}else go=-toward;}else if(front>130)go=toward;}      // never into a corner: rather through
    else{const g=G.ents.filter(e=>e.wheel&&e.st==='idle').sort((p,q)=>Math.abs(p.x-hx)-Math.abs(q.x-hx))[0];
      if(g){const d=g.x+7-hx;if(Math.abs(d)>13)go=Math.sign(d);else if(h.dir!==Math.sign(d)&&Math.abs(d)>4)go=Math.sign(d);else if(h.near>=0&&wait--<=0){yeet=true;wait=10}
        if(b.st!=='dizzy'&&(b.x-hx)*go>0&&Math.abs(b.x-hx)<70&&(g.x+7-b.x)*go>0){if(b.st==='swing'||b.st==='toss')go=-go;}}
      else if(front>0&&front<90)go=away(b.x);}
   }
   if(!through&&(veto.length?veto:bad0).some(q=>q[1]<.6&&Math.abs(q[0]-hx)>=20&&Math.abs(q[0]-hx)<32&&(q[0]-hx)*go>0))go=0;veto=[];      // not into where a gear comes down
   const inp={l:go<0,r:go>0,jump:!!jump,yeet,tap};stepGame(G,inp);if(G.mode==='play')stepGame(G,{...inp,tap:0});if(h.form<last)at.push(why+b0.phase+b0.st);last=h.form;}
  if(G.mode==='out')at.push('LOST'+G.boss.phase);out.push([G.mode==='talk'?1:0,G.time,G.boss.hp]);for(const c of at)causes[c]=(causes[c]||0)+1}
 const w=out.filter(o=>o[0]);return{won:w.length+'/'+N,time:w.length?w.reduce((a,o)=>a+o[1],0)/w.length:0,lostAt:out.filter(o=>!o[0]).map(o=>o[2]).join(''),slow:out.filter(o=>o[1]>200).length,causes}},[+process.argv[2]||30,+process.argv[3]||2,+process.argv[4]||.25,+process.argv[5]||.1]);
console.log(process.argv.slice(2).join(' '),JSON.stringify(res),p.errs);await b.close()})()
