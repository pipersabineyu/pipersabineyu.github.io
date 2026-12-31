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
export function Review(){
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
 {[<Library key="a"/>,<Panel key="b"/>,<Review key="c"/>][mode]}</>
}

export function Flows(){
 const [index,go]=useState(0),[paused,pause]=useState(false)
 return <><div className="row modes">{["Apply","Compare","Revise","Discover"].map((s,j)=><button key={s} aria-pressed={index===j} onClick={()=>go(j)}>{s}</button>)}</div>
 {index===3?<Library/>:<div className={"sequence"+(paused?" still":"")} key={index}>
 <div className="bar"><span>Holiday launch strategy</span><button onClick={()=>pause(!paused)}>{paused?"Show motion":"Pause"}</button></div>
 <div className={index===2?"scene revise":"scene"}><div className="selecting">{index===0?<Badge i={2}/>:index===1?<><Badge i={0}/> + <Badge i={1}/></>:"✓ Accept test"}<span aria-hidden="true">➤</span></div>
 <h3>{index===2?<><del>{lines[0]}</del><ins>{revision}</ins></>:<mark>{lines[index===0?1:0]}</mark>}</h3>
 <div className="response">{index===0?<><Badge i={2}/> Ad spend doubled too. Would sales have risen without free shipping?</>:index===1?<><div><Badge i={0}/> Launch to win repeat customers.</div><div><Badge i={1}/> Wait. Profit fell despite higher sales.</div></>:<>An extra $23 could cover delivery. Compare profit per visitor against a control before expanding.</>}</div></div>
 </div>}</>
}
