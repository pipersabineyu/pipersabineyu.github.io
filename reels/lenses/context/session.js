// An uninterrupted Artifact session. Coordinates are in workspace pixels.
const phone=false, W=phone?624:1280,H=phone?800:720
const canvas=document.createElement('canvas')
canvas.width=phone?936:1920;canvas.height=phone?1200:1080
const c=canvas.getContext('2d',{alpha:false})
const paper='#f9f8f4',white='#fffefa',ink='#272622',muted='#69675f',rule='#dcdad2',rust='#bc502c',green='#216547',blue='#2a5f9b',peach='#fbe8da'
let t=0
const cap=x=>Math.max(0,Math.min(1,x))
const smooth=x=>x*x*x*(10+x*(6*x-15))
const go=(a,b)=>smooth(cap((t-a)/(b-a)))
const span=(a,b,d=.29)=>go(a,a+d)*(1-go(b,b+d))
const mix=(a,b,p)=>a+(b-a)*p
function layer(alpha,draw,x=0,y=0){
 if(alpha<=0)return
 c.save();c.translate(x,y);c.globalAlpha*=alpha;draw();c.restore()
}
function crop(x,y,w,h,fn){layer(1,()=>{c.beginPath();c.rect(x,y,Math.max(0,w),h);c.clip();fn()})}
function rect(x,y,w,h,col,r=0,stroke){
 if(w<=0||h<=0)return
 c.beginPath();c.roundRect(x,y,w,h,r)
 if(col){c.fillStyle=col;c.fill()}
 if(stroke){c.lineWidth=1.2;c.strokeStyle=stroke;c.stroke()}
}
function line(x,y,a,b,col=rule,width=1.4){
 c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=width;c.stroke()
}
function txt(s,x,y,size=19,col=ink,weight=400,limit=1900,align='left',family='Arial'){
 c.font=weight+' '+size+'px '+family
 c.letterSpacing=-size*(family==='Georgia'?.043:family==='monospace'?0:.016)+'px'
 c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y,limit)
 return Math.min(limit,c.measureText(s).width)
}
const serif=(s,x,y,size,limit,col=ink,align='left')=>txt(s,x,y,size,col,400,limit,align,'Georgia')
const center=(s,x,y,size,col=ink,w=500,max=1200)=>txt(s,x,y,size,col,w,max,'center')
const iconPaths={
 doc:'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h4',
 sheet:'M3 3h18v18H3z M3 9h18M3 15h18M10 9v12',
 plus:'M5 12h14M12 5v14',send:'M12 20V4m-7 7 7-7 7 7',
 check:'M4 12l5 5L20 6', close:'M5 5l14 14M19 5 5 19',
 panel:'M2 4h20v16H2z M9 4v16',back:'M14 6l-6 6 6 6',down:'M6 9l6 6 6-6',
 more:'M4 12h1m6 0h1m6 0h1',lens:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 share:'M4 12v9h16v-9M12 16V2M7 7l5-5 5 5',
 layers:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 comment:'M3 4h18v13H9l-6 4zM7 9h10M7 12h6',
 lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3',
 folder:'M2 5h8l2 3h10v12H2z',arrow:'M3 12h17m-7-7 7 7-7 7'
}
function icon(id,x,y,size=22,col=muted){
 layer(1,()=>{c.scale(size/24,size/24);c.strokeStyle=col;c.lineWidth=id==='more'?3.4:1.8;c.stroke(new Path2D(iconPaths[id]))},x-size/2,y-size/2)
}
function star(x,y,r){
 layer(1,()=>{for(let k=0;k<13;k++){c.rotate(Math.PI*2/13);line(0,0,r*(.93+.07*Math.sin(k*3)),0,'#d57450',r*.23)}},x,y)
}
function button(s,x,y,w,fill=ink,col=white,h=46){
 rect(x,y,w,h,fill,12,fill===white?rule:null);center(s,x+w/2,y+h/2+7,20,col,600,w-22)
}
function popup(x,y,w,h){
 layer(1,()=>{c.shadowColor='#241b112a';c.shadowBlur=38;c.shadowOffsetY=12;rect(x,y,w,h,white,19)})
 rect(x,y,w,h,white,19,rule)
}
function typing(s,x,y,size,w,a,b){
 const n=Math.floor(s.length*cap((t-a)/(b-a)))
 const dx=txt(s.slice(0,n),x,y,size,ink,400,w)
 if(t<b+.25)rect(x+dx+2,y-size*.87,2,size*1.1,rust)
}
const ui=()=>go(2.73,3.55)
function shell(label,sub){
 rect(0,0,W,H,paper)
 rect(0,0,W,64,'#f1efe8');line(0,63,W,63)
 icon('panel',30,32)
 if(!phone){serif('Claude',58,42,29,99);line(163,18,163,46,'#cccabe')}
 let x=phone?58:190
 txt(label,x,39,19,muted,500,phone?160:248)
 x+=phone?170:223
 txt('/',x-12,39,20,'#a8a69d')
 txt(sub,x+9,39,19,ink,600,phone?215:460)
 icon('share',W-82,31);icon('more',W-34,31)
}
function compose(){
 const q=t>=27?0:ui(),w=phone?562:841
 const x=(W-w)/2, y=H/2-20
 shell(phone?'Personal':'Personal workspace','New request')
 layer(t>=27?1:1-go(2.72,2.96),()=>{
  star(x+25,y-64,23)
  serif('What are we working on?',x+66,y-49,phone?43:56,w-70)
  popup(x,y,w,198)
  rect(x+23,y+19,238,42,'#f1f4ec',10)
  icon('sheet',x+46,y+40,22,green)
  txt('Shipping pilot.csv',x+66,y+47,19,green,500)
  icon('close',x+240,y+40,15)
  if(t>=27)typing('',x+25,y+108,phone?28:36,w-55,28,29);else typing('Should we roll out free shipping?',x+25,y+108,phone?28:36,w-55,.12,2.16)
  icon('plus',x+39,y+161,24)
  txt('Claude Sonnet',x+w-243,y+168,19,muted,500);icon('down',x+w-98,y+161,18)
  rect(x+w-66,y+136,49,49,press(2.6)?ink:rust,13);icon('send',x+w-42,y+160,25,white)
 },0,-75*q)
}

const press=a=>t>=a&&t<a+.14
const original='Spend $2M on free shipping for everyone.'
const reveal=(a,fn,d=.34)=>{const p=go(a,a+d);layer(p,fn,0,16*(1-p))}
function lens(i,x,y,active=true){
 const hue=active?colors[i]:ink
 icon('layers',x+15,y-10,30,hue)
 txt('@'+names[i],x+42,y,29,hue,600)
}
function measure(s,size){
 c.font='400 '+size+'px Georgia';c.letterSpacing=-.043*size+'px'
 return c.measureText(s)
}
function passage(s,x,y,size,part,hue,p){
 const i=s.indexOf(part),l=x+measure(s.slice(0,i),size).width
 const m=measure(part,size)
 rect(l-m.actualBoundingBoxLeft-2,y-m.actualBoundingBoxAscent-4,(m.actualBoundingBoxLeft+m.actualBoundingBoxRight+4)*p,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent+8,hue,4)
 serif(s,x,y,size)
}
function action(s,x,y,w,a){
 rect(x,y,w,62,press(a)?rust:ink,15)
 center(s,x+w/2,y+40,26,white,600)
}
function zoom(k,x,y,fn){
 layer(1,()=>{c.translate(x,y);c.scale(k,k);c.translate(-x,-y);fn()})
}

function launch(){
 const p=go(5.19,5.82)
 const q=go(7.8,8.37)
 layer(1-p,()=>shell('Holiday launch','Strategy   /   Draft'))
 const x=110
 layer(1-q,()=>{
  icon('doc',126,141,30)
  txt('Holiday launch strategy',159,150,30)
  layer(1-p,()=>action('Review with Lenses',841,108,328,5.13))
  layer(p,()=>{icon('layers',853,140,33);txt('3 Lenses matched',891,150,30,ink,600)})
  line(110,201,1170,201)
  serif(original,x,307,58)
  layer(1-go(5.2,5.48),()=>{
   serif('Sales doubled. Expand nationwide.',x,403,51)
   icon('sheet',132,511,35);txt('Shipping pilot.csv',164,521,31,muted)
  })
  ;[1,0,2].forEach((i,j)=>reveal(5.39+j*.39,()=>{
   const y=405+j*108
   line(x,y-54,1170,y-54)
   const s=['everyone','$2M','Sales doubled.'][i]
   serif(s,x,y+10,40)
   icon('arrow',432,y-2,32,muted)
   lens(i,498,y+8,i===2)
   txt(tests[i],769,y+9,32,i===2?green:muted)
  }))
 })
 layer(q,()=>{
  lens(2,112,164)
  txt('Causal inference   /   Maya Chen',342,164,29,muted)
  passage('Sales doubled.',109,319,109,'Sales doubled.',colors[2]+'24',go(8.2,8.65))
  reveal(8.48,()=>serif('What else changed?',109,446,68))
  icon('sheet',133,543,36);txt('Shipping pilot.csv',170,554,33,muted)
 },0,44*(1-q))
}
function report(){
 const v=go(11.12,11.9),lift=go(12.77,13.31)
 rect(0,0,W,H,'#232622')
 layer(1-go(11.12,11.38),()=>{popup(84,62,1112,596);icon('sheet',159,137,37);serif('Shipping pilot.csv',200,153,46)
  line(138,198,1144,198)
  ;['Metric','Before','Pilot','Change'].forEach((s,i)=>txt(s,[146,466,687,941][i],257,24,muted))
  for(let i=0;i<3;i++){
   const y=356+i*107
   line(138,y-60,1144,y-60)
   txt(['$50k','$5k','$10k'][i],466,y,34);txt(['$100k','$10k','$9k'][i],687,y,34)
  }
 })
 const light=mixColor(ink,paper,go(11.12,11.34))
 for(let i=0;i<3;i++){
  const f=go(11.12+i*.49,11.88+i*.49),x=98+381*i,y=356+i*107
  const col=i===2?mixColor(ink,'#ffa07d',go(11.12,11.34)):light
  layer(i===0?1:(1-go(11.12,11.35))+go(11.35,11.48)*f,()=>{
   txt(['Sales','Ad spend','Profit'][i],mix(146,x,i===0?v:go(11.35,11.57)),mix(y,167,i===0?v:go(11.35,11.57))+94*lift,mix(34,36,v),light)
   txt(['+100%','+100%','−10%'][i],mix(941,x,i===0?v:go(11.35,11.57)),mix(y,279,i===0?v:go(11.35,11.57))+94*lift,mix(34,95,v),col,500)
   layer(v,()=>{
    c.translate(0,94*lift)
    line(x,459,x+322,459,'#61625b')
    rect(x+6,459-73*f,146,73*f,'#666861',4)
    const bar=(i===2?65.7:146)*f
    rect(x+164,459-bar,146,bar,col,4)
    txt('Before',x+7,497,24,'#bdbdb5');txt('Pilot',x+165,497,24,light)
   })
  })
 }
 reveal(13.13,()=>serif('Was free shipping actually responsible?',640,130,60,1170,white,'center'))
}
function mixColor(a,b,p){
 return '#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),p)).toString(16).padStart(2,'0')).join('')
}


function takeaway(){
 lens(2,110,191)
 serif('Ad spend doubled too.',106,326,92)
 reveal(15.14,()=>serif('We can’t isolate the shipping effect.',110,434,57))
 reveal(15.58,()=>{icon('sheet',131,542,33);txt('Shipping pilot.csv    /    No control group',167,552,31,muted)})
}
function edit(){
 const out=1-go(21.77,22.02),into=go(22.39,22.71)
 const y=241,x=100
 icon('doc',116,94,27);txt('Holiday launch strategy',146,103,27,muted)
 txt(t<21.77?'Proposed change':'Saved   ✓',1177,103,25,muted,500,500,'right')
 line(100,147,1180,147)
 const prefix=measure('Spend $2M on ',57).width
 const mid=measure('free shipping',57).width
 layer(out,()=>{
  serif('Spend $2M on ',x,y,57)
  serif(' for everyone.',x+prefix+mid,y,57)
  const a=go(17.2,17.63)
  line(x,y-16,x+measure(original,57).width*a,y-16,'#b34232',3)

  reveal(18.3,()=>{
   serif('Why $75?',100,440,42)
   txt('A $52 basket needs $23 more to reach $75.',100,501,33)
   txt('At 40% margin, that could cover $9 delivery.',100,552,33,muted)
   action('Accept revision',886,572,290,21.77)
  })
 })
 layer(out,()=>serif('free shipping',x+prefix,y,57))
 const move=go(21.91,22.46)
 layer(go(17.51,17.88),()=>serif(revision,x,mix(340,324,go(17.51,17.88))-109*move,57,1100,mixColor(green,ink,move)))
 if(into>0)layer(into,()=>{
  txt('RANDOMIZED PILOT    /    30 DAYS    /    $50K CAP',100,294,23,muted,600)
  ;['Control','Test','Hold constant'].forEach((s,i)=>{
   const y=372+i*73
   line(100,y-47,1178,y-47)
   txt(s,100,y,28,muted)
   txt(['Standard shipping','Free delivery over $75','Ad spend per group'][i],445,y,31)
  })
  line(100,544,1178,544)
  serif('Expand only if profit per visitor rises.',100,626,47)
 },0,20*(1-into))
}

const hits=[[2.6,1014,499],[5.13,1040,142],[21.77,1081,603]]
window.taps=hits.map(h=>h[0])
function cursor(){
 for(const [a,x,y] of hits){
  if(t<a-.82||t>a+.29)continue
  const p=go(a-.82,a-.09)
  layer(span(a-.82,a+.08,.21),()=>{
   const k=1.32-.28*span(a-.065,a+.015,.08)
   c.scale(k,k)
   const path=new Path2D('M0 0L3 30L10 23L17 35L23 32L16 20L27 19Z')
   c.shadowBlur=6;c.shadowColor='#32231555';c.fillStyle='#191916';c.strokeStyle=white;c.lineWidth=2.3;c.fill(path);c.stroke(path)
  },x-229*(1-p),y+(a===5.13?161:-114)*(1-p)-22*Math.sin(p*Math.PI))
 }
}
window.frame=seconds=>{
 t=seconds%28;c.reset();c.scale(1.5,1.5);c.lineCap='round';c.lineJoin='round'
 rect(0,0,W,H,paper)
 if(t<2.96||t>=27.6)layer(t<2.96?1:go(27.6,27.99),compose)
 else if(t<10)reveal(2.96,launch,.31)
 else if(t<14.62)report()
 else if(t<17.07)reveal(14.62,takeaway)
 else if(t<25.25)layer(1-go(24.95,25.25),edit)
 else layer(span(25.25,27.25,.34),()=>{
  star(352,342,32);serif('Claude Lenses',416,374,89)
  center('Catch what you didn’t know to ask.',640,454,36)
 })
 cursor()
 return canvas
}
