// An uninterrupted Artifact session. Coordinates are in workspace pixels.
const phone=innerWidth<1000, W=phone?624:1280,H=phone?800:720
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
function author(i,x,y,max=350){
 const col=colors[i]
 rect(x,y-20,35,35,col+'1b',18)
 center(bylines[i].split(' ').slice(0,2).map(s=>s[0]).join(''),x+17,y+3,14,col,700)
 txt(bylines[i]+'  ·  v'+versions[i],x+44,y+4,17,muted,500,max-44)
}
function selectText(s,x,y,w,size,col,progress=1,fg=ink){
 c.font='400 '+size+'px Georgia';c.letterSpacing=-.043*size+'px'
 const width=Math.min(w,c.measureText(s).width)
 rect(x-4,y-size*.87,(width+8)*progress,size*1.13,col,3)
 serif(s,x,y,size,w,fg)
 return width
}
const split=phone?W:746
const slide=()=>go(6.12,6.89)*(1-go(32.25,33.03))
const left=()=>phone?32:mix(326,72,slide())
const aw=phone?560:602
const sidebar=phone?0:split
const top=phone?406:64
const px=sidebar+28,pw=W-sidebar-56
const firstY=phone?232:303
const secondY=phone?334:425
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
 layer(t>=54?1:1-go(2.72,3.13),()=>{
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
  rect(x+w-66,y+136,49,49,rust,13);icon('send',x+w-42,y+160,25,white)
 },0,-75*q)
}
function toolbar(saved){
 const x=left()
 icon('doc',x+10,100,21)
 txt(saved?'v2   /   Saved':'v1   /   Claude draft',x+32,107,18,muted)
 const r=x+aw
 if(!phone){txt('B',r-340,108,19,ink,700);serif('I',r-303,108,22,18);icon('comment',r-254,101,21);line(r-226,87,r-226,114)}
 rect(r-185,78,185,44,t>=6.12?'#f7e4d7':white,11,'#debea8')
 icon('layers',r-162,100,21,rust)
 txt('Claude Lenses',r-144,107,19,'#953d21',600,131)
 line(x,136,x+aw,136)
}
function draft(){
 const x=left(),w=aw,y=firstY
 const sel=go(4.51,5.31)
 const ev=go(15.2,15.63)*(1-go(21.42,21.88))
 const final=go(30.94,31.62), ready=t>=30.94
 const diff=go(26.07,26.67)*(1-final)
 const tiny=phone?30:32
 const scan=go(8.89,10.08)
 toolbar(ready)
 serif('Holiday launch strategy',x,phone?194:207,phone?49:54,w)
 if(!phone)txt('01     RECOMMENDATION',x,258,15,muted,600)
 const a=lines[0],l=phone?29:31
 layer(1-final,()=>{
  const bg=diff?'#f9d9cd':t<9?'#c8def9':t<12.7?'#f6ddc9':t<15.2?'#d6e5fa':t<21.42?'#f1eee7':'#f7e0d0'
  const len=selectText(a,x,y,w,l,bg,sel)
  if(diff)line(x,y-9,x+len*diff,y-9,'#ac4231',2)
  if(t>=10.28&&t<26.07){
   const b=phone?x+w+14:x+w+25
   const cy=y+(secondY-y)*ev-10
   const color=t<12.7?colors[0]:t<15.2?colors[1]:t<21.42?colors[2]:colors[0]
   rect(b,cy-15,5,31,color,4)
   if(!phone){
    const py=top+42+(t<21.42?158:103)
    c.beginPath();c.moveTo(b+5,cy);c.bezierCurveTo(b+38,cy,split-35,py,split,py)
    c.strokeStyle=color;c.lineWidth=1.8;c.stroke()
   }
  }
 },0,-30*final)
 if(!phone&&!final)txt('02     PILOT RESULTS',x,380+diff*39,15,muted,600)
 layer(1-final,()=>{
  selectText(lines[1],x,secondY,w,tiny,'#cfe8d9',Math.max(ev,scan*(1-go(10.13,10.67))))
  if(phone&&t<6.9){
   icon('sheet',x+11,393,21,green);txt('Shipping pilot.csv',x+29,400,21,green)
   line(x,433,x+w,433);txt('ROLLOUT',x,477,16,muted,600);serif(lines[2],x,526,30,w)
  }
  if(!phone){
   txt('Source',x,secondY+55,18,muted)
   icon('sheet',x+90,secondY+49,21,green)
   txt('Shipping pilot.csv',x+108,secondY+55,18,green,600)
   line(x,519,x+w,519)
   txt('03     ROLLOUT',x,566,15,muted,600)
   serif(lines[2],x,615,31,w)
  }
 },0,diff*39)
 if(scan>0&&scan<1){
  const a=y-56+(secondY-y+112)*scan
  const g=c.createLinearGradient(x,a-60,x,a)
  g.addColorStop(0,'#e87a4700');g.addColorStop(1,'#e87a473b')
  rect(x,a-60,w,60,g);line(x,a,x+w,a,'#ce7147',2)
 }
 if(sel&&t<6.49)layer(span(5.16,6.12,.37),()=>{
  popup(x+30,y+13,phone?447:464,55)
  icon('layers',x+60,y+40,22,rust);txt('Review with Lenses',x+82,y+47,21,rust,600)
  line(x+284,y+24,x+284,y+57);icon('comment',x+312,y+40)
  txt('Comment',x+336,y+47,18,muted)
 })
 if(diff)layer(diff,()=>selectText(revision,x,y+51,w,32,'#d8eddc',1,green))
 if(final)layer(final,()=>revised(x,y,w),0,20*(1-final))
}
function revised(x,y,w){
 selectText(revision,x,y,w,phone?32:36,'#d7ead8',1,green)
 const z=phone?y+49:y+58
 txt('Pilot   /   $50k cap   /   30 days',x,z,22,muted,500)
 const a=z+(phone?55:47)
 line(x,a-22,x+w,a-22)
 ;[['Control','Standard shipping'],['Test','Free over $75'],['Hold fixed','Ad spend per group']].forEach(([k,v],j)=>{
  txt(k,x,a+14+46*j,21,muted);txt(v,x+169,a+14+46*j,24,ink,500,w-174)
 })
 line(x,a+126,x+w,a+126)
 txt('DECISION RULE',x,a+170,16,green,600)
 serif('Expand only if profit per visitor rises.',x,a+207,35,w)
}
// The reviewer shares the document surface. Each row retains its anchor.
function review(){
 const q=phone?go(6.12,6.89)*(1-go(31.02,31.69)):slide()
 if(!q)return
 layer(1,()=>{
  rect(sidebar,top,W-sidebar,H-top,'#f0eee7')
  line(sidebar,top,phone?W:sidebar,phone?top:H,'#d8d5c9')
  const x=px,y=top+42,w=pw
  icon('layers',x+13,y-8,28,rust);serif('Claude Lenses',x+37,y,31,w-100)
  icon('close',W-42,y-8,22)
  line(x,y+21,x+w,y+21)
  if(t<8.89){
   txt('Choose review methods',x,y+56,21,muted)
   ;[0,1,2].forEach(i=>{
    const yy=y+95+i*(phone?62:83)
    const checked=t>=[7.11,7.63,8.12][i]
    rect(x,yy-25,w,phone?54:70,checked?white:'#f6f5f0',12,checked?'#c9c5b9':rule)
    rect(x+15,yy-9,23,23,checked?rust:white,6,checked?null:'#bfbcb1')
    if(checked)icon('check',x+26,yy+2,17,white)
    txt('@'+names[i],x+54,yy+9,22,colors[i],600)
    txt(tests[i],x+194,yy+9,20,ink,500,w-204)
    if(!phone)txt(bylines[i]+'   /   v'+versions[i],x+54,yy+34,16,muted)
   })
   button('Review draft',x,y+(phone?283:336),w)
   if(!phone)txt('Only this Artifact and its attached sources',x,y+425,17,muted)
   return
  }
  if(t<10.28){
   const parts=['Reading §1 · $2M proposal','Checking §2 · Pilot results','Linking Shipping pilot.csv']
   parts.forEach((v,i)=>{
    const yy=y+73+i*66,p=go(8.89+.31*i,9.35+.31*i)
    icon(p===1?'check':'layers',x+14,yy-6,21,p===1?green:rust)
    txt(v,x+40,yy,21)
    rect(x+40,yy+15,(w-40)*p,3,colors[i],2)
   })
   return
  }
  const active=t<12.7?0:t<15.2?1:2
  if(t<21.42){
   for(let i=0;i<3;i++){
    const dx=x+i*(w+6)/3,bw=(w-12)/3
    rect(dx,y+36,bw,43,i===active?colors[i]:white,10)
    center('@'+names[i],dx+bw/2,y+64,20,i===active?white:colors[i],600,bw-12)
   }
   const a=[10.28,12.7,15.2][active],p=go(a,a+.27)
   layer(p,()=>{
    const u=y+106
    author(active,x,u+11,w)
    txt('§'+(active===2?'2':'1')+'   /   '+tests[active],x,u+52,18,colors[active],600)
    serif(questions[active],x,u+95,31,w)
    txt(['A second order could cover the first loss.','Count orders we would have won anyway.','Sales rose. Was shipping the reason?'][active],x,u+134,21,ink,400,w)
    if(!phone){
     line(x,u+163,x+w,u+163)
     txt('NEXT CHECK',x,u+202,15,muted,600)
     txt(['Look for 90-day repeat purchases.','Subtract $9 delivery from each order.','Compare ad budgets across quarters.'][active],x,u+239,21,ink,400,w)
    }
    button(active===2?'Open pilot report ↗':'Compare findings',x,y+(phone?283:400),w,active===2?green:white,active===2?white:ink)
   },0,10*(1-p))
  }else if(t<26.07){
   txt('Compare   /   §1   ·   Free shipping',x,y+58,20,muted,500,w)
   for(let j=0;j<2;j++){
    const a=y+105+j*(phone?64:101)
    rect(x,a-23,4,48,colors[j],2)
    txt('@'+names[j],x+16,a,21,colors[j],600)
    txt(j?'Wait. Profit fell.':'Launch. Win repeat buyers.',x+140,a,21,ink,500,w-143)
    if(!phone)txt(j?'Protect contribution per order.':'Prioritize lifetime value.',x+16,a+32,19,muted)
   }
   const oy=y+(phone?213:311)
   rect(x,oy,w,112,white,16,'#cfcabb')
   typing('Find a better approach.',x+17,oy+43,24,w-44,23.68,25.47)
   txt('2 Lenses   ·   1 source',x+17,oy+89,17,muted)
   rect(x+w-52,oy+60,40,40,rust,10);icon('send',x+w-32,oy+80,20,white)
  }else{
   const done=t>=30.94
   txt(done?'✓   Revision accepted':'Proposed revision   ·   3 changes',x,y+62,22,green,600,w)
   serif('Why $75?',x,y+115,34,w)
   txt('$75 − $52 basket = $23 more',x,y+157,22,muted,400,w)
   txt('40% of $23 = $9.20 vs. $9 delivery',x,y+194,23,green,600,w)
   txt('Only if all $23 is new spending.',x,y+233,21,ink,400,w)
   if(!phone){
    line(x,y+264,x+w,y+264)
    txt('Run a controlled test before expanding.',x,y+312,22,ink,500,w)
    txt('Source   /   Shipping pilot.csv',x,y+358,18,muted)
   }
   if(!done){
    button('Reject',x,y+(phone?281:402),122,white,ink)
    button('Accept changes',x+136,y+(phone?281:402),w-136,green)
   }
  }
 },phone?0:(W-sidebar)*(1-q),phone?(H-top)*(1-q):0)
}
function source(){
 const q=span(17.32,21.42,.42)
 if(!q)return
 const w=phone?584:826,x=(W-w)/2,y=phone?107:74
 layer(q,()=>{
  rect(0,0,W,H,'#2d292355')
  layer(1,()=>{
   popup(x,y,w,566)
   icon('sheet',x+43,y+42,28,green);txt('Shipping pilot.csv',x+69,y+51,25,ink,600)
   icon('close',x+w-41,y+43,23)
   txt('Source 01    /    Illustrative quarterly data',x+30,y+99,19,muted)
   const a=x+28,b=x+w-28,d=w-56
   rect(a,y+132,d,50,'#f0efe9',5)
   const p=go(18.52,19.18)
   rect(a,y+306,d*p,62,'#ffe6bd')
   ;[['Metric','Q1','Q2','Change'],['Sales','$50k','$100k','+100%'],['Profit','$10k','$9k','−10%'],['Ad spend','$5k','$10k','+100%']].forEach((row,i)=>{
    row.forEach((s,j)=>txt(s,j?a+d*[0,.47,.72,.97][j]:a+13,y+165+i*62,i?24:19,i===3&&p?'#90411f':i?ink:muted,i===3?600:500,d*.22,j?'right':'left'))
    line(a,y+182+62*i,b,y+182+62*i)
   })
   if(p)layer(p,()=>{
    rect(a,y+306,d,62,null,4,rust);rect(b-4,y+364,8,8,rust)
    txt('@Evidence    /    Row 3',a,y+415,19,green,600)
    serif('Ad spend doubled too.',a,y+460,36,d)
    txt('We can’t isolate the shipping effect.',a,y+499,22,ink,400,d)
    button('Compare findings',b-217,y+512,217)
   })
  },0,27*(1-q))
 })
}
// The same release travels from the PM's Artifact into the team's files.
const files=['Research notes','checkout.ts','Offer banner','Board deck','Launch review']
const fx=phone?30:329,fw=W-fx-(phone?30:66)
function team(){
 shell('Commerce team',files[fileIndex()])
 if(!phone){
  rect(0,64,266,H-64,'#efeee8');line(266,64,266,H)
  icon('folder',36,111);txt('Holiday launch',60,118,22,ink,600)
  txt('WORKSPACE',24,180,15,muted,600)
  files.forEach((s,j)=>{
   const y=225+j*54
   if(fileIndex()===j)rect(13,y-34,240,47,'#dedcd3',10)
   icon('doc',37,y-10,21);txt(s,58,y-2,19)
  })
  icon('lock',37,632);txt('Team only',59,638,18,muted)
 }
 const i=fileIndex()
 if(i===4){organization();return}
 const start=34.6+i*2.42
 const fixed=go(start+1.42,start+1.79)
 const x=fx,w=fw
 if(phone)for(let j=0;j<4;j++){
  const dx=20+j*146
  rect(dx,84,141,43,i===j?'#e4e1d7':paper,9)
  center(['Research','Code','Design','Deck'][j],dx+70,112,19)
 }
 const a=phone?158:111
 txt(['FIELD NOTES   /   Q2','src   /   shipping   /   checkout.ts','CHECKOUT   /   MOBILE','PRESENTATION   /   04 of 08'][i],x,a+21,17,muted,600)
 icon('comment',W-93,a+14);icon('more',W-45,a+14)
 const y=a+52
 const h=phone?304:310
 if(i===0){
  serif('What drove sales?',x,y+64,49,w)
  txt('Q2  ·  Shipping pilot    /    1 attached source',x,y+108,19,muted)
  selectText(fixed>.45?'Sales rose during the pilot.':'Free shipping doubled sales.',x,y+180,w,phone?36:47,fixed>.45?'#d9ebdc':'#ffe0bc')
  txt('Ad spend went from $5k to $10k.',x,y+238,24,muted)
 }else if(i===1){
  rect(x,y,w,h,'#242622',14)
  const code=['function shipping(total) {','  const cutoff = 75','  if (total >= cutoff) return 0','  return 9','}']
  if(fixed>.45)code.splice(1,0,'  validateAmount(total)')
  code.forEach((s,j)=>{
   const yy=y+50+j*42
   if(j===(fixed>.45?1:0))rect(x+50,yy-28,w-65,38,fixed>.45?'#30543b':'#634632',4)
   txt(String(j+1),x+19,yy,18,'#c5c2b9')
   txt(s,x+60,yy,phone?23:28,j===1?'#ffc5a4':'#f8f5eb',400,w-87,'left','monospace')
  })
 }else if(i===2){
  rect(x,y,w,h,'#e9e7e0',9)
  const cx=x+w/2
  rect(cx-231,y+20,462,h-40,white,15)
  txt('ORDER SUMMARY',cx-195,y+65,17,muted,600)
  serif('Free shipping over $75',cx-195,y+116,35,400)
  txt('Only $23 away',cx-195,y+151,21,muted)
  rect(cx-195,y+183,390,60,fixed>.45?'#285641':'#a6bdaa',10)
  center('Continue shopping',cx,y+221,23,white,600)
 }else{
  rect(x,y,w,h,'#672d1d',10)
  txt('04    /    Success metric',x+34,y+53,21,'#ffcfb4')
  serif(fixed>.45?'Lift profit per visitor.':'Grow the business.',x+34,y+168,phone?49:62,w-64,white)
  txt(fixed>.45?'Compare with the control after 30 days.':'Evaluate after launch.',x+34,y+227,23,white,400,w-68)
 }
 const r=y+h+22
 line(x,r,x+w,r)
 txt('@'+['Methodology','Security','Accessibility','Clarity'][i],x,r+49,25,rust,600)
 txt(['Research team','Engineering','Design system','Leadership'][i]+'   ·   Team Lens',x,r+81,18,muted)
 txt(['Separate cause from correlation.','Validate the amount before use.','Increase button contrast.','Name a measurable outcome.'][i],x,r+127,phone?25:29,ink,500,w)
 if(phone&&i===3)button('Launch review →',W-212,676,182,white,ink)
 button(fixed>.45?'✓ Applied':'Apply edit',x+w-149,r+21,149,fixed>.45?green:ink)
}
function fileIndex(){return Math.min(4,Math.max(0,Math.floor((t-34.6+.00001)/2.42)))}
function organization(){
 const x=fx,w=fw
 const install=go(46.32,46.72),applied=go(48.05,48.4),fixed=go(50.17,50.65)
 serif('Launch review',x,153,52,w)
 icon('lock',x+10,198,20);txt('Private to Commerce   /   Holiday pilot',x+30,205,20,muted)
 line(x,236,x+w,236)
 layer(1-install,()=>{
  txt('Shared by Leo Park   ·   Product lead',x,283,21,muted)
  txt('@LaunchReadiness',x,342,34,rust,600)
  txt('v1.2   /   Rollout checklist',x,380,21,muted)
  ;['Name the decision owner','Define a stop rule','Set the budget cap'].forEach((s,j)=>{
   icon('check',x+15,427+j*47,23,green);txt(s,x+44,435+j*47,25)
  })
  button('Add to workspace',x,571,249)
 })
 layer(install,()=>{
  txt(fixed?'$75 shipping pilot    /    Decision rule':'§3    /    Decision rule',x,287,20,muted)
  selectText('Expand if profit per visitor rises.',x,342,w,phone?35:43,'#ffe3bd',applied)
  button(applied?'✓  @LaunchReadiness':'Apply @LaunchReadiness',x,386,313,applied?green:ink)
  layer(applied,()=>{
   txt(fixed?'✓   Owner and stop rule added':'Missing a stop rule',x,491,24,fixed?green:rust,600)
   serif(fixed?'Finance stops the test if profit':'Who stops the pilot if profit falls?',x,545,phone?34:41,w)
   if(fixed)serif('per visitor falls below control.',x,593,phone?34:41,w)
   else button('Accept safeguard',x,578,247)
  })
 })
}
function scene(){
 if(t<3.55)compose()
 if(t>2.73&&t<34.6)layer(ui(),()=>{
  shell('Holiday launch',t>=30.94?'Strategy · Saved':'Launch strategy')
  crop(0,64,W,80+(H-130)*go(3,3.98),draft)
  review()
  source()
  if(t>=33&&t<34.6){
   const x=phone?32:326
   button('Open team workspace →',x,phone?701:645,297)
  }
 },0,54*(1-ui()))
 if(t>=34.6&&t<54)team();if(t>=54)compose()
}
const clicks=[
 [2.59,W/2+(phone?239:378),H/2+140],[6.12,(phone?32:326)+191,firstY+41],
 [7.11,px+26,top+139],[7.63,px+26,top+(phone?201:222)],[8.12,px+26,top+(phone?263:305)],
 [8.89,px+pw*.63,top+(phone?345:403)],
 [12.7,px+pw*.5,top+101],[15.2,px+pw*.84,top+101],[17.32,px+pw*.55,top+(phone?345:463)],
 [18.52,W/2+(phone?180:287),(phone?107:74)+337],[21.42,W/2+(phone?173:300),(phone?107:74)+533],
 [23.54,px+163,top+(phone?298:396)],[26.07,W-61,top+(phone?335:433)],
 [30.94,px+pw*.71,top+(phone?344:466)],[34.6,(phone?32:326)+260,phone?722:666],
 ...[0,1,2,3].flatMap(i=>[[36.02+2.42*i,fx+fw-74,phone?581:540],...(i===3?[]:[[37.02+2.42*i,phone?90+146*(i+1):145,phone?106:269+i*54]])]),
 [44.28,phone?W-78:132,phone?699:432],[46.32,fx+199,591],[48.05,fx+250,410],[50.17,fx+187,602]
]
function cursor(){
 const sx=phone?32:326
 const keys=[[0,W*.88,H*.8],...clicks,[4.51,sx,firstY-9],[5.31,sx+aw,firstY-9]].sort((a,b)=>a[0]-b[0])
 const i=keys.findIndex(k=>k[0]>t)
 if(i<=0)return
 const [a,x,y]=keys[i-1],[b,u,v]=keys[i]
 const drag=a===4.51
 const p=go(Math.max(a,b-(drag?.80:Math.min(.78,.31+Math.hypot(u-x,v-y)/1400))),b)
 const hit=clicks.reduce((m,k)=>Math.max(m,1-smooth(cap(Math.abs(t-k[0])/.145))),0)
 const opacity=drag?1:Math.max(1-go(a+.16,a+.59),go(b-.83,b-.56))

 const xx=mix(x,u,p),yy=mix(y,v,p)-(drag?0:Math.min(24,Math.abs(u-x)*.07)*Math.sin(p*Math.PI))
 layer(opacity*go(1.4,2),()=>{
  if(drag){line(0,-17,0,17,ink,2);line(-5,-17,5,-17,ink,2);line(-5,17,5,17,ink,2);return}
  c.scale(1-.17*hit,1-.17*hit)
  if(hit)rect(-18,-18,36,36,'#cf633a48',18)
  const path=new Path2D('M0 0L3 30L10 23L17 35L23 32L16 20L27 19Z')
  c.shadowBlur=5;c.shadowColor='#32231544';c.fillStyle='#191916';c.strokeStyle=white;c.lineWidth=2.3;c.fill(path);c.stroke(path)
 },xx,yy)
}
window.frame=seconds=>{
 t=seconds;c.reset();c.scale(1.5,1.5);c.lineCap='round';c.lineJoin='round'
 rect(0,0,W,H,paper)
 const focus=span(17.37,21,.4)
 const cam=(phone?.025:.074)*span(3.5,5.50,.60)+(phone?.025:.149)*focus+(phone?.036:.085)*span(31.86,33,.60)
 layer(1,()=>{
  const anchor=phone?H*.41:mix(80,360,focus)
  c.translate(W/2,anchor);c.scale(1+cam,1+cam);c.translate(-W/2,-anchor)
  scene();cursor()
 })
 const end=span(52.23,54.46,.54)
 if(end){
  rect(0,0,W,H,paper,0)
  layer(1-end,()=>scene())
  layer(end,()=>{
   const x=W/2-(phone?239:314)
   star(x+28,H/2-38,30)
   serif('Claude Lenses',x+77,H/2-10,phone?67:93,W-113)
   center('See your work differently.',W/2,H/2+55,phone?28:33)
   center('Independent speculative concept',W/2,H/2+124,18,muted)
  })
 }
 return canvas
}
window.taps=clicks.map(v=>v[0])
