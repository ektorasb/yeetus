// Saved progress, backup window and offline play, served from a sub-folder the way GitHub Pages does it
const {chromium}=require('/opt/node22/lib/node_modules/playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),types={html:'text/html',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json'};
const srv=http.createServer((q,r)=>{const f=q.url.replace(/^\/yeetus\//,'').split('?')[0]||'index.html',p=path.join(root,f);
  if(!q.url.startsWith('/yeetus/')||!fs.existsSync(p)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':types[f.split('.').pop()]});r.end(fs.readFileSync(p));});
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1;};
(async()=>{await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/yeetus/`,b=await chromium.launch();
const seen=async c=>{await c.addInitScript(()=>{localStorage.setItem('yeetus.villain','TESTER');localStorage.setItem('yeetus.name','TESTER');if(!localStorage.getItem('yeetus.look'))localStorage.setItem('yeetus.look','0000100');});return c;};        // the opening story has its own test
const phone={viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true,isMobile:true},c=await seen(await b.newContext({...phone,permissions:['clipboard-read','clipboard-write']})),p=await c.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
const tap=async(q,k)=>{const o=await q.evaluate(k=>{const m=menuRows()[k],X=m.x*view.scale+view.left,Y=m.y*view.scale+view.top;return view.rot?{x:innerWidth-Y,y:X}:{x:X,y:Y};},k);await q.touchscreen.tap(o.x,o.y);await q.waitForTimeout(80);};
const st=q=>q.evaluate(()=>({screen,levelNo,best:[...best],idols:[...idolsOf],rows:Object.keys(menuRows()),open:backupBox.classList.contains('on')}));
await p.goto(url);let s=await st(p);
ok('fresh start: map opens at level 1, level 2 locked',await p.evaluate(()=>trip.to===0)&&await p.evaluate(()=>!unlocked(1)));
await tap(p,'level1');ok('locked level does not start',(await st(p)).screen==='title');
await p.evaluate(()=>{record(0,50.25,5);record(0,60,2);});await p.reload();s=await st(p);
ok('best time and idols survive a reload, worse run changes nothing',s.best[0]===50.25&&s.idols[0]===7);
await tap(p,'play');s=await st(p);ok('PLAY goes on with level 2',s.screen==='play'&&s.levelNo===1);
await p.reload();await tap(p,'settings');await tap(p,'backup');ok('backup window opens',(await st(p)).open);
await p.touchscreen.tap(...Object.values(await p.locator('#backupCopy').evaluate(e=>{const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2};})));await p.waitForTimeout(150);
const code=await p.evaluate(()=>navigator.clipboard.readText());ok('copy by touch: '+code,/^YEET1-/.test(code));
await p.locator('#backupClose').tap();ok('backup window closes',!(await st(p)).open);
const c2=await seen(await b.newContext(phone)),n=await c2.newPage();await n.goto(url);await tap(n,'settings');await tap(n,'backup');
for(const bad of['','hello',code.slice(0,-1)+(code.endsWith('A')?'B':'A'),code.replace('-7','-3')]){await n.fill('#backupCode',bad);await n.locator('#backup button[type=submit]').tap();}
ok('wrong codes are refused',(await st(n)).best[0]===0);
await n.fill('#backupCode',' '+code.toLowerCase()+'\n');await n.locator('#backup button[type=submit]').tap();await n.reload();s=await st(n);
ok('code restores progress on another phone',s.best[0]===50.25&&s.idols[0]===7);
const all=await n.evaluate(()=>{for(let i=1;i<LEVELS.length;i++)record(i,1e3,7);return upNext();});ok('nothing left to finish',all===-1);
await n.evaluate(()=>navigator.serviceWorker.ready);await n.waitForTimeout(300);srv.closeAllConnections();await new Promise(r=>srv.close(r));
await n.reload();s=await st(n);ok('opens with the server gone',s.screen==='title'&&s.best[0]===50.25);
if(await n.evaluate(()=>!menuRows().level0))await tap(n,'page'+await n.evaluate(()=>1));await tap(n,'level0');await tap(n,'play');ok('and plays offline',(await st(n)).screen==='play');
ok('no errors '+errs.join(' | '),!errs.length);await b.close();})();
