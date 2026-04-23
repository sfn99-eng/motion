"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { stats } from "@/lib/data";
import { countUp, fadeUp } from "@/lib/animations";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fadeUp(sectionRef.current?.querySelector(".about-head") ?? null, {
      trigger: sectionRef.current,
    });
    const nums = statsRef.current?.querySelectorAll<HTMLElement>(".stat-num");
    nums?.forEach((n, i) => {
      const target = stats[i]?.value ?? 0;
      countUp(n, target, 2);
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 md:grid-cols-12 md:gap-20">
        <div className="about-head md:col-span-7">
          <div className="h-eyebrow mb-4 text-[#f0ede8]/60">
            <span className="mr-3 inline-block h-px w-8 bg-[#c8ff00] align-middle" />
            About
          </div>
          <h2 className="h-section font-display mb-10">
            A studio obsessed with making things move.
          </h2>
          <div className="max-w-xl space-y-5 text-base leading-relaxed text-[#f0ede8]/70 md:text-lg">
            <p>
              We are a tight-knit team of motion designers, 3D artists, and
              storytellers. Every project we take on is treated like our own
              brand — nothing ships until it is undeniable.
            </p>
            <p>
              Our philosophy is simple: motion should feel inevitable. Not
              decorative, not random. Every frame should earn its place and move
              the story forward.
            </p>
            <p>
              We partner with ambitious brands that want more than a render —
              they want a system that scales across every surface, from hero
              film to a 30-frame UI microinteraction.
            </p>
          </div>

          <a
            href="#contact"
            data-cursor="hover"
            className="group mt-12 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium uppercase tracking-[0.18em] transition hover:border-[#c8ff00] hover:text-[#c8ff00]"
          >
            Meet the Studio
            <ArrowUpRight
              size={16}
              className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <div
            ref={statsRef}
            className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-10"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl font-medium md:text-6xl">
                  <span className="stat-num">0</span>
                  <span className="text-[#c8ff00]">{s.suffix}</span>
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[#f0ede8]/60">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0c]">
            <div className="gradient-orb absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div className="h-eyebrow text-[#f0ede8]/70">
                Studio Signal — Live
              </div>
              <div className="flex items-center gap-2 text-xs text-[#c8ff00]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#c8ff00]" />
                Online
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
