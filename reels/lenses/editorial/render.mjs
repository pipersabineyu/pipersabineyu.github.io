import fs from 'node:fs'
import {createRequire} from 'node:module'
import {execFileSync} from 'node:child_process'
import sharp from 'sharp'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright')
const phone=process.argv.includes('--mobile'), d='build/editorial/'+(phone?'mobile/':'')
fs.mkdirSync(d,{recursive:true})
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({viewport:{width:phone?624:1280,height:800}})
 await page.route('https://film.local/**',r=>r.fulfill({contentType:'text/html',body:'<html></html>'}))
 await page.goto('https://film.local/')
 page.on('pageerror',console.error)
 await page.addScriptTag({type:'module',content:['src/lib/lenses.js','reels/lenses/editorial/session.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')})
 await page.waitForFunction(()=>window.frame)
 console.log('codec',await page.evaluate(()=>typeof VideoEncoder))
 const img=async t=>Buffer.from(await page.evaluate(t=>window.frame(t).toDataURL('image/jpeg',.98).split(',')[1],t),'base64')
 if(process.argv.includes('--proof')){
 const times=[2.55,4.99,5.71,7.68,9.9,12.45,15.75,17.45,18.69,20.5,22,25.47,28,30.7,32,34.7,38.6,40.2,43.45,45.8,47.8,49.6,51.68,53]
 const w=phone?280:452,h=phone?359:254,n=phone?4:3,tiles=[]
 for(const [i,t] of times.entries())tiles.push({input:await sharp(await img(t)).resize(w,h).png().toBuffer(),left:i%n*w,top:Math.floor(i/n)*h})
 await sharp({create:{width:w*n,height:h*times.length/n,channels:3,background:'white'}}).composite(tiles).jpeg({quality:93}).toFile(d+'proof.jpg')
 }else{
  const first=await img(0)
 if(!first.equals(await img(55)))throw Error('Loop mismatch')
 await sharp(await img(15.68)).webp({quality:94}).toFile(d+'poster.webp')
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
  for(let i=0;i<3300;i++){
   if(problem)throw problem
   const f=new VideoFrame(window.frame(i/60),{timestamp:Math.round(i*1e6/60)})
   enc.encode(f,{keyFrame:i%120===0});f.close()
   if(enc.encodeQueueSize>8)await new Promise(resolve=>enc.addEventListener('dequeue',resolve,{once:true}))
   if(i%600===0)console.log(i+' / 3300')
  }
  await enc.flush();dump();await queue;enc.close();if(frames!==3300)throw Error("Frame count "+frames)
 })
 fs.closeSync(file)
 const rate=48000,samples=new Float32Array(55*rate)
 let seed=32
 function click(at,amp,f,decay=.016){
  for(let i=0;i<rate*decay*7;i++){
   const t=i/rate
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   samples[Math.round(at*rate)+i]+=amp*(Math.sin(6.283*f*t)*Math.exp(-t/decay)+.45*(seed/2147483648-1)*Math.exp(-t/.003))
  }
 }
 for(const at of await page.evaluate(()=>window.taps)){
  click(at,.29,275);click(at+.041,.13,524,.009)
 }
 for(const [a,b,n] of [[.12,2.16,39],[23.51,25,23]])for(let i=0;i<n;i++)click(a+(b-a)*(i+1)/n,.069,600+83*(i%5),.006)
 for(const at of [3.12,9.12,18.45,18.94,19.43,26.3,31.02,51.12])click(at,.18,146,.075)
 fs.writeFileSync(d+'sound.f32',Buffer.from(samples.buffer))
 execFileSync(process.env.FFMPEG_PATH||'ffmpeg',['-y','-v','error','-framerate','60','-i',d+'session.h264','-f','f32le','-ar','48000','-ac','1','-i',d+'sound.f32','-c:v','copy','-c:a','aac','-b:a','96k','-movflags','faststart',d+'master.mp4','-r','60','-frames:v','3300','-c:v','libx264','-preset','veryfast','-crf','18','-c:a','aac','-b:a','96k','-movflags','faststart',d+'highlight.mp4'],{windowsHide:true})
 }
}finally{await browser.close()}
