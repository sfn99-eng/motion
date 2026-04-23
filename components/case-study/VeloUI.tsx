"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

export default function VeloUI() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    const grids = sectionRef.current?.querySelectorAll(".stagger-grid");
    grids?.forEach((g) =>
      staggerChildren(g as HTMLElement, {
        selector: ".phone-card",
        trigger: g as HTMLElement,
      })
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_#00e0d0_0%,_transparent_60%)] opacity-[0.06] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="reveal mb-20 max-w-2xl">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 bg-teal-500 align-middle" />
            App Design
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            A mobile experience in motion.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Three key screens showcase the motion system in action &mdash; from
            the home dashboard to ride tracking to trip completion.
          </p>
        </div>

        {/* Phone mockups */}
        <div className="stagger-grid grid grid-cols-1 items-start justify-items-center gap-8 md:grid-cols-3 md:gap-6">
          {/* Phone 1: Home Screen */}
          <div className="phone-card w-full max-w-[300px]">
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#050510] p-3">
              <div className="overflow-hidden rounded-[2rem] bg-[#0a0a14]">
                {/* Status bar */}
                <div className="flex items-center justify-between px-6 pb-1 pt-3">
                  <span className="text-[11px] font-medium text-white/60">9:41</span>
                  <div className="flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <div className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <div className="h-2.5 w-5 rounded-sm bg-white/40" />
                  </div>
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4">
                  <div>
                    <div className="text-xs text-white/40">Good morning,</div>
                    <div className="font-display text-base font-medium text-white/90">
                      Alex
                    </div>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="text-white/60"
                    >
                      <path
                        d="M8 1.5a2 2 0 0 1 2 2v4a2 2 0 1 1-4 0v-4a2 2 0 0 1 2-2Z"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M8 12.5v2M6.5 14.5h3"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>

                {/* Balance card */}
                <div className="mx-4 overflow-hidden rounded-2xl border border-teal-500/20 bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-transparent p-5 backdrop-blur-sm">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-teal-400/60">
                    Ride Credits
                  </div>
                  <div className="mt-2 font-display text-3xl font-medium text-white/90">
                    $247
                    <span className="text-lg text-white/40">.50</span>
                  </div>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-teal-400 to-cyan-300" />
                  </div>
                </div>

                {/* Quick actions */}
                <div className="grid grid-cols-3 gap-3 px-4 py-5">
                  {[
                    { label: "Ride", icon: "M3 12l5-5 4 4 5-5" },
                    { label: "Schedule", icon: "M8 2v4M8 10v4M2 8h4M10 8h4" },
                    { label: "History", icon: "M2 8a6 6 0 1 1 12 0A6 6 0 0 1 2 8ZM8 5v3l2 2" },
                  ].map((action) => (
                    <div
                      key={action.label}
                      className="flex flex-col items-center gap-2"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/5 bg-white/[0.03]">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 16 16"
                          fill="none"
                          className="text-teal-400/80"
                        >
                          <path
                            d={action.icon}
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <span className="text-[10px] text-white/40">
                        {action.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div className="relative mx-4 mb-4 overflow-hidden rounded-2xl border border-white/5 bg-[#0d0d1a]">
                  <div className="relative h-36">
                    {/* Grid pattern for map */}
                    <div
                      className="absolute inset-0 opacity-[0.04]"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                      }}
                    />
                    {/* Roads */}
                    <svg
                      className="absolute inset-0 h-full w-full"
                      viewBox="0 0 300 144"
                      fill="none"
                    >
                      <path
                        d="M0 72h300M150 0v144M50 0l100 144M250 0L150 144"
                        stroke="rgba(255,255,255,0.04)"
                        strokeWidth="1"
                      />
                    </svg>
                    {/* User location dot */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <div className="h-4 w-4 rounded-full border-2 border-teal-400 bg-teal-400/30" />
                        <div className="absolute inset-0 animate-ping rounded-full bg-teal-400 opacity-20" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="flex items-center justify-around border-t border-white/5 px-6 py-4">
                  <div className="h-2 w-2 rounded-full bg-teal-400" />
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-white/30">
              Home
            </div>
          </div>

          {/* Phone 2: Ride in Progress */}
          <div className="phone-card w-full max-w-[300px]">
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#050510] p-3">
              <div className="overflow-hidden rounded-[2rem] bg-[#0a0a14]">
                {/* Status bar */}
                <div className="flex items-center justify-between px-6 pb-1 pt-3">
                  <span className="text-[11px] font-medium text-white/60">9:41</span>
                  <div className="flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <div className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <div className="h-2.5 w-5 rounded-sm bg-white/40" />
                  </div>
                </div>

                {/* Header */}
                <div className="px-6 py-4">
                  <div className="text-xs uppercase tracking-[0.15em] text-teal-400/70">
                    Ride in Progress
                  </div>
                </div>

                {/* Progress ring */}
                <div className="flex flex-col items-center px-6 py-6">
                  <div className="relative flex h-40 w-40 items-center justify-center">
                    <svg
                      viewBox="0 0 160 160"
                      className="absolute inset-0 -rotate-90"
                    >
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke="url(#veloRingGrad)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 70 * 0.75} ${2 * Math.PI * 70 * 0.25}`}
                      />
                      <defs>
                        <linearGradient
                          id="veloRingGrad"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#00e0d0" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="text-center">
                      <div className="font-display text-4xl font-medium text-white/90">
                        3
                      </div>
                      <div className="text-xs text-white/40">min away</div>
                    </div>
                  </div>
                </div>

                {/* Driver info */}
                <div className="mx-4 mb-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border border-white/10">
                      <span className="font-display text-xs font-medium text-teal-400">
                        MR
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white/80">
                        Marco R.
                      </div>
                      <div className="flex items-center gap-1 text-xs text-white/40">
                        <span className="text-teal-400">4.9</span>
                        <span>&middot;</span>
                        <span>Tesla Model 3</span>
                      </div>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="text-white/50"
                      >
                        <path
                          d="M2 3h12v8H4l-2 2V3Z"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Route info */}
                <div className="mx-4 mb-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="h-2 w-2 rounded-full border border-teal-400 bg-teal-400/30" />
                        <div className="h-6 w-px bg-white/10" />
                        <div className="h-2 w-2 rounded-full border border-cyan-400 bg-cyan-400/30" />
                      </div>
                      <div className="flex flex-col gap-3">
                        <div className="text-xs text-white/50">Market St & 5th</div>
                        <div className="text-xs text-white/50">Mission Bay Park</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-white/70">2.4 mi</div>
                      <div className="text-[10px] text-white/30">~8 min</div>
                    </div>
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="flex items-center justify-around border-t border-white/5 px-6 py-4">
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                  <div className="h-2 w-2 rounded-full bg-teal-400" />
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-white/30">
              Ride in Progress
            </div>
          </div>

          {/* Phone 3: Trip Complete */}
          <div className="phone-card w-full max-w-[300px]">
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#050510] p-3">
              <div className="overflow-hidden rounded-[2rem] bg-[#0a0a14]">
                {/* Status bar */}
                <div className="flex items-center justify-between px-6 pb-1 pt-3">
                  <span className="text-[11px] font-medium text-white/60">9:41</span>
                  <div className="flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <div className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <div className="h-2.5 w-5 rounded-sm bg-white/40" />
                  </div>
                </div>

                {/* Header */}
                <div className="px-6 py-4">
                  <div className="text-xs uppercase tracking-[0.15em] text-emerald-400/70">
                    Trip Complete
                  </div>
                </div>

                {/* Checkmark */}
                <div className="flex flex-col items-center px-6 py-6">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-teal-400/40 bg-teal-400/10">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                    >
                      <path
                        d="M10 20l7 7 13-14"
                        stroke="#00e0d0"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="mt-5 font-display text-4xl font-medium text-white/90">
                    $12
                    <span className="text-lg text-white/40">.50</span>
                  </div>
                  <div className="mt-1 text-xs text-white/35">Total fare</div>
                </div>

                {/* Trip summary */}
                <div className="mx-4 mb-4 space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
                    <span className="text-xs text-white/40">Distance</span>
                    <span className="text-xs font-medium text-white/70">2.4 mi</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
                    <span className="text-xs text-white/40">Duration</span>
                    <span className="text-xs font-medium text-white/70">8 min</span>
                  </div>
                </div>

                {/* Rate your ride */}
                <div className="mx-4 mb-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5 text-center">
                  <div className="mb-3 text-xs text-white/40">
                    Rate your ride
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div
                        key={star}
                        className={`h-3.5 w-3.5 rounded-full ${
                          star <= 4
                            ? "bg-teal-400"
                            : "border border-white/10 bg-white/5"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Done button */}
                <div className="mx-4 mb-4">
                  <div className="rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 py-3.5 text-center text-sm font-medium text-white">
                    Done
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="flex items-center justify-around border-t border-white/5 px-6 py-4">
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                  <div className="h-2 w-2 rounded-full bg-teal-400" />
                  <div className="h-2 w-2 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-white/30">
              Trip Complete
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
