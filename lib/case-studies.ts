// Centralized data for all case study pages.
// Each page imports its config from here, passing props to shared components.

export interface CaseStudyConfig {
  id: string;
  title: string[];
  subtitle: string;
  category: string;
  year: string;
  gradient: string; // CSS gradient for dash in title
  orbs: { x: string; y: string; size: number; color: string; opacity: number; blur: number }[];
  meta: { label: string; value: string }[];
  eyebrowColor: string;
  overviewHeadline: string;
  blocks: { label: string; color: string; text: string }[];
  motionLabel: string;
  motionHeadline: string;
  motionDescription: string;
  principles: { name: string; description: string; easing?: string }[];
  tokens: { token: string; value: string; use: string }[];
  tokenLabel?: string;
  accentColor: string;
  orbColors: [string, string];
  resultsHeadline: string;
  resultsDescription: string;
  metrics: { metric: string; label: string; detail: string }[];
  awards: string[];
  quote: { text: string; name: string; role: string; initials: string };
  metricGradient: string;
  ctaGradient: string;
  glowColor: string;
}

export const nexora: CaseStudyConfig = {
  id: "nexora",
  title: ["Nexora", "—", "Motion", "Identity", "System"],
  subtitle: "A fintech brand reborn in motion. From static to cinematic — redefining how financial technology feels.",
  category: "Brand Motion",
  year: "2024",
  gradient: "linear-gradient(to right, #60a5fa, #a78bfa, #22d3ee)",
  orbs: [
    { x: "50%", y: "50%", size: 600, color: "#3b82f6", opacity: 0.3, blur: 80 },
    { x: "30%", y: "40%", size: 400, color: "#8b5cf6", opacity: 0.25, blur: 60 },
    { x: "65%", y: "55%", size: 350, color: "#06b6d4", opacity: 0.2, blur: 70 },
  ],
  meta: [
    { label: "Client", value: "Nexora Financial" },
    { label: "Industry", value: "Fintech / Digital Banking" },
    { label: "Services", value: "Brand Motion, 3D, UI Animation" },
    { label: "Timeline", value: "8 weeks" },
    { label: "Year", value: "2024" },
  ],
  eyebrowColor: "#3b82f6",
  overviewHeadline: "Static brands don't survive in motion-first markets.",
  blocks: [
    { label: "The Problem", color: "#60a5fa", text: "Nexora had a strong product but a forgettable brand. Their identity was built for print and pitch decks — flat logos, static guidelines, zero motion. In a market where competitors shipped polished app animations and cinematic launch films, Nexora looked like a bank from 2015." },
    { label: "The Solution", color: "#a78bfa", text: "We rebuilt Nexora's entire visual identity around motion. Starting from the logomark, we created a system of fluid animations, 3D elements, and interaction patterns that carried across brand film, product UI, social media, and investor materials." },
    { label: "The Outcome", color: "#22d3ee", text: "A unified motion language that made Nexora instantly recognizable. The rebrand launched across 20+ touchpoints in one coordinated rollout — app, website, social, investor deck, and a 60-second brand film that became the most-shared fintech brand video of Q2 2024." },
  ],
  motionLabel: "Motion System",
  motionHeadline: "Three principles. One rhythm.",
  motionDescription: "Nexora's motion language is governed by three core principles that ensure consistency whether the animation runs for 200ms in a button or 60 seconds in a brand film.",
  principles: [
    { name: "Fluid", description: "Every transition follows a continuous curve. No hard cuts, no jarring stops. Elements enter and exit as if carried by a current — ease-out on arrival, ease-in on departure.", easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    { name: "Responsive", description: "Motion reacts to user input in real time. Hover states breathe, scroll triggers choreograph reveals, and micro-interactions confirm every action with tactile feedback.", easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
    { name: "Data-Driven", description: "Numbers don't just appear — they count, morph, and pulse. Charts animate from zero, balances update with weighted transitions, and real-time data feels alive.", easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
  ],
  tokens: [
    { token: "duration.fast", value: "150ms", use: "Micro-interactions, hover states" },
    { token: "duration.normal", value: "350ms", use: "Page transitions, reveals" },
    { token: "duration.slow", value: "800ms", use: "Hero entrances, brand moments" },
  ],
  accentColor: "#3b82f6",
  orbColors: ["#8b5cf6", "#3b82f6"],
  resultsHeadline: "Numbers that move.",
  resultsDescription: "The rebrand launched in a single coordinated rollout. Within the first month, Nexora went from a forgettable fintech to the most talked-about brand in their category.",
  metrics: [
    { metric: "3x", label: "Social engagement increase", detail: "Across Instagram, LinkedIn, and X within 30 days of launch" },
    { metric: "94%", label: "Brand recall in survey", detail: "Up from 31% before the rebrand — a 3x improvement" },
    { metric: "20+", label: "Touchpoints launched", detail: "App, web, social, investor deck, retail, and event visuals" },
    { metric: "#1", label: "Most-shared fintech brand film", detail: "Organic reach exceeded paid projections by 4x" },
  ],
  awards: ["Awwwards — Site of the Day", "FWA — Motion of the Month", "D&AD — Graphite Pencil, Brand Identity", "Dribbble — Playoff Winner, Fintech UI"],
  quote: { text: "Studio delivered a brand film that genuinely moved our board. The craftsmanship is on another level — every frame feels intentional. They didn't just animate our logo, they gave our entire brand a heartbeat.", name: "Ava Lindqvist", role: "Head of Brand, Nexora Financial", initials: "AL" },
  metricGradient: "linear-gradient(to right, #60a5fa, #a78bfa, #22d3ee)",
  ctaGradient: "linear-gradient(to right, #3b82f6, #8b5cf6)",
  glowColor: "#3b82f6",
};

export const pulseXr: CaseStudyConfig = {
  id: "pulse-xr",
  title: ["Pulse", "XR", "—", "Product", "CGI", "Film"],
  subtitle: "Photorealism meets spatial computing.",
  category: "Product CGI",
  year: "2024",
  gradient: "linear-gradient(to right, #a78bfa, #c4b5fd)",
  orbs: [
    { x: "50%", y: "45%", size: 550, color: "#7c3aed", opacity: 0.28, blur: 85 },
    { x: "35%", y: "55%", size: 350, color: "#a78bfa", opacity: 0.18, blur: 65 },
  ],
  meta: [
    { label: "Client", value: "Pulse XR Technologies" },
    { label: "Industry", value: "Mixed Reality / Hardware" },
    { label: "Services", value: "Product CGI, 3D Animation" },
    { label: "Timeline", value: "6 weeks" },
    { label: "Year", value: "2024" },
  ],
  eyebrowColor: "#7c3aed",
  overviewHeadline: "A next-generation mixed reality headset.",
  blocks: [
    { label: "The Problem", color: "#a78bfa", text: "Most XR products are presented through technical specs rather than emotional storytelling. Pulse XR needed visuals that conveyed premium hardware quality through cinematic craft, not data sheets." },
    { label: "The Solution", color: "#c4b5fd", text: "We created a cinematic 3D product film using light, material, and motion to elevate perception. Hero shots with dramatic rim lighting, exploded-view breakdowns, and a 90-second product film that made the headset feel inevitable." },
    { label: "The Outcome", color: "#e879f9", text: "Elevated perceived product value, strong visual consistency across all channels, and increased engagement. Pre-orders exceeded projections by 280%." },
  ],
  motionLabel: "CGI Process",
  motionHeadline: "Cinema-grade product animation.",
  motionDescription: "Four pillars guide every render — from a single hero frame to a 90-second product film. The result is CGI that audiences instinctively trust as real.",
  principles: [
    { name: "Slow Cinematic Rotations", description: "Products reveal themselves through patient, deliberate camera orbits that let every surface catch the light." },
    { name: "Macro Close-ups", description: "Depth of field isolates material details — anodized aluminum grain, glass refraction, woven fabric texture — at a level photography can't match." },
    { name: "Light Sweeps", description: "Choreographed light passes reveal form and contour, creating drama from geometry alone." },
  ],
  tokens: [
    { token: "render.quality", value: "4K 60fps", use: "Final delivery spec for all product films" },
    { token: "lighting.setup", value: "3-Point Cinematic", use: "Key, rim, and ambient fill per shot" },
    { token: "material.passes", value: "PBR + SSS + Caustics", use: "Physically-based rendering pipeline" },
  ],
  tokenLabel: "Render Tokens",
  accentColor: "#7c3aed",
  orbColors: ["#7c3aed", "#a78bfa"],
  resultsHeadline: "Numbers that render.",
  resultsDescription: "The product launch exceeded every benchmark. CGI-first visuals proved that photorealistic renders can outperform traditional product photography.",
  metrics: [
    { metric: "280%", label: "Pre-order overperformance", detail: "Exceeded launch projections across all channels" },
    { metric: "4.8M", label: "Keynote film views in 48h", detail: "Organic reach from a single product reveal" },
    { metric: "12", label: "Press publications used stills", detail: "Including The Verge, Wired, and Engadget" },
    { metric: "#1", label: "Product Hunt — launch day", detail: "2,400+ upvotes in 24 hours" },
  ],
  awards: ["Awwwards — SOTD (Product Page)", "The FWA — CGI of the Year", "Red Dot — Brand & Communication", "CSS Design Awards — Special Kudos"],
  quote: { text: "Working with Studio felt like hiring an extension of our own team. They understood the product before we even finished the brief. The CGI films they produced made our headset look like it belonged next to Apple hardware.", name: "Marcus Chen", role: "Creative Director, Pulse XR Technologies", initials: "MC" },
  metricGradient: "linear-gradient(to right, #a78bfa, #c4b5fd)",
  ctaGradient: "linear-gradient(to right, #7c3aed, #a855f7)",
  glowColor: "#7c3aed",
};

export const aura: CaseStudyConfig = {
  id: "aura",
  title: ["Aura", "Cosmetics", "—", "Brand", "Motion"],
  subtitle: "Luxury in every frame.",
  category: "Brand Motion",
  year: "2023",
  gradient: "linear-gradient(to right, #f472b6, #fda4af, #d4a574)",
  orbs: [
    { x: "45%", y: "50%", size: 500, color: "#ec4899", opacity: 0.22, blur: 85 },
    { x: "60%", y: "40%", size: 400, color: "#d4a574", opacity: 0.18, blur: 70 },
  ],
  meta: [
    { label: "Client", value: "Aura Cosmetics" },
    { label: "Industry", value: "Beauty / Luxury" },
    { label: "Services", value: "Brand Motion, CGI, Social" },
    { label: "Timeline", value: "10 weeks" },
    { label: "Year", value: "2023" },
  ],
  eyebrowColor: "#ec4899",
  overviewHeadline: "A premium beauty brand focused on minimalism and sensory experience.",
  blocks: [
    { label: "The Problem", color: "#f472b6", text: "Luxury brands rely too much on static imagery. Aura had a beautiful product line but a forgettable digital presence — flat product shots and generic lifestyle imagery that blended into the noise of every other DTC beauty brand." },
    { label: "The Solution", color: "#d4a574", text: "Motion-first identity using fluid gradients and elegant timing. Liquid gold textures, impossibly smooth product reveals shot in CGI, and an art-directed color story that spanned brand film, Instagram Reels, and in-store displays." },
    { label: "The Outcome", color: "#fda4af", text: "Increased engagement across all platforms. Strong luxury perception — brand shifted from 'affordable' to 'aspirational' in post-campaign surveys. The hero film was shared organically by three major beauty influencers." },
  ],
  motionLabel: "Motion Language",
  motionHeadline: "Motion that breathes luxury.",
  motionDescription: "Three principles ensure every frame communicates the sensory richness that defines Aura.",
  principles: [
    { name: "Slow Organic Easing", description: "Every transition pours like liquid gold. Product reveals don't cut — they melt, drip, and cascade into the next frame with unhurried elegance.", easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    { name: "Liquid Gradient Morphing", description: "We animate at the material level. Light catches metallic packaging, cream textures respond to camera movement, and glass surfaces refract color in real-time." },
    { name: "Soft Fades", description: "Pacing borrowed from fashion film — long holds, slow zooms, and precise dissolves that let each frame land before the next begins." },
  ],
  tokens: [
    { token: "timing.reveal", value: "1200ms", use: "Product reveal transitions" },
    { token: "easing.luxury", value: "cubic-bezier(0.22, 1, 0.36, 1)", use: "All primary animations" },
    { token: "texture.detail", value: "Subsurface Scattering", use: "Skin and cream material rendering" },
  ],
  accentColor: "#ec4899",
  orbColors: ["#ec4899", "#d4a574"],
  resultsHeadline: "Numbers that glow.",
  resultsDescription: "The campaign transformed Aura from a DTC competitor into a luxury contender. Every metric exceeded the brief.",
  metrics: [
    { metric: "3x", label: "Social engagement increase", detail: "Across all platforms within 30 days of launch" },
    { metric: "2.1M", label: "Organic video views", detail: "Zero paid placement — pure editorial quality" },
    { metric: "47%", label: "Brand perception shift", detail: "From 'affordable' to 'aspirational' in survey" },
    { metric: "6", label: "Beauty creators featured work", detail: "Organic shares by top-tier influencers" },
  ],
  awards: ["D&AD — Wood Pencil, Digital Campaign", "The Webby Awards — Beauty & Fashion", "Cannes Lions — Bronze, Social & Influencer", "CSSDA — UI Design Award"],
  quote: { text: "Our campaign engagement tripled. Studio didn't just deliver beautiful work — they understood the beauty market and created something that made legacy brands look outdated overnight.", name: "Lena Moreau", role: "CMO, Aura Cosmetics", initials: "LM" },
  metricGradient: "linear-gradient(to right, #f472b6, #fda4af, #d4a574)",
  ctaGradient: "linear-gradient(to right, #ec4899, #f472b6)",
  glowColor: "#ec4899",
};

export const forma: CaseStudyConfig = {
  id: "forma",
  title: ["Forma", "—", "Architecture", "Film"],
  subtitle: "Making the invisible structure visible. A cinematic explainer that helped close a Series B.",
  category: "Explainer Film",
  year: "2024",
  gradient: "linear-gradient(to right, #d4b483, #fbbf24)",
  orbs: [
    { x: "50%", y: "50%", size: 450, color: "#d4b483", opacity: 0.18, blur: 90 },
    { x: "40%", y: "45%", size: 300, color: "#92400e", opacity: 0.1, blur: 70 },
  ],
  meta: [
    { label: "Client", value: "Forma Architecture Studio" },
    { label: "Industry", value: "Architecture / Sustainability" },
    { label: "Services", value: "Explainer Film, Motion Graphics" },
    { label: "Timeline", value: "7 weeks" },
    { label: "Year", value: "2024" },
  ],
  eyebrowColor: "#d4b483",
  overviewHeadline: "Translating architectural systems into visual storytelling.",
  blocks: [
    { label: "The Problem", color: "#d4b483", text: "Architecture is difficult to communicate to non-specialists. Forma had developed a revolutionary sustainable building methodology, but their pitch materials were dense technical PDFs that put investors to sleep." },
    { label: "The Solution", color: "#fbbf24", text: "Abstract cinematic motion sequences. We produced a 2-minute explainer using architectural wireframe aesthetics, data overlays, and cinematic camera movements that made engineering feel like storytelling." },
    { label: "The Outcome", color: "#f59e0b", text: "Improved clarity and better storytelling. The film became the opening piece of Forma's Series B pitch — they closed $18M in funding within 6 weeks." },
  ],
  motionLabel: "Motion Language",
  motionHeadline: "Architecture in motion.",
  motionDescription: "Every animation follows the logic of construction — structural, sequential, and precise.",
  principles: [
    { name: "Grid Animations", description: "Buildings don't appear — they construct on a grid. Every element rises, connects, and locks into place following real engineering sequences and structural logic." },
    { name: "Line Builds", description: "Wireframes draw themselves into existence. Structural lines extend, intersect, and resolve into recognizable architectural forms — making the invisible framework visible." },
    { name: "Precision Timing", description: "Camera moves follow architectural sightlines. Dolly shots trace structural beams, crane shots reveal scale, and every cut respects the geometry of the space." },
  ],
  tokens: [
    { token: "camera.speed", value: "24fps Cinematic", use: "Slow, deliberate camera movement" },
    { token: "transition.build", value: "Sequential Assembly", use: "Elements construct in order" },
    { token: "data.overlay", value: "Contextual + Spatial", use: "Data appears where it matters" },
  ],
  accentColor: "#d4b483",
  orbColors: ["#d4b483", "#92400e"],
  resultsHeadline: "Numbers that build.",
  resultsDescription: "The film didn't just explain Forma's technology — it made investors believe in it.",
  metrics: [
    { metric: "$18M", label: "Series B closed in 6 weeks", detail: "Film was the opening piece of every pitch" },
    { metric: "3", label: "LPs cited film as deciding factor", detail: "Specific investor feedback post-close" },
    { metric: "12K", label: "Organic LinkedIn views", detail: "First post — no paid promotion" },
    { metric: "100%", label: "Pitch-to-meeting conversion", detail: "Every recipient requested a follow-up" },
  ],
  awards: ["Vimeo Staff Pick — Documentary", "ADC Awards — Motion Graphics, Gold", "D&AD — Graphite Pencil, Explainer", "Core77 — Visual Communication"],
  quote: { text: "We'd been explaining our technology in 50-page decks for two years. Studio condensed it into two minutes that made three investors write checks. That film paid for itself a thousand times over.", name: "Daniel Voss", role: "Co-founder & CEO, Forma Architecture", initials: "DV" },
  metricGradient: "linear-gradient(to right, #d4b483, #fbbf24)",
  ctaGradient: "linear-gradient(to right, #b45309, #d4b483)",
  glowColor: "#d4b483",
};

export const synth: CaseStudyConfig = {
  id: "synth",
  title: ["Synth", "—", "Audio", "Rebrand"],
  subtitle: "Sound made visible. A motion identity rooted in audio-reactive visuals.",
  category: "Brand Motion",
  year: "2024",
  gradient: "linear-gradient(to right, #a855f7, #3b82f6, #c084fc)",
  orbs: [
    { x: "45%", y: "50%", size: 550, color: "#a855f7", opacity: 0.3, blur: 75 },
    { x: "60%", y: "45%", size: 400, color: "#3b82f6", opacity: 0.22, blur: 65 },
  ],
  meta: [
    { label: "Client", value: "Synth Audio" },
    { label: "Industry", value: "Audio Technology / Creative Tools" },
    { label: "Services", value: "Brand Motion, Generative Design" },
    { label: "Timeline", value: "8 weeks" },
    { label: "Year", value: "2024" },
  ],
  eyebrowColor: "#a855f7",
  overviewHeadline: "Transforming audio into visual motion.",
  blocks: [
    { label: "The Problem", color: "#a855f7", text: "Audio lacks visual identity. Synth Audio was evolving from a hardware company to a creative platform, but their visual identity didn't represent the creative energy of their new direction." },
    { label: "The Solution", color: "#3b82f6", text: "Audio-reactive motion system. The new logomark morphs from a soundwave. Brand textures are generated from actual audio frequencies. The sonic branding film synchronizes visual motion to a custom soundtrack at the frame level." },
    { label: "The Outcome", color: "#c084fc", text: "Strong brand identity and high engagement. Platform signups increased 180% in launch week. The audio-reactive logo became an instant signature — creators started screen-recording it and sharing it as content." },
  ],
  motionLabel: "Motion System",
  motionHeadline: "Frequency-driven motion.",
  motionDescription: "Every animation in the Synth system has an audio origin. Motion isn't decorative — it's data-driven by sound.",
  principles: [
    { name: "Waveforms", description: "Every animation responds to sound. Bass frequencies drive scale, mids control position, and highs trigger particle effects. The brand literally moves to music.", easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)" },
    { name: "Particles", description: "Brand textures aren't designed — they're grown from audio data. Spectrograms, waveforms, and FFT visualizations become the raw material for every surface." },
    { name: "Pulsing Light", description: "All motion is quantized to musical time. Transitions land on beats, reveals follow the tempo, and even micro-interactions pulse to a hidden BPM grid." },
  ],
  tokens: [
    { token: "sync.mode", value: "Audio-Reactive FFT", use: "Real-time frequency analysis" },
    { token: "tempo.base", value: "120 BPM Grid", use: "All transitions quantized to beat" },
    { token: "particle.count", value: "2,048 per field", use: "High-density particle systems" },
  ],
  accentColor: "#a855f7",
  orbColors: ["#a855f7", "#3b82f6"],
  resultsHeadline: "Numbers that resonate.",
  resultsDescription: "The rebrand didn't just change how Synth looked — it changed how the world heard them.",
  metrics: [
    { metric: "180%", label: "Platform signup increase", detail: "In the week following launch" },
    { metric: "1M+", label: "Conference livestream views", detail: "Standing ovation at reveal" },
    { metric: "4.2K", label: "User-generated posts", detail: "Creators sharing the audio-reactive logo" },
    { metric: "92", label: "Net Promoter Score", detail: "Post-rebrand creator survey" },
  ],
  awards: ["Awwwards — SOTD + Developer Award", "Brand New — Notable New Identity", "The Webby Awards — Best Visual Design", "ADC Awards — Animated Logo, Gold"],
  quote: { text: "Studio didn't just rebrand us — they gave our brand a voice. The audio-reactive identity is so on-brand that our community adopted it before we even asked. That's when you know the design is right.", name: "Kai Nakamura", role: "Founder & CCO, Synth Audio", initials: "KN" },
  metricGradient: "linear-gradient(to right, #a855f7, #3b82f6, #c084fc)",
  ctaGradient: "linear-gradient(to right, #a855f7, #3b82f6)",
  glowColor: "#a855f7",
};

export const orbital: CaseStudyConfig = {
  id: "orbital",
  title: ["Orbital", "—", "SaaS", "Motion", "System"],
  subtitle: "Enterprise software that feels alive.",
  category: "UI Animation",
  year: "2024",
  gradient: "linear-gradient(to right, #818cf8, #a78bfa)",
  orbs: [
    { x: "50%", y: "48%", size: 500, color: "#4f46e5", opacity: 0.25, blur: 80 },
    { x: "60%", y: "55%", size: 350, color: "#7c3aed", opacity: 0.18, blur: 65 },
  ],
  meta: [
    { label: "Client", value: "Orbital Technologies" },
    { label: "Industry", value: "Enterprise SaaS / Analytics" },
    { label: "Services", value: "UI Motion Design, Interaction Design" },
    { label: "Timeline", value: "12 weeks" },
    { label: "Year", value: "2024" },
  ],
  eyebrowColor: "#4f46e5",
  overviewHeadline: "Humanizing complex SaaS platforms.",
  blocks: [
    { label: "The Problem", color: "#818cf8", text: "SaaS feels static and complex. Orbital's analytics dashboard was powerful but lifeless — dense interfaces, instant jarring transitions, and a product that felt like a spreadsheet wearing a dark theme." },
    { label: "The Solution", color: "#a78bfa", text: "Motion-driven UX system. Smooth data transitions that show relationships between states, contextual micro-animations that guide attention, and loading states that feel productive rather than broken." },
    { label: "The Outcome", color: "#c084fc", text: "Better usability perception across the board. Perceived load time dropped 40%, 7-day retention improved by 23%, and support tickets fell by 60%." },
  ],
  motionLabel: "Motion System",
  motionHeadline: "Motion with purpose.",
  motionDescription: "Every animation in Orbital exists for one reason: to help users understand what just happened and what to do next.",
  principles: [
    { name: "Micro-interactions", description: "When data changes, users see the journey. Numbers count to their new values, charts morph between time ranges, and cards slide to reveal what changed. No jump cuts.", easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    { name: "Smooth Transitions", description: "Important changes announce themselves. Subtle pulse effects on updated metrics, gentle color shifts on anomalies, and progressive disclosure that reveals complexity only when the user is ready." },
    { name: "Glassmorphism UI", description: "Every element has a home. Drill-down views expand from their source through frosted-glass panels, filters slide into place, and modals grow from the button that triggered them." },
  ],
  tokens: [
    { token: "transition.data", value: "450ms ease-out", use: "Number and chart transitions" },
    { token: "attention.pulse", value: "2s infinite", use: "Updated metric indicators" },
    { token: "spatial.expand", value: "350ms spring", use: "Drill-down and modal openings" },
  ],
  accentColor: "#4f46e5",
  orbColors: ["#4f46e5", "#7c3aed"],
  resultsHeadline: "Numbers that compute.",
  resultsDescription: "Motion transformed Orbital from a powerful tool into a product users actively enjoyed. Every metric moved in the right direction.",
  metrics: [
    { metric: "40%", label: "Perceived load time reduction", detail: "Skeleton + transition design" },
    { metric: "23%", label: "7-day retention improvement", detail: "New users now learn through motion" },
    { metric: "60%", label: "Fewer support tickets", detail: "'Where is my data' queries down" },
    { metric: "4.8★", label: "App Store rating", detail: "Up from 3.9★ pre-redesign" },
  ],
  awards: ["Awwwards — SOTD + Honorable Mention", "Mobbin — Featured Product Design", "CSSDA — UI Design Award", "ProductHunt — #1 Product of the Day"],
  quote: { text: "Our engineers said it was the first design project that made our product feel like it matched its capability. Users stopped asking how to use Orbital — the interface started teaching them.", name: "Priya Sharma", role: "VP of Product, Orbital Technologies", initials: "PS" },
  metricGradient: "linear-gradient(to right, #818cf8, #a78bfa)",
  ctaGradient: "linear-gradient(to right, #4f46e5, #7c3aed)",
  glowColor: "#4f46e5",
};

export const terra: CaseStudyConfig = {
  id: "terra",
  title: ["Terra", "—", "Climate", "Explainer"],
  subtitle: "Data storytelling for the planet.",
  category: "Explainer Film",
  year: "2023",
  gradient: "linear-gradient(to right, #34d399, #2dd4bf)",
  orbs: [
    { x: "45%", y: "50%", size: 500, color: "#34d399", opacity: 0.22, blur: 80 },
    { x: "55%", y: "45%", size: 380, color: "#0d9488", opacity: 0.16, blur: 70 },
  ],
  meta: [
    { label: "Client", value: "Terra Foundation" },
    { label: "Industry", value: "Climate Science / Non-Profit" },
    { label: "Services", value: "Animated Documentary, Data Viz" },
    { label: "Timeline", value: "10 weeks" },
    { label: "Year", value: "2023" },
  ],
  eyebrowColor: "#34d399",
  overviewHeadline: "Transforming climate data into visual stories.",
  blocks: [
    { label: "The Problem", color: "#34d399", text: "Data is complex and ignored. Terra Foundation published an annual climate report packed with critical data, but only scientists read it. The public, policymakers, and donors who needed to understand the urgency never reached page two." },
    { label: "The Solution", color: "#2dd4bf", text: "Motion storytelling system. We transformed the report into a 3-minute animated documentary — satellite imagery blended with motion graphics and data visualizations that revealed trends through movement, not static charts." },
    { label: "The Outcome", color: "#6ee7b7", text: "Higher retention and better understanding. The film was viewed 2.4 million times in its first month — more than every previous annual report combined. Featured on the UN Climate Action page." },
  ],
  motionLabel: "Motion Language",
  motionHeadline: "Making the invisible urgent.",
  motionDescription: "Two core motion principles govern how we translate data into emotion — the bridge between understanding and action.",
  principles: [
    { name: "Graph Animations", description: "We compress decades into seconds. Animated timelines show 50 years of temperature data unfolding in real-time, making gradual change feel suddenly obvious. Charts build, bars rise, lines trace trajectories." },
    { name: "Data Transitions", description: "Data isn't abstract — it's mapped and morphed. Every number connects to a place. Arctic ice loss dissolves on a globe, deforestation reveals geographic patterns, and sea levels animate against recognizable coastlines." },
    { name: "Earth Tones", description: "Color, pace, and sound design are calibrated to match the data's urgency. Calm emeralds for baseline, shifting through amber warnings to red alerts. The palette grounds the story in nature." },
  ],
  tokens: [
    { token: "timeline.compression", value: "50yr → 8s", use: "Temporal data visualization" },
    { token: "palette.urgency", value: "Blue → Amber → Red", use: "Color-coded data severity" },
    { token: "data.density", value: "1,200 pts/scene", use: "Data points per animation scene" },
  ],
  accentColor: "#34d399",
  orbColors: ["#34d399", "#0d9488"],
  resultsHeadline: "Numbers that matter.",
  resultsDescription: "The film did what 200-page reports couldn't — it made the world pay attention.",
  metrics: [
    { metric: "2.4M", label: "Views in first month", detail: "More than all prior reports combined" },
    { metric: "$12M", label: "Raised in Q4", detail: "Doubling the previous fundraising record" },
    { metric: "40+", label: "Orgs shared the film", detail: "Environmental organizations worldwide" },
    { metric: "UN", label: "Featured by UN Climate Action", detail: "Official page feature and endorsement" },
  ],
  awards: ["Vimeo Staff Pick — Documentary", "Webby Awards — Green / Sustainability", "D&AD — Impact, Graphite Pencil", "SXSW — Excellence in Title Design"],
  quote: { text: "They turned our climate data into something people actually watched and shared. The film helped us raise $12M in our Series B. That's the power of storytelling done right.", name: "James Okafor", role: "Executive Director, Terra Foundation", initials: "JO" },
  metricGradient: "linear-gradient(to right, #34d399, #2dd4bf)",
  ctaGradient: "linear-gradient(to right, #059669, #0d9488)",
  glowColor: "#34d399",
};

export const velo: CaseStudyConfig = {
  id: "velo",
  title: ["Velo", "—", "App", "Motion", "System"],
  subtitle: "40+ screens, one unified rhythm. A complete motion design system for the future of urban mobility.",
  category: "UI Animation",
  year: "2023",
  gradient: "linear-gradient(to right, #2dd4bf, #22d3ee)",
  orbs: [
    { x: "48%", y: "48%", size: 500, color: "#14b8a6", opacity: 0.25, blur: 80 },
    { x: "58%", y: "52%", size: 350, color: "#06b6d4", opacity: 0.18, blur: 65 },
  ],
  meta: [
    { label: "Client", value: "Velo Mobility" },
    { label: "Industry", value: "Urban Mobility / Transportation" },
    { label: "Services", value: "Motion Design System, UI Animation" },
    { label: "Timeline", value: "10 weeks" },
    { label: "Year", value: "2023" },
  ],
  eyebrowColor: "#14b8a6",
  overviewHeadline: "Unifying motion across a mobility app.",
  blocks: [
    { label: "The Problem", color: "#2dd4bf", text: "UX inconsistency across screens. Velo had shipped a beautiful static app, but the moment anything moved, the illusion broke. Screen transitions were default iOS slides, loading states were generic spinners, and micro-interactions were nonexistent." },
    { label: "The Solution", color: "#22d3ee", text: "Scalable motion system. We designed and documented a complete motion library — easing curves, transition choreography, micro-interaction patterns, loading states, and celebratory animations. 120+ Lottie assets with developer specs." },
    { label: "The Outcome", color: "#67e8f9", text: "Better UX consistency across 40+ screens. App Store rating jumped from 4.1 to 4.7. Session duration increased 35%. Velo's engineering team said they 'enjoyed' implementing animations for the first time." },
  ],
  motionLabel: "Motion System",
  motionHeadline: "A system, not a style guide.",
  motionDescription: "Two core motion types ensure every interaction in the Velo app feels physically responsive and spatially coherent.",
  principles: [
    { name: "Fast Transitions", description: "Screen transitions follow a spatial model. Push right to drill deeper, pull left to go back, slide up for modals, collapse down to dismiss. Every move is under 350ms.", easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    { name: "Gesture Animations", description: "Every tap, swipe, and hold gets a response within 100ms. Buttons compress, cards lift, toggles spring — the app feels physically responsive, like touching real objects.", easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
    { name: "Mobile-First UI", description: "All motion is optimized for touch. Map animations run at 60fps, data loads use skeleton screens with shimmer, and ride confirmations hold just long enough to celebrate." },
  ],
  tokens: [
    { token: "response.tap", value: "< 100ms", use: "All touch feedback interactions" },
    { token: "transition.screen", value: "350ms spring", use: "Screen-to-screen navigation" },
    { token: "skeleton.shimmer", value: "1.5s linear ∞", use: "Loading state animations" },
  ],
  accentColor: "#14b8a6",
  orbColors: ["#14b8a6", "#06b6d4"],
  resultsHeadline: "Numbers that move.",
  resultsDescription: "The motion system transformed Velo from a static prototype into a living product that users and engineers both loved.",
  metrics: [
    { metric: "40+", label: "Screens with unified motion", detail: "Zero inconsistencies across the app" },
    { metric: "4.7★", label: "App Store rating", detail: "Up from 4.1★ in two months" },
    { metric: "35%", label: "Session duration increase", detail: "Users engaging longer, navigating deeper" },
    { metric: "120+", label: "Lottie animations delivered", detail: "Complete documented library" },
  ],
  awards: ["Apple Design Award — Interaction Design", "Awwwards — Mobile Excellence", "Google Play — Best App of 2023", "Mobbin — Featured Design System"],
  quote: { text: "The motion system they built for us scaled across 40+ screens without breaking. Pure precision from start to finish. Our engineers actually enjoy implementing animations now — that's never happened before.", name: "Sofia Ramos", role: "VP of Design, Velo Mobility", initials: "SR" },
  metricGradient: "linear-gradient(to right, #2dd4bf, #22d3ee)",
  ctaGradient: "linear-gradient(to right, #0d9488, #0891b2)",
  glowColor: "#14b8a6",
};

// Ordered project list for "Next Project" navigation
export const projectOrder = [
  { id: "nexora", name: "Nexora Brand Identity", category: "Brand Motion", tagline: nexora.subtitle, gradient: nexora.gradient, accentColor: nexora.accentColor },
  { id: "pulse-xr", name: "Pulse XR — Product CGI Film", category: "Product CGI", tagline: pulseXr.subtitle, gradient: pulseXr.gradient, accentColor: pulseXr.accentColor },
  { id: "aura", name: "Aura Cosmetics — Brand Motion", category: "Brand Motion", tagline: aura.subtitle, gradient: aura.gradient, accentColor: aura.accentColor },
  { id: "forma", name: "Forma Architecture Film", category: "Explainer Film", tagline: forma.subtitle, gradient: forma.gradient, accentColor: forma.accentColor },
  { id: "synth", name: "Synth Audio Rebrand", category: "Brand Motion", tagline: synth.subtitle, gradient: synth.gradient, accentColor: synth.accentColor },
  { id: "orbital", name: "Orbital — SaaS Motion System", category: "UI Animation", tagline: orbital.subtitle, gradient: orbital.gradient, accentColor: orbital.accentColor },
  { id: "terra", name: "Terra — Climate Explainer", category: "Explainer Film", tagline: terra.subtitle, gradient: terra.gradient, accentColor: terra.accentColor },
  { id: "velo", name: "Velo App Motion System", category: "UI Animation", tagline: velo.subtitle, gradient: velo.gradient, accentColor: velo.accentColor },
] as const;

export function getNextProject(currentId: string) {
  const idx = projectOrder.findIndex((p) => p.id === currentId);
  return projectOrder[(idx + 1) % projectOrder.length];
}
