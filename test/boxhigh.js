// Is every box within an easy jump? For each box: from everywhere he can stand below it (at most 2 tiles to the side, ships at every moment of their trip)
// the share of spots and moments where a jump straight up breaks it, holding Jump to the top (full) and for .17 s (short).
// boxhigh.js [other index.html]. Expect tooHigh []: a box is too high when a short jump from right under it is not enough at any moment.
const {open}=require('./lib');(async()=>{const{b,p}=await open();
if(process.argv[2]){const u=await p.url();await p.route(u,r=>r.fulfill({path:process.argv[2],contentType:'text/html'}));await p.reload();await p.waitForTimeout(1500);}
const o=await p.evaluate(()=>{QUIET=true;const all=[],tooHigh=[];const st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})};
const name=(lv,x)=>{for(const q of LEVELS[lv].parts){if(x<q.width)return q.name;x-=q.width}};
for(let lv=0;lv<LEVELS.length;lv++){loadLevel(lv);const base=newGame(3);base.ents.forEach(e=>{if(e.foe){e.st='gone';e.t=-1e9}});
 for(let i=0;i<LW*LH;i++){const k=base.tiles[i];if(k!==11&&k!==12)continue;const bx=i%LW,by=i/LW|0;const c={full:[0,0],short:[0,0],mid:0,gap:[]};
  const tryAt=(G0,x,y)=>{for(const[n,hold]of[['full',70],['short',20]]){const G=structuredClone(G0),h=G.hero;h.x=x;h.y=y-h.h;h.vx=h.vy=0;h.safeT=0;st(G,6);if(!h.ground)return;const feet=h.y+h.h,mid=Math.abs(h.x+h.w/2-bx*16-8)<4;c.gap.push(+((feet-(by+1)*16)/16).toFixed(1));
    st(G,hold,{jump:1});st(G,40);const ok=G.tiles[i]===0;c[n][1]++;c[n][0]+=ok;if(ok&&mid&&n==='short')c.mid++}};
  for(let tx=bx-2;tx<=bx+2;tx++){let f=by+1;while(f<LH&&!isSolid(base.tiles[f*LW+tx])&&base.tiles[f*LW+tx]!==2)f++;if(f<LH&&f-by<12&&f-by>2)for(const dx of[0,4,8,12])tryAt(base,tx*16+dx-5,f*16)}
  const G=structuredClone(base);G.hero.safeT=1e9;
  if(G.ents.some(e=>e.deck&&Math.abs(e.hx-bx*16)<e.move+e.w+60)){const x0=G.hero.x,y0=G.hero.y;for(let q=0;q<24;q++){G.hero.x=x0;G.hero.y=y0;G.hero.vx=G.hero.vy=0;st(G,30);for(const e of G.ents)if(e.deck&&e.x-20<bx*16&&e.x+e.w+20>bx*16&&e.y>(by+1)*16&&e.y<(by+12)*16)for(const x of[bx*16-21,bx*16-5,bx*16-1,bx*16+3,bx*16+7,bx*16+21])if(x>e.x-8&&x<e.x+e.w-2)tryAt(G,x,e.y)}}
  const r={level:lv+1,kind:k===11?'$':'?',at:[bx,by],part:name(lv,bx),emptyRows:c.gap.length?[Math.min(...c.gap),Math.max(...c.gap)]:null,full:c.full.join('/'),short:c.short.join('/')};
  all.push(r);if(!c.mid)tooHigh.push(r)}}
return{all,tooHigh}});
for(const r of o.all)if(r.level>4||process.argv[3])console.log(JSON.stringify(r));console.log('tooHigh');for(const r of o.tooHigh)console.log(JSON.stringify(r));console.log(p.errs);await b.close()})()
