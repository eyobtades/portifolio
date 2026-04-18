import { Coffee, Code2, Rocket, Users } from 'lucide-react';

const stats = [
  { icon: Code2, value: '50+', label: 'Projects Built' },
  { icon: Coffee, value: '3+', label: 'Years Experience' },
  { icon: Users, value: '20+', label: 'Happy Clients' },
  { icon: Rocket, value: '99%', label: 'Success Rate' },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-sky-400 text-sm font-medium mb-4">
              <span className="w-8 h-px bg-sky-400" />
              About Me
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Turning Ideas Into{' '}
              <span className="text-gradient">Digital Reality</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-5">
              I'm a passionate Full Stack Developer based in Addis Ababa, Ethiopia, with a strong foundation in building modern web applications that are both functional and beautiful. I thrive at the intersection of design and engineering.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              From crafting responsive React UIs to architecting scalable Node.js backends and RESTful APIs, I bring a holistic approach to every project. I believe great software is built with both technical precision and deep empathy for the user.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {['Problem Solver', 'Clean Code Advocate', 'Performance Obsessed', 'Open Source Contributor'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/20 text-sky-400 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-400/10 border border-sky-400/20 text-sky-400 text-sm font-medium hover:bg-sky-400/20 transition-all duration-200"
            >
              Let's Work Together
            </a>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-square max-w-md mx-auto lg:mx-0 lg:ml-auto">
              <img
                src="https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Eyob Tadesse"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 to-transparent" />
              <div className="absolute inset-0 border border-sky-400/20 rounded-2xl" />
            </div>

            <div className="absolute -bottom-6 -left-6 lg:-left-10 bg-[#0d1220] border border-white/10 rounded-xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-400/10 flex items-center justify-center">
                  <Rocket size={18} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">Always Learning</p>
                  <p className="text-slate-400 text-xs">Latest tech & trends</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 lg:-right-4 bg-[#0d1220] border border-white/10 rounded-xl px-4 py-3 shadow-xl">
              <p className="text-sky-400 text-xl font-bold">3+</p>
              <p className="text-slate-400 text-xs">Years of Experience</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="card-glass rounded-xl p-6 text-center card-hover"
            >
              <div className="w-10 h-10 rounded-lg bg-sky-400/10 flex items-center justify-center mx-auto mb-4">
                <Icon size={20} className="text-sky-400" />
              </div>
              <p className="text-3xl font-bold text-white mb-1">{value}</p>
              <p className="text-slate-400 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
