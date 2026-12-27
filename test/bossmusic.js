// Real-time sound: which music each boss gets, that it stops and starts cleanly, a broken recording, and the time spent on notes. [slow]: CPU slowdown
const {chromium}=require('/opt/node22/lib/node_modules/playwright');(async()=>{const slow=+process.argv[2]||1;
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),c=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:3,hasTouch:true,isMobile:true}),p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{const C=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){if(d===this.context.destination&&!(this.context instanceof OfflineAudioContext)){const an=this.context.createAnalyser();an.fftSize=32768;C.call(this,an);window.__an=an;window.__ac=this.context;}return C.call(this,d,...a);};
 window.__rms=(n=4096)=>{const u=new Float32Array(32768);__an.getFloatTimeDomainData(u);let s=0;for(let i=32768-n;i<32768;i++)s+=u[i]**2;return +Math.sqrt(s/n).toFixed(4);};});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.evaluate(()=>{keepLook(asLook('0000100'));screen='title';nameVillain('TESTER');});
const cd=await c.newCDPSession(p);if(slow>1)await cd.send('Emulation.setCPUThrottlingRate',{rate:slow});
await p.touchscreen.tap(422,20);await p.waitForTimeout(300);
const w=ms=>p.waitForTimeout(ms),ev=f=>p.evaluate(f);
console.log('level 4 opens in',await ev(()=>{const t=performance.now();begin(3);return Math.round(performance.now()-t)}),'ms');await w(1500);
console.log('golem recording ready',await ev(()=>!!GOLEM_SONG.tape&&[GOLEM_SONG.tape.duration.toFixed(2),GOLEM_SONG.tape.numberOfChannels]));
await ev(()=>Snd.song(null));await w(500);const quiet=await ev(()=>__rms());await ev(()=>Snd.song(bossSong()));await w(1500);console.log('golem: silence',quiet,'fight',await ev(()=>[SONG===GOLEM_SONG,__rms(16384)]));
await ev(()=>Snd.song(null));await w(600);console.log('golem falls: silence',await ev(()=>__rms()));
await ev(()=>Snd.song(PEAK_SONG));await w(1200);console.log('calm tune',await ev(()=>__rms(16384)));
console.log('level 8 opens in',await ev(()=>{const t=performance.now();begin(7);return Math.round(performance.now()-t)}),'ms');await w(500);
await ev(()=>Snd.song(null));await w(500);await ev(()=>Snd.song(bossSong()));await w(1500);console.log('captain: fight',await ev(()=>[SONG===SKARL_SONG,__rms(16384)]));await w(1500);
await ev(()=>Snd.song(null));await w(600);console.log('captain falls: silence',await ev(()=>__rms()));
await ev(()=>Snd.song(bossSong()));await w(1200);console.log('captain again',await ev(()=>__rms(16384)));await ev(()=>{begin(3)});await w(1200);console.log('straight to level 4: own tune',await ev(()=>[SONG===SONGS[3],__rms(16384)]));
await ev(()=>Snd.song(SKARL_SONG));await w(800);
console.log('time to make notes, ms per 45 ms tick:',await ev(async()=>{const O=window.setInterval;const C=AudioContext.prototype.createOscillator;let n=0;AudioContext.prototype.createOscillator=function(){n++;return C.call(this)};const t0=performance.now();await new Promise(r=>setTimeout(r,5000));AudioContext.prototype.createOscillator=C;return[n/5+' tones a second']}));
await ev(()=>{GOLEM_SONG.tape=null;GOLEM_SONG.asked=false;document.getElementById('golem-song').textContent='AAAABBBB';Snd.song(null)});await w(300);await ev(()=>Snd.song(GOLEM_SONG));await w(1500);console.log('broken recording: villain theme instead',await ev(()=>[SONG===BOSS_SONG,__rms(16384)]));
console.log('errors',errs);await b.close()})()
