"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

const colors = [
  { name: "Nexora Blue", hex: "#3b82f6", class: "bg-blue-500" },
  { name: "Nexora Violet", hex: "#8b5cf6", class: "bg-purple-500" },
  { name: "Nexora Cyan", hex: "#06b6d4", class: "bg-cyan-500" },
  { name: "Deep Black", hex: "#050510", class: "bg-[#050510]" },
  { name: "Surface", hex: "#0f0f1a", class: "bg-[#0f0f1a]" },
  { name: "Pure White", hex: "#f0ede8", class: "bg-[#f0ede8]" },
];

const typeStyles = [
  {
    label: "Display",
    family: "Space Grotesk",
    weight: "500",
    sample: "Aa",
    size: "text-7xl md:text-8xl",
  },
  {
    label: "Heading",
    family: "Space Grotesk",
    weight: "400",
    sample: "Aa",
    size: "text-5xl md:text-6xl",
  },
  {
    label: "Body",
    family: "Inter",
    weight: "300",
    sample: "Aa",
    size: "text-3xl md:text-4xl",
  },
  {
    label: "Caption",
    family: "Inter",
    weight: "400",
    sample: "Aa",
    size: "text-xl md:text-2xl",
  },
];

export default function NexoraBrand() {
  const sectionRef = useRef<HTMLElement>(null);
  const colorsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    staggerChildren(colorsRef.current, {
      selector: ".color-chip",
      trigger: colorsRef.current,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal mb-20">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 bg-purple-500 align-middle" />
            Brand Identity
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Built to move, designed to last.
          </h2>
        </div>

        {/* Logo */}
        <div className="reveal mb-24">
          <div className="flex items-center justify-center rounded-3xl border border-white/5 bg-[#050510] p-16 md:p-24">
            <div className="relative">
              {/* Logomark placeholder — abstract N shape */}
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 md:h-28 md:w-28">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 opacity-90" />
                  <div className="absolute inset-[3px] flex items-center justify-center rounded-2xl bg-[#050510]">
                    <span className="font-display text-4xl font-medium text-white md:text-5xl">
                      N
                    </span>
                  </div>
                </div>
                <div>
                  <div className="font-display text-3xl font-medium tracking-[-0.02em] md:text-5xl">
                    nexora
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.4em] text-white/30">
                    Financial Technology
                  </div>
                </div>
              </div>
              {/* Glow */}
              <div className="pointer-events-none absolute -inset-20 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 blur-3xl" />
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-white/35">
            Logomark &mdash; gradient border encodes the brand&apos;s motion DNA.
            The negative-space N stays sharp at any scale.
          </p>
        </div>

        {/* Typography */}
        <div className="reveal mb-24">
          <h3 className="mb-10 text-xs uppercase tracking-[0.2em] text-purple-400">
            Typography
          </h3>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 md:grid-cols-2">
            {typeStyles.map((t) => (
              <div
                key={t.label}
                className="flex flex-col justify-between bg-[#050510] p-8 md:p-10"
              >
                <div>
                  <div className="mb-1 text-[10px] uppercase tracking-[0.25em] text-white/30">
                    {t.label}
                  </div>
                  <div className="text-xs text-white/50">
                    {t.family} &middot; {t.weight}
                  </div>
                </div>
                <div
                  className={`mt-6 font-display ${t.size} font-${t.weight === "300" ? "light" : t.weight === "500" ? "medium" : "normal"} bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent`}
                  style={{ fontFamily: t.family === "Inter" ? "var(--font-inter)" : "var(--font-space-grotesk)" }}
                >
                  {t.sample}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Color Palette */}
        <div className="reveal">
          <h3 className="mb-10 text-xs uppercase tracking-[0.2em] text-cyan-400">
            Color System
          </h3>
          <div
            ref={colorsRef}
            className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
          >
            {colors.map((c) => (
              <div key={c.hex} className="color-chip group" data-cursor="hover">
                <div
                  className={`aspect-[3/4] rounded-2xl border border-white/5 transition-transform duration-500 group-hover:-translate-y-1 ${c.class}`}
                />
                <div className="mt-3">
                  <div className="text-sm font-medium text-white/70">{c.name}</div>
                  <div className="font-mono text-xs text-white/30">{c.hex}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Gradient bar */}
          <div className="mt-12 overflow-hidden rounded-2xl">
            <div className="h-24 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 md:h-32" />
          </div>
          <p className="mt-4 text-center text-sm text-white/35">
            Primary brand gradient &mdash; used across hero surfaces, motion
            trails, and UI accents.
          </p>
        </div>
      </div>
    </section>
  );
}
