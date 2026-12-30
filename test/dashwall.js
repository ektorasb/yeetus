// How high can he get with one single wall and dashes? Random play looks for the best. args: SEED [nodash | noglide | nodash,noglide].
// Measured 2026-12-30: with the glide one wall can be climbed anyway, with or without a dash
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(process.argv.slice(2).join(' '),JSON.stringify(await p.evaluate(([seed,mode])=>{QUIET=true;if(/nodash/.test(mode))PHYS.DASH_ON=false;if(/noglide/.test(mode))PHYS.GLIDE_ON=false;const r=rng(seed),t0=performance.now();let best=0;
LEVELS.push({name:'T',rows:40,look:'harborMorning',chapter:3,parts:[{name:'x',width:50,top:0,hints:[],map:[...Array(38).fill(' '.repeat(30)+'@@@'),' '.repeat(24)+'P'+' '.repeat(5)+'@@@','#'.repeat(50)]}]});loadLevel(LEVELS.length-1);
while(performance.now()-t0<15000){let G=newGame(1);for(let i=0;i<20;i++)stepGame(G,{});const y0=G.hero.y;for(let n=0;n<9;n++){let bs=-1e9,ba;for(let k=0;k<60;k++){const S=structuredClone(G),a=[];for(let m=0;m<100;){const d=r()<.6?1:-1,z={l:d<0,r:d>0,jump:r()<.7,n:6+(r()*30|0),tap:r()<.35?d:0};a.push(z);m+=z.n}
 let hi=1e9;for(const z of a)for(let i=0;i<z.n;i++){stepGame(S,{...z,tap:z.tap&&(i===0||i===4)?z.tap:0});if(S.hero.y<hi)hi=S.hero.y}const v=-hi-S.hero.y*.7+(S.hero.slide?30:0)+r()*10;if(v>bs){bs=v;ba=a}}
 for(const z of ba.slice(0,3))for(let i=0;i<z.n;i++){stepGame(G,{...z,tap:z.tap&&(i===0||i===4)?z.tap:0});best=Math.max(best,(y0-G.hero.y)/16)}}}
return{tiles:+best.toFixed(2)}},[+process.argv[2]||1,process.argv[3]||''])),p.errs);await b.close()})()
