export type Project = {
  id: string;
  name: string;
  category: "Brand Motion" | "Product CGI" | "UI Animation" | "Explainer Film";
  year: number;
  gradient: string;
  size: "large" | "small";
  tagline: string;
  description: string;
  client: string;
  deliverables: string[];
};

export const projects: Project[] = [
  {
    id: "nexora",
    name: "Nexora Brand Identity",
    category: "Brand Motion",
    year: 2024,
    gradient:
      "linear-gradient(135deg, #1a1a1a 0%, #2e2e2e 40%, #c8ff00 140%)",
    size: "large",
    tagline: "A fintech brand reborn in motion",
    description:
      "Nexora needed a visual identity that matched the speed of their platform. We built a full motion system — from animated logo to brand film — that turned a static fintech brand into a living, breathing identity across 20+ touchpoints.",
    client: "Nexora Financial",
    deliverables: [
      "Animated Logo Suite",
      "60s Brand Film",
      "Social Motion Templates",
      "Brand Guidelines (Motion Chapter)",
    ],
  },
  {
    id: "pulse-xr",
    name: "Pulse XR Product Launch",
    category: "Product CGI",
    year: 2024,
    gradient:
      "linear-gradient(135deg, #0f0f1f 0%, #1f1f3a 50%, #7a3cff 130%)",
    size: "small",
    tagline: "Photorealism meets spatial computing",
    description:
      "Pulse XR was launching their mixed-reality headset into a market dominated by tech giants. We created photorealistic CGI product films that revealed every curve, material, and interaction — giving the product the premium perception it needed before a single unit shipped.",
    client: "Pulse XR Technologies",
    deliverables: [
      "Hero Product Film (90s)",
      "Feature Breakdown Animations",
      "Keynote Visuals",
      "Retail Display Loop",
    ],
  },
  {
    id: "velo",
    name: "Velo App Motion System",
    category: "UI Animation",
    year: 2023,
    gradient:
      "linear-gradient(135deg, #0a1a1a 0%, #12323a 50%, #00e0d0 140%)",
    size: "small",
    tagline: "40+ screens, one unified rhythm",
    description:
      "Velo's design team had a beautiful static UI but zero motion language. We designed and documented a complete motion system — easing curves, transition choreography, micro-interactions, and loading states — that scaled across their entire product without a single frame feeling out of place.",
    client: "Velo Mobility",
    deliverables: [
      "Motion Design System",
      "Lottie Animation Library (120+ assets)",
      "Developer Handoff Specs",
      "Motion Guidelines PDF",
    ],
  },
  {
    id: "aura",
    name: "Aura Cosmetics Campaign",
    category: "Brand Motion",
    year: 2023,
    gradient:
      "linear-gradient(135deg, #1a0a14 0%, #3a1224 50%, #ff4d6d 140%)",
    size: "large",
    tagline: "Luxury in every frame",
    description:
      "Aura Cosmetics wanted to challenge legacy beauty brands with a campaign that felt cinematic, not commercial. We directed and produced a series of CGI-enhanced motion pieces — liquid gold textures, impossibly smooth product reveals, and an art-directed color story that drove a 3x increase in social engagement.",
    client: "Aura Cosmetics",
    deliverables: [
      "Campaign Hero Film (45s)",
      "Product Reveal Animations (6x)",
      "Instagram Reels Pack",
      "In-Store Digital Display",
    ],
  },
  {
    id: "forma",
    name: "Forma Architecture Film",
    category: "Explainer Film",
    year: 2024,
    gradient:
      "linear-gradient(135deg, #141414 0%, #2a2a2a 50%, #d4b483 140%)",
    size: "large",
    tagline: "Making the invisible structure visible",
    description:
      "Forma Architecture needed a film that explained their sustainable building methodology to investors — not architects. We translated complex engineering into a cinematic 2-minute journey that made sustainability feel tangible, not theoretical. The film helped close their Series B.",
    client: "Forma Architecture Studio",
    deliverables: [
      "2-Minute Explainer Film",
      "Investor Deck Animations",
      "Website Hero Background",
      "Trade Show Loop",
    ],
  },
  {
    id: "synth",
    name: "Synth Audio Rebrand",
    category: "Brand Motion",
    year: 2024,
    gradient:
      "linear-gradient(135deg, #0d0d1a 0%, #1a1a3d 45%, #ff6b2b 135%)",
    size: "small",
    tagline: "Sound made visible",
    description:
      "Synth Audio was evolving from a hardware company to a creative platform. We built a motion identity rooted in audio-reactive visuals — waveforms that morph into the logomark, generative textures driven by sound, and a sonic branding film that united sight and sound into one system.",
    client: "Synth Audio",
    deliverables: [
      "Audio-Reactive Logo Animation",
      "Brand Film (75s)",
      "Podcast Visual Templates",
      "Event Stage Visuals",
    ],
  },
  {
    id: "orbital",
    name: "Orbital SaaS Platform",
    category: "UI Animation",
    year: 2024,
    gradient:
      "linear-gradient(135deg, #0a0a14 0%, #141432 50%, #4f46e5 130%)",
    size: "small",
    tagline: "Enterprise software that feels alive",
    description:
      "Orbital's dashboard was powerful but lifeless. We introduced a motion layer — smooth data transitions, contextual micro-animations, and celebratory moments — that reduced perceived load time by 40% and made their enterprise tool feel as polished as a consumer app.",
    client: "Orbital Technologies",
    deliverables: [
      "Dashboard Motion Audit",
      "Interaction Prototypes (Figma + Code)",
      "Lottie Library (80+ animations)",
      "Motion Specs for Engineering",
    ],
  },
  {
    id: "terra",
    name: "Terra Climate Report",
    category: "Explainer Film",
    year: 2023,
    gradient:
      "linear-gradient(135deg, #0a1409 0%, #1a2e14 50%, #34d399 135%)",
    size: "large",
    tagline: "Data storytelling for the planet",
    description:
      "Terra Foundation needed their annual climate data to reach beyond scientists. We transformed dense datasets into a 3-minute animated documentary — satellite imagery blended with motion graphics, narrated data visualizations, and a visual language that made the urgency impossible to ignore.",
    client: "Terra Foundation",
    deliverables: [
      "3-Minute Animated Documentary",
      "Data Visualization Animations (12x)",
      "Social Cut-Downs (15s, 30s, 60s)",
      "Interactive Web Experience Assets",
    ],
  },
];

export const categories = [
  "All",
  "Brand Motion",
  "Product CGI",
  "UI Animation",
  "Explainer Film",
] as const;

export type Service = {
  number: string;
  name: string;
  description: string;
  details: string[];
};

export const services: Service[] = [
  {
    number: "01",
    name: "Brand Motion",
    description:
      "Logo animations, brand films, and identity systems that live in motion.",
    details: [
      "Animated Logo Suites",
      "Brand Films & Manifestos",
      "Social Motion Templates",
      "Motion Brand Guidelines",
    ],
  },
  {
    number: "02",
    name: "Product CGI",
    description:
      "Photorealistic 3D renders and animations for product launches and campaigns.",
    details: [
      "Product Hero Films",
      "Feature Breakdowns",
      "360° Turntables",
      "Keynote & Launch Visuals",
    ],
  },
  {
    number: "03",
    name: "UI Motion Design",
    description:
      "Micro-interactions, transitions, and animated design systems for digital products.",
    details: [
      "Motion Design Systems",
      "Lottie & Rive Libraries",
      "Interaction Prototypes",
      "Developer Motion Specs",
    ],
  },
  {
    number: "04",
    name: "Explainer Films",
    description:
      "Cinematic motion graphics that simplify complex ideas for your audience.",
    details: [
      "Animated Explainers",
      "Data Visualizations",
      "Investor & Pitch Films",
      "Documentary Motion Graphics",
    ],
  },
];

export type Step = {
  number: string;
  name: string;
  description: string;
  duration: string;
};

export const steps: Step[] = [
  {
    number: "01",
    name: "Discovery",
    description:
      "We start by understanding your brand, your audience, and the story you want to tell. Every project begins with a deep research phase — competitor audits, moodboarding, and a creative brief that becomes our north star.",
    duration: "1–2 weeks",
  },
  {
    number: "02",
    name: "Concept",
    description:
      "We translate insight into visual direction — mood boards, storyboards, and style frames that align the entire team before a single frame is rendered. You see the film before it moves.",
    duration: "1–2 weeks",
  },
  {
    number: "03",
    name: "Production",
    description:
      "Our artists model, animate, light, and composite each shot with obsessive attention to detail. You get weekly reviews, clear milestones, and zero surprises at final delivery.",
    duration: "3–6 weeks",
  },
  {
    number: "04",
    name: "Delivery",
    description:
      "We deliver final assets in every format you need — from broadcast masters to vertical social cuts — ready to launch across every channel. Plus a handoff guide so your team can extend the work.",
    duration: "1 week",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  projectId: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Studio delivered a brand film that genuinely moved our board. The craftsmanship is on another level — every frame feels intentional. They didn't just animate our logo, they gave our entire brand a heartbeat.",
    name: "Ava Lindqvist",
    role: "Head of Brand",
    company: "Nexora Financial",
    projectId: "nexora",
  },
  {
    quote:
      "Working with Studio felt like hiring an extension of our own team. They understood the product before we even finished the brief. The CGI films they produced made our headset look like it belonged next to Apple hardware.",
    name: "Marcus Chen",
    role: "Creative Director",
    company: "Pulse XR Technologies",
    projectId: "pulse-xr",
  },
  {
    quote:
      "The motion system they built for us scaled across 40+ screens without breaking. Pure precision from start to finish. Our engineers actually enjoy implementing animations now — that's never happened before.",
    name: "Sofia Ramos",
    role: "VP of Design",
    company: "Velo Mobility",
    projectId: "velo",
  },
  {
    quote:
      "Our campaign engagement tripled. Studio didn't just deliver beautiful work — they understood the beauty market and created something that made legacy brands look outdated overnight.",
    name: "Lena Moreau",
    role: "CMO",
    company: "Aura Cosmetics",
    projectId: "aura",
  },
  {
    quote:
      "They turned our climate data into something people actually watched and shared. The film helped us raise $12M in our Series B. That's the power of storytelling done right.",
    name: "James Okafor",
    role: "Executive Director",
    company: "Terra Foundation",
    projectId: "terra",
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 30, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "", label: "Years in Motion" },
];

export const socialLinks = [
  { name: "Behance", url: "https://behance.net/studio" },
  { name: "Instagram", url: "https://instagram.com/studio" },
  { name: "LinkedIn", url: "https://linkedin.com/company/studio" },
  { name: "Vimeo", url: "https://vimeo.com/studio" },
];
