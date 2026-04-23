"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { registerGsap, prefersReducedMotion } from "@/lib/animations";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface Metric {
  metric: string;
  label: string;
  detail: string;
}

interface Quote {
  text: string;
  name: string;
  role: string;
  initials: string;
}

interface CaseResultsProps {
  headline: string;
  description: string;
  metrics: Metric[];
  awards: string[];
  quote: Quote;
  metricGradient: string;
  accentColor: string;
  ctaGradient: string;
  glowColor: string;
}

export default function CaseResults({
  headline,
  description,
  metrics,
  awards,
  quote,
  metricGradient,
  accentColor,
  ctaGradient,
  glowColor,
}: CaseResultsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const reveals = sectionRef.current?.querySelectorAll(".reveal");
      reveals?.forEach((el) => {
        gsap.from(el, {
          y: 35, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      const items = metricsRef.current?.querySelectorAll(".metric-card");
      if (items?.length) {
        gsap.from(items, {
          y: 50, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: metricsRef.current, start: "top 80%" },
        });
      }

      const awardEls = sectionRef.current?.querySelectorAll(".award-row");
      if (awardEls?.length) {
        gsap.from(awardEls, {
          x: -20, opacity: 0, stagger: 0.08, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: awardEls[0], start: "top 85%" },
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
          className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
          style={{ background: `radial-gradient(circle, ${glowColor}10, transparent 70%)` }}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="reveal mb-20 max-w-2xl">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 bg-emerald-500 align-middle" />
            Results
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            {headline}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">{description}</p>
        </div>

        <div
          ref={metricsRef}
          className="mb-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 md:grid-cols-2 lg:grid-cols-4"
        >
          {metrics.map((r) => (
            <div key={r.label} className="metric-card bg-[#050510] p-8 md:p-10">
              <div className="font-display text-4xl font-medium md:text-5xl">
                <span style={{ backgroundImage: metricGradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {r.metric}
                </span>
              </div>
              <div className="mt-3 text-sm font-medium text-white/70">{r.label}</div>
              <div className="mt-2 text-xs leading-relaxed text-white/30">{r.detail}</div>
            </div>
          ))}
        </div>

        <div className="reveal mb-20">
          <h3 className="mb-8 text-xs uppercase tracking-[0.2em]" style={{ color: accentColor }}>
            Recognition
          </h3>
          <div className="divide-y divide-white/5">
            {awards.map((a) => (
              <div
                key={a}
                className="award-row group flex items-center justify-between py-5 transition-colors"
                data-cursor="hover"
              >
                <span className="text-base text-white/60 transition-colors group-hover:text-white/90">{a}</span>
                <ArrowUpRight size={16} className="text-white/15 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/50" />
              </div>
            ))}
          </div>
        </div>

        <div className="reveal rounded-3xl border border-white/5 bg-[#050510] p-10 md:p-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 font-display text-5xl" style={{ color: `${accentColor}50` }}>&ldquo;</div>
            <p className="font-display text-xl font-light leading-relaxed text-white/70 md:text-2xl">
              {quote.text}
            </p>
            <div className="mt-10 flex flex-col items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full border font-display text-sm"
                style={{ borderColor: `${accentColor}50`, backgroundColor: `${accentColor}15` }}
              >
                {quote.initials}
              </div>
              <div>
                <div className="font-medium text-white/80">{quote.name}</div>
                <div className="text-sm text-white/35">{quote.role}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal mt-20 flex items-center justify-center gap-6">
          <Link
            href="/#contact"
            data-cursor="hover"
            className="group inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.15em] transition-opacity hover:opacity-90"
            style={{ backgroundImage: ctaGradient }}
          >
            Start a Project
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
