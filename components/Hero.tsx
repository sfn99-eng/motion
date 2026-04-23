"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDown, Play } from "lucide-react";
import { prefersReducedMotion } from "@/lib/animations";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const headlineLines = ["We make", "brands", "move."];

export default function Hero() {
  const linesRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const lines = linesRef.current?.querySelectorAll(".hero-line");
      if (lines) {
        gsap.fromTo(
          lines,
          { yPercent: reduced ? 0 : 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: reduced ? 0.001 : 1.1,
            ease: "power3.out",
            stagger: reduced ? 0 : 0.12,
            delay: 0.2,
          }
        );
      }
      if (subRef.current) {
        gsap.fromTo(
          subRef.current,
          { y: reduced ? 0 : 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: reduced ? 0.001 : 1,
            ease: "power3.out",
            delay: 0.9,
          }
        );
      }
      if (ctasRef.current) {
        gsap.fromTo(
          ctasRef.current.children,
          { y: reduced ? 0 : 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: reduced ? 0.001 : 1,
            stagger: reduced ? 0 : 0.1,
            ease: "power3.out",
            delay: 1.1,
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Canvas background */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <HeroCanvas />
      </div>

      {/* Gradient wash */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/20 via-transparent to-[#0a0a0a]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-between px-6 pb-16 pt-32 md:px-10 md:pt-40">
        <div className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-[#f0ede8]/60">
          <span className="h-px w-10 bg-[#c8ff00]" />
          3D Motion Design Studio
        </div>

        <div className="mt-10 max-w-[1400px]">
          <h1
            ref={linesRef}
            className="font-display h-hero"
            aria-label="We make brands move."
          >
            {headlineLines.map((line, i) => (
              <span
                key={i}
                className="block overflow-hidden"
              >
                <span className="hero-line inline-block will-change-transform">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={subRef}
            className="mt-8 max-w-xl text-base text-[#f0ede8]/70 md:text-lg"
          >
            3D motion design & visual storytelling for brands that demand
            attention.
          </p>

          <div ref={ctasRef} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              data-cursor="hover"
              data-magnetic
              className="group inline-flex items-center gap-3 rounded-full bg-[#c8ff00] px-7 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-[#0a0a0a] transition hover:bg-[#d9ff3c]"
            >
              View Our Work
            </a>
            <button
              type="button"
              data-cursor="hover"
              data-magnetic
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-[#f0ede8] transition hover:border-white/60"
            >
              <Play size={14} className="fill-current" />
              Watch Showreel
            </button>
          </div>
        </div>

        <div className="mt-16 flex items-end justify-between">
          <div className="hidden text-xs uppercase tracking-[0.25em] text-[#f0ede8]/50 md:block">
            Est. 2020 — Global
          </div>
          <div className="flex flex-col items-center gap-3 text-[#f0ede8]/60">
            <span className="h-eyebrow">Scroll</span>
            <ArrowDown size={16} className="animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
