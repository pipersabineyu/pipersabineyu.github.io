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
// Layout coordinates follow the active render surface, with the same beats in both cuts.
const fit=(s,x,y,max,size,color=ink,serif=false,weight=500,align='center')=>{
 c.font=weight+' '+size+'px '+(serif?'Georgia':'Arial')
 c.letterSpacing=-size*(serif?.052:.024)+'px'
 const w=c.measureText(s).width
 text(s,x,y,size*Math.min(1,max/Math.max(1,w)),color,weight,align,serif?'Georgia':'Arial')
}
function mouse(t,keys){
 if(t<keys[0][0]||t>keys.at(-1)[0])return
 const n=Math.max(1,keys.findIndex(k=>k[0]>=t))
 const [a,x,y]=keys[n-1],[b,u,v]=keys[n],p=ramp(t,a,b)
 const down=keys.reduce((m,[k,,,hit])=>hit?Math.max(m,1-ramp(Math.abs(t-k),0,.155)):m,0)
 wrap(()=>{
 c.globalAlpha*=ramp(t,keys[0][0],keys[0][0]+.19)*(1-ramp(t,keys.at(-1)[0]-.18,keys.at(-1)[0]))
 const xx=x+(u-x)*p,yy=y+(v-y)*p-29*Math.sin(p*Math.PI)
 if(down)circle(xx,yy,24+15*down,'#bb582339')
 pointer(xx,yy,down)
 })
}
function panel(x,y,w,h,color=white,r=32){
 wrap(()=>{c.shadowColor='#30170419';c.shadowBlur=37;c.shadowOffsetY=14;box(x,y,w,h,r,color)})
}
function pill(x,y,w,s,col=ink,size=42){
 box(x-w/2,y-45,w,90,45,col);fit(s,x,y+14,w-42,size,white)
}
function strokeLine(x,y,w,p,col=clay){
 if(!p)return
 wrap(()=>{c.translate(x,y);c.scale(p,1);c.lineCap='round';c.beginPath();c.moveTo(0,0);c.bezierCurveTo(w*.4,-13,w*.8,-7,w,0);paint(null,col,7)})
}
function openFilm(t,contentOnly=false){
 const p=ramp(t,.34,.66),type=ramp(t,.68,2.35),doc=ramp(t,2.45,3.06)
 const w=dim(1250,846)
 const move=ramp(t,.07,.66)
 const from=dim(1.42,.98)
 if(!contentOnly)brand(Y-49-(dim(233,286)-49)*move,from+(dim(.82,.79)-from)*move,1)
 appear(1-ramp(t,.04,.26),()=>{
  title('See your work differently.',X,Y+104,dim(75,61))
  mid('Independent speculative concept',Y+247,dim(40,36))
 })
 appear(p,()=>{

   if(!contentOnly)mid('Introducing',Y-dim(341,393),45)
   const h=144+doc*395
   if(!contentOnly)panel(X-w/2,Y-72,w,h)
   const s='Create a strategy for our holiday launch.'.slice(0,Math.ceil(41*type))
   fit(s+(type<1?'|':''),X-w/2+42,Y+17,w-192,dim(54,42),ink,false,500,'left')
   circle(X+w/2-79,Y,42,clay);text('↑',X+w/2-79,Y+15,51,white,500,'center')
   appear(doc,()=>{
    segment(X-w/2+42,Y+78,X+w/2-42,Y+78,line,3)
    title('Holiday launch strategy',X,Y+214,dim(82,69))
    fit(lines[0],X,Y+315,w-90,49)
    fit(lines[1],X,Y+397,w-90,48,grey)
   })
   mouse(t,[[1.96,X+w/2+20,Y+174],[2.44,X+w/2-69,Y+9,true],[2.83,X+w/2-44,Y+27]])
 })
}
// A single launch brief unfolds into three deliverables. Keep the type on
// its own line, outside the cards' travel, even on the narrow canvas.
function glide(t,a,b){
 const u=clamp((t-a)/(b-a))
 return u**3*(10+u*(6*u-15))
}
function asset(i,t){
 const draw=glide(t,3.34+.09*Math.abs(i),4.08)
 const col=i===0?clay:ink
 fit(['Report','Strategy','Slides'][i+1],0,-66,352,61,col,true)
 segment(-162,-24,162,-24,line,3)
 if(i<0){
  for(let j=0;j<5;j++){
   const h=[62,84,72,109,136][j]*draw
   box(-158+j*66,144-h,48,h,5,j===4?clay:'#d7cbbc')
  }
 }else if(i===0){
  for(let j=0;j<3;j++){
   const y=18+54*j
   circle(-143,y,12,clay)
   box(-112,y-7,[250,211,155][j]*draw,14,7,'#867e72')
  }
 }else{
  circle(-78,82,66,'#ece6dc')
  c.beginPath();c.moveTo(-78,82);c.arc(-78,82,66,-Math.PI/2,-Math.PI/2+draw*4.1);paint(clay)
  circle(-78,82,33,white)
  for(let j=0;j<3;j++)box(22,40+j*37,(133-21*j)*draw,13,6,'#a79e92')
 }
}
function opening(t){
 if(t<=3.06){openFilm(t);return}
 const fold=glide(t,3.06,3.69)
 const spread=glide(t,3.29,3.99)
 const exit=glide(t,4.51,4.88)
 const lift=glide(t,3.18,3.71)
 const s=dim(1,.61)
 const y=Y+197.5+(dim(137,152)-197.5)*fold+exit*175
 const w=dim(1250,846)*(1-fold)+452*s*fold,h=539*(1-fold)+376*s*fold
 const gap=dim(515,299)*spread
 // Let the opaque front sheet mask the side sheets until they separate.
 wrap(()=>{
  c.globalAlpha=1-exit
  for(const i of [-1,1]){
   if(!spread)continue
   wrap(()=>{
    c.translate(X+i*gap,y);c.scale(s,s)
    box(-226,-188,452,376,25,white,line,3)
    c.globalAlpha*=glide(t,3.54,3.8);asset(i,t)
   })
  }
  panel(X-w/2,y-h/2,w,h,white,32*(1-fold)+25*s*fold)
  wrap(()=>{
   c.globalAlpha*=glide(t,3.24,3.48)
   c.translate(X,y);c.scale(s,s);asset(0,t)
  })
 })
 // Keep the original draft registered to its shrinking page.
 appear(1-glide(t,3.06,3.32),()=>{brand(Y-dim(233,286),dim(.82,.79),1);mid('Introducing',Y-dim(341,393),45)})
 if(t<3.35)wrap(()=>{
  c.globalAlpha=1-glide(t,3.12,3.35)
  c.translate(X,y);c.scale(w/dim(1250,846),w/dim(1250,846));c.translate(-X,-Y-197.5)
  openFilm(3.06,true)
 })
 if(lift)wrap(()=>{
  c.globalAlpha=lift*(1-glide(t,4.52,4.82))
  c.translate(0,44*(1-lift)-exit*48)
  if(phone){
   title('AI made creation',X,Y-248,99)
   title('effortless.',X,Y-139,105,clay)
  }else title('AI made creation effortless.',X,Y-168,123)
 })
 const q=glide(t,4.67,5.08)
 if(q)wrap(()=>{
  c.translate(0,39*(1-q))
  c.globalAlpha=q
  const size=dim(142,113)
  title('But knowing',X,Y-size*.52,size)
  title('what’s good?',X,Y+size*.52,size)
  strokeLine(X-173,Y+dim(119,98),385,glide(t,5.07,5.48))
 })
}
function pipeline(t){
 box(0,0,X*2,Y*2,0,dark)
 const p=ramp(t,7.46,8.12),y=Y-260*p,w=dim(500,307)
 ;['Request','Claude','Output'].forEach((v,i)=>appear(reveal(t,5.92+i*.23,.36),()=>{
  const x=X+(i-1)*w
  if(i)segment(x-w*.72,y,x-w*.28,y,'#93796c',4)
  if(i===1)blossom(x,y,dim(88,76),1)
  else box(x-w*.33,y-81,w*.66,162,28,'#393631','#756c60',2)
  fit(v,x,y+(i===1?142:16),w*.6,dim(55,44),paper)
  if(i===2)appear(reveal(t,6.76,.3),()=>{circle(x+w*.29,y-72,37,clay);text('?',x+w*.29,y-58,45,white,600,'center')})
 }))
 appear((1-p)*ramp(t,6.76,7.03),()=>mid('What supports this claim?',Y+262,dim(62,55),orange))
 appear(p,()=>mid('Expert review',dim(107,130),dim(56,54),orange))
 const row=Y+156
 ;[2,3,1,4,5].forEach((i,k)=>{
  const x=X+(k-2)*dim(320,180),q=reveal(t,7.88+k*.14,.46),u=ramp(t,8.05+k*.1,9.46+k*.12)
  appear(q,()=>{
   const start=Y-174
   c.beginPath();c.moveTo(X+w,start);c.bezierCurveTo(X+w,Y,x,Y-50,x,row-82);paint(null,'#88796a',3)
   const a=1-u
   circle(X+w+(x-X-w)*u*u*(3-2*u),start*a**3+3*Y*a*a*u+3*(Y-50)*a*u*u+(row-82)*u**3,9,orange)
   circle(x,row,dim(81,65),paper);symbol(x,row,i,dim(65,54),q)
   fit('@'+names[i],x,row+dim(148,130),dim(290,176),dim(47,36),paper)
  })
 })
 appear(reveal(t,9.12),()=>mid('Expert thinking. Built into your workflow.',Y+dim(446,466),dim(61,46),chalk))
}
function reviewFilm(t){
 const w=dim(1510,864),l=X-w/2+dim(75,43),right=2*X-l,inner=right-l
 const base=dim(222,247),gap=dim(356,262)
 const lens=t<14?0:t<16.28?1:2
 const compare=t>=20.45,proposal=t>=23,done=t>=26.05
 const zoom=1+.044*ramp(t,11.7,13.5)-.044*ramp(t,17,18.1)
 wrap(()=>{
 c.translate(X,Y);c.scale(zoom,zoom);c.translate(-X,-Y)
 panel(X-w/2,dim(70,57),w,dim(936,1086))
 title('Holiday launch strategy',l,base-43,dim(79,68),ink,'left')
 if(!phone)text('Illustrative pilot',right,base-48,38,grey,500,'right')
 const px=i=>l+gap*(i+.47)
 for(let i=0;i<3;i++){
  const on=t>11.72&&(compare?i<2:i===lens),x=px(i)
  box(x-gap*.47,base, gap*.93,88,44,on?colors[i]+'23':paper)
  symbol(x-gap*.34,base+44,i,dim(38,32),1)
  fit('@'+names[i],x+dim(35,28),base+58,gap*.64,dim(44,36),colors[i],false,600)
 }
 const y=base+207
 const focus=lens===2&&!compare?1:0
 const entry=t<14?11.72:t<16.28?14:t<20.45?16.28:20.45
 const q=ramp(t,entry,entry+.36)
 const changed=ramp(t,26.05,26.52)
 const drafts=phone?['Spend $2M on free shipping','for every customer.',lines[1]]:[lines[0],lines[1]]
 const after=phone?['Test free shipping on','orders over $75.',lines[1]]:[revision,lines[1]]
 const step=dim(94,73)
 drafts.forEach((s,j)=>{
  const pos=y+j*step,sel=(j===drafts.length-1?1:0)===focus
  if(sel)box(l-9,pos-57,(j===drafts.length-1?inner*.84:inner)*q,74,7,done?'#daecd9':colors[compare?0:lens]+'26')
  const r=j===drafts.length-1?0:changed
  appear(1-ramp(r,.12,.54),()=>fit(s,l,pos,inner,dim(71,61),ink,true,400,'left'))
  if(r)appear(ramp(r,.42,.88),()=>fit(after[j],l,pos,inner,dim(71,61),'#225539',true,400,'left'))
 })
 const a=dim(642,740)
 segment(l,a-65,right,a-65,line,3)
 const report=ramp(t,18,18.37)*(1-ramp(t,20,20.41))
 if(!compare)appear(q*(1-report),()=>{
  text('@'+names[lens]+'   /   '+tests[lens],l,a+5,dim(42,37),colors[lens],600)
  fit(questions[lens],l,a+112,inner,dim(76,55),ink,true,400,'left')
  if(lens===2)pill(l+222,a+230,444,'Open pilot report',ink,40)
  else fit(lens?'Count delivery on orders we’d win anyway.':'Track repeat orders for 90 days.',l,a+212,inner,dim(52,41),grey,false,500,'left')
 })
 if(report)appear(report,()=>{
  box(l-13,a-47,inner+26,333,22,'#f3efe6')
  text('Pilot report   /   Q1 → Q2',l+33,a+23,43,ink,600)
  ;['Sales','Profit','Ad spend'].forEach((s,i)=>{
   const v=a+99+i*72
   if(i===2)box(l+18,v-47,(inner-36)*reveal(t,18.48),62,6,'#ffdaab')
   text(s,l+35,v,41);text(['$50k → $100k','$10k → $9k','$5k → $10k'][i],right-35,v,42,ink,600,'right')
  })
 })
 if(compare&&!proposal)appear(q,()=>{
  for(let i=0;i<2;i++){
   const v=a+10+94*i
   text('@'+names[i],l,v,dim(50,39),colors[i],600)
   fit(i?'Wait. Profit fell.':'Launch. Win repeat orders.',l+dim(268,189),v,inner-dim(268,189),dim(57,48),ink,true,400,'left')
  }
  pill(l+267,a+232,534,'Find a better approach',ink,41)
 })
 if(proposal&&!done)appear(reveal(t,23,.34),()=>{
  text('Proposed test',l,a,45,grey,500)
  fit(revision,l,a+96,inner,dim(72,52),ink,true,400,'left')
  pill(l+212,a+226,424,'Accept revision',ink,42)
  if(!phone)text('Only expand if profit per visitor rises.',l+476,a+240,44)
 })
 if(done)appear(changed,()=>{
  text('✓  Targeted pilot',l,a+8,49,'#27604a',600)
  fit('Measure profit per visitor.',l,a+111,inner,dim(80,59),ink,true,400,'left')
  fit('Expand only if it beats the control.',l,a+205,inner,dim(51,44),grey,false,500,'left')
 })
 if(phone)mid('Illustrative figures',1093,34)
 mouse(t,[[11.02,right,a],[11.72,px(0)+51,base+56,1],[13.26,px(0)+56,base+63],[14,px(1)+63,base+54,1],[15.68,px(1)+67,base+61],[16.28,px(2)+80,base+54,1],[17.13,px(2),base+61],[18,l+357,a+247,1],[18.4,l+362,a+260]])
 mouse(t,[[19.89,l+350,a],[20.45,px(0)+34,base+51,1],[20.91,px(1)+32,base+52,1],[21.98,px(1)+35,base+57],[23,l+424,a+250,1],[23.42,l+436,a+270]])
 mouse(t,[[25.32,right,a+210],[26.05,l+317,a+241,1],[26.51,l+335,a+270]])
 })
}
function surface(t,j){
 const start=30+j*2.05,q=ramp(t,start+.74,start+1.21)
 const w=dim(1360,814),l=X-w/2
 const n=['Methodology','Security','Accessibility','Clarity'][j]
 const col=colors[[2,1,3,0][j]]
 const y=Y-38
 panel(l,y-246,w,459,j===1?dark:white)
 text(['Research paper','checkout.ts','Checkout','Board deck'][j],l+55,y-151,45,j===1?chalk:grey)
 if(j===2){
  box(X-234,y-46,468,126,28,'#dddcd7')
  wrap(()=>{c.globalAlpha=q;box(X-234,y-46,468,126,28,col)})
  mid('Continue →',y+37,55,white)
 }else{
  const s=['“The ad caused sales to rise.”','order(count)','“Grow the business.”'][j===3?2:j]
  const v=['“Sales rose during the ad.”','order(validate(count))','“Lift renewals by 5%.”'][j===3?2:j]
  appear(1-ramp(q,.29,.58),()=>fit(s,X,y+54,w-100,82,j===1?chalk:ink,j!==1))
  appear(ramp(q,.43,.72),()=>fit(v,X,y+54,w-100,82,j===1?orange:col,j!==1))
  strokeLine(X-w*.31,y+99,w*.62,ramp(t,start+.08,start+.62),clay)
 }
 const left=X-dim(510,306)
 symbol(left,y+350,[2,1,3,0][j],57,1)
 text('@'+n,left+80,y+366,48,col,600)
 fit(['Separate correlation from cause.','Validate the quantity first.','Increase button contrast.','Name a measurable goal.'][j],X,y+477,w,dim(59,47),ink,true)
 mouse(t,[[start+.12,X+w*.46,y+175],[start+.74,X+176,y+55,true],[start+1.36,X+200,y+67]])
}
function distribute(t){
 const x=X-dim(649,367),w=2*(X-x)
 const q=ramp(t,40.22,40.83),save=ramp(t,42.42,42.91)
 box(0,0,X*2,Y*2,0,dark)
 mid('Expert library',133,68,paper)
 mid('Fictional contributors',198,36,'#d3cabf')
 ;[2,1,3].forEach((i,j)=>{
  const y=335+j*189
  appear(reveal(t,38.25+j*.15)*(j?1-q:1-save),()=>{
   segment(x,y-84,x+w,y-84,'#625e55',2)
   circle(x+68,y,59,paper);symbol(x+68,y,i,52,1)
   text('@'+names[i],x+156,y+3,dim(59,48),chalk,600)
   text(bylines[i],x+156,y+56,dim(41,35),orange)
   if(!phone)text(tests[i],x+w-57,y+17,48,paper,500,'right')
   text('+',x+w,y+14,60,paper,500,'right')
  })
 })
 appear(q*(1-save),()=>{
  const y=558
  fit('Causal inference   ·   v1.4',X,y,w,69,orange,true)
  fit('Check what else changed.',X,y+110,w,55,chalk)
  fit('Sales rose. So did ad spend.',X,y+190,w,50,chalk)
  pill(X,y+335,518,'Share with team',clay)
 })
 mouse(t,[[39.45,x+w-66,720],[40.22,x+w-28,333,1],[40.83,x+w-95,441],[41.61,x+w-125,724],[42.42,X+165,901,1],[42.82,X+209,942]])
 if(save)appear(save,()=>{
  const y=Y-134
  circle(X,y,92,paper);symbol(X,y,2,83,1)
  mid('@Evidence',y+175,56,orange)
  for(let i=-1;i<=1;i++){
   const x=X+i*dim(440,267)*save
   segment(X,y+215,x,y+312,orange,3)
   box(x-dim(204,119),y+309,dim(408,238),118,18,'#484541')
   fit(['Research','Product','Finance'][i+1],x,y+383,dim(355,219),47,paper)
  }
 })
}
function privateTeam(t){
 const p=ramp(t,45.42,45.93),w=dim(1400,840)
 mid('Product team   /   Private workspace',Y-360,dim(56,45),grey)
 panel(X-w/2,Y-263,w,560)
 title('Holiday launch',X,Y-140,dim(91,81))
 fit(lines[0],X,Y-21,w-68,58)
 appear(1-ramp(p,0,.46),()=>pill(X,Y+146,dim(762,660),'Apply @LaunchReadiness',ink,47))
 appear(ramp(p,.46,1),()=>{
  mid('Missing a stop rule',Y+121,dim(70,58),clay,600)
  fit('Who can stop the pilot if profit falls?',X,Y+220,w-80,53)
 })
 mouse(t,[[44.62,X+416,Y+299],[45.42,X+218,Y+163,1],[45.94,X+259,Y+184]])
 appear(reveal(t,46.16),()=>fit('Different perspectives. Better decisions.',X,Y+454,w,dim(67,49),ink,true))
}
function lockup(t){
 const p=reveal(t,51.6,.5)
 appear(p,()=>{
  brand(Y-49,dim(1.42,.98),p)
  title('See your work differently.',X,Y+104,dim(75,61))
  mid('Independent speculative concept',Y+247,dim(40,36))
 })
}
const shots=[
 [0,0,opening],[5.94,.15,pipeline],[10.9,.19,reviewFilm],
 [27.93,.16,t=>words(['See what you missed.'],Y,dim(132,85),clay,reveal(t,27.85,.27))],
 [28.82,.12,t=>words(['One piece of work.','Many ways to see it.'],Y,dim(113,86),ink,reveal(t,28.77,.28))],
 ...[0,1,2,3].map(j=>[30+j*2.05,.11,t=>surface(t,j)]),
 [38.2,.16,distribute],[44.06,.16,privateTeam],
 [47.95,.18,t=>words(['AI democratized','creation.'],Y,dim(127,100),ink,reveal(t,47.89))],
 [49.74,.15,t=>words(['Let’s democratize','expertise.'],Y,dim(132,97),clay,reveal(t,49.67))],
 [51.62,.15,lockup]
]
const outgoing=document.createElement('canvas')
outgoing.width=X*2;outgoing.height=Y*2
const buffer=outgoing.getContext('2d',{alpha:false})
function shot(draw,t){c.reset();box(0,0,X*2,Y*2,0,paper);draw(t)}
window.render=f=>{
 const t=f/30
 const idx=shots.findLastIndex(([start,half])=>t>=start-half)
 const [start,half,draw]=shots[idx]
 const mix=idx?ramp(t,start-half,start+half):1
 if(mix<1){shot(shots[idx-1][2],t);buffer.drawImage(canvas,0,0)}
 shot(draw,t)
 if(mix<1)wrap(()=>{c.globalAlpha=1-mix;c.drawImage(outgoing,0,0)})
 return canvas.toDataURL('image/jpeg',.94).split(',')[1]
}
