"use client";

import { useEffect, useRef } from "react";
import { fadeUp } from "@/lib/animations";

export default function Forma3D() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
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
            Film Design
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            From blueprint to film.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Every frame of the explainer was designed with the precision of an
            architectural drawing &mdash; structural grids, material textures,
            and golden accents that honor the craft of building.
          </p>
        </div>

        {/* Showcase grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Large hero piece — building cross-section */}
          <div className="reveal group relative col-span-1 aspect-[16/10] overflow-hidden rounded-3xl border border-white/5 bg-[#030308] md:col-span-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-64 md:w-80">
                {/* Foundation */}
                <div className="h-px w-full bg-amber-500/50" />
                {/* Ground floor */}
                <div className="flex w-full justify-between">
                  <div className="h-14 w-px bg-white/15" />
                  <div className="h-14 w-px bg-white/10" />
                  <div className="h-14 w-px bg-white/10" />
                  <div className="h-14 w-px bg-white/15" />
                </div>
                <div className="h-px w-full bg-white/15" />
                {/* First floor */}
                <div className="flex w-full justify-between">
                  <div className="h-12 w-px bg-white/15" />
                  <div className="h-12 w-px bg-amber-500/30" />
                  <div className="h-12 w-px bg-amber-500/30" />
                  <div className="h-12 w-px bg-white/15" />
                </div>
                <div className="h-px w-full bg-white/15" />
                {/* Second floor */}
                <div className="flex w-full justify-between">
                  <div className="h-10 w-px bg-white/15" />
                  <div className="h-10 w-px bg-white/10" />
                  <div className="h-10 w-px bg-white/10" />
                  <div className="h-10 w-px bg-white/15" />
                </div>
                <div className="h-px w-full bg-white/15" />
                {/* Third floor */}
                <div className="flex w-full justify-between">
                  <div className="h-10 w-px bg-white/15" />
                  <div className="h-10 w-px bg-white/10" />
                  <div className="h-10 w-px bg-white/10" />
                  <div className="h-10 w-px bg-white/15" />
                </div>
                <div className="h-px w-full bg-amber-500/40" />
                {/* Roof */}
                <div className="flex w-full justify-between">
                  <div className="h-8 w-px bg-white/15" />
                  <div className="h-8 w-px bg-white/15" />
                </div>
                <div className="h-px w-3/4 mx-auto bg-white/15" />
                {/* Accent glow on key structural joint */}
                <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-xl" />
              </div>
            </div>
            {/* Label */}
            <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.25em] text-white/25">
              Building Cross-Section &mdash; Structural Diagram
            </div>
          </div>

          {/* Smaller pieces */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-4">
            {/* Structural Grid */}
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-32 w-32">
                  {/* Fine CSS grid */}
                  <div
                    className="h-full w-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                  {/* Golden intersection point */}
                  <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500 shadow-[0_0_20px_6px_rgba(212,180,131,0.3)]" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Structural Grid
              </div>
            </div>

            {/* Timber Grain */}
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-32 w-32 overflow-hidden rounded-lg">
                  <div
                    className="h-full w-full"
                    style={{
                      background: `
                        repeating-linear-gradient(
                          0deg,
                          rgba(212,180,131,0.06) 0px,
                          rgba(139,105,20,0.08) 2px,
                          rgba(212,180,131,0.04) 4px,
                          rgba(146,113,58,0.06) 6px,
                          transparent 8px,
                          transparent 12px
                        )
                      `,
                      backgroundColor: "rgba(139,105,20,0.08)",
                    }}
                  />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Timber Grain
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic strip */}
        <div className="reveal mt-16 overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
          <div className="flex items-center justify-center py-20 md:py-28">
            <div className="text-center">
              <div
                className="mx-auto mb-6 h-px w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
                style={{ animation: "pulse 3s ease-in-out infinite" }}
              />
              <div className="font-display text-lg font-light tracking-[0.3em] text-white/20">
                EXPLAINER FILM &mdash; 02:00
              </div>
              <div className="mt-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium text-white/80">
                &ldquo;Build what matters.&rdquo;
              </div>
              <div
                className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                style={{ animation: "pulse 3s ease-in-out infinite 1.5s" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
