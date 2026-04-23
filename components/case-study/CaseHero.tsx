"use client";

import { useEffect, useRef, useMemo } from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsap } from "@/lib/animations";
import { ArrowDown } from "lucide-react";

type Orb = { x: string; y: string; size: number; color: string; opacity: number; blur: number };

interface CaseHeroProps {
  title: string[];
  subtitle: string;
  category: string;
  year: string;
  gradient: string;
  orbs: Orb[];
  gridOpacity?: number;
  gridSize?: number;
}

export default function CaseHero({
  title,
  subtitle,
  category,
  year,
  gradient,
  orbs,
  gridOpacity = 0.03,
  gridSize = 80,
}: CaseHeroProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(orbRef.current, { scale: 0.6, opacity: 0, duration: 2, ease: "power2.out" })
        .from(
          titleRef.current?.querySelectorAll(".word") ?? [],
          { y: 100, opacity: 0, rotateX: 35, stagger: 0.1, duration: 1 },
          0.4
        )
        .from(subtitleRef.current, { y: 25, opacity: 0, duration: 0.8 }, 0.9)
        .from(
          metaRef.current?.children ?? [],
          { y: 15, opacity: 0, stagger: 0.08, duration: 0.6 },
          1.0
        )
        .from(scrollRef.current, { opacity: 0, duration: 0.6 }, 1.3);
    });

    return () => ctx.revert();
  }, []);

  const titleWords = useMemo(
    () =>
      title.map((word, i) => {
        if (word === "—") {
          return (
            <span key={i} className="word inline-block" style={{ backgroundImage: gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              &mdash;
            </span>
          );
        }
        return <span key={i} className="word inline-block">{word}</span>;
      }),
    [title, gradient]
  );

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      <div ref={orbRef} className="pointer-events-none absolute inset-0">
        {orbs.map((orb, i) => (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: orb.x,
              top: orb.y,
              width: orb.size,
              height: orb.size,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 55%)`,
              opacity: orb.opacity,
              filter: `blur(${orb.blur}px)`,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0" style={{ opacity: gridOpacity }}>
        <div
          className="h-full w-full"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: `${gridSize}px ${gridSize}px`,
          }}
        />
      </div>

      <div className="grain" />

      <div className="relative z-10 mx-auto max-w-[1200px] text-center">
        <div ref={metaRef} className="mb-8 flex flex-wrap items-center justify-center gap-3">
          {["Case Study", category, year].map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white/60 backdrop-blur-sm"
            >
              {pill}
            </span>
          ))}
        </div>

        <h1
          ref={titleRef}
          className="font-display text-[clamp(2.5rem,8vw,7rem)] font-medium leading-[0.95] tracking-[-0.03em]"
          style={{ perspective: "800px" }}
        >
          {titleWords.reduce<React.ReactNode[]>((acc, el, i) => {
            if (i > 0) acc.push(" ");
            acc.push(el);
            return acc;
          }, [])}
        </h1>

        <p
          ref={subtitleRef}
          className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/50 md:text-xl"
        >
          {subtitle}
        </p>
      </div>

      <div ref={scrollRef} className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-3 text-white/30">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}
