// The level map with real touches: walking, locked levels, starting a level, coming back. args: [w h]
const {open}=require('./lib');const W=+process.argv[2]||844,H=+process.argv[3]||390;
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1;};
(async()=>{const{b,p}=await open({w:W,h:H,d:2});await p.evaluate(()=>__f(3));
const at=async(x,y)=>{const o=await p.evaluate(([x,y])=>{const X=x*view.scale+view.left,Y=y*view.scale+view.top;return view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y};},[x,y]);await p.touchscreen.tap(o.x,o.y);await p.evaluate(()=>__f(2));};
const row=async k=>at(...await p.evaluate(k=>{const m=menuRows()[k];return[m.x,m.y];},k));
const st=()=>p.evaluate(()=>({screen,levelNo,at:trip.at,to:trip.to,note:trip.note,why:trip.why,open:backupBox.classList.contains('on')})),run=n=>p.evaluate(n=>__f(n),n);
let s;await row('level2');s=await st();ok('locked island says why: '+s.why,s.screen==='title'&&s.to===0&&s.note>0);
await p.evaluate(()=>{record(0,40,7);record(1,50,1);openMap();__f(2);});s=await st();ok('opens at the first unfinished level',s.at===2);
await row('level0');s=await st();ok('a tap sets off, and does not start the level',s.screen==='title'&&s.to===0&&s.at<2&&s.at>1.8);
await run(30);await p.screenshot({path:`/tmp/map-walk-${W}.png`});await run(120);s=await st();ok('he arrives',s.at===0);
await row('level0');s=await st();ok('a second tap plays it',s.screen==='play'&&s.levelNo===0);
await p.evaluate(()=>{setScreen('pause');__f(2);});await row('levels');s=await st();ok('ALL LEVELS comes back to the same island',s.screen==='title'&&s.at===0);
await row('level1');await row('play');s=await st();ok('PLAY works while he is still walking',s.screen==='play'&&s.levelNo===1);
await p.evaluate(()=>{setScreen('pause');__f(2);});await row('levels');await row('settings');await row('backup');ok('SETTINGS, then BACKUP CODE',(await st()).open);await p.evaluate(()=>{closeBackup();__f(2);});await row('done');
await row('story');ok('STORY',(await st()).screen==='story');await p.evaluate(()=>{skipStory();__f(2);});s=await st();ok('and back to the map',s.screen==='title'&&s.at===1);
await p.keyboard.press('ArrowRight');await run(80);await p.keyboard.press('Space');await run(2);s=await st();ok('keyboard: arrow, then space',s.screen==='play'&&s.levelNo===2);
const hit=await p.evaluate(()=>{setScreen('title');const m=Object.entries(menuRows()),bad=[];m.forEach(([a,q],i)=>{const h=(q.h||20)/2,w=q.w/2;if(q.x-w<0||q.x+w>VW||q.y+h>VH)bad.push(a+' off screen');m.slice(i+1).forEach(([b,r])=>{if(Math.abs(q.x-r.x)<w+r.w/2&&Math.abs(q.y-r.y)<h+(r.h||20)/2)bad.push(a+'/'+b);});});return bad;});ok('no touch areas overlap '+hit,!hit.length);
ok('no errors '+p.errs.join(' | '),!p.errs.length);await b.close();})();
