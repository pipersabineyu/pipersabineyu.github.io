import Image from "next/image";

type Frame = { step: number };

const items = [
  ["Cheeseburger", "cheeseburger", "$5.50"],
  ["Medium fries", "fries", "$4.50"],
  ["Diet Coke", "diet-coke", "$4.50"],
];

export function Fries({ step }: Frame) {
  const tip = [0, 15, 20, 25, 25][step];
  const sent = step === 4;
  return <div className="dash">
    <header><svg viewBox="0 0 44 26" aria-hidden="true"><path fill="currentColor" d="M1 2Q0 0 3 0H30C48 0 48 26 30 26H17L9 18H30C37 18 37 8 30 8H7Z"/></svg> DOORDASH</header>
    <strong>Your order</strong>
    {items.map(([name, photo, price], i) => <div className="food" key={name}>
      <Image alt="" src={`/experiments/${photo}.png`} width={96} height={96}
        style={{clipPath: i === 0 ? `inset(25% ${tip ? 11+tip*.74 : 0}% 0 0)` :
          i === 2 ? `inset(0 0 ${tip ? 10+tip*.8 : 0}% 0)` : undefined}}/>
      <div>{name}<small>1 ×</small></div>{price}
    </div>)}
    <b>Add a Dasher tip</b>
    <div className="tips">{[15,20,25].map(amount => <div key={amount} data-selected={tip===amount}>{amount}%</div>)}</div>
    <div className="dasher">
      <b>{sent ? "Sam’s share" : "Your Dasher gets"}</b>
      {tip > 0 && <div className="portions">
        {items.map(([name,photo],i) => <div key={name}>
          {i === 1 ? <div className="loose-fries">
            {Array.from({ length: tip / 5 }, (_, j) => <i key={j}/>)}
          </div> : <Image alt="" src={`/experiments/${photo}.png`} width={90} height={90}
            style={{clipPath: i === 0 ? `inset(25% 0 0 ${89-tip*.74}%)` : `inset(${90-tip*.8}% 0 0)`}}/>}
          {[tip+"% burger", tip/5+" fries",tip*5+" mL"][i]}
        </div>)}
      </div>}
    </div>
    <div className="place">{sent ? "Order placed ✓" : "Place order"} <span>$14.50</span></div>
  </div>;
}

export function Salary({ step }: Frame) {
  const show = step > 0;
  return <div className="slack">
    <div className="thread"><b># general</b><p>Olive Park</p>No budget for raises this year.<p>Jules</p>So excited to start my internship!</div>
    <div className="workspace"><b>Acme Inc. ⌄</b><span>✎</span></div>
    <div className="slack-body">
      <header className="raise"><b>Olive · HR</b><br/>“No budget for raises.”</header>
      <p>▾　Direct messages</p>
      {["Olive Park", "Max Chen", "Jules · Intern", "You"].map((name,i) =>
        <div key={name} className="teammate"><i>{i===3?"Y":""}</i>{name}{show && <span>{["$168k","$182k","$96k","$92k"][i]}</span>}</div>)}
      <button aria-pressed={show}>{show ? "Salaries visible" : "Show salaries"}</button>
      {step === 2 && <aside role="status"><b>You → Olive</b><br/>Is the internship still open?</aside>}
    </div>
  </div>;
}

const guests = [
  { name: "Mia", time: "Focus block", fee: 15 },
  { name: "Leo", time: "Only break today", fee: 30 },
  { name: "Sam", time: "6 am in LA", fee: 60 },
];

export function Meeting({ step }: Frame) {
  const emailed = step === 4;
  const current = guests[step-1];
  const total = guests.slice(0, step).reduce((sum, guest) => sum + guest.fee, 0);
  return <div className="calendar">
    <header><i>31</i>Calendar</header>
    <div className="cal-date">MON <b>14</b></div>
    <div className="cal-event"><small>9 AM</small><div>Weekly sync<br/>9:00 – 9:30am</div></div>
    <section>
      <strong>Weekly sync</strong>
      Mondays · 9:00 – 9:30 am ET
      <div className="cal-guests">
        {guests.slice(0,step).map(({name}) => <i key={name}>{name[0]}</i>)}
        <div className="cal-add">{step<3 ? "+ Add "+guests[step].name : "3 guests"}</div>
      </div>
      <div className="cal-bill" key={step}>
        <div>{emailed ? "Email sent" : current ? current.name+" · "+current.time : "Guests charge for their time"}</div>
        <b>{emailed ? "$105 saved" : "$"+total+" / week"}</b>
      </div>
      <div className="cal-action">{emailed ? "Sam went back to sleep." : "Send an email instead"}</div>
    </section>
  </div>;
}

// Keep the typing cadence on the gallery clock so scrolling away pauses the draft.
const draft = [
  ...Array.from({ length: 55 }, (_, i) => 3 + i),
  ...Array.from({ length: 49 }, (_, i) => 56 - i),
  ...Array.from({ length: 86 }, (_, i) => 9 + i),
];

export const receiptTimes = [
  1250, 950,
  ...draft.map((dots, i) => {
    if (dots === 57 || dots === 94) return 580;
    if (dots === 8 && draft[i - 1] === 9) return 460;
    if (dots < draft[i - 1]) return 19;
    if (i === 0) return 320;
    return dots % 17 === 0 ? 126 : [37, 45, 30, 34, 42][i % 5];
  }),
  620, // Clear the whole draft and let the silence sit before the reply.
];

export function Receipt({ step }: Frame) {
  const cleared = step === receiptTimes.length - 1;
  const dots = draft[step - 2 - (cleared ? 1 : 0)];
  return <div className="receipt">
    <header>Alex</header>
    <div className="compose">{step ? "iMessage" : "I’m sorry about last night"}{!step && <i className="send">↑</i>}</div>
    {step > 0 && <>
      <small>Today 9:41 PM</small>
      <div className="outgoing">I’m sorry about last night</div>
      <p>Read 9:41 PM</p>
      {dots && <div className="alex-reply" data-cleared={cleared}
        style={{width: (8 + Math.min(dots, 12) * 4.6 - 1.6) + "cqw",
          height: (6 + Math.ceil(dots / 12) * 4.6 - 1.6) + "cqw"}}>
        {Array.from({length: dots}, (_, i) => <i key={i}/>)}
      </div>}
      {step === receiptTimes.length && <div className="alex-reply alex-sent">k</div>}
    </>}
  </div>;
}

export function Like({ step }: Frame) {
  const liked = step === 2;
  return <div className="toast">
    <div><i/>olivemakes <span>•••</span></div>
    <button aria-pressed={liked} aria-label={liked?"Undo like":"Like photo"}>
      {liked && <><strong>♥</strong><b>You liked a post from 2020.<br/><span className="take-back">Undo before they see it</span></b></>}
      {step === 3 && <b>Like removed. They saw it.</b>}
    </button>
    <p>{liked ? "❤️  198 likes" : "♡  197 likes"} <span>June 2020</span></p>
    <p>olivemakes　<span>Quarantine brunch</span></p>
  </div>;
}

export function Jobs({ step }: Frame) {
  const hide = step > 0;
  return <div className="jobs">
    <strong key={String(hide)}>{hide ? "1 open role" : "342 open roles"}</strong>
    <button role="switch" aria-checked={hide}>Hide ghost jobs <i/></button>
    {["Product Designer", "Product Manager", "Design Intern"].map((job,i) =>
      <p key={job} hidden={hide && i!==0}>{job}<small>{i ? "Reposted 18 times · 0 hires" : "Interviewing this week"}</small></p>)}
    {hide && <aside>The other 341 are collecting résumés.</aside>}
  </div>;
}

export function Calculator({ step }: Frame) {
  const solved = step % 2 === 1;
  return <div className="math">
    <small>{step < 2 ? "Yesterday" : "Today"}</small><strong>{solved ? "16" : "8 × 2"}</strong>
    <div><button>AC</button><button>=</button></div>
    {step === 3 && <aside>Still 16.<br/>Find a tutor?</aside>}
  </div>;
}
