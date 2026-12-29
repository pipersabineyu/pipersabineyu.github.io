const studio=new Image()
studio.src=window.photos[0]
await studio.decode()
window.render=f=>{
 const i=f===53?0:f===460?2:3
 const w=studio.width/2,h=studio.height/2
 c.reset()
 c.drawImage(studio,i%2*w+2,Math.floor(i/2)*h+2,w-4,h-4,0,0,W,H)
 c.scale(W/440,H/247.5)
 const desk=i===3
 c.translate(desk?208:150,desk?27:16)
 c.scale((desk?135:158)/490,(desk?181:211)/650)
 if(i===2){c.beginPath();c.moveTo(0,0);c.lineTo(490,0);c.lineTo(490,510);c.lineTo(290,650);c.lineTo(0,650);c.clip()}
 c.globalCompositeOperation='multiply'
 sheet(c,desk?2:0,1,desk)
 return canvas.toDataURL('image/jpeg',.96).split(',')[1]
}
