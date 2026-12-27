// The whole opening story as contact sheets, to judge its flow. args: [from] [to] [step] in film seconds without the naming, [w h] -> /tmp/film-0.png ...
const {open}=require('./lib'),fs=require('fs');(async()=>{const[from=0,to=80,step=.5,w=844,h=390]=process.argv.slice(2).map(Number),{b,p}=await open({w,h,d:3,story:true});
await p.evaluate(()=>{__f(2);villain='GRIMSNATCH';ui.touch=true;ui.safe={l:26,r:26,t:0,b:11};startStory(-1);
window.__sheet=(from,to,step)=>{const C=5,R=6,pics=[];let film=0,next=from,cv=null,x,n=0,max=0;const W=VW,H=VH;
 while(story&&film<=to){if(SCENES[story.i].naming){nextScene();continue;}
  if(film>=next-1e-6){next+=step;ui.safe={l:26,r:26,t:0,b:11};const t0=performance.now();draw();max=Math.max(max,performance.now()-t0);if(!cv){cv=document.createElement('canvas');cv.width=C*(W+4);cv.height=R*(H+4);x=cv.getContext('2d');x.imageSmoothingQuality='high';}
   const cx=n%C*(W+4),cy=(n/C|0)*(H+4);x.drawImage(document.getElementById('screen'),cx,cy,W,H);x.fillStyle='#000';x.fillRect(cx+W/2-34,cy+1,68,11);x.fillStyle='#ff0';x.font='10px monospace';x.fillText(film.toFixed(2)+' '+story.i+':'+story.t.toFixed(2),cx+W/2-32,cy+10);if(++n===C*R){pics.push(cv.toDataURL());cv=null;n=0;}}
  __f(1);film+=1/60;}
 if(cv)pics.push(cv.toDataURL());return{pics,film,max};};});
const r=await p.evaluate(([a,b,c])=>__sheet(a,b,c),[from,to,step]);r.pics.forEach((q,i)=>fs.writeFileSync(`/tmp/film-${i}.png`,Buffer.from(q.split(',')[1],'base64')));
console.log('sheets',r.pics.length,'film',r.film.toFixed(1),'slowest draw ms',r.max.toFixed(1),p.errs);await b.close()})()
