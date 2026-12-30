// What the game asks of the phone's sound, with a stand-in for the iPhone's audio session: music on = "playback" and the silent clip,
// music off = "ambient" and no clip (another app plays on), both off = nothing runs. Whether iOS then really mixes only a phone can show.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1;};
(async()=>{const srv=require('http').createServer((q,r)=>{if(q.url!=='/'){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':'text/html'});r.end(require('fs').readFileSync(require('path').resolve(__dirname,'../index.html')));});await new Promise(r=>srv.listen(0,r));      // from file:// the test browser sometimes forgets the storage on a reload
const b=await chromium.launch(),c=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('yeetus.look','0000100');localStorage.setItem('yeetus.villain','T');Object.defineProperty(navigator,'maxTouchPoints',{get:()=>5});
  const s={log:[],t:'auto',get type(){return this.t;},set type(v){if(v!==this.t)this.log.push(v);this.t=v;}};Object.defineProperty(navigator,'audioSession',{get:()=>s});
  window.clips=[];const mk0=document.createElement.bind(document);document.createElement=t=>{const e=mk0(t);if(t==='audio')clips.push(e);return e;};});
await p.goto(`http://127.0.0.1:${srv.address().port}/`);
const tap=async k=>{const o=await p.evaluate(k=>{const m=menuRows()[k];return{x:m.x*view.scale+view.left,y:m.y*view.scale+view.top};},k);await p.touchscreen.tap(o.x,o.y);await p.waitForTimeout(250);};
const st=()=>p.evaluate(()=>({t:navigator.audioSession.type,log:navigator.audioSession.log.join(),clip:clips.some(e=>!e.paused),ac:Snd.state}));let s;
await tap('settings');s=await st();ok('music on: playback, clip runs '+JSON.stringify(s),s.t==='playback'&&s.clip&&s.ac==='running');
await tap('music');s=await st();ok('music off: ambient, no clip, effects still play '+JSON.stringify(s),s.t==='ambient'&&!s.clip&&s.ac==='running');
await tap('fx');s=await st();ok('both off: sound stopped '+JSON.stringify(s),s.t==='ambient'&&!s.clip&&s.ac==='suspended');
await p.touchscreen.tap(5,200);await p.waitForTimeout(150);s=await st();ok('and stays stopped after more taps',s.ac==='suspended'&&!s.clip);
await tap('fx');s=await st();ok('effects back on: runs, still ambient '+JSON.stringify(s),s.t==='ambient'&&s.ac==='running'&&!s.clip);
await p.reload();await tap('settings');s=await st();ok('opened with music off: never claims the sound '+JSON.stringify(s),s.log==='ambient'&&!s.clip&&s.ac==='running');
await tap('music');s=await st();ok('music on again: playback and clip '+JSON.stringify(s),s.t==='playback'&&s.clip&&s.ac==='running');
await tap('done');await tap('play');await p.waitForTimeout(400);ok('no errors '+errs,!errs.length);await b.close();srv.close();})();
