"use client";

import { useEffect, useRef, type ComponentProps } from "react";

export function CaseVideo(props: ComponentProps<"video">) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const gallery = video.closest("#work");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      const manual = reduced.matches || gallery?.getAttribute("data-paused") === "true";
      video.controls = !!props.controls || (!gallery && reduced.matches);
      if (!visible || document.hidden || manual) video.pause();
      else video.play().catch(() => { if (!gallery) video.controls = true; });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      sync();
    }, { threshold: .35 });
    observer.observe(video);
    const changes = new MutationObserver(sync);
    if (gallery) changes.observe(gallery, { attributeFilter: ["data-paused"] });
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      changes.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [props.controls]);

  return <video ref={ref} preload="none" {...props} />;
}
