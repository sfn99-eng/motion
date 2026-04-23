"use client";

import { useEffect, useRef } from "react";
import { services } from "@/lib/data";
import { fadeUp, staggerChildren } from "@/lib/animations";

export default function Services() {
  const headRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fadeUp(headRef.current, { trigger: headRef.current });
    staggerChildren(gridRef.current, {
      selector: ".svc-card",
      trigger: gridRef.current,
    });
  }, []);

  return (
    <section id="services" className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div ref={headRef} className="mb-16 max-w-3xl">
          <div className="h-eyebrow mb-4 text-[#f0ede8]/60">
            <span className="mr-3 inline-block h-px w-8 bg-[#c8ff00] align-middle" />
            What We Do
          </div>
          <h2 className="h-section font-display">What We Do.</h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-px bg-white/5 md:grid-cols-2"
        >
          {services.map((s) => (
            <div
              key={s.number}
              data-cursor="hover"
              className="svc-card group relative bg-[#0a0a0a] p-10 transition duration-500 hover:bg-[#0d0d0d] md:p-14"
            >
              <div className="pointer-events-none absolute inset-0 border border-transparent opacity-0 transition duration-500 group-hover:border-[#c8ff00]/40 group-hover:opacity-100 group-hover:shadow-[inset_0_0_80px_-20px_rgba(200,255,0,0.25)]" />
              <div className="relative flex flex-col gap-8">
                <span className="font-display text-6xl font-light text-[#c8ff00] md:text-7xl">
                  {s.number}
                </span>
                <h3 className="font-display text-3xl font-medium md:text-4xl">
                  {s.name}
                </h3>
                <p className="max-w-md text-base leading-relaxed text-[#f0ede8]/65">
                  {s.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.details.map((d) => (
                    <li
                      key={d}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#f0ede8]/50 transition group-hover:border-[#c8ff00]/30 group-hover:text-[#f0ede8]/70"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
