import type { Scene, Concept } from "./Studio";

const pic = (n: number) => ({
  backgroundImage: "url(/experiments/studio/" + n + ".webp)",
});

function Chat({ step }: Scene) {
  const reading = step >= 6;
  const details = step >= 7;
  const options = step >= 8;
  const patio = step >= 10;
  const booked = step >= 12;
  return (
    <div className="msg-window" data-options={options}>
      <header>
        <div className="msg-lights"><i/><i/><i/></div>
        <div className="msg-friends">{[14,13,24].map(n=><i key={n} style={pic(n)}/>)}</div>
        Dinner club
        <svg viewBox="0 0 24 24" aria-hidden>
          <rect x="2" y="6" width="14" height="12" rx="3"/>
          <path d="M16 10l6-4v12l-6-4Z"/>
        </svg>
      </header>
      <div className="msg-conversation">
        <div className="msg-history">
          <div className="msg-in"><i style={pic(14)}/><div>Dinner at 6?</div></div>
          <div className="msg-in"><i style={pic(13)}/><div>Still at work then</div></div>
          {step >= 1 && <div className="msg-out"><div data-found={reading}>
            <mark>Flour + Water</mark> on <mark>Friday</mark>?
          </div></div>}
          {step >= 2 && <div className="msg-in"><i style={pic(24)}/><div data-found={details}>
            <mark>7 pm</mark> works for all <mark>5 of us</mark>
          </div></div>}
        </div>
      </div>
      {reading && <div className="msg-booking" data-booked={booked}>
        <div className="msg-source">
          <svg viewBox="0 0 20 20" aria-hidden>
            {booked ? <path d="M3 10l5 5 9-10"/> : <path d="M2 3h16v11H9l-5 3v-3H2ZM6 7h8M6 10h5"/>}
          </svg>
          {booked ? "Reservation confirmed" : "From the last 4 messages"}
        </div>
        <b>Flour + Water</b>
        {details && <div className="msg-details">Friday · 7 pm · 5 guests{booked && " · Patio"}</div>}
        {options && !booked && <div className="msg-actions">
          <div>Inside</div>
          <div data-picked={patio}>Patio{patio && " ✓"}{step === 9 && <Click/>}</div>
          {patio && <div>Book & share with group{step === 11 && <Click/>}</div>}
        </div>}
        {booked && <div className="msg-shared">Shared with Dinner club</div>}
      </div>}
      <div className="msg-compose">
        <i data-open={step === 4 || step === 5}>+{step === 3 && <Click/>}</i>
        <div>iMessage</div>
      </div>
      {(step === 4 || step === 5) && <div className="msg-menu">
        <div><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m3 18 5-5 4 3 5-6 5 6"/></svg>Photos</div>
        <div><svg viewBox="0 0 24 24"><path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z"/><circle cx="12" cy="10" r="3"/></svg>Location</div>
        <div data-click={step === 5}><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 8 3 3 5-5"/></svg>Make plans{step === 5 && <Click/>}</div>
      </div>}
    </div>
  );
}

function Click() {
  return (
    <svg className="msg-click" viewBox="0 0 24 28" aria-hidden>
      <path d="M2 2L21 16L13 17L17 24L12 26L8 18L2 23Z" strokeLinejoin="round" stroke="white" strokeWidth="2" fill="#181818"/>
    </svg>
  );
}

function Dining({ step }: Scene) {
  const dish = step >= 3 ? 0 : 1;
  const foods = ["Basil farfalle", "Garden bowl", "Margherita"];
  return (
    <>
      <div className="ex-seats">
        {["Jo · Vegetarian", "Kit · $40 total"].map((name, i) => (
          <span data-ui="" key={name} data-selected={step > i}>
            {step > i ? "✓ " : "Join · "}
            {name}
          </span>
        ))}
      </div>
      {step >= 2 ? (
        <>
          <div className="ex-plates">
            {foods.map((name, i) => (
              <span
                data-ui=""
                key={name}
                aria-label={name}
                data-selected={i === dish}
                style={pic([9, 12, 11][i])}
              />
            ))}
          </div>
          <b>{foods[dish]}</b>For two · ${[32, 28, 36][dish]}
          <span data-ui="" className="ex-primary">
            {step === 2
              ? "Jo · Pick a dish"
              : step === 3
                ? "Jo picked this · Waiting for Kit"
                : "Both agreed · Added to cart"}
          </span>
        </>
      ) : (
        <b>
          Choose together
          <br />
          within both limits
        </b>
      )}
    </>
  );
}

export function Moments(props: Scene & { id: Concept }) {
  const { step: s, id } = props;
  switch (id) {
    case "chat":
      return <Chat {...props} />;
    case "table":
      return <Dining {...props} />;
    case "city":
      return (
        <>
          <div className="ex-tokyo" style={pic(7)}>
            <div key={String(s>=2)}><b>{s>=2 ? "Shinjuku" : "新宿"}</b>　↑</div>
            <div key={"food"+(s>=3)}>{s>=3 ? "Ramen" : "ラーメン"}<br/>¥850</div>
            <div key={"rail"+(s>=4)}>M　{s>=4 ? "Metro · Exit 3" : "地下鉄 · 出口 3"}　→</div>
          </div>
          <div className="live-glasses" aria-hidden>
            <div/><i/><div/>
          </div>
          <span data-ui="" className="ex-object-action">
            <svg viewBox="0 0 36 20" aria-hidden><path d="M2 4q6-3 13 0v6a6 6 0 0 1-13 0Zm19 0q6-3 13 0v6a6 6 0 0 1-13 0ZM15 7q3-3 6 0"/></svg>
            {s ? "On device · Japanese → English" : "Hold gaze to translate"}
          </span>
        </>
      );
    case "gate":
      return (
        <>
          <small>SFO　·　UA 873　·　G6</small>
          <b key={s}>{s === 3 ? "Leave at 10:18" : s ? "Leave at 10:28" : "Flight at 12:40"}</b>
          <div className="ex-route">
            {["Traffic", "Bag drop", "Security", "Walk to G6", "Extra time", "Boarding"].map(
              (n, i) => (
                <div key={n} style={{ transitionDelay: i * 100 + "ms" }}>
                  <i />
                  {n}
                  <em>{[s===3?"48 min":"38 min", "12 min", "24 min", "8 min", "10 min", "12:00"][i]}</em>
                </div>
              ),
            )}
          </div>
          <span data-ui="" className="ex-primary">
            {s === 3 ? "Traffic delay · Alert moved up 10 min" : s===2 ? "Alert on · Adjusts for traffic" : "Set a live departure alert"}
          </span>
        </>
      );
    case "mix":
      return (
        <>
          <small>You + June</small>
          <div className="ex-vinyl">
            <i />
            <i />
          </div>
          <b key={s}>{s < 2 ? "Compare our plays?" : "Both on repeat"}</b>
          {s < 2 ? (
            <span data-ui="" className="ex-primary">
              {s ? "June · Share top tracks" : "Invite June · Top tracks only"}
            </span>
          ) : (
            <>
              <div className="ex-track">
                01　Velvet Taxi <em>Both · 87 plays</em>
              </div>
              <div className="ex-track">
                02　Dust Club <em>You · Disco</em>
              </div>
              <div className="ex-track">
                03　Moth Lake <em>June · Folk</em>
              </div>
              <span data-ui="" className="ex-primary">
                {s === 3 ? "Saved to your library ✓" : "Save our playlist"}
              </span>
            </>
          )}
        </>
      );
    case "dish":
      return (
        <>
          <div className="ex-plate-photo" style={pic(10)} />
          <div className="ex-viewfinder" />
          <span data-ui="" className="ex-object-action">
            {
              [
                "Oliva · Scan a dish",
                "Matching Oliva’s menu…",
                "Add truffle tagliatelle · $18",
                "Truffle tagliatelle added ✓",
              ][s]
            }
          </span>
        </>
      );
    case "call":
      return (
        <>
          <small>●　45:00　 Launch sync</small>
          <div className="ex-faces">
            {[13, 14, 24, 15].map((n) => (
              <i key={n} style={pic(n)} />
            ))}
          </div>
          {!s ? (
            <div className="ex-transcript">
              “Friday, beta users only.”
              <br />
              “Same price. Who’s on support?”
            </div>
          ) : (
            <div className="ex-email">
              <small>To　 Product team</small>
              <b>45 minutes in 4 lines</b>
              <div>✓　Ship Friday</div>
              <div>✓　Invite beta users first</div>
              <div>✓　Keep pricing unchanged</div>
              <div>?　Who’s on support?</div>
            </div>
          )}
          <span data-ui="" className="ex-primary">
            {!s
              ? "Turn transcript into email"
              : s === 3
                ? "Draft saved · Nothing sent"
                : "Save draft"}
          </span>
        </>
      );
    case "road":
      return (
        <>
          <b>Desktop first?</b>
          <div className="ex-fact">
            Most trials start on desktop.<small>Trials · January · 72% desktop</small>
          </div>
          <div className="ex-study" key={s ? 1 : 0}>
            {s ? "June · Desktop fell to 32%" : "Desktop share of new trials"}
          </div>
          <div className="ex-bars">
            {[72, s ? 32 : 72].map((n, i) => (
              <i key={i} style={{ width: n + "%" }} />
            ))}
          </div>
          <small>{s ? "ASSUMPTION AT RISK" : "LINKED DECISIONS"}</small>
          {["Desktop onboarding", "Defer mobile signup", "Update billing"].map(
            (name, i) => (
              <div className="ex-bet" key={name}>
                {name}
                <em>
                  {s >= 2 && i < 2
                    ? s === 3
                      ? "Queued"
                      : "Review"
                    : "On track"}
                </em>
              </div>
            ),
          )}
          <span data-ui="" className="ex-primary">
            {s < 2
              ? "Check dependencies"
              : s === 3
                ? "Added to planning ✓"
                : "Flag both for review"}
          </span>
        </>
      );
  }
}
