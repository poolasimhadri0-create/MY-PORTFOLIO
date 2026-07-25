import { GraduationCap, School, Award, User } from 'lucide-react';
import { useTilt } from '@/hooks/useTilt';

const education = [
  {
    period: '2022 – 2026',
    title: 'B.Tech in Computer Science & Engineering',
    place: 'Siddharth Institute of Engineering and Technology, Puttur',
    detail: 'CGPA: 7.25',
    icon: GraduationCap,
  },
  {
    period: '2020 – 2022',
    title: 'Intermediate — MPC',
    place: 'Sri Chaitanya Junior College, Tirupati',
    detail: 'Science stream',
    icon: School,
  },
];

const highlights = [
  {
    title: 'Full Stack Development',
    body: 'Building end-to-end web applications with Python, Django, FastAPI, and React — covering backend APIs, database design, and responsive frontends.',
    icon: User,
  },
  {
    title: 'Applied Machine Learning',
    body: 'Designing interpretable ML pipelines with Scikit-Learn, CatBoost, and XGBoost for real-world domains like agriculture and healthcare.',
    icon: Award,
  },
];

function HighlightCard({ h, i }) {
  const { ref, tiltProps, glareStyle } = useTilt({ maxDeg: 6, scale: 1.02 });
  const revealClass = i % 2 === 0 ? 'reveal-left' : 'reveal-right';

  return (
    <div
      ref={ref}
      {...tiltProps}
      className={`${revealClass} card-tilt-wrapper relative overflow-hidden glass glass-hover rounded-2xl p-7 border border-white/10 transition-all duration-500 hover:border-accent-500/50 hover:shadow-glow`}
      style={{
        ...tiltProps.style,
        transitionDelay: `${i * 0.12}s`,
      }}
    >
      <div style={glareStyle} className="card-glare" />

      <div className="relative z-10">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-glow-sm">
          <h.icon className="h-6 w-6" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-slate-100 group-hover:text-accent-200 transition-colors">
          {h.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-400">{h.body}</p>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mb-14 text-center">
          <p className="mb-3 font-mono text-sm font-medium text-accent-400">
            01. About Me
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {highlights.map((h, i) => (
            <HighlightCard key={h.title} h={h} i={i} />
          ))}
        </div>

        {/* Education timeline */}
        <div className="reveal mt-16">
          <h3 className="mb-8 flex items-center gap-2 text-xl font-semibold text-slate-100">
            <GraduationCap className="h-5 w-5 text-accent-400 animate-pulse" />
            Education
          </h3>

          <div className="relative ml-3 space-y-10 border-l border-white/10 pl-8">
            {education.map((e, i) => (
              <div
                key={e.title}
                className="reveal-scale relative group"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                {/* node */}
                <span className="absolute -left-[42px] top-1 grid h-6 w-6 place-items-center rounded-full bg-ink-800 ring-4 ring-ink-950 transition-transform duration-300 group-hover:scale-125">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-brand shadow-glow-sm animate-ping" />
                </span>

                <div className="interactive-glow glass glass-hover rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:border-accent-500/50 hover:bg-accent-500/5 hover:translate-x-1.5 hover:shadow-[0_0_20px_rgba(0,242,254,0.15)]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-accent-500/10 px-3 py-1 font-mono text-xs font-medium text-accent-300 ring-1 ring-accent-500/20">
                    <e.icon className="h-3.5 w-3.5" />
                    {e.period}
                  </span>
                  <h4 className="mt-3 text-base font-semibold text-slate-100 group-hover:text-accent-200 transition-colors">
                    {e.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-400">{e.place}</p>
                  <p className="mt-2 text-sm font-medium text-accent-200">
                    {e.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
