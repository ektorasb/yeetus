// Phone screenshots of one level. args: LEVEL "x,y x,y ..." (tiles, feet row) -> /tmp/v0.png ...
const {open}=require('./lib');(async()=>{const{b,p}=await open({d:2});await p.evaluate(L=>{__f(3);begin(+L);ui.touch=true},process.argv[2]);let i=0;
for(const q of process.argv[3].split(' ')){await p.evaluate(([x,y])=>{const h=game.hero;h.x=x*16;h.y=(y+1)*16-24;h.vx=h.vy=0;h.safeT=0;game.mode='play';__f(1);moveCamera(game,0,true);__f(8)},q.split(',').map(Number));await p.screenshot({path:`/tmp/v${i++}.png`})}
await p.evaluate(()=>{best[0]=40.1;best[1]=38.2;idolsOf[0]=7;setScreen('title');__f(2)});await p.screenshot({path:'/tmp/vt.png'});console.log(p.errs);await b.close()})()
