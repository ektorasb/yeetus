// Boxes: every one breaks from below and by a slam and pays out; also by a throw. Expect notOk [], ground boxes only by slam or throw
const {open}=require('./lib');(async()=>{const{b,p}=await open({d:2});
console.log(JSON.stringify(await p.evaluate(()=>{QUIET=true;const o={};const st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};
for(const lv of[0,1,2,3,4,5,6,7]){loadLevel(lv);const bad=[];let cn=0,my=0,left=0;for(let i=0;i<LW*LH;i++)if(BASE.tiles[i]===11||BASE.tiles[i]===12){const tx=i%LW,ty=i/LW|0;BASE.tiles[i]===11?cn++:my++;let f=ty+1;while(f<LH&&!isSolid(BASE.tiles[f*LW+tx])&&BASE.tiles[f*LW+tx]!==2)f++;
 {const G=newGame(),h=G.hero;G.ents.forEach(e=>{if(e.foe)e.st='gone',e.t=-1e9});h.x=tx*16+3;h.y=ty*16-24-52;h.ground=false;h.coyote=0;
  if(boxFree(G,h.x,h.y,10,24)){st(G,2);st(G,1,{jump:1});let hop=0;for(let q=0;q<60;q++){st(G,1);if(h.vy<-150)hop=1}if(G.tiles[i]||!hop)bad.push(['slam',tx,ty,h.slam,hop]);st(G,400);if(BASE.tiles[i]===12&&h.form!==2)bad.push(['slam item',tx,ty,G.loot.length])}else bad.push(['no room to slam',tx,ty])}
 if(f===ty+1)continue;
 const G=newGame(),h=G.hero;G.ents.forEach(e=>{if(e.foe)e.st='gone',e.t=-1e9});h.x=tx*16+3;h.y=f*16-24;st(G,5);st(G,60,{jump:1});const br=G.tiles[i]===0;st(G,400);if(!br||(BASE.tiles[i]===12&&(G.loot.length||!(G.coins===10||h.form===2)))||(BASE.tiles[i]===11&&G.coins!==3)||G.mode!=='play')bad.push([tx,ty,f-ty,br,G.coins,G.loot.length,G.mode])}
 o['level'+(lv+1)]={coin:cn,mystery:my,notOk:bad};}
loadLevel(0);let G=newGame(),h=G.hero;const c=G.ents.find(e=>e.k==='crate');h.x=c.x-14;h.y=c.y-10;st(G,10);st(G,3,{yeet:1});st(G,30);const tx=Math.floor(h.x/16)+5,ty=Math.floor((h.y-6)/16);G.tiles[ty*LW+tx]=11;G.tiles[(ty-1)*LW+tx]=11;G.tiles[(ty+1)*LW+tx]=11;st(G,3,{yeet:1});st(G,60);o.thrown=[G.coins,c.st];
G=newGame(3);h=G.hero;st(G,5);G.loot.push({x:h.x-3,y:h.y,w:16,h:8,vx:0,vy:0,hx:0,hy:0,t:0});st(G,100);o.full=[h.form,G.coins];hurt(G,1);st(G,300);o.kept=[h.form,G.coins];
G=newGame();h=G.hero;G.tiles[7*LW+20]=12;breakBox(G,20,7);G.loot[0].x=G.loot[0].hx=24*16;st(G,1400);o.pit=[G.loot[0].hang,Math.round(G.loot[0].y)];
return o})),p.errs);
const shot=async(n,lv,tx,ty,f)=>{await p.evaluate(([lv,tx,ty,f])=>{QUIET=false;begin(lv);ui.touch=true;const h=game.hero;h.x=tx*16;h.y=ty*16-24;__f(1);moveCamera(game,0,true);__f(30);if(f){input.jump=true;held.set(9,{now:'jump',jump:false});__f(f);}},[lv,tx,ty,f]);await p.screenshot({path:`/tmp/${n}.png`})};
await shot('b1',0,30,13,0);await shot('b2',0,31,13,20);await shot('b3',0,32,13,34);await shot('b4',1,27,8,24);
await p.evaluate(()=>{begin(0);game.coins=12;game.mode='win';__f(200)});await p.screenshot({path:'/tmp/b5.png'});console.log(p.errs);await b.close()})()
