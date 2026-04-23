"use client";

import { Instagram, Linkedin, Figma } from "lucide-react";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-12 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-3">
          <div className="font-display text-lg tracking-[0.2em]">STUDIO</div>

          <ul className="flex flex-wrap items-center justify-start gap-6 md:justify-center">
            {nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor="hover"
                  className="text-sm text-[#f0ede8]/70 transition hover:text-[#f0ede8]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 md:justify-end">
            {[
              { Icon: Figma, label: "Behance" },
              { Icon: Instagram, label: "Instagram" },
              { Icon: Linkedin, label: "LinkedIn" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                data-cursor="hover"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-[#c8ff00] hover:text-[#c8ff00]"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-xs uppercase tracking-[0.18em] text-[#f0ede8]/50 md:flex-row md:items-center">
          <div>&copy; 2025 Studio. All rights reserved.</div>
          <div>Crafted with obsession.</div>
        </div>
      </div>
    </footer>
  );
}
