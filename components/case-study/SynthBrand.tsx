"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

const colors = [
  { name: "Synth Purple", hex: "#a855f7", class: "bg-[#a855f7]" },
  { name: "Electric Blue", hex: "#3b82f6", class: "bg-[#3b82f6]" },
  { name: "Neon Violet", hex: "#7c3aed", class: "bg-[#7c3aed]" },
  { name: "Deep Space", hex: "#0d0d1a", class: "bg-[#0d0d1a]" },
  { name: "Signal White", hex: "#f0ede8", class: "bg-[#f0ede8]" },
  { name: "Waveform Gray", hex: "#1a1a3d", class: "bg-[#1a1a3d]" },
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

export default function SynthBrand() {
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
            A brand that listens.
          </h2>
        </div>

        {/* Logo */}
        <div className="reveal mb-24">
          <div className="flex flex-col items-center justify-center gap-10 rounded-3xl border border-white/5 bg-[#050510] p-16 md:p-24">
            {/* S lettermark with waveform-inspired shape */}
            <div className="relative">
              <div className="flex h-28 w-28 items-center justify-center rounded-full md:h-36 md:w-36"
                style={{
                  background: "linear-gradient(135deg, #a855f7, #3b82f6)",
                  padding: "3px",
                }}
              >
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#050510]">
                  <span className="font-display text-5xl font-medium text-white md:text-6xl">
                    S
                  </span>
                </div>
              </div>
              {/* Glow */}
              <div className="pointer-events-none absolute -inset-16 rounded-full bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-purple-500/10 blur-3xl" />
            </div>

            {/* CSS Waveform / equalizer bars */}
            <div className="flex items-end gap-1">
              {[12, 28, 20, 36, 16, 40, 24, 32, 14, 38, 22, 30, 18, 34, 26, 20, 36, 14, 28, 22].map(
                (h, i) => (
                  <div
                    key={i}
                    className="w-1.5 rounded-full md:w-2"
                    style={{
                      height: `${h}px`,
                      background: `linear-gradient(to top, #a855f7, #3b82f6)`,
                      opacity: 0.5 + (h / 40) * 0.5,
                    }}
                  />
                )
              )}
            </div>

            <div className="text-center">
              <div className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                synth audio
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.4em] text-white/30">
                Creative Audio Platform
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-white/35">
            Logomark &mdash; gradient circle encodes the brand&apos;s sonic DNA.
            The waveform equalizer pulses with the brand&apos;s rhythm.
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
                  style={{
                    fontFamily:
                      t.family === "Inter"
                        ? "var(--font-inter)"
                        : "var(--font-space-grotesk)",
                  }}
                >
                  {t.sample}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Color Palette */}
        <div className="reveal">
          <h3 className="mb-10 text-xs uppercase tracking-[0.2em] text-blue-400">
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
                  <div className="text-sm font-medium text-white/70">
                    {c.name}
                  </div>
                  <div className="font-mono text-xs text-white/30">{c.hex}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Gradient bar */}
          <div className="mt-12 overflow-hidden rounded-2xl">
            <div className="h-24 w-full bg-gradient-to-r from-purple-500 via-blue-500 to-violet-600 md:h-32" />
          </div>
          <p className="mt-4 text-center text-sm text-white/35">
            Primary brand gradient &mdash; purple to blue to violet, derived
            from audio frequency spectrum visualization.
          </p>
        </div>
      </div>
    </section>
  );
}
