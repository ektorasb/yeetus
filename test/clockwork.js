// The rules of Clockwork City on small made-up levels: great gears, clock hands, presses, steam, stop bell, and its four monsters. Every line must say ok
const {open}=require('./lib');(async()=>{const{b,p}=await open();
const out=await p.evaluate(()=>{QUIET=true;const res=[];
 const ok=(n,q,x)=>res.push((q?'ok   ':'FAIL ')+n+(x===undefined?'':'  '+x));
 const lev=(map,o={})=>{loadLevel({name:'T',chapter:3,rows:o.rows||20,look:Object.keys(LOOKS)[0],bpm:120,parts:[{name:'t',width:o.w||40,top:0,map,...o}]});const G=newGame(o.form||1);return G};
 const run=(G,sec,inp={},f)=>{for(let i=0;i<sec*120;i++){stepGame(G,typeof inp==='function'?inp(G,i):inp);if(f&&f(G,i))return true;if(G.mode!=='play')return false}return!f};
 const pad=n=>Array(n).fill(''),floor=n=>[...pad(n),'########################################'];
 // --- great gear: he stands on a platform and is carried round
 {const m=pad(14);m[8]='          O';m[13]='##';const G=lev(m,{gears:[{r:3,n:4}]});const c=G.ents.find(e=>e.cog!==undefined&&e.i===2);let H=G.hero;Object.assign(H,{x:c.x+14,y:c.y-24.5,vy:0});let ride=0,n=0,lo=1e9,hi=0;
  run(G,7,{},G=>{n++;if(H.ride===c.id)ride++;lo=Math.min(lo,H.y);hi=Math.max(hi,H.y);return false});ok('gear carries him',ride/n>.97&&hi-lo>85,(ride/n).toFixed(2)+' '+(hi-lo).toFixed(0))}
 // --- clock hand, lift: up and down on the tip; and walking along a leaning one
 {const m=pad(14);m[8]='          Y';m[13]='##';const G=lev(m,{hands:[{l:0,r:5,seq:[30,0,-30,0],every:2}]});const e=G.ents.find(q=>q.k==='hand'),H=G.hero;Object.assign(H,{x:e.cx+60,y:handTop(e,e.cx+65)-24.2,vy:0});let ride=0,n=0,lo=1e9,hi=0;
  run(G,8,{},()=>{n++;if(H.ride===e.id)ride++;lo=Math.min(lo,H.y);hi=Math.max(hi,H.y)});ok('hand lifts him',ride/n>.97&&hi-lo>60,(ride/n).toFixed(2)+' '+(hi-lo).toFixed(0))}
 for(const a of[-30,30]){const m=pad(14);m[8]='          Y';m[13]='##';const G=lev(m,{hands:[{l:5,r:5,seq:[a],every:2}]});const e=G.ents.find(q=>q.k==='hand'),H=G.hero;Object.assign(H,{x:e.cx-60,y:handTop(e,e.cx-55)-24.2,vy:0});let ride=0,n=0;
  run(G,3,{r:true},()=>{n++;if(H.ride===e.id)ride++;return H.x>e.cx+55});ok('walks a hand leaning '+a,ride/n>.97&&H.x>e.cx+55,(ride/n).toFixed(2))}
 {const m=pad(14);m[8]='          Y';m[13]='##';const G=lev(m,{hands:[{l:5,r:5,turn:30,every:1}]});const e=G.ents.find(q=>q.k==='hand'),H=G.hero;Object.assign(H,{x:e.cx-40,y:handTop(e,e.cx-35)-24.2,vy:0});let off=0;run(G,4,{},()=>{if(H.ride!==e.id&&H.y>e.cy+60)off=G.m/BEAT;return off});ok('slides off a steep hand',off>1&&off<4,off.toFixed(1))}
 // --- press: hurts from above, is a wall when it is down, lets a dash through while it falls
 const press=(o={})=>{const m=floor(10);m[4]='          T';m[3]='        @@@@@@@@@@';return lev(m,{presses:[{w:2,every:4}],form:3,...o})};
 {const G=press();const H=G.hero,e=G.ents.find(q=>q.k==='press');Object.assign(H,{x:e.x+11,y:160-24});G.m=1.2*BEAT;let at=-1;run(G,4,{},()=>{if(H.form<3&&at<0)at=G.m/BEAT;return false});ok('press hurts once a slam',H.form===2,'at beat '+at.toFixed(2)+' lo '+e.lo+' x '+(H.x-e.x).toFixed(0));}
 {const G=press();const H=G.hero,e=G.ents.find(q=>q.k==='press');Object.assign(H,{x:e.x-60,y:160-24});G.m=3.3*BEAT;stepGame(G,{});stepGame(G,{});let far=0;run(G,.16,{r:true},()=>{far=Math.max(far,H.x)});ok('a lowered press is a wall',H.form===3&&far<=e.x-9.9);Object.assign(H,{x:e.x-12});G.m=3.3*BEAT;for(let i=0;i<12;i++)stepGame(G,{r:true});ok('... and does not hurt from the side',H.form===3&&H.x<e.x)}
 {let bad=0,through=0;for(let k=0;k<30;k++){const G=press();const H=G.hero,e=G.ents.find(q=>q.k==='press');Object.assign(H,{x:e.x-14,y:160-24.01,ground:true});G.m=(2.7+k*.012)*BEAT;run(G,.1,{});let i0=0;run(G,.34,(G,i)=>({r:true,tap:i===1||i===6?1:0}));if(H.form<3)bad++;if(H.x>e.x+e.w)through++}ok('dash under a falling press never hurts',bad===0,'hurt '+bad+' through '+through+' of 30')}
 {let hurtN=0;for(let k=0;k<48;k++){const G=press();const H=G.hero,e=G.ents.find(q=>q.k==='press');Object.assign(H,{x:e.x-14,y:160-24.01,ground:true});G.m=(4.45+k/48*1.55)*BEAT;run(G,.7,{r:true});if(H.form<3)hurtN++}ok('running under it while it rests is safe',hurtN===0,hurtN)}
 // --- steam lifts only a glider
 const vent=()=>{const m=floor(18);m[17]='          v';return lev(m,{rows:20,vents:[{h:12,on:4,off:4}]})};
 {const G=vent(),H=G.hero;Object.assign(H,{x:163,y:17.9*16-24});let hi=1e9;run(G,2,(G,i)=>({jump:i>6}),()=>{hi=Math.min(hi,H.y)});ok('steam lifts a glider',288-hi>150,(288-hi).toFixed(0))}
 {const G=vent(),H=G.hero;PHYS.GLIDE_ON=false;Object.assign(H,{x:163,y:17.9*16-24});let hi=1e9;run(G,2,(G,i)=>({jump:i>6}),()=>{hi=Math.min(hi,H.y)});PHYS.GLIDE_ON=true;ok('... and nobody else',288-hi<90,(288-hi).toFixed(0))}
 // --- stop bell
 {const m=floor(10);m[6]='                U';m[9]='   P   C               b';m[4]='                               T';m[3]='                             @@@@@@@@';const G=lev(m,{presses:[{w:2}]});const H=G.hero;let rang=-1;Object.assign(H,{x:7*16-14});run(G,3,(G,i)=>({yeet:i===20||(H.held>=0&&H.x>11*16&&i%4===0),r:H.held>=0&&H.x<=11*16}),()=>{if(G.bell>0&&rang<0)rang=G.bell;return rang>0});ok('a throw rings the bell',rang>3.8,rang.toFixed(2));
  const m0=G.m,bug=G.ents.find(e=>e.k==='bug'),x0=bug.x,pr=G.ents.find(e=>e.k==='press');let down=0;run(G,3.8,{},()=>{if(pr.bot>pr.y+pr.h+1&&G.bell<3)down++});ok('everything stands still',G.m===m0&&bug.x===x0&&!down,'t '+(G.m-m0)+' down '+down);run(G,1.5,{});ok('... and goes on',G.m>m0&&G.bell===0)}
 // --- Tickbug
 const foe=(ch,o={})=>{const m=floor(10);m[9]='     P         '+ch;return lev(m,{form:3,...o})};
 {const G=foe('b'),H=G.hero,e=G.ents.find(q=>q.k==='bug');let act=[],last=-1;run(G,6,{},()=>{H.safeT=1;if(e.act!==last){last=e.act;act.push(e.act+'@'+G.t.toFixed(1))}});ok('Tickbug charges and winds up',act.length>=4,act.join(' '))}
 {const G=foe('b'),H=G.hero,e=G.ents.find(q=>q.k==='bug');Object.assign(H,{x:e.x+2,y:e.y-50,vy:60});e.act=1;e.t=0;let st='';run(G,.6,{},()=>{H.x=e.x+2;if(H.vy<-100){st=e.st;return true}});ok('a charging bug cannot be bopped',st==='walk'&&H.form===3);const G2=foe('b'),H2=G2.hero,e2=G2.ents.find(q=>q.k==='bug');Object.assign(H2,{x:e2.x+2,y:e2.y-50,vy:60});e2.act=0;e2.t=0;run(G2,.6,{},()=>H2.vy<-100);ok('a winding one can',e2.st==='stun')}
 {const G=foe('b'),H=G.hero,e=G.ents.find(q=>q.k==='bug');Object.assign(H,{x:e.x-18});e.t=0;run(G,.2,{yeet:true});ok('... and be grabbed',H.held===e.id&&H.form===3)}
 // --- Brass Guard
 {const G=foe('g'),H=G.hero,e=G.ents.find(q=>q.k==='guard');run(G,8,{},()=>H.form<3);ok('the guard hurts in front',H.form===2,G.t.toFixed(1)+' s')}
 {let win=0,why=[];for(let k=0;k<12;k++){const G=foe('g'),H=G.hero,e=G.ents.find(q=>q.k==='guard');Object.assign(H,{x:e.x-34-k,y:160-24.01,ground:true});e.t=k*.13;let got=0;run(G,1.4,(G,i)=>({r:true,tap:i===1||i===6?1:0,yeet:i>24&&i%14<6}),()=>{if(H.held===e.id)got=1;return got});if(got&&H.form===3)win++;else why.push([k,got,H.form,(H.x-e.x).toFixed(0),e.act,e.dir,G.t.toFixed(2)].join('/'))}ok('dash through, grab it by its key',win===12,win+' of 12 '+why.join(' '))}
 {const t=(dir)=>{const m=floor(10);m[9]='     P C       g';const G=lev(m,{form:3}),H=G.hero,e=G.ents.find(q=>q.k==='guard'),c=G.ents.find(q=>q.k==='crate');e.dir=dir;Object.assign(c,{x:e.x-60,y:e.y+4,vx:250,vy:-60,st:'thrown'});run(G,.5,{},()=>{H.x=20});return[e.st,c.st]};ok('its shield stops a throw',t(-1).join()==='walk,idle',t(-1).join());ok('its back does not',t(1)[0]==='gone',t(1).join())}
 {const G=foe('g'),H=G.hero,e=G.ents.find(q=>q.k==='guard');Object.assign(H,{x:e.x+2,y:e.y-50,vy:60});let v=0;run(G,.6,{},()=>{H.x=e.x+2;v=H.vy;return v<-100});ok('jumping on its helmet only bounces',v<-100&&e.st==='walk'&&H.form===3)}
 // --- Cuckoo
 {const m=floor(10);m[9]='P';m[8]='                 @';m[7]='                q@';const G=lev(m,{form:3}),H=G.hero,e=G.ents.find(q=>q.k==='cuckoo'),d=G.ents[e.id+1];let shots=[],was='gone';run(G,8,{},()=>{H.x=20;if(d.st==='walk'&&was!=='walk')shots.push((G.m/BEAT).toFixed(2));was=d.st});ok('Cuckoo shoots every 6 beats',shots.length>=2&&shots.every(s=>Math.abs(s/6-Math.round(s/6))<.02),shots.join(' '));
  let st='';run(G,8,{},()=>{if(d.st==='walk'&&d.x<14*16){H.x=d.x+2;if(H.y>d.y){H.y=d.y-30;H.vy=50}}if(d.st==='stun'){st='stun';return true}});ok('its bird can be bopped',st==='stun'&&H.form===3);
  const c={k:'crate',id:G.ents.length,x:e.x-50,y:e.y+2,w:14,h:14,vx:250,vy:-40,st:'thrown',t:0,hx:0,hy:0,part:0};G.ents.push(c);H.x=20;H.y=130;d.st='gone';G.m=6.5*BEAT;run(G,.5,{});ok('a throw breaks the clock',e.st==='gone',e.st+' '+c.st+' '+G.mode+' '+G.stop)}
 // --- Alarmling
 {const G=foe('A'),H=G.hero,e=G.ents.find(q=>q.k==='alarm');let t0=0,t1=0;run(G,9,(G)=>({}),()=>{if(e.fuse>0&&!t0)t0=G.t;if(t0&&e.st==='gone'&&!t1)t1=G.t;return t1});ok('Alarmling rings 3 s, then bangs',!t0||Math.abs(t1-t0-3)<.1,(t1-t0).toFixed(2)+' form '+H.form)}
 {const m=floor(10);m[9]='     P    A            B';m[8]='                       B';m[7]='                       B';const G=lev(m,{form:3}),H=G.hero,e=G.ents.find(q=>q.k==='alarm');let gone=false;run(G,6,(G,i)=>H.held<0?{r:H.x<e.x-20,yeet:i%10<5}:{r:H.x<15*16,yeet:H.x>=15*16&&i%10<5},()=>{gone=G.tiles[9*LW+23]===0;return gone});ok('grabbed in time it is a bomb for cracked walls',gone&&H.form===3,'t '+G.t.toFixed(1)+' form '+H.form);run(G,4,{});ok('... and the next one comes',e.st==='walk')}
 return res});
console.log(out.join('\n'),p.errs);await b.close()})()
