// How forgiving is a box? Prints the range of positions (px between the middles of Yeetus and the box) that hit it
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(JSON.stringify(await p.evaluate(()=>{QUIET=true;const o={},st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};
const level=(rows,x=20)=>{const map=[...Array(12-rows).fill(''),' '.repeat(20)+'$',...Array(rows-1).fill(''),'    P','#'.repeat(60)];while(map.length<20)map.unshift('');while(map.length>20)map.shift();LEVELS[9]={...LEVELS[0],rows:20,parts:[{name:'x',width:60,top:0,hints:[],map}]};loadLevel(9);const G=newGame(3);st(G,20);return G};
const hit=(rows,f)=>{const a=[];for(let d=-30;d<=30;d++){const G=level(rows),h=G.hero,box=BASE.tiles.indexOf(11);h.x=20*16+8-5+d;f(G,h,d);if(G.tiles[box]===0)a.push(d)}return a.length?[a[0],a[a.length-1],a.length]:null};
for(const r of[3,4]){o['jump'+r]=hit(r,(G,h)=>{st(G,70,{jump:1})});
 o['tap'+r]=hit(r,(G,h)=>{st(G,10,{jump:1});st(G,60)});
 o['slam'+r]=hit(r,(G,h)=>{const y=(BASE.tiles.indexOf(11)/LW|0)*16;h.y=y-80;h.vy=0;h.ground=false;h.coyote=0;st(G,2);st(G,1,{jump:1});st(G,60)});
 // running past at full speed: how many take-off points hit?
 let n=0;for(let d=0;d<90;d++){const G=level(r),h=G.hero,box=BASE.tiles.indexOf(11);h.x=20*16-100;st(G,1);h.vx=132;h.x=20*16-90+d;st(G,70,{r:1,jump:1});if(G.tiles[box]===0)n++}o['run'+r]=n;}
return o})),p.errs);await b.close()})()
