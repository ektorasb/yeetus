// Pictures of every hair style and beard in all three forms, and of all colors -> /tmp/looks.png
const {open}=require('./lib');(async()=>{const{b,p}=await open();
const u=await p.evaluate(()=>{const k=4,W=10,c=document.createElement('canvas');c.width=48*k*W;c.height=42*k*6;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
const looks=['0000100','0100100','0200120','0000101','0100101','0230101','1000101','1100101','1200101','1000100'];
const draw=(l,a,i,j)=>{wear(asLook(l));heroCache.clear();const X=i*48*k,Y=j*42*k;x.fillStyle=['#7ec8e8','#f39a4c','#7db45c'][(i+j)%3];x.fillRect(X,Y,48*k,42*k);x.drawImage(heroFrame(...a),X,Y,48*k,42*k);};
looks.forEach((l,i)=>{draw(l,['idle',0,false,0,false,0,1],i,0);draw(l,['run',1,false,1,false,0,1],i,1);draw(l,['fall',0,false,2,false,1,2],i,2);draw(l,['idle',0,true,0,false,0,3],i,3);});
['0000210','0002301','0101121','0102001','0200231','1101011','1102121','1201231','1202311','1002041'].forEach((l,i)=>{draw(l,['idle',0,false,0,false,0,1],i,4);draw(l,['jump',0,false,1,false,0,3],i,5);});
return c.toDataURL()});
require('fs').writeFileSync('/tmp/looks.png',Buffer.from(u.split(',')[1],'base64'));console.log(p.errs);await b.close()})()
