// Riding every side wind the plain way (run, jump, keep holding Jump) from many take-off points: how many of its shards does that collect? args: none
const {open}=require('./lib');(async()=>{const{b,p}=await open();
console.log((await p.evaluate(()=>{QUIET=true;const topOf=c=>{for(let y=0;y<LH;y++)if([13,14].includes(BASE.tiles[y*LW+c]))return y+2};const out=[],rowIn=(e,c)=>{let t=1e9,b=-1;for(let y=0;y<LH;y++)if([13,14].includes(BASE.tiles[y*LW+c])){t=Math.min(t,y);b=y}const y=e.y/16;return y>t-1&&y<b+1};
 // [level index, name, start x tile, feet row, kind of approach, first and last column of the stream]
 for(const[lv,name,sx,fy,x0,x1,how]of[[4,'docks',196,15,199,229,'jump'],[6,'thorns',203,13,206,237,'jump'],[7,'fleet',160,13,163,185,'jump'],[5,'market',208,9,209,225,'lift'],[6,'wind lift',62,34,63,75,'lift'],[6,'long drop 1',318,14,321,334,'jump']]){
  loadLevel(lv);const sh=BASE.ents.filter(e=>e.k==='shard'&&e.x/16>=x0&&e.x/16<=x1+1&&rowIn(e,x0+4));let runs=0,got=0,lost=0,hs=new Set();
  for(let off=-40;off<=(how==='jump'?60:0);off+=5)for(const wait of[0,12]){const G=newGame(1),h=G.hero;h.x=sx*16+(how==='jump'?-60:4);h.y=fy*16+16-24-(how==='jump'?1:0);for(const q of G.ents)if(q.foe)q.st='gone',q.t=-1e9;G.cp={x:h.x,y:h.y};
   for(let i=0;i<8;i++)stepGame(G,{});let j=false,n=0;while(n++<1400&&G.mode==='play'&&h.x<(x1+2)*16){const inp={r:how==='jump'||(h.y<topOf(x0+5)*16-off/3&&n>20),jump:false};
     if(how==='jump'){if(h.x>=sx*16+off)j=true;inp.jump=j;}else inp.jump=h.y<x0*0+(fy)*16&&n>wait*4+20;stepGame(G,inp);if(h.glide&&h.blow)hs.add(Math.round((h.y+12)/16*10)/10)}
   runs++;if(G.mode!=='play')lost++;got+=sh.filter(s=>G.ents[s.id].st!==s.st).length}
  out.push([lv+1,name,'runs',runs,'shards',sh.length,'collected',Math.round(got/runs/sh.length*100)+'%','lost',lost,'heights',Math.min(...hs),Math.max(...hs),'shard rows',[...new Set(sh.map(s=>(s.y/16).toFixed(1)))].join()].join(' '))}
 return out})).join('\n'),p.errs);await b.close()})()
