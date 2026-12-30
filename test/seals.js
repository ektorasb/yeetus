// Was every seal a crate was thrown at on screen at the moment of the throw? args: LEVEL
const {open}=require('./lib'),fs=require('fs');(async()=>{const L=+process.argv[2],{b,p}=await open({d:1});const rec=JSON.parse(fs.readFileSync(`/tmp/rec${L}.json`));
const r=await p.evaluate(([rec,L])=>{__f(3);begin(L);__f(1);let c=null,held=-1,out=[];const lit=new Set();
 for(const v of rec){if(v<0){endTalk(game);continue;}input.left=!!(v&1);input.right=!!(v&2);input.jump=!!(v&4);input.yeet=!!(v&8);const h0=game.hero.held;__f(1);if(h0>=0&&game.hero.held<0)c={x:cam.x,y:cam.y};
  for(const e of game.ents)if(e.k==='seal'&&e.st==='lit'&&!lit.has(e.id)){lit.add(e.id);const X=e.x+12,Y=e.y+12;out.push({seal:Math.round(e.x/T),seen:!!c&&X>c.x&&X<c.x+wideU()&&Y>c.y&&Y<c.y+HIGH,fromLeft:c&&Math.round(X-c.x),fromTop:c&&Math.round(Y-c.y)});}}
 return out;},[rec,L]);console.log('LEVEL',L+1,JSON.stringify(r),p.errs);await b.close()})()
