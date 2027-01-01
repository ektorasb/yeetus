// Replays a recorded run through real multi-touch events. args: W H LEVEL [swap 0 or 1] [size 0 to 2]. A negative number in the run taps SKIP
const {open}=require('./lib'),fs=require('fs');(async()=>{const w=+process.argv[2]||844,h=+process.argv[3]||390;const{b,c,p}=await open({w,h,d:2});
const cdp=await c.newCDPSession(p),rec=JSON.parse(fs.readFileSync(`/tmp/rec${process.argv[4]||0}.json`));
await p.evaluate(([s,z])=>{ui.swap=s;ui.size=z},[process.argv[5]==='1',+(process.argv[6]||1)]);
await p.evaluate(()=>{[0,1,2,3,4,5,6,7,8,9,10,11,12].forEach(i=>{if(i<best.length-1)best[i]=999});__f(3)});const lv=+process.argv[4]||0;const tapRow=async k=>{const q=await p.evaluate(k=>{const m=menuRows()[k],X=m.x*view.scale+view.left,Y=m.y*view.scale+view.top;return view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y}},k);await p.touchscreen.tap(q.x,q.y)};
if(await p.evaluate(k=>!menuRows()[k],'level'+lv)){await tapRow('page'+await p.evaluate(n=>chapterOf(n),lv));await p.evaluate(()=>__f(3))}await tapRow('level'+lv);if(await p.evaluate(()=>screen==='title')){await p.evaluate(()=>__f(150));await tapRow('play');}await p.evaluate(()=>__f(1));
const pos=await p.evaluate(()=>{const b=buttons(),o={};for(const k in b){const X=b[k].x*view.scale+view.left,Y=b[k].y*view.scale+view.top;o[k]=view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y}}return o});
let prev=0,n=0;const names=['left','right','jump','yeet'];const shots=[];
const flush=async()=>{if(n){await p.evaluate(n=>__f(n),n);n=0}};
for(let i=0;i<rec.length;i++){const v=rec[i];
 if(v<0){await flush();const q=await p.evaluate(()=>{const m=skipAt(),X=m.x*view.scale+view.left,Y=m.y*view.scale+view.top;return{mode:game.mode,...(view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y})}});if(prev){await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});prev=0}if(q.mode!=='talk')console.log('no talk at',i);await p.touchscreen.tap(q.x,q.y);continue}      // SKIP in a talking scene
 if(v!==prev){await flush();
  const pts=k=>names.map((nm,j)=>({nm,j})).filter(q=>k>>q.j&1).map(q=>({...pos[q.nm],id:q.j}));
  const up=prev&~v,dn=v&~prev;if(up)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:pts(up)});
  if(dn)await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:pts(v)});prev=v;}
 n++;if(i%300===150){await flush();await p.screenshot({path:`/tmp/r${String(i).padStart(5,'0')}.png`})}}
await flush();if(prev)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
// after a boss the film of the new power runs; SKIP ends it
await p.evaluate(()=>__f(2));if(await p.evaluate(()=>screen==='story')){await p.evaluate(()=>__f(60));const q=await p.evaluate(()=>{const m=skipAt(),X=m.x*view.scale+view.left,Y=m.y*view.scale+view.top;return view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y}});await p.touchscreen.tap(q.x,q.y);console.log('film skipped:',await p.evaluate(()=>screen))}
await p.evaluate(()=>__f(200));await p.screenshot({path:`/tmp/end-${w}-${lv}.png`});
const r1=await p.evaluate(()=>({mode:game.mode,time:game.time,shards:game.shards,x:game.hero.x/16,rot:view.rot,best,levelNo}));
await tapRow(await p.evaluate(()=>levelNo+1<LEVELS.length)?'next':'levels');await p.evaluate(()=>__f(5));
const r2=await p.evaluate(()=>({screen,levelNo,mode:game.mode,t:game.time}));
await p.touchscreen.tap(pos.pause.x,pos.pause.y);await p.evaluate(()=>__f(2));const r3=await p.evaluate(()=>screen);await p.screenshot({path:`/tmp/pause-${w}.png`});
console.log(JSON.stringify([r1,r2,r3]),p.errs);await b.close()})()
