// Seconds from the first frame. The branches and their edits share one timeline.
const growth='#a5421d', finance='#31579a', grey='#625e55'
const white='#fffefa', line='#ddd8cd'
const accents=colors
function title(s,x,y,size,color=ink,align='center'){
 return text(s,x,y,size,color,400,align,'Georgia')
}
function appear(p,draw){
 if(p<=0)return
 wrap(()=>{c.globalAlpha*=p;c.translate(0,10*(1-p));draw()})
}
function blossom(x,y,r,p){
 wrap(()=>{
  c.translate(x,y);c.rotate((p-1)*.38);c.scale(r/100,r/100)
  for(let j=0;j<13;j++){
   const a=tau*j/13+.066*Math.sin(j*9)
   wrap(()=>{
    c.rotate(a);c.beginPath();c.moveTo(-5,-5);c.lineTo(89+10*Math.sin(j*7),-11)
    c.lineTo(93+8*Math.sin(j*7),9);c.lineTo(0,8);paint('#d47450')
   })
  }
 })
}
function symbol(x,y,i,r,p){
 wrap(()=>{
  c.translate(x,y);c.scale(r/47,r/47);c.rotate((p-1)*.75)
  for(let k=0;k<12;k++)wrap(()=>{
   c.rotate(k*[15,10,6,3,8,30][i]*Math.PI/180)
   c.translate(0,[0,8,k-6,k*2-11,0,9][i])
   box(-35,-13,70,26,[13,4,0,11,1,13][i],null,accents[i],2)
  })
 })
}
function pointer(x,y,p){
 wrap(()=>{
 c.translate(x,y);c.scale(1-.14*p,1-.14*p)
 c.shadowColor='#26150037';c.shadowBlur=8;c.shadowOffsetY=5
 c.beginPath()
 for(const [u,v] of [[0,0],[9,55],[22,39],[37,61],[48,54],[32,32],[54,30],[0,0]])c.lineTo(u,v)
 paint(ink,white,3)
 })
}
// One document stays in view as the selected lenses become reviews.
const phone=canvas.width<1000
const X=canvas.width/2,Y=canvas.height/2
const dim=(wide,small)=>phone?small:wide
const reveal=(t,start,length=.5)=>ramp(t,start,start+length)
const mid=(s,y,size=46,col=grey,w=500)=>text(s,X,y,size,col,w,'center')
function brand(y,scale,angle){
 wrap(()=>{
  c.translate(X,y)
  c.scale(scale,scale)
  blossom(-378,0,62,angle)
  title('Claude Lenses',-287,35,112,ink,'left')
 })
}
const chalk='#f9f6ee',dark='#201f1c',orange='#ffad82'
function words(list,y,size,col,p=1){
 list.forEach((s,i)=>appear(ease((p-i*.09)/.82),()=>title(s,X,y+(i-(list.length-1)/2)*size*1.04,size,col)))
}
function sheets(t){
 const k=ramp(t,2.1,3.78)
 const headers=['Market report','Pitch deck','service.ts','Design brief','Strategy']
 for(let j=0;j<32;j++){
  const p=reveal(t,.32+3.27*(1-(1-j/32)**2),.48)
  if(!p)break
  const i=j%5
  wrap(()=>{
   const a=j*2.4
   c.translate(X+Math.cos(a)*(X*.28+X*.58*((j*7)%11)/10),Y+Math.sin(a)*Y*.77+128*(1-p))
   c.rotate(.21*Math.sin(a)+(1-p)*.23)
   const scale=(.58+.42*p)*dim(1,.77)
   c.globalAlpha=p;c.scale(scale,scale)
   c.shadowColor='#24160030';c.shadowBlur=50;c.shadowOffsetY=23
   box(-272,-170,544,340,14,i===2?dark:white);c.shadowColor='transparent'
   const col=i===2?chalk:ink
   text(headers[i],-228,-91,45,col,600)
   if(i===1||i===3){
    for(let m=0;m<7;m++){const h=38+(m*37%118);box(-225+68*m,122-h,52,h,4,m===5?clay:'#d6cdc1')}
   }else{
    text(i===2?'if (ready) launch()':j%2?'Everyone will buy.':'Demand is certain.',-225,-17,39,i===2?orange:clay)
    for(let m=0;m<4;m++)box(-225,18+m*29,432-(m%3)*54,10,5,'#9e968957')
   }
  })
 }
 const q=ramp(t,3.72,4.17)
 box(0,0,2*X,2*Y,0,'rgba(246,243,235,'+(.84-.79*k+.94*q)+')')
 if(t<3.74)appear(1-ramp(t,2.5,3.24),()=>words(['AI made creation','effortless.'],Y,dim(137,103),ink,reveal(t,.43,.43)))
 else words(['But more isn’t','always better.'],Y,dim(132,104),ink,q)
}
function architecture(t){
 const p=ramp(t,7.7,8.23)
 box(0,0,X*2,Y*2,0,dark)
 if(p<1)appear(1-p,()=>words(phone?['What if AI could','think through the','eyes of an expert?']:['What if AI could think','through the eyes of an expert?'],Y,dim(116,94),paper,reveal(t,5.72)))
 const exit=ramp(t,10.11,10.8)
 const top=dim(163,198),bottom=2*Y-top
 appear(p*(1-exit),()=>{
  mid('Claude draft',top,53,chalk)
  mid('Expert-authored review methods',top+102,dim(43,44),orange)
  appear(reveal(t,9.4),()=>mid('Notes on your draft',bottom+33,54,chalk))
 })
 for(const [j,i] of [1,0,2,3,4].entries()){
  const x=X+(j-2)*dim(327,178),r=dim(89,64),y=Y+30
  const q=reveal(t,8.08+j*.12,.48)
  const travel=ramp(t,8.16+j*.12,9.57+j*.12)
  appear(q*(1-exit),()=>{
   for(const dir of [-1,1]){
    const a=dir===-1?top+140:bottom-45,b=y+dir*(dir<0?r+18:r+87)
    c.beginPath();c.moveTo(X,a);c.bezierCurveTo(X,(a+b)/2,x,(a+b)/2,x,b);paint(null,'#857664',3)
    const u=clamp(dir<0?travel*2:2-travel*2)
    circle(X+(x-X)*u*u*(3-2*u),a+(b-a)*(1.5*u-1.5*u*u+u**3),9,orange)
   }
   text('@'+names[i],x,y+r+60,dim(41,29),chalk,500,'center')
  })
  if(q)wrap(()=>{
   c.globalAlpha*=q*(1-exit);c.translate(x+(X-x)*exit,y-30*exit);c.scale(q,q)
   circle(0,0,r,paper);symbol(0,0,i,r*.87,q)
  })
 }
}
function tap(x,y,t,at){
 const q=ramp(t,at-.12,at+.28)
 if(q>0&&q<1)wrap(()=>{c.globalAlpha*=Math.sin(Math.PI*q);circle(x,y,15+47*q,'#a0928250','rgba(126,108,90,'+(1-q)+')',4)})
}
function documentReview(t){
 const a=dim(268,275),b=dim(643,846)
 const i=t<16.04?0:1
 const weight=j=>j?ramp(t,16,16.43):ramp(t,13.51,13.94)*(1-ramp(t,15.74,16))
 const q=weight(i)
 const edit=reveal(t,18.34,.65)
 const x=X-dim(655,365)
 brand(dim(64,61),.6,1)
 wrap(()=>{
  c.shadowColor='#30170414';c.shadowBlur=50;c.shadowOffsetY=17
  box(x-68,a-140,(X-x+68)*2,dim(820,972),32,white)
 })
 title('Product launch strategy',x,a-21,dim(74,68),ink,'left')
 for(let j=0;j<2;j++){
  const left=x+j*dim(368,357),y=a+78
  box(left,y-43,dim(340,329),86,43,paper)
  wrap(()=>{c.globalAlpha*=weight(j);box(left,y-43,dim(340,329),86,43,colors[j]+'20')})
  symbol(left+53,y,j,38,1);text('@'+names[j],left+108,y+15,43,colors[j],600)
  tap(left+268,y,t,j?16.04:13.55)
 }
 const step=dim(70,79),size=dim(55,50)
 const drafts=['We target professionals.','Customers will pay $99 a month.','Launch next quarter.']
 const revised=['Start with freelance designers.','Test $99 with a paid pilot.','Expand if customers renew.']
 for(let j=0;j<3;j++){
  const y=a+step*j+dim(192,230),active=j===targets[i]
  const width=s=>{c.font=size+'px Georgia';c.letterSpacing=-.052*size+'px';return c.measureText(s).width}
  if(active&&edit<1)box(x-7,y-size*.85,(width(drafts[j])+16)*q*(1-edit),size*1.13,6,colors[i]+'31')
  appear(1-ramp(t,18.34,18.64),()=>title(drafts[j],x,y,size,ink,'left'))
  appear(ramp(t,18.62,18.98),()=>title(revised[j],x,y,size,j===0?colors[1]:j===1?colors[0]:ink,'left'))
 }
 const y=b+dim(72,-50)
 segment(x,y-75,2*X-x,y-75,line,3)
 appear(q*(1-ramp(t,18.34,18.63)),()=>{
  text('@'+names[i]+'   /   '+tests[i],x,y,dim(45,40),colors[i],600)
  title(i?'Who needs this most?':'What’s the evidence?',x,y+dim(86,104),dim(73,67),colors[i],'left')
  text(i?'Pick a first audience before launch.':'Test the price with real buyers.',x,y+dim(155,196),dim(48,45))
 })
 appear(ramp(t,18.64,19.05),()=>{
  text('Your revision',x,y,48,grey,600)
  for(let j=0;j<2;j++){
   symbol(x+37,y+78+j*76,j,35,1)
   text(j?'A specific first audience':'A price to test, not a promise',x+94,y+92+j*76,dim(49,44),colors[j],500)
  }
 })
}
function collection(t){
 box(0,0,2*X,2*Y,0,dark)
 words(phone?['Different experts.','Different perspectives.','Better work.']:['Different experts. Different perspectives.','Better work.'],dim(170,190),dim(80,75),chalk,reveal(t,20.8))
 const left=X-dim(738,408)
 names.forEach((n,i)=>{
  const y=dim(366,415)+i*dim(123,139)
  appear(reveal(t,21+i*.16),()=>{
   segment(left,y-61,2*X-left,y-61,'#534f46',2)
   circle(left+47,y,43,paper);symbol(left+47,y,i,39,1)
   text('@'+n,left+119,y+13,dim(47,41),chalk,600)
   text(tests[i],phone?X+16:left+495,y+dim(13,-5),dim(44,37),orange)
   text(bylines[i],phone?X+16:left+890,y+dim(13,42),dim(38,30),chalk)
   if(i<2){const q=reveal(t,22.42+i*.46);appear(q,()=>text('✓',2*X-left-42,y+16,44,orange,600))}
  })
 })
 mid('Illustrative authors and methods',2*Y-54,32,'#c4bcae')
}
function device(t){
 const p=ramp(t,25.43,26.79),q=ramp(t,25.63,26.06),s=ramp(t,27,27.36)
 const sent=reveal(t,29.08,.36),note=ramp(t,27.76,28.92)
 const y=phone?655:540, x=phone?468:1320
 box(0,0,X*2,Y*2,0,gradient(0,0,2*X,2*Y,'#e1d2bd','#f8f4ed','#bfae98'))
 const scale=dim(1.21,1.16),yaw=.48-.39*p
 const zoom=scale*(dim(6.9,6.3)/scale)**(1-p)
 wrap(()=>{
  // Anchor the dial in screen space as the camera pulls out.
  const anchor=x+scale*(-256*Math.cos(.09)+41*Math.sin(.09))
  c.translate(X+(anchor-X)*p,Y+(y-Y)*p)
  c.scale(zoom,zoom)
  c.translate(256*Math.cos(yaw)-41*Math.sin(yaw),0)
  c.shadowBlur=48;c.shadowColor='#35190670';c.shadowOffsetY=32;c.shadowOffsetX=18
  box(-268,-326,536,650,35,'#624c3f');c.shadowColor='transparent'
  margin(c,{yaw,pitch:.09,angle:(q+s)*Math.PI*.4,lens:s>=.5?0:q>=.5?1:2,progress:1-Math.sin(Math.PI*(s||q))**2,note})
 })
 appear((1-ramp(t,25.45,25.82))*reveal(t,24.69),()=>{box(0,Y-79,X*2,158,0,"#221f1bdd");mid("See your work differently.",Y+24,dim(86,64),paper)})
 // Keep the labels outside the device until the camera clears the bezel.
 appear(ramp(t,phone?26.57:26.25,26.96),()=>{
  const xx=phone?X:438
  title('Margin',xx,phone?124:412,dim(138,106))
  text('Optional e-paper companion',xx,phone?194:495,43,grey,500,'center')
  const caption=(str,opacity)=>appear(opacity,()=>text(str,xx,phone?1155:640,dim(52,48),ink,500,'center'))
  caption('Turn to switch lenses.',1-ramp(t,27.44,27.65))
  caption('Write in the margin.',ramp(t,27.65,27.86)*(1-ramp(t,28.91,29.08)))
  caption('Note sent to Claude ✓',sent)
 })
}
function across(t,j){
 const i=[0,3,4,1][j]
 const p=reveal(t,24.7+j*.95,.35)
 const y=Y-46
 box(0,0,X*2,Y*2,0,j===2?dark:paper)
 const col=j===2?paper:ink
 mid(['Research','Presentation','Code','Design'][j],y-259,53,col)
 const w=dim(1170,806)
 box(X-w/2,y-120,w,211,20,j===2?'#353432':white)
 const s=['“Most users prefer it.”','“An effortless experience.”','loadAll(users)','“Built for everyone.”'][j]
 box(X-w*.39,y-69,w*.78*p,112,10,j===2?'#73415a':colors[i]+'22')
 text(s,X,y+12,dim(81,59),col,400,'center',j===2?'Consolas':'Georgia')
 symbol(X,y+204,i,61,p)
 mid('@'+names[i],y+335,56,j===2?orange:colors[i],600)
}

// Blend entire shots so overlapping shapes and text share a single opacity.
const outgoing=document.createElement('canvas')
outgoing.width=X*2;outgoing.height=Y*2
const buffer=outgoing.getContext('2d',{alpha:false})
function lockup(t){
 const p=reveal(t,37.12,.52)
 appear(p,()=>{
  names.forEach((_,i)=>symbol(X+(i-2)*131,Y-130,i,51,p))
  brand(Y+64,dim(1.39,.98),p)
 })
}
function intro(t){
 const p=reveal(t,10.74,.42)
 appear(p,()=>{
  mid('Introducing',Y-174,48)
  brand(Y-25,dim(1.33,.97),p)
  words(phone?['Expert thinking.','Built into your workflow.']:['Expert thinking. Built into your workflow.'],Y+dim(136,180),dim(66,62),ink,reveal(t,10.98))
 })
}
// In seconds. Half-widths reserve a short overlap around each cut.
const shots=[
 [0,0,sheets],[5.72,.19,architecture],[10.65,.23,intro],
 [13,.17,documentReview],[20.9,.18,collection],
 ...[0,1,2,3].map(j=>[24.7+.95*j,j?.107:.16,t=>across(t,j)]),
 [28.5,.16,t=>device(t-3.8)],
 [33.9,.19,t=>words(['AI democratized','creation.'],Y,dim(119,84),ink,reveal(t,33.86,.39))],
 [35.65,.14,t=>words(['Claude Lenses','democratizes expertise.'],Y,dim(119,84),clay,reveal(t,35.6,.4))],
 [37.16,.16,lockup]
]
function shot(draw,t){
 c.reset();box(0,0,2*X,2*Y,0,paper);draw(t)
}
window.render=f=>{
 const t=f/30
 const idx=shots.findLastIndex(([start,half])=>t>=start-half)
 const [start,half,draw]=shots[idx]
 const mix=idx?ramp(t,start-half,start+half):ramp(t,.34,.86)
 if(mix<1){
  if(idx)shot(shots[idx-1][2],t)
  else shot(()=>wrap(()=>{
   const lift=ramp(t,.02,.5)
   c.translate(X,Y-338*lift)
   c.scale(1-.42*lift,1-.42*lift)
   c.translate(-X,-Y)
   lockup(38.8)
  }),t)
  buffer.drawImage(canvas,0,0)
 }
 shot(draw,t)
 if(mix<1)wrap(()=>{c.globalAlpha=1-mix;c.drawImage(outgoing,0,0)})
 return canvas.toDataURL('image/jpeg',.94).split(',')[1]
}
