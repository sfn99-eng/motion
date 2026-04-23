"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

export default function AuraUI() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    const grids = sectionRef.current?.querySelectorAll(".stagger-grid");
    grids?.forEach((g) =>
      staggerChildren(g as HTMLElement, {
        selector: ".ui-card",
        trigger: g as HTMLElement,
      })
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal mb-20 max-w-2xl">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 bg-rose-500 align-middle" />
            Campaign System
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Campaign across every surface.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            From hero film to Instagram Story to in-store display &mdash; every
            deliverable shares the same visual DNA while adapting to its medium.
          </p>
        </div>

        {/* Campaign deliverables grid */}
        <div className="reveal stagger-grid grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Hero Film Frame — large card */}
          <div className="ui-card col-span-1 overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-sm md:col-span-7 md:p-12">
            <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
              Hero Film Frame
            </div>
            <div className="flex items-center justify-center py-12 md:py-20">
              <div className="relative">
                {/* Cosmetics jar representation */}
                <div
                  className="h-40 w-40 rounded-full md:h-52 md:w-52"
                  style={{
                    background: "radial-gradient(circle at 40% 35%, #ec4899, #d4a574 60%, #1a0a14 100%)",
                    boxShadow: "0 0 80px 20px rgba(236,72,153,0.15), 0 0 160px 60px rgba(212,165,116,0.08)",
                  }}
                />
                {/* Ambient glow */}
                <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-pink-500/10 to-amber-400/5 blur-2xl" />
              </div>
            </div>
          </div>

          {/* Right column: Instagram Story + Product Grid */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-5">
            {/* Instagram Story */}
            <div className="ui-card overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm">
              <div className="mb-4 text-[10px] uppercase tracking-[0.25em] text-white/30">
                Instagram Story &mdash; 9:16
              </div>
              <div className="mx-auto flex aspect-[9/16] max-h-[280px] items-center justify-center rounded-2xl border border-white/5 bg-gradient-to-b from-pink-500/10 via-rose-400/5 to-amber-400/10">
                <div className="text-center">
                  <div
                    className="mx-auto mb-4 h-16 w-16 rounded-full"
                    style={{
                      background: "radial-gradient(circle at 40% 35%, #ec4899, #d4a574)",
                    }}
                  />
                  <div className="font-display text-xs font-medium tracking-[0.2em] text-white/40">
                    SWIPE UP
                  </div>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="ui-card overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm">
              <div className="mb-4 text-[10px] uppercase tracking-[0.25em] text-white/30">
                Product Grid
              </div>
              <div className="flex items-center justify-center gap-6 py-6">
                {[
                  { color: "#ec4899", size: "h-12 w-12" },
                  { color: "#d4a574", size: "h-14 w-14" },
                  { color: "#fda4af", size: "h-12 w-12" },
                ].map((product, i) => (
                  <div
                    key={i}
                    className={`${product.size} rounded-full`}
                    style={{
                      background: `radial-gradient(circle at 35% 30%, ${product.color}, ${product.color}44)`,
                      boxShadow: `0 0 20px 4px ${product.color}15`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Wide card — In-Store Display */}
          <div className="ui-card col-span-1 overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm md:col-span-12">
            <div className="relative flex items-center justify-center py-14 md:py-20">
              {/* Soft pink glow behind text */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-32 w-96 rounded-full bg-pink-500/[0.06] blur-[60px]" />
              </div>
              <div className="relative text-center">
                <div className="mb-2 text-[10px] uppercase tracking-[0.25em] text-white/25">
                  In-Store Display
                </div>
                <div className="font-display text-2xl font-medium tracking-[0.15em] text-white/60 md:text-4xl">
                  AURA &mdash; REDEFINE YOUR GLOW
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Campaign principles */}
        <div className="reveal mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              label: "Glassmorphism",
              desc: "Frosted surfaces with soft blur and warm-tinted fills create an ethereal, luxurious feel across all digital touchpoints.",
            },
            {
              label: "Warm Gradient Accents",
              desc: "Pink \u2192 Rose Gold \u2192 Amber gradient applied to product halos, CTAs, and motion trails for sensory warmth.",
            },
            {
              label: "Editorial Layout",
              desc: "Fashion-magazine composition with generous whitespace, asymmetric grids, and type-forward hierarchy.",
            },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-sm"
            >
              <div className="mb-3 text-xs uppercase tracking-[0.2em] text-pink-400">
                {c.label}
              </div>
              <p className="text-sm leading-relaxed text-white/40">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
