"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { registerGsap, prefersReducedMotion } from "@/lib/animations";

interface Principle {
  name: string;
  description: string;
  easing?: string;
}

interface Token {
  token: string;
  value: string;
  use: string;
}

interface CaseMotionProps {
  eyebrowLabel: string;
  eyebrowColor: string;
  headline: string;
  description: string;
  principles: Principle[];
  tokens: Token[];
  tokenLabel?: string;
  accentColor: string;
  orbColors: [string, string];
}

export default function CaseMotion({
  eyebrowLabel,
  eyebrowColor,
  headline,
  description,
  principles,
  tokens,
  tokenLabel = "Motion Tokens",
  accentColor,
  orbColors,
}: CaseMotionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const heading = sectionRef.current?.querySelector(".motion-heading");
      const cards = sectionRef.current?.querySelectorAll(".motion-card");
      const tokenBlock = sectionRef.current?.querySelector(".token-block");

      if (heading) {
        gsap.from(heading, {
          y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 85%" },
        });
      }
      if (cards?.length) {
        gsap.from(cards, {
          y: 50, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: cards[0], start: "top 85%" },
        });
      }
      if (tokenBlock) {
        gsap.from(tokenBlock, {
          y: 30, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: tokenBlock, start: "top 85%" },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-1/4 top-1/4 h-[500px] w-[500px] rounded-full opacity-[0.06] blur-[100px]"
          style={{ background: `radial-gradient(circle, ${orbColors[0]}, transparent 70%)`, animation: "orb 12s ease-in-out infinite" }}
        />
        <div
          className="absolute -right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full opacity-[0.05] blur-[80px]"
          style={{ background: `radial-gradient(circle, ${orbColors[1]}, transparent 70%)`, animation: "orb 16s ease-in-out infinite reverse" }}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="motion-heading mb-20 max-w-2xl">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 align-middle" style={{ backgroundColor: eyebrowColor }} />
            {eyebrowLabel}
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            {headline}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">{description}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {principles.map((p, i) => (
            <div
              key={p.name}
              className="motion-card group relative overflow-hidden rounded-2xl border border-white/5 bg-[#050510] p-8 transition-all duration-500 md:p-10"
              style={{ ["--accent" as string]: accentColor }}
              data-cursor="hover"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `linear-gradient(to bottom, ${accentColor}08, transparent)` }}
              />
              <div className="pointer-events-none absolute inset-0 border border-transparent rounded-2xl transition-all duration-500 group-hover:border-current opacity-0 group-hover:opacity-30" style={{ borderColor: accentColor }} />

              <div className="relative">
                <div className="mb-6 font-display text-6xl font-light text-white/10">0{i + 1}</div>
                <h3 className="mb-4 font-display text-2xl font-medium">{p.name}</h3>
                <p className="mb-6 text-sm leading-relaxed text-white/45">{p.description}</p>
                {p.easing && (
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/25">
                      <span>Easing</span>
                      <span className="font-mono" style={{ color: `${accentColor}99` }}>{p.easing}</span>
                    </div>
                    <div className="relative h-1 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="absolute left-0 top-0 h-full w-0 rounded-full group-hover:w-full"
                        style={{ transition: `width 1.5s ${p.easing}`, background: `linear-gradient(to right, ${accentColor}, ${orbColors[1]})` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="token-block mt-20 overflow-hidden rounded-2xl border border-white/5 bg-[#050510]">
          <div className="border-b border-white/5 px-8 py-5">
            <h3 className="text-xs uppercase tracking-[0.2em] text-white/40">{tokenLabel}</h3>
          </div>
          <div className="grid grid-cols-1 divide-y divide-white/5 md:grid-cols-3 md:divide-x md:divide-y-0">
            {tokens.map((t) => (
              <div key={t.token} className="px-8 py-6">
                <div className="font-mono text-sm" style={{ color: accentColor }}>{t.token}</div>
                <div className="mt-1 font-display text-2xl font-medium">{t.value}</div>
                <div className="mt-2 text-xs text-white/35">{t.use}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
