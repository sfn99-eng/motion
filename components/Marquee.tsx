const ITEMS = [
  "Brand Motion",
  "Product CGI",
  "UI Animation",
  "Visual Systems",
  "Explainer Film",
];

export default function Marquee() {
  const content = (
    <div className="flex shrink-0 items-center gap-12 px-6">
      {ITEMS.map((item, i) => (
        <div key={i} className="flex items-center gap-12">
          <span className="font-display text-5xl font-light tracking-tight md:text-7xl">
            {item}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#c8ff00]" />
        </div>
      ))}
    </div>
  );

  return (
    <section className="relative overflow-hidden border-y border-white/5 py-10 md:py-16">
      <div className="marquee-track">
        {content}
        {content}
      </div>
    </section>
  );
}
