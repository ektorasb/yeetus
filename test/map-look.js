// Pictures of the level map: fresh, halfway, all done, narrow, upright, desktop -> /tmp/map-NAME.png
const {open}=require('./lib');(async()=>{for(const[n,done,o]of[['fresh',0,{}],['half',1,{}],['done',4,{}],['ch2',5,{}],['ch2done',8,{}],['ch2narrow',6,{w:568,h:320}],['ch2upright',6,{w:390,h:844}],['ch2notch',6,{notch:1}],['narrow',2,{w:568,h:320}],['ipad',2,{w:1024,h:768,d:2}],['upright',2,{w:390,h:844}],['desktop',2,{w:1280,h:720,touch:false}],['notch',2,{notch:1}]]){
const{b,p}=await open({d:2,...o});await p.evaluate(([k,notch])=>{for(let i=0;i<k;i++){best[i]=38+i*9;idolsOf[i]=[7,3,5][i%3];formOf[i]=i%3+1;}
 if(notch){const q=document.getElementById('safe');q.style.padding='0 59px 21px 59px';fit();}openMap();__f(40)},[done,o.notch]);
await p.screenshot({path:`/tmp/map-${n}.png`});
const ms=await p.evaluate(()=>{const t=performance.now();for(let i=0;i<200;i++)draw();return(performance.now()-t)/200});console.log(n,'ms per frame',ms.toFixed(2),p.errs);await b.close()}})()
