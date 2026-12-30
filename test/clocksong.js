// Real-time sound of the last fight: is what comes out of the speaker the same moment of the song as the fight (b.pos)? Prints the difference in ms at every important point. [slow]: CPU slowdown
const {chromium}=require('/opt/node22/lib/node_modules/playwright');(async()=>{const slow=+process.argv[2]||1;
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),c=await b.newContext({viewport:{width:667,height:375},deviceScaleFactor:1,hasTouch:true,isMobile:true}),p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{const C=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){if(d===this.context.destination&&!(this.context instanceof OfflineAudioContext)){const an=this.context.createAnalyser();an.fftSize=32768;C.call(this,an);window.__an=an;window.__ac=this.context;}return C.call(this,d,...a);};
 // finds the last half second of sound in the recording, near where the fight says it is; from: seconds of the song, off: difference in ms, fit: 1 is a perfect match
 window.__where=()=>{const b=game.boss,u=new Float32Array(32768);__an.getFloatTimeDomainData(u);const pos=b.pos,T=CLOCK_SONG.tape,R=T.sampleRate,q=8,L=T.getChannelData(0),M=T.numberOfChannels>1?T.getChannelData(1):L,Q=__ac.sampleRate,n=(Q*.4/q)|0,A=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=0;j<q;j++)s+=u[32768-(n-i)*q+j];A[i]=s;}
  let best=-1,at=0,ea=0;for(const v of A)ea+=v*v;if(ea<1e-6)return{bar:+(pos/BAR_LEN).toFixed(2),silent:true};for(let o=-.25;o<.25;o+=q/Q){const s0=Math.round((T.lead+pos+o-.4)*R);if(s0<0)continue;let ab=0,bb=0;for(let i=0;i<n;i++){let s=0;for(let j=0;j<q;j++){const k=Math.round((T.lead+pos+o-.4+(i*q+j)/Q)*R);s+=(L[k]||0)+(M[k]||0);}ab+=A[i]*s;bb+=s*s;}const v=ab/Math.sqrt(ea*bb+1e-9);if(v>best){best=v;at=o;}}
  return{bar:+(pos/BAR_LEN).toFixed(2),st:b.st,off:Math.round(at*1000),fit:+best.toFixed(2)};};});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.evaluate(()=>{keepLook(asLook('0000100'));screen='title';nameVillain('TESTER');});
const cd=await c.newCDPSession(p);if(slow>1)await cd.send('Emulation.setCPUThrottlingRate',{rate:slow});
await p.touchscreen.tap(333,20);await p.waitForTimeout(300);const w=ms=>p.waitForTimeout(ms),ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{fxOn=false}).catch(()=>{});await ev(()=>{begin(12);const A=BASE.arena;Object.assign(game.hero,{x:A.x0-30,y:A.floor-24.1});game.cp={x:A.x0-30,y:A.floor-24.1};game.hero.form=3;Snd.toggle('fx');
 const s=stepGame;stepGame=(G,i,d)=>{if(G.mode==='play'&&G.boss.st!=='sleep')G.hero.form=3;return s(G,i,d);};});await w(1500);
console.log('song ready',await ev(()=>!!CLOCK_SONG.tape&&[CLOCK_SONG.tape.duration.toFixed(2),CLOCK_SONG.tape.numberOfChannels]));
await ev(()=>{const f=()=>{input.right=game.mode==='play'&&game.boss.st==='sleep';if(game.boss.st==='sleep')setTimeout(f,30);else input.right=false};f()});
for(let i=0;i<60&&await ev(()=>game.mode!=='talk');i++)await w(100);await w(900);const say=async(s)=>console.log(s,JSON.stringify(await ev(()=>__where())));
await say('talk begins');await w(2500);await say('talking');await ev(()=>endTalk(game));await w(1500);await say('fight');await w(3000);await say('fight');
await ev(()=>{game.boss.inv=0;hitInventor(game)});await w(700);await say('after a hit');
await ev(()=>setScreen('pause'));await w(1700);await ev(()=>setScreen('play'));await w(700);await say('after a pause');
await ev(()=>{const b=game.boss;b.pos=31.2*BAR_LEN;b.done=31.2});await w(1300);await say('round again');
await ev(()=>{const b=game.boss;b.inv=0;b.hp=4;hitInventor(game)});await w(600);await say('falls apart');await w(3000);await say('backwards');await w(8000);await say('stands still');
for(let i=0;i<150&&await ev(()=>game.boss.phase!==2);i++)await w(100);await w(700);await say('round two');await ev(()=>{const b=game.boss;b.pos=63.3*BAR_LEN;b.done=63.3});await w(1700);await say('round two again');
await ev(()=>{const b=game.boss;b.inv=0;b.hp=1;hitInventor(game)});await w(700);await say('beaten');await w(1500);await say('beaten');await w(1500);console.log('then',await ev(()=>[game.talk&&game.talk.i,SONG===PEAK_SONG?'calm tune':SONG===CLOCK_SONG?'clock song':'other']));
console.log('errors',errs);await b.close()})()
