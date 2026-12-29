"use client";

import { useEffect, useRef, useState } from "react";
import { PrototypeFrame, ReplayIcon } from "./PrototypeFrame";
import { Fries, Meeting, Salary, Receipt, Like, Flight, Jobs, Calculator } from "./ProductQuips";
import { Payments, Eval, Rollout, Funnel } from "./TechnicalExperiments";
import "./experiments.css";

const categories = ["All", "Product Quips", "Prototypes", "Technical"] as const;
type Category = typeof categories[number];

const columns = [
  [
    { title: "Indoor directions to your Uber", src: "uber-indoor-directions" },
    { title: "Count every reread", quip: Receipt },
    { title: "Test AI replies against refund rules", lab: Eval },
    { title: "Undo a like on an old post", quip: Like },
  ], [
    { title: "Tip your Dasher with 25% of lunch", quip: Fries },
    { title: "Two payment alerts, one pizza", lab: Payments },
    { title: "Will it fit in your carry-on?", src: "fits-reel" },
    { title: "A calculator that offers tutoring", quip: Calculator },
  ], [
    { title: "When to pause an app rollout", lab: Rollout },
    { title: "See coworkers’ salaries in Slack", quip: Salary },
    { title: "Snooze a text for later", src: "apple-messages-for-later" },
    { title: "Trade drinks for a window seat", quip: Flight },
  ], [
    { title: "What does this meeting cost?", quip: Meeting },
    { title: "Open the curtains for a forecast", src: "curtains-with-weather" },
    { title: "Filter out ghost jobs", quip: Jobs },
    { title: "Find where new users drop off", lab: Funnel },
  ],
];

const displays = [
  { demo: Fries, form: "phone", app: "order", targets: [".tips > :first-child", ".tips > :nth-child(2)", ".tips > :last-child", ".place"], times: [1950, 1250, 1350, 1700] },
  { demo: Receipt, form: "phone", app: "messages", targets: [".send"], times: [1250, 1100, 1700, 850, 1000, 1050, 1150, 1400, 1150] },
  { demo: Like, form: "phone", app: "post", targets: [".toast button", ".toast button"], times: [1300, 220] },
  { demo: Flight, form: "phone", app: "pass", targets: [".flight button"] },
  { demo: Calculator, form: "watch", app: "calculate", targets: [".math button:last-child"] },
  { demo: Meeting, form: "desktop", app: "schedule", targets: [".cal-action"] },
  { demo: Jobs, form: "desktop", app: "hiring", targets: [".jobs i"] },
  { demo: Salary, form: "desktop", app: "chat", targets: [".slack-body button"] },
  { demo: Eval, form: "desktop", app: "test", targets: [".inspect"] },
  { demo: Rollout, form: "tablet", app: "release", targets: [".inspect"] },
  { demo: Payments, form: "tablet", app: "checkout", targets: [".inspect"] },
  { demo: Funnel, form: "desktop", app: "analysis", targets: [".inspect"] },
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
      if (reduced.matches && !replay) {
        camera.dataset.focus = "true";
        setStep(times.length);
        return;
      }
      if (!visible || document.hidden || index >= times.length) return;
      const delay = times[index];
      if (index === 0) {
        zoomTimer = window.setTimeout(() => { camera.dataset.focus = "true"; }, delay - 720);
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
  }, [desktop, display, replay, targets]);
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
      <button type="button" className="replay-demo" aria-label={`Replay ${title}`}
        onClick={() => { setStep(0); setReplay(n => n + 1); }}>
        <ReplayIcon/>
      </button>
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
    const resize = new ResizeObserver(entries => {
      for (const entry of entries) {
        const tile = entry.target as HTMLElement;
        tile.style.gridRowEnd = "span " + Math.ceil(entry.contentRect.height + 34);
      }
      grid.dataset.packed = "true";
    });
    for (const tile of grid.children) resize.observe(tile);
    return () => resize.disconnect();
  }, [category]);
  // Lead with checkout in Quips and the indoor pickup flow in All.
  const order = category === "Product Quips" ? [1, 2, 0, 3] : [0, 1, 2, 3];
  const tiles = columns[0].flatMap((_, row) => order.map(col => columns[col][row]))
    .filter(({src, lab}) => category === "All" ||
      category === (src ? "Prototypes" : lab ? "Technical" : "Product Quips"));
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
        {tiles.map(({title, quip, lab, src}) => {
          const Demo = quip ?? lab;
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
