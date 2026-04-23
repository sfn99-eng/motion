"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";

const materials = [
  { name: "Glass", color: "bg-gradient-to-br from-white/20 to-white/5", border: "border-white/10" },
  { name: "Aluminum", color: "bg-gradient-to-br from-gray-400/30 to-gray-600/10", border: "border-gray-400/10" },
  { name: "Fabric", color: "bg-gradient-to-br from-stone-500/30 to-stone-700/10", border: "border-stone-500/10" },
  { name: "Silicon", color: "bg-gradient-to-br from-purple-500/20 to-purple-700/5", border: "border-purple-500/10" },
];

export default function PulseProduct() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    staggerChildren(cardsRef.current, {
      selector: ".product-card",
      trigger: cardsRef.current,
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
            <span className="mr-3 inline-block h-px w-8 bg-violet-500 align-middle" />
            Product Shots
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Crafted in light and shadow.
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Hero Shot */}
          <div className="product-card col-span-1 overflow-hidden rounded-3xl border border-white/5 bg-[#050510] p-10 md:col-span-6 md:p-16">
            <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
              Hero Shot
            </div>
            <div className="flex items-center justify-center py-12 md:py-20">
              <div className="relative">
                {/* Headset silhouette */}
                <div
                  className="h-24 w-56 rounded-[2rem] bg-[#0a0a0a] md:h-32 md:w-72"
                  style={{
                    boxShadow:
                      "0 0 60px 15px rgba(124,58,237,0.2), 0 0 120px 40px rgba(124,58,237,0.08), inset 0 0 30px 5px rgba(124,58,237,0.05)",
                    border: "1px solid rgba(124,58,237,0.25)",
                  }}
                >
                  {/* Visor slit */}
                  <div className="absolute left-1/2 top-1/2 h-[2px] w-3/4 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-purple-400/60 to-transparent" />
                </div>
                {/* Ambient glow underneath */}
                <div className="absolute -bottom-8 left-1/2 h-4 w-40 -translate-x-1/2 rounded-full bg-purple-500/20 blur-xl" />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-6">
            {/* Exploded View */}
            <div className="product-card overflow-hidden rounded-3xl border border-white/5 bg-[#050510] p-10">
              <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
                Exploded View
              </div>
              <div className="flex flex-col items-center gap-3 py-8">
                {[
                  { w: "w-48 md:w-56", color: "bg-gradient-to-r from-purple-500/20 to-violet-500/10", label: "Outer Shell" },
                  { w: "w-40 md:w-48", color: "bg-gradient-to-r from-purple-400/15 to-violet-400/8", label: "Display Array" },
                  { w: "w-32 md:w-40", color: "bg-gradient-to-r from-purple-300/12 to-violet-300/6", label: "Sensor Module" },
                  { w: "w-24 md:w-32", color: "bg-gradient-to-r from-purple-200/10 to-violet-200/5", label: "Processor Board" },
                  { w: "w-16 md:w-24", color: "bg-gradient-to-r from-purple-100/8 to-violet-100/4", label: "Battery Core" },
                ].map((layer, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div
                      className={`h-3 ${layer.w} rounded-full border border-white/5 ${layer.color}`}
                    />
                    <span className="hidden text-[9px] uppercase tracking-[0.15em] text-white/20 md:inline">
                      {layer.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Material Study */}
            <div className="product-card overflow-hidden rounded-3xl border border-white/5 bg-[#050510] p-10">
              <div className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
                Material Study
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {materials.map((mat) => (
                  <div key={mat.name} className="text-center">
                    <div
                      className={`mx-auto aspect-square w-full max-w-[80px] rounded-2xl border ${mat.border} ${mat.color}`}
                    />
                    <div className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/35">
                      {mat.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
