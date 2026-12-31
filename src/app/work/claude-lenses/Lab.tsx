"use client";
import {useState} from "react";
import {names,colors,lines,methods,questions,targets,revision,versions,tests,bylines} from "@/lib/lenses";

export function Chapters({items}:{items:{id:string,label:string}[]}){
 return <select className="jump" aria-label="Jump to chapter" value="" onChange={e=>document.getElementById(e.target.value)?.scrollIntoView()}>
 <option value="" disabled>Jump to chapter ↓</option>{items.map(i=><option key={i.id} value={i.id}>{i.label}</option>)}</select>
}
function Badge({i}:{i:number}){
 return <strong style={{color:colors[i]}}><span aria-hidden="true">{["◎","◒","◈","◐","◉","✺"][i]} </span>@{names[i]}</strong>
}
function Source(){
 return <details className="pilot"><summary>Inspect pilot report</summary>
 <table><caption>Holiday pilot · Fictional data</caption><thead><tr><th>Measure</th><th>Q1</th><th>Q2</th></tr></thead>
 <tbody>{[["Sales","$50k","$100k"],["Profit","$10k","$9k"],["Ad spend","$5k","$10k"]].map(([x,a,b])=><tr key={x}><th>{x}</th><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
 Q2 introduced free shipping and doubled ad spend. No control group or repeat order data. Average order $52 · gross margin 40% · delivery $9.
 </details>
}
function Note({i}:{i:number}){
 return <div className="critique" style={{borderColor:colors[i]}}>
 <Badge i={i}/> · §{targets[i]+1}
 <h4>{questions[i]}</h4>{methods[i][0]}
 <details><summary>{tests[i]} · v{versions[i]}</summary>{bylines[i]}<br/>{methods[i][1]}<br/>{methods[i][2]}</details>
 <b>Suggested edit</b> {methods[i][3]}
 </div>
}
function Draft({focus=[],changes={}}:{focus?:number[],changes?:Record<number,string>}){
 return <div className="draft"><small>Claude  /  Artifact</small><h3>Holiday launch strategy</h3>
 {lines.map((line,n)=>{
 const tags=focus.filter(i=>targets[i]===n);
 return <div className="passage" key={n}><small>§{n+1}</small>
 {changes[n]?<ins>{changes[n]}</ins>:tags.length?<><mark key={tags.join()} style={{background:colors[tags[0]]+"20"}}>{line}</mark><div>{tags.map(i=><Badge key={i} i={i}/>)}</div></>:line}</div>
 })}<Source/></div>
}
function Pick({i,select,other}:{i:number,select:(n:number)=>void,other?:number}){
 return <div className="row">{names.map((name,n)=><button key={name} aria-pressed={i===n} disabled={n===other} onClick={()=>select(n)}><Badge i={n}/></button>)}</div>
}
function ManualReview(){
 const [i,set]=useState(2),[pin,hold]=useState(-1),[alt,offer]=useState(false);
 const [changes,edit]=useState<Record<number,string>>({}),[hidden,dismiss]=useState<number[]>([]);
 const ids=pin===-1?[i]:[pin,i], active=ids.filter(n=>!changes[targets[n]]&&!hidden.includes(n));
 function choose(n:number){set(n);offer(false)}
 function accept(n:number){
  const edits:Record<number,string>={[targets[n]]:methods[n][3]};
  if(alt){edits[0]=revision;edits[2]="Randomize the offer before expanding. Hold ad spend equal across groups.";edits[3]="Expand only if profit per visitor beats standard shipping."}
  edit({...changes,...edits});offer(false)
 }
 function reset(){edit({});hold(-1);choose(2);dismiss([])}
 return <div className="workbench">
 <div className="bar"><b>✳ Review draft</b><button onClick={reset}>Reset ↺</button></div>
 <Pick i={i} other={pin} select={choose}/>
 <div className="bar"><span>{pin<0?"Choose a review method":names[pin]+" pinned · Choose another Lens"}</span>
 <button onClick={()=>{hold(pin<0?i:-1);choose(pin<0?(i===0?1:0):i)}}>{pin<0?"Compare +":"Stop comparing"}</button></div>
 <div className="desk" aria-live="polite">
 <Draft focus={active} changes={changes}/>
 <div className="aside">
 {ids.map(n=>changes[targets[n]]?<div key={n}>✓ §{targets[n]+1} revised. The original @{names[n]} note is archived.</div>:hidden.includes(n)?<button key={n} onClick={()=>dismiss(hidden.filter(x=>x!==n))}>Restore @{names[n]}</button>:<div key={n}>
 <Note i={n}/>
 {!alt&&<div className="row"><button className="primary" onClick={()=>accept(n)}>Accept revision</button><button onClick={()=>dismiss([...hidden,n])}>Dismiss</button></div>}
 </div>)}
 {active.length>0&&!changes[0]&&!changes[2]&&!changes[3]&&!alt&&<button onClick={()=>offer(true)}>Find a better approach →</button>}
 {alt&&<div className="proposal"><small>Alternative · Replace §§1, 3 & 4</small><h4>{revision}</h4>
 Moving a $52 basket to $75 adds $23. At 40% margin that yields $9.20 against $9 delivery, only if all $23 is new spending. Some baskets already qualify.
 <b>Randomize with equal ad spend. Expand only if profit per visitor beats standard shipping.</b>
 <div className="row"><button className="primary" onClick={()=>accept(0)}>Accept test</button><button onClick={()=>offer(false)}>Reject</button></div></div>}
 </div></div>
 </div>
}

function Library(){
 const [group,filter]=useState(0),[i,set]=useState(2),[applied,apply]=useState(false);
 const groups=[[2,1,0,3,4,5],[0,1,3],[2,4,5]];
 return <div className="workbench library">
 <div className="bar"><b>Expert library</b><button onClick={()=>{filter(0);set(2);apply(false)}}>Reset ↺</button></div>
 <div className="row">{["All methods","Business","Review"].map((g,j)=><button key={g} aria-pressed={group===j} onClick={()=>{filter(j);set(groups[j][0]);apply(false)}}>{g}</button>)}</div>
 <div className="desk"><div className="shelf">{groups[group].map(n=><button aria-pressed={n===i} onClick={()=>{set(n);apply(false)}} key={n}><Badge i={n}/><small>{tests[n]}</small></button>)}</div>
 <div className="aside" aria-live="polite" key={i}>
 {applied?<><b>✳ Claude review</b><q>{lines[targets[i]]}</q><Note i={i}/><Source/><button onClick={()=>apply(false)}>Back to method</button></>:<>
 <small>{bylines[i]} · v{versions[i]} · Fictional</small><h4>{tests[i]}</h4>
 {questions[i]}<b>Review criteria</b>{methods[i][1]}<b>Limit</b>{methods[i][2]}
 <b>Example · Holiday launch strategy</b><q>{lines[targets[i]]}</q>
 <button className="primary" onClick={()=>apply(true)}>Apply @{names[i]} to draft</button></>}
 </div></div><details><summary>View full Artifact</summary><Draft/></details>
 </div>
}
function Panel(){
 const [a,left]=useState(0),[b,right]=useState(1)
 return <div className="workbench"><div className="bar"><b>Expert panel</b><button onClick={()=>{left(0);right(1)}}>Reset ↺</button></div>
 <Draft/><div className="desk">{[a,b].map((n,j)=><div className="aside" key={j}>
 <select aria-label={j?"Second perspective":"First perspective"} value={n} onChange={e=>(j?right:left)(Number(e.target.value))}>{names.map((s,k)=><option key={s} value={k} disabled={k===(j?a:b)}>@{s}</option>)}</select>
 <Note i={n}/></div>)}</div></div>
}
export function Alternatives(){
 const [mode,show]=useState(0)
 return <><div className="row modes">{["A · Library","B · Panel","C · Inline"].map((s,n)=><button key={s} aria-pressed={mode===n} onClick={()=>show(n)}>{s}</button>)}</div>
 <p>{["What if people just need to find the right method? A searchable catalog is straightforward to build. The review still reads like a Skill response you have to carry back to your draft.","What if the hard part is seeing a trade-off? Two independent reviews expose the tension. More reading could obscure the decision, and a confident voice can sound like a real sign-off.","What if the hard part is acting on feedback? Inline notes save a trip back to chat. They also compete for space and need reliable anchors as the document changes."][mode]}</p>
 {[<Library key="a"/>,<Panel key="b"/>,<ManualReview key="c"/>][mode]}</>
}


const recommended=[2,1,0]
const priority=[2,6,1,4,0,3,5]
const titles=[...names,"LaunchReadiness"]
const methodVersions=[...versions,"1.2"]
const missing=[
 "Repeat orders are unknown.",
 "Profit fell 10% as sales doubled.",
 "Ad spend doubled too.",
 "The pilot groups all buyers together.",
 "The rollout has no loss limit.",
 "No one owns the decision.",
 "The plan has no stop rule."
]
const proof=[
 "The pilot ends at checkout. A first order tells us nothing about a second one.",
 "Profit dropped from $10k to $9k. Free delivery costs $9 per order.",
 "Sales rose from $50k to $100k while ads went from $5k to $10k. With no control group, we can’t isolate the shipping effect.",
 "The report combines first-time and returning customers. We could subsidize orders people would place anyway.",
 "The draft commits $2M before the team knows how much each extra order earns.",
 "“Track results” gives the team neither a deadline nor a decision maker.",
 "The private launch policy requires a named owner and a measurable trigger for stopping the pilot."
]
const testPlan=revision+" Randomly assign visitors to the offer or standard shipping for 30 days. Split ad spend equally and cap the test at $50k. Expand only if profit per visitor beats the control."
const originalDraft="Spend $2M on free shipping for everyone. Sales doubled. Expand nationwide before the holidays. Track results and adjust as needed."
const anchors=["everyone","$2M","Sales doubled.","nationwide","$2M","Track results","Expand nationwide"]
type Snapshot={text:string,used:number[]}
export function Review(){
 const [chosen,setChosen]=useState(recommended)
 const [reviewing,setReviewing]=useState(false)
 const [history,save]=useState<Snapshot[]>([{text:originalDraft,used:[]}])
 const current=history[history.length-1]
 const locked=current.text!==originalDraft
 const ids=priority.filter(i=>chosen.includes(i))
 const first=ids[0]
 const showing=reviewing&&!locked
 const quote=anchors[first]
 const [before,after]=current.text.split(quote)
 const proposal=first===2?testPlan:first===6?"Run a limited pilot. Finance stops it if profit per visitor falls below control.":methods[first][3]
 const extra=first===2&&ids.includes(6)?" Finance stops the pilot if profit per visitor falls below control.":""
 function record(text:string,used:number[]){
  save([...history,{text,used}])
  setReviewing(false)
 }
 return <div className="workbench smart">
  <div className="bar"><b>✳ Claude　/　Artifact · v{history.length}</b>
  {!locked&&!showing&&<button className="primary" onClick={()=>setReviewing(true)}>Review with Lenses</button>}
  {showing&&<span>{ids.length} {ids.length===1?"Lens":"Lenses"} · Draft unchanged</span>}
  {locked&&<button onClick={()=>record(originalDraft,[])}>Restore original</button>}</div>
  <div aria-live="polite" className={showing?"desk":""}>
   <div className="draft">
    <h3>Holiday launch strategy</h3>
    <div className="passage">{showing?<>{before}<mark style={{background:(colors[first]??"#954627")+"26"}}>{quote}</mark>{after}</>:current.text}</div>
    {locked&&<small>✓ Saved as v{history.length}</small>}
    <Source/>
   </div>
   {showing&&<div className="finding" key={first}>
    <small>Top finding　/　@{titles[first]}</small>
    <h4>{missing[first]}</h4>{proof[first]}
    <small>Suggested replacement</small>
    <div className="newPlan">{proposal+extra}</div>
    {first===2&&<small>A $52 basket needs $23 more to reach $75. At 40% margin, that could cover $9 shipping if the spend is new.</small>}
    <div className="row"><button className="primary" onClick={()=>record(proposal+extra,ids)}>Accept revision</button>
    <button onClick={()=>setReviewing(false)}>Keep draft</button></div>
   </div>}
  </div>
  {showing&&ids.slice(1).map((i,n)=><details key={i}><summary>{n+2}　{missing[i]}</summary>
   <b>@{titles[i]}</b> · {proof[i]}<p>{i===6?extra:methods[i][3]}</p>
  </details>)}
  {!locked&&<details><summary>{showing?"Why these Lenses? Change methods":"Customize Lenses"}</summary>
   <small>Recommended for this proposal based on the sales claim, shipping cost and customer reach. Keep at least one method selected.</small>
   {priority.map(i=><div className="method" key={i}>
    <label><input type="checkbox" checked={ids.includes(i)} disabled={ids.length===1&&ids.includes(i)}
     onChange={()=>setChosen(ids.includes(i)?ids.filter(n=>n!==i):[...ids,i])}/> @{titles[i]} {i===6?"· Private team Lens":recommended.includes(i)?"· Recommended":""}</label>
    <small>{i===6?"Leo Park · Commerce team":bylines[i]} · v{methodVersions[i]} · {i===6?"Stop rule":tests[i]}</small>
    {i===6?"Check that an owner can stop a rollout when it hurts profit.":methods[i][1]}
   </div>)}
   <button onClick={()=>setChosen(recommended)}>Use recommended Lenses</button>
  </details>}
  <details><summary>Version history · {history.length}</summary>
   {history.map(({text,used},index)=><div className="method" key={index}>
    <small>v{index+1}　{used.map(n=>"@"+titles[n]+" v"+methodVersions[n]).join(" · ")||(index?"Restored":"Original draft")}</small>
    {text}
    {index<history.length-1&&text!==current.text&&<div><button onClick={()=>record(text,used)}>Restore v{index+1}</button></div>}
   </div>)}
  </details>
 </div>
}
