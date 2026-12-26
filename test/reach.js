// Where can Yeetus get without crates, with and without the ability's boost? args: LEVEL [jump factor] [speed factor]
// Tries many jumps from every standing spot. "new" = spots only the boost reaches. Expect none that skip a puzzle or trap him.
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log(process.argv.slice(2).join(' '),JSON.stringify(await p.evaluate(([lv,pj,ps])=>{QUIET=true;loadLevel(lv);if(pj)PHYS.POWER_JUMP=pj;if(ps)PHYS.POWER_SPEED=ps;PHYS.WALL_COYOTE=.1;
 const G=newGame(3),h0={...G.hero};G.ents=G.ents.filter(e=>e.k==='drum'||e.k==='mover');G.ents.forEach((e,i)=>e.id=i);
 const spots=[];for(let y=2;y<LH;y++)for(let x=0;x<LW;x++){const t=tileAt(G,x,y);if((isSolid(t)||t===2||t===3)&&!isSolid(tileAt(G,x,y-1))&&!isSolid(tileAt(G,x,y-2))&&tileAt(G,x,y-1)!==5)spots.push([x,y])}
 const id=new Map(spots.map(([x,y],i)=>[x+','+y,i]));
 const progs=[];for(const d of[-1,1])for(const run of[0,40])for(const hold of[8,45])for(const turn of[0,30,60])progs.push([d,run,hold,turn]);for(const d of[-1,1])progs.push([d,0,0,0]);
 const wall=[];for(const d of[-1,1])for(const wait of[2,14])wall.push([d,wait]);
 const land=(x,y,f)=>{const out=new Set();const go=(ctl)=>{Object.assign(G.hero,h0,{x:x*16+3,y:y*16-24,ground:true,coyote:.09,form:3,pow:f?9e9:0});G.mode='play';G.mt=0;G.stop=0;G.crumble={};const h=G.hero;let air=0;
   for(let n=0;n<420;n++){const i=ctl(n,h,G);stepGame(G,i);if(G.mode!=='play')return;h.safeT=0;if(!h.ground)air=1;else if(n>4&&(air||n>50)){const ty=Math.round((h.y+24)/16);for(const q of[h.x+5,h.x+1,h.x+9]){const k=id.get(Math.floor(q/16)+','+ty);if(k!==undefined){out.add(k);break}}if(air)return}}};
  for(const[d,run,hold,turn]of progs)go(n=>{const j=n-run,back=turn&&j>turn;return{l:(back?-d:d)<0,r:(back?-d:d)>0,jump:hold&&j>=0&&j<hold}});
  for(const[d,wait]of wall){let dir=d,s=0;go((n,h)=>{if(n<30)return{l:dir<0,r:dir>0,jump:n<28};if(h.slide){s++;if(s>wait){s=-30;dir=-h.slide;return{l:dir<0,r:dir>0,jump:1}}}else if(s<0)s++;return{l:dir<0,r:dir>0,jump:s<0}})}
  return[...out]};
 const res={};const E=[0,1].map(f=>spots.map(([x,y])=>land(x,y,f)));const s0=id.get(Math.floor((BASE.start.x+5)/16)+','+Math.round((BASE.start.y+24)/16));
 const flood=(e,from)=>{const s=new Set(from),q=[...from];while(q.length)for(const k of e[q.pop()])if(!s.has(k)){s.add(k);q.push(k)}return s};
 // every spot counts as a possible start, because crates, drums and lights open the way to later parts
 const only=[];spots.forEach(([x,y],i)=>{const plain=flood(E[0],[i]);for(const k of E[1][i])if(!plain.has(k))only.push([i,k])});
 const g={};for(const[i,k]of only){const a=spots[i],c=spots[k],n=c.join();(g[n]=g[n]||{to:c,from:[],back:flood(E[0],[k]).has(i)}).from.push(a.join())}
 return{spots:spots.length,start:s0,news:Object.values(g).map(q=>({to:q.to.join(),from:q.from.slice(0,3).join(' ')+(q.from.length>3?' +'+(q.from.length-3):''),back:q.back}))}},[+process.argv[2]||0,+process.argv[3]||0,+process.argv[4]||0])),p.errs);await b.close()})()
