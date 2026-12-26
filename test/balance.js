const {open}=require('./lib'),fs=require('fs');(async()=>{
const T={step:.045,step2:.04,skid:.06,jump:.13,land:.1,thud:.2,grab:.15,grabFoe:.14,yeet:.22,wail:.07,hurt:.24,fall:.18,back:.12,wind:.05,bop:.24,clink:.02,flap:.02,wake:.08,growl:.17,stomp:.08,smash:.22,crack:.22,knock:.13,pop:.08,wall:.27,creak:.07,crumble:.13,bridge:.09,gate:.24,shard:.12,idol:.2,fire:.18,seal:.23,win:.22,tap:.07,evolve:.22,power:.24,powerEnd:.18,orb:.13,orbHit:.14,start:.14,drum:.22,plate:.15,plateUp:.09,door:.16,spit:.12,sizzle:.05,scrape:.05,kick:.15};
let V=Function('return '+fs.readFileSync('index.html','utf8').match(/const VOLUME=(\{.*?\});/)[1])();for(let k=0;k<4;k++){const{b,p}=await open();const m=await p.evaluate(async()=>{const o={},n=2205;for(const q of Snd.names){let s=0;for(let z=0;z<3;z++){const d=await Snd.testFx(q);let m=0;for(let i=0;i+n<d.length;i+=n){let e=0;for(let j=0;j<n;j++)e+=d[i+j]**2;m=Math.max(m,Math.sqrt(e/n))}s+=m/3}o[q]=s}return o});await b.close();
if(k===3){console.log(Object.entries(m).map(([a,v])=>a+' '+v.toFixed(3)+' ('+T[a]+')').join(', '));break}
for(const n in m)V[n]=+((V[n]||1)*T[n]/m[n]).toFixed(2);
let s=fs.readFileSync('index.html','utf8').replace(/const VOLUME=\{.*?\};/,'const VOLUME='+JSON.stringify(V).replace(/"/g,'')+';');fs.writeFileSync('index.html',s)}
console.log(JSON.stringify(V))})()
