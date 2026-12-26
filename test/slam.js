// The slam: goes straight down, kills, bounces, reports floor tiles; and never steals a jump, wall jump or bounce
const {open}=require('./lib');(async()=>{const{b,p}=await open();
const R=await p.evaluate(()=>{QUIET=true;const o={},st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};
const level=(map,w=60)=>{LEVELS.push({name:'T',rows:20,sky:'dusk',moss:LEVELS[0].moss,parts:[{name:'x',width:w,top:20-map.length,hints:[],map}]});loadLevel(LEVELS.length-1);const G=newGame(3);st(G,30);return G};
const flat=x=>['','','','','','','','','','','','','','',x,'#'.repeat(60)];
let G=level(flat('          P')),h=G.hero;const y0=h.y;
// short hop then slam, steering held right all the time: must land right below
st(G,20,{r:1,jump:1});st(G,14,{r:1});o.okInAir=h.slamOk;let x=h.x,t=0;st(G,1,{r:1,jump:1});while(!h.ground&&t++<200)st(G,1,{r:1,jump:1});o.straight=Math.abs(h.x-x)<2;o.slamSteps=t;o.lands=h.y===y0&&!h.slam;
// holding the button from take-off never slams, and does not repeat
G=level(flat('          P'));h=G.hero;let s=0,m=0;for(let i=0;i<300;i++){st(G,1,{jump:1});s+=h.slam}o.heldNeverSlams=s===0;
// a press at every moment of a full jump: either slams or jumps again on landing, nothing gets lost
o.lost=[];o.slams=0;o.rejumps=0;for(let k=40;k<100;k++){G=level(flat('          P'));h=G.hero;st(G,36,{jump:1});let n=36,did='';for(;n<k&&!h.ground;n++)st(G,1);if(h.ground)break;st(G,1,{jump:1});if(h.slam){o.slams++;continue}for(let i=0;i<20;i++){st(G,1,{jump:1});if(h.ground===false&&h.vy<-200)did='jump'}if(did)o.rejumps++;else o.lost.push([k,Math.round(y0-h.y)])}
// just after a ledge: jump; later: slam
for(const d of[3,8,16]){G=level([...Array(8).fill(''),'          P','###############',...Array(9).fill(''),'#'.repeat(60)]);h=G.hero;while(h.ground)st(G,1,{r:1});st(G,d,{r:1});st(G,1,{r:1,jump:1});o['ledge'+d]=h.slam?'slam':h.vy<0?'jump':'none'}
// next to a wall: always a wall jump, also pressed a little early
o.wall=[];for(let e=28;e<66;e+=2){G=level([...Array(16).fill('                  @@'),'          P       @@','#'.repeat(60)]);h=G.hero;h.x=13*16;h.y=30;h.vx=132;st(G,10+e,{r:1});let sl=0,ki=0;for(let i=0;i<30;i++){st(G,1,{r:1,jump:1});sl=sl||h.slam;ki=ki||h.lock>0}o.wall.push(sl?'S':ki?'K':'-')}o.wall=o.wall.join('');
// enemies
for(const[c,k]of[['u','urn'],['m','mask'],['e','jar'],['t','thorn']]){G=level(flat('    P     '+c));h=G.hero;const e=G.ents.find(q=>q.k===k);h.x=e.x+2;h.y=e.y-70;h.vy=0;h.ground=false;h.coyote=0;st(G,3);h.x=e.x+2;st(G,1,{jump:1});o[k+'Slam']=h.slam;let f=0;for(let i=0;i<60;i++){h.x=h.slam?h.x:h.x;st(G,1,{jump:1});if(e.st==='gone'&&!f){f=1;o[k+'Hop']=h.vy}}o[k]=[e.st,h.form]}
// close above an enemy the press is still the high bounce
G=level(flat('    P     u'));h=G.hero;{const e=G.ents.find(q=>q.k==='urn');h.x=e.x+2;h.y=e.y-45;h.vy=0;st(G,1);while(h.y+h.h<e.y-7)st(G,1);st(G,8,{jump:1});o.closeBop=[e.st,Math.round(h.vy)]}
// crate stays, floor hook gets the tiles, drum and wind win over the slam, carrying works
G=level(flat('    P     C'));h=G.hero;{const e=G.ents.find(q=>q.k==='crate');h.x=e.x+2;h.y=e.y-90;h.vy=0;h.ground=false;h.coyote=0;st(G,3);st(G,1,{jump:1});o.crateSlam=h.slam;st(G,60);o.crate=[e.st,h.ride===e.id]}
G=level(flat('    P     d'));h=G.hero;{const e=G.ents.find(q=>q.k==='drum');h.x=e.x+8;h.y=e.y-100;h.vy=0;h.ground=false;h.coyote=0;st(G,3);st(G,1,{jump:1});let mv=0;for(let i=0;i<60;i++){st(G,1);mv=Math.min(mv,h.vy)}o.drum=[Math.round(mv),h.slam]}
{const c=[],q=slamOn;window.__c=c;G=level(flat('    P'));h=G.hero;const f=slamOn;slamOn=(G,x,y)=>{c.push([x,y]);return c.length<2};h.x=10*16+10;h.y=100;h.vy=0;h.ground=false;h.coyote=0;st(G,3);st(G,1,{jump:1});let hop=0;for(let i=0;i<60;i++){st(G,1);if(h.vy<-100)hop=1}slamOn=f;o.floor=[c,hop]}
G=level(flat('    PC'));h=G.hero;st(G,4,{r:1});st(G,20);st(G,3,{yeet:1});st(G,30);o.held=h.held>=0;st(G,30,{jump:1});st(G,10);st(G,1,{jump:1});o.carrySlam=h.slam;st(G,60,{yeet:1});o.stillHeldAfter=h.held>=0;
return o});console.log(JSON.stringify(R,null,0),p.errs);await b.close()})()
