"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-md bg-[#0a0a0a]/70 border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
          <a
            href="/"
            data-cursor="hover"
            className="font-display text-lg font-medium tracking-[0.2em]"
          >
            STUDIO
          </a>

          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor="hover"
                  className="link-underline text-sm tracking-wide text-[#f0ede8]/80 transition hover:text-[#f0ede8]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/#contact"
            data-cursor="hover"
            data-magnetic
            className="hidden rounded-full border border-[#c8ff00] px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#c8ff00] transition hover:bg-[#c8ff00] hover:text-[#0a0a0a] md:inline-block"
          >
            Start a Project
          </a>

          <button
            aria-label="Open menu"
            data-cursor="hover"
            className="md:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu size={26} />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-[#0a0a0a] transition-opacity duration-500 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-6 py-5">
            <span className="font-display text-lg tracking-[0.2em]">STUDIO</span>
            <button
              aria-label="Close menu"
              data-cursor="hover"
              onClick={() => setOpen(false)}
            >
              <X size={28} />
            </button>
          </div>
          <ul className="flex flex-1 flex-col items-start justify-center gap-8 px-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-5xl"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-6">
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="inline-block rounded-full border border-[#c8ff00] px-6 py-3 text-sm uppercase tracking-[0.2em] text-[#c8ff00]"
              >
                Start a Project
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
