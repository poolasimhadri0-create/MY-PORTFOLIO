import { useState, useEffect, useRef } from 'react';
import {
  Code,
  Layers,
  Database,
  Brain,
  Award,
} from 'lucide-react';
import { useTilt } from '@/hooks/useTilt';

const categories = [
  {
    title: 'Languages',
    icon: Code,
    skills: [
      { name: 'Python', level: 95 },
      { name: 'JavaScript', level: 88 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
    ],
  },
  {
    title: 'Frameworks & Web Tech',
    icon: Layers,
    skills: [
      { name: 'FastAPI', level: 85 },
      { name: 'React.js', level: 88 },
      { name: 'Bootstrap', level: 82 },
    ],
  },
  {
    title: 'Databases & Tools',
    icon: Database,
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'VS Code', level: 95 },
      { name: 'OpenCV', level: 80 },
    ],
  },
  {
    title: 'ML Tools',
    icon: Brain,
    skills: [
      { name: 'Scikit-Learn', level: 90 },
      { name: 'CatBoost', level: 85 },
      { name: 'XGBoost', level: 88 },
      { name: 'Random Forest', level: 92 },
    ],
  },
];

const certifications = [
  'Python Full Stack — Coursera',
  'Python Internship — ProgMaster',
  'AI Concepts & Techniques — NPTEL',
];

function SkillBar({ skill, index }) {
  const [width, setWidth] = useState(0);
  const barRef = useRef(null);

  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          timer = setTimeout(() => {
            setWidth(skill.level);
          }, 150 + index * 120);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [skill.level, index]);

  return (
    <div
      ref={barRef}
      className="group/skill relative flex flex-col gap-2 rounded-xl p-2.5 transition-all duration-300 hover:bg-white/5 hover:translate-x-1 hover:shadow-[0_0_15px_rgba(0,242,254,0.1)] cursor-default border border-transparent hover:border-white/10"
    >
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="flex items-center gap-2 text-slate-300 transition-colors duration-300 group-hover/skill:text-accent-200">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-400 transition-all duration-300 group-hover/skill:scale-150 group-hover/skill:shadow-[0_0_8px_#00f2fe]" />
          {skill.name}
        </span>
        <span className="font-mono text-xs font-semibold text-accent-300 transition-colors duration-300 group-hover/skill:text-accent-100">
          {skill.level}%
        </span>
      </div>

      {/* Track */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-ink-950/80 p-0.5 border border-white/10 shadow-inner">
        {/* Fill */}
        <div
          className="relative h-full rounded-full bg-gradient-brand transition-all duration-1000 ease-out group-hover/skill:brightness-125 shadow-[0_0_10px_rgba(0,242,254,0.4)] group-hover/skill:shadow-[0_0_18px_rgba(0,242,254,0.8)]"
          style={{ width: `${width}%` }}
        >
          {/* Shimmer overlay */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />

          {/* Glowing tip at right edge */}
          <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white shadow-[0_0_6px_#fff,0_0_12px_#00f2fe]" />
        </div>
      </div>
    </div>
  );
}

function SkillCategoryCard({ cat, i }) {
  const { ref, tiltProps, glareStyle } = useTilt({ maxDeg: 6, scale: 1.03 });

  return (
    <div
      ref={ref}
      {...tiltProps}
      className="reveal-scale card-tilt-wrapper relative overflow-hidden glass group rounded-2xl p-6 border border-white/10 transition-all duration-500 hover:border-accent-500/50 hover:shadow-glow flex flex-col justify-between"
      style={{
        ...tiltProps.style,
        transitionDelay: `${i * 0.1}s`,
      }}
    >
      {/* Specular glare reflection */}
      <div style={glareStyle} className="card-glare" />

      <div className="relative z-10">
        <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-glow-sm">
          <cat.icon className="h-5 w-5" />
        </div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-200 group-hover:text-accent-200 transition-colors">
          {cat.title}
        </h3>
        <div className="space-y-2 mt-2">
          {cat.skills.map((s, idx) => (
            <SkillBar key={s.name} skill={s} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      {/* subtle bg accent */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-900/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mb-14 text-center">
          <p className="mb-3 font-mono text-sm font-medium text-accent-400">
            02. Skills
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
            Technical Arsenal
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400">
            A blend of full-stack web technologies and applied machine learning
            tools, honed through hands-on projects and coursework.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <SkillCategoryCard key={cat.title} cat={cat} i={i} />
          ))}
        </div>

        {/* Certifications */}
        <div
          className="reveal-scale mt-10 glass rounded-2xl p-7 border border-white/10 transition-all duration-500 hover:border-accent-500/30 hover:shadow-[0_0_25px_rgba(0,242,254,0.1)]"
          style={{ transitionDelay: '0.25s' }}
        >
          <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-100">
            <Award className="h-5 w-5 text-accent-400 animate-pulse" />
            Certifications
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {certifications.map((c, i) => (
              <div
                key={c}
                className="interactive-glow group flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-accent-500/50 hover:bg-accent-500/10 hover:scale-[1.02] hover:translate-x-1 hover:shadow-[0_0_15px_rgba(0,242,254,0.2)] cursor-default"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-brand text-ink-950 shadow-glow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                  <Award className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <span className="text-sm font-medium leading-snug text-slate-300 group-hover:text-slate-100 transition-colors">
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
