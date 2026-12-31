import fs from 'node:fs'
import {createRequire} from 'node:module'
import {execFileSync} from 'node:child_process'
import sharp from 'sharp'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const phone=process.argv.includes('--mobile'), d='build/optics/'+(phone?'mobile/':'')
fs.mkdirSync(d,{recursive:true})
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({viewport:{width:phone?624:1280,height:800}})
 await page.route('https://film.local/**',r=>r.fulfill({contentType:'text/html',body:'<html></html>'}))
 await page.goto('https://film.local/')
 page.on('pageerror',console.error)
 await page.addScriptTag({type:'module',content:['src/lib/lenses.js','reels/lenses/optics/session.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')})
 await page.waitForFunction(()=>window.frame)
 console.log('codec',await page.evaluate(()=>typeof VideoEncoder))
 const img=async t=>Buffer.from(await page.evaluate(t=>window.frame(t).toDataURL('image/jpeg',.98).split(',')[1],t),'base64')
 if(process.argv.includes('--proof')){
 const times=[2.24,2.47,5.43,5.81,6.71,8.34,12.4,14.52,15.97,18.04,18.29,20.61,21.03,23.3,25.61,27.29,27.82,29.78]
 const w=phone?280:452,h=phone?359:254,n=phone?4:3,tiles=[]
 for(const [i,t] of times.entries())tiles.push({input:await sharp(await img(t)).resize(w,h).png().toBuffer(),left:i%n*w,top:Math.floor(i/n)*h})
 await sharp({create:{width:w*n,height:h*times.length/n,channels:3,background:'white'}}).composite(tiles).jpeg({quality:93}).toFile(d+'proof.jpg')
 }else{
  const first=await img(0)
 if(!first.equals(await img(30)))throw Error('Loop mismatch')
 await sharp(await img(7.34)).webp({quality:94}).toFile(d+'poster.webp')
 const file=fs.openSync(d+'session.h264','w')
 await page.exposeFunction('packet',v=>{fs.writeSync(file,Buffer.from(v,'base64'))})
 page.on('console',s=>console.log(s.text()))
 await page.evaluate(async()=>{
  const canvas=window.frame(0)
  let problem,frames=0,packets=[],queue=Promise.resolve()
  function dump(){
   const b=new Blob(packets)
   packets=[]
   queue=queue.then(async()=>{
    const bytes=new Uint8Array(await b.arrayBuffer())
    let s=''
    for(let i=0;i<bytes.length;i+=32768)s+=String.fromCharCode(...bytes.subarray(i,i+32768))
    await window.packet(btoa(s))
   })
  }
  const enc=new VideoEncoder({output:chunk=>{
   frames++;const a=new Uint8Array(chunk.byteLength);chunk.copyTo(a);packets.push(a)
   if(packets.length===90)dump()
  },error:e=>{problem=e}})
  enc.configure({codec:'avc1.42002a',width:canvas.width,height:canvas.height,bitrate:canvas.width>1000?15000000:9500000,framerate:60,latencyMode:'realtime',hardwareAcceleration:'prefer-software',avc:{format:'annexb'}})
  for(let i=0;i<1800;i++){
   if(problem)throw problem
   const f=new VideoFrame(window.frame(i/60),{timestamp:Math.round(i*1e6/60)})
   enc.encode(f,{keyFrame:i%120===0});f.close()
   if(enc.encodeQueueSize>8)await new Promise(resolve=>enc.addEventListener('dequeue',resolve,{once:true}))
   if(i%600===0)console.log(i+' / 1800')
  }
  await enc.flush();dump();await queue;enc.close();if(frames!==1800)throw Error("Frame count "+frames)
 })
 fs.closeSync(file)
 execFileSync(process.env.FFMPEG_PATH||'ffmpeg',['-y','-v','error','-framerate','60','-i',d+'session.h264','-an','-r','60','-frames:v','1800','-c:v','libx264','-preset','veryfast','-crf','18','-movflags','faststart',d+'highlight.mp4'],{windowsHide:true})
 }
}finally{await browser.close()}
