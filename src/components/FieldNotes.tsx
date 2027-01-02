import type { Scene } from "./Studio";

function Pointer({ tap = false }: {tap?: boolean}) {
  return tap ? <i className="fn-touch"/> : <svg className="fn-pointer" viewBox="0 0 24 28">
    <path d="M2 2L21 16L13 17L17 24L12 26L8 18L2 23Z" strokeLinejoin="round" stroke="white" strokeWidth="2" fill="#161616"/>
  </svg>;
}

function Bar({children}: {children: React.ReactNode}) {
  return <div className="fn-bar"><i/>{children}<span>•••</span></div>;
}

function Mail({step}: Scene) {
  const sent = step >= 2;
  const choosing = step === 4 || step === 5;
  const updated = step >= 6;
  return <div className="mail-laptop">
    <div className="mail-screen">
      <div className="mail-chrome">
        <i/>
        <svg viewBox="0 0 24 18" aria-hidden>
          <path fill="#4285f4" d="M0 3L5 6V18H0Z"/>
          <path fill="#34a853" d="M19 6L24 3V18H19Z"/>
          <path fill="#ea4335" d="M0 0H4L12 6L20 0H24V5L12 13L0 5Z"/>
          <path fill="#fbbc04" d="M24 0V5L19 8.33V.75L20 0Z"/>
        </svg>
        Gmail
        <div className="mail-search">Search mail</div>
        <div className="mail-avatar">P</div>
      </div>
      <div className="mail-inbox" aria-hidden>
        <div className="mail-folders">
          <div>＋　Compose</div>
          {["Inbox", "Starred", "Snoozed", "Sent", "Drafts"].map((label,i)=><div key={label}>{["▣","☆","◷","➤","▤"][i]}　{label}</div>)}
        </div>
        <div className="mail-threads">
          <div>□　 ⌄　　 ↻　　 ⋮</div>
          <div>Primary　　　　　　 Promotions　　　　　 Social</div>
          {["Alex Chen", "Google Drive", "Studio team", "Rachel Lin", "Notion", "Sofia Lee", "Figma", "Calendar", "Amir Khan", "Google Docs", "Design team"].map((name,i)=>
            <div key={name}>□　☆　<span>{name}</span>{["Spring campaign estimate", "Shared with you · Project plan", "Review notes", "Budget approval", "Weekly updates", "Contract draft", "New comment", "Invite", "Checking in", "Proposal", "Friday review"][i]}</div>)}
        </div>
      </div>
      <div className="mail-compose">
      <div className="mail-caption">{sent ? "Sent message" : "New Message"}<span>–　⤢　×</span></div>
      <div className="mail-draft">
        <div className="mail-to">To <span>Alex Chen</span></div>
        <div className="mail-subject">Friday’s pitch</div>
        <div className="mail-message">Hi Alex, here’s the final deck!</div>
        <div className="mail-deck" key={String(updated)}>
          <div className="mail-cover">{updated ? "02" : "01"}</div>
          <div>{updated ? "Pitch – Final.pdf" : "Pitch – Draft.pdf"}
            <div className="mail-source"><svg width="14" viewBox="0 0 30 26"><path fill="#0f9d58" d="M10 0h10L5 26 0 17Z"/><path fill="#4285f4" d="M10 17h20l-5 9H5Z"/><path fill="#fbbc04" d="M10 0h10l10 17H20Z"/></svg>Drive link</div>
          </div>
        </div>
        {sent ? <div className="mail-status">
          {updated ? <div className="mail-success">✓　Alex’s link now opens the final deck.</div> :
            <>Message sent<div className="mail-swap">Replace file{step===3 && <Pointer/>}</div></>}
        </div> : <div className="mail-tools">
          <div className="mail-send">Send<i/>
            {step === 1 && <Pointer/>}
          </div>
          <svg viewBox="0 0 156 22" aria-hidden>
            <path d="M2 16L8 3L14 16M5 11H11M1 20H15M18 9q8-3 6 5v3m0-5q-8 0-6 4t6-1M50 8v7a5 5 0 0 1-10 0V5a3 3 0 0 1 6 0v10a1 1 0 0 1-2 0V6M71 6h-2a5 5 0 0 0 0 10h2m6-10h2a5 5 0 0 0 0-10h-2m-8 5h10"/>
            <circle cx="107" cy="11" r="9"/><path d="M103 13q4 5 8 0m-6-6v2m4-2v2M133 3h19v16h-19zM133 16l6-6 4 4 4-3 5 5"/>
          </svg>
          <svg viewBox="0 0 20 22" aria-hidden><path d="M2 5h16M7 2h6M4 5l1 15h10l1-15M8 9v7m4-7v7"/></svg>
        </div>}
      </div>
      {choosing && <div className="mail-scrim">
        <div className="mail-alert">
          <strong>Replace the sent file</strong>
          Alex will keep the same Drive link.
          <div className="mail-choice"><div className="mail-cover">02</div>Pitch – Final.pdf</div>
          <div className="mail-actions">Cancel<div>Replace{step===5 && <Pointer/>}</div></div>
        </div>
      </div>}
    </div>
    </div>
    <div className="mail-base"/>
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

function Grammar({step}: Scene) {
  const reviewing = step === 3 || step === 4;
  const days = [1, 7, 14, 21, 27, 28];
  const day = days[step - 5];
  const missed = step >= 5 + days.length;
  return <div className="duo-lesson" data-again={missed} data-dancing={!!day}>
    <div className="duo-time">{missed ? "DAY 29 · STREAK BROKEN" : day ? "30-DAY PLEDGE" : "STREAK PLEDGE"}</div>
    <svg className="duo-owl" viewBox="0 0 132 132" aria-hidden>
        <ellipse className="duo-shadow" cx="64" cy="122" rx="45" ry="5" fill="#091b22"/>
        <g className="duo-body">
        <g fill="#ff9900"><rect x="37" y="101" width="18" height="23" rx="9"/><rect x="74" y="101" width="18" height="23" rx="9"/></g>
        <path className="duo-wing" fill="#58bb00" d="M35 57Q9 52 3 86Q2 100 25 85L35 76"/>
        <path className="duo-wing right" fill="#58bb00" d="M94 56q27 3 35 33Q125 104 97 82"/>
        <g fill="#58cc02">
          <path d="M20 15Q22 7 28 11L47 20Q64 17 83 20L103 11Q110 8 110 20V72Q110 114 65 114T20 72Z"/>
          <ellipse cx="65" cy="41" rx="44" ry="24"/>
        </g>
        <ellipse cx="65" cy="58" rx="48" ry="31" fill="#89e219"/>
        {[0,1].map(i=><g key={i} transform={i ? "translate(130 0) scale(-1 1)" : undefined}>
          <rect x="24" y="32" width="39" height="50" rx="19.5" fill="white"/>
          <rect x="39" y="42" width="19" height="29" rx="9.5" fill="#3c3c3c"/>
          <circle cx="41" cy="47" r="5" fill="white"/>
          <path className="duo-lid" fill="#58cc02" d="M21 27H65V50Q31 47 21 36Z"/>
          <path d="M46 91q6 10 13 0m12 0q7 10 13 0" stroke="#89e219" strokeWidth="6" strokeLinecap="round" fill="none"/>
        </g>)}
        <path d="M55 72Q65 94 75 72" fill="#ff9000"/>
        <path d="M53 72Q65 54 77 72Q66 79 53 72" fill="#ffca00"/>
        <path d="M61 68l5-1" stroke="#fff28a" strokeWidth="3.5" strokeLinecap="round"/>
        </g>
      </svg>
    {missed ? <div className="duo-outcome">
      Cinco dólares.
      <div>You missed day 29 of your 30-day pledge. We charged $5 to Visa •••• 4242.</div>
      <div className="duo-check">Learn from my mistake</div>
    </div> : day ? <div className="duo-run">
      <div className="duo-count" key={day}>
        <svg viewBox="0 0 32 38" aria-hidden><path fill="#ff9600" d="M14 1Q27 7 26 19Q30 18 30 13C38 45 -6 43 2 19L8 10L9 18Q17 11 14 1"/><path fill="#ffdf31" d="M17 17C15 24 8 24 10 31C13 39 30 33 17 17"/></svg>
        {day} day{day===1 ? "" : "s"}
      </div>
      <div className="duo-calendar">{Array.from({length:30}, (_,i)=>
        <div key={i} data-done={i<day} style={{transitionDelay: (i%7)*38+"ms"}}>{i<day ? "✓" : i+1}</div>
      )}</div>
    </div> : <>
      <div className="duo-line">I promise to practice for</div>
      <div className="duo-days">{[30,60,90].map(days=>
        <div key={days} data-chosen={days===30 && step>=2}>{days} days{days===30 && step===1 && <Pointer tap/>}</div>
      )}</div>
      <div className="duo-terms">If I miss a day, I’ll pay $5.</div>
      <div className="duo-check" data-disabled={step<2}>Review pledge{step===2 && <Pointer tap/>}</div>
    </>}
    {reviewing && <div className="duo-shade">
      <div className="duo-order">
        <div>30-day pledge</div>
        <div>$0 today. If you miss a day, we’ll charge $5 once and end the pledge.</div>
        <div className="duo-card"><div>VISA</div> Credit card •••• 4242</div>
        <div className="duo-check">I agree · Start pledge{step===4 && <Pointer tap/>}</div>
        <div className="duo-delay">Cancel</div>
      </div>
    </div>}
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
  mail: {view: Mail, times:[1150,2250,1600,950,1550,950,2650]},
  finder: {view: Files, times:[1200,1250,950]},
  sheet: {view: Sheet, times:[1600,1600,950]},
  seat: {view: Seat, times:[2850,1050,1650]},
  grammar: {view: Grammar, times:[1400,1000,1350,2050,1050,720,480,480,480,480,1050]},
  date: {view: DateCard, times:[2150,1750]},
  essay: {view: Typing, times:[1000,850,850,1600]},
  policy: {view: Meal, times:[1450,1300,1900]},
  posture: {view: Posture, times:[1450,2100,900]},
  pods: {view: Pods, times:[1550,1550,1550]},
};
