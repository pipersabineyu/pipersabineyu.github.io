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
const reveal=(t,start,length=.5)=>1-(1-clamp((t-start)/length))**4
const mid=(s,y,size=46,col=grey,w=500)=>text(s,X,y,size,col,w,'center')
function brand(y,scale,angle){
 wrap(()=>{
  c.translate(X,y)
  c.scale(scale,scale)
  blossom(-378,0,62,angle)
  title('Claude Lenses',-287,35,112,ink,'left')
 })
}
function cue(t,at,x,y){
 const p=ramp(t,at-.65,at-.08),down=ramp(t,at-.11,at)-ramp(t,at,at+.19)
 if(!p||t>at+.38)return
 wrap(()=>{
  c.globalAlpha=(1-ramp(t,at+.13,at+.38))*Math.min(1,p*4)
  if(phone)circle(x,y,30+12*down,'#82828244',white,4)
  else pointer(x+125*(1-p),y+145*(1-p),down)
 })
}
function lens(i,t){
 const at=i?8:5.9
 const selected=t>=at,col=accents[i],bg=i?'#ebf1ff':'#fdf0e7'
 const q=reveal(t,at,.65),down=ramp(t,at-.13,at)-ramp(t,at,at+.2)
 const x=phone?X:X+(i?380:-380)
 const y=phone?602+249*i:572
 const w=dim(710,812),h=dim(132,122)+q*dim(171,102)
 const left=x-w/2,top=y-64
 wrap(()=>{
  c.translate(x,y);c.scale(1-.025*down,1-.025*down);c.translate(-x,-y)
  box(left,top,w,h,34,selected?bg:white,selected?col:'#d2cdc3',3)
  symbol(left+78,y,i,43,q)
  text(reviewers[i]+' lens',left+145,y+17,48,selected?col:ink,600)
  const cx=x+w/2-67
  circle(cx,y,29,selected?col:paper)
  if(selected){
   segment(cx-14,y,cx-4,y+10,white,5);segment(cx-4,y+10,cx+14,y-11,white,5)
  }else{
   segment(cx-13,y,cx+13,y,ink,4);segment(cx,y-13,cx,y+13,ink,4)
  }
  const show=reveal(t,at+.17)
  appear(show,()=>{
   if(phone){
    text(i?'Set a minimum.':'Keep it.',left+38,y+105,46,col,700)
    text(i?'Profit fell 10%.':'Sales doubled.',left+(i?397:237),y+105,46)
   }else{
    title(i?'Set a minimum.':'Keep it.',left+46,y+110,75,col,'left')
    text(i?'Profit fell 10%.':'Sales doubled.',left+48,y+184,53)
   }
  })
 })
 cue(t,at,x+w/2-68,y+6)
}
function review(t){
 const finish=ramp(t,15.62,16.55),hide=ramp(t,15.35,15.62),slide=ramp(t,16.02,16.55)
 const down=ramp(t,15,15.15)-ramp(t,15.15,15.34)
 const labelY=dim(191,179)
 brand(dim(82,80),.51,1)
 const shift=dim(118,158)*finish
 appear(1-hide,()=>mid('Your $2M shipping plan',labelY,44))
 appear(slide,()=>mid('Claude’s rewrite',labelY+shift,47))
 const base=dim(327,304)+shift
 const size=dim(100,83)
 const edit=t>=16.65
 const mark=ramp(t,3.77,4.42)
 function phrase(s,x,y,color,progress=0,fill='#ffdda9'){
  c.font='400 '+size+'px Georgia';c.letterSpacing=(-size*.052)+'px'
  const w=c.measureText(s).width
  if(progress)box(x-w/2-9,y-size*.83,(w+18)*progress,size*1.1,10,fill)
  title(s,x,y,size,color)
  return w
 }
 const firstX=X-dim(346,0)*(1-slide)
 phrase('Free shipping',firstX,base,ink)
 const secondX=X+dim(253,0)*(1-slide)
 const secondY=base+dim(119*ramp(t,15.62,16.02),99)
 const old=1-ramp(t,17.16,17.58)
 if(old>0)wrap(()=>{
  c.globalAlpha*=old
  const w=phrase('on every order.',secondX,secondY,ink,mark*(1-hide))
  if(edit)segment(secondX-w/2,secondY-size*.29,secondX-w/2+w*ramp(t,16.65,17.09),secondY-size*.29,clay,7)
 })
 appear(reveal(t,17.56),()=>phrase('on orders over $75.',X,secondY,'#22583e',ramp(t,17.56,18.08),'#dcebdc'))
 if(hide<1)wrap(()=>{
  c.globalAlpha=1-hide;c.translate(0,70*hide)
  const label=dim(439,485),split=ramp(t,8.7,8.98)
  appear((1-ramp(t,8.45,8.7))*reveal(t,4.26),()=>mid('Choose expert lenses',label,46))
  appear(split,()=>mid('Two views on the same offer',label,45))
  for(const i of [0,1])appear(reveal(t,4.42+i*.14),()=>lens(i,t))
  const y=dim(934,1110)
  appear(reveal(t,12.03),()=>{
   const w=dim(640,670)-18*down
   box(X-w/2,y-61,w,122,61,ink)
   mid('Rewrite with both lenses',y+16,47,white,550)
   cue(t,15.15,X+213,y+24)
  })
 })
 appear(reveal(t,18.38),()=>{
  const y=dim(783,799)
  symbol(X-51,y-16,0,42,1);symbol(X+51,y-16,1,42,1)
  mid('Keep the offer. Protect profit.',y+91,dim(59,51),ink)
  mid('Test with $50K before spending $2M.',y+169,dim(48,43))
 })
}
window.render=f=>{
 const t=f/30
 c.reset();box(0,0,X*2,Y*2,0,paper)
 if(t<3.35){
  const p=ramp(t,0,.53)
  blossom(X-378*p*dim(1.14,.94),Y-dim(67,107)*p,74-16*p*Number(phone),p)
  appear(p,()=>title('Claude Lenses',X-287*dim(1.14,.94),Y-dim(27,74),dim(128,105),ink,'left'))
  appear(reveal(t,.31),()=>{
   if(phone){mid('Ask Claude to review',Y+47,59,ink);mid('your draft from two sides.',Y+118,59,ink)}
   else mid('Ask Claude to review your draft from two sides.',Y+101,63,ink)
  })
 }else if(t<22.55){
  appear(reveal(t,3.35,.32)*(1-ramp(t,22.26,22.55)),()=>review(t))
 }else{
  const p=ramp(t,24.03,24.85)
  blossom(X-201*(1-p),Y-40*(1-p),62+12*p,p-1)
  appear((1-p)*reveal(t,22.55),()=>{
   title('Claude',X-117,Y-5,112,ink,'left')
   mid('by Anthropic',Y+97,47)
  })
 }
 return canvas.toDataURL('image/jpeg',.96).split(',')[1]
}
