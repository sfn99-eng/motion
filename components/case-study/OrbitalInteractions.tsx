"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

export default function OrbitalInteractions() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    staggerChildren(gridRef.current, {
      selector: ".interaction-card",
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
            <span className="mr-3 inline-block h-px w-8 bg-violet-500 align-middle" />
            Interactions
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Micro-interactions that matter.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Every hover, click, and state change is an opportunity to build trust.
            These interactions are tiny &mdash; but they&apos;re the difference
            between software that feels dead and software that feels alive.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {/* 1. Button Press */}
          <div
            className="interaction-card flex flex-col items-center rounded-2xl border border-white/5 bg-[#050510] p-8"
            data-cursor="hover"
          >
            <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
              Button Press
            </div>
            <div className="flex flex-1 items-center justify-center">
              <button
                type="button"
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-8 py-3 text-sm font-medium tracking-wide transition-all duration-150 active:scale-95 active:brightness-110 hover:shadow-[0_0_24px_4px_rgba(99,102,241,0.25)]"
              >
                Submit
              </button>
            </div>
            <div className="mt-6 text-center text-xs leading-relaxed text-white/30">
              Scale-down on press with brightness shift
            </div>
          </div>

          {/* 2. Toggle Switch */}
          <div
            className="interaction-card flex flex-col items-center rounded-2xl border border-white/5 bg-[#050510] p-8"
            data-cursor="hover"
          >
            <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
              Toggle Switch
            </div>
            <div className="flex flex-1 items-center justify-center">
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" className="peer sr-only" defaultChecked />
                <div className="h-7 w-12 rounded-full bg-white/10 transition-colors duration-300 after:absolute after:left-[3px] after:top-[3px] after:h-[22px] after:w-[22px] after:rounded-full after:bg-white after:shadow-md after:transition-all after:duration-300 after:content-[''] peer-checked:bg-indigo-500 peer-checked:after:translate-x-[20px]" />
              </label>
            </div>
            <div className="mt-6 text-center text-xs leading-relaxed text-white/30">
              Smooth transition with indigo active state
            </div>
          </div>

          {/* 3. Progress Bar */}
          <div
            className="interaction-card group flex flex-col items-center rounded-2xl border border-white/5 bg-[#050510] p-8"
            data-cursor="hover"
          >
            <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
              Progress Bar
            </div>
            <div className="flex w-full flex-1 items-center justify-center px-4">
              <div className="w-full">
                <div className="mb-2 flex items-center justify-between text-xs text-white/40">
                  <span>Processing</span>
                  <span className="text-indigo-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    73%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full w-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-1000 ease-out group-hover:w-[73%]"
                  />
                </div>
              </div>
            </div>
            <div className="mt-6 text-center text-xs leading-relaxed text-white/30">
              Animated fill to 73% on hover
            </div>
          </div>

          {/* 4. Data Counter */}
          <div
            className="interaction-card flex flex-col items-center rounded-2xl border border-white/5 bg-[#050510] p-8"
            data-cursor="hover"
          >
            <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
              Data Counter
            </div>
            <div className="flex flex-1 items-center justify-center">
              <div className="text-center">
                <div className="font-display text-4xl font-medium tabular-nums">
                  1,247
                </div>
                <div className="mt-2 flex items-center justify-center gap-1.5 text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                  </span>
                  <span className="text-indigo-400">Live</span>
                </div>
              </div>
            </div>
            <div className="mt-6 text-center text-xs leading-relaxed text-white/30">
              Real-time counter with pulsing indicator
            </div>
          </div>

          {/* 5. Card Expand */}
          <div
            className="interaction-card group flex flex-col items-center rounded-2xl border border-white/5 bg-[#050510] p-8"
            data-cursor="hover"
          >
            <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
              Card Expand
            </div>
            <div className="flex flex-1 items-center justify-center">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5 transition-all duration-500 ease-out group-hover:scale-105 group-hover:border-indigo-500/20 group-hover:shadow-[0_8px_32px_rgba(99,102,241,0.12)]">
                <div className="mb-2 h-2 w-20 rounded bg-white/10" />
                <div className="h-2 w-14 rounded bg-white/5" />
                <div className="mt-3 h-8 w-24 rounded-lg bg-gradient-to-r from-indigo-500/20 to-violet-500/20" />
              </div>
            </div>
            <div className="mt-6 text-center text-xs leading-relaxed text-white/30">
              Scale + shadow elevation on hover
            </div>
          </div>

          {/* 6. Status Dot */}
          <div
            className="interaction-card flex flex-col items-center rounded-2xl border border-white/5 bg-[#050510] p-8"
            data-cursor="hover"
          >
            <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
              Status Dot
            </div>
            <div className="flex flex-1 items-center justify-center">
              <div className="flex items-center gap-3 rounded-full border border-white/5 bg-white/[0.02] px-5 py-2.5">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                </span>
                <span className="text-sm text-white/70">Online</span>
              </div>
            </div>
            <div className="mt-6 text-center text-xs leading-relaxed text-white/30">
              Pulsing green dot with status label
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
