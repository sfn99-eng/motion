"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

export default function TerraVisual() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    staggerChildren(gridRef.current, {
      selector: ".visual-card",
      trigger: gridRef.current,
    });
  }, []);

  const heatMapColors = [
    ["#34d399", "#34d399", "#6ee7b7", "#fbbf24"],
    ["#34d399", "#6ee7b7", "#fbbf24", "#f59e0b"],
    ["#6ee7b7", "#fbbf24", "#f59e0b", "#ef4444"],
    ["#fbbf24", "#f59e0b", "#ef4444", "#ef4444"],
  ];

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal mb-20 max-w-2xl">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 bg-teal-500 align-middle" />
            Visual Language
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            The visual language of urgency.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Earth tones, data density, and calibrated color shifts create a
            visual system that makes climate urgency tangible without resorting
            to sensationalism.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Large Earth card */}
          <div className="visual-card group relative col-span-1 aspect-[16/10] overflow-hidden rounded-3xl border border-white/5 bg-[#030308] md:col-span-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Earth */}
                <div
                  className="h-56 w-56 rounded-full md:h-72 md:w-72"
                  style={{
                    background:
                      "radial-gradient(circle at 40% 35%, #34d399 0%, #065f46 35%, #1e3a5f 65%, #0f172a 100%)",
                    boxShadow:
                      "0 0 80px 20px rgba(52,211,153,0.1), 0 0 160px 60px rgba(30,58,95,0.08), inset -20px -20px 40px rgba(0,0,0,0.3)",
                    animation: "terraFloat 8s ease-in-out infinite",
                  }}
                >
                  {/* Land mass suggestions */}
                  <div
                    className="absolute left-[25%] top-[20%] h-12 w-16 rounded-full opacity-20 blur-[3px]"
                    style={{ background: "radial-gradient(ellipse, #6ee7b7, transparent)" }}
                  />
                  <div
                    className="absolute left-[55%] top-[35%] h-8 w-10 rounded-full opacity-15 blur-[2px]"
                    style={{ background: "radial-gradient(ellipse, #6ee7b7, transparent)" }}
                  />
                  <div
                    className="absolute left-[30%] top-[55%] h-14 w-20 rounded-full opacity-15 blur-[3px]"
                    style={{ background: "radial-gradient(ellipse, #6ee7b7, transparent)" }}
                  />
                </div>
                {/* Atmosphere ring */}
                <div
                  className="absolute left-1/2 top-1/2 h-[17rem] w-[17rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] md:h-[21rem] md:w-[21rem]"
                />
                <div
                  className="absolute left-1/2 top-1/2 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03] md:h-[23rem] md:w-[23rem]"
                />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.25em] text-white/25">
              Earth &mdash; Key Visual
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-4">
            {/* Heat Map */}
            <div className="visual-card group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-8">
                <div className="mb-2 text-[10px] uppercase tracking-[0.25em] text-white/30">
                  Heat Map
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {heatMapColors.map((row, ri) =>
                    row.map((color, ci) => (
                      <div
                        key={`${ri}-${ci}`}
                        className="h-10 w-10 rounded-md transition-transform duration-300 group-hover:scale-105"
                        style={{
                          backgroundColor: color,
                          opacity: 0.7 + (ri + ci) * 0.03,
                        }}
                      />
                    ))
                  )}
                </div>
                <div className="mt-3 flex w-full items-center justify-between px-1 text-[9px] text-white/20">
                  <span>Cool</span>
                  <span>Hot</span>
                </div>
              </div>
            </div>

            {/* Rising Waters */}
            <div className="visual-card group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
                  Rising Waters
                </div>
                <div className="relative h-32 w-full overflow-hidden rounded-xl border border-white/5">
                  {/* Sky */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] to-[#1e3a5f]" />
                  {/* Water level */}
                  <div
                    className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-teal-600/60 to-teal-400/20 transition-all duration-1000 group-hover:h-[55%]"
                    style={{ height: "40%" }}
                  >
                    {/* Wave line */}
                    <div className="absolute left-0 top-0 w-full">
                      <svg viewBox="0 0 200 8" className="w-full" preserveAspectRatio="none">
                        <path
                          d="M0,4 C25,2 50,6 75,4 C100,2 125,6 150,4 C175,2 200,6 200,4"
                          fill="none"
                          stroke="rgba(94,234,212,0.4)"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>
                  </div>
                  {/* Land silhouette */}
                  <div className="absolute bottom-[38%] left-[15%] h-6 w-16 rounded-t-lg bg-white/[0.06]" />
                  <div className="absolute bottom-[38%] left-[55%] h-10 w-12 rounded-t-lg bg-white/[0.04]" />
                </div>
                <div className="mt-3 text-[10px] text-white/20">
                  Hover to see projected rise
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic strip */}
        <div className="reveal mt-16 overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
          <div className="flex items-center justify-center py-20 md:py-28">
            <div className="text-center">
              <div
                className="mx-auto mb-6 h-px w-32 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
                style={{ animation: "terraPulse 3s ease-in-out infinite" }}
              />
              <div className="font-display text-lg font-light tracking-[0.3em] text-white/20">
                ANIMATED DOCUMENTARY &mdash; 03:00
              </div>
              <div className="mt-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium text-white/80">
                The data speaks. We gave it a voice.
              </div>
              <div
                className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-teal-500 to-transparent"
                style={{ animation: "terraPulse 3s ease-in-out infinite 1.5s" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes terraFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes terraPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
