"use client";
import { useState } from "react";
import { colors, names, lines, targets, tests, bylines } from "@/lib/lenses";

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
