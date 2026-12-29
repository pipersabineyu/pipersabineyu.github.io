"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export function Gallery({ children }: { children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = Children.count(children);

  function go(index: number) {
    const track = rail.current!;
    const slide = track.children[index] as HTMLElement | undefined;
    if (!slide) return;
    track.scrollTo({ left: slide.offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft });
  }

  useEffect(() => {
    const track = rail.current!;
    const slides = Array.from(track.querySelectorAll<HTMLElement>(".showcase"));
    const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
    let lastIndex = -1;
    let frame = 0;
    let lastWheel = 0;
    let distance = 0;

    function updateActive() {
      frame = 0;
      const current = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / step())));
      if (current === lastIndex) return;
      lastIndex = current;
      setActive(current);
      slides.forEach((slide, index) => slide.toggleAttribute("data-preview", index !== current));
    }

    function scroll() {
      if (!frame) frame = requestAnimationFrame(updateActive);
    }

    // Native horizontal gestures stay native. Group vertical wheel events
    // into one advance, releasing the page at either end of the gallery.
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const now = performance.now();
      if (now - lastWheel > 160) distance = 0;
      lastWheel = now;
      const direction = Math.sign(event.deltaY);
      const next = Math.round(track.scrollLeft / step()) + direction;
      if (!slides[next]) return;
      event.preventDefault();
      if (!Number.isFinite(distance)) return;
      distance += event.deltaY * (event.deltaMode ? 40 : 1);
      if (Math.abs(distance) >= 30) {
        go(next);
        distance = Infinity;
      }
    }
    const resize = new ResizeObserver(scroll);
    resize.observe(slides[0]);
    track.addEventListener("wheel", wheel, { passive: false });
    track.addEventListener("scroll", scroll);
    return () => {
      resize.disconnect();
      track.removeEventListener("wheel", wheel);
      track.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="work" aria-label="Featured projects" aria-roledescription="carousel"
      data-paused={paused} onKeyDown={event => {
        if (event.target instanceof HTMLElement && event.target.matches("[data-coming-soon]") &&
            (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          go(Array.from(rail.current!.children).indexOf(event.target));
          return;
        }
        const targets: Record<string, number> = {
          ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: count - 1,
        };
        const next = targets[event.key];
        if (next === undefined || event.metaKey || event.altKey || event.ctrlKey) return;
        event.preventDefault();
        go(next);
        if (event.target instanceof HTMLElement && event.target.matches(".showcase")) {
          (rail.current?.children[next] as HTMLElement)?.focus({ preventScroll: true });
        }
      }}>
      <h1 className="sr-only">Piper Yu — AI Product Builder</h1>
      <div className="rail" ref={rail} tabIndex={0} role="group" aria-label="Projects, use left and right arrows"
        onClickCapture={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const slide = (event.target as Element).closest<HTMLElement>(".showcase");
          if (!slide) return;
          const track = event.currentTarget;
          const center = slide.offsetLeft + slide.offsetWidth / 2;
          if (Math.abs(center - track.scrollLeft - track.clientWidth / 2) <= 2) return;
          event.preventDefault();
          go(Array.from(track.children).indexOf(slide));
        }}>
        {children}
      </div>
      <div className="rail-controls">
        <span className="sr-only" aria-live="polite">Project {active + 1} of {count}</span>
        {Array.from({ length: count }, (_, index) => (
          <button key={index} className="project-marker" aria-label={`Show project ${index + 1}`}
            aria-current={index === active ? "true" : undefined} onClick={() => go(index)} />
        ))}
        <button className="playback" onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play highlights" : "Pause highlights"}>
          {paused ? <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
            <path fill="currentColor" d="M1 1L9 6L1 11Z" />
          </svg> : <span aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
