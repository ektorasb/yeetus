// The films after the bosses with real touches: they start by themselves, SKIP and tapping through end at the results, and every button there works. args: [w h]
const {open}=require('./lib');const W=+process.argv[2]||844,H=+process.argv[3]||390;
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1;};
(async()=>{const{b,p}=await open({w:W,h:H,d:2});
const at=async(x,y)=>{const o=await p.evaluate(([x,y])=>{const X=x*view.scale+view.left,Y=y*view.scale+view.top;return view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y};},[x,y]);await p.touchscreen.tap(o.x,o.y);await p.evaluate(()=>__f(1));};
const row=async k=>at(...await p.evaluate(k=>{const m=menuRows()[k];return[m.x,m.y];},k)),skip=async()=>at(...await p.evaluate(()=>{const q=skipAt();return[q.x,q.y];}));
const st=()=>p.evaluate(()=>({screen,mode:game.mode,levelNo,name:LEVEL.name,stage:!!LEVEL.rest,x:game.hero.x/16,y:(game.hero.y+24)/16,rest:LEVEL.rest,form:game.hero.form,time:game.time,shards:game.shards,ground:game.hero.ground,rows:Object.keys(menuRows()),best:best[levelNo],next:startForm(levelNo+1)}));
// beats the boss of level n the way the game does it: the last hit, then SKIP in the talking scene
const win=n=>p.evaluate(n=>{for(let i=0;i<13;i++)if(best[i]===undefined||best[i]===0)best[i]=999;begin(n);__f(3);const A=BASE.arena;Object.assign(game,{time:83.25+n,shards:7});Object.assign(game.hero,{x:A.x0+40,y:A.floor-24,form:2});Object.assign(game.boss,{st:'dead',shut:true,hp:0,t:0,y:A.floor});{const step=stepGame;stepGame=(...a)=>{stepGame=step;startTalk(game,'end');};}__f(30);},n);
for(const n of[3,7,12]){const end=n===12?'levels':'next';
 await win(n);ok('level '+(n+1)+': talking',(await st()).mode==='talk');await skip();await p.evaluate(()=>__f(2));let s=await st();ok('SKIP in the talk goes on with the film',s.screen==='story'&&s.stage);
 const r=await p.evaluate(()=>{let bad='',n=0,low=9;const from=performance.now();while(story&&n++<4000){if(game.mode!=='play')bad=game.mode;low=Math.min(low,game.hero.form);__f(1);}return{bad,sec:n/60,low};});s=await st();
 ok('it plays to the end, '+r.sec.toFixed(1)+' s, nobody is hurt',!r.bad&&r.low===3&&s.screen==='play'&&s.mode==='win'&&s.ground);
 await p.evaluate(()=>__f(100));s=await st();ok('results keep the time and the shards '+s.time.toFixed(2),Math.abs(s.time-83.25-n)<.01&&s.shards===7&&s.best<=s.time+.01);ok('the form of the fight goes on, as before',n===12||s.next===2);
 await p.screenshot({path:`/tmp/results-${n}-${W}.png`});
 await row('restart');s=await st();ok('PLAY AGAIN starts the real level',s.screen==='play'&&s.mode==='play'&&!s.stage&&s.levelNo===n);
 await win(n);await skip();await p.evaluate(()=>__f(30));await skip();s=await st();ok('SKIP in the film shows the results',s.screen==='play'&&s.mode==='win');await p.evaluate(()=>__f(150));s=await st();ok('he stands at his place '+s.x.toFixed(1)+' '+s.y.toFixed(1),s.ground&&Math.abs(s.y-s.rest[1])<.2);await p.screenshot({path:`/tmp/skipped-${n}-${W}.png`});
 await row(end);await p.evaluate(()=>__f(3));s=await st();ok(end+' works',n===12?s.screen==='title':s.screen==='play'&&s.levelNo===n+1&&!s.stage);
 if(n===12){await p.evaluate(()=>__f(5));await p.screenshot({path:`/tmp/map-after-${W}.png`});await row('play');await p.evaluate(()=>__f(3));s=await st();ok('PLAY on the map starts the real level 13',s.screen==='play'&&s.levelNo===12&&!s.stage);}
 await win(n);await skip();await p.evaluate(()=>__f(2));let taps=0;while((s=await st()).screen==='story'&&taps<90){await at(200,100);taps++;await p.evaluate(()=>__f(10));}ok('tapping through: '+taps+' taps',s.screen==='play'&&s.mode==='win');
}
// a film, then STORY from the map, still come back to the right level
await p.evaluate(()=>{choose('levels');__f(3);});await row('story');await p.evaluate(()=>__f(20));let s=await st();ok('STORY still plays',s.screen==='story');await skip();s=await st();ok('and returns to the map',s.screen==='title'&&!s.stage);
ok('no errors '+p.errs.join(' | '),!p.errs.length);await b.close();})();
