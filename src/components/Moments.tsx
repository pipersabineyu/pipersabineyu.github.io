import type { Scene, Concept } from "./Studio";

const pic = (n: number) => ({
  backgroundImage: "url(/experiments/studio/" + n + ".webp)",
});

function Chat({ step }: Scene) {
  const plan = step >= 4;
  return (
    <>
      <small>DINNER CLUB　 /　 5</small>
      <div className="ex-thread" data-plan={plan}>
        {[
          "Sushi at 6?",
          "Can’t do 6. Pizza?",
          "Flour + Water, Friday?",
          "7 works for all five!",
          "Outside or inside?",
        ].map(
          (s, i) =>
            i <= step && (
              <div key={s}>
                <i style={pic([13, 14, 15, 24, 13][i])} />
                {s}
              </div>
            ),
        )}
      </div>
      <div className="ex-plan">
        <b>Flour + Water</b>Friday · 7 pm · 5 people
        <small>Seating still open · Inside or outside?</small>
      </div>
      {!plan && (
        <span data-ui="" className="ex-primary">
          Pull out the plan
        </span>
      )}
    </>
  );
}

function Dining({ step }: Scene) {
  const dish = step >= 3 ? 0 : 1;
  const foods = ["Basil farfalle", "Garden bowl", "Margherita"];
  return (
    <>
      <small>TABLE 08　/　2040</small>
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
              ? "Jo · Pick dish"
              : step === 3
                ? "Jo picked this · Waiting for Kit"
                : "Both agreed ✓"}
          </span>
        </>
      ) : (
        <b>
          Share preferences
          <br />
          to set the table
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
            <div key={s}>
              <b>{s ? "Shinjuku" : "新宿"}</b>　↑
            </div>
            <div key={"food" + s}>
              {s ? "Ramen" : "ラーメン"} <br />
              ¥850
            </div>
            <div key={"rail" + s}>
              M　{s ? "Metro · Exit 3" : "地下鉄 · 出口 3"}　→
            </div>
          </div>
          <small>◉　TOKYO　 /　 2040</small>
          <span data-ui="" className="ex-object-action">
            {s ? "English　 /　 Translated" : "日本語　 /　 Original"}
          </span>
        </>
      );
    case "gate":
      return (
        <>
          <small>SFO　 /　 UA 873　　 G6</small>
          <b key={s}>{s ? "Leave in 18 min" : "Flight at 12:40"}</b>
          <div className="ex-route">
            {["Traffic", "Bag drop", "Security", "Walk to G6", "Boarding"].map(
              (n, i) => (
                <div key={n} style={{ transitionDelay: i * 100 + "ms" }}>
                  <i />
                  {n}
                  <em>{["38 min", "12 min", "24 min", "8 min", "12:00"][i]}</em>
                </div>
              ),
            )}
          </div>
          <span data-ui="" className="ex-primary">
            {s === 3 ? "Reminder set · 10:38" : "Remind me at 10:38"}
          </span>
        </>
      );
    case "mix":
      return (
        <>
          <small>BLEND　/　 YOU + JUNE</small>
          <div className="ex-vinyl">
            <i />
            <i />
          </div>
          <b key={s}>{s < 2 ? "Compare our plays?" : "Both on repeat"}</b>
          {s < 2 ? (
            <span data-ui="" className="ex-primary">
              {s ? "June · Join blend" : "You · Share history"}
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
                {s === 3 ? "Saved to both libraries ✓" : "Save our playlist"}
              </span>
            </>
          )}
        </>
      );
    case "dish":
      return (
        <>
          <div className="ex-plate-photo" style={pic(10)} />
          <small>OLIVA　/　 TABLE 12</small>
          <div className="ex-viewfinder" />
          <span data-ui="" className="ex-object-action">
            {
              [
                "Camera access allowed",
                "Matching Oliva’s menu…",
                "Truffle tagliatelle　·　$18",
                "Truffle tagliatelle added ✓",
              ][s]
            }
          </span>
        </>
      );
    case "call":
      return (
        <>
          <small>●　45:00　 /　 Launch sync</small>
          <div className="ex-faces">
            {[13, 14, 24, 15].map((n) => (
              <i key={n} style={pic(n)} />
            ))}
          </div>
          {!s ? (
            <div className="ex-transcript">
              “Can everyone see my screen?”
              <br />
              “You’re still on mute, Dan.”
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
                ? "Next week’s sync canceled ✓"
                : "Save draft"}
          </span>
        </>
      );
    case "road":
      return (
        <>
          <small>PLANNING　 /　 Q3</small>
          <b>Desktop first?</b>
          <div className="ex-fact">
            Most trials start on desktop.<small>January · 72% desktop</small>
          </div>
          <div className="ex-study" key={s ? 1 : 0}>
            {s ? "June · 68% now start on mobile" : "January · Desktop leads"}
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
