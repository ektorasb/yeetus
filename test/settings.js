// The settings with real touches: from the map and from a paused level, every switch, both sides and all sizes, kept after a reload. args: [w h]
const {open}=require('./lib');const W=+process.argv[2]||844,H=+process.argv[3]||390;
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1;};
(async()=>{const{b,c,p}=await open({w:W,h:H,d:2});await p.evaluate(()=>__f(3));
const onScreen=(x,y)=>p.evaluate(([x,y])=>{const X=x*view.scale+view.left,Y=y*view.scale+view.top;return view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y};},[x,y]);
const run=n=>p.evaluate(n=>__f(n),n),row=async k=>{const q=await onScreen(...await p.evaluate(k=>{const m=menuRows()[k];return[m.x,m.y];},k));await p.touchscreen.tap(q.x,q.y);await run(2);};
const st=()=>p.evaluate(()=>({screen,music:Snd.music,fx:Snd.fx,size:ui.size,swap:ui.swap,plain,keys:['music','fx','size','swap','light'].map(k=>localStorage.getItem('yeetus.'+k)).join()}));
const pic=n=>p.screenshot({path:`/tmp/settings-${n}-${W}.png`});
const clash=()=>p.evaluate(()=>{const m=Object.entries(menuRows()),bad=[];m.forEach(([a,q],i)=>{const h=(q.h||24)/2,w=q.w/2;if(q.x-w<0||q.x+w>VW||q.y-h<0||q.y+h>VH)bad.push(a);m.slice(i+1).forEach(([b,r])=>{if(Math.abs(q.x-r.x)<w+r.w/2&&Math.abs(q.y-r.y)<h+(r.h||24)/2)bad.push(a+'/'+b);});});return bad;});
await p.evaluate(()=>localStorage.setItem('yeetus.sound','on'));
await row('settings');let s=await st();ok('opens from the map',s.screen==='settings'&&s.music&&s.fx&&s.size===1&&!s.swap&&!s.plain);ok('nothing overlaps '+await clash(),!(await clash()).length);await pic('map');
await row('music');s=await st();ok('music off, effects still on',!s.music&&s.fx);await row('fx');s=await st();ok('effects off',!s.music&&!s.fx);await row('music');s=await st();ok('music back on',s.music&&!s.fx);
await row('size');s=await st();ok('large',s.size===2);await pic('large');await row('swap');await row('light');s=await st();ok('swapped and simple',s.swap&&s.plain);await pic('swapped');
await row('backup');ok('backup code',await p.evaluate(()=>backupBox.classList.contains('on')));await p.locator('#backupClose').tap();await run(2);
await row('done');s=await st();ok('back to the map',s.screen==='title');ok('stored: '+s.keys,s.keys==='on,off,LARGE,on,simple');
// after a reload
await p.reload();await p.evaluate(()=>{setScreen('title');__f(2);});s=await st();ok('kept after a reload',s.music&&!s.fx&&s.size===2&&s.swap&&s.plain);
// from a paused level, and back into it
await p.evaluate(()=>{begin(0);__f(60);});const t0=await p.evaluate(()=>game.time);await p.evaluate(()=>{setScreen('pause');__f(2);});await pic('pause');await row('settings');await run(60);await pic('level');
await row('done');s=await st();ok('back to the pause menu, the clock stood still',s.screen==='pause'&&await p.evaluate(()=>game.time)===t0);await row('resume');ok('and on',(await st()).screen==='play');
// every size and side: each button answers to a finger on its middle and nothing else, fits on the screen, circles stay apart
const cdp=await c.newCDPSession(p);
for(const swap of[false,true])for(const size of[0,1,2]){
  const bs=await p.evaluate(([swap,size])=>{ui.swap=swap;ui.size=size;begin(0);game.hero.form=3;__f(2);return buttons();},[swap,size]);let bad=[];
  for(const k of['left','right','jump','yeet','ability']){const q=await onScreen(bs[k].x,bs[k].y);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...q,id:0}]});const got=await p.evaluate(()=>Object.keys(input).filter(k=>input[k]).join());
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});if(got!==k)bad.push(k+' gave '+got);
    if((bs[k].x<(await p.evaluate(()=>VW/2)))!==((k==='left'||k==='right')!==swap))bad.push(k+' side');}
  bad.push(...await p.evaluate(()=>{const b=Object.entries(buttons()),o=[];b.forEach(([a,q],i)=>{if(q.x-q.r<0||q.x+q.r>VW||q.y+q.r>VH)o.push(a+' off screen');b.slice(i+1).forEach(([c,r])=>{if(Math.hypot(q.x-r.x,q.y-r.y)<q.r+r.r-1)o.push(a+'/'+c);});});return o;}));
  await run(2);if(swap)await pic('play'+size);ok(`buttons, size ${size}, ${swap?'swapped':'normal'} ${bad}`,!bad.length);}
ok('no errors '+p.errs.join(' | '),!p.errs.length);await b.close();})();
