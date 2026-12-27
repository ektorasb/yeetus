// The three forms: evolving, damage, falls, restarting, carrying over, saving and the backup code
const {open}=require('./lib');const ok=(n,v,x)=>{console.log(v?'ok  ':'FAIL',n,x===undefined?'':JSON.stringify(x));if(!v)process.exitCode=1;};
(async()=>{const{b,p}=await open();
const r=await p.evaluate(()=>{QUIET=true;const o={},st=(G,n,i={})=>{for(let k=0;k<n;k++)stepGame(G,{l:0,r:0,jump:0,yeet:0,...i})},fall=G=>{G.hero.y=LH*T+30;st(G,2);const m=G.mode;st(G,120);return[m,G.mode,G.hero.form,Math.round(G.hero.x)]};
 let G=newGame();st(G,30);const size=[G.hero.w,G.hero.h];o.start=G.hero.form;o.ups=[evolveHero(G),G.hero.form,evolveHero(G),G.hero.form,evolveHero(G),G.hero.form];o.size=size.join()===[G.hero.w,G.hero.h].join();
 st(G,40);G.ents.find(e=>e.k==='shard').st='got';G.shards=1;hurt(G,1);o.hit1=[G.hero.form,G.mode];hurt(G,1);o.safe=G.hero.form;st(G,200);
 G.cp={x:200,y:G.cp.y};o.fall2=fall(G);o.keeps=G.shards;st(G,200);
 G.hero.x=300;hurt(G,1);o.last=G.mode;st(G,120);o.restart=[G.mode,G.hero.form,Math.round(G.hero.x)===Math.round(BASE.start.x),G.shards,G.time<1,G.cp.x===BASE.start.x];
 st(G,200);G.cp={x:200,y:G.cp.y};o.fall1=fall(G);o.sx=Math.round(BASE.start.x);
 // carrying something while hit in form 1
 G=newGame();G.hero.held=G.ents.find(e=>e.k==='crate').id;G.ents[G.hero.held].st='held';G.ents[G.hero.held].lift=1;hurt(G,1);st(G,120);o.held=[G.mode,G.hero.held];
 return o});
ok('starts in form 1',r.start===1);ok('evolves 1, 2, 3 and then stops',r.ups.join()==='true,2,true,3,false,3',r.ups);ok('same size',r.size);
ok('a hit in form 3 gives form 2',r.hit1.join()==='2,play',r.hit1);ok('safe for a moment after a hit',r.safe===2);
ok('a fall in form 2 gives form 1 at the bonfire',r.fall2.slice(0,3).join()==='out,play,1'&&Math.abs(r.fall2[3]-200)<3&&r.keeps===1,r.fall2);
ok('a hit in form 1 restarts the whole level',r.last==='out'&&r.restart.join()==='play,1,true,0,true,true',r.restart);
ok('a fall in form 1 restarts the level',r.fall1.slice(0,3).join()==='out,play,1'&&r.fall1[3]===r.sx,r.fall1);ok('hit while carrying in form 1',r.held.join()==='play,-1',r.held);
// real frames: win level 1 in form 3, go on, close and reopen
const win=f=>p.evaluate(f=>{game.hero.form=f;const g=game.ents.find(e=>e.k==='gate');game.lit[g.part]=-9;game.hero.x=g.x+19;game.hero.y=g.y+g.h-24;__f(200);const m=game.mode;return m},f);
const load=async()=>{await p.reload();await p.evaluate(()=>__f(2))};
await p.evaluate(()=>{QUIET=false;begin(0);__f(20)});ok('level 1 won',await win(3)==='win');
await p.evaluate(()=>{choose('next');__f(20)});ok('level 2 begins in form 3',await p.evaluate(()=>levelNo===1&&game.hero.form===3));
await load();await p.evaluate(()=>{choose('play');__f(20)});ok('still form 3 after closing the game',await p.evaluate(()=>levelNo===1&&game.hero.form===3));
await p.screenshot({path:'/tmp/f3.png'});await p.evaluate(()=>{trip.to=0;choose('play')});ok('level 1 begins in form 1',await p.evaluate(()=>game.hero.form===1));
const code=await p.evaluate(()=>makeCode());const old=await p.evaluate(()=>{const s='YEET1-7'+(50250).toString(36).toUpperCase()+'-0';return s+'-'+checkOf(s)});
const fresh=async c=>{await p.evaluate(()=>localStorage.clear());await load();return p.evaluate(c=>[loadCode(c),best[0],idolsOf[0],startForm(1)],c)};
const a=await fresh(code),c=await fresh(old);ok('backup code brings the form along: '+code,a[0]&&a[3]===3,a);ok('older code still works: '+old,c[0]&&c[1]===50.25&&c[2]===7&&c[3]===1,c);
ok('changed code is refused',await p.evaluate(c=>!loadCode(c),code.replace('F31','F32')));
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('yeetus.best','44.5');localStorage.setItem('yeetus.idols1','3')});await load();ok('old save opens, level 2 in form 1',await p.evaluate(()=>best[0]===44.5&&unlocked(1)&&startForm(1)===1));
// the death restart seen through real frames
await p.evaluate(()=>{begin(0);__f(60);hurt(game,1);__f(45)});await p.screenshot({path:'/tmp/f1.png'});ok('screen returns after a restart',await p.evaluate(()=>{__f(40);return game.mode==='play'&&game.hero.form===1&&screen==='play'}));
await p.evaluate(()=>{evolveHero(game);__f(9)});await p.screenshot({path:'/tmp/f2.png'});
ok('no errors',!p.errs.length,p.errs);await b.close()})()
