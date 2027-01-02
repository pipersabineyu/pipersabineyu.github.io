"use client";
import {useState,useRef,useEffect} from "react";
import Image from "next/image";
import {margin} from "@/lib/margin";
import {questions as queries,names,targets} from "@/lib/lenses";
import "./device.css";

export function Hardware(){
 const [n,set]=useState(0),[ink,write]=useState(false),[anchor,send]=useState(-1),[lens,focus]=useState(0)
 return <>
 <div className="instruments">
 <figure><div className="device">
 <svg viewBox="0 0 300 154" aria-hidden="true"><defs><linearGradient id="shell" x2=".3" y2="1"><stop stopColor="#fffdf6"/><stop offset="1" stopColor="#bfb7a8"/></linearGradient></defs>
 <rect x="54" y="36" width="192" height="110" rx="31" fill="#493d34"/><rect x="54" y="27" width="192" height="110" rx="31" fill="url(#shell)"/>
 <circle cx="150" cy="78" r="47" fill="#702907"/><circle cx="150" cy="70" r="46" fill="#cd5a26"/><circle cx="150" cy="70" r="43" stroke="#ffa372" strokeDasharray="1 3" fill="none"/>
 <path d="M150 34v12" strokeWidth="4" stroke="white" style={{transformOrigin:"150px 70px",transform:"rotate("+n*60+"deg)",transition:"transform .32s"}}/></svg>
 <button onClick={()=>set(n+1)}>Switch Lens ↻</button><div aria-live="polite">@{names[n%6]} · {queries[n%6]}</div></div>
 <figcaption>A · Desktop controller<br/>Fast switching at a desk. A keyboard shortcut does the same job.</figcaption></figure>
 <figure><div className="device"><svg viewBox="0 0 300 154" aria-hidden="true"><path d="M61 27h178v114H61z" fill="#fffefa"/><path d="M79 58h131M79 77h98M79 96h120" stroke="#c8beab" strokeWidth="6"/>
 {ink&&<path d="M79 107q77 -8 126 0l-20 -5" fill="none" stroke="#a04022" strokeWidth="2"/>}
 <g transform="translate(206 107) rotate(-33)"><path d="M0 0l9 -23h-18z" fill="#594b41"/><rect x="-9" y="-121" width="18" height="102" rx="8" fill="#342e28"/><rect x="-9" y="-97" width="18" height="6" fill="#f17841"/></g></svg>
 <button onClick={()=>write(!ink)}>{ink?"Clear note":"Underline on paper"}</button>
 <div aria-live="polite">{ink?"Claude · §2 linked to ‘Check ad spend’":"Paper copy · Holiday launch"}</div></div>
 <figcaption>B · Smart pen<br/>Carry a mark from paper into Claude. Matching the right printout to a revision is fragile.</figcaption></figure></div>
 <div className="margin-pair"><Image src="/media/claude-lenses/detail.webp" width={640} height={360} alt="Margin’s textured terracotta dial"/><Image src="/media/claude-lenses/stylus.webp" width={640} height={360} alt="Early Margin render with handwritten pricing feedback"/></div>
 <div className="tablet"><Viewer anchor={anchor} focus={focus}/><div><small>C · Margin / E-paper</small><h3>Read away from your desk.</h3>Drag to rotate, then turn the orange dial to change the review. A stylus note follows the marked passage back to Claude.
 <button onClick={()=>send(anchor<0?targets[lens]:-1)}>{anchor>=0?"Clear annotation":"Send sample handwriting"}</button></div></div></>
}
function Viewer({anchor,focus}:{anchor:number,focus:(n:number)=>void}){
 const canvas=useRef<HTMLCanvasElement>(null),dial=useRef<HTMLButtonElement>(null);
 const drag=useRef<number[]>([]);
 const [[yaw,pitch],pose]=useState<number[]>([.32,.12]);
 const spin=useRef(0);
 useEffect(()=>()=>cancelAnimationFrame(spin.current),[]);
 function turnView(){
  cancelAnimationFrame(spin.current);
  const start=performance.now();
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function step(now:number){
   const t=reduced?1:Math.max(0,Math.min(1,(now-start)/500));
   pose([yaw+Math.PI/4*(1-Math.cos(t*Math.PI)),pitch]);
   if(t<1)spin.current=requestAnimationFrame(step);
  }
  spin.current=requestAnimationFrame(step);
 }
 const [turn,rotate]=useState(0);
 const prev=useRef(0);
 const lens=turn%names.length,note=anchor===targets[lens];
 useEffect(()=>{
  const c=canvas.current!.getContext("2d")!,btn=dial.current!;
  const start=performance.now();
  const animate=prev.current!==turn&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame=0;
  function draw(){
   const p=animate?Math.min(1,(performance.now()-start)/320):1;
   c.clearRect(0,0,1400,980);
   const point=margin(c,{x:700,y:490,size:1.1,yaw,pitch,lens,note,angle:(turn-1+p)*2*Math.PI/names.length,progress:p});
   btn.hidden=Math.cos(yaw)<.23;
   btn.style.left=point.x/14+"%";btn.style.top=point.y/9.8+"%";
   if(p<1)frame=requestAnimationFrame(draw);
   else prev.current=turn;
  }
  draw();return ()=>cancelAnimationFrame(frame);
 },[yaw,pitch,turn,lens,note]);
 const next=()=>{if(Math.cos(yaw)<.23)pose([.32,.12]);focus((turn+1)%names.length);rotate(t=>t+1)};
 return <div className="lens-view">
  <div className="lens-stage">
   <canvas width={1400} height={980} aria-label="Margin tablet. Drag to rotate." ref={canvas}
    onPointerDown={e=>{cancelAnimationFrame(spin.current);e.currentTarget.setPointerCapture(e.pointerId);drag.current=[e.clientX,e.clientY,yaw,pitch]}}
    onPointerMove={e=>{if(!e.currentTarget.hasPointerCapture(e.pointerId))return;
      const [x,y,a,b]=drag.current;pose([a+(e.clientX-x)*.014,e.pointerType==="touch"?b:Math.min(1.3,Math.max(-1.3,b-(e.clientY-y)*.012))])}}/>
   <button ref={dial} aria-label="Turn physical dial" className="lens-knob" onClick={next}/>
   <button className="lens-spin" aria-label="Rotate Margin" title="Rotate Margin" onClick={turnView}>
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
     <path d="M8 17C4.5 16.3 2 14.4 2 12c0-3 4.5-5.5 10-5.5S22 9 22 12c0 2.7-3.7 5-8.8 5.5M16 14l-3.5 3.5L16 21"/>
    </svg>
   </button>
  </div>
  <button className="primary" onClick={next}>Turn dial ↻</button><div className="lens-caption" aria-live="polite">@{names[lens]} · {queries[lens]}{anchor>=0 && <div>Sent to Claude · §{anchor+1} · Try a smaller test?</div>}</div>
 </div>
}
