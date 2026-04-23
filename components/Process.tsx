"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps } from "@/lib/data";
import { prefersReducedMotion, registerGsap } from "@/lib/animations";

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const distance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === sectionRef.current) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden border-t border-white/5 py-28 md:h-screen md:py-0"
    >
      <div className="px-6 pb-14 md:absolute md:left-10 md:top-16 md:z-10 md:pb-0">
        <div className="h-eyebrow mb-4 text-[#f0ede8]/60">
          <span className="mr-3 inline-block h-px w-8 bg-[#c8ff00] align-middle" />
          Process
        </div>
        <h2 className="h-section font-display">How We Work.</h2>
      </div>

      <div className="md:flex md:h-full md:items-center">
        <div
          ref={trackRef}
          className="flex flex-col gap-8 px-6 md:w-max md:flex-row md:gap-10 md:px-10 md:pl-[40vw] md:pr-[10vw]"
        >
          {steps.map((s) => (
            <div
              key={s.number}
              className="relative flex flex-col justify-between gap-8 border border-white/10 bg-[#0c0c0c] p-8 md:h-[60vh] md:min-h-[420px] md:w-[480px] md:p-12"
            >
              <div className="flex items-baseline gap-6">
                <span className="font-display text-5xl font-light text-[#c8ff00] md:text-6xl">
                  {s.number}
                </span>
                <span className="h-eyebrow text-[#f0ede8]/50">Step</span>
              </div>
              <div>
                <h3 className="font-display mb-4 text-3xl font-medium md:text-4xl">
                  {s.name}
                </h3>
                <p className="text-base leading-relaxed text-[#f0ede8]/65">
                  {s.description}
                </p>
                <div className="mt-4 text-xs uppercase tracking-[0.18em] text-[#c8ff00]/70">
                  Typical: {s.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
