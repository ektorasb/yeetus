// The dash: rules, what must not set it off, and real touches and keys. Chapters 1 and 2 must not have it
const {open}=require('./lib');const ok=(n,v,x)=>{console.log(v?'ok  ':'FAIL',n,x===undefined?'':JSON.stringify(x));if(!v)process.exitCode=1;};
(async()=>{const{b,c,p}=await open({d:2});
await p.evaluate(()=>{window.level=(map,chapter=3,rows=30)=>{LEVELS.push({name:'T',rows,look:'harborMorning',chapter,parts:[{name:'x',width:70,top:rows-map.length,hints:[],map}]});loadLevel(LEVELS.length-1);LEVELS.pop();const G=newGame(1);for(let i=0;i<40;i++)stepGame(G,{});return G};
 window.st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};window.flat=(x='     P',n=14)=>[...Array(n).fill(''),x,'#'.repeat(70)];
 window.two=(G,d,gap=8,i={})=>{st(G,1,{...i,tap:d});st(G,gap,i);st(G,1,{...i,tap:d})};});
const r=await p.evaluate(()=>{QUIET=true;const o={},P=PHYS;let G,h,x;
 for(const ch of[1,2,3]){G=level(flat(),ch);h=G.hero;x=h.x;two(G,1);st(G,60);o['ch'+ch]=+((h.x-x)/16).toFixed(1)}
 const tap=(list)=>{G=level(flat('               P'));h=G.hero;x=h.x;for(const[d,wait]of list){st(G,1,{tap:d});st(G,wait)}return h.dashWait>0||Math.abs(h.x-x)>2};
 o.single=tap([[1,60]]);o.slow=tap([[1,36],[1,2]]);o.quick=tap([[1,28],[1,2]]);o.other=tap([[1,8],[-1,8],[1,2]]);o.left=tap([[-1,8],[-1,2]]);
 // in the air: height stays, one per jump, falls on afterwards
 G=level(flat('     P',26),3,40);h=G.hero;h.y-=250;h.ground=false;h.coyote=0;st(G,20);two(G,1,4,{jump:1});const y=h.y;let same=true;while(h.dash>0){if(h.y!==y)same=false;st(G,1,{jump:1})}const n1=h.dashes;st(G,40);two(G,1,4);const again=h.dash>0,air=!h.ground;st(G,200);const back=h.dashes;two(G,1,4);o.air=[same,n1,air,again,back,h.dash>0];
 // over a gap without falling, then a normal fall
 G=level([...Array(8).fill(''),'     P','#'.repeat(10)+'   '+'#'.repeat(57),...Array(5).fill('')]);h=G.hero;h.x=9*16-6;two(G,1,2,{r:1});st(G,60,{r:1});o.gap=[h.ground,h.x>13*16,G.mode];
 // walls: stops, no dash into the wall he stands at, the wall gives it back, the same wall once
 G=level([...Array(14).fill('            @@@'),'     P      @@@','#'.repeat(70)]);h=G.hero;h.x=9*16;two(G,1,2);st(G,60);const at=h.x;h.dashWait=0;two(G,1,2);o.wall=[Math.abs(at-(12*16-10))<1,h.dash<=0];
 // enemies and thorns can't hurt him meanwhile
 for(const[c,k]of[['u','urn'],['t','thorn'],['r','barrel'],['e','jar']]){G=level(flat('     P  '+c));h=G.hero;h.form=2;const e=G.ents.find(q=>q.k===k);e.x=h.x+30;e.vx=0;two(G,1,2);let hit=false;for(let i=0;i<24;i++){st(G,1);if(h.form<2)hit=true}o[k]=!hit&&h.x>e.x+e.w-4}
 G=level(flat('     P  t'));h=G.hero;h.form=2;const e=G.ents.find(q=>q.k==='thorn');for(let i=0;i<300&&h.form===2;i++){st(G,1,{r:1})}o.normalHurts=h.form===1;
 G=level([...flat().slice(0,14),'         P','#'.repeat(12)+'^^^'+'#'.repeat(55)]);h=G.hero;h.form=2;h.x=12*16-9;two(G,1,2);st(G,60);o.thorns=[h.form,h.ground];
 // presses while the picture stands still for a moment are kept
 G=level(flat());h=G.hero;st(G,1,{tap:1});G.stop=.06;st(G,3);st(G,1,{tap:1});st(G,10);o.freeze=h.dash>0;
 // steering back stops it, a jump out of it goes further than a plain one
 G=level(flat());h=G.hero;x=h.x;two(G,1,2);st(G,4);st(G,30,{l:1});o.brake=+((h.x-x)/16).toFixed(1);
 const far=d=>{G=level(flat('          P'));h=G.hero;st(G,40,{r:1});if(d)two(G,1,2,{r:1});st(G,8,{r:1});x=h.x;st(G,45,{r:1,jump:1});while(!h.ground)st(G,1,{r:1});return+((h.x-x)/16).toFixed(1)};o.leap=[far(0),far(1)];
 // hit, fall and a new start end it
 G=level(flat());h=G.hero;h.form=2;st(G,1);h.dash=0;h.dashWait=0;hurt(G,1);two(G,1,2);o.stunned=h.dash<=0;
 // gliding goes on after it, side wind still carries him
 G=level([...Array(4).fill(''),'     P','#'.repeat(10),...Array(10).fill('')]);h=G.hero;h.x=9*16;h.y-=60;h.ground=false;h.coyote=0;h.wCoy=0;h.jbuf=0;h.pj=true;st(G,50,{jump:1,r:1});const g1=h.glide;two(G,1,4,{jump:1,r:1});const g2=h.glide;st(G,60,{jump:1,r:1});o.glide=[g1,g2,h.glide];
 G=level([...Array(4).fill(''),'          >>>>>>>>>>>>>>>>>>>>>>>','          >>>>>>>>>>>>>>>>>>>>>>>','          >>>>>>>>>>>>>>>>>>>>>>>',...Array(8).fill(''),'     P','#'.repeat(70)]);h=G.hero;h.x=8*16;h.y=(30-17+4.4)*16;h.ground=false;two(G,1,2,{jump:1,r:1});st(G,70,{jump:1,r:1});o.wind=[h.glide,Math.round(h.vx)];
 // a carried crate stays in hand
 G=level(flat('     PC'));h=G.hero;st(G,6,{r:1});st(G,20);st(G,3,{yeet:1});st(G,30);two(G,1,2);st(G,60);o.carry=h.held>=0;
 return o});
ok('only from chapter 3 on',r.ch1===0&&r.ch2===0&&r.ch3>3.5&&r.ch3<5,[r.ch1,r.ch2,r.ch3]);ok('one tap, two slow taps or left in between: no dash',!r.single&&!r.slow&&!r.other,[r.single,r.slow,r.other]);ok('two quick taps, both ways',r.quick&&r.left);
ok('in the air: no falling, once per jump, back on the ground',r.air.join()==='true,0,true,false,1,true',r.air);ok('carries over a gap of 3',r.gap.join()==='true,true,play',r.gap);ok('stops at a wall, not wasted on it',r.wall.join()==='true,true',r.wall);
ok('slips past every enemy',r.urn&&r.thorn&&r.barrel&&r.jar,[r.urn,r.thorn,r.barrel,r.jar]);ok('without a dash they still hurt',r.normalHurts);ok('over thorns',r.thorns.join()==='2,true',r.thorns);ok('a tap during a freeze counts',r.freeze);ok('steering back brakes it',r.brake<3,r.brake);ok('jumping out of it goes further',r.leap[1]>r.leap[0]+1.2,r.leap);ok('not while hurt',r.stunned);
ok('glide goes on after it',r.glide.join()==='1,0,1',r.glide);ok('wind still carries him after it',r.wind[0]===1&&r.wind[1]>180,r.wind);ok('works with a crate in hand',r.carry);
// real touches on the first level, made a chapter 3 level for the test
const cdp=await c.newCDPSession(p),send=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts}),f=n=>p.evaluate(n=>__f(n),n);
for(const[swap,size]of[[false,1],[true,1],[false,0],[false,2]]){
 await p.evaluate(([s,z])=>{QUIET=false;ui.swap=s;ui.size=z;LEVELS[0].dash=true;best.fill(50);begin(0);ui.touch=true;__f(40)},[swap,size]);
 const pos=k=>p.evaluate(k=>{const q=buttons()[k];return{x:q.x*view.scale+view.left,y:q.y*view.scale+view.top,id:k.length}},k),S=()=>p.evaluate(()=>({dash:game.hero.dash>0,dir:game.hero.dashDir,wait:game.hero.dashWait>0,x:game.hero.x/16,vx:Math.round(game.hero.vx)}));
 const L=await pos('left'),R=await pos('right'),J=await pos('jump'),press=async(q,on,off)=>{await send('touchStart',[q]);await f(on);await send('touchEnd',[]);await f(off)},n=`${swap?'swapped sides, ':''}${['small','normal','large'][size]} buttons: `;
 await press(R,5,4);await send('touchStart',[R]);await f(2);const a=await S();await f(30);const a2=await S();await send('touchEnd',[]);await f(30);ok(n+'two taps right, then holding runs on',a.dash&&a.dir===1&&a2.vx===132,[a,a2]);
 await press(L,5,4);await send('touchStart',[L]);await f(2);const l=await S();await send('touchEnd',[]);await f(40);ok(n+'two taps left',l.dash&&l.dir===-1,l);
 await press(R,5,12);await press(R,2,1);const q=await S();await f(30);ok(n+'two slower taps: just steps',!q.wait,q);
 await send('touchStart',[R]);await f(4);await send('touchMove',[{...L,id:R.id}]);await f(4);await send('touchMove',[R]);await f(3);const w=await S();await send('touchEnd',[]);await f(40);ok(n+'a thumb sliding over the arrows: no dash',!w.wait,w);
 await send('touchStart',[J]);await f(8);await send('touchStart',[J,{...R,id:9}]);await f(3);await send('touchEnd',[{...R,id:9}]);await f(3);await send('touchStart',[J,{...R,id:9}]);await f(2);const j=await S();const gr=await p.evaluate(()=>game.hero.ground);await send('touchEnd',[]);await f(60);ok(n+'in the air with JUMP held',j.dash&&!gr,j);
}
await p.evaluate(()=>{ui.swap=false;ui.size=1;begin(0);__f(40)});const key=async(k,on,off)=>{await p.keyboard.down(k);await f(on);await p.keyboard.up(k);await f(off)};await key('ArrowRight',4,4);await p.keyboard.down('ArrowRight');await f(2);ok('keyboard',await p.evaluate(()=>game.hero.dash>0));await p.keyboard.up('ArrowRight');
await p.evaluate(()=>{delete LEVELS[0].dash;begin(0);__f(40)});await key('ArrowRight',4,4);await key('ArrowRight',2,0);ok('level 1 as it is: no dash',await p.evaluate(()=>game.hero.dash<=0&&game.hero.dashWait<=0));
ok('no errors',!p.errs.length,p.errs);await b.close()})()
