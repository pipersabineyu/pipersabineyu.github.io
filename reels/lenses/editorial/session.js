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
 const q=t>=54?0:ui(),w=phone?562:841
 const x=(W-w)/2, y=H/2-20
 shell(phone?'Personal':'Personal workspace','New request')
 layer(t>=54?1:1-go(2.72,2.96),()=>{
  star(x+25,y-64,23)
  serif('What are we working on?',x+66,y-49,phone?43:56,w-70)
  popup(x,y,w,198)
  rect(x+23,y+19,238,42,'#f1f4ec',10)
  icon('sheet',x+46,y+40,22,green)
  txt('Shipping pilot.csv',x+66,y+47,19,green,500)
  icon('close',x+240,y+40,15)
  if(t>=54)typing('',x+25,y+108,phone?28:36,w-55,55,56);else typing('Create a strategy for our holiday launch.',x+25,y+108,phone?28:36,w-55,.12,2.16)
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
const dragEnd=154+measure(original,46).width
function draft(){
 shell('Holiday launch','Strategy   /   Draft')
 const u=go(3.43,4.3)
 zoom(1+.17*u,600,355,()=>{
  icon('doc',164,143,25)
  txt('Claude draft',188,151,22,muted)
  icon('comment',1050,143,24);icon('share',1102,143,24)
  line(154,173,1120,173)
  serif('Holiday launch strategy',154,257,65)
  passage(original,154,355,46,original,'#cfdef1',go(4.3,5.03))
  txt('PILOT RESULTS',154,442,19,muted,600)
  serif('Sales doubled. Profit fell 10%.',154,501,39)
  icon('sheet',169,548,25);txt('Shipping pilot.csv',192,555,22,muted)
  serif('Expand nationwide before the holidays.',154,636,36,990,muted)
  reveal(5.02,()=>{popup(643,374,360,74);icon('comment',678,410,25);line(711,392,711,429)
   rect(723,383,270,56,press(5.72)?rust:ink,12);icon('layers',751,411,26,white);txt('Review with Lenses',776,420,23,white,600)},.2)
 })
}
function picker(){
 rect(0,0,W,H,'#eeece5')
 const p=go(5.72,6.1)
 zoom(.94+p*.06,800,464,()=>{
  popup(173,46,934,626)
  star(238,117,22);serif('Claude Lenses',283,135,53);icon('close',1050,104,27)
  txt('Choose expert methods to review this draft',219,189,27,muted)
  for(let i=0;i<3;i++){
   const y=228+i*104,a=6.49+i*.67
   line(220,y,1060,y)
   lens(i,223,y+61,false);txt(tests[i],487,y+47,30)
   txt(bylines[i]+'   ·   v'+versions[i],487,y+81,21,muted)
   rect(998,y+35,36,36,t>=a?ink:white,9,rule)
   if(t>=a)icon('check',1016,y+53,25,white)
  }
  line(220,540,1060,540)
  icon('doc',236,604,26);txt('Holiday launch strategy',261,612,24,muted)
  action('Review draft',814,573,244,8.55)
 })
}
const selected=['everyone','$2M','Sales doubled.']
function methodsView(){
 const k=t<11.32?0:t<13.76?1:2
 const a=[8.55,11.32,13.76][k],hue=colors[k]
 const p=go(8.55,9.19)
 zoom(.8+.2*p,640,300,()=>{
  rect(-200,-120,1700,1000,paper)
  icon('doc',97,82,29);txt('Holiday launch strategy',126,91,27,muted)
  for(let i=0;i<3;i++){
   const x=505+i*228
   if(i===k)rect(x-15,48,214,66,colors[i]+'11',15)
   lens(i,x,92,i===k)
  }
  line(82,142,1198,142)
  const y=249-91*go(13.76,14.22)
  crop(0,145,W,215,()=>{
   layer(1-go(13.76,14.04),()=>passage(original,82,y,56,selected[Math.min(1,k)],hue+'32',k===2?0:go(a+.08,a+.39)))
   layer(.25+.75*go(13.76,14.1),()=>passage('Sales doubled. Profit fell 10%.',82,y+91,56,selected[2],hue+'32',k===2?go(14.07,14.34):0))
  })
  reveal(a+(k===2?.43:.28),()=>{
   line(84,400,84,598,hue,5)
   txt('by '+bylines[k].split(' ·')[0],135+txt(tests[k],115,423,29,hue,600),423,25,muted)
   serif(['Will new buyers come back?','Will extra sales cover delivery?','What else changed?'][k],114,502,55)
   if(k===2){
    rect(114,539,382,64,press(16.56)?rule:white,14,rule);icon('sheet',150,571,29);txt('Shipping pilot.csv',178,580,28);icon('arrow',458,572,27)
   }else txt(['Track second orders before expanding.','Each free delivery costs $9.'][k],116,570,33,muted)
  })
 })
}
function report(){
 const v=go(17.68,18.46),lift=go(19.33,19.87)
 rect(0,0,W,H,'#232622')
 layer(1-go(17.68,17.94),()=>{popup(84,62,1112,596);icon('sheet',159,137,37);serif('Shipping pilot.csv',200,153,46)
  line(138,198,1144,198)
  ;['Metric','Before','Pilot','Change'].forEach((s,i)=>txt(s,[146,466,687,941][i],257,24,muted))
  for(let i=0;i<3;i++){
   const y=356+i*107
   line(138,y-60,1144,y-60)
   txt(['$50k','$5k','$10k'][i],466,y,34);txt(['$100k','$10k','$9k'][i],687,y,34)
  }
 })
 const light=mixColor(ink,paper,go(17.68,17.9))
 for(let i=0;i<3;i++){
  const f=go(17.68+i*.49,18.44+i*.49),x=98+381*i,y=356+i*107
  const col=i===2?mixColor(ink,'#ffa07d',go(17.68,17.9)):light
  layer(i===0?1:(1-go(17.68,17.91))+go(17.91,18.04)*f,()=>{
   txt(['Sales','Ad spend','Profit'][i],mix(146,x,i===0?v:go(17.91,18.13)),mix(y,167,i===0?v:go(17.91,18.13))+94*lift,mix(34,36,v),light)
   txt(['+100%','+100%','−10%'][i],mix(941,x,i===0?v:go(17.91,18.13)),mix(y,279,i===0?v:go(17.91,18.13))+94*lift,mix(34,95,v),col,500)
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
 reveal(19.69,()=>serif('Was free shipping actually responsible?',640,130,60,1170,white,'center'))
}
function mixColor(a,b,p){
 return '#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),p)).toString(16).padStart(2,'0')).join('')
}

function findings(){
 const p=go(22.33,22.87)
 const y=324-151*p
 lens(2,114,y-67)
 serif('We can’t isolate the shipping effect.',114,y+3,57)
 layer(1-go(22.33,22.56),()=>txt('Sales and ad spend both doubled.',114,y+73,34,muted))
 layer(go(22.6,22.92),()=>{
  for(let i=0;i<2;i++){
   const yy=247+i*110
   line(114,yy-32,1166,yy-32);lens(i,114,yy+26)
   serif(['Test an offer for new buyers.','Hold until orders cover delivery.'][i],395,yy+29,41)
  }
  popup(106,482,1068,139);icon('layers',151,555,32)
  typing('Find a better approach.',197,567,42,800,23.51,25)
  rect(1080,519,65,65,press(25.52)?ink:rust,16);icon('send',1112,551,34,white)
 })
}
function edit(){
 const out=1-go(30.37,30.62),into=go(30.99,31.31)
 const y=241,x=100
 icon('doc',116,94,27);txt('Holiday launch strategy',146,103,27,muted)
 txt(t<30.37?'Proposed change':'Saved   ✓',1177,103,25,muted,500,500,'right')
 line(100,147,1180,147)
 const prefix=measure('Spend $2M on ',57).width
 const mid=measure('free shipping',57).width
 layer(out,()=>{
  serif('Spend $2M on ',x,y,57)
  serif(' for everyone.',x+prefix+mid,y,57)
  const a=go(25.8,26.23)
  line(x,y-16,x+measure(original,57).width*a,y-16,'#b34232',3)

  reveal(26.9,()=>{
   serif('Why $75?',100,440,42)
   txt('If a $52 basket grows by $23, a 40% margin adds $9.20.',100,501,33)
   txt('That could cover the $9 delivery. Test it first.',100,552,33,muted)
   action('Accept revision',886,598,290,30.37)
  })
 })
 layer(out,()=>serif('free shipping',x+prefix,y,57))
 const move=go(30.51,31.06)
 layer(go(26.11,26.48),()=>serif(revision,x,mix(340,324,go(26.11,26.48))-109*move,57,1100,mixColor(green,ink,move)))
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
function work(){
 const i=t<36.62?0:t<39.08?1:t<41.54?2:3
 const a=[35.08,37.96,40.46,42.84][i],p=go(a,a+.32)
 const dark=i===1||i===3,fg=dark?white:ink,sub=dark?'#dfdcd4':muted
 rect(0,0,W,H,[paper,'#212322','#eae7df','#632719'][i])
 const title=['Research notes','checkout.ts','Checkout   /   Mobile','Board deck   /   04'][i]
 icon(['doc','folder','layers','panel'][i],95,78,30,sub);txt(title,126,88,29,sub)
 if(i===0){
  serif('Pilot findings',83,219,62)
  if(t<a+.1)layer(1-go(a,a+.1),()=>passage('Free shipping doubled sales.',84,336,66,'doubled','#f5ceb8',1))
  else reveal(a+.1,()=>serif('Sales doubled during the pilot.',84,336,66))
  icon('sheet',101,436,32);txt('Shipping pilot.csv     Sales +100%    /    Ad spend +100%',134,449,31,muted)
 }else if(i===1){
  const code=(s,x,y,col=fg)=>txt(s,x,y,42,col,400,1140,'left','monospace')
  code('function',86,210,'#f4ab85');code('shipping(',313,210)
  rect(536,173,131,47,p?'#212322':'#754325',4);code('total',540,210);code(') {',666,210)
  if(p)reveal(a+.17,()=>code('validateAmount(total);',156,286,'#b4dcbc'))
  code('return total > 75 ? 0 : 9;',156,286+76*p);code('}',86,362+76*p)
 }else if(i===2){
  popup(265,136,750,380);txt('ORDER TOTAL',318,205,23,muted,600);serif('$52.00',318,284,62)
  txt('Add $23.01 for free delivery.',318,343,34)
  rect(318,383,644,87,mixColor('#c1d1c6','#174934',p),16)
  center('Continue shopping',640,439,36,white,600)
 }else{
  txt('HOLIDAY LAUNCH    /    GOAL',87,208,23,sub)
  layer(1-go(a,a+.14),()=>serif('Make the launch a success.',84,361,85,1110,fg))
  reveal(a+.14,()=>{serif('Lift profit per visitor',84,332,97,1100,fg);serif('vs. control in 30 days.',84,438,97,1100,fg)})
 }
 line(82,552,1198,552,dark?'#ffffff44':'#cccbc6')
 icon('layers',105,630,34,fg);txt('@'+['Evidence','Security','Accessibility','Clarity'][i],138,640,30,fg,600)
 txt(['Avoid claiming cause.','Check the input first.','Increase button contrast.','Name the metric and deadline.'][i],402,640,31,fg,400,550)
 rect(982,599,212,62,press(a)?rust:fg,15);center(t<a?'Apply edit':'✓  Applied',1088,640,26,dark?ink:white,600)
}
function team(){
 shell('Commerce team','Holiday launch')
 if(t<46.81){
  icon('lock',154,168,26);txt('Private Lens   /   Leo Park',181,178,27,muted)
  serif('@LaunchReadiness',140,282,78)
  txt('Require a stop rule before launch.',143,376,42)
  action(t<46.36?'Share with team':'✓  Shared',146,470,324,46.36)
  return
 }
 serif('Holiday launch strategy',107,195,59)
 const p=go(48.22,48.62),q=go(51,51.25)
 serif('Expand only if profit per visitor rises.',108,292,49)
 rect(109,355,367,67,t>=48.22?'#e2e0d8':white,14,rule);icon('layers',145,388,30,ink)
 txt('@LaunchReadiness',176,398,29,ink,600)
 layer(p*(1-go(50.84,51)),()=>{
  serif('Who stops the test if profit falls?',109,527,51)
  action('Add stop rule',110,585,257,50.84)
 })
 layer(q,()=>{
  icon('check',518,387,26,green);txt('Stop rule added',541,397,25,green)
  serif('Finance stops the test if profit per visitor',109,527,48)
  serif('falls below the control.',109,586,48)
 })
}
const taps=[2.6,5.72,6.49,7.16,7.83,8.55,11.32,13.76,16.56,25.52,30.37,35.08,37.96,40.46,42.84,46.36,48.22,50.84]
window.taps=taps
function pointer(){
 if(t>=4.3&&t<=5.03){
  const x=600+1.17*(mix(154,dragEnd,go(4.3,5.03))-600)
  line(x,315,x,363,ink,3);line(x-6,315,x+6,315,ink,3);line(x-6,363,x+6,363,ink,3);return
 }
 const coords=[[1014,499],[885,421],[1015,282],[1015,386],[1015,490],[981,608],[839,82],[1064,82],[388,574],[1117,559],[1081,635],[1139,640],[1139,640],[1139,640],[1139,640],[388,506],[390,396],[306,620]]
 for(let i=0;i<taps.length;i++){
  const a=taps[i],b=taps[i-1]||-1
  const linked=a-b<.91
  const start=linked?b+.1:a-.69
  if(t<start||t>(taps[i+1]-a<.91?a+.1:a+.32))continue
  const [x,y]=coords[i],u=go(start,a-.08)
  const [sx,sy]=linked?coords[i-1]:i===1?[600+1.17*(dragEnd-600),352]:[x+(x<540?228:-163),y>450?y-105:y+117]
  const alpha=(linked?1:go(start,start+.18))*(taps[i+1]-a<.91?1:1-go(a+.09,a+.32))
  layer(alpha,()=>{
   const size=1.19-.26*span(a-.07,a+.015,.08)
   c.scale(size,size)
   const path=new Path2D('M0 0L3 30L10 23L17 35L23 32L16 20L27 19Z')
   c.shadowBlur=6;c.shadowColor='#32231555';c.fillStyle='#191916';c.strokeStyle=white;c.lineWidth=2.3;c.fill(path);c.stroke(path)
  },mix(sx,x,u),mix(sy,y,u)-24*Math.sin(Math.PI*u))
  return
 }
}
function scene(){
 if(t<2.73||t>=54.52)compose()
 else if(t<5.72){if(t<2.96)compose();else reveal(2.96,draft,.28)}
 else if(t<8.55)picker()
 else if(t<16.56)methodsView()
 else if(t<21.14)report()
 else if(t<25.52)findings()
 else if(t<33.87)edit()
 else if(t<44)work()
 else if(t<52.22)team()
 else{
  star(358,341,31);serif('Claude Lenses',418,373,89)
  center('See your work differently.',640,449,35)
 }
 pointer()
}
window.frame=seconds=>{
 t=seconds;c.reset();c.scale(1.5,1.5);c.lineCap='round';c.lineJoin='round'
 rect(0,0,W,H,paper)
 if(t===55)t=0
 const fade=1-span(52,52.22,.22)-span(54.21,54.52,.31)
 layer(fade,scene)
 return canvas
}

