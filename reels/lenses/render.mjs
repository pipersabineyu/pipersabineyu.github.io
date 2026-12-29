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
  const rate=48000, samples=new Float32Array(38.8*rate)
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
  for(const at of [.03,1,1.72,2.23,2.65,3,3.28,3.5,3.68,3.82,4,5.8,8.2,10.65,12.95,20.9,24.7,33.9,35.65,37.16]) contact(at,.15,112,.06)
  for(const at of [1.22,1.77,2.15,2.45,2.68,2.85,3.02,3.15,3.26,3.35,3.43,3.5,8.28,8.46,8.64,8.82,9,13.55,16.04,18.5,21.1,21.26,21.42,21.58,21.74,22.42,22.88,24.71,25.65,26.6,27.55,28.5,29.5,29.57,29.64,29.71,30.9,32.88]){
    contact(at,.32,245,.012)
    contact(at+.002,.11,1370,.004)
    contact(at+.065,.145,544,.007)
  }
  for(let i=0;i<40;i++)contact(31.7+i*.021,.013,1350+200*Math.cos(i/8),.003)
  // Filtered paper movement under the cuts and passing highlights.
  for(const [at,duration,level] of [[2.65,1.45,.13],[5.53,.35,.12],[7.9,1.1,.06],[10.16,.51,.11],[13.37,.36,.07],[15.9,.32,.07],[18.37,.32,.09],[24.58,.29,.08],[28.26,.39,.12],[29.35,1.05,.09],[33.72,.35,.12],[36.94,.37,.1]]){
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
  const stills=process.argv.includes('--stills')
  if(stills)await page.evaluate(url=>{window.photos=[url]},'data:image/png;base64,'+fs.readFileSync('reels/lenses/studio.png').toString('base64'))
  await page.addScriptTag({type:'module',content:['src/lib/margin','reels/lenses/model',...(mobile?['reels/lenses/portrait']:[]),stills?'reels/lenses/stills':'reels/lenses/motion'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')})
  await page.waitForFunction(()=>typeof window.render==='function')
  const get=async f=>Buffer.from(await page.evaluate(i=>window.render(i),f),'base64')
  if(stills){
    for(const i of [53,460,594])await sharp(await get(i)).resize(1280).webp({quality:91}).toFile(dir+'/scene-'+i+'.webp')
  }else if(process.argv.includes('--proof')){
    const tiles=[]
    for(const [i,f] of [27,68,103,149,199,286,349,419,447,519,595,649,711,813,929,996,1094,1149].entries()){
      const input=await sharp(await get(f)).resize(440,248,{fit:"contain",background:"#ddd"}).jpeg({quality:92}).toBuffer()
      tiles.push({input,left:i%3*440,top:Math.floor(i/3)*248})
    }
    await sharp({create:{width:1320,height:1488,channels:3,background:'white'}}).composite(tiles).jpeg({quality:94}).toFile(build+'/proof.jpg')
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
    const holds=[[139,165],[200,227],[349,383],[433,470],[507,546],[576,619],[719,734],[992,1009],[1033,1064],[1091,1109],[1130,1163.5]]
    // Half-frame samples keep the original 30 fps storyboard timebase.
    for(let i=0;i<1164;i+=.5){
      if(!holds.some(([start,end])=>i>start&&i<=end))frame=await get(i)
      if(i===370)await sharp(frame).webp({quality:94}).toFile(dir+(mobile?'/poster-mobile.webp':'/poster.webp'))
      if(i===0)fs.writeFileSync(build+'/opening.jpg',frame)
      if(i===1163.5&&!frame.equals(fs.readFileSync(build+'/opening.jpg')))throw Error('Logo loop mismatch')
      if(!proc.stdin.write(frame))await once(proc.stdin,'drain')
      if(i%150===0)console.log(i+'/1164')
    }
    proc.stdin.end()
    if((await done)[0])throw Error('Encoding failed')
  }
}finally{await browser.close()}
