const {chromium}=require('/opt/node22/lib/node_modules/playwright');
exports.open=async(o={})=>{const b=await chromium.launch();
 const c=await b.newContext({viewport:{width:o.w||844,height:o.h||390},deviceScaleFactor:o.d||3,hasTouch:o.touch!==false,isMobile:o.touch!==false});
 const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(!/willRead/.test(m.text())&&m.type()!='log')p.errs.push(m.text())});
 if(o.manual!==false)await p.addInitScript(()=>{let cb=null,now=1000;window.requestAnimationFrame=f=>{cb=f;return 1};window.__f=(n=1)=>{for(let i=0;i<n;i++){now+=1000/60;const f=cb;cb=null;f(now)}}});
 await p.goto('file://'+require('path').resolve(process.env.PAGE||require('path').join(__dirname,'../index.html')));
 await p.evaluate(()=>{window.SPOTS={2:[[42,20],[126,18],[170,9],[216,7],[256,22]],3:[[44,32],[90,21],[141,18],[193,11]],4:[[49,26],[93,26],[140,14],[245,18],[294,18],[345,4]],5:[[45,24],[96,24],[141,9],[198,9],[298,9],[343,24]],6:[[51,36],[100,21],[146,8],[202,12],[258,13],[312,13],[362,36]],7:[[47,33],[108,33],[156,11],[213,13]]};window.spots=n=>SPOTS[n].map(([x,y])=>({k:'fire',x:x*16,y:y*16+4,w:16,h:28,part:BASE.partOf[x]}));});     // safe standing places in levels 3 to 8 (bonfires until 2026-12-30)
 if(!o.create)await p.evaluate(()=>{keepLook(asLook('0000100'));nameHero('TESTER');creator.only=creator.naming=false;screen='title';});              // as if Yeetus was already created
 if(!o.story)await p.evaluate(()=>nameVillain('TESTER'));     // as if the opening story was already seen
 return{b,c,p}};
