// Balls against the real flying enemies: from every spot he can stand on, 60 to 180 px away and facing them: is there a moment in a jump on the spot when one ball hits? orbfly.js [other index.html]
const {open}=require('./lib');(async()=>{const{b,p}=await open();
if(process.argv[2]){const u=await p.url();await p.route(u,r=>r.fulfill({path:process.argv[2],contentType:'text/html'}));await p.reload();await p.waitForTimeout(1500);}
console.log(process.argv[2]||'this version',JSON.stringify(await p.evaluate(()=>{QUIET=true;const out={};
for(let lv=0;lv<8;lv++){loadLevel(lv);const c={};const base=newGame(3);
 for(const e0 of base.ents.filter(e=>e.k==='kite'||e.k==='mask')){const tx=Math.floor(e0.x/16);
  for(let x=tx-12;x<=tx+12;x++){const far=Math.abs(x-tx)*16;if(far<60||far>185)continue;
   for(let y=Math.max(2,Math.floor(e0.y/16)-3);y<Math.min(LH-1,Math.floor(e0.y/16)+7);y++){
    if(!isSolid(tileAt(base,x,y))||isSolid(tileAt(base,x,y-1))||isSolid(tileAt(base,x,y-2)))continue;
    let hit=0;
    for(let at=0;at<100&&!hit;at+=5){                          // one ball, thrown at this moment of a jump on the spot
     const G=structuredClone(base),h=G.hero,e=G.ents[base.ents.indexOf(e0)];h.x=x*16+3;h.y=y*16-h.h;h.vx=h.vy=0;h.dir=x<tx?1:-1;h.pow=9;h.form=3;G.ents=G.ents.filter(q=>q===e||!q.foe);
     for(let i=0;i<at+170;i++){h.safeT=1;stepGame(G,{l:0,r:0,jump:i>1&&i<60?1:0,yeet:0,ability:i>=at&&i<at+4?1:0});if(e.st!=='walk'){if(e.st==='gone')hit=1;break}}}
    const k=e0.k;(c[k]=c[k]||[0,0])[1]++;c[k][0]+=hit;break}}}
 out[lv+1]=c}return out})));await b.close()})()
