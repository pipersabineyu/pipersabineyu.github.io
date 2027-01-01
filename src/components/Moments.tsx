import { useState } from "react";
import type { Scene, Concept } from "./Studio";

const pic = (n: number) => ({
  backgroundImage: "url(/experiments/studio/" + n + ".webp)",
});

function Chat({ step, go }: Scene) {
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
        <small>
          {step === 4
            ? "Open vote · Inside or out?"
            : "Your vote · " + (step === 5 ? "Inside" : "Outside")}
        </small>
        <button onClick={() => go(5)}>Inside</button>
        <button onClick={() => go(6)}>Outside</button>
      </div>
      {!plan && (
        <button className="ex-primary" onClick={() => go(4)}>
          Pull out the plan
        </button>
      )}
    </>
  );
}

function Dining({ step, go }: Scene) {
  const [dish, choose] = useState(0);
  const foods = ["Basil farfalle", "Garden bowl", "Margherita"];
  return (
    <>
      <small>TABLE 08　/　2040</small>
      <div className="ex-seats">
        {["Jo · Vegetarian", "Kit · $40 total"].map((name, i) => (
          <button
            key={name}
            disabled={i === 1 && step === 0}
            aria-pressed={step > i}
            onClick={() => go(step > i ? i : i + 1)}
          >
            {step > i ? "✓ " : "Join · "}
            {name}
          </button>
        ))}
      </div>
      {step >= 2 ? (
        <>
          <div className="ex-plates">
            {foods.map((name, i) => (
              <button
                key={name}
                aria-label={name}
                aria-pressed={i === dish}
                style={pic([9, 12, 11][i])}
                onClick={() => {
                  choose(i);
                  go(2);
                }}
              />
            ))}
          </div>
          <b>{foods[dish]}</b>For two · ${[32, 28, 36][dish]}
          <button
            className="ex-primary"
            onClick={() => go(step === 4 ? 2 : step + 1)}
          >
            {step === 2
              ? "Jo · Pick dish"
              : step === 3
                ? "Jo picked this · Kit, agree?"
                : "Both agreed ✓"}
          </button>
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
  const { step: s, go, id } = props;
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
          <button className="ex-object-action" onClick={() => go(+!s)}>
            {s ? "English　 /　 Show original" : "日本語　 /　 Translate"}
          </button>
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
          <button className="ex-primary" onClick={() => go(3)}>
            {s === 3 ? "Reminder set · 10:38" : "Remind me at 10:38"}
          </button>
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
            <button className="ex-primary" onClick={() => go(s + 1)}>
              {s ? "June · Join blend" : "You · Share history"}
            </button>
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
              <button className="ex-primary" onClick={() => go(3)}>
                {s === 3 ? "Saved to both libraries ✓" : "Save our playlist"}
              </button>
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
          <button
            className="ex-object-action"
            onClick={() => go(s === 0 ? 2 : 3)}
          >
            {
              [
                "Allow camera to match dish",
                "Matching Oliva’s menu…",
                "Truffle tagliatelle　·　Add $18",
                "Added to your order ✓",
              ][s]
            }
          </button>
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
              “Friday works. Beta list first?”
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
          <button className="ex-primary" onClick={() => go(s ? 3 : 2)}>
            {!s
              ? "Turn transcript into email"
              : s === 3
                ? "Copied to drafts ✓"
                : "Save draft"}
          </button>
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
          <button className="ex-primary" onClick={() => go(s < 2 ? 2 : 3)}>
            {s < 2
              ? "Check dependencies"
              : s === 3
                ? "Added to planning ✓"
                : "Flag both for review"}
          </button>
        </>
      );
  }
}
