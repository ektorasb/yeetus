const {open}=require('./lib');(async()=>{const{b,p}=await open();
const u=await p.evaluate(()=>{const k=4,c=document.createElement('canvas');c.width=48*k*8;c.height=42*k*4;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
const bg=['#e0664f','#f39a4c','#7a3166','#4a3656'];bg.forEach((q,i)=>{x.fillStyle=q;x.fillRect(0,i*42*k,9999,42*k)});
const L=[];for(let i=0;i<8;i++)L.push(['run',i,false,1,false,i>>1]);
L.push(['idle',0,false,0,false,0],['idle',1,false,0,true,2],['jump',0,false,1,false,0],['fall',0,false,2,false,1],['fall',0,false,2,false,3],['hurt',0,false,0,false,0],['throw',0,false,0,false,0],['throw',0,false,0,false,2]);
L.push(['idle',0,true,0,false,0],['run',1,true,1,false,0],['run',5,true,1,false,2],['jump',0,true,1,false,0],['fall',0,true,2,false,0],['idle',0,false,0,false,1],['idle',0,false,0,false,3],['run',2,false,1,false,1]);
L.push(...L.slice(8,16));L.map(a=>[...a,a[5]||0]);L.forEach((a,i)=>x.drawImage(heroFrame(...a),i%8*48*k,(i>>3)*42*k,48*k,42*k));return c.toDataURL()});
require('fs').writeFileSync('/tmp/h.png',Buffer.from(u.split(',')[1],'base64'));
console.log(await p.evaluate(async()=>{const R=d=>{let m=0;const n=2205;for(let i=0;i+n<d.length;i+=n){let e=0;for(let j=0;j<n;j++)e+=d[i+j]**2;m=Math.max(m,Math.sqrt(e/n))}return +m.toFixed(3)};const pk=d=>+d.reduce((a,v)=>Math.max(a,Math.abs(v)),0).toFixed(2);
const m=await Snd.test(16),o=['MUSIC '+R(m)+' peak '+pk(m)];for(const n of Snd.names){const d=await Snd.testFx(n);o.push(n+' '+R(d)+'/'+pk(d))}return o.join(' | ')}),p.errs);await b.close()})()
