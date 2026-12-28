// The golem's piece of the cloak: gliding and the stream of energy balls, with real touches; both only from chapter 2 on
const {open}=require('./lib');const ok=(n,v,x)=>{console.log(v?'ok  ':'FAIL',n,JSON.stringify(x));if(!v)process.exitCode=1;};
(async()=>{const{b,c,p}=await open({d:2});const cdp=await c.newCDPSession(p),send=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts}),f=n=>p.evaluate(n=>__f(n),n);
const pos=k=>p.evaluate(k=>{const q=buttons()[k];return{x:q.x*view.scale+view.left,y:q.y*view.scale+view.top,id:k.length}},k),S=()=>p.evaluate(()=>({pow:+game.hero.pow.toFixed(1),orbs:game.orbs.length,form:game.hero.form,glide:game.hero.glide,vy:Math.round(game.hero.vy)}));
for(const lv of[0,4]){
 const go=form=>p.evaluate(([l,form])=>{best.fill(50);begin(l);ui.touch=true;game.hero.form=form;__f(40)},[lv,form]);
 await go(3);const A=await pos('ability'),J=await pos('jump'),R=await pos('right');
 await send('touchStart',[A]);await f(8);const on=await S();await send('touchEnd',[]);await f(5);await send('touchStart',[A]);await f(60);const s=await S();await p.screenshot({path:`/tmp/gift-orbs${lv}.png`});
 await send('touchEnd',[]);await f(1);const n0=(await S()).orbs;await f(20);
 if(lv)ok('chapter 2: holding fires on and on',on.pow>9&&s.orbs>8,[on,s]);else ok('chapter 1: one ball per press',s.orbs<=1,[on,s]);
 let k=0;while((await S()).pow>0&&k++<20)await f(60);ok('ability ends in form 2',(await S()).form===2,await S());
 await go(1);await send('touchStart',[J]);await f(lv?46:32);const g1=await S();await p.screenshot({path:`/tmp/gift-glide${lv}.png`});if(lv)ok('holding JUMP glides',g1.glide&&g1.vy<60,g1);else ok('chapter 1: no glide',!g1.glide&&g1.vy>100,g1);
 await send('touchEnd',[]);await f(2);const g2=await S();await send('touchStart',[J]);await f(3);const g3=await S();if(lv)ok('letting go falls, pressing again glides on',!g2.glide&&g3.glide,[g2,g3]);else ok('chapter 1: pressing again in the air does nothing',!g3.glide&&g3.vy>=g2.vy,[g2,g3]);await send('touchEnd',[]);
}
ok('no errors',!p.errs.length,p.errs);await b.close()})()
