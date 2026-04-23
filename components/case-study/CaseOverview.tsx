"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { fadeUp, registerGsap, prefersReducedMotion } from "@/lib/animations";

interface MetaItem {
  label: string;
  value: string;
}

interface OverviewBlock {
  label: string;
  color: string;
  text: string;
}

interface CaseOverviewProps {
  meta: MetaItem[];
  eyebrowColor: string;
  headline: string;
  blocks: OverviewBlock[];
}

export default function CaseOverview({ meta, eyebrowColor, headline, blocks }: CaseOverviewProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const metaRow = sectionRef.current?.querySelector(".meta-row");
      const headCol = sectionRef.current?.querySelector(".head-col");
      const blockEls = sectionRef.current?.querySelectorAll(".ov-block");

      if (metaRow) {
        gsap.from(metaRow.children, {
          y: 20, opacity: 0, stagger: 0.06, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: metaRow, start: "top 85%" },
        });
      }
      if (headCol) {
        gsap.from(headCol, {
          y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: headCol, start: "top 85%" },
        });
      }
      if (blockEls?.length) {
        gsap.from(blockEls, {
          y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: blockEls[0], start: "top 85%" },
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
      <div className="mx-auto max-w-[1200px]">
        <div className="meta-row mb-20 grid grid-cols-2 gap-6 border-b border-white/5 pb-12 md:grid-cols-5">
          {meta.map((m) => (
            <div key={m.label}>
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/35">{m.label}</div>
              <div className="mt-2 text-sm font-medium text-white/80">{m.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          <div className="head-col md:col-span-5">
            <div className="h-eyebrow mb-4 text-white/40">
              <span className="mr-3 inline-block h-px w-8 align-middle" style={{ backgroundColor: eyebrowColor }} />
              Overview
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
              {headline}
            </h2>
          </div>

          <div className="space-y-8 md:col-span-6 md:col-start-7">
            {blocks.map((b) => (
              <div key={b.label} className="ov-block">
                <h3 className="mb-3 text-xs uppercase tracking-[0.2em]" style={{ color: b.color }}>
                  {b.label}
                </h3>
                <p className="text-base leading-relaxed text-white/55">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
