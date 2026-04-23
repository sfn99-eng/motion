"use client";

import { useCallback, useRef, createContext, useContext } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations";

interface TransitionContextValue {
  navigateTo: (href: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateTo: () => {},
});

export function useTransition() {
  return useContext(TransitionContext);
}

export default function TransitionOverlay({ children }: { children: React.ReactNode }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const isAnimating = useRef(false);

  const navigateTo = useCallback(
    (href: string) => {
      if (isAnimating.current) return;

      if (prefersReducedMotion() || !overlayRef.current || !contentRef.current) {
        router.push(href);
        return;
      }

      isAnimating.current = true;
      const overlay = overlayRef.current;
      const content = contentRef.current;

      // Phase 1: cover the screen completely, THEN navigate
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

      // Fade content out while bringing overlay to full opacity
      tl.to(content, { opacity: 0, y: -8, duration: 0.3 })
        .to(overlay, { opacity: 1, duration: 0.25 }, 0.15)
        .call(() => {
          // Overlay is now fully opaque — safe to navigate
          // Hide content so nothing flashes behind the overlay
          gsap.set(content, { visibility: "hidden" });

          router.push(href);

          // Phase 2: wait for new page to render behind the overlay
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

              // Make content visible again but still transparent
              gsap.set(content, { visibility: "visible", opacity: 0, y: 12 });

              // Reveal: fade overlay out while fading new content in
              gsap
                .timeline({
                  defaults: { ease: "power2.out" },
                  onComplete: () => {
                    isAnimating.current = false;
                    gsap.set(content, { clearProps: "all" });
                    gsap.set(overlay, { clearProps: "all", opacity: 0 });
                  },
                })
                .to(overlay, { opacity: 0, duration: 0.4 }, 0.15)
                .to(content, { opacity: 1, y: 0, duration: 0.5 }, 0);
            })
          );
        });
    },
    [router]
  );

  return (
    <TransitionContext.Provider value={{ navigateTo }}>
      <div ref={contentRef}>{children}</div>

      <div
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-[9998]"
        style={{ backgroundColor: "#0a0a0a", opacity: 0 }}
      />
    </TransitionContext.Provider>
  );
}
