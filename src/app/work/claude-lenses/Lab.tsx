"use client";
import { useEffect, useRef, useState } from "react";
import { colors, names, margin } from "@/lib/margin";

// Each method makes a different choice using the same fictional pilot.
const methods = [
 ["Launch now.","Win holiday shoppers while demand is high. Repeat orders could cover the cost.","Approve the $2M holiday rollout.","Track whether new customers return often enough to cover shipping. The pilot has no repeat purchase data yet."],
 ["Stop the rollout.","Profit fell despite record sales. Why subsidize orders we’d have won anyway?","Keep paid shipping this season.","Compare profit after shipping with a group that pays for delivery. We don’t yet know how many orders would have happened anyway."],
 ["Isolate the effect.","Ad spend also doubled. Hold it constant to learn how much shipping matters.","Run a randomized test with equal ad spend.","The two quarterly reports show changes over time. They cannot isolate the effect of shipping."],
 ["Protect the downside.","Set a spending limit before opening the offer to peak traffic.","Stop the offer at $50k in subsidies.","Check the budget before every order. A manual cutoff may be too slow during peak demand."],
 ["Clarify the offer.","Customers need to see the threshold before checkout.","Show the shipping threshold on product pages.","Test whether customers can explain the offer. Clear wording alone won’t tell us if it’s profitable."],
 ["Start locally.","Only domestic rates are confirmed. Don’t promise international delivery yet.","Limit the pilot to domestic orders.","Check carrier coverage and fulfillment capacity. Rates may change before the holidays."]
];
const trial="Test free shipping on orders over $75 before the holidays. Cap spending at $50k.";
export function Review(){
 const [focus,select]=useState(0);
 const [choice,choose]=useState<number|null>(null);
 const [confirmed,confirm]=useState(false);
 const pair=focus<2?[0,1]:[focus,1];
 const plan=choice===-1?trial:choice===null?"":methods[choice][2];
 function reset(){choose(null);confirm(false)}
 return <div className="lens-demo">
  <div className="lens-shared">
   <small>{confirmed?"Your decision":"AI recommendation"}</small>
   <h3>{confirmed?plan:"Spend $2M on free shipping for everyone."}</h3>
   {!confirmed&&<p>Holiday pilot · Sales doubled. Profit fell 10%.</p>}
  </div>
  {confirmed?<div className="lens-result" role="status">
   <p>{choice===-1?"The $2M rollout is on hold. Expand only if profit per visitor beats the paid-shipping group.":methods[choice!][3]}</p>
   <button onClick={reset}>Undo decision</button>
  </div>:<>
   <div className="lens-pairing">
    {pair.map(i=><button key={i} aria-pressed={choice===i} onClick={()=>choose(i)}>
     <b style={{color:colors[i]}}>@{names[i]}</b>
     <strong>{methods[i][0]}</strong>
     <span>{methods[i][1]}</span>
    </button>)}
   </div>
   <div className="lens-result" aria-live="polite">
    {choice!==null&&<div key={choice} className="lens-note"><p>{plan}</p>
      {choice===-1&&<p>Expand only if profit per visitor beats paid shipping.</p>}</div>}
    {choice!==null&&<button className="lens-commit" onClick={()=>confirm(true)}>{choice===-1?"Approve test":"Accept recommendation"}</button>}
    {choice!==-1&&focus<2&&<button className={choice===null?"lens-commit":""} onClick={()=>choose(-1)}>Find a third option</button>}
    {choice!==null&&<button onClick={reset}>Reject</button>}
   </div>
   <details className="lens-more">
    <summary>Explore other Lenses</summary>
    <div className="lens-picks">{names.map((name,i)=><button key={name} aria-pressed={focus===i} style={{color:colors[i]}} onClick={()=>{select(i);reset()}}>
     <svg viewBox="-50 -50 100 100" aria-hidden="true">{Array.from({length:12},(_,k)=><rect key={k} x={-35} y={-13} width={70} height={26} rx={[13,4,1,11,1,13][i]} fill="none" stroke="currentColor" strokeWidth="1.7" transform={"rotate("+(k*[15,10,6,3,8,30][i])+") translate(0 "+[0,8,k-6,k*2-11,0,9][i]+")"}/>)}</svg>{name}</button>)}</div>
    <p>{methods[focus][3]}</p>
   </details>
  </>}
  <details className="lens-more">
   <summary>Pilot data & assumptions</summary>
   <p>Illustrative quarterly reports. Sales rose from $50k to $100k, ad spend from $5k to $10k, and profit fell from $10k to $9k. Free shipping started in the second quarter.</p>
   <p>Why $75? With a $52 typical order and a 40% gross margin, another $23 in the basket adds $9.20 before shipping. That could cover a $9 delivery. The test measures whether customers actually add items.</p>
   <p>Sample frameworks by Piper Yu · v1.0 · Fictional data</p>
  </details>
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
   const point=margin(c,{x:700,y:490,size:1.1,yaw,pitch,lens,angle:(turn-1+p)*Math.PI/3,progress:p});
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
 </div>
}


