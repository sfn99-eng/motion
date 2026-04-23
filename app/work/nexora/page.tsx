import type { Metadata } from "next";
import CaseHero from "@/components/case-study/CaseHero";
import CaseOverview from "@/components/case-study/CaseOverview";
import NexoraBrand from "@/components/case-study/NexoraBrand";
import NexoraUI from "@/components/case-study/NexoraUI";
import Nexora3D from "@/components/case-study/Nexora3D";
import CaseMotion from "@/components/case-study/CaseMotion";
import CaseResults from "@/components/case-study/CaseResults";
import NextProject from "@/components/case-study/NextProject";
import { nexora as cfg, getNextProject } from "@/lib/case-studies";

const next = getNextProject(cfg.id);

export const metadata: Metadata = {
  title: "Nexora — Motion Identity System | STUDIO",
  description: cfg.subtitle,
};

export default function NexoraCaseStudy() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <CaseHero title={cfg.title} subtitle={cfg.subtitle} category={cfg.category} year={cfg.year} gradient={cfg.gradient} orbs={cfg.orbs} />
      <CaseOverview meta={cfg.meta} eyebrowColor={cfg.eyebrowColor} headline={cfg.overviewHeadline} blocks={cfg.blocks} />
      <NexoraBrand />
      <CaseMotion eyebrowLabel={cfg.motionLabel} eyebrowColor={cfg.eyebrowColor} headline={cfg.motionHeadline} description={cfg.motionDescription} principles={cfg.principles} tokens={cfg.tokens} accentColor={cfg.accentColor} orbColors={cfg.orbColors} />
      <NexoraUI />
      <Nexora3D />
      <CaseResults headline={cfg.resultsHeadline} description={cfg.resultsDescription} metrics={cfg.metrics} awards={cfg.awards} quote={cfg.quote} metricGradient={cfg.metricGradient} accentColor={cfg.accentColor} ctaGradient={cfg.ctaGradient} glowColor={cfg.glowColor} />
      <NextProject id={next.id} name={next.name} category={next.category} tagline={next.tagline} gradient={next.gradient} accentColor={next.accentColor} />
    </main>
  );
}
