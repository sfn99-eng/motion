"use client";

import { useEffect, useRef } from "react";
import { fadeUp } from "@/lib/animations";

export default function Nexora3D() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal mb-20 max-w-2xl">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 bg-blue-500 align-middle" />
            3D Visuals
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Dimensional brand elements.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Abstract 3D forms — spheres, tori, and orbital rings — act as
            visual anchors throughout the brand. They rotate, pulse, and
            respond to context, giving Nexora a spatial identity that works
            across screens, stages, and print.
          </p>
        </div>

        {/* 3D showcase grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Large hero piece */}
          <div className="reveal group relative col-span-1 aspect-[16/10] overflow-hidden rounded-3xl border border-white/5 bg-[#030308] md:col-span-8">
            {/* Floating sphere */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div
                  className="h-56 w-56 rounded-full md:h-72 md:w-72"
                  style={{
                    background: "radial-gradient(circle at 35% 35%, #3b82f6, #8b5cf6 50%, #06b6d4 100%)",
                    boxShadow: "0 0 80px 20px rgba(59,130,246,0.15), 0 0 160px 60px rgba(139,92,246,0.08)",
                    animation: "float 6s ease-in-out infinite",
                  }}
                />
                {/* Ring */}
                <div
                  className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] md:h-96 md:w-96"
                  style={{ animation: "spin 20s linear infinite" }}
                />
                <div
                  className="absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04] md:h-[28rem] md:w-[28rem]"
                  style={{ animation: "spin 30s linear infinite reverse" }}
                />
                {/* Orbit dots */}
                <div
                  className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 md:h-96 md:w-96"
                  style={{ animation: "spin 20s linear infinite" }}
                >
                  <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-400 shadow-[0_0_12px_4px_rgba(59,130,246,0.4)]" />
                </div>
                <div
                  className="absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 md:h-[28rem] md:w-[28rem]"
                  style={{ animation: "spin 30s linear infinite reverse" }}
                >
                  <div className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px_3px_rgba(6,182,212,0.4)]" />
                </div>
              </div>
            </div>
            {/* Label */}
            <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.25em] text-white/25">
              Hero Orb &mdash; Brand Film Key Visual
            </div>
          </div>

          {/* Smaller pieces */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-4">
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              {/* Torus shape via CSS */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="h-32 w-32 rounded-full border-[3px] border-transparent"
                  style={{
                    background: "linear-gradient(#030308, #030308) padding-box, linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4) border-box",
                    boxShadow: "0 0 40px 10px rgba(139,92,246,0.1)",
                    animation: "spin 15s linear infinite",
                    borderRadius: "50%",
                    width: "8rem",
                    height: "8rem",
                    borderWidth: "8px",
                  }}
                />
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Orbital Ring
              </div>
            </div>

            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              {/* Grid of small spheres */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-6 w-6 rounded-full"
                      style={{
                        background: `radial-gradient(circle at 35% 35%, ${
                          ["#3b82f6", "#8b5cf6", "#06b6d4"][i % 3]
                        }, transparent)`,
                        opacity: 0.4 + (i % 3) * 0.2,
                        animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Particle System
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic strip */}
        <div className="reveal mt-16 overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
          <div className="flex items-center justify-center py-20 md:py-28">
            <div className="text-center">
              <div
                className="mx-auto mb-6 h-px w-32 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                style={{ animation: "pulse 3s ease-in-out infinite" }}
              />
              <div className="font-display text-lg font-light tracking-[0.3em] text-white/20">
                BRAND FILM &mdash; 00:60
              </div>
              <div className="mt-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium text-white/80">
                &ldquo;Where money moves, Nexora leads.&rdquo;
              </div>
              <div
                className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
                style={{ animation: "pulse 3s ease-in-out infinite 1.5s" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
