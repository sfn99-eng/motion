"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, categories } from "@/lib/data";
import { fadeUp, staggerChildren } from "@/lib/animations";
import { useTransition } from "@/components/TransitionOverlay";

export default function Work() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { navigateTo } = useTransition();

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  useEffect(() => {
    fadeUp(headingRef.current, { trigger: headingRef.current });
  }, []);

  useEffect(() => {
    staggerChildren(gridRef.current, {
      selector: ".work-card",
      trigger: gridRef.current,
    });
  }, [filtered]);

  return (
    <section id="work" className="relative px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div ref={headingRef} className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="h-eyebrow mb-4 text-[#f0ede8]/60">
              <span className="mr-3 inline-block h-px w-8 bg-[#c8ff00] align-middle" />
              Selected Work
            </div>
            <h2 className="h-section font-display">Selected Work.</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                data-cursor="hover"
                onClick={() => setFilter(c)}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                  filter === c
                    ? "border-[#c8ff00] bg-[#c8ff00] text-[#0a0a0a]"
                    : "border-white/15 text-[#f0ede8]/70 hover:border-white/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8"
        >
          {filtered.map((p, i) => {
            const large = p.size === "large";
            const colSpan = large ? "md:col-span-8" : "md:col-span-4";
            const aspect = large ? "aspect-[16/10]" : "aspect-[4/5]";
            // Alternate offset for magazine feel
            const offset =
              i % 4 === 2 ? "md:col-start-5" : "";
            return (
              <a
                key={p.id}
                href={`/work/${p.id}`}
                onClick={(e) => { e.preventDefault(); navigateTo(`/work/${p.id}`); }}
                data-cursor="view"
                className={`work-card group relative block ${colSpan} ${offset}`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-2xl border border-white/5 transition-all duration-500 group-hover:-translate-y-2 group-hover:border-[#c8ff00]/40 group-hover:shadow-[0_0_60px_-15px_rgba(200,255,0,0.35)] ${aspect}`}
                  style={{ background: p.gradient }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute left-6 top-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#f0ede8]/80">
                    <span className="rounded-full border border-white/30 px-3 py-1">
                      {p.category}
                    </span>
                    <span>{p.year}</span>
                  </div>
                  <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-6">
                    <div>
                      <h3 className="font-display text-2xl font-medium leading-tight md:text-4xl">
                        {p.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#f0ede8]/50">{p.tagline}</p>
                    </div>
                    <span className="inline-flex translate-y-2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#c8ff00] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      View Case <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
