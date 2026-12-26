// Pictures of the three forms, one row pair per form -> /tmp/forms.png
const {open}=require('./lib');(async()=>{const{b,p}=await open();
const u=await p.evaluate(()=>{const k=4,W=8,c=document.createElement('canvas');c.width=48*k*W;c.height=42*k*6;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
const L=[['idle',0,false,0,false,0],['run',1,false,1,false,0],['run',5,false,1,false,2],['jump',0,false,1,false,0],['fall',0,false,2,false,1],['wall',0,false,1,false,0],['hurt',0,false,0,false,0],['throw',0,false,0,false,0],
['idle',0,true,0,false,0],['run',1,true,1,false,0],['fall',0,true,2,false,0],['idle',1,false,0,true,2],['run',3,false,1,false,1],['run',7,false,1,false,3],['jump',0,true,1,false,2],['throw',0,false,0,false,2]];
for(let f=1;f<4;f++)L.forEach((a,i)=>{const X=i%W*48*k,Y=(f*2-2+(i>>3))*42*k;x.fillStyle=['#7ec8e8','#f39a4c','#7db45c','#4a3656'][i%4];x.fillRect(X,Y,48*k,42*k);x.drawImage(heroFrame(...a,f),X,Y,48*k,42*k)});return c.toDataURL()});
require('fs').writeFileSync('/tmp/forms.png',Buffer.from(u.split(',')[1],'base64'));console.log(p.errs);await b.close()})()
