// Wall slide speed, one wall gives no height, a shaft can be climbed, and old recorded runs replay unchanged with walls off
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open();const old=[0,1].map(i=>JSON.parse(fs.readFileSync(`/tmp/rec${i}.json`)));
console.log(JSON.stringify(await p.evaluate(old=>{QUIET=true;const o={};
PHYS.WALL_ON=PHYS.SLAM_ON=false;old.forEach((rec,i)=>{loadLevel(i);const G=newGame();for(const v of rec)for(let k=0;k<2;k++)stepGame(G,{l:v&1,r:!!(v&2),jump:!!(v&4),yeet:!!(v&8)});o['old'+i]=[G.mode,G.time.toFixed(2)]});PHYS.WALL_ON=PHYS.SLAM_ON=true;
// a shaft 5 tiles wide and 14 tall
const W='@'.repeat(8)+'     '+'@'.repeat(8);LEVELS.push({name:'TEST',rows:20,sky:'dusk',moss:LEVELS[0].moss,parts:[{name:'x',width:40,top:0,hints:[],map:['','','','',...Array(13).fill('        @@@@     @@@@'),'        @@@@  P  @@@@','      ####################                    G']}]});
LEVELS[LEVELS.length-1].parts[0].map=['','','',...Array(14).fill('        @@@@     @@@@'),'            P','#######################################'];loadLevel(LEVELS.length-1);
const mk=()=>{const G=newGame();for(let i=0;i<30;i++)stepGame(G,{});return G};
let G=mk(),h=G.hero;h.x=12*16+1;h.y=6*16;h.vy=300;let v=[];for(let i=0;i<120;i++){stepGame(G,{l:1});if(i%20==0)v.push(Math.round(h.vy))}o.slide=v;
// best height gain when always returning to the same wall
LEVELS[LEVELS.length-1].parts[0].map=['','','',...Array(14).fill('        @@@@'),'            P','#######################################'];loadLevel(LEVELS.length-1);
let best=-999;for(let hold=0;hold<60;hold+=3){G=mk();h=G.hero;h.x=12*16;h.y=9*16;h.vy=10;for(let i=0;i<30;i++)stepGame(G,{l:1});const y=h.y;let ret=null;for(let i=0;i<200&&ret===null;i++){stepGame(G,{l:1,jump:i<24+hold});if(i>30&&h.x<=12*16+.5)ret=h.y}if(ret!==null)best=Math.max(best,y-ret)}o.sameWallGain=best;
// climb with simple alternating play
for(const gap of[3,4,5,6]){LEVELS[LEVELS.length-1].parts[0].map=['','','',...Array(14).fill('        @@@@'+' '.repeat(gap)+'@@@@'),'            P','#######################################'];loadLevel(LEVELS.length-1);G=mk();h=G.hero;let d=1,t=0,j=0,min=999;
for(let i=0;i<2400;i++){const on=h.ground||(h.slide&&G.t-t>.1);if(on&&!j){j=45;t=G.t;if(h.slide)d=-h.slide}j=Math.max(0,j-1);stepGame(G,{l:d<0,r:d>0,jump:j>4});min=Math.min(min,h.y);if(h.y<48-24)break}o['climb'+gap]=[min<=48-24,+G.t.toFixed(1)]}
return o},old)),p.errs);await b.close()})()
