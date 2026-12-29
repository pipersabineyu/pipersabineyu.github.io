"use client";
import { useEffect, useRef, useState } from "react";
import { colors, names, margin, lines, targets, tests, bylines, queries } from "@/lib/margin";

// Illustrative authors and methods. The draft stays fixed during comparison.
const criteria = [
 ["What’s the evidence?", "A price in a forecast is a hypothesis. Look for a paid commitment from the intended buyer.", "Test $99 in a paid pilot before you promise a launch."],
 ["Who needs this most?", "“Professionals” groups buyers with different budgets and problems. Find a shared task that costs them time today.", "Start with freelance designers who prepare weekly client reports."],
 ["Does the price cover delivery?", "A buyer can love the price and still cost more to serve. Include support and model usage in the cost per account.", "Keep $99 as the pilot price. Cap usage until we know the cost per customer."],
 ["When is “soon”?", "A reader should be able to tell when the commitment is due and who owns it.", "The product team will open pilot enrollment on May 1."],
 ["Will this scale?", "The plan assumes every region can handle a peak in support requests. Check the busiest hour against staffed capacity.", "Open one region first. Expand after a peak-load support test."]
];
export function Review(){
 const [focus,select]=useState(0);
 const [pin,setPin]=useState<number|null>(null);
 const visible=pin!==null&&pin!==focus?[pin,focus]:[focus];
 return <div className="lens-demo">
  <small>Review draft</small>
  <h3>Product launch strategy</h3>
  <div className="lens-picks" role="group" aria-label="Choose a review method">
   {names.map((name,i)=><button key={name} aria-pressed={focus===i} style={{color:colors[i]}} onClick={()=>select(i)}>
    <svg viewBox="-50 -50 100 100" aria-hidden="true">{Array.from({length:12},(_,k)=><rect key={k} x={-35} y={-13} width={70} height={26} rx={[13,4,1,11,1][i]} fill="none" stroke="currentColor" strokeWidth="1.7" transform={"rotate("+(k*[15,10,6,3,8][i])+") translate(0 "+[0,8,k-6,k*2-11,0][i]+")"}/>)}</svg>@{name}</button>)}
  </div>
  <div className="lens-draft">{lines.map((line,j)=>{
   const matching=visible.filter(i=>targets[i]===j);
   return <div key={line}>{matching.length?<mark style={{backgroundColor:colors[matching[0]]+"23",borderBottom:"2px solid "+colors[matching[matching.length-1]]}}>{line}{matching.map(i=><sup key={i} style={{color:colors[i]}}>{visible.indexOf(i)+1}</sup>)}</mark>:line}</div>
  })}</div>
  <div aria-live="polite">
   {visible.map((i,n)=><div key={i} className="lens-note" style={{borderColor:colors[i]}}>
    <b style={{color:colors[i]}}>{n+1} · @{names[i]} / {tests[i]}</b>
    <div className="lens-caption">{bylines[i]} · Sample method</div>
    <h3>{criteria[i][0]}</h3><p>{criteria[i][1]}</p>
    <div className="lens-edit">{criteria[i][2]}</div>
   </div>)}
  </div>
  <button className="lens-pin" onClick={()=>setPin(pin===null?focus:null)}>{pin===null?"Pin this note to compare":"Unpin @"+names[pin]}</button>
  {pin===focus&&<p role="status">Choose another lens above to compare notes.</p>}
 </div>
}

export function Viewer(){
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
 const lens=turn%names.length;
 useEffect(()=>{
  const c=canvas.current!.getContext("2d")!,btn=dial.current!;
  const start=performance.now();
  const animate=prev.current!==turn&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame=0;
  function draw(){
   const p=animate?Math.min(1,(performance.now()-start)/320):1;
   c.clearRect(0,0,1400,980);
   const point=margin(c,{x:700,y:490,size:1.1,yaw,pitch,lens,angle:(turn-1+p)*2*Math.PI/names.length,progress:p});
   btn.hidden=Math.cos(yaw)<.23;
   btn.style.left=point.x/14+"%";btn.style.top=point.y/9.8+"%";
   if(p<1)frame=requestAnimationFrame(draw);
   else prev.current=turn;
  }
  draw();return ()=>cancelAnimationFrame(frame);
 },[yaw,pitch,turn,lens]);
 const next=()=>{if(Math.cos(yaw)<.23)pose([.32,.12]);rotate(t=>t+1)};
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
  <div className="lens-caption" aria-live="polite">@{names[lens]} · {queries[lens]}</div>
 </div>
}


