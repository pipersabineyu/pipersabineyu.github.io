// From the portfolio root, run node reels/lenses/render.mjs [--proof].
// Requires Node 22, Playwright, Chrome, sharp, and ffmpeg on PATH.
import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import fs from 'node:fs'
import sharp from 'sharp'
const require = createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright')
const ff = process.env.FFMPEG_PATH || 'ffmpeg'
const dir='public/media/claude-lenses'
const mobile=process.argv.includes('--mobile')
const build=mobile?'build/lenses/mobile':'build/lenses'
// Short, damped contact noises. The spring return is softer than the downstroke.
function foley(){
  const rate=48000, samples=new Float32Array(54*rate)
  let seed=7
  function contact(at,level,hz,decay){
    for(let i=0;i<rate*decay*7;i++){
      const t=i/rate
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      const knock=Math.sin(2*Math.PI*hz*t)*Math.exp(-t/decay)
      const snap=(seed/2147483648-1)*Math.exp(-t/.0023)
      samples[Math.round(at*rate)+i]+=level*(knock+.82*snap)
    }
  }
  for(const at of [.78,2.45,3,3.45,3.77,4,4.2,4.32,4.57,5.94,7.6,10.9,20.45,23,26.05,27.93,28.82,30,32.05,34.1,36.15,38.2,42.42,44.06,47.95,49.74,51.62]) contact(at,.16,105,.052)
  for(let i=0;i<41;i++)contact(.7+i*.04,.033,940+(i%5)*72,.004)
  for(const at of [2.44,6.15,6.38,6.74,8.08,8.21,8.34,8.47,8.6,11.72,14,16.28,18,20.45,20.91,23,26.05,30.74,32.79,34.84,36.89,40.22,42.42,45.42]){
    contact(at,.32,245,.012)
    contact(at+.002,.11,1370,.004)
    contact(at+.065,.145,544,.007)
  }
  // Filtered paper movement under the cuts and passing highlights.
  for(const [at,duration,level] of [[3,1.58,.14],[5.77,.35,.13],[7.73,1.1,.09],[10.65,.42,.1],[17.91,.48,.08],[22.91,.5,.08],[25.92,.61,.1],[29.82,.39,.09],[38.03,.42,.1],[42.34,.7,.1],[47.8,.39,.08],[51.44,.46,.11]]){
    let air=0
    for(let i=0;i<duration*rate;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      const p=i/(duration*rate)
      air+=(seed/2147483648-1-air)*(.03+.19*p)
      samples[Math.round(at*rate)+i]+=air*Math.sin(Math.PI*p)**2*level
    }
  }
  fs.writeFileSync(build+'/contacts.f32',Buffer.from(samples.buffer))
}
for(const d of [dir,build])fs.mkdirSync(d,{recursive:true})
const browser=await chromium.launch({channel:'chrome',headless:true})
try {
  const page=await browser.newPage()
  page.on('pageerror',console.error)
  await page.addScriptTag({type:'module',content:['src/lib/lenses','reels/lenses/model',...(mobile?['reels/lenses/portrait']:[]),'reels/lenses/motion'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')})
  await page.waitForFunction(()=>typeof window.render==='function')
  const get=async f=>Buffer.from(await page.evaluate(i=>window.render(i),f),'base64')
  if(process.argv.includes('--proof')){
    const tiles=[]
    for(const [i,f] of [61,89,121,161,214,302,387,467,527,572,658,741,811,929,986,1045,1113,1191,1254,1300,1367,1421,1517,1580].entries()){
      const input=await sharp(await get(f)).resize(440,248,{fit:"contain",background:"#ddd"}).jpeg({quality:92}).toBuffer()
      tiles.push({input,left:i%3*440,top:Math.floor(i/3)*248})
    }
    await sharp({create:{width:1320,height:1984,channels:3,background:'white'}}).composite(tiles).jpeg({quality:94}).toFile(build+'/proof.jpg')
  }else{
    foley()
    const audio=['-c:a','aac','-b:a','96k']
    const proc=spawn(ff,['-y','-v','error','-f','image2pipe','-framerate','60','-vcodec','mjpeg','-i','pipe:0',
      '-f','f32le','-ar','48000','-ac','1','-i',build+'/contacts.f32',
      ...audio,'-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','13','-movflags','+faststart',build+'/Claude-Lenses-master.mp4',
      ...audio,'-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','-movflags','+faststart',dir+(mobile?'/highlight-mobile.mp4':'/highlight.mp4')],
      {stdio:['pipe','inherit','inherit'],windowsHide:true})
    const done=once(proc,'exit')
    // Hold still compositions without re-rasterizing the materials.
    let frame
    const holds=[[157,172],[302,320],[566,594],[631,646],[708,758],[803,831],[1248,1268],[1295,1315],[1405,1431],[1462,1486],[1509,1542],[1567,1619.5]]
    // Half-frame samples keep the original 30 fps storyboard timebase.
    for(let i=0;i<1620;i+=.5){
      if(!holds.some(([start,end])=>i>start&&i<=end))frame=await get(i)
      if(i===389)await sharp(frame).webp({quality:94}).toFile(dir+(mobile?'/poster-mobile.webp':'/poster.webp'))
      if(i===0)fs.writeFileSync(build+'/opening.jpg',frame)
      if(i===1619.5&&!frame.equals(fs.readFileSync(build+'/opening.jpg')))throw Error('Logo loop mismatch')
      if(!proc.stdin.write(frame))await once(proc.stdin,'drain')
      if(i%150===0)console.log(i+'/1620')
    }
    proc.stdin.end()
    if((await done)[0])throw Error('Encoding failed')
  }
}finally{await browser.close()}
