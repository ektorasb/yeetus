// Pictures of every hair style and beard in all three forms, and of all colors -> /tmp/looks.png
const {open}=require('./lib');(async()=>{const{b,p}=await open();
const u=await p.evaluate(()=>{const k=4,W=10,c=document.createElement('canvas');c.width=48*k*W;c.height=42*k*6;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
const looks=['000010','010010','020010','001010','002010','003010','100010','110010','120010','000121'];
const draw=(l,a,i,j)=>{wear(asLook(l));heroCache.clear();const X=i*48*k,Y=j*42*k;x.fillStyle=['#7ec8e8','#f39a4c','#7db45c'][(i+j)%3];x.fillRect(X,Y,48*k,42*k);x.drawImage(heroFrame(...a),X,Y,48*k,42*k);};
looks.forEach((l,i)=>{draw(l,['idle',0,false,0,false,0,1],i,0);draw(l,['run',1,false,1,false,0,1],i,1);draw(l,['fall',0,false,2,false,1,2],i,2);draw(l,['idle',0,true,0,false,0,3],i,3);});
['000100','000211','010122','010203','010234','110101','110212','120123','120231','100204'].forEach((l,i)=>{draw(l,['idle',0,false,0,false,0,1],i,4);draw(l,['jump',0,false,1,false,0,3],i,5);});
return c.toDataURL()});
require('fs').writeFileSync('/tmp/looks.png',Buffer.from(u.split(',')[1],'base64'));console.log(p.errs);await b.close()})()
