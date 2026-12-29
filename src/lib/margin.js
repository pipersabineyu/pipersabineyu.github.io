// Orthographic model in millimetre-independent coordinates, shared by the film and the viewer.
export const names=['Evidence','Strategy','Finance','Clarity','Feasibility']
export const colors=['#32569a','#a34022','#316049','#70408a','#894060']
export const queries=['What’s the evidence?','Who needs this most?','Will it cover costs?','What does “soon” mean?','Will this scale?']
export const bylines=['Maya Chen · Research','Leo Park · Product','Ada Bell · Economics','Eli Noor · Editorial','Jo Cruz · Engineering']
export const tests=['Purchase intent','First customer','Break-even price','Specific language','Capacity check']
export const lines=['We target professionals.','Customers will pay $99 a month.','We launch soon.','Support will scale globally.']
export const targets=[1,0,1,2,3]

let grain
function finish(c) {
  if(!grain){
    grain=document.createElement('canvas');grain.width=grain.height=200
    const g=grain.getContext('2d'),data=g.createImageData(200,200)
    let seed=7
    for(let i=0;i<data.data.length;i+=4){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      data.data[i]=data.data[i+1]=data.data[i+2]=seed>2147483648?255:0
      data.data[i+3]=seed%27
    }
    g.putImageData(data,0,0)
  }
  return c.createPattern(grain,'repeat')
}
export function sheet(c,lens=0,progress=1,note=false){
  const col=colors[lens]
  const label=(s,x,y,size,font='Arial',color='#28231e',weight=400)=>{
    c.fillStyle=color;c.font=weight+' '+size+'px '+font;c.fillText(s,x,y)
  }
  c.save()
  c.fillStyle='#faf7ed';c.fillRect(0,0,490,650)
  c.fillStyle=finish(c);c.fillRect(0,0,490,650)
  label('FIELDNOTES     /     AI DRAFT',29,41,13,'Arial','#625d51',600)
  label('01',438,41,14)
  c.fillStyle='#aaa599';c.fillRect(29,59,430,1)
  label('Launch strategy',27,126,52,'Georgia')
  label('Pricing and rollout',30,162,21,'Georgia')
  const y=212+targets[lens]*40
  c.fillStyle=col+'33';c.fillRect(26,y-23,Math.min(432,lines[targets[lens]].length*10.4)*progress,31)
  lines.forEach((s,i)=>label(s,32,212+i*40,22,'Georgia'))
  c.fillStyle='#c5bdad';c.fillRect(29,451,430,1)
  c.globalAlpha=progress
  label('@'+names[lens],31,500,24,'Arial',col,600)
  label(queries[lens],30,551,34,'Georgia',col)
  if(note){c.save();c.beginPath();c.rect(24,560,410*Number(note),80);c.clip();label("Try a paid pilot?",30,611,32,'"Segoe Print",cursive','#324b85');c.restore()}
  else for(let i=0;i<names.length;i++){c.fillStyle=i===lens?col:'#d8d2c7';c.fillRect(32+i*28,603,20,5)}
  c.restore()
}
export function margin(c,{x=0,y=0,size=1,yaw=0,pitch=0,roll=0,lens=0,angle=0,explode=0,progress=1,note=false}={}){
  const a=Math.cos(yaw),b=Math.sin(yaw),v=Math.sin(pitch),h=Math.cos(pitch)
  const planes=[]
  const layer=(z,draw)=>planes.push([z,draw])
  function box(x,y,w,h,r,fill){
    c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
  }
  function grad(x,y,u,w,...colors){
    const g=c.createLinearGradient(x,y,u,w)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
  }
  function shell(z,depth,x,y,w,ht,r,color){
    for(let i=0;i<depth;i++)layer(z+i,()=>box(x,y,w,ht,r,color(i/depth)))
  }
  const ivory=p=>grad(-300,-345,290,300,'#f5eddc',p<.1?'#928675':'#d3c7b4','#aea391','#897e6e')
  shell(-18,30,-300,-345,600,690,32,ivory)
  layer(-19,()=>{
    box(-300,-345,600,690,32,grad(-300,-345,300,345,'#f8f2e5','#d5ccbb'))
    box(-300,-345,600,690,32,finish(c));c.scale(-1,1)
    c.fillStyle='#84796a';c.font='36px Georgia';c.fillText('margin.',-60,10)
    for(let i=0;i<3;i++)box(-18+i*14,300,9,9,5,'#af9663')
  })
  if(explode){
    layer(12,()=>{box(-279,-325,558,650,24,'#615f58');box(-256,-300,510,600,15,'#222')})
    shell(14+explode*85,7,-250,-300,500,600,16,()=> '#706d62')
    layer(21+explode*85,()=>{
      box(-250,-300,500,600,16,'#304941')
      box(-218,-272,430,464,12,grad(-200,-300,208,234,'#e8e6df','#96958f'))
      for(let i=0;i<6;i++){box(-220+i*77,219,55,53,4,'#242827');box(-215+i*77,224,45,39,3,'#55554d')}
    })
  }
  const z=13+explode*176
  for(let i=0;i<7;i++)layer(z+i,()=>{
    const d=7-Math.sqrt(49-i*i)
    box(-300+d,-345+d,600-2*d,690-2*d,32-d,grad(-300,-345,280,336,'#fffef9','#f0e9db','#dbd0bd'))
  })
  layer(z+7,()=>{
    box(-295,-340,590,680,27,finish(c))
    box(-213,-328,496,656,11,grad(-210,-328,250,328,'#908777','#fffef9'))
    c.fillStyle='#8d8272';c.font='16px Georgia';c.fillText('margin.',-285,310)
  })
  const face=z+8+explode*115
  layer(face,()=>{
    c.translate(-210,-325);c.beginPath();c.roundRect(0,0,490,650,8);c.clip();sheet(c,lens,progress,note)
  })
  const knob=z+8+explode*75
  layer(knob,()=>{c.shadowColor='#53200688';c.shadowBlur=12*size;c.shadowOffsetY=6*size;box(-289,-33,66,66,33,'#6e351e')})
  for(let i=0;i<19;i++)layer(knob+i+1,()=>box(-287,-31,62,62,31,grad(-287,-30,-225,30,'#ffaf78','#c64b17','#792400','#df5719')))
  layer(knob+20,()=>{
    c.translate(-256,0);box(-31,-31,62,62,31,'#ffae72')
    box(-30,-30,60,60,30,grad(-21,-30,25,29,'#ff9657','#e86329','#b83b0b'))
    box(-30,-30,60,60,30,finish(c));c.rotate(angle)
    for(let i=0;i<60;i++){c.rotate(Math.PI/30);box(-.5,-31,1,2.4,.4,'#8a270777')}
    box(-1.6,-26,3.2,11,1.6,'#fff4e0')
  })
  const pen=314+explode*62
  for(let i=-12;i<=12;i++)layer(i,()=>{
    const w=Math.sqrt(145-i*i)
    box(pen-w,-277,w*2,501,w,grad(pen-w,0,pen+w,0,'#171614','#575650','#21201e','#131211'))
    c.fillStyle='#262323';c.beginPath();c.moveTo(pen-w,211);c.lineTo(pen,256);c.lineTo(pen+w,211);c.fill()
  })
  c.save();c.translate(x,y);c.rotate(roll);c.scale(size,size)
  planes.sort((l,r)=>(l[0]-r[0])*a)
  for(const [depth,draw] of planes){
    c.save();c.transform(a,b*v,0,h,depth*b,-depth*a*v);draw();c.restore()
  }
  c.restore()
  return {x:x+size*(-256*a+(knob+20)*b),y:y+size*(-256*b*v-(knob+20)*a*v)}
}
