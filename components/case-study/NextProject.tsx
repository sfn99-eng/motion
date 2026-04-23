"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { registerGsap, prefersReducedMotion } from "@/lib/animations";
import { ArrowRight } from "lucide-react";
import { useTransition } from "@/components/TransitionOverlay";

interface NextProjectProps {
  id: string;
  name: string;
  category: string;
  tagline?: string;
  gradient?: string;
  accentColor: string;
}

export default function NextProject({
  id,
  name,
  category,
  tagline,
  gradient,
  accentColor,
}: NextProjectProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { navigateTo } = useTransition();

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      navigateTo(`/work/${id}`);
    },
    [id, navigateTo]
  );

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      tl.from(
        sectionRef.current?.querySelector(".next-label") ?? [],
        { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }
      )
        .from(
          lineRef.current ?? [],
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1,
            ease: "power3.inOut",
          },
          0.1
        )
        .from(
          previewRef.current ?? [],
          { y: 40, opacity: 0, scale: 0.97, duration: 0.9, ease: "power3.out" },
          0.2
        )
        .from(
          sectionRef.current?.querySelector(".next-title") ?? [],
          { y: 50, opacity: 0, duration: 0.9, ease: "power3.out" },
          0.3
        )
        .from(
          sectionRef.current?.querySelector(".next-meta") ?? [],
          { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" },
          0.5
        )
        .from(
          sectionRef.current?.querySelector(".next-arrow") ?? [],
          { scale: 0.8, opacity: 0, duration: 0.5, ease: "power3.out" },
          0.5
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5"
    >
      <a
        href={`/work/${id}`}
        onClick={handleClick}
        data-cursor="view"
        className="group block px-6 py-20 md:px-10 md:py-32"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="next-label h-eyebrow mb-6 text-white/30">
            Next Project
          </div>

          <div
            ref={lineRef}
            className="mb-10 h-px w-full"
            style={{
              background: `linear-gradient(to right, ${accentColor}50, ${accentColor}10, transparent)`,
            }}
          />

          {/* Preview block */}
          <div
            ref={previewRef}
            className="relative mb-10 overflow-hidden rounded-2xl border border-white/5 transition-all duration-700 group-hover:scale-[1.02] group-hover:border-white/10"
            style={{
              background: gradient || `linear-gradient(135deg, #111 0%, ${accentColor}20 100%)`,
            }}
          >
            <div className="aspect-[21/9] w-full" />
            {/* Glow on hover */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{
                background: `radial-gradient(ellipse at center, ${accentColor}12, transparent 70%)`,
              }}
            />
            {/* Grain */}
            <div className="grain pointer-events-none" />
          </div>

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="next-title font-display text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-white/70 transition-colors duration-500 group-hover:text-white">
                {name}
              </h2>
              <div className="next-meta mt-4 flex items-center gap-4">
                <span className="text-sm uppercase tracking-[0.18em] text-white/35 transition-colors duration-500 group-hover:text-white/55">
                  {category}
                </span>
                {tagline && (
                  <>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span className="text-sm text-white/25 transition-colors duration-500 group-hover:text-white/45">
                      {tagline}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div
              className="next-arrow flex h-16 w-16 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:scale-110 md:h-20 md:w-20"
              style={{
                borderColor: `${accentColor}25`,
                backgroundColor: "transparent",
              }}
            >
              <ArrowRight
                size={24}
                className="text-white/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-white"
              />
            </div>
          </div>
        </div>
      </a>
    </section>
  );
}
