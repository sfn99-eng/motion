"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

const swatches = [
  { name: "Cross-Laminated Timber", color: "#8B6914" },
  { name: "Exposed Concrete", color: "#6B7280" },
  { name: "Structural Glass", color: "#CBD5E1" },
  { name: "Weathered Steel", color: "#92713A" },
];

export default function FormaVisual() {
  const sectionRef = useRef<HTMLElement>(null);
  const swatchesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    staggerChildren(swatchesRef.current, {
      selector: ".swatch-card",
      trigger: swatchesRef.current,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal mb-20 max-w-2xl">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 bg-amber-500 align-middle" />
            Visual Identity
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Visual language of structure.
          </h2>
        </div>

        {/* Wireframe System */}
        <div className="reveal mb-12">
          <h3 className="mb-8 text-xs uppercase tracking-[0.2em] text-amber-400">
            Wireframe System
          </h3>
          <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-[#050510] p-12 md:p-20">
            {/* Architectural building cross-section using CSS grid lines */}
            <div className="mx-auto flex max-w-md items-end justify-center gap-0">
              {/* Left column */}
              <div className="flex flex-col items-stretch">
                <div className="h-20 w-px bg-white/15" />
                <div className="h-px w-24 bg-white/15" />
                <div className="h-16 w-px bg-white/15" />
                <div className="h-px w-24 bg-white/15" />
                <div className="h-20 w-px bg-white/15" />
                <div className="h-px w-24 bg-white/15" />
                <div className="h-12 w-px bg-white/15" />
                <div className="h-px w-24 bg-amber-500/40" />
              </div>
              {/* Center columns */}
              <div className="flex flex-col items-center">
                {/* Roof peak */}
                <div
                  className="mb-0 h-0 w-0"
                  style={{
                    borderLeft: "60px solid transparent",
                    borderRight: "60px solid transparent",
                    borderBottom: "30px solid rgba(212,180,131,0.25)",
                  }}
                />
                {/* Floors */}
                <div className="flex flex-col items-stretch">
                  <div className="h-px w-48 bg-white/15" />
                  <div className="flex h-20 w-48 items-stretch justify-between">
                    <div className="w-px bg-white/15" />
                    <div className="w-px bg-white/10" />
                    <div className="w-px bg-white/15" />
                  </div>
                  <div className="h-px w-48 bg-white/15" />
                  <div className="flex h-16 w-48 items-stretch justify-between">
                    <div className="w-px bg-white/15" />
                    <div className="w-px bg-white/10" />
                    <div className="w-px bg-white/15" />
                  </div>
                  <div className="h-px w-48 bg-amber-500/30" />
                  <div className="flex h-20 w-48 items-stretch justify-between">
                    <div className="w-px bg-white/15" />
                    <div className="w-px bg-amber-500/20" />
                    <div className="w-px bg-white/15" />
                  </div>
                  <div className="h-px w-48 bg-white/15" />
                  <div className="flex h-12 w-48 items-stretch justify-between">
                    <div className="w-px bg-white/15" />
                    <div className="w-px bg-white/10" />
                    <div className="w-px bg-white/15" />
                  </div>
                  <div className="h-px w-48 bg-amber-500/40" />
                </div>
              </div>
              {/* Right column */}
              <div className="flex flex-col items-end">
                <div className="h-20 w-px bg-white/15" />
                <div className="h-px w-24 bg-white/15" />
                <div className="h-16 w-px bg-white/15" />
                <div className="h-px w-24 bg-white/15" />
                <div className="h-20 w-px bg-white/15" />
                <div className="h-px w-24 bg-white/15" />
                <div className="h-12 w-px bg-white/15" />
                <div className="h-px w-24 bg-amber-500/40" />
              </div>
            </div>
            {/* Label */}
            <div className="mt-12 text-center text-[10px] uppercase tracking-[0.25em] text-white/25">
              Building Cross-Section &mdash; Wireframe System
            </div>
          </div>
        </div>

        {/* Material Palette */}
        <div className="reveal mb-12">
          <h3 className="mb-8 text-xs uppercase tracking-[0.2em] text-amber-300">
            Material Palette
          </h3>
          <div
            ref={swatchesRef}
            className="grid grid-cols-2 gap-4 md:grid-cols-4"
          >
            {swatches.map((s) => (
              <div
                key={s.name}
                className="swatch-card group"
                data-cursor="hover"
              >
                <div
                  className="aspect-[3/4] rounded-2xl border border-white/5 transition-transform duration-500 group-hover:-translate-y-1"
                  style={{ backgroundColor: s.color }}
                />
                <div className="mt-3">
                  <div className="text-sm font-medium text-white/70">
                    {s.name}
                  </div>
                  <div className="font-mono text-xs text-white/30">
                    {s.color}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="reveal">
          <h3 className="mb-8 text-xs uppercase tracking-[0.2em] text-amber-200">
            Typography
          </h3>
          <div className="flex items-center justify-center rounded-3xl border border-white/5 bg-[#050510] p-16 md:p-24">
            <div className="text-center">
              <div className="font-display text-[clamp(4rem,10vw,9rem)] font-extralight tracking-[0.15em] text-white/15">
                FORMA
              </div>
              <div className="mt-4 text-[10px] uppercase tracking-[0.4em] text-white/25">
                Architectural &middot; Technical &middot; Precise
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
