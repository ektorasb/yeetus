const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(JSON.stringify(await p.evaluate(async()=>{QUIET=true;const out={};const st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};
 const px=n=>LEVEL.parts.slice(0,n).reduce((a,q)=>a+q.width,0);
 let G=newGame();st(G,30);const y0=G.hero.y;let m=y0;for(let i=0;i<120;i++){st(G,1,{jump:1});m=Math.min(m,G.hero.y)}out.fullJump=y0-m;
 G=newGame();st(G,30);m=y0;st(G,6,{jump:1});for(let i=0;i<120;i++){st(G,1);m=Math.min(m,G.hero.y)}out.tapJump=y0-m;
 // idol 1: hop on from the side, with and without a crate as a step
 for(const cr of[0,1]){let got=0;for(let hold=20;hold<90&&!got;hold+=5)for(let w=0;w<60&&!got;w+=5){G=newGame();G.hero.x=(px(1)+7)*16+3;G.hero.y=13*16-24-(cr?14:0);if(!cr)G.ents.filter(e=>e.k==='crate').forEach(e=>{e.x+=9999;e.hx+=9999});st(G,20);st(G,w,{jump:1});st(G,hold,{jump:1,r:1});st(G,60,{r:1});got=G.idols[0]}out['idol1_'+(cr?'crate':'ground')]=got}
 // idol 2: ride wind, drift left
 G=newGame();G.hero.x=(px(4)+11)*16;G.hero.y=12*16;for(let i=0;i<900&&!G.idols[1];i++){if(G.hero.y<30)G.zz=1;st(G,1,G.zz?{l:1}:{});if(i%60==0)(out.w=out.w||[]).push([G.hero.x/16-px(4)|0,G.hero.y|0].join())}out.idol2=G.idols[1];
 // idol 3: grab crate, throw at nook, walk in
 G=newGame();G.ents.filter(e=>e.k==='thorn').forEach(e=>vanish(e));G.hero.x=(px(6)+30)*16;G.hero.y=12*16-10;G.hero.y=13*16-24;st(G,10);st(G,3,{yeet:1});out.held=G.hero.held>=0;st(G,30);st(G,60,{r:1});st(G,3,{yeet:1});st(G,100);st(G,300,{r:1});out.idol3=G.idols[2];
 const s=await Snd.test(32),q=s.reduce((a,v)=>Math.max(a,Math.abs(v)),0);let e=0;for(const v of s)e+=v*v;out.music={peak:q,rms:Math.sqrt(e/s.length),nan:s.some(v=>v!==v)};
 let t=performance.now();for(let i=0;i<300;i++)draw();out.drawMs=(performance.now()-t)/300;return out})),p.errs);await b.close()})()
