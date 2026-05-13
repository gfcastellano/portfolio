const stats = [
  { value: "5+", label: "Years in data/BI" },
  { value: "$15M", label: "Business impact" },
  { value: "4", label: "Products shipped" },
  { value: "15+", label: "Dashboards delivered" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">
              About
            </p>
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
              From data analyst to<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                product builder
              </span>
            </h2>

            <div className="space-y-4 text-[#8a8aa0] leading-relaxed">
              <p>
                I'm Gabriel Castellano, a Product Manager turned indie builder based in{" "}
                <strong className="text-[#c4c4d8]">Girona, Spain</strong>. I spent 5+ years at
                ExxonMobil and Schneider Electric turning data into decisions — building BI
                systems, leading ML projects, and driving $15M in annual business impact.
              </p>
              <p>
                Now I apply that same product thinking to building SaaS products from the ground
                up. I design, code, and ship — working across React, TypeScript, Python, and cloud
                infrastructure.
              </p>
              <p>
                I speak Portuguese (native), English (fluent), Spanish (advanced), and Catalan
                (conversational) — and I'm always curious about the next problem worth solving.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href="https://linkedin.com/in/gabriel-castellano-product-owner"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-indigo-500/50 text-sm text-[#a0a0b8] hover:text-white transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://github.com/gfcastellano"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-indigo-500/50 text-sm text-[#a0a0b8] hover:text-white transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-indigo-500/30 transition-colors"
              >
                <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-sm text-[#6b6b80]">{s.label}</div>
              </div>
            ))}

            {/* Achievements callout */}
            <div className="col-span-2 p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
              <div className="text-xs text-indigo-400 font-medium uppercase tracking-widest mb-3">
                Key Achievements
              </div>
              <ul className="space-y-2 text-sm text-[#a0a0b8]">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-0.5">▸</span>
                  3rd place Gralha Innovation Award 2023 (40 submissions)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-0.5">▸</span>
                  Reduced customer segmentation from 5 months to 1 minute with ML
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-0.5">▸</span>
                  Speaker at Agile Week Curitiba 2023
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
