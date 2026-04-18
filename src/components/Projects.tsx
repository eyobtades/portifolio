import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    title: 'ShopFlow — E-Commerce Platform',
    description: 'Full-featured e-commerce platform with real-time inventory, cart, Stripe payments, and an admin dashboard. Built with Next.js, Supabase, and Tailwind CSS.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=700',
    tags: ['Next.js', 'Supabase', 'Stripe', 'TypeScript'],
    category: 'Full Stack',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'TaskForge — Project Management',
    description: 'Collaborative project management app with real-time updates, kanban boards, team roles, and file attachments. Inspired by Linear.',
    image: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=700',
    tags: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
    category: 'Full Stack',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'DevBlog — Content Platform',
    description: 'Developer blogging platform with markdown support, syntax highlighting, tags, and a clean reading experience.',
    image: 'https://images.pexels.com/photos/1591056/pexels-photo-1591056.jpeg?auto=compress&cs=tinysrgb&w=700',
    tags: ['Next.js', 'MDX', 'Prisma', 'PostgreSQL'],
    category: 'Frontend',
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'AuthKit — Auth API Service',
    description: 'Production-ready authentication microservice with JWT, refresh tokens, OAuth integrations, and rate limiting.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=700',
    tags: ['Node.js', 'Express', 'Redis', 'Docker'],
    category: 'Backend',
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'WeatherWave — Weather Dashboard',
    description: 'Beautiful weather dashboard with forecasts, interactive maps, and hourly charts. Uses OpenWeather API.',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=700',
    tags: ['React', 'TypeScript', 'Chart.js', 'API'],
    category: 'Frontend',
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'ChatPulse — Real-Time Messaging',
    description: 'Real-time messaging app with rooms, direct messages, file sharing, and online presence indicators.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=700',
    tags: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    category: 'Full Stack',
    github: '#',
    live: '#',
    featured: false,
  },
];

const filters = ['All', 'Full Stack', 'Frontend', 'Backend'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-sky-400 text-sm font-medium mb-4">
            <span className="w-8 h-px bg-sky-400" />
            Portfolio
            <span className="w-8 h-px bg-sky-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            A selection of projects I've built — each one a challenge tackled with care
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === f
                  ? 'bg-sky-400 text-[#080c14]'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-sky-400/30'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="card-glass rounded-2xl overflow-hidden card-hover group"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-transparent to-transparent opacity-60" />
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <a
                    href={project.github}
                    className="w-8 h-8 rounded-lg bg-[#080c14]/80 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:text-sky-400 transition-colors"
                  >
                    <Github size={14} />
                  </a>
                  <a
                    href={project.live}
                    className="w-8 h-8 rounded-lg bg-[#080c14]/80 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:text-sky-400 transition-colors"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
                {project.featured && (
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-sky-400/20 border border-sky-400/30 text-sky-400 text-xs font-medium backdrop-blur-sm">
                      Featured
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-white font-semibold text-base mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-400 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.live}
                  className="inline-flex items-center gap-1.5 text-sky-400 text-sm font-medium hover:gap-2.5 transition-all duration-200 group/link"
                >
                  View Project
                  <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-slate-300 text-sm font-medium hover:border-sky-400/30 hover:text-sky-400 transition-all duration-200"
          >
            <Github size={16} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
