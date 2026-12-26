// One thumb on the jump button: tap to jump, tap again to slam. Pictures of the button and the pose
const {open}=require('./lib');(async()=>{const{b,c,p}=await open({d:2});const d=await c.newCDPSession(p);await p.evaluate(()=>{__f(2);begin(0);__f(30)});
const pos=await p.evaluate(()=>{const j=buttons().jump;return{x:j.x*view.scale+view.left,y:j.y*view.scale+view.top}});
const S=(t,on)=>d.send('Input.dispatchTouchEvent',{type:t,touchPoints:on?[{...pos,id:0}]:[]}),f=n=>p.evaluate(n=>{__f(n);return[game.hero.slam,game.hero.slamOk,Math.round(game.hero.y)]},n),shot=n=>p.screenshot({path:`/tmp/slam${n}.png`});
await shot(0);await S('touchStart',1);console.log('held',await f(16));await S('touchEnd');console.log('released',await f(3));await shot(1);
await S('touchStart',1);console.log('slam',await f(7));await shot(2);await S('touchEnd');console.log('landed',await f(14));await shot(3);console.log(p.errs);await b.close()})()
