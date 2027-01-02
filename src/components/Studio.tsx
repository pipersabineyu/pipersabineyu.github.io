import { useEffect, useRef, useState } from "react";
import { Moments } from "./Moments";
import { Pickup } from "./Pickup";
import { notes } from "./FieldNotes";

const edits = [
  {
    name: "Nostalgic",
    order: [18, 19, 16, 20],
    ms: 1750,
    lines: ["That summer", "Our little lake", "The cabin", "One last sunset"],
  },
  {
    name: "Adventurous",
    order: [20, 18, 17, 21, 19],
    ms: 850,
    lines: ["5 AM", "On the road", "Up we go", "Over the pass", "Made it!"],
  },
  {
    name: "Reflective",
    order: [21, 16, 19],
    ms: 2400,
    lines: ["A little distance", "A quiet morning", "Room to breathe"],
  },
];
const cutDuration = edits.reduce((sum, edit) => sum + edit.order.length * edit.ms, 0);
const durations = {
  pickup: [1700, 2700, 2700, 2300],
  travel: [950, 900, 900, 2400],
  undo: [900, 1100, 2000, 2300],
  shop: [900, 950, 980],
  lens: [1400, 2400, 2600],
  edit: [1250, cutDuration],
  door: [1150, 1500, 950],
  hush: [1550, 800],
  chat: [850, 1050, 1150, 650, 1150, 650, 1050, 1150, 1450, 650, 1450, 650],
  mix: [800, 950, 2200],
  gate: [1350, 1900, 2200],
  city: [1700, 850, 750, 800],
  dish: [1150, 950, 1850],
  table: [850, 850, 1200, 1750],
  call: [1900, 950, 2000],
  road: [1450, 1150, 2100],
};
export type Concept = keyof typeof durations | keyof typeof notes;
export type Scene = {
  step: number;
  active: boolean;
};
const photo = (id: number | string) => `url(/experiments/studio/${id}.webp)`;

export function Studio({ id, title }: { id: Concept; title: string }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, show] = useState(false);
  const [ready, mount] = useState(false);
  const [reduce, reduceMotion] = useState(false);
  const [take, replay] = useState(0);
  const [frame, set] = useState(0);
  const note = id in notes ? notes[id as keyof typeof notes] : undefined;
  const times = note?.times ?? durations[id as keyof typeof durations];
  const Note = note?.view;
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const sync = () => {
      show(onScreen && !document.hidden);
      reduceMotion(motion.matches);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.intersectionRatio >= 0.28;
        if (entry.isIntersecting) mount(true);
        sync();
      },
      { threshold: [0, 0.28] },
    );
    observer.observe(ref.current!);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  const step = reduce ? times.length : frame;
  useEffect(() => {
    if (!visible || reduce) return;
    if (step === times.length) {
      const restart = setTimeout(() => {
        set(0);
        replay(n => n + 1);
      }, 3200);
      return () => clearTimeout(restart);
    }
    const timer = setTimeout(() => set(step + 1), times[step]);
    return () => clearTimeout(timer);
  }, [visible, reduce, step, times]);
  const scene = {
    step,
    active: visible && !reduce,
  };
  return (
    <article ref={ref} data-demo={id} aria-label={title}>
      <div className={"studio ex-" + id} data-live={visible} data-step={step}>
        {ready && (
          <div key={take} className="ex-stage">
            {id === "pickup" ? <Pickup {...scene}/> : Note ? <Note {...scene}/> : id === "travel" ? (
              <Travel {...scene} />
            ) : id === "undo" ? (
              <Undo {...scene} />
            ) : id === "lens" ? (
              <Experts {...scene} />
            ) : id === "shop" ? (
              <Shop {...scene} />
            ) : id === "edit" ? (
              <Cuts {...scene} />
            ) : id === "door" || id === "hush" ? (
              <ObjectStudy {...scene} door={id === "door"} />
            ) : (
              <Moments {...scene} id={id} />
            )}
          </div>
        )}
      </div>
      <h2>{title}</h2>
    </article>
  );
}

function Switch({
  items,
  value,
  label,
}: {
  items: string[];
  value: number;
  label: string;
}) {
  return (
    <div className="ex-switch" role="group" aria-label={label}>
      {items.map((item, i) => (
        <span data-ui="" key={item} data-selected={value === i}>
          {item}
        </span>
      ))}
    </div>
  );
}

function Travel({ step }: Scene) {
  const level = step === 0 ? 0 : 1;
  const stages = [
    "Compare 12 flights",
    "Draft itinerary",
    "Book $482 fare",
    "Use another card",
  ];
  const done = step >= 3;
  const next = Math.min(step, level + 1);
  return (
    <>
      <div className="ex-sky" style={{ backgroundImage: photo(17) }}>
        <b>SFO　→　ZRH</b>
      </div>
      <Switch
        items={["Research", "Plan for me"]}
        value={level}
        label="Agent permissions"
      />
      <div className="ex-flow">
        {stages.map((text, i) => {
          const state =
            i === 3
              ? "Blocked"
              : i <= level
                ? "Auto"
                : step === 4 && i === next
                  ? "Allowed"
                  : "Ask";
          return (
            <div key={text} data-state={state} data-now={i === next}>
              <i>
                {i === 3
                  ? "×"
                  : i < next || (step === 4 && i === next)
                    ? "✓"
                    : i + 1}
              </i>
              {text}
              <em>{state}</em>
            </div>
          );
        })}
      </div>
      <div className="ex-confirm" key={step + "-" + level}>
        {!done ? (
          ["Finding flights…", "Comparing fares…", "Preparing your trip…"][step]
        ) : step === 4 ? (
          "Booked · Ask again next time"
        ) : (
          <>
            {level ? "Nonrefundable · Charge Visa •42?" : "Allow itinerary drafting?"}
            <div>
              <span data-ui="">Hold</span>
              <span data-ui="">Allow once</span>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function Undo({ step }: Scene) {
  const saved = step >= 3;
  return (
    <>
      <b>Launch moved to June 8.</b>
      <div className="ex-tree" data-error={step === 2} data-fixed={saved}>
        <svg viewBox="0 0 90 55" aria-hidden>
          <path d="M45 10 V21 Q45 23 40 23 H19 Q14 23 14 28 V40" />
          <path d="M45 10V40" />
          <path d="M45 10 V21 Q45 23 50 23 H71 Q76 23 76 28 V40" />
        </svg>
        <span data-ui="" data-selected={step === 2}>
          {saved ? "Restored · June 8" : "Agent used June 1"}{" "}
          {saved ? "✓" : "!"}
        </span>
        {step > 0 && (
          <div>
            {["Timeline", "Tasks", "Press email"].map((item, i) => (
              <div key={item}>
                <i>{["▤", "☷", "✉"][i]}</i>
                {item}
                <small>
                  {i === 2
                    ? step === 4
                      ? "Draft ready"
                      : "Sent ↗"
                    : saved
                      ? "Restored"
                      : "June 1"}
                </small>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="ex-result" key={step}>
        {step < 2
          ? "Tracing changes…"
          : step === 2
            ? "2 edits can roll back. The email can’t."
            : step === 3
              ? "Restored both edits. Email still sent."
              : "Draft only · “We launch June 8.”"}
      </div>
      <span data-ui="" className="ex-primary">
        {step < 2
          ? "Inspect June 1"
          : step === 2
            ? "Roll back 2 edits"
            : step === 3
              ? "Draft a correction"
              : "Saved for review ✓"}
      </span>
    </>
  );
}

function Shop({ step }: Scene) {
  const fit = step >= 2 ? 0 : -1;
  const yes = step >= 1;
  const ready = step >= 3;
  return (
    <>
      <b>In your wardrobe</b>
      <div className="ex-rack">
        {[4, 2, 5].map((n, i) => (
          <div key={n}>
            <div style={{ backgroundImage: photo(n) }} />
            {i === 0 ? (
              <span data-ui="" data-selected={yes}>
                {yes ? "✓ Kept" : "+ Keep"}
              </span>
            ) : i === 1 ? (
              "Returned"
            ) : (
              "Delivered"
            )}
          </div>
        ))}
      </div>
      <small>WHY RETURN THE JEANS?</small>
      <Switch
        items={["Too tight", "Too loose", "Skip"]}
        value={fit}
        label="Why did you return the jeans?"
      />
      <div
        className="ex-look"
        key={step >= 3 ? "coat" : "jeans"}
        style={{ backgroundImage: photo(2) }}
      >
        <div>
          <small>{ready ? "PICKED FOR YOU" : "BASED ON ORDERS"}</small>
          <b>{ready ? "Try a size up" : "Slim denim"}</b>
          {ready ? "Same jeans · 29 instead of 28" : "Updating your picks…"}
        </div>
      </div>
    </>
  );
}

function Seal({ blue = false }: { blue?: boolean }) {
  return (
    <svg
      viewBox="-26 -26 52 52"
      aria-hidden
      style={{ color: blue ? "#426b78" : "#bb532f" }}
    >
      {Array.from({ length: 18 }, (_, i) => (
        <ellipse
          key={i}
          rx={blue ? 9 : 7}
          ry="13"
          cy="-11"
          stroke="currentColor"
          strokeWidth=".85"
          fill="none"
          transform={"rotate(" + i * 20 + ")"}
        />
      ))}
      <circle r="11" fill="currentColor" />
      <path
        d={blue ? "M-6 0l4 4 8-9" : "M-5 5L5-5M-3-5H5V3"}
        stroke="white"
        fill="none"
        strokeWidth="2"
      />
    </svg>
  );
}

function Experts({ step }: Scene) {
  const speed = step === 1;
  return (
    <>
      <small>✳　Claude Lenses</small>
      <b>Ship on Friday?</b>
      {["Growth", "Reliability"].map((item, i) => (
        <div className="ex-opinion" key={item}>
          <Seal blue={!!i} />
          <div>
            <b>{item}</b>
            {i
              ? "Wait. 1 in 8 checkouts fails."
              : "Friday starts the holiday sale."}
          </div>
        </div>
      ))}
      <div className="ex-rule">Team rule · No critical bugs at launch</div>
      <Switch
        label="Decision priority"
        items={["Speed", "Stability"]}
        value={speed ? 0 : 1}
      />
      <div key={step} className="ex-verdict">
        {step === 3
          ? "Your call · Launch on hold"
          : speed
            ? "Stage internally. Ship after the fix."
            : "Delay for a fix and a full retest."}
      </div>
      <span data-ui="" className="ex-primary">
        {step >= 3
          ? "Decision recorded"
          : speed
            ? "Stage internally"
            : "Keep launch on hold"}
      </span>
    </>
  );
}

function Cuts({ step, active }: Scene) {
  const [cut, select] = useState(0);
  const [index, next] = useState(0);
  const edit = edits[cut];
  useEffect(() => {
    if (step !== 1 || !active) return;
    const last = index === edit.order.length - 1;
    if (last && cut === edits.length - 1) return;
    const timer = setTimeout(() => {
      if (last) select(cut + 1);
      next(last ? 0 : index + 1);
    }, edit.ms);
    return () => clearTimeout(timer);
  }, [step, active, index, edit, cut]);
  return (
    <>
      <small>✳ Stitch　{step === 2 && "Save as a new cut"}</small>
      <div className="ex-roll">
        {[16, 17, 18, 19, 20, 21].map((n) => (
          <i
            key={n}
            data-current={!!step && n === edit.order[index]}
            style={{ backgroundImage: photo(n) }}
          />
        ))}
      </div>
      <div
        className="ex-movie"
        key={cut + "-" + index + "-" + Boolean(step)}
        data-cut={cut}
      >
        <div
          style={{
            backgroundImage: photo(step ? edit.order[index] : 19),
            animationDuration: edit.ms + "ms",
          }}
        />
        <b>{step ? edit.lines[index] : "6 moments"}</b>
      </div>
      <div className="ex-film">
        {edit.order.map((n, i) => (
          <span
            data-ui=""
            key={n}
            aria-label={"Frame " + (i + 1)}
            data-selected={i === index}
            style={{ backgroundImage: photo(n) }}
          />
        ))}
      </div>
      <Switch label="Story edit" items={edits.map((e) => e.name)} value={cut} />
    </>
  );
}

function ObjectStudy({ step, door }: Scene & { door: boolean }) {
  const on = !!step;
  return (
    <>
      {door ? (
        <div className="ex-hall" style={{ backgroundImage: photo(22) }}>
          <div
            className="ex-wood"
            data-opening={step >= 2}
          >
            <div className="ex-plate">
              <div className="ex-pixel" key={Number(on)}>
                {on ? (
                  <>
                    <svg viewBox="0 0 40 34" aria-hidden>
                      <path
                        d="M4 20Q6 -2 22 3Q39 4 37 21H4 M21 20V29Q21 35 16 30M7 1L5 6M36 1L34 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                    Take your
                    <br />
                    umbrella<small>Rain at 4</small>
                  </>
                ) : (
                  <>
                    08:45<small>FRI</small>
                  </>
                )}
              </div>
              <i />
              <div className="ex-handle" data-rain={on} />
            </div>
          </div>
          {step >= 2 && <div className="ex-buzz">
            <svg viewBox="0 0 28 22" aria-hidden><path d="M4 4Q0 11 4 18M8 6Q5 11 8 16M20 6Q23 11 20 16M24 4Q28 11 24 18M12 5h4v12h-4Z"/></svg>
            Two taps as you turn the handle
          </div>}
        </div>
      ) : (
        <>
          <b>{step < 2 ? "24 notifications" : "All devices muted"}</b>
          <div className="hush-switch" aria-hidden>
            <div className="hush-brand">hush<i/></div>
            <div className="hush-track">
              <svg viewBox="0 0 32 32"><path d="M7 22h18l-2-5V12a7 7 0 0 0-14 0v5ZM13 26q3 4 6 0M4 4l24 24"/></svg>
              <div className="hush-thumb"/>
            </div>
          </div>
          <div className="ex-devices">
            {["Phone", "Watch", "Laptop"].map((name, i) => (
              <div key={name}>
                <svg viewBox="0 0 40 36" aria-hidden>
                  <rect
                    x={[11, 10, 3][i]}
                    y={[2, 8, 5][i]}
                    width={[18, 20, 34][i]}
                    height={[32, 20, 23][i]}
                    rx="4"
                  />
                  <path
                    d={
                      ["M18 30H22", "M14 8V2H26V8M14 28V34H26V28", "M0 32H40"][
                        i
                      ]
                    }
                  />
                </svg>
                {name}
                <small>{step === 2 ? "Muted" : [8, 2, 14][i]}</small>
              </div>
            ))}
          </div>
        </>
      )}
      {!door && <span className="hush-status">{step === 2 ? "1 hour · Family calls still ring" : "One switch for all three"}</span>}
    </>
  );
}
