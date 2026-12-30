// Can the level still be finished after losing past the checkpoint? Plays runs/recLEVEL.json to SEC seconds past it, loses the last form, then lets the usual bot go on.
// args: LEVEL SEC SEED. Expect mode "win" (level 8: done true, that is the captain's door)
const fs=require('fs'),M=require('module'),[lv,sec,seed]=[+process.argv[2],+(process.argv[3]||6),process.argv[4]||'1'];
const file=__dirname+'/'+(lv<2?'plan.js':lv===2?'plan3.js':lv===3?'plan4.js':'plan5.js'),rec=fs.readFileSync(`${__dirname}/../runs/rec${lv}.json`,'utf8');let s=fs.readFileSync(file,'utf8');
const lose=`(()=>{const G=newGame(1);let n=0;for(const v of ${rec}){if(v<0){if(G.talk)endTalk(G);continue}for(let k=0;k<2;k++)stepGame(G,{l:v&1,r:v&2,jump:v&4,yeet:v&8});if(G.snap&&++n>=${sec*60})break}G.mode='play';G.hero.form=1;G.hero.safeT=0;hurt(G,1);for(let i=0;i<140;i++)stepGame(G,{});window.__at=G.hero.x;return G})()`;
const n=s.length;s=s.replace(/let G=newGame\(1?\)/,'let G='+lose);if(s.length===n)throw'no start found';
s=s.replace(/G\.wp=from;if\(from\)\{[^}]*\}\}/,"G.wp=W.findIndex(q=>q.x>=G.hero.x);").replace(/`\/tmp\/rec/g,'`/tmp/after');
process.argv=lv<2?[0,0,String(lv),seed]:lv<4?[0,0,seed]:[0,0,String(lv),seed];
const m=new M(file);m.filename=file;m.paths=M._nodeModulePaths(__dirname);m._compile(s,file);
