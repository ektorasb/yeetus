// The one checkpoint of every level: where it is, and what losing before and after it does. args: LEVEL (all without). Uses runs/recN.json
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open();let bad=0;
for(const lv of process.argv[2]?[+process.argv[2]]:[0,1,2,3,4,5,6,7,8,9,10,11,12]){const rec=JSON.parse(fs.readFileSync(`${__dirname}/../runs/rec${lv}.json`));
const r=await p.evaluate(([lv,rec])=>{QUIET=true;loadLevel(lv);const o={},F=BASE.ents.filter(e=>e.k==='fire'),f=F[0],X=f.x+3,sx=BASE.start.x,near=(a,b)=>Math.abs(a-b)<4;
 const st=(G,n)=>{for(let k=0;k<n&&G.mode!=='talk';k++)stepGame(G,{l:0,r:0,jump:0,yeet:0})},fall=G=>{G.hero.y=LH*16+30;G.hero.vy=0;st(G,140)},hit=G=>{G.hero.safeT=0;G.hero.dash=G.hero.dashWait=0;hurt(G,1);st(G,140)};
 // plays the recorded run until x tiles past the checkpoint (or before it)
 const play=(form,until)=>{const G=newGame(form);let was=0;for(const v of rec){if(v<0){if(G.talk)endTalk(G);continue}const tap=v&2&&!(was&2)?1:v&1&&!(was&1)?-1:0;was=v;for(let k=0;k<2;k++)stepGame(G,{l:v&1,r:v&2,jump:v&4,yeet:v&8,tap:k?0:tap});if(until(G))break}return G};
 o.one=F.length===1&&!!f.mark;o.at=Math.round(f.x/16/LW*100)+'%';
 let G=play(1,G=>G.hero.x>f.x*.7);const lit0=!!G.snap;G.hero.form=1;hit(G);o.before=!lit0&&near(G.hero.x,sx)&&G.shards===0&&G.time<2&&G.mode==='play';
 G=play(1,G=>G.hero.x>f.x*.7);G.hero.form=2;fall(G);o.before2=near(G.hero.x,sx)&&G.hero.form===1&&G.mode==='play';
 for(const[name,how]of[['hit',hit],['fall',fall]]){G=play(1,G=>!!G.snap);const S=G.snap,sh=G.shards,c=G.coins;for(let i=0;i<60;i++)stepGame(G,{r:1});G.shards+=3;G.coins+=5;const t=G.time;G.mode='play';G.hero.form=1;how(G);
  o[name]=G.mode==='play'&&near(G.hero.x,X)&&Math.abs(G.hero.y+24-f.y-28)<2&&G.hero.form===1&&G.shards===sh&&G.coins===c&&G.time>=t&&G.snap===S;how(G);o[name+'Again']=G.mode==='play'&&near(G.hero.x,X)&&G.shards===sh;}
 G=play(1,G=>!!G.snap);G.hero.form=3;G.hero.x=Math.min(f.x+400,LW*16-200);G.shards+=3;const k=G.shards;fall(G);o.fallForm3=near(G.hero.x,X)&&G.hero.form===2&&G.shards===k;
 G=newGame(1);G.hero.x=f.x-6;G.hero.y=f.y-60;G.hero.vx=200;for(let i=0;i<8;i++)stepGame(G,{r:1});o.above=!!G.snap;
 G=newGame(1);G.hero.x=f.x+2;G.hero.y=f.y+90;st(G,1);o.notBelow=!G.snap||isSolid(tileAt(G,f.x>>4,(f.y+90)>>4));
 if(BASE.arena){const A=BASE.arena;G=newGame(1);G.hero.x=A.x0-60;G.hero.y=A.floor-24;for(let i=0;i<900&&G.mode==='play';i++)stepGame(G,{r:1});o.meets=G.mode==='talk';endTalk(G);G.boss.hp=2;G.boss.phase=lv===12?2:3;G.hero.form=1;hit(G);o.bossLost=G.mode==='play'&&near(G.hero.x,X)&&G.boss.hp===golemLeft(0)&&!G.boss.shut&&G.boss.st==='sleep'&&G.met;
  G.hero.x=A.x0-60;G.hero.y=A.floor-24;for(let i=0;i<900&&!G.boss.shut&&G.mode==='play';i++)stepGame(G,{r:1});o.secondTry=G.mode==='play'&&G.boss.shut;}
 return o},[lv,rec]);
 for(const k in r)if(r[k]===false)bad++;console.log(lv,JSON.stringify(r));}
// nothing in the game's texts may say that it is near the middle
const txt=await p.evaluate(()=>LEVELS.flatMap(l=>l.parts.flatMap(q=>q.hints||[])).filter(s=>/MIDDLE|HALF/i.test(s)));
console.log(bad?'FAIL '+bad:'ok',txt,p.errs);process.exitCode=bad?1:0;await b.close()})()
