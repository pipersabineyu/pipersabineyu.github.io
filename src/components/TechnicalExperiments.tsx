// Illustrative fixtures for the four product decisions.
const releases = [
  { platform: "iOS", crashes: 48, sessions: 2000 },
  { platform: "Android", crashes: 4, sessions: 2000 },
];

export function Rollout({ step }: { step: number }) {
  const threshold = 1;
  const blocked = releases.filter(row => row.crashes / row.sessions * 100 > threshold);
  return <div className="pm release">
    <small>Release monitor <span>Sample · v4.2</span></small>
    <strong>{blocked.length ? "Pause " + blocked.map(r => r.platform).join(", ") : "Continue rollout"}</strong>
    <p>Stop at {threshold}% crashed sessions.</p>
    {releases.map(({platform, crashes, sessions}) => {
      const rate = crashes / sessions * 100;
      return <div key={platform}>{platform}<span>{rate.toFixed(1)}%</span>
        <div className="meter"><i style={{width: rate / 3 * 100 + "%", background: rate > threshold ? "#ff967a" : "#adf98c"}}/></div>
      </div>;
    })}
    {step ? <p>Keep Android live. Check crash logs on iOS before expanding beyond the pilot.</p> : <button className="inspect">Review release</button>}
  </div>;
}

const cases = [
  ["Duplicate charge", "Refund", "Refund"],
  ["Outside policy", "Review", "Refund"],
  ["Missing receipt", "Review", "Review"],
  ["Order canceled", "Refund", "Refund"],
];

export function Eval({ step }: { step: number }) {
  const fails = cases.filter(([, expected, actual]) => expected !== actual);
  return <div className="pm eval">
    <small>AI support · Sample test set</small>
    <strong>{cases.length - fails.length}/{cases.length} passed</strong>
    {cases.map(([issue, expected, actual]) => <div key={issue} data-fail={expected !== actual}>
      <span>{actual} {expected === actual ? "✓" : "✕"}</span>{issue}
    </div>)}
    {step ? <p>Hold the prompt update. The assistant promised a refund on a case that required human review.</p> : <button className="inspect">Review failure</button>}
  </div>;
}

export function Payments({ step }: { step: number }) {
  const events = ["pay_384", "pay_384"];
  const orders = new Set(events);
  return <div className="pm payments">
    <small>Test checkout · Delivery log</small>
    {events.map((id, i) => <div key={i}>
      <small>12:0{i} · payment.succeeded</small>
      <code>{id}</code> <span>{events.indexOf(id) === i ? "Accepted" : "Retry ignored"}</span>
    </div>)}
    <section>
      <small>Kitchen · #384</small>
      <strong>{orders.size} × Margherita</strong>
    </section>
    {step ? <p>Use the payment ID to catch retries before a second ticket prints.</p> : <button className="inspect">Check kitchen ticket</button>}
  </div>;
}

export function Funnel({ step }: { step: number }) {
  const steps = [["Signed up", 1000], ["Created a board", 840], ["Invited a teammate", 310], ["Both edited", 275]] as const;
  const drops = steps.map(([,count], i) => i ? steps[i-1][1] - count : 0);
  return <div className="pm funnel">
    <small>Sample cohort · First 24 hours</small>
    <strong>Where do teams get stuck?</strong>
    {steps.map(([label, count], i) => <div key={label}>
      <span>{count}</span>{label}
      <i style={{width: count / steps[0][1] * 100 + "%", opacity: i === 2 ? 1 : .45}}/>
    </div>)}
    {step ? <p>{Math.max(...drops)} people created a board but never invited anyone. Test an invite link on the board itself.</p> : <button className="inspect">Find biggest drop</button>}
  </div>;
}

