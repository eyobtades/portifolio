import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Senior Full Stack Developer',
    company: 'TechCorp Solutions',
    period: '2023 — Present',
    description: 'Lead development of enterprise SaaS applications. Architect scalable microservices, mentor junior developers, and drive best practices across the engineering team.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    type: 'work',
    title: 'Full Stack Developer',
    company: 'StartupHub Ethiopia',
    period: '2022 — 2023',
    description: 'Built and maintained multiple client-facing web platforms. Implemented CI/CD pipelines, improved app performance by 40%, and delivered features under tight deadlines.',
    tech: ['Next.js', 'Express', 'MongoDB', 'TypeScript'],
  },
  {
    type: 'work',
    title: 'Frontend Developer',
    company: 'Digital Agency Addis',
    period: '2021 — 2022',
    description: 'Developed responsive web applications and landing pages for diverse clients. Collaborated closely with designers to deliver pixel-perfect implementations.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'Figma'],
  },
  {
    type: 'education',
    title: 'BSc Computer Science',
    company: 'Addis Ababa University',
    period: '2017 — 2021',
    description: 'Graduated with honors. Focused on software engineering, algorithms, and database systems. Final year project: A distributed task management system.',
    tech: ['Java', 'Python', 'SQL', 'Data Structures'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-sky-400 text-sm font-medium mb-4">
            <span className="w-8 h-px bg-sky-400" />
            My Journey
            <span className="w-8 h-px bg-sky-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience &{' '}
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            The path that shaped me into the developer I am today
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-400/50 via-sky-400/20 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div
                key={exp.title}
                className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="hidden md:block md:w-1/2" />

                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-6 z-10">
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                    exp.type === 'work'
                      ? 'bg-[#080c14] border-sky-400 text-sky-400'
                      : 'bg-[#080c14] border-emerald-400 text-emerald-400'
                  }`}>
                    {exp.type === 'work' ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                  </div>
                </div>

                <div className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="card-glass rounded-2xl p-6 card-hover">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                      <Calendar size={12} />
                      <span>{exp.period}</span>
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-1">{exp.title}</h3>
                    <p className={`text-sm font-medium mb-3 ${exp.type === 'work' ? 'text-sky-400' : 'text-emerald-400'}`}>
                      {exp.company}
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-400 text-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
