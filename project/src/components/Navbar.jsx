import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 250;
      let currentSection = '#home';

      for (const link of links) {
        const section = document.querySelector(link.href);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = link.href;
          }
        }
      }
      setActive(currentSection);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setActive(href);
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 backdrop-blur-2xl border-b border-brand-cyan/35 ${scrolled
        ? 'py-3 bg-gradient-to-r from-ink-950/95 via-ink-900/95 to-ink-950/95 shadow-[0_4px_30px_rgba(0,242,254,0.3)] border-brand-cyan/50'
        : 'py-4 bg-gradient-to-r from-ink-950/85 via-[#0c1830]/85 to-ink-950/85 shadow-[0_4px_25px_rgba(0,242,254,0.15)]'
        }`}
    >
      {/* Container exactly matched to Hero and all sections (max-w-6xl px-5) */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <button
          onClick={() => go('#home')}
          className="group flex items-center"
        >
          <span className="portfolio-logo-animated font-black tracking-widest text-2xl">
            PORTFOLIO
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1.5 md:flex">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className={`interactive-glow relative rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${isActive
                    ? 'border border-brand-cyan/60 bg-gradient-to-r from-brand-cyan/20 to-brand-blue/20 text-brand-cyan shadow-[0_0_15px_rgba(0,242,254,0.4)] scale-105 animate-neon-pulse'
                    : 'border border-transparent text-slate-300 hover:border-brand-cyan/30 hover:bg-brand-cyan/10 hover:text-white hover:scale-105'
                    }`}
                >
                  {l.label}
                </button>
              </li>
            );
          })}
        </ul>

        <a
          href="mailto:poolasimhadri07@gmail.com"
          className="hidden btn-primary shimmer-effect interactive-glow !px-5 !py-2 text-sm md:inline-flex shadow-glow hover:scale-105"
        >
          Hire Me
        </a>

        {/* Mobile toggle button */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="interactive-glow grid h-10 w-10 place-items-center rounded-xl border border-brand-cyan/30 bg-ink-900/50 text-slate-200 transition-colors hover:border-brand-cyan md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5 text-brand-cyan" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown matched to max-w-6xl px-5 */}
      <div
        className={`mx-auto max-w-6xl px-5 overflow-hidden transition-all duration-400 md:hidden ${open ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0'
          }`}
      >
        <ul className="flex flex-col gap-2 rounded-2xl border border-brand-cyan/40 bg-gradient-to-b from-ink-950/95 to-ink-900/95 backdrop-blur-2xl p-5 shadow-[0_0_30px_rgba(0,242,254,0.25)]">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className={`interactive-glow w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-300 ${isActive
                    ? 'border border-brand-cyan/60 bg-gradient-to-r from-brand-cyan/20 to-brand-blue/20 text-brand-cyan shadow-[0_0_15px_rgba(0,242,254,0.3)] animate-neon-pulse'
                    : 'border border-transparent text-slate-300 hover:bg-brand-cyan/10 hover:text-white'
                    }`}
                >
                  {l.label}
                </button>
              </li>
            );
          })}
          <li className="pt-2 border-t border-brand-cyan/20">
            <a
              href="mailto:poolasimhadri07@gmail.com"
              onClick={() => setOpen(false)}
              className="btn-primary shimmer-effect interactive-glow block text-center w-full !py-3 text-sm shadow-glow"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
