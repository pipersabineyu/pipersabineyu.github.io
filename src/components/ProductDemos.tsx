"use client";

import { useRef, useState } from "react";
import "./product-demos.css";

const prompt = "What else does the 3 multiply?";

export function ClassBoard() {
  const [question, setQuestion] = useState(prompt);
  const [phase, setPhase] = useState<"review" | "dismissed" | "posted" | "solved">("review");
  const solved = phase === "solved";
  const shared = phase === "posted" || solved;
  return (
    <div className="lesson">
      <div className="lesson-top">
        <strong>Algebra · Class board</strong>
        <span>● Live</span>
      </div>
      <div aria-live="polite">
        {shared && <div className="class-message"><small>Ms. Lee to everyone</small>{question}</div>}
        <div className="class-notes">
          <div><b>Maya</b>3(x + 2)<br/>= 3x + <em>{solved ? "6" : "2"}</em></div>
          <div><b>Noah</b><span>3x</span><span>{solved ? "6" : "?"}</span></div>
          <div><b>Iris</b>3 × x = 3x<br/>{solved && "3 × 2 = 6"}</div>
        </div>
      </div>
      {phase === "review" ? (
        <form onSubmit={event => { event.preventDefault(); if (question.trim()) setPhase("posted"); }}>
          <strong>✦ AI suggestion · Only you</strong>
          <p>Maya multiplied x by 3 but may have missed the 2.</p>
          <label>Question for everyone
            <textarea rows={2} maxLength={120} value={question} onChange={event => setQuestion(event.target.value)} />
          </label>
          <button type="submit" disabled={!question.trim()}>Ask the class</button>
          <button type="button" onClick={() => setPhase("dismissed")}>Dismiss</button>
        </form>
      ) : (
        <div className="lesson-actions">
          {phase === "posted" && <button onClick={() => setPhase("solved")}>Show student responses</button>}
          {solved && <p>Iris checked the second term. Maya revised her answer.</p>}
          {phase === "dismissed" && <p>The suggestion stayed private. The board is unchanged.</p>}
          <button onClick={() => { setPhase("review"); setQuestion(prompt); }}>Reset lesson</button>
        </div>
      )}
    </div>
  );
}

const moments = [
  { label: "Punch in", file: "clip-1-punchin", start: 0.8 },
  { label: "Find rhymes", file: "clip-2-generate", start: 3.5 },
  { label: "Try a pattern", file: "clip-2-rhyme", start: 0 },
];

export function PunchIn() {
  const [index, setIndex] = useState(0);
  const player = useRef<HTMLVideoElement>(null);
  const clip = moments[index];
  const base = "/media/idle-songwriting/";
  return (
    <div className="take">
      <video ref={player} src={base + moments[0].file + ".mp4"} poster={base + clip.file + ".jpg"}
        aria-label={clip.label} muted playsInline controls preload="metadata"/>
      <div>
        {moments.map(({label, file, start}, i) =>
          <button key={file} aria-pressed={index === i} onClick={() => {
            const video = player.current!;
            setIndex(i);
            // Change the source once inside the gesture. Reapplying it on
            // render would interrupt play() while the new chapter loads.
            if (index !== i) video.src = base + file + ".mp4";
            video.currentTime = start;
            video.play().catch(() => { /* Native controls remain available. */ });
          }}>{label}</button>)}
      </div>
    </div>
  );
}
