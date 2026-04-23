"use client";

import { useEffect, useRef } from "react";
import { fadeUp } from "@/lib/animations";

const barHeights = [
  18, 32, 24, 40, 14, 36, 28, 44, 20, 38, 16, 42, 26, 34, 12, 46, 22, 30,
  48, 18, 36, 24, 40, 14, 44, 28, 34, 20, 42, 16,
];

export default function SynthVisual() {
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
            Audio-Reactive Visuals
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            Visualizing frequency.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Every visual in the Synth identity is derived from sound &mdash;
            waveforms, spectrograms, and particle fields that pulse with the
            energy of audio data.
          </p>
        </div>

        {/* Showcase grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Large hero piece — animated waveform */}
          <div className="reveal group relative col-span-1 aspect-[16/10] overflow-hidden rounded-3xl border border-white/5 bg-[#030308] md:col-span-8">
            <div className="absolute inset-0 flex items-end justify-center pb-16 md:pb-20">
              <div className="flex items-end gap-[3px] md:gap-1">
                {barHeights.map((h, i) => (
                  <div
                    key={i}
                    className="waveform-bar w-1.5 rounded-full md:w-2"
                    style={{
                      height: `${h}px`,
                      background: "linear-gradient(to top, #a855f7, #3b82f6)",
                      animation: `waveform-pulse ${1.2 + (i % 5) * 0.3}s ease-in-out infinite`,
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            </div>
            {/* Glow */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-t from-purple-500/10 to-transparent blur-3xl" />
            {/* Label */}
            <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.25em] text-white/25">
              Audio Waveform &mdash; Real-time FFT Visualization
            </div>
          </div>

          {/* Smaller pieces */}
          <div className="col-span-1 flex flex-col gap-6 md:col-span-4">
            {/* Spectrogram */}
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-32 w-32 overflow-hidden rounded-lg">
                  <div
                    className="h-full w-full"
                    style={{
                      background: `
                        linear-gradient(
                          180deg,
                          rgba(168,85,247,0.05) 0%,
                          rgba(59,130,246,0.15) 10%,
                          rgba(168,85,247,0.08) 20%,
                          rgba(59,130,246,0.2) 30%,
                          rgba(124,58,237,0.12) 40%,
                          rgba(168,85,247,0.06) 50%,
                          rgba(59,130,246,0.18) 60%,
                          rgba(124,58,237,0.1) 70%,
                          rgba(168,85,247,0.15) 80%,
                          rgba(59,130,246,0.08) 90%,
                          rgba(124,58,237,0.2) 100%
                        )
                      `,
                    }}
                  />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Spectrogram
              </div>
            </div>

            {/* Particle Field */}
            <div className="reveal group relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#030308]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-5 gap-4">
                  {Array.from({ length: 15 }).map((_, i) => (
                    <div
                      key={i}
                      className="particle-dot rounded-full"
                      style={{
                        width: `${4 + (i % 3) * 3}px`,
                        height: `${4 + (i % 3) * 3}px`,
                        background:
                          i % 2 === 0
                            ? "#a855f7"
                            : "#3b82f6",
                        opacity: 0.3 + (i % 4) * 0.15,
                        animation: `particle-pulse ${2 + (i % 4) * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.15}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                Particle Field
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
                style={{ animation: "synth-pulse 3s ease-in-out infinite" }}
              />
              <div className="font-display text-lg font-light tracking-[0.3em] text-white/20">
                SONIC BRAND FILM &mdash; 01:15
              </div>
              <div className="mt-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium text-white/80">
                &ldquo;Where sound finds its shape.&rdquo;
              </div>
              <div
                className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                style={{ animation: "synth-pulse 3s ease-in-out infinite 1.5s" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes waveform-pulse {
          0%,
          100% {
            transform: scaleY(1);
          }
          50% {
            transform: scaleY(0.4);
          }
        }
        @keyframes particle-pulse {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.4);
          }
        }
        @keyframes synth-pulse {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
