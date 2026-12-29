// Seconds from the first frame. The branches and their edits share one timeline.
const growth='#a5421d', finance='#31579a', grey='#625e55'
const white='#fffefa', line='#ddd8cd'
const reviewers=['Growth','Finance']
const accents=[growth,finance]
function title(s,x,y,size,color=ink,align='center'){
 return text(s,x,y,size,color,400,align,'Georgia')
}
function appear(p,draw){
 if(p<=0)return
 wrap(()=>{c.globalAlpha*=p;c.translate(0,20*(1-p));draw()})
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
function identity(p){
 blossom(960-420*p,541,76-9*p,p)
 appear(p,()=>title('Claude Lenses',643,579,120,ink,'left'))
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
function chip(x,y,w,s,active=false){
 box(x-w/2,y-42,w,84,42,active?'#43694e':ink)
 text(s,x,y+13,37,white,500,'center')
}

// One timebase for the two perspectives, the budget and the decision.
const out=p=>1-(1-clamp(p))**4
const reveal=(t,start,length=.55)=>out((t-start)/length)
function label(s,y,col=grey,size=40){
 text(s,960,y,size,col,500,'center')
}
function lens(i,t){
 const col=accents[i],x=i?1375:545
 const p=reveal(t,7.05+i*.29,.72)
 if(p<=0)return
 wrap(()=>{
  c.translate(x,545+60*(1-p))
  c.globalAlpha=p
  symbol(-121,-62,i,54,p)
  text('@'+reviewers[i],-44,-44,51,col,600)
  title(i?'Stop the rollout.':'Launch now.',0,100,94,col)
  const q=reveal(t,7.57+i*.28)
  appear(q,()=>{
   title(i?'Why pay to ship orders':'Win holiday shoppers.',0,205,55)
   title(i?'we’d already win?':'Earn on repeat orders.',0,272,55)
  })
 })
}
function debate(t){
 const split=ramp(t,6.34,7.17)
 const close=ramp(t,13.6,14.31)
 const y=570-315*split
 wrap(()=>{
  c.translate(960,y)
  const scale=1-.38*split
  c.scale(scale,scale)
  title('Sales doubled.',-44,0,108,growth,'right')
  title('Profit fell 10%.',44,0,108,finance,'left')
 })
 if(split<1)appear(1-split,()=>label('Free shipping pilot',y-162))
 if(split>0){
  box(180,326,1560*split,2,0,'#ccc4b7')
  box(959,326,2,500*split,0,'#ccc4b7')
  lens(0,t);lens(1,t)
  appear(reveal(t,10.59),()=>chip(960,934,485,'Find a third option'))
  const p=ramp(t,12.27,13.13)
  if(p>0&&t<13.6)pointer(1370-352*p,1140-186*p,ramp(t,13.14,13.28)-ramp(t,13.28,13.45))
 }
 if(close>0){
  // Two edges meet on the same baseline as the next decision.
  box(0,0,W/2*close+1,H,0,ink)
  box(W-W/2*close-1,0,W/2*close+1,H,0,ink)
 }
}
function plan(t){
 box(0,0,W,H,0,ink)
 const ok=t>=19.92
 const k=ramp(t,20.14,20.72)
 if(k<1)wrap(()=>{
  c.translate(0,-H*k)
  appear(reveal(t,14.02),()=>label('Claude Lenses   /   Proposed plan',268,'#e6b89a'))
  appear(reveal(t,14.15),()=>title('Test free shipping',960,450,108,paper))
  appear(reveal(t,14.57),()=>title('on orders over $75.',960,573,108,'#ffb18a'))
  appear(reveal(t,15.48),()=>label('Start before the holidays. Cap the test at $50,000.',713,paper,48))
  appear(reveal(t,16.61),()=>{
   box(754,816,412,99,50,ok?'#d5ead2':paper)
   label(ok?'Approved  ✓':'Approve test',881,ink,42)
  })
  const p=ramp(t,18.91,19.81)
  if(p>0&&!ok)pointer(1420-370*p,1140-261*p,ramp(t,19.81,19.92))
 })
 if(k>0)wrap(()=>{
  c.translate(0,H*(1-k));box(0,0,W,H,0,paper)
  label('Your decision',284)
  title('$2M rollout',960,458,84,'#80796e')
  segment(723,430,1197,430,clay,6)
  title('$50k test approved.',960,626,113)
  label('Expand only if profit per visitor rises.',776,clay,48)
 })
}
window.render=f=>{
 const t=f/30
 c.reset();box(0,0,W,H,0,paper)
 if(t<2.2){
  identity(ramp(t,.03,.47))
  appear(reveal(t,.32),()=>title('Challenge an AI recommendation with two experts.',960,699,52,grey))
 }else if(t<5.03){
  label('AI recommendation',293)
  title('Roll out free shipping.',960,484,103)
  const p=reveal(t,2.66)
  appear(p,()=>title('$2 million at stake.',960,637,103,clay))
  appear(reveal(t,3.25),()=>chip(960,822,508,'Review with Lenses'))
  const q=ramp(t,4.06,4.74)
  if(q>0)pointer(1420-357*q,1150-312*q,ramp(t,4.75,4.84)-ramp(t,4.84,5.02))
 }else if(t<14.31)debate(t)
 else if(t<23.25)plan(t)
 else{
  const p=ramp(t,24.03,24.79)
  blossom(960-240*(1-p),541,76,p-1)
  if(p<1)wrap(()=>{
   c.globalAlpha=1-p
   title('Claude',1010,552,116)
   text('by Anthropic',1010,625,43,grey,500,'center')
  })
 }
 return canvas.toDataURL('image/jpeg',.96).split(',')[1]
}
