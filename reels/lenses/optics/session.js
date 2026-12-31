// Optics · 30 seconds, silent. Coordinates in a 1280 x 720 artboard.
const phone=false, W=phone?624:1280,H=phone?800:720
const canvas=document.createElement('canvas')
canvas.width=phone?936:1920;canvas.height=phone?1200:1080
const c=canvas.getContext('2d',{alpha:false})
const paper='#f2ede4',white='#fffefa',ink='#272622',muted='#69675f',rule='#dcdad2',rust='#bc502c',green='#216547',blue='#2a5f9b',peach='#fbe8da'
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

const clay='#c35331',coal='#212321',cream='#fffaf0',moss='#245947',gold='#edc168'
const pi=Math.PI
function place(x,y,k,fn,angle=0){
 if(k<.001)return
 layer(1,()=>{c.rotate(angle);c.scale(k,k);fn()},x,y)
}
function oval(x,y,rx,ry,fill,stroke,w=1,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*pi)
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
}
function path(d,fill,stroke,w=1){
 const p=new Path2D(d)
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
function card(x,y,w,h,r,bg=white){
 layer(1,()=>{c.shadowColor='#38250e27';c.shadowBlur=43;c.shadowOffsetY=18;rect(x,y,w,h,bg,r)})
 rect(x,y,w,h,bg,r,'#48311720')
}
function clip(x,y,w,h,r,fn){
 layer(1,()=>{c.beginPath();c.roundRect(x,y,w,h,r);c.clip();fn()})
}
function rise(a,x,y,w,h,fn,d=.43){
 const p=go(a,a+d)
 if(p)crop(x,y,w,h,()=>layer(1,fn,0,h*(1-p)))
}
function mask(x,y,r,fn){if(r>0)layer(1,()=>{oval(x,y,r,r);c.clip();fn()})}
function pointer(x,y,a){
 if(t<a-.85||t>a+.44)return
 const p=go(a-.85,a-.09)
 place(x-169*(1-p)+107*go(a+.12,a+.44),y+118*(1-p)+65*go(a+.12,a+.44),1.45*(p**.3)*(1-.28*span(a-.09,a+.01,.09))*(1-go(a+.15,a+.44)),()=>{
  c.shadowBlur=6;c.shadowColor='#32231566'
  path('M0 0L3 30L10 23L17 35L23 32L16 20L27 19Z',coal,white,2)
 })
}
// Engraved parcel. The same artwork travels from the prompt to the proposal and checkout.
function parcel(x,y,k,theta=0){
 place(x,y,k,()=>{
  oval(0,106,119,14,'#431e151a')
  path('M-107 -62L-4 -105L108 -63L8 -13Z','#ffb36f',coal,3)
  path('M-107 -62L8 -13V111L-107 61Z','#ed7143',coal,3)
  path('M8 -13L108 -63V57L8 111Z','#af3f22',coal,3)
  for(let i=0;i<30;i++)line(13+i*3,-10-i*1.5,13+i*3,100-i*1.6,'#702816',.95)
  path('M-67 -79L46 -33L46 12L58 0L72 0V-45L-42 -89Z',cream,coal,2)
  layer(1,()=>{c.transform(1,.43,0,1,0,0)
   rect(-92,5,76,48,cream,3,coal)
   for(let i=0;i<16;i++)line(-84+i*3.8,27,-84+i*3.8,44,coal,i%3===0?2.6:1)
   txt('AIR PARCEL',-86,20,10,coal,700)
   path('M-90 87V63m-7 7 7-7 7 7M-72 87V63m-7 7 7-7 7 7',null,coal,3)
  })
 },theta)
}
function postArt(x,y,k){
 place(x,y,k,()=>{
  oval(0,0,165,165,'#f7c073')
  for(let j=-3;j<=3;j++)path('M-200 '+(j*16)+'q60 -27 120 0t120 0t120 0t120 0',null,coal,2)
  parcel(0,0,1.1,-.11)
  place(108,-94,.84,()=>{
   oval(0,0,61,61,cream,coal,3);oval(0,0,53,53,null,coal,1.8)
   oval(0,0,38,38, null,clay,1.3)
   oval(0,0,20,38,null,clay,2);oval(0,0,38,17,null,clay,2)
   line(-38,0,38,0,clay,2);line(0,-38,0,38,clay,2)
  },.4)
 })
}
function optic(x,y,r,i,p=0){
 const hue=[clay,'#325c81',moss][i]
 place(x,y,r/100,()=>{
  oval(0,0,99,99,['#ffe9cd','#dfebf3','#e4eee1'][i],hue,1.5)
  for(let n=0;n<18;n++){
   const a=n*pi/18+p
   oval(0,0,91,32+10*Math.cos(a*(i+2)*2),null,hue,1.68,a)
  }
  oval(0,0,38,38,hue)
  if(i===0)path('M-18 13L-5 0L4 7L19 -13H6M19 -13V0',null,cream,4)
  if(i===1)center('$',0,14,42,cream)
  if(i===2){oval(-4,-4,13,13,null,cream,4);line(6,6,18,18,cream,4)}
 })
}
function artifact(i){
 const bg=[moss,coal,'#f9d38b',cream,'#d8e0ed',clay][i]
 const fg=[cream,cream,coal,coal,coal,cream][i]
 card(-119,-143,238,286,14,bg)
 txt(['Storefront','checkout.ts','Research','Launch plan','Pilot results','Campaign'][i],-97,-103,22,fg,600)
 line(-95,-80,95,-80,fg+'62')
 if(i===1){
 for(let j=0;j<9;j++)rect(-96+(j%3)*11,-58+j*20,65+(37*j)%105,7,[gold,'#97cfbc',cream][j%3],3)
 }else if(i===4){
 for(let j=0;j<6;j++){const h=30+j*20+Math.sin(j*3)*23;rect(-94+32*j,96-h,24,h,j===5?clay:'#335475',4)}
 }else if(i===2){
 serif('“',-98,28,108);serif('I left at',-60,17,39);serif('checkout.”',-60,64,39)
 }else{
  parcel(0,7,.64,i===5?.18:-.12)
  rect(-83,96,166,16,fg,8)
 }
}
function opening(){
 const pull=go(1.86,2.63)
 for(let j=0;j<6;j++){
  const side=j<3?-1:1,n=j%3
  const a=go(.06+n*.1,.73+n*.1)
  place(640+side*(513+340*pull+(1-a)*250+30*Math.cos(n*3)),(n-1)*274+357+side*(34+99*pull-28*t),.94,()=>artifact(j),side*(.15-n*.14+.4*pull))
 }
 const u=go(1.94,2.62)
 const x=640,y=365
 place(x,y,1,()=>{
  crop(-393,-200,786,205,()=>layer(1,()=>{
   star(-295,-106,27);serif('Anyone can create.',-240,-83,67)
  },0,-240*go(1.88,2.23)))
  const w=710+442*u,h=166+409*u
  card(-w/2,51-h/2-49*u,w,h,26)
  clip(-w/2,51-h/2-49*u,w,h,26,()=>{
   layer(1,()=>{
    const s='Draft a free shipping plan'
    const n=Math.floor(cap((t-.14)/1.12)*s.length)
    const dx=txt(s.slice(0,n),-316,33,43)
    rect(-314+dx,-3,2,45,clay)
    icon('plus',-299,91,31);icon('sheet',-226,91,25)
    txt('Pilot.csv',-203,99,24,muted)

    rect(259,59,65,62,t>1.84?coal:clay,17);icon('send',291,91,36,white)
   },0,-560*u)
   if(u>0)place(0,51-49*u,w/1156,()=>layer(1,documentShot,-640,-363+685*(1-u)))
  })
 })
 pointer(943,462,1.85)
}
function documentShot(){
 const p=go(4.99,5.89)

 rect(62,74,1156,580,white,26)
 icon('panel',118,125,26)
 serif('Claude',148,136,33)
 txt('/    Launch proposal',264,134,25,muted)
 icon('share',1102,123,27);icon('more',1160,124,27)
 line(64,171,1216,171)
 crop(65,174,1148,476,()=>{
  layer(1,()=>{
   postArt(966,393,.98)
   txt('PILOT RESULTS',127,253,23,muted,600)
   serif('Sales doubled.',124,338,80)
   serif('Go nationwide.',124,427,80)
   rise(3.29,118,457,662,67,()=>txt('But what did we miss?',128,503,38,muted))
   rise(3.7,119,525,630,102,()=>{
    rect(125,538,428,72,t>=4.98?clay:ink,18)
    star(163,574,17);center('Review with Lenses',346,586,33,white,600)
   })
  },0,0)
 })
 pointer(489,573,4.99)
}

function review(){
 const p=go(4.99,5.78),q=go(7.75,8.82)
 place(640,360-801*p,1-.16*p,()=>layer(1,documentShot,-640,-360))

 if(t>=4.99){

  layer(1,()=>{
  rise(5.66,30,29,1220,112,()=>{star(399,80,29);serif('Claude Lenses',457,105,72)})
  rise(5.74,30,133,1220,68,()=>center('One click matches expert methods to your draft.',640,177,39,ink))
  },0,-235*go(7.72,8.27))
 }
 for(let i=0;i<3;i++){
  const u=go(5.00+i*.065,5.78+i*.09)
  const x=mix(340,254+386*i,u),y=mix(575,353,u)
  const cx=mix(x,i===2?640:x-1100,q),cy=mix(y,360,q)
  optic(cx,cy,124*u+(i===2?745*q*q:0),i,1.25*u+q)
  if(i===2)mask(cx,cy,828*q*q,()=>{rect(0,0,W,H,coal);place(cx,cy,.16+.84*q,()=>layer(1,source,-640,-360))})
  if(t<8.28)place(x,513+410*go(7.75,8.26),1,()=>{
   rise(5.77+i*.13,-190,-30,380,160,()=>{
    serif('@'+names[i],0,19,46,360,ink,'center')
    center(['Repeat purchases','Delivery costs','What else changed?'][i],0,66,30,muted)
    center(bylines[i].split(' ·')[0]+'    /    v'+versions[i],0,109,25,muted)
   })
  })
 }
}
function source(){
 rect(0,0,W,H,coal)
 const a=go(9.65,10.26),b=go(10.23,10.87),s=go(12.23,12.71)
 const shift=91*(1-a)
 optic(132,103,39,2)
 txt('@Evidence',196,114,37,cream,600)
 icon('sheet',910,100,29,'#d6d5cb');txt('Shipping pilot.csv',942,111,27,'#d6d5cb')
 line(88,170,1190,170,'#54544e')
 for(let i=0;i<2;i++){
  const f=i?a:go(8.21,9.13),z=i?b:go(8.42,9.34),y=269+155*i+shift
  const col=i?'#ff9863':cream
  crop(72,y-85,1140,151,()=>layer(1,()=>{
   serif(i?'Ad spend':'Sales',92,y+11,57,277,col)
   const x=410,w=453
   rect(x,y-48,w/2,27,'#767971',5)
   rect(x,y-11,w*(.5+.5*z),41,col,6)
   txt(i?'$5k':'$50k',x+12,y-27,20,white,600)
   txt(i?'$10k':'$100k',x+12,y+19,27,coal,600)
   crop(891,y-70,320,133,()=>txt('+100%',909,y+27+122*(1-z),83,col,500))
  },0,(1-f)*160))
 }
 rise(11.14,65,510,1150,139,()=>crop(60,513,1160,131,()=>{
  serif('Did free shipping drive sales?',640,598-136*s,67,1100,cream,'center')
  serif('We can’t tell. Both doubled.',640,734-136*s,67,1100,cream,'center')
 }))
}
function decision(){
 const u=go(14.02,14.85)
 const a=go(17.77,18.45)
 card(59,60,1162,600,26)
 clip(59,60,1162,600,26,()=>{
  icon('doc',118,113,29);txt('Launch proposal',150,124,31)
  txt(t<17.85?'Suggested revision':'✓   Revision accepted',1152,123,26,muted,500,500,'right')
  line(59,165,1221,165)
  crop(83,166,925,171,()=>layer(1,()=>{
   serif('Go nationwide.',126,272,71)
   const d=go(14.85,15.31)
   if(d)crop(110,240,449*d,26,()=>path("M124 252 Q340 244 553 249",null,clay,4))
  },0,-325*a))
  rise(15.04,111,177,1080,244,()=>serif('Run a controlled test.',124,374-109*a,76,1040,moss))
  crop(99,391-85*a,1071,255+84*a,()=>{
   layer(1,()=>{
    txt('Change shipping. Keep ad spend equal.',129,454,36)
    rect(128,513,347,75,t>17.77?moss:ink,17)
    center('Accept revision',302,562,35,white,600)
    parcel(1018,490,.87,-.12)
   },0,377*a)
   for(let i=0;i<2;i++){
    const f=go(17.87+i*.09,18.57+i*.09)
    const x=128+i*524
    layer(1,()=>{
     rect(x,315,495,222,i?'#e2eddf':'#f2ede3',17)
     txt(i?'TEST':'CONTROL',x+28,365,22,muted,600)
     parcel(x+397,418,.61,i?.08:-.08)
     serif(i?'Free shipping':'Standard rates',x+26,424,40,278)
     txt('Same ad budget',x+28,491,28,muted)
    },0,340*(1-f))
   }
   rise(18.44,125,548,1060,90,()=>serif('Compare profit before expanding.',128,608,49))
  })
 })
 pointer(408,551,17.77)
 if(u<1){
  const r=1-u,x=128+512*r,y=112+248*r
  mask(x,y,794*r,()=>{rect(0,0,W,H,coal);place(x,y,.06+.94*r,()=>layer(1,source,-640,-360))})
 }
}
function field(i,a){
 const p=go(a+.96,a+1.41)
 const bg=['#e6b96b','#202a2a','#dce6db'][i]
 rect(0,0,W,H,bg)
 const fg=i===1?cream:ink
 optic(134,151,56,i===1?1:i===2?2:0,.6*p)
 txt(['Design','Engineering','Research'][i],87,285,32,fg,600)
 const title=[['Make it','readable.'],['Catch an','edge case.'],['Question','the claim.']][i]
 title.forEach((s,j)=>serif(s,82,377+80*j,74,472,fg))
 const x=564
 card(x,77,623,566,23,i===1?'#111818':white)
 icon(['layers','folder','doc'][i],x+51,132,30,fg)
 txt(['Checkout   /   Preview','checkout.ts','Research notes'][i],x+86,142,28,fg)
 icon('more',1131,133,28,fg)
 line(x,184,1187,184,i===1?'#3b4342':rule)
 if(i===0){
  postArt(866,313,.62)
  serif('Delivery options',874,475,46,530,ink,'center')
  rect(619,507,515,87,'#efd4a0',19)
  clip(619,507,515,87,19,()=>mask(877,550,270*p,()=>rect(619,507,515,87,moss)))
  center('Continue',877,561,35,white,600)
 }else if(i===1){
  const code=(s,y,col=cream,offset=0)=>txt(s,608+offset,y,35,col,400,535,'left','monospace')
  code('function total(cart) {',274,'#f9ba92')
  crop(607,292,556,83*p,()=>code('if (!cart) return 0',346,'#a9e1bd',20))
  code('return cart.sum()',346+p*77,cream,20)
  code('}',413+p*77)
  line(605,525,1142,525,'#3b4342')
  txt(p>.7?'✓   Empty cart handled':'×   Empty cart failed',610,594,33,p>.7?'#a9e1bd':'#ffac91',600)
 }else{
  crop(593,228,562,176,()=>{
   for(let j=0;j<2;j++){
    const y=291+194*(j-p)
    serif(j?'3 of 5 shoppers':'All shoppers',612,y,55)
    serif('prefer delivery.',612,y+67,55)
   }
  })
  for(let j=0;j<5;j++){
   const x=658+j*105
   oval(x,482,42,42,j<3?moss:'#dcd9cf')
   if(j<3)icon('check',x,482,37,cream)
   else line(x-12,482,x+12,482,muted,4)
  }
  txt('Interview notes   /   5 participants',614,590,30,muted)
 }
}
function closing(){
 const p=go(27.24,27.91)
 const q=go(29.31,30)
 for(let i=0;i<3;i++){
  const a=2*pi*i/3-1.6+p*1.8
  optic(640+149*(1-p)*Math.cos(a),340+149*(1-p)*Math.sin(a),100*(1-p),i,p)
 }
 place(640-292*p-3*q,340-81*q,go(27.52,27.96),()=>{
  star(0,0,38-11*q)
  if(q>.4)crop(42,-83,600*go(29.62,30),161,()=>serif("Anyone can create.",55,23,67))
  crop(54,-72,560*(1-go(29.23,29.58)),144,()=>serif('Claude Lenses',66,32,86))
 })
 crop(60,400,1160,123,()=>center('Go beyond the first answer.',640,474+125*(1-go(27.84,28.24)+go(29.23,29.6)),43))
}
function scene(){
 if(t<2.63)opening()
 else if(t<8.82)review()
 else if(t<14.02)source()
 else if(t<20.24)decision()
 else if(t<27.16){
  const j=Math.floor((t-20.24)/2.31)
  const a=20.24+j*2.31
  const p=go(a,a+.48)
  if(p<1){if(j===0)decision();else field(j-1,a-2.31)}
  const x=j===0?1013:134,y=j===0?420:151
  mask(x,y,1420*p,()=>field(j,a))
 }else {
  if(t<27.61){layer(1,()=>field(2,24.86),0,-720*go(27.16,27.61));layer(1,closing,0,720*(1-go(27.16,27.61)))}else closing()
  if(t>29.61)crop(0,300,1280,420,()=>layer(1,()=>{const old=t;t=0;opening();t=old},0,482*(1-go(29.61,30))))
 }
}
window.frame=seconds=>{
 t=seconds%30;c.reset();c.scale(1.5,1.5);c.lineCap='round';c.lineJoin='round'
 rect(0,0,W,H,paper)
 scene()
 return canvas
}
