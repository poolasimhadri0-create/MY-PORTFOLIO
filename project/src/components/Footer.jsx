import { Code2, Heart, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand">
            <Code2 className="h-4 w-4 text-ink-950" strokeWidth={2.5} />
          </span>
          <span className="font-mono text-sm text-slate-400">
            Simhadri<span className="text-accent-400">.dev</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/poolasimhadri0-create"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/5 bg-white/5 p-2 text-slate-400 transition-colors hover:border-accent-500/30 hover:bg-white/10 hover:text-accent-300"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/simhadri-p-a2482035b/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/5 bg-white/5 p-2 text-slate-400 transition-colors hover:border-accent-500/30 hover:bg-white/10 hover:text-accent-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="mailto:poolasimhadri07@gmail.com"
            className="rounded-lg border border-white/5 bg-white/5 p-2 text-slate-400 transition-colors hover:border-accent-500/30 hover:bg-white/10 hover:text-accent-300"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          Built with <Heart className="h-3.5 w-3.5 fill-accent-400 text-accent-400" />{' '}
          by Poola Simhadri · © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
