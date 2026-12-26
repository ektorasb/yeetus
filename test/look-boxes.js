const {open}=require('./lib');(async()=>{const{b,p}=await open({d:2});let n=0;
for(const l of[0,1]){const xs=await p.evaluate(l=>{begin(l);const o=[];for(let i=0;i<game.tiles.length;i++)if(game.tiles[i]===11||game.tiles[i]===12){const x=i%LW,y=i/LW|0;if(!o.length||x-o[o.length-1][0]>12)o.push([x,y])}return o},l);console.log(xs.length);
for(const[x,y]of [xs[0],xs[xs.length-1]]){await p.evaluate(([x,y])=>{game.hero.x=x*16-30;game.hero.y=y*16+16;moveCamera(game,0,true);draw()},[x,y]);await p.screenshot({path:`/tmp/f${n++}.png`})}}
console.log(p.errs);await b.close()})()
