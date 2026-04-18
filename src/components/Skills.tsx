const skillCategories = [
  {
    title: 'Frontend',
    color: 'sky',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Redux', level: 80 },
    ],
  },
  {
    title: 'Backend',
    color: 'cyan',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 88 },
      { name: 'Python', level: 78 },
      { name: 'REST APIs', level: 92 },
      { name: 'GraphQL', level: 75 },
    ],
  },
  {
    title: 'Database & Cloud',
    color: 'emerald',
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 82 },
      { name: 'Supabase', level: 88 },
      { name: 'Docker', level: 75 },
      { name: 'AWS', level: 70 },
    ],
  },
];

const tools = [
  'Git & GitHub', 'VS Code', 'Figma', 'Postman', 'Jest', 'Vitest',
  'Linux', 'CI/CD', 'Nginx', 'Redis', 'Prisma', 'Drizzle ORM',
];

const colorMap: Record<string, { bar: string; glow: string; badge: string; text: string }> = {
  sky: {
    bar: 'from-sky-400 to-sky-500',
    glow: 'shadow-sky-400/30',
    badge: 'bg-sky-400/10 border-sky-400/20 text-sky-400',
    text: 'text-sky-400',
  },
  cyan: {
    bar: 'from-cyan-400 to-cyan-500',
    glow: 'shadow-cyan-400/30',
    badge: 'bg-cyan-400/10 border-cyan-400/20 text-cyan-400',
    text: 'text-cyan-400',
  },
  emerald: {
    bar: 'from-emerald-400 to-emerald-500',
    glow: 'shadow-emerald-400/30',
    badge: 'bg-emerald-400/10 border-emerald-400/20 text-emerald-400',
    text: 'text-emerald-400',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-sky-400 text-sm font-medium mb-4">
            <span className="w-8 h-px bg-sky-400" />
            Skills & Expertise
            <span className="w-8 h-px bg-sky-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((cat) => {
            const c = colorMap[cat.color];
            return (
              <div key={cat.title} className="card-glass rounded-2xl p-6 card-hover">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`px-3 py-1.5 rounded-full border text-xs font-semibold ${c.badge}`}>
                    {cat.title}
                  </div>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
                        <span className={`text-xs font-semibold ${c.text}`}>{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${c.bar} shadow-sm ${c.glow}`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="card-glass rounded-2xl p-8">
          <p className="text-slate-400 text-sm font-medium mb-5 text-center">Tools & Other Technologies</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:border-sky-400/30 hover:text-sky-400 transition-all duration-200 cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
