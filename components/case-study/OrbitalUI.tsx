"use client";

import { useEffect, useRef } from "react";
import { fadeUp, staggerChildren } from "@/lib/animations";
import { ArrowUpRight, ArrowDownRight, Activity, BarChart3, Users, Zap } from "lucide-react";

const kpis = [
  { label: "Active Users", value: "12,847", change: "+8.3%", up: true },
  { label: "Revenue", value: "$2.4M", change: "+12.1%", up: true },
  { label: "Conversion", value: "4.2%", change: "+0.8%", up: true },
  { label: "Churn", value: "1.1%", change: "-0.3%", up: true },
];

const channels = [
  { name: "Direct", value: 78 },
  { name: "Organic", value: 62 },
  { name: "Referral", value: 41 },
  { name: "Social", value: 28 },
];

const events = [
  { icon: Users, name: "New signup — acme.co", time: "2m ago", color: "text-indigo-400" },
  { icon: BarChart3, name: "Report generated", time: "5m ago", color: "text-violet-400" },
  { icon: Zap, name: "Alert triggered — CPU > 90%", time: "12m ago", color: "text-amber-400" },
  { icon: Activity, name: "Pipeline completed", time: "18m ago", color: "text-emerald-400" },
];

export default function OrbitalUI() {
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
            <span className="mr-3 inline-block h-px w-8 bg-indigo-500 align-middle" />
            UI Design
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            A dashboard that teaches itself.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/45">
            Glass surfaces, indigo gradients, and purposeful motion transform a
            data-heavy analytics platform into something users look forward to
            opening.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="reveal overflow-hidden rounded-3xl border border-white/[0.06] bg-[#050510] p-6 md:p-10">
          {/* Top bar */}
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500">
                <span className="font-display text-xs font-medium">O</span>
              </div>
              <span className="font-display text-sm font-medium">Orbital</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-20 rounded-lg bg-white/5" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-500/30 border border-white/10" />
            </div>
          </div>

          {/* Welcome */}
          <div className="mb-8">
            <div className="font-display text-2xl font-medium md:text-3xl">
              Analytics Overview
            </div>
            <div className="mt-1 text-sm text-white/40">Last 30 days</div>
          </div>

          {/* KPI row */}
          <div className="stagger-grid mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="ui-card rounded-2xl border border-white/5 bg-white/[0.02] p-5 backdrop-blur-sm"
              >
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                  {kpi.label}
                </div>
                <div className="mt-2 font-display text-2xl font-medium">
                  {kpi.value}
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs">
                  {kpi.up ? (
                    <ArrowUpRight size={12} className="text-emerald-400" />
                  ) : (
                    <ArrowDownRight size={12} className="text-red-400" />
                  )}
                  <span className={kpi.up ? "text-emerald-400" : "text-red-400"}>
                    {kpi.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart + Side card row */}
          <div className="stagger-grid mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Chart card — large */}
            <div className="ui-card col-span-1 rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm md:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.15em] text-white/40">
                  Revenue Trend
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] text-white/30">
                  30D
                </span>
              </div>
              <div className="relative h-40">
                <svg
                  viewBox="0 0 400 120"
                  className="h-full w-full"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="orbitalLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                    <linearGradient id="orbitalFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,95 C25,90 50,80 80,75 C110,70 130,85 160,65 C190,45 220,55 260,35 C300,15 340,25 370,12 C385,8 395,10 400,8"
                    fill="none"
                    stroke="url(#orbitalLine)"
                    strokeWidth="2"
                  />
                  <path
                    d="M0,95 C25,90 50,80 80,75 C110,70 130,85 160,65 C190,45 220,55 260,35 C300,15 340,25 370,12 C385,8 395,10 400,8 L400,120 L0,120 Z"
                    fill="url(#orbitalFill)"
                  />
                </svg>
                {/* Dot */}
                <div className="absolute right-0 top-[6%] h-3 w-3 rounded-full border-2 border-violet-400 bg-[#050510]">
                  <div className="absolute inset-0 animate-ping rounded-full bg-violet-400 opacity-30" />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-white/25">
                <span>Mar 17</span>
                <span>Mar 31</span>
                <span>Apr 16</span>
              </div>
            </div>

            {/* Top Channels */}
            <div className="ui-card rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm">
              <div className="mb-5 text-xs uppercase tracking-[0.15em] text-white/40">
                Top Channels
              </div>
              <div className="space-y-5">
                {channels.map((ch) => (
                  <div key={ch.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="text-white/60">{ch.name}</span>
                      <span className="text-white/40">{ch.value}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                        style={{ width: `${ch.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Events */}
          <div className="stagger-grid rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm">
            <div className="mb-4 text-xs uppercase tracking-[0.15em] text-white/40">
              Recent Events
            </div>
            <div className="space-y-4">
              {events.map((ev) => (
                <div
                  key={ev.name}
                  className="ui-card flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                      <ev.icon size={14} className={ev.color} />
                    </div>
                    <span className="text-sm text-white/60">{ev.name}</span>
                  </div>
                  <span className="text-xs text-white/25">{ev.time}</span>
                </div>
              ))}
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
              label: "Indigo Gradient",
              desc: "Indigo-500 to Violet-500 gradient applied to key interactive elements — progress bars, active states, and CTAs.",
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
              <div className="mb-3 text-xs uppercase tracking-[0.2em] text-indigo-400">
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
