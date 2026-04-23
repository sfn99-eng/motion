"use client";

import { useEffect, useRef } from "react";
import { fadeUp } from "@/lib/animations";

export default function Aura3D() {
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
            <span className="mr-3 inline-block h-px w-8 bg-amber-500 align-middle" />
            Textures
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Textures you can almost feel.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            CGI textures crafted to trigger a sensory response. Cream, gold
            foil, and glass &mdash; rendered with subsurface scattering and
            caustics so real they blur the line between digital and physical.
          </p>
        </div>

        {/* Texture showcase grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Large — liquid/cream texture */}
          <div className="reveal group relative col-span-1 aspect-[16/10] overflow-hidden rounded-3xl border border-white/5 bg-[#1a0a14] md:col-span-8">
            <div className="absolute inset-0">
              {/* Multiple overlapping radial gradients for fluid organic look */}
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse at 25% 30%, rgba(236,72,153,0.25) 0%, transparent 50%),
                    radial-gradient(ellipse at 70% 60%, rgba(212,165,116,0.3) 0%, transparent 45%),
                    radial-gradient(ellipse at 45% 70%, rgba(253,164,175,0.15) 0%, transparent 50%),
                    radial-gradient(ellipse at 60% 25%, rgba(236,72,153,0.12) 0%, transparent 40%),
                    radial-gradient(ellipse at 30% 55%, rgba(245,240,232,0.08) 0%, transparent 35%)
                  `,
                }}
              />
              {/* Animated shimmer overlay */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: "linear-gradient(135deg, transparent 30%, rgba(212,165,116,0.15) 45%, transparent 55%, rgba(253,164,175,0.1) 70%, transparent 80%)",
                  animation: "shimmer 8s ease-in-out infinite",
                }}
              />
            </div>
            <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.25em] text-white/25">
              Liquid Texture &mdash; Cream &amp; Gold
            </div>
          </div>

          {/* Smaller pieces */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-4">
            {/* Gold Foil */}
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#1a0a14]">
              <div className="absolute inset-0">
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(160deg, #1a0a14 0%, #2a1a10 20%, #d4a574 45%, #b8935f 50%, #2a1a10 65%, #1a0a14 100%)",
                    opacity: 0.6,
                  }}
                />
                {/* Subtle noise texture via repeating gradient */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(212,165,116,0.05) 2px, rgba(212,165,116,0.05) 4px)",
                  }}
                />
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Gold Foil
              </div>
            </div>

            {/* Glass Refraction */}
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#1a0a14]">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Blurred pink circle behind glass */}
                <div
                  className="absolute h-40 w-40 rounded-full bg-pink-500/30 blur-[40px]"
                  style={{ top: "30%", left: "30%" }}
                />
                {/* Glass surface */}
                <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(255,255,255,0.03) 100%)",
                    }}
                  />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Glass Refraction
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic strip */}
        <div className="reveal mt-16 overflow-hidden rounded-3xl border border-white/5 bg-[#1a0a14]">
          <div className="flex items-center justify-center py-20 md:py-28">
            <div className="text-center">
              <div
                className="mx-auto mb-6 h-px w-32 bg-gradient-to-r from-transparent via-pink-500 to-transparent"
                style={{ animation: "pulse 3s ease-in-out infinite" }}
              />
              <div className="font-display text-lg font-light tracking-[0.3em] text-white/20">
                CAMPAIGN FILM &mdash; 00:45
              </div>
              <div className="mt-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium text-white/80">
                &ldquo;Redefine your glow.&rdquo;
              </div>
              <div
                className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                style={{ animation: "pulse 3s ease-in-out infinite 1.5s" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes shimmer {
          0%, 100% { transform: translateX(-5%) translateY(-5%); }
          50% { transform: translateX(5%) translateY(5%); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
