import { Github, Linkedin, Twitter, Code2, Heart } from 'lucide-react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-400 to-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Code2 size={18} className="text-[#080c14]" strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-white text-lg tracking-tight">
              Eyob<span className="text-gradient">.</span>
            </span>
          </a>

          <nav className="flex flex-wrap items-center gap-6 justify-center">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-500 text-sm hover:text-sky-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-slate-500 hover:text-sky-400 hover:border-sky-400/30 transition-all duration-200"
                aria-label={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8 border-t border-white/5">
          <p className="text-slate-600 text-sm">
            &copy; {new Date().getFullYear()} Eyob Tadesse. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm flex items-center gap-1.5">
            Crafted with <Heart size={13} className="text-sky-400 fill-sky-400" /> in Addis Ababa
          </p>
        </div>
      </div>
    </footer>
  );
}
