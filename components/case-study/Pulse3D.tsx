"use client";

import { useEffect, useRef } from "react";
import { fadeUp } from "@/lib/animations";

export default function Pulse3D() {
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
            <span className="mr-3 inline-block h-px w-8 bg-violet-500 align-middle" />
            Hero Render
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            The hero shot.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            One image to anchor the entire launch. Every edge, every reflection,
            every shadow calibrated to make the Pulse XR feel like the future of
            spatial computing.
          </p>
        </div>

        {/* 3D showcase grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Large hero piece — headset shape */}
          <div className="reveal group relative col-span-1 aspect-[16/10] overflow-hidden rounded-3xl border border-white/5 bg-[#030308] md:col-span-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Headset body */}
                <div
                  className="h-28 w-64 rounded-[2.5rem] md:h-36 md:w-80"
                  style={{
                    background: "linear-gradient(135deg, #0f0f14 0%, #1a1a24 50%, #0f0f14 100%)",
                    border: "2px solid transparent",
                    backgroundClip: "padding-box",
                    animation: "float 6s ease-in-out infinite",
                  }}
                >
                  {/* Gradient border overlay */}
                  <div
                    className="absolute -inset-[2px] rounded-[2.5rem]"
                    style={{
                      background: "linear-gradient(135deg, #7c3aed, #a78bfa, #7c3aed)",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      maskComposite: "exclude",
                      WebkitMaskComposite: "xor",
                      padding: "2px",
                      borderRadius: "2.5rem",
                    }}
                  />
                  {/* Visor line */}
                  <div className="absolute left-1/2 top-1/2 h-[2px] w-4/5 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-purple-400/70 to-transparent" />
                  {/* Sensor dots */}
                  <div className="absolute left-[15%] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-violet-400/40" />
                  <div className="absolute right-[15%] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-violet-400/40" />
                </div>
                {/* Glow */}
                <div
                  className="pointer-events-none absolute -inset-16 rounded-full opacity-40 blur-3xl"
                  style={{
                    background: "radial-gradient(circle, rgba(124,58,237,0.3), transparent 70%)",
                  }}
                />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.25em] text-white/25">
              Hero Render &mdash; Keynote Key Visual
            </div>
          </div>

          {/* Smaller pieces */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-4">
            {/* Rim Light Study */}
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-32 w-32">
                  <div
                    className="absolute inset-0 rounded-full bg-[#0a0a10]"
                    style={{
                      boxShadow: "12px -4px 40px 4px rgba(124,58,237,0.35), 12px -4px 80px 10px rgba(124,58,237,0.15)",
                    }}
                  />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Rim Light Study
              </div>
            </div>

            {/* Reflection Map */}
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-32 w-32 overflow-hidden rounded-xl bg-[#0a0a10]">
                  {/* Diagonal reflection streaks */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(135deg, transparent 20%, rgba(124,58,237,0.06) 30%, transparent 40%, rgba(167,139,250,0.04) 55%, transparent 65%, rgba(124,58,237,0.05) 80%, transparent 90%)",
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(225deg, transparent 30%, rgba(255,255,255,0.02) 45%, transparent 55%)",
                    }}
                  />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Reflection Map
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic strip */}
        <div className="reveal mt-16 overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
          <div className="flex items-center justify-center py-20 md:py-28">
            <div className="text-center">
              <div
                className="mx-auto mb-6 h-px w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
                style={{ animation: "pulse 3s ease-in-out infinite" }}
              />
              <div className="font-display text-lg font-light tracking-[0.3em] text-white/20">
                PRODUCT FILM &mdash; 01:30
              </div>
              <div className="mt-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium text-white/80">
                &ldquo;Every curve tells a story.&rdquo;
              </div>
              <div
                className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-violet-500 to-transparent"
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
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
