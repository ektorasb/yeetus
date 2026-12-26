const {open}=require('./lib');(async()=>{const{b,p}=await open();
await p.evaluate(()=>__f(3));await p.screenshot({path:'/tmp/t.png'});
await p.touchscreen.tap(400,200);await p.evaluate(()=>__f(30));await p.screenshot({path:'/tmp/p.png'});
const u=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=34*8*3;c.height=40*2*3+0;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#e0664f';x.fillRect(0,0,9999,9999);
[['idle',0,0,0,0],['run',0,0,1,0],['run',1,0,1,0],['run',2,0,1,0],['run',3,0,1,0],['run',4,0,1,0],['run',5,0,1,0],['run',6,0,1,0],['jump',0,0,1,0],['fall',0,0,2,0],['hurt',0,0,0,0],['throw',0,0,0,0],['idle',0,1,0,0],['run',2,1,1,0],['idle',1,0,0,1]].forEach((a,i)=>x.drawImage(heroFrame(a[0],a[1],!!a[2],a[3],!!a[4]),i%8*102,(i>>3)*120,102,120));return c.toDataURL()});
require('fs').writeFileSync('/tmp/h.png',Buffer.from(u.split(',')[1],'base64'));console.log(p.errs);await b.close()})()
