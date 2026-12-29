"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./PoolExamples.module.css";

const base = "/media/digital-pool/";

function Options({ labels, value, select }: {
  labels: string[];
  value: number;
  select: (value: number) => void;
}) {
  return <div className={styles.options}>
    {labels.map((label, i) => (
      <button key={label} type="button" aria-pressed={value === i} onClick={() => select(i)}>{label}</button>
    ))}
  </div>;
}

function ResizeExample() {
  const [size, select] = useState(0);
  return <>
    <Options labels={["Default text", "150% text", "200% text"]} value={size} select={select}/>
    <article className={styles.reflow} data-size={size}>
      <Image alt="" src={base + "event-2.webp"} width={363} height={290}/>
      <div style={{ fontSize: `${1 + size * .5}rem` }}>
        <strong>US Open Tournament</strong>
        <div className={styles.prices}>
          <span>9-ball</span><span>$28 entry</span><span>$67 added</span>
        </div>
        <div className={styles.location}>
          <span>Harrah’s Resort<br/>Atlantic City, NJ</span>
          <span>October 10–15<br/>11:00 AM</span>
        </div>
      </div>
    </article>
    <figcaption aria-live="polite">Proposed layout · {[
      "The poster helps players recognize the event. The card can grow with its content.",
      "Give the space reserved for artwork back to the event details.",
      "Stack the fee, prize and location in reading order. All details stay visible.",
    ][size]}</figcaption>
  </>;
}

const themes = [
  { bg: "#101016", title: "#faf9ff", detail: "#bcb9c8" },
  { bg: "#faf9ff", title: "#161526", detail: "#554e62" },
];

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  });
  return .2126 * r + .7152 * g + .0722 * b;
}

function Roles() {
  const [index, select] = useState(0);
  const { bg, title, detail } = themes[index];
  const [low, high] = [luminance(bg), luminance(detail)].sort((a, b) => a - b);
  return <>
    <Options labels={["Dark surface", "Light surface"]} value={index} select={select}/>
    <div className={styles.pair} style={{background: bg, color: detail}}>
      <strong style={{color: title}}>US Open Tournament</strong>
      <p>Harrah’s Resort · Atlantic City, NJ</p>
      <p>October 10–15 · 11:00 AM</p>
    </div>
    <figcaption aria-live="polite">
      Proposed venue text · {detail} on {bg} · {((high + .05) / (low + .05)).toFixed(1)}:1 contrast
    </figcaption>
    <div className={styles.sources}>
      <a href={base + "color-system.jpg"} target="_blank" rel="noopener noreferrer">Original palette ↗</a>
      <a href={base + "typography.jpg"} target="_blank" rel="noopener noreferrer">Type study ↗</a>
    </div>
  </>;
}

function OriginalCard({ open }: { open: boolean }) {
  return <div className={styles.original}>
    <Image src={base + "tournament-card.jpg"} width={866} height={1024}
      style={{transform: open ? "translateY(-70.51%)" : "translateY(-0.2%)"}}
      alt={open ? "US Open Tournament, 9-ball, $28 entry, $67 added. Harrah’s Resort, Atlantic City, NJ. October 10–15, 11 AM." : "Mirage Monday Night, mixed, $25 entry, $56 added. Harrah’s Resort, Atlantic City, NJ. October 10–15, 11 AM."}/>
  </div>;
}

const variants = [
  ["Original", "The original US Open card pairs the $28 entry fee with $67 in added money."],
  ["Long name", "Wrap the title and grow the card. Keep prices and start times at their usual size."],
  ["Unknown", "Omit the amount and its divider until the organizer supplies a value."],
  ["Zero added", "Show $0 added. The organizer has confirmed there’s no added money."],
];

function Variants() {
  const [index, select] = useState(0);
  return <>
    <Options labels={variants.map(([label]) => label)} value={index} select={select}/>
    {index === 0 ? <OriginalCard open/> : <div className={styles.card}>
      <Image alt="" src={base + "event-2.webp"} width={363} height={290}/>
      <div>
        <strong>US Open Tournament{index === 1 && " — Atlantic City Regional Qualifier"}</strong>
        <div className={styles.facts}><i/>9 Ball | $28 entry{index !== 2 && (index === 3 ? " | $0 added" : " | $67 added")}</div>
        <div className={styles.details}><span>Harrah’s Resort<br/>Atlantic City, NJ</span><span>October 10–15<br/>11:00AM</span></div>
      </div>
    </div>}
    <figcaption aria-live="polite">{index > 0 && "Proposed rule · "}{variants[index][1]}</figcaption>
  </>;
}

function Formats() {
  const formats = ["9-Ball", "8-Ball", "10-Ball", "One Pocket", "Snooker"];
  const [selection, setSelection] = useState(formats);
  const all = selection.length === formats.length;
  return <>
    <fieldset className={styles.formats}>
      <legend>Game formats</legend>
      <label>All Tournaments
        <input type="checkbox" checked={all}
          ref={node => { if (node) node.indeterminate = !all && selection.length > 0; }}
          onChange={() => setSelection(all ? [] : formats)} />
      </label>
      {formats.map(format => (
        <label key={format}>{format}
          <input type="checkbox" checked={selection.includes(format)}
            onChange={e => setSelection(e.target.checked ? [...selection, format] : selection.filter(x => x !== format))} />
        </label>
      ))}
    </fieldset>
    <figcaption aria-live="polite">{selection.length} of {formats.length} selected · {all ? "Uncheck 9-ball to see the mixed state." : selection.length ? "The parent is mixed. Press Space on the parent to select all games." : "No formats selected. The parent checkbox clears too."}</figcaption>
  </>;
}

export type PoolExample = "screens" | "list" | "variants" | "roles" | "formats" | "resize";

export function PoolExamples({ example }: { example: PoolExample }) {
  return (
    <figure className={styles.stage}>
      {example === "screens" && <Image src={base + "hero-phones.jpg"} width={2048} height={1229} alt="Digital Pool tournament browser, filters and venue pages on mobile"/>}
      {example === "list" && <>
        <OriginalCard open={false}/>
        <OriginalCard open/>
        <figcaption>Original tournament cards · Same venue and dates, different games and entry fees.</figcaption>
      </>}
      {example === "variants" && <Variants />}
      {example === "roles" && <Roles/>}
      {example === "resize" && <ResizeExample/>}
      {example === "formats" && <Formats />}
    </figure>
  );
}
