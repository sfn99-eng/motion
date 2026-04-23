"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
export function registerGsap() {
  if (typeof window === "undefined") return;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type FadeOpts = {
  delay?: number;
  duration?: number;
  y?: number;
  trigger?: Element | null;
  start?: string;
};

export function fadeUp(el: Element | null, opts: FadeOpts = {}) {
  if (!el) return;
  registerGsap();
  const reduced = prefersReducedMotion();
  const {
    delay = 0,
    duration = reduced ? 0.001 : 1,
    y = 40,
    trigger,
    start = "top 85%",
  } = opts;

  gsap.fromTo(
    el,
    { y: reduced ? 0 : y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      delay,
      ease: "power3.out",
      scrollTrigger: trigger
        ? { trigger, start, toggleActions: "play none none none" }
        : undefined,
    }
  );
}

type StaggerOpts = {
  selector?: string;
  stagger?: number;
  y?: number;
  duration?: number;
  trigger?: Element | null;
  start?: string;
};

export function staggerChildren(
  parent: Element | null,
  opts: StaggerOpts = {}
) {
  if (!parent) return;
  registerGsap();
  const reduced = prefersReducedMotion();
  const {
    selector = "> *",
    stagger = 0.1,
    y = 30,
    duration = reduced ? 0.001 : 0.9,
    trigger,
    start = "top 85%",
  } = opts;

  const children = parent.querySelectorAll(selector);
  if (!children.length) return;

  gsap.fromTo(
    children,
    { y: reduced ? 0 : y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger: reduced ? 0 : stagger,
      ease: "power3.out",
      scrollTrigger: trigger
        ? { trigger, start, toggleActions: "play none none none" }
        : undefined,
    }
  );
}

export function countUp(
  el: Element | null,
  target: number,
  duration = 2
) {
  if (!el) return;
  registerGsap();
  const reduced = prefersReducedMotion();
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration: reduced ? 0.001 : duration,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none none",
    },
    onUpdate: () => {
      (el as HTMLElement).textContent = Math.round(obj.val).toString();
    },
  });
}
