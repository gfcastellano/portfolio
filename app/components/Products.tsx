const products = [
  {
    name: "Assist Finanças",
    tagline: "Personal finance SaaS",
    description:
      "A live SaaS application helping users manage personal finances intelligently. Built with React 19, TypeScript, Firebase, and OpenAI APIs to provide smart insights and cashflow tracking.",
    url: "https://assist-financas.app",
    status: "Live",
    statusColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    tags: ["React 19", "TypeScript", "Firebase", "OpenAI"],
    icon: "💰",
  },
  {
    name: "Cheetah",
    tagline: "Innovation award winner",
    description:
      "Built at ExxonMobil, Cheetah transformed customer segmentation from a 5-month manual process to under 1 minute using machine learning. Won 3rd place at the Gralha Innovation Award 2023 out of 40 submissions.",
    url: null,
    status: "Award winner",
    statusColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    tags: ["Python", "ML", "Power BI", "ExxonMobil"],
    icon: "⚡",
  },
  {
    name: "Calendar OCR Sync",
    tagline: "AI-powered calendar automation",
    description:
      "An app that uses OCR and AI to extract event information from images and automatically sync them to your calendar. Eliminates manual data entry from photos of schedules, flyers, and timetables.",
    url: null,
    status: "In development",
    statusColor: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    tags: ["OCR", "OpenAI", "Cloudflare Workers", "TypeScript"],
    icon: "📅",
  },
  {
    name: "Composta",
    tagline: "Android app on Google Play",
    description:
      "A mobile application published on Google Play, demonstrating full-stack mobile development capabilities from design to store deployment.",
    url: "https://play.google.com/store",
    status: "Published",
    statusColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    tags: ["Android", "Google Play", "Mobile"],
    icon: "🌱",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24 px-6">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(99,102,241,0.08) 0%, transparent 70%)",
        }}
      />
      <div className="relative max-w-6xl mx-auto">
        <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4 text-center">
          Products
        </p>
        <h2 className="text-4xl font-bold text-white text-center mb-4">
          Things I&apos;ve built
        </h2>
        <p className="text-center text-[#6b6b80] mb-14 max-w-xl mx-auto">
          From enterprise ML tools to indie SaaS — each product solves a real problem.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {products.map((p) => (
            <div
              key={p.name}
              className="group relative p-7 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-indigo-500/30 transition-all hover:bg-white/[0.05]"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{p.icon}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                    <p className="text-sm text-[#6b6b80]">{p.tagline}</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border ${p.statusColor}`}
                >
                  {p.status}
                </span>
              </div>

              <p className="text-sm text-[#8a8aa0] leading-relaxed mb-5">{p.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-[#8a8aa0] border border-white/[0.06]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                >
                  Visit site
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
