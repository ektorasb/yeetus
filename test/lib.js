const {chromium}=require('/opt/node22/lib/node_modules/playwright');
exports.open=async(o={})=>{const b=await chromium.launch();
 const c=await b.newContext({viewport:{width:o.w||844,height:o.h||390},deviceScaleFactor:o.d||3,hasTouch:o.touch!==false,isMobile:o.touch!==false});
 const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(!/willRead/.test(m.text())&&m.type()!='log')p.errs.push(m.text())});
 if(o.manual!==false)await p.addInitScript(()=>{let cb=null,now=1000;window.requestAnimationFrame=f=>{cb=f;return 1};window.__f=(n=1)=>{for(let i=0;i<n;i++){now+=1000/60;const f=cb;cb=null;f(now)}}});
 await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));
 if(!o.create)await p.evaluate(()=>{keepLook(asLook('0000100'));screen='title';});              // as if Yeetus was already created
 if(!o.story)await p.evaluate(()=>nameVillain('TESTER'));     // as if the opening story was already seen
 return{b,c,p}};
