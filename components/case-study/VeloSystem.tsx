"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

const curves = [
  {
    name: "velo-ease-out",
    value: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  {
    name: "velo-spring",
    value: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
  {
    name: "velo-linear",
    value: "linear",
  },
];

const components = [
  { name: "Screen Transitions", count: "12 patterns" },
  { name: "Micro-interactions", count: "48 animations" },
  { name: "Loading States", count: "8 variants" },
  { name: "Celebrations", count: "6 moments" },
  { name: "Data Transitions", count: "18 patterns" },
  { name: "Navigation", count: "28 flows" },
];

const formats = ["Lottie JSON", "Figma Prototype", "Dev Spec PDF"];

export default function VeloSystem() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    const grids = sectionRef.current?.querySelectorAll(".stagger-grid");
    grids?.forEach((g) =>
      staggerChildren(g as HTMLElement, {
        selector: ".system-card",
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
            <span className="mr-3 inline-block h-px w-8 bg-teal-500 align-middle" />
            Design System
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            The motion library.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            A complete set of motion primitives, component animations, and
            handoff deliverables &mdash; everything an engineering team needs to
            ship consistent animation at scale.
          </p>
        </div>

        <div className="stagger-grid grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Easing Curves card */}
          <div className="system-card overflow-hidden rounded-2xl border border-white/5 bg-[#050510] p-8 md:p-10">
            <div className="mb-6 text-xs uppercase tracking-[0.2em] text-teal-400">
              Easing Curves
            </div>
            <div className="space-y-6">
              {curves.map((curve) => (
                <div key={curve.name} className="group" data-cursor="hover">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-sm text-white/70">
                      {curve.name}
                    </span>
                  </div>
                  <div className="mb-2 font-mono text-[10px] text-white/25">
                    {curve.value}
                  </div>
                  <div className="relative h-1.5 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="absolute left-0 top-0 h-full w-0 rounded-full bg-gradient-to-r from-teal-400 to-cyan-300 group-hover:w-full"
                      style={{
                        transition: `width 1.5s ${curve.value}`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Component Library card */}
          <div className="system-card overflow-hidden rounded-2xl border border-white/5 bg-[#050510] p-8 md:p-10">
            <div className="mb-6 text-xs uppercase tracking-[0.2em] text-teal-400">
              Component Library
            </div>
            <div className="space-y-0 divide-y divide-white/5">
              {components.map((comp) => (
                <div
                  key={comp.name}
                  className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
                >
                  <span className="text-sm text-white/55">{comp.name}</span>
                  <span className="font-mono text-xs text-teal-400/70">
                    {comp.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Handoff Format card */}
          <div className="system-card overflow-hidden rounded-2xl border border-white/5 bg-[#050510] p-8 md:p-10">
            <div className="mb-6 text-xs uppercase tracking-[0.2em] text-teal-400">
              Handoff Format
            </div>
            <p className="mb-8 text-sm leading-relaxed text-white/40">
              Every animation ships in three formats &mdash; ensuring seamless
              handoff between design, engineering, and QA.
            </p>
            <div className="flex flex-wrap gap-3">
              {formats.map((format) => (
                <div
                  key={format}
                  className="rounded-xl border border-teal-500/20 bg-teal-500/5 px-5 py-3 text-sm font-medium text-teal-400/80"
                >
                  {format}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-xl border border-white/5 bg-white/[0.02] p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border border-teal-500/20">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-teal-400"
                  >
                    <path
                      d="M4 2h6l4 4v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 2v4h4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-white/70">
                    Motion Guidelines v2.4
                  </div>
                  <div className="text-[10px] text-white/30">
                    PDF &middot; 48 pages &middot; Updated weekly
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="reveal mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/5 bg-[#050510] px-8 py-6 md:flex-row">
          <div className="flex items-center gap-4">
            <div className="h-2 w-2 rounded-full bg-teal-400" />
            <span className="text-xs uppercase tracking-[0.25em] text-white/40">
              Motion System &mdash; 120+ Assets
            </span>
          </div>
          <span className="font-display text-sm font-medium text-white/50">
            Move fast. Stay consistent.
          </span>
        </div>
      </div>
    </section>
  );
}
