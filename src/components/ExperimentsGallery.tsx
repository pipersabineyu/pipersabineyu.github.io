"use client";

import { useEffect, useRef, useState } from "react";
import { PrototypeFrame } from "./PrototypeFrame";
import { Fries, Meeting, Salary, Receipt, Like, Jobs, Calculator } from "./ProductQuips";
import "./experiments.css";

import { Studio, type Concept } from "./Studio";
import "./studio.css";
import "./field-notes.css";

const everyday="Everyday Friction", fun="Just for Fun", future="Future Interfaces", systems="AI & Product Systems";
const categories = ["All", everyday, fun, future, systems] as const;
type Category = typeof categories[number];

type Tile = {
  title: string;
  group: Exclude<Category, "All">;
  concept?: Concept;
  src?: string;
  quip?: typeof displays[number]["demo"];
};

const gallery: Tile[] = [
  { title: "Indoor directions to your Uber", src: "uber-indoor-directions", group: everyday },
  { title: "Catch hidden tabs before sending", group: everyday, concept: "mail" },
  { title: "Know when to leave for the airport", group: everyday, concept: "gate" },
  { title: "Feel a rain alert in the door handle", group: future, concept: "door" },
  { title: "Order what they’re having", group: fun, concept: "dish" },
  { title: "Count every reread", quip: Receipt, group: fun },
  { title: "Pay for every extra word", group: fun, concept: "grammar" },
  { title: "Choose dinner together", group: future, concept: "table" },
  { title: "Tip your Dasher with 25% of lunch", quip: Fries, group: fun },
  { title: "Pay people to sit through your sync", quip: Meeting, group: fun },
  { title: "Keep the edit, lose the duplicate", group: everyday, concept: "finder" },
  { title: "See coworkers’ salaries in Slack", quip: Salary, group: fun },
  { title: "Open the curtains for a forecast", src: "curtains-with-weather", group: future },
  { title: "Check before sharing AirPods", group: fun, concept: "pods" },
  { title: "Will it fit in your carry-on?", src: "fits-reel", group: everyday },
  { title: "Snooze a text for later", src: "apple-messages-for-later", group: everyday },
  { title: "Spot a double charge in Sheets", group: everyday, concept: "sheet" },
  { title: "Filter out ghost jobs", quip: Jobs, group: everyday },
  { title: "Undo a like on an old post", quip: Like, group: fun },
  { title: "Get called out by your calculator", quip: Calculator, group: fun },
  { title: "Swap two drinks for the window", group: fun, concept: "seat" },
  { title: "Decide when AI needs to ask", group: systems, concept: "travel" },
  { title: "Fact-check a dating profile", group: fun, concept: "date" },
  { title: "Shop by what you kept", group: everyday, concept: "shop" },
  { title: "Undo an AI chain reaction", group: systems, concept: "undo" },
  { title: "See how much they’re typing", group: fun, concept: "essay" },
  { title: "Edit one trip three ways", group: everyday, concept: "edit" },
  { title: "Find your friendship soundtrack", group: fun, concept: "mix" },
  { title: "Link insurance to your order", group: fun, concept: "policy" },
  { title: "Weigh conflicting expert advice", group: systems, concept: "lens" },
  { title: "Mute every device with one switch", group: future, concept: "hush" },
  { title: "Rethink a roadmap bet", group: systems, concept: "road" },
  { title: "Sit up to keep scrolling", group: fun, concept: "posture" },
  { title: "Translate signs through your glasses", group: future, concept: "city" },
  { title: "Turn 45 minutes into one email", group: fun, concept: "call" },
  { title: "Turn a group chat into plans", group: everyday, concept: "chat" },
];

const displays = [
  { demo: Fries, form: "phone", app: "order", targets: [".tips > :first-child", ".tips > :nth-child(2)", ".tips > :last-child", ".place"], times: [1950, 1250, 1350, 1700] },
  { demo: Receipt, form: "phone", app: "messages", targets: [".send"], times: [1250, 1100, 1700, 850, 1000, 1050, 1150, 1400, 1150] },
  { demo: Like, form: "phone", app: "post", targets: [".toast button", ".toast button", ".take-back"], times: [1950, 220, 2350] },
  { demo: Calculator, form: "watch", app: "calculate", targets: [".math button:last-child", ".math button:first-child", ".math button:last-child"], times: [1700, 1050, 1300] },
  { demo: Meeting, form: "desktop", app: "schedule", targets: [".cal-add", ".cal-add", ".cal-add", ".cal-action"], times: [2850, 1650, 1650, 2450] },
  { demo: Jobs, form: "desktop", app: "hiring", targets: [".jobs i"], times: [3100] },
  { demo: Salary, form: "desktop", app: "chat", targets: [".slack-body button"], times: [3450, 2350] },
];

function Walkthrough({ demo: Demo, title }: { demo: typeof Fries; title: string }) {
  const ref = useRef<HTMLElement>(null);
  const pointer = useRef<HTMLDivElement>(null);
  const display = displays.find(d => d.demo === Demo)!;
  const {form, app, targets} = display;
  const desktop = form === "desktop";
  const [replay, setReplay] = useState(0);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const times = display.times ?? [1750 + displays.indexOf(display) % 4 * 250];
    const root = ref.current!;
    const cursor = pointer.current!;
    const camera = cursor.parentElement!;
    let zoomTimer: number;
    let previous: Element | undefined;
    let motion: Animation | undefined;
    let timer: number;
    let index = 0;
    let visible = false;
    function tick() {
      clearTimeout(timer);
      clearTimeout(zoomTimer);
      motion?.cancel();
      if (reduced.matches) {
        camera.dataset.focus = "true";
        setStep(times.length);
        return;
      }
      if (!visible || document.hidden) return;
      if (index >= times.length) {
        timer = window.setTimeout(() => {
          setStep(0);
          setReplay(n => n + 1);
        }, 3200);
        return;
      }
      setStep(index);
      const delay = times[index];
      if (index === 0) {
        zoomTimer = window.setTimeout(() => { camera.dataset.focus = "true"; }, app === "schedule" ? 650 : delay - 720);
      }
      const target = targets[index] && root.querySelector(targets[index]);
      if (target && !reduced.matches) {
        const stage = camera.getBoundingClientRect();
        const at = (node: Element) => {
          const r = node.getBoundingClientRect();
          return { left: (r.left+r.width*.5-stage.left)/stage.width*100+"%",
            top: (r.top+r.height*.5-stage.top)/stage.height*100+"%" };
        };
        const start = previous ? at(previous) : { left:"78%", top:"76%" };
        const end = at(target);
        const duration = Math.min(680, delay);
        motion = cursor.animate([
          { ...start, opacity:0, offset:0 },
          { ...start, opacity:1, offset:.13, easing:"cubic-bezier(.2,.65,.25,1)" },
          { ...end, opacity:1, transform:"scale(1)", offset:.65 },
          { ...end, opacity:1, transform:"scale(.74)", offset:.8 },
          { ...end, opacity:0, transform:desktop ? "scale(1)" : "scale(1.35)" },
        ], { duration:duration*1.25, delay:delay-duration });
      }
      timer = window.setTimeout(() => {
        if (target) previous = target;
        motion = undefined;
        setStep(++index);
        tick();
      }, times[index]);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      tick();
    }, { threshold: .35 });
    observer.observe(camera.parentElement!);
    document.addEventListener("visibilitychange", tick);
    reduced.addEventListener("change", tick);
    return () => {
      clearTimeout(timer);
      clearTimeout(zoomTimer);
      cursor.getAnimations().forEach(a => a.cancel());
      observer.disconnect();
      document.removeEventListener("visibilitychange", tick);
      reduced.removeEventListener("change", tick);
    };
  }, [app, desktop, display, replay, targets]);
  return <article ref={ref} aria-label={title} data-app={app}>
    <div className="quip-stage" data-form={form}>
      <div key={replay} className="demo-camera">
      <div className="mini-device" inert>
        {desktop && <div className="window-bar"><i/><i/><i/></div>}
        {form === "phone" && <div className="status-bar">9:41<i/></div>}
        <Demo step={step}/>
      </div>
      <div className="demo-pointer" aria-hidden ref={pointer}>
        {desktop && <svg viewBox="0 0 24 28"><path d="M2 2L21 16L13 17L17 24L12 26L8 18L2 23Z" strokeLinejoin="round" stroke="#fff" strokeWidth="2" fill="#181818"/></svg>}
      </div>
      </div>
    </div>
    <h2>{title}</h2>
  </article>;
}

export function ExperimentsGallery() {
  const [category, setCategory] = useState<Category>("All");
  const collection = useRef<HTMLDivElement>(null);
  // Size each grid span to its caption and demo, keeping DOM and tab order intact.
  useEffect(() => {
    const grid = collection.current!;
    const tiles = Array.from(grid.children) as HTMLElement[];
    const resize = new ResizeObserver(() => {
      const columns = Number(getComputedStyle(grid).getPropertyValue("--gallery-columns")) || 1;
      const bottom = Array<number>(columns).fill(1);
      const heights = tiles.map(tile => Math.ceil(tile.getBoundingClientRect().height + 34));
      tiles.forEach((tile, i) => {
        // Keep the opening rows in reading order, then fill the shortest column.
        const column = category === "All" && i < 9 ? i % columns : bottom.indexOf(Math.min(...bottom));
        tile.style.gridColumn = String(column + 1);
        tile.style.gridRow = bottom[column] + " / span " + heights[i];
        bottom[column] += heights[i];
      });
      grid.dataset.packed = "true";
    });
    for (const tile of grid.children) resize.observe(tile);
    return () => resize.disconnect();
  }, [category]);
  const tiles = gallery.filter(tile => category === "All" || tile.group === category);
  return (
    <section className="experiments">
      <h1 className="sr-only">Experiments</h1>
      <div className="filters" role="group" aria-label="Filter experiments">
        {categories.map(label => (
          <button key={label} aria-pressed={category === label}
            onClick={() => setCategory(label)}>{label}</button>
        ))}
      </div>
      <div className="collection" data-category={category} key={category} ref={collection}>
        {tiles.map(({title, quip: Demo, src, concept}) => {
          if (concept) return <Studio key={concept} id={concept} title={title}/>;
          if (Demo) return <Walkthrough key={title} title={title} demo={Demo}/>;
          return <article key={title} data-demo={src} aria-label={title}>
            <PrototypeFrame src={`/experiments/${src}.html`} title={title} drawBezel={src === "fits-reel"}/>
            <h2>{title}</h2>
          </article>;
        })}
      </div>
    </section>
  );
}
