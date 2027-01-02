import type { Scene } from "./Studio";

function Pointer({ tap = false }: {tap?: boolean}) {
  return tap ? <i className="fn-touch"/> : <svg className="fn-pointer" viewBox="0 0 24 28">
    <path d="M2 2L21 16L13 17L17 24L12 26L8 18L2 23Z" strokeLinejoin="round" stroke="white" strokeWidth="2" fill="#161616"/>
  </svg>;
}

function Bar({children}: {children: React.ReactNode}) {
  return <div className="fn-bar"><i/>{children}<span>•••</span></div>;
}

function Mail({step:s}: Scene) {
  return <div className="fn-window fn-mail">
    <div className="fn-bar">New Message<span>–　⤢　×</span></div>
    <div className="fn-mail-row">To　<span>Alex Chen　×</span>　External</div>
    <div className="fn-mail-row">Spring campaign budget</div>
    <div className="fn-letter">Hi Alex,<br/>Here’s the breakdown we discussed.</div>
    <div className="fn-file"><i/>Budget{s >= 3 && " (client)"}.xlsx <span>×</span></div>
    {s > 0 && <div key={s>=3?1:0} className="fn-warning" data-fixed={s>=3}>
      <strong>{s>=3 ? "✓ Client copy attached" : "Hidden tab in this attachment"}</strong>
      {s>=3 ? "Internal rates removed. Original saved." : "Alex could unhide “Internal rates”."}
      {s<3 && <div>Attach a copy without it{s===2 && <Pointer/>}</div>}
    </div>}
    <div className="fn-tools"><div>Send　│⌄{!s && <Pointer/>}</div>
    <u>A</u><svg viewBox="0 0 72 22"><path d="M13 6v9a5 5 0 0 1-10 0V5a3 3 0 0 1 6 0v10a1 1 0 0 1-2 0V6M31 6h-2a5 5 0 0 0 0 10h2m6-10h2a5 5 0 0 1 0 10h-2m-8-5h10"/><circle cx="61" cy="11" r="9"/><path d="M57 13q4 5 8 0m-6-6v2m4-2v2"/></svg>⋮</div>
  </div>;
}

function Files({step:s}: Scene) {
  return <div className="fn-window fn-files"><Bar>Downloads</Bar>
    <div className="fn-list">{["Lake.jpg","Lake (1).jpg","Lake edit.jpg"].map((f,i)=>
      <div key={f} data-hidden={s===3 && i===1}><i style={{backgroundImage:"url(/experiments/studio/19.webp)"}}/>{f}<span>{i===2?"4.9":"5.2"} MB</span></div>)}</div>
    <div className="fn-inspect"><strong>{s===3?"Moved 1 copy to Trash":s?"Two identical files":"Checking for duplicates…"}</strong>
    {s===3?"Original and edit kept.":s?"Contents match byte for byte.":"Comparing file contents"}
    <div>{s===3?"Undo":s?"Trash duplicate":"Checking…"}{s===2 && <Pointer/>}</div></div>
  </div>;
}

function Sheet({step:s}: Scene) {
  return <div className="fn-window fn-sheet"><Bar>April expenses</Bar>
    <div className="fn-formula">C6　⌄　　 <i>fx</i>　{s===3?"=SUM(C2:C3,C5)":"=SUM(C2:C5)"}</div>
    <div className="fn-grid">{[["","A","B","C"],["1","Vendor","Invoice","Cost"],["2","Paper Co.","310","$120"],["3","Lyft","092","$42"],["4","Paper Co.","310","$120"],["5","Figma","485","$80"],["6","Total","",s===3?"$242":"$362"]].map(([id,...row])=>
      <div key={id} data-hit={s>0 && (id==="4" || (s<3 && id==="2"))}><span>{id}</span>{row.map((cell,i)=><span key={i}>{cell}</span>)}</div>)}</div>
    <div className="fn-inspect"><strong>{s===0?"Check for duplicate invoices":s===3?"$120 excluded from total":"Invoice 310 appears twice"}</strong>
      {s>0 && (s===3?"Row 4 kept for your records.":"Same vendor, invoice and cost.")}
      {s!==3 && <div>{s?"Exclude row 4":"Check sheet"}{s!==1 && <Pointer/>}</div>}
    </div>
  </div>;
}

function Seat({step:s}: Scene) {
  return <div className="fn-window fn-seat">
    <div className="fn-air">UNITED <span>UA 218　 SFO → JFK</span></div>
    <div className="fn-cabin">
      {["12A","12B","12C"].map((seat,i)=><div key={seat} data-you={i===(s===3?0:1)}>{seat}<span>{i===2?"Aisle":i?"Middle":"Window"}</span></div>)}
    </div>
    <div className="fn-trade" key={s===3?1:0}>
      <strong>{s===3?"Swap confirmed":"Stuck in the middle?"}</strong>
      {s===3?"Jamie accepted 12B and both vouchers. Your boarding pass is updated.":"Give Jamie 12B and two drink vouchers. You get 12A by the window."}
      <div>{["Offer swap to Jamie","Offer swap to Jamie","Waiting for Jamie…","Your new seat · 12A"][s]}{s===1 && <Pointer tap/>}</div>
    </div>
  </div>;
}

function Grammar({step:s}: Scene) {
  return <div className="fn-phone fn-grammar">
    <div className="fn-progress">×<i/> ♥ 1</div>
    <strong>Translate this sentence</strong>
    <div className="fn-french">Je suis fatigué.</div>
    <div className="fn-answer">I am tired{s>0 && <span> of this app</span>}</div>
    <div className="fn-check" data-wrong={s>=2}>{s>=2?"Extra words detected":"Check"}{s===1 && <Pointer tap/>}</div>
    {s>=3 && <div className="fn-wallet"><span>Wallet　 ·　 now</span><strong>Duolingo　 −$3.00</strong>$1 per unnecessary word.</div>}
  </div>;
}

function DateCard({step:s}: Scene) {
  return <div className="fn-phone fn-date"><div className="fn-contact">‹　 <i/> Max <span>•••</span></div>
    <div className="fn-prompt">My greatest strength<strong>Emotional intelligence.</strong></div>
    <div className="fn-speech">I had a really hard day</div>
    {s>0 && <div className="fn-reply">Have you tried waking up at 5?</div>}
    {s>=2 && <div className="fn-score">Emotional intelligence <strong>Self-reported</strong></div>}
  </div>;
}

function Typing({step:s}:Scene) {
  return <div className="fn-phone fn-typing"><div className="fn-contact">‹ <i/> Jules <span>•••</span></div>
    <div className="fn-speech">quick question?</div>
    {s<4?<div className="fn-dots" style={{width:[14,38,57,57][s]+"cqw",height:[6,14,27,45][s]+"cqw"}}/>:<div className="fn-reply">call me</div>}
    <div className="fn-input">＋　<span>iMessage</span></div>
  </div>;
}

function Meal({step:s}:Scene) {
  return <div className="fn-phone fn-meal">
    <div className="fn-food"/>
    <strong>Double cheeseburger</strong>
    <div className="fn-option">Make it a combo<span>{s?"✓":"+"}{!s && <Pointer tap/>}</span></div>
    <div className="fn-cost">Burger{ s>0 && ", fries & soda"}<span>{s?"$14.50":"$10.00"}</span></div>
    {s>=2 && <div className="fn-policy"><strong>Health plan linked</strong>Adding fries raises your premium by $6 a month.</div>}
    <div className="fn-cart">{s>=3?"Remove fries":"Add to cart"} · {s>=3?"Save $72/yr":s?"$14.50":"$10.00"}</div>
  </div>;
}

function Posture({step:s}:Scene) {
  return <div className="fn-phone fn-posture"><div className="fn-feed" data-pause={s===1 || s===2}/>
    <div>Following　 <u>For You</u></div>
    <span>♥ <br/>42K<br/><br/>●<br/>513</span>
    <div className="fn-sub">@weekendaway<br/>day two in the alps</div>
    {s>0 && <div className="fn-back"><svg viewBox="0 0 50 45"><g style={{transform:"rotate("+(s===1?38:0)+"deg)"}}><circle cx="25" cy="10" r="6"/><path d="M25 40V21"/></g></svg>
      <strong>{s===3?"Scroll restored":"Straighten up to scroll"}</strong>
      {s===3?"See you in 30 seconds.":"You’re in shrimp mode again."}</div>}
  </div>;
}

function Pods({step:s}:Scene) {
  return <div className="fn-phone fn-pods">
    <div className="fn-controls">{["M5 7h14v12H5z M8 7l2-3h4l2 3 M15 13a3 3 0 1 1-6 0 3 3 0 1 1 6 0","M3 5h18v14H3z M3 9h18 M6 13h5","M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 6v6l3 2","M4 5h12v4H8v7H4z M8 9h12v10H8z"].map(d=><i key={d}><svg viewBox="0 0 24 24"><path d={d}/></svg></i>)}</div>
    <div className="fn-pair"><strong>Sam’s AirPods</strong>
      <div className="fn-buds"><i/><i/></div>
      <div className="fn-charge"><i/>100%</div>
      <div key={s} className="fn-clean">{["Ready to share audio","Checking earbuds…","Last cleaned 418 days ago","Last cleaned 418 days ago"][s]}</div>
      <div className="fn-share">{s>=3?"Use speaker instead":"Share Audio"}{s===0 && <Pointer tap/>}</div>
    </div>
  </div>;
}

export const notes = {
  mail: {view: Mail, times:[2250,1900,950]},
  finder: {view: Files, times:[1200,1250,950]},
  sheet: {view: Sheet, times:[1600,1600,950]},
  seat: {view: Seat, times:[2850,1050,1650]},
  grammar: {view: Grammar, times:[1250,1650,1200]},
  date: {view: DateCard, times:[2150,1750]},
  essay: {view: Typing, times:[1000,850,850,1600]},
  policy: {view: Meal, times:[1450,1300,1900]},
  posture: {view: Posture, times:[1450,2100,900]},
  pods: {view: Pods, times:[1550,1550,1550]},
};
