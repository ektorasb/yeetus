// Replays the recorded run with real touches in real browser audio: which effects fire, and is sound on after the first tap?
const {open}=require('./lib'),fs=require('fs');(async()=>{const{b,p}=await open({d:1});const rec=JSON.parse(fs.readFileSync(`/tmp/rec${process.argv[2]||0}.json`));
await p.evaluate(()=>{for(let i=0;i<best.length-1;i++)best[i]=999;__f(2)});await p.touchscreen.tap(422,20);await p.evaluate(n=>{__f(1);begin(n)},+process.argv[2]||0);await p.waitForTimeout(300);
console.log(await p.evaluate(rec=>{const c={},o=Snd.play;Snd.play=n=>{c[n]=(c[n]||0)+1;if(!Snd.names.includes(n))c['MISSING '+n]=1;o(n)};__f(1);for(const v of rec){if(v<0){if(game.talk)endTalk(game);continue}if(v&1&&!input.left)arrowTaps.push(-1);if(v&2&&!input.right)arrowTaps.push(1);input.left=!!(v&1);input.right=!!(v&2);input.jump=!!(v&4);input.yeet=!!(v&8);__f(1)}
return JSON.stringify({state:Snd.state,mode:game.mode,fired:c,never:Snd.names.filter(n=>!c[n])})},rec),p.errs);
const src=fs.readFileSync(__dirname+'/../index.html','utf8');const used=new Set([...src.matchAll(/sfx\((?:[^()']*\?)?'(\w+)'(?::'(\w+)')?/g)].flatMap(m=>[m[1],m[2]]).filter(Boolean));console.log('used in code',used.size);
await b.close()})()
