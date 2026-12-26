const {open}=require('./lib');(async()=>{const{b,p}=await open({d:2});
await p.evaluate(L=>{__f(3);begin(+L);ui.touch=false},process.argv[3]||0);
for(let i=0;i<+(process.argv[2]||12);i++){await p.evaluate(i=>{const x=i*29+15;let ty=0;for(ty=5;ty<20;ty++)if(tileAt(game,x,ty)===1||tileAt(game,x,ty)===2)break;if(ty>19)ty=13;game.hero.x=x*16;game.hero.y=ty*16-24;game.hero.vx=game.hero.vy=0;game.hero.safeT=0;game.hero.feathers=3;game.mode='play';__f(1);moveCamera(game,0,true);__f(1)},i);await p.screenshot({path:`/tmp/tour${String(i).padStart(2,'0')}.png`})}
console.log(p.errs);await b.close()})()
