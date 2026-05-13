const experiences = [
  {
    role: "Indie Builder & Product Developer",
    company: "Self-employed",
    location: "Girona, Spain",
    period: "2024 — Present",
    description:
      "Building SaaS products from scratch: Assist Finanças (live), Calendar OCR Sync (in development). Full-stack ownership from product design to deployment on Cloudflare Workers and Firebase.",
    highlights: [
      "Launched Assist Finanças — live at assist-financas.app",
      "Shipped Calendar OCR Sync prototype using OpenAI Vision API",
      "Full stack: React 19, TypeScript, Cloudflare Workers, Firebase",
    ],
    color: "indigo",
  },
  {
    role: "Product Manager / BI Lead",
    company: "ExxonMobil",
    location: "Curitiba, Brazil",
    period: "2020 — 2024",
    description:
      "Led data analytics and product management for the Lubricants division across Latin America. Delivered ~$15M annual business impact through BI transformation and ML-powered tooling.",
    highlights: [
      "~$15M annual business impact for Lubricants LATAM",
      "Built Cheetah: reduced customer segmentation from 5 months to 1 minute",
      "3rd place Gralha Innovation Award 2023 (40 submissions)",
      "Speaker at Agile Week Curitiba 2023",
      "Delivered 15+ interactive Power BI dashboards",
    ],
    color: "violet",
  },
  {
    role: "Data Analyst / BI Specialist",
    company: "Schneider Electric",
    location: "Curitiba, Brazil",
    period: "2018 — 2020",
    description:
      "Developed business intelligence solutions and data pipelines for supply chain and operations teams. Focused on automating reporting and enabling self-service analytics.",
    highlights: [
      "Built automated reporting pipelines reducing manual effort by 80%",
      "Implemented Power BI dashboards for supply chain visibility",
      "Enabled self-service analytics across 3 departments",
    ],
    color: "blue",
  },
];

const colorMap: Record<string, { dot: string; line: string; badge: string }> = {
  indigo: {
    dot: "bg-indigo-500 shadow-indigo-500/50",
    line: "border-indigo-500/30",
    badge: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
  violet: {
    dot: "bg-violet-500 shadow-violet-500/50",
    line: "border-violet-500/30",
    badge: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  },
  blue: {
    dot: "bg-blue-500 shadow-blue-500/50",
    line: "border-blue-500/30",
    badge: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-white/[0.015]">
      <div className="max-w-4xl mx-auto">
        <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4 text-center">
          Experience
        </p>
        <h2 className="text-4xl font-bold text-white text-center mb-14">
          Where I&apos;ve worked
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/30 via-violet-500/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => {
              const c = colorMap[exp.color];
              return (
                <div key={i} className="relative pl-12 md:pl-16">
                  {/* Dot */}
                  <div
                    className={`absolute left-2 md:left-3.5 top-1.5 w-4 h-4 rounded-full ${c.dot} shadow-lg ring-4 ring-[#05050f]`}
                  />

                  <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                        <p className="text-sm text-[#6b6b80]">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full border ${c.badge} whitespace-nowrap`}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm text-[#8a8aa0] leading-relaxed mt-3 mb-4">
                      {exp.description}
                    </p>

                    <ul className="space-y-1.5">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-[#7a7a90]">
                          <span className="text-indigo-400 mt-0.5 flex-shrink-0">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
