// Canvas utilities for the film. Geometry lives in src/lib/margin.js.

const W=1920, H=1080, tau=2*Math.PI
const paper='#f6f3eb', ink='#24221e', clay='#b84f2d'
const canvas=document.createElement('canvas')
canvas.width=W; canvas.height=H
const c=canvas.getContext('2d',{alpha:false})
const cos=Math.cos
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>.5-.5*cos(Math.PI*clamp(x))
const ramp=(x,a,b)=>ease((x-a)/(b-a))
const wrap=fn=>{c.save();fn();c.restore()}
function paint(fill,line,w=1){
  if(fill){c.fillStyle=fill;c.fill()}
  if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke()}
}
function box(x,y,w,h,r,color,line,width){
  c.beginPath();c.roundRect(x,y,w,h,r);paint(color,line,width)
}
function circle(x,y,r,color,line,width){
  c.beginPath();c.arc(x,y,r,0,tau);paint(color,line,width)
}
function segment(x,y,u,v,color,w=1){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);paint(null,color,w)
}
function gradient(x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v)
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
}
function text(str,x,y,size,col=ink,weight=500,align='left',family='Arial'){
  c.font=weight+' '+size+'px '+family
  c.letterSpacing=(-size*(family==='Georgia'?.052:.024))+'px'
  c.textAlign=align;c.fillStyle=col;c.fillText(str,x,y)
  return c.measureText(str).width
}
