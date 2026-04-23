"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/lib/data";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden border-t border-white/5 px-6 py-28 md:px-10 md:py-40">
      <div className="grain" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1200px]">
        <div className="mb-16 text-center">
          <div className="h-eyebrow mb-4 text-[#f0ede8]/60">Testimonials</div>
          <h2 className="h-section font-display">What Clients Say.</h2>
        </div>

        <div className="relative min-h-[280px]">
          {testimonials.map((t, i) => {
            const initials = t.name
              .split(" ")
              .map((n) => n[0])
              .join("");
            return (
              <div
                key={i}
                className={`absolute inset-0 flex flex-col items-center text-center transition-opacity duration-700 ${
                  i === active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <Quote
                  size={36}
                  className="mb-8 text-[#c8ff00]"
                  aria-hidden="true"
                />
                <p className="mx-auto max-w-3xl font-display text-2xl font-light leading-relaxed md:text-4xl">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-10 flex flex-col items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#c8ff00]/40 bg-[#0f0f0f] font-display text-lg">
                    {initials}
                  </div>
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-sm text-[#f0ede8]/60">
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              data-cursor="hover"
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all ${
                i === active ? "w-10 bg-[#c8ff00]" : "w-2 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
