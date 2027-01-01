// The films after the bosses as contact sheets, with what Yeetus does in them. args: golem|captain|inventor [step] [from] [to] [w h] -> /tmp/show-KIND-0.png ...   LOOK=1101230 for another Yeetus
const {open}=require('./lib'),fs=require('fs');(async()=>{const[kind='golem',...r]=process.argv.slice(2),[step=.5,from=0,to=99,w=844,h=390]=r.map(Number),{b,p}=await open({w,h,d:3});
const q=await p.evaluate(([kind,step,from,to,look])=>{__f(2);if(look)wear(asLook(look));villain='GRIMSNATCH';ui.touch=true;for(let i=0;i<13;i++)best[i]=99;
 begin({golem:3,captain:7,inventor:12}[kind]);__f(3);Object.assign(game,{time:83.2,shards:5,coins:12,yeets:9,idols:[1,0,1]});
 Object.assign(game.boss,{st:'dead',shut:true,y:BASE.arena.floor});startTalk(game,'end');endTalk(game);__f(1);
 const C=4,R=5,pics=[],log=[];let film=0,next=from,cv=null,x,n=0,after=0,max=0,was='';
 while((story||after<2)&&film<=to){if(!story)after+=1/60;
  const H=game.hero,s=[H.ground?'ground':'air',H.glide?'glide':'',H.dash>0?'dash':'',H.pow>0?'power':'',game.mode,H.form,'orbs'+game.orbs.length].join(' ');if(s!==was){was=s;log.push((story?story.i+':'+story.t.toFixed(2):'after '+after.toFixed(2))+' x'+(H.x/16).toFixed(1)+' y'+((H.y+24)/16).toFixed(1)+' '+s);}
  if(film>=next-1e-6){next+=step;ui.safe={l:26,r:26,t:0,b:11};const t0=performance.now();draw();max=Math.max(max,performance.now()-t0);if(!cv){cv=document.createElement('canvas');cv.width=C*(VW+4);cv.height=R*(VH+4);x=cv.getContext('2d');}
   const cx=n%C*(VW+4),cy=(n/C|0)*(VH+4);x.drawImage(document.getElementById('screen'),cx,cy,VW,VH);x.fillStyle='#000';x.fillRect(cx+VW/2-44,cy+1,88,11);x.fillStyle='#ff0';x.font='10px monospace';x.fillText(film.toFixed(2)+' '+(story?story.i+':'+story.t.toFixed(2):'results'),cx+VW/2-42,cy+10);if(++n===C*R){pics.push(cv.toDataURL());cv=null;n=0;}}
  __f(1);film+=1/60;}
 if(cv)pics.push(cv.toDataURL());return{pics,film,max,log,end:{screen,mode:game.mode,levelNo,time:game.time,totals:BASE.totals}};},[kind,step,from,to,process.env.LOOK]);
q.pics.forEach((u,i)=>fs.writeFileSync(`/tmp/show-${kind}-${i}.png`,Buffer.from(u.split(',')[1],'base64')));
console.log(q.log.join('\n'));console.log(kind,'sheets',q.pics.length,'film',q.film.toFixed(1),'slowest draw ms',q.max.toFixed(1),JSON.stringify(q.end),p.errs);await b.close()})()
