"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";
import { ArrowUpRight, ArrowDownRight, Wallet, CreditCard, TrendingUp, Send } from "lucide-react";

export default function NexoraUI() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => fadeUp(el as HTMLElement, { trigger: el as HTMLElement }));
    const grids = sectionRef.current?.querySelectorAll(".stagger-grid");
    grids?.forEach((g) =>
      staggerChildren(g as HTMLElement, {
        selector: ".ui-card",
        trigger: g as HTMLElement,
      })
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal mb-20 max-w-2xl">
          <div className="h-eyebrow mb-4 text-white/40">
            <span className="mr-3 inline-block h-px w-8 bg-cyan-500 align-middle" />
            UI Design
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            A dashboard that feels like the future.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Glass surfaces, ambient gradients, and purposeful motion transform a
            data-heavy fintech dashboard into something users actually enjoy
            opening.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="reveal overflow-hidden rounded-3xl border border-white/[0.06] bg-[#050510] p-6 md:p-10">
          {/* Top bar */}
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500">
                <span className="font-display text-xs font-medium">N</span>
              </div>
              <span className="font-display text-sm font-medium">Nexora</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-20 rounded-lg bg-white/5" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 border border-white/10" />
            </div>
          </div>

          {/* Welcome + Balance */}
          <div className="mb-8">
            <div className="text-sm text-white/40">Good morning, Alex</div>
            <div className="mt-1 font-display text-3xl font-medium md:text-4xl">
              $84,291
              <span className="text-lg text-white/30">.50</span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1 text-emerald-400">
                <ArrowUpRight size={14} /> +12.4%
              </span>
              <span className="text-white/30">this month</span>
            </div>
          </div>

          {/* Quick actions */}
          <div className="stagger-grid mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { icon: Send, label: "Send", color: "from-blue-500/20 to-blue-500/5" },
              { icon: Wallet, label: "Deposit", color: "from-purple-500/20 to-purple-500/5" },
              { icon: CreditCard, label: "Cards", color: "from-cyan-500/20 to-cyan-500/5" },
              { icon: TrendingUp, label: "Invest", color: "from-emerald-500/20 to-emerald-500/5" },
            ].map((a) => (
              <div
                key={a.label}
                className="ui-card group flex flex-col items-center gap-2 rounded-2xl border border-white/5 bg-gradient-to-b p-5 backdrop-blur-sm transition-all duration-300 hover:border-white/10 hover:bg-white/[0.03]"
                style={{ backgroundImage: `linear-gradient(to bottom, var(--tw-gradient-stops))` }}
                data-cursor="hover"
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${a.color} border border-white/5`}>
                  <a.icon size={18} className="text-white/70" />
                </div>
                <span className="text-xs text-white/50">{a.label}</span>
              </div>
            ))}
          </div>

          {/* Cards row */}
          <div className="stagger-grid grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Chart card */}
            <div className="ui-card col-span-1 rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm md:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.15em] text-white/40">
                  Portfolio Performance
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] text-white/30">
                  1M
                </span>
              </div>
              {/* Fake chart */}
              <div className="relative h-40">
                <svg
                  viewBox="0 0 400 120"
                  className="h-full w-full"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="chartLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,90 C30,85 60,70 100,65 C140,60 160,75 200,50 C240,25 280,35 320,20 C360,5 380,15 400,10"
                    fill="none"
                    stroke="url(#chartLine)"
                    strokeWidth="2"
                  />
                  <path
                    d="M0,90 C30,85 60,70 100,65 C140,60 160,75 200,50 C240,25 280,35 320,20 C360,5 380,15 400,10 L400,120 L0,120 Z"
                    fill="url(#chartFill)"
                  />
                </svg>
                {/* Dot */}
                <div className="absolute right-0 top-[8%] h-3 w-3 rounded-full border-2 border-cyan-400 bg-[#050510]">
                  <div className="absolute inset-0 animate-ping rounded-full bg-cyan-400 opacity-30" />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-white/25">
                <span>Mar 1</span>
                <span>Mar 15</span>
                <span>Apr 1</span>
              </div>
            </div>

            {/* Recent transactions */}
            <div className="ui-card rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm">
              <div className="mb-4 text-xs uppercase tracking-[0.15em] text-white/40">
                Recent Activity
              </div>
              <div className="space-y-4">
                {[
                  { name: "Apple Inc.", amount: "+$1,204.00", up: true },
                  { name: "Spotify", amount: "-$14.99", up: false },
                  { name: "Transfer", amount: "+$5,000.00", up: true },
                  { name: "AWS", amount: "-$342.18", up: false },
                ].map((tx) => (
                  <div
                    key={tx.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                        {tx.up ? (
                          <ArrowUpRight size={14} className="text-emerald-400" />
                        ) : (
                          <ArrowDownRight size={14} className="text-red-400" />
                        )}
                      </div>
                      <span className="text-sm text-white/60">{tx.name}</span>
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        tx.up ? "text-emerald-400" : "text-white/50"
                      }`}
                    >
                      {tx.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Glass components showcase */}
        <div className="reveal mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              label: "Glass Card",
              desc: "Frosted surfaces with 12px blur, 2% white fill, and 5% white border create depth without weight.",
            },
            {
              label: "Gradient Accents",
              desc: "Blue → Violet → Cyan gradient applied to key interactive elements — buttons, progress bars, active states.",
            },
            {
              label: "Ambient Glow",
              desc: "Soft radial light sources behind primary cards add spatial depth and guide the eye to critical data.",
            },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-sm"
            >
              <div className="mb-3 text-xs uppercase tracking-[0.2em] text-blue-400">
                {c.label}
              </div>
              <p className="text-sm leading-relaxed text-white/40">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
