import { useEffect, useRef, useState } from "react";
import { ReplayIcon } from "./PrototypeFrame";
import { Moments } from "./Moments";

const durations = {
  travel: [800, 780, 840],
  undo: [900, 1100, 2000],
  shop: [900, 950, 980],
  lens: [1400, 2400],
  edit: [1250],
  door: [1300],
  ring: [1400],
  chat: [700, 550, 600, 1150],
  mix: [800, 950],
  gate: [1300, 1200],
  city: [1500],
  dish: [1150, 950],
  table: [850, 850, 1200],
  call: [1400, 950],
  road: [1450, 1150],
};
export type Concept = keyof typeof durations;
export type Scene = {
  step: number;
  go: (step: number) => void;
  active: boolean;
};
const photo = (id: number | string) => `url(/experiments/studio/${id}.webp)`;

export function Studio({ id, title }: { id: Concept; title: string }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, show] = useState(false);
  const [ready, mount] = useState(false);
  const [reduce, reduceMotion] = useState(false);
  const [take, replay] = useState(0);
  const [frame, set] = useState({ step: 0, manual: false });
  const times = durations[id];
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
  const skip = reduce && !take && !frame.manual;
  const step = skip ? times.length : frame.step;
  useEffect(() => {
    if (!visible || frame.manual || !times[step]) return;
    const timer = setTimeout(
      () => set({ step: step + 1, manual: false }),
      times[step],
    );
    return () => clearTimeout(timer);
  }, [visible, step, frame.manual, times, take]);
  const scene = {
    step,
    active: visible && !reduce,
    go: (n: number) => set({ step: n, manual: true }),
  };
  return (
    <article ref={ref} data-demo={id} aria-label={title}>
      <div className={"studio ex-" + id} data-live={visible} data-step={step}>
        {ready && (
          <div key={take} className="ex-stage">
            {id === "travel" ? (
              <Travel {...scene} />
            ) : id === "undo" ? (
              <Undo {...scene} />
            ) : id === "lens" ? (
              <Experts {...scene} />
            ) : id === "shop" ? (
              <Shop {...scene} />
            ) : id === "edit" ? (
              <Cuts {...scene} />
            ) : id === "door" || id === "ring" ? (
              <ObjectStudy {...scene} door={id === "door"} />
            ) : (
              <Moments {...scene} id={id} />
            )}
          </div>
        )}
        <button
          className="replay-demo"
          aria-label={"Replay " + title}
          onClick={() => {
            set({ step: 0, manual: false });
            replay((n) => n + 1);
          }}
        >
          <ReplayIcon />
        </button>
      </div>
      <h2>{title}</h2>
    </article>
  );
}

function Switch({
  items,
  value,
  choose,
  label,
}: {
  items: string[];
  value: number;
  choose: (i: number) => void;
  label: string;
}) {
  return (
    <div className="ex-switch" role="group" aria-label={label}>
      {items.map((item, i) => (
        <button key={item} aria-pressed={value === i} onClick={() => choose(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}

function Travel({ step, go }: Scene) {
  const [level, change] = useState(1);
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
        <small>TRIP AGENT　/　12 JUN</small>
        <b>SFO　→　ZRH</b>
      </div>
      <Switch
        items={["Research", "Plan for me"]}
        value={level}
        label="Agent permissions"
        choose={(i) => {
          change(i);
          go(3);
        }}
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
      <div className="ex-confirm" aria-live="polite" key={step + "-" + level}>
        {!done ? (
          ["Finding flights…", "Comparing fares…", "Preparing your trip…"][step]
        ) : step === 4 ? (
          level ? (
            "Booking approved · Demo only"
          ) : (
            "Itinerary drafted · Booking on hold"
          )
        ) : step === 5 ? (
          "On hold · No purchase made"
        ) : (
          <>
            {level ? "Nonrefundable · Book now?" : "Allow itinerary drafting?"}
            <div>
              <button onClick={() => go(5)}>Hold</button>
              <button onClick={() => go(4)}>Approve</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function Undo({ step, go }: Scene) {
  const saved = step >= 3;
  return (
    <>
      <small>AGENT HISTORY　 /　 {saved ? "V.03" : "V.02"}</small>
      <b>Launch moved to June 8.</b>
      <div className="ex-tree" data-error={step === 2} data-fixed={saved}>
        <svg viewBox="0 0 90 55" aria-hidden>
          <path d="M45 10 V21 Q45 23 40 23 H19 Q14 23 14 28 V40" />
          <path d="M45 10V40" />
          <path d="M45 10 V21 Q45 23 50 23 H71 Q76 23 76 28 V40" />
        </svg>
        <button onClick={() => go(2)} aria-pressed={step === 2}>
          {saved ? "Restored · June 8" : "Agent used June 1"}{" "}
          {saved ? "✓" : "!"}
        </button>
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
      <div className="ex-result" aria-live="polite" key={step}>
        {step < 2
          ? "Tracing changes…"
          : step === 2
            ? "2 edits can roll back. The email can’t."
            : step === 3
              ? "Restored both edits. Email still sent."
              : "“Correction — we launch June 8.”"}
      </div>
      <button
        className="ex-primary"
        disabled={step === 4}
        onClick={() => go(step < 2 ? 2 : step + 1)}
      >
        {step < 2
          ? "Inspect June 1"
          : step === 2
            ? "Roll back 2 edits"
            : step === 3
              ? "Draft a correction"
              : "Saved for review ✓"}
      </button>
    </>
  );
}

function Shop({ step, go }: Scene) {
  const [fit, setFit] = useState(2);
  const [kept, mark] = useState<boolean | null>(null);
  const yes = kept ?? step >= 1;
  const ready = step >= 3;
  const image = !yes ? 6 : fit === 1 ? 1 : 0;
  return (
    <>
      <small>THE KEEP LIST　/　01</small>
      <b>In your wardrobe</b>
      <div className="ex-rack">
        {[4, 2, 5].map((n, i) => (
          <div key={n}>
            <div style={{ backgroundImage: photo(n) }} />
            {i === 0 ? (
              <button
                aria-pressed={yes}
                onClick={() => {
                  mark(!yes);
                  go(3);
                }}
              >
                {yes ? "✓ Kept" : "+ Keep"}
              </button>
            ) : i === 1 ? (
              "Returned"
            ) : step >= 2 ? (
              "✓ Kept"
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
        choose={(i) => {
          setFit(i);
          go(3);
        }}
      />
      <div
        className="ex-look"
        aria-live="polite"
        key={ready + "-" + image}
        style={{ backgroundImage: photo(ready ? image : 2) }}
      >
        <div>
          <small>{ready ? "PICKED FOR YOU" : "BASED ON ORDERS"}</small>
          <b>
            {!ready
              ? "Slim denim"
              : !yes
                ? "Leather jacket"
                : fit === 1
                  ? "Belted trench"
                  : "Relaxed coat"}
          </b>
          {ready
            ? yes
              ? fit === 0
                ? "Like your coat, with more room"
                : fit === 1
                  ? "A closer fit at the waist"
                  : "Inspired by your coat"
              : "Pairs with your tee"
            : "Updating your picks…"}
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

function Experts({ step, go }: Scene) {
  const speed = step === 1 || step === 4;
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
              ? "Wait. Checkout still crashes."
              : "Launch now for the holiday."}
          </div>
        </div>
      ))}
      <div className="ex-rule">Locked　 /　 No critical bugs at launch</div>
      <Switch
        label="Decision priority"
        items={["Speed", "Stability"]}
        value={speed ? 0 : 1}
        choose={(i) => go(i + 1)}
      />
      <div key={step} className="ex-verdict" aria-live="polite">
        {step === 4
          ? "Your call · Internal only"
          : step === 3
            ? "Your call · Launch on hold"
            : speed
              ? "Stage internally. Ship after the fix."
              : "Delay for a fix and a full retest."}
      </div>
      <button
        className="ex-primary"
        onClick={() => go(speed ? 4 : 3)}
        disabled={step >= 3}
      >
        {step >= 3
          ? "Decision recorded"
          : speed
            ? "Stage internally"
            : "Keep launch on hold"}
      </button>
    </>
  );
}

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
function Cuts({ step, go, active }: Scene) {
  const [cut, select] = useState(0);
  const [picked, lock] = useState(false);
  const [index, next] = useState(0);
  const edit = edits[cut];
  useEffect(() => {
    if (!step || !active) return;
    const last = index === edit.order.length - 1;
    if (last && (picked || cut === edits.length - 1)) return;
    const timer = setTimeout(() => {
      if (last) select(cut + 1);
      next(last ? 0 : index + 1);
    }, edit.ms);
    return () => clearTimeout(timer);
  }, [step, active, index, edit, picked, cut]);
  return (
    <>
      <small>✳ Stitch　 /　 Camera roll</small>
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
        key={cut + "-" + index + "-" + step}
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
          <button
            key={n}
            aria-label={"Frame " + (i + 1)}
            aria-pressed={i === index}
            style={{ backgroundImage: photo(n) }}
            onClick={() => {
              lock(true);
              next(i);
              go(1);
            }}
          />
        ))}
      </div>
      <Switch
        label="Story edit"
        items={edits.map((e) => e.name)}
        value={cut}
        choose={(i) => {
          lock(true);
          select(i);
          next(0);
          go(1);
        }}
      />
    </>
  );
}

function ObjectStudy({ step, go, door }: Scene & { door: boolean }) {
  const [angle, rotate] = useState(8);
  const on = !!step;
  return (
    <>
      {door ? (
        <div className="ex-hall" style={{ backgroundImage: photo(22) }}>
          <small className="ex-year">ENTRY　/　2035</small>
          <div
            className="ex-wood"
            style={{ transform: "rotateY(" + (-12 + angle * 2.2) + "deg)" }}
          >
            <div className="ex-plate">
              <div className="ex-pixel" key={step}>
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
              <div className="ex-handle" />
            </div>
          </div>
        </div>
      ) : (
        <>
          <small>HUSH　 /　 2035</small>
          <b>{on ? "Essentials only" : "All interruptions"}</b>
          <div
            className="ex-metal"
            style={{ backgroundImage: photo("dial" + angle) }}
          />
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
                <small>{on ? "Muted" : [8, 2, 14][i]}</small>
              </div>
            ))}
          </div>
        </>
      )}
      <small className="ex-drag">↔ Drag to rotate</small>
      <input
        type="range"
        min="0"
        max="16"
        value={angle}
        aria-label={door ? "Rotate door" : "Rotate ring"}
        onChange={(e) => rotate(Number(e.target.value))}
      />
      <button
        className="ex-object-action"
        aria-pressed={on}
        onClick={() => go(on ? 0 : 1)}
      >
        {door
          ? on
            ? "Back inside"
            : "Approach the door"
          : on
            ? "Unmute · Family calls always ring"
            : "Turn to quiet mode"}
      </button>
    </>
  );
}
