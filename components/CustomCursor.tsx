"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mx = 0, my = 0;
    let dx = 0, dy = 0;
    let rx = 0, ry = 0;
    let magnetX = 0, magnetY = 0;
    let hasMagnet = false;
    let raf = 0;

    const tick = () => {
      const targetX = mx + magnetX;
      const targetY = my + magnetY;
      dx += (targetX - dx) * 0.18;
      dy += (targetY - dy) * 0.18;
      dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;

      rx += (targetX - rx) * 0.08;
      ry += (targetY - ry) * 0.08;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;

      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;

      if (hasMagnet) {
        const magnetEl = document.elementFromPoint(mx, my)?.closest("[data-magnetic]") as HTMLElement | null;
        if (magnetEl) {
          const rect = magnetEl.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          magnetX = (cx - mx) * 0.3;
          magnetY = (cy - my) * 0.3;
          magnetEl.style.transform = `translate(${(mx - cx) * 0.15}px, ${(my - cy) * 0.15}px)`;
        }
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const magnetEl = target.closest("[data-magnetic]") as HTMLElement | null;
      const viewEl = target.closest('[data-cursor="view"]');
      const hoverEl = target.closest('[data-cursor="hover"]');
      const textEl = target.closest('[data-cursor="text"]');

      dot.classList.remove("hover", "view", "cursor-text");
      ring.classList.remove("ring-hover", "ring-view", "ring-text");
      label.textContent = "";
      hasMagnet = false;
      magnetX = 0;
      magnetY = 0;

      if (viewEl) {
        dot.classList.add("view");
        ring.classList.add("ring-view");
        label.textContent = "View";
      } else if (textEl) {
        dot.classList.add("cursor-text");
        ring.classList.add("ring-text");
      } else if (hoverEl) {
        dot.classList.add("hover");
        ring.classList.add("ring-hover");
      }

      if (magnetEl) {
        hasMagnet = true;
        const rect = magnetEl.getBoundingClientRect();
        magnetX = (rect.left + rect.width / 2 - mx) * 0.3;
        magnetY = (rect.top + rect.height / 2 - my) * 0.3;
        magnetEl.style.transition = "transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)";
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const magnetEl = target.closest("[data-magnetic]") as HTMLElement | null;
      if (magnetEl) {
        magnetEl.style.transform = "";
        hasMagnet = false;
        magnetX = 0;
        magnetY = 0;
      }

      if (target.closest("[data-cursor]")) {
        dot.classList.remove("hover", "view", "cursor-text");
        ring.classList.remove("ring-hover", "ring-view", "ring-text");
        label.textContent = "";
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </>
  );
}
