// Climb a 5-wide shaft with real two-thumb touches
const {open}=require('./lib');(async()=>{const{b,c,p}=await open({d:1});const d=await c.newCDPSession(p);
await p.evaluate(()=>{__f(2);LEVELS.push({name:'T',rows:20,sky:'dusk',moss:LEVELS[1].moss,parts:[{name:'x',width:60,top:0,hints:[],map:['','','','',...Array(12).fill('            @@@@@     @@@@@'),'                   P','###########################################################']}]});begin(2);__f(20)});
const pos=await p.evaluate(()=>{const b=buttons(),o={};for(const k in b)o[k]={x:b[k].x*view.scale+view.left,y:b[k].y*view.scale+view.top};return o});
let dir='left',log=0;const S=(t,pts)=>d.send('Input.dispatchTouchEvent',{type:t,touchPoints:pts});await S('touchStart',[{...pos.left,id:0}]);
for(let i=0;i<400;i++){const s=await p.evaluate(()=>{__f(1);const h=game.hero;return{g:h.ground,s:h.slide,y:h.y}});if(s.y<4*16-24+1&&s.g){log=i;break}
 if(s.g||s.s){await S('touchStart',[{...pos[dir],id:0},{...pos.jump,id:1}]);await p.evaluate(()=>__f(8));if(s.s){dir=s.s<0?'right':'left';await S('touchMove',[{...pos[dir],id:0},{...pos.jump,id:1}]);}await p.evaluate(()=>__f(14));await S('touchEnd',[{...pos.jump,id:1}]);}}
console.log('climbed',log>0,await p.evaluate(()=>[game.t.toFixed(1),game.hero.y]),p.errs);await b.close()})()
