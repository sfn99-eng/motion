"use client";

import { useEffect, useRef } from "react";

export function useMagnetic<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.setAttribute("data-magnetic", "");

    const onLeave = () => {
      el.style.transform = "";
    };

    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseleave", onLeave);
      el.removeAttribute("data-magnetic");
    };
  }, []);

  return ref;
}
