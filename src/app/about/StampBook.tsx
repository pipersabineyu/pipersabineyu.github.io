"use client";

import Image from "next/image";
import { useState } from "react";

const stamps = [
  ["crochet", "One stitch off and the teddy bear looks judgmental."],
  ["opera", "Nine years of opera. My neighbors know all the words."],
  ["pottery", "Halfway through making a plate, I decided it was a bowl."],
  ["tennis", "Yes, I’m free for tennis. Yes, I saw it’s 2 a.m."],
  ["wipeout", "My surfboard usually makes it to shore before I do."],
  ["bouquet", "I’ll move one tulip 14 times to make it look effortless."],
  ["baking", "Please don’t ask why I frosted the bottoms."],
  ["running", "I run until I regret it. That’s the halfway point."],
];

export function StampBook() {
  const [index, setIndex] = useState(() => stamps.findIndex(([name]) => name === "opera"));
  const count = stamps.length;
  function move(step: number) {
    setIndex(current => (current + step + count) % count);
  }

  return (
    <section className="stamp-book" aria-label="After hours" onKeyDown={event => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}>
      <h2>After hours</h2>
      <div className="stamp-fan">
        {stamps.map(([name], i) => {
          const offset = (i - index + count * 1.5) % count - count / 2;
          const distance = Math.abs(offset);
          return (
            <button key={name} tabIndex={-1} aria-label={name} disabled={distance !== 1}
              onClick={() => setIndex(i)} style={{
                transform: `translate(${offset * 51}%, ${distance * 5}%) rotate(${offset * 10}deg) scale(${1 - distance * .12})`,
                opacity: distance > 1 ? 0 : distance ? .68 : 1, zIndex: count - distance,
              }}>
              <Image src={`/media/about/stamp-${name}.webp`} alt="" width={900} height={1200} loading="eager" />
            </button>
          );
        })}
        {[-1, 1].map(step => (
          <button className="stamp-arrow" key={step} type="button" aria-label={step < 0 ? "Previous stamp" : "Next stamp"} onClick={() => move(step)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path transform={step < 0 ? "rotate(180 12 12)" : undefined} d="M2 12h19m-8-8 8 8-8 8"/>
            </svg>
          </button>
        ))}
      </div>
      <p aria-live="polite">{stamps[index][1]}</p>
    </section>
  );
}
