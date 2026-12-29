"use client";

import { useEffect, useRef } from "react";

export function ProjectCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = ref.current!;
    const desktop = matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)");
    function hide() {
      delete cursor.dataset.visible;
    }
    function updateLabel(event: PointerEvent) {
      const project = event.target instanceof Element && event.target.closest(".showcase");
      if (!project) return;
      const label = cursor.querySelector("span")!;
      const text = project.hasAttribute("data-coming-soon") ? "Coming soon" : "View project";
      if (label.textContent !== text) label.textContent = text;
    }
    function move(event: PointerEvent) {
      if (!desktop.matches || event.pointerType !== "mouse") return hide();
      const { clientX: x, clientY: y } = event;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      cursor.toggleAttribute("data-flip", x > window.innerWidth - 130);
      if (!cursor.hasAttribute("data-visible")) cursor.dataset.visible = "";
    }
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerover", updateLabel);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    desktop.addEventListener("change", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", updateLabel);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      desktop.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div className="project-cursor" ref={ref} aria-hidden="true">
      <div><span>View project</span></div>
    </div>
  );
}
