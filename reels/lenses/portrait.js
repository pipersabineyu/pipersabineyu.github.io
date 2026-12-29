// Portrait composition, using the same timing, drawing helpers and foley as motion.js.
canvas.width=936
canvas.height=1200
function centered(s,y,size=45,col=grey){
 text(s,468,y,size,col,500,'center')
}
function heading(s,y,size=82,col=ink){
 title(s,468,y,size,col)
}
function tap(t,at,y){
 const p=clamp((t-at+.15)/.4)
 if(p>0&&p<1)wrap(()=>{
  c.globalAlpha=Math.sin(Math.PI*p)
  circle(584,y,29+20*p,'#aaa9a980',white,4)
 })
}
function action(s,y,t,at,light=false){
 box(195,y-62,546,124,62,light?paper:ink)
 centered(s,y+15,45,light?ink:paper)
 tap(t,at,y)
}
function pair(t){
 const split=ramp(t,6.34,7.17)
 const y=560-410*split
 appear(1-split,()=>centered('Free shipping pilot',y-182))
 wrap(()=>{
  c.translate(468,y);c.scale(1-.39*split,1-.39*split)
  title('Sales doubled.',0,0,101,growth)
  title('Profit fell 10%.',0,111,101,finance)
 })
 for(const i of [0,1])appear(reveal(t,7.05+i*.29,.72),()=>{
  const col=accents[i],v=361+303*i
  segment(86,v-77,850,v-77,line,3)
  symbol(130,v,i,51,1)
  text('@'+reviewers[i],205,v+17,48,col,600)
  title(i?'Stop the rollout.':'Launch now.',88,v+106,76,col,'left')
  text(i?'Why subsidize orders we’d win anyway?':'Win holiday shoppers. Earn on reorders.',90,v+178,41)
 })
 appear(reveal(t,10.59),()=>action('Find a third option',1022,t,13.28))
 const k=ramp(t,13.6,14.31)
 if(k>0){box(0,0,469*k,1200,0,ink);box(936-469*k,0,469*k,1200,0,ink)}
}
window.render=f=>{
 const t=f/30
 c.reset();box(0,0,936,1200,0,paper)
 if(t<2.2){
  const p=ramp(t,.03,.47)
  blossom(468,600-192*p,83,p)
  appear(p,()=>heading('Claude Lenses',630,112))
  appear(reveal(t,.32),()=>{centered('Challenge an AI recommendation',764,46);centered('with two experts.',824,46)})
 }else if(t<5.03){
  centered('AI recommendation',260)
  heading('Roll out free',449,96);heading('shipping.',550,96)
  appear(reveal(t,2.66),()=>heading('$2 million at stake.',736,86,clay))
  appear(reveal(t,3.25),()=>action('Review with Lenses',932,t,4.84))
 }else if(t<14.31)pair(t)
 else if(t<23.25){
  const k=ramp(t,20.14,20.72)
  box(0,0,936,1200,0,ink)
  wrap(()=>{
   c.translate(0,-1200*k)
   centered('Proposed plan',242,43,'#ffbe9a')
   appear(reveal(t,14.15),()=>heading('Test free shipping',427,91,paper))
   appear(reveal(t,14.57),()=>heading('on orders over $75.',534,90,'#ffb18a'))
   appear(reveal(t,15.48),()=>{centered('Start before the holidays.',697,49,paper);centered('Cap the test at $50,000.',764,49,paper)})
   appear(reveal(t,16.61),()=>action(t>=19.92?'Approved  ✓':'Approve test',939,t,19.92,true))
  })
  if(k>0)wrap(()=>{
   c.translate(0,1200*(1-k));box(0,0,936,1200,0,paper)
   centered('Your decision',275)
   heading('$2M rollout',459,82,grey);segment(260,430,676,430,clay,6)
   heading('$50k test approved.',633,95)
   centered('Expand only if profit',801,52,clay);centered('per visitor rises.',867,52,clay)
  })
 }else{
  const p=ramp(t,24.03,24.79)
  blossom(468,410+190*p,83,p-1)
  appear(1-p,()=>{heading('Claude',650,122);centered('by Anthropic',739,46)})
 }
 return canvas.toDataURL('image/jpeg',.96).split(',')[1]
}
