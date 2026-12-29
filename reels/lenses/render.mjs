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
  const rate=48000, samples=new Float32Array(25*rate)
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
  for(const at of [.03,2.2,2.72,5.03,14.31,20.52,23.25]) contact(at,.115,152,.044)
  for(const at of [4.84,7.16,7.45,13.28,14.62,15.49,19.92]){
    contact(at,.32,245,.012)
    contact(at+.002,.11,1370,.004)
    contact(at+.065,.145,544,.007)
  }
  for(let i=0;i<40;i++)contact(13.63+i*.012,.013,1350+200*Math.cos(i/8),.003)
  fs.writeFileSync(build+'/contacts.f32',Buffer.from(samples.buffer))
}
for(const d of [dir,build])fs.mkdirSync(d,{recursive:true})
const browser=await chromium.launch({channel:'chrome',headless:true})
try {
  const page=await browser.newPage()
  page.on('pageerror',console.error)
  const stills=process.argv.includes('--stills')
  if(stills)await page.evaluate(url=>{window.photos=[url]},'data:image/png;base64,'+fs.readFileSync('reels/lenses/studio.png').toString('base64'))
  await page.addScriptTag({type:'module',content:['src/lib/margin','reels/lenses/model',stills?'reels/lenses/stills':'reels/lenses/motion',...(mobile?['reels/lenses/portrait']:[])].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')})
  await page.waitForFunction(()=>typeof window.render==='function')
  const get=async f=>Buffer.from(await page.evaluate(i=>window.render(i),f),'base64')
  if(stills){
    for(const i of [53,460,594])await sharp(await get(i)).resize(1280).webp({quality:91}).toFile(dir+'/scene-'+i+'.webp')
  }else if(process.argv.includes('--proof')){
    const tiles=[]
    for(const [i,f] of [32,91,137,169,205,232,266,337,398,419,443,473,515,592,601,659,711,746].entries()){
      const input=await sharp(await get(f)).resize(440,248).jpeg({quality:92}).toBuffer()
      tiles.push({input,left:i%3*440,top:Math.floor(i/3)*248})
    }
    await sharp({create:{width:1320,height:1488,channels:3,background:'white'}}).composite(tiles).jpeg({quality:94}).toFile(build+'/proof.jpg')
  }else{
    foley()
    const audio=['-c:a','aac','-b:a','96k']
    const proc=spawn(ff,['-y','-v','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0',
      '-f','f32le','-ar','48000','-ac','1','-i',build+'/contacts.f32',
      ...audio,'-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','13','-movflags','+faststart',build+'/Claude-Lenses-master.mp4',
      ...audio,'-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','-movflags','+faststart',dir+(mobile?'/highlight-mobile.mp4':'/highlight.mp4')],
      {stdio:['pipe','inherit','inherit'],windowsHide:true})
    const done=once(proc,'exit')
    // Hold still compositions without re-rasterizing the materials.
    let frame
    const holds=[[27,65],[115,121],[152,190],[253,317],[335,368],[498,498],[516,567],[622,697],[698,720],[744,749]]
    for(let i=0;i<750;i++){
      if(!holds.some(([start,end])=>i>start&&i<=end))frame=await get(i)
      if(i===30)await sharp(frame).webp({quality:94}).toFile(dir+(mobile?'/poster-mobile.webp':'/poster.webp'))
      if(i===0)fs.writeFileSync(build+'/opening.jpg',frame)
      if(i===749&&!frame.equals(fs.readFileSync(build+'/opening.jpg')))throw Error('Logo loop mismatch')
      if(!proc.stdin.write(frame))await once(proc.stdin,'drain')
      if(i%150===0)console.log(i+'/750')
    }
    proc.stdin.end()
    if((await done)[0])throw Error('Encoding failed')
  }
}finally{await browser.close()}
