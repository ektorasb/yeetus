// Story moments side by side. args: OUT "scene:second ..." [LOOK]
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open({d:3,story:true});const[out,list,look]=process.argv.slice(2);
const u=await p.evaluate(([list,look])=>{__f(2);if(look)wear(asLook(look));villain='GRIMSNATCH';ui.touch=true;ui.safe={l:32,r:32,t:0,b:14};startStory(-1);const L=list.split(' ').map(q=>q.split(':').map(Number)),W=3,c=mk(VW*W,VH*Math.ceil(L.length/W)),x=c2d(c);
L.forEach(([s,t],i)=>{let n=0;while(story&&(story.i<s||(story.i===s&&story.t<t))&&n++<9000){if(SCENES[story.i].naming&&s!==story.i)nextScene();else __f(1);}ui.safe={l:32,r:32,t:0,b:14};draw();x.drawImage(cv,i%W*VW,Math.floor(i/W)*VH,VW,VH);});return c.toDataURL()},[list,look]);
fs.writeFileSync(out,Buffer.from(u.split(',')[1],'base64'));console.log(p.errs.slice(0,4));await b.close()})()
