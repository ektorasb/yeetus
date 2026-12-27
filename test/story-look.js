// Pictures of the opening story. args: "scene:second scene:second ..." [w h], LOOK=110223 for another Yeetus -> /tmp/s0.png ...
const {open}=require('./lib');(async()=>{const w=+process.argv[3]||844,h=+process.argv[4]||390,{b,p}=await open({w,h,d:2,story:true});
await p.evaluate(look=>{__f(2);if(look)wear(asLook(look));villain='GRIMSNATCH';ui.touch=true;ui.safe={l:26,r:26,t:0,b:11};startStory(-1)},process.env.LOOK);let i=0;
for(const q of process.argv[2].split(' ')){const[s,t]=q.split(':').map(Number);await p.evaluate(([s,t])=>{let n=0;if(story&&(story.i>s||(story.i===s&&story.t>t)))startStory(-1);if(!story)startStory(-1);while(story&&(story.i<s||(story.i===s&&story.t<t))&&n++<9000){if(SCENES[story.i].naming&&s!==story.i)nextScene();else __f(1);}ui.safe={l:26,r:26,t:0,b:11};draw()},[s,t]);await p.screenshot({path:`/tmp/s${i++}.png`});}
console.log(p.errs);await b.close()})()
