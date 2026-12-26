// The opening story with real touches: plays once, naming the villain, skip, replay, tapping through, backup code. args: [w h]
const {open}=require('./lib');const W=+process.argv[2]||844,H=+process.argv[3]||390;
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1;};
(async()=>{const {b,p}=await open({w:W,h:H,d:2,story:true});await p.evaluate(()=>__f(3));
const at=async(x,y)=>{const o=await p.evaluate(([x,y])=>{const X=x*view.scale+view.left,Y=y*view.scale+view.top;return view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y};},[x,y]);await p.touchscreen.tap(o.x,o.y);await p.evaluate(()=>__f(1));};
const row=async k=>{const q=await p.evaluate(k=>{const m=menuRows()[k];return[m.x,m.y];},k);await at(...q);};
const key=async k=>{const q=await p.evaluate(k=>{const m=nameKeys().find(q=>q.k===k);return[m.x,m.y];},k);await at(...q);};
const st=()=>p.evaluate(()=>({screen,scene:story&&story.i,naming:!!(story&&SCENES[story.i].naming),levelNo,villain,form:game.hero.form,mode:game.mode,x:game.hero.x|0}));
// plays by itself up to the name, then to the end
const play=()=>p.evaluate(()=>{const len={};let bad='';for(let n=0;story&&!SCENES[story.i].naming&&n<9000;n++){len[story.i]=(len[story.i]||0)+1/60;if(game.mode!=='play')bad=game.mode+' in scene '+story.i;const h=game.hero;if(story&&SCENES[story.i].at==='run'&&h.y>17*16)bad='fell in scene '+story.i;__f(1);}return{len,bad};});
await row('level0');let s=await st();ok('level 1 opens with the story the first time',s.screen==='story');
let a=await play();s=await st();ok('it stops to ask for a name',s.naming);
for(const k of['O','L','D','SPACE','B','O','X','DEL','B'])await key(k);
ok('letter keys by touch',await p.evaluate(()=>story.typed)==='OLD BOB');await p.screenshot({path:`/tmp/naming-${W}.png`});
await key('OK');s=await st();ok('OK goes on with the name',s.villain==='OLD BOB'&&s.scene===5);
let c=await play();s=await st();ok('then level 1 starts in form 1',s.screen==='play'&&s.levelNo===0&&s.form===1&&s.mode==='play');
ok('nobody falls '+a.bad+c.bad,!a.bad&&!c.bad);console.log('seconds',Object.values(a.len).reduce((q,v)=>q+v,0).toFixed(1),'+',Object.values(c.len).reduce((q,v)=>q+v,0).toFixed(1));
await p.reload();await p.evaluate(()=>__f(3));await row('level0');s=await st();ok('next time level 1 starts at once',s.screen==='play'&&s.villain==='OLD BOB');
await p.reload();await p.evaluate(()=>__f(3));await row('story');s=await st();ok('STORY replays it',s.screen==='story');
const skip=async()=>at(...await p.evaluate(()=>{const q=skipAt();return[q.x,q.y];}));
await p.evaluate(()=>__f(60));await skip();s=await st();ok('SKIP goes back to the title',s.screen==='title'&&s.levelNo===0);
// tap through everything
await row('story');let taps=0;while((s=await st()).screen==='story'&&taps<80){if(s.naming){await key('OK');}else{await at(200,100);taps++;}await p.evaluate(()=>__f(12));}
ok('tapping through reaches the end ('+taps+' taps)',s.screen==='title'&&s.villain==='OLD BOB');
// long names, and the backup code
const code=await p.evaluate(()=>{record(0,50,7);nameVillain("o'neil-x yz abc");return[villain,makeCode()];});ok('name is cleaned: '+code,code[0]==="O'NEIL-X YZ");
await p.evaluate(()=>localStorage.clear());await p.reload();await p.evaluate(()=>__f(3));
ok('backup code brings the name back',await p.evaluate(c=>loadCode(c)&&villain==="O'NEIL-X YZ"&&best[0]===50,code[1]));
ok('codes without a name still work',await p.evaluate(()=>{const s='YEET1-712J2-0-0';return loadCode(s+'-'+checkOf(s));}));
// skipping the very first time still asks for the name
await p.evaluate(()=>localStorage.clear());await p.reload();await p.evaluate(()=>__f(3));await row('level0');await p.evaluate(()=>__f(30));await skip();s=await st();
ok('first SKIP asks for the name',s.naming);await key('OK');s=await st();ok('OK alone takes the suggestion ('+s.villain+') and starts level 1',s.screen==='play'&&s.levelNo===0&&!!s.villain);
ok('no errors '+p.errs.join(' | '),!p.errs.length);await b.close();})();
