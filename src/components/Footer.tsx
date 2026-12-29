"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/profile";

const sfTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(sfTime.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <time aria-live="off">{time || "--:--:--"}</time>;
}

export function Footer() {
  return (
    <footer>
      <div>
        <p><abbr title={profile.location}>SF</abbr> <LocalTime /></p>
        <nav id="contact-links" aria-label="Contact">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm3.3 3.2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.6 9v11.4H7V9Zm5.6 0v11.4h3.5v-5.7c0-1.6.4-2.8 2.2-2.8s1.9 1.5 1.9 2.9v5.6h3.5V14c0-3.2-.7-5.3-4.2-5.3-1.7 0-2.9.9-3.5 1.9V9Z" />
            </svg>
          </a>
          <a href={"mailto:" + profile.email} aria-label="Email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="2" y="4.5" width="20" height="15" rx="1" />
              <path d="m2.5 6 9.5 7 9.5-7" />
            </svg>
          </a>
        </nav>
      </div>
    </footer>
  );
}
