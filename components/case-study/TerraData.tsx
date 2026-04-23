"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

export default function TerraData() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    staggerChildren(gridRef.current, {
      selector: ".data-card",
      trigger: gridRef.current,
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
            <span className="mr-3 inline-block h-px w-8 bg-emerald-500 align-middle" />
            Data Visualization
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Data that demands attention.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Static charts become animated narratives. Every data point earns its
            place on screen, revealing trends through movement rather than
            density.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Temperature Anomaly — large card */}
          <div className="data-card col-span-1 overflow-hidden rounded-3xl border border-white/5 bg-[#050510] p-6 md:col-span-8 md:p-10">
            <div className="mb-2 text-xs uppercase tracking-[0.15em] text-emerald-400">
              Temperature Anomaly
            </div>
            <div className="mb-1 text-sm text-white/35">
              Global mean surface temperature deviation from 1951-1980 baseline
            </div>
            <div className="relative mt-6 h-52">
              <svg
                viewBox="0 0 400 160"
                className="h-full w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="terraAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Grid lines */}
                <line x1="0" y1="40" x2="400" y2="40" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="80" x2="400" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="120" x2="400" y2="120" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                {/* Area fill */}
                <path
                  d="M0,130 C30,128 60,125 100,120 C140,115 170,110 200,100 C230,90 260,75 300,55 C330,40 360,25 400,10 L400,160 L0,160 Z"
                  fill="url(#terraAreaFill)"
                />
                {/* Line */}
                <path
                  d="M0,130 C30,128 60,125 100,120 C140,115 170,110 200,100 C230,90 260,75 300,55 C330,40 360,25 400,10"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                />
                {/* Endpoint dot */}
                <circle cx="400" cy="10" r="4" fill="#050510" stroke="#34d399" strokeWidth="2" />
              </svg>
              {/* Pulsing end dot overlay */}
              <div className="absolute right-0 top-[4%] h-3 w-3 rounded-full border-2 border-emerald-400 bg-[#050510]">
                <div className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-30" />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-white/25">
              <span>1950</span>
              <span>1980</span>
              <span>2000</span>
              <span>2023</span>
            </div>
          </div>

          {/* Right column — 2 smaller cards */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-4">
            {/* Carbon Trajectory */}
            <div className="data-card flex-1 overflow-hidden rounded-3xl border border-white/5 bg-[#050510] p-6">
              <div className="mb-1 text-xs uppercase tracking-[0.15em] text-teal-400">
                Carbon Trajectory
              </div>
              <div className="mb-4 text-[11px] text-white/30">
                CO2 emissions by decade (Gt)
              </div>
              <div className="flex items-end justify-between gap-3 px-2 pt-4">
                {[
                  { h: "25%", label: "80s" },
                  { h: "38%", label: "90s" },
                  { h: "52%", label: "00s" },
                  { h: "70%", label: "10s" },
                  { h: "90%", label: "20s" },
                ].map((bar) => (
                  <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                    <div className="w-full overflow-hidden rounded-t-md" style={{ height: "100px" }}>
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-teal-600 to-emerald-400"
                        style={{ height: bar.h, marginTop: `calc(100% - ${bar.h})` }}
                      />
                    </div>
                    <span className="text-[10px] text-white/25">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ice Coverage */}
            <div className="data-card flex-1 overflow-hidden rounded-3xl border border-white/5 bg-[#050510] p-6">
              <div className="mb-1 text-xs uppercase tracking-[0.15em] text-emerald-300">
                Ice Coverage
              </div>
              <div className="mb-4 text-[11px] text-white/30">
                Arctic sea ice extent decline
              </div>
              <div className="flex items-center justify-center gap-6 pt-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="h-16 w-16 rounded-full border border-white/10 bg-white/[0.12]" />
                  <span className="text-[10px] text-white/25">1980</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="h-11 w-11 rounded-full border border-white/10 bg-white/[0.08]" />
                  <span className="text-[10px] text-white/25">2000</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="h-7 w-7 rounded-full border border-white/10 bg-white/[0.04]" />
                  <span className="text-[10px] text-white/25">2023</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
