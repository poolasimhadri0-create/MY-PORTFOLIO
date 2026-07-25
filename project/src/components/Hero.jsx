import { useEffect, useState } from 'react';
import { Mail, MapPin, ArrowDown, Sparkles, Code2, Brain, Linkedin } from 'lucide-react';

const ROLES = [
  'Python Full Stack Developer',
  'AI / ML Developer',
  'Django & React Builder',
  'Machine Learning Engineer',
];

function useTypewriter(words, speed = 75, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;

    if (!deleting && charIdx < current.length) {
      // Typing forward — display next character
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, speed);
    } else if (!deleting && charIdx === current.length) {
      // Finished typing — pause, then start deleting
      timeout = setTimeout(() => {
        setDeleting(true);
      }, pause);
    } else if (deleting && charIdx > 0) {
      // Deleting backward — remove last character
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, speed / 2);
    } else if (deleting && charIdx === 0) {
      // Finished deleting — move to next word (stay at 0, don't go to -1)
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

const NAME = 'POOLA SIMHADRI';

export default function Hero() {
  const role = useTypewriter(ROLES);
  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24"
    >
      {/* Animated background on page open */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-0 animate-grid-open [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center stagger-children">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-accent-200">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
          </span>
          Available for opportunities
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl">
          <span className="block text-slate-200">Hi, I&apos;m</span>
          <span className="mt-2 block" aria-label={NAME}>
            {NAME.split('').map((ch, i) => (
              <span
                key={i}
                className="hero-name-letter inline-block"
                style={{
                  animation: 'name-letter 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
                  animationDelay: `${0.3 + i * 0.05}s`,
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
          <span className="mt-1 inline-block text-3xl sm:text-5xl md:text-6xl">
            👋
          </span>
        </h1>

        {/* Typewriter role */}
        <p className="mx-auto mt-6 min-h-[2rem] max-w-2xl text-lg font-medium text-slate-300 sm:text-xl sm:min-h-[2.25rem]">
          <span className="text-gradient font-semibold typewriter-cursor">
            {role}
          </span>
        </p>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Passionate about building scalable web applications with Django/React
          and intelligent machine learning solutions for real-world problems.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button onClick={() => scrollTo('#projects')} className="btn-primary shimmer-effect interactive-glow hover:scale-105">
            <Sparkles className="h-5 w-5" />
            Explore Projects
          </button>
          <button onClick={() => scrollTo('#contact')} className="btn-secondary shimmer-effect interactive-glow hover:scale-105">
            <Mail className="h-5 w-5" />
            Contact Me
          </button>
        </div>

        {/* Quick info */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400">
          <a
            href="mailto:poolasimhadri07@gmail.com"
            className="interactive-glow inline-flex items-center gap-2 transition-all duration-300 hover:text-accent-300 hover:scale-105"
          >
            <Mail className="h-4 w-4 text-accent-400" />
            poolasimhadri07@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/simhadri-p-a2482035b/"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-glow inline-flex items-center gap-2 transition-all duration-300 hover:text-accent-300 hover:scale-105"
          >
            <Linkedin className="h-4 w-4 text-accent-400" />
            LinkedIn Profile
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent-400" />
            Chittoor, Andhra Pradesh, India
          </span>
        </div>

        {/* Role chips */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          {[
            { icon: Code2, label: 'Full Stack' },
            { icon: Brain, label: 'AI / ML' },
            { icon: Sparkles, label: 'Django · React · FastAPI' },
          ].map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="interactive-glow inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-sm transition-all duration-300 hover:border-accent-500/60 hover:bg-accent-500/15 hover:scale-110 hover:shadow-[0_0_15px_rgba(0,242,254,0.3)] cursor-default"
            >
              <Icon className="h-3.5 w-3.5 text-accent-400 animate-pulse" />
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-accent-300"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </button>
    </section>
  );
}
