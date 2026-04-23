"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations";

export default function Loader() {
  const [show, setShow] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loaderRef.current) return;

    if (prefersReducedMotion()) {
      setShow(false);
      return;
    }

    const obj = { val: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
          onComplete: () => setShow(false),
        });
      },
    });

    tl.from(logoRef.current, {
      opacity: 0,
      y: 10,
      duration: 0.5,
      ease: "power2.out",
    })
      .to(obj, {
        val: 100,
        duration: 1.8,
        ease: "power2.inOut",
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = Math.round(obj.val).toString();
          }
          if (lineRef.current) {
            lineRef.current.style.transform = `scaleX(${obj.val / 100})`;
          }
        },
      }, 0.2)
      .to({}, { duration: 0.3 });
  }, []);

  if (!show) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0a0a0a]"
    >
      <div ref={logoRef} className="flex flex-col items-center gap-8">
        <div className="font-display text-lg tracking-[0.3em] text-[#f0ede8]/80">
          STUDIO
        </div>

        <div className="flex w-48 flex-col gap-3">
          <div className="h-px w-full overflow-hidden bg-white/10">
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-[#c8ff00]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <div className="flex justify-between text-[10px] tracking-[0.2em] text-white/30">
            <span>Loading</span>
            <span>
              <span ref={countRef}>0</span>%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
