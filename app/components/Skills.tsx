const skillGroups = [
  {
    category: "Frontend",
    icon: "🖥️",
    skills: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    category: "Backend & Cloud",
    icon: "☁️",
    skills: ["Cloudflare Workers", "Firebase", "Node.js", "Python", "REST APIs"],
  },
  {
    category: "AI & Data",
    icon: "🤖",
    skills: ["OpenAI APIs", "Machine Learning", "Power BI", "SQL", "Data Analytics"],
  },
  {
    category: "Product & Process",
    icon: "📊",
    skills: ["Product Management", "Agile/Scrum", "User Research", "Roadmapping", "OKRs"],
  },
  {
    category: "Languages",
    icon: "🌐",
    skills: [
      "Portuguese (native)",
      "English (fluent)",
      "Spanish (advanced)",
      "Catalan (conversational)",
    ],
  },
  {
    category: "Tools",
    icon: "🛠️",
    skills: ["Git/GitHub", "Figma", "VS Code", "Vercel", "Cloudflare Pages"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4 text-center">
          Skills
        </p>
        <h2 className="text-4xl font-bold text-white text-center mb-4">
          My stack
        </h2>
        <p className="text-center text-[#6b6b80] mb-14 max-w-xl mx-auto">
          A mix of technical depth and product breadth — I can take an idea from napkin to production.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-indigo-500/20 transition-all group"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="font-semibold text-white">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/[0.06] text-[#8a8aa0] group-hover:border-indigo-500/15 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
