import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Linkedin, Loader2 } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'poolasimhadri07@gmail.com',
    href: 'mailto:poolasimhadri07@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 90004 95107',
    href: 'tel:+919000495107',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Simhadri P',
    href: 'https://www.linkedin.com/in/simhadri-p-a2482035b/',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Chittoor, Andhra Pradesh, India',
    href: undefined,
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api/contact";

    try {
      // 1. Try sending via Python FastAPI Backend
      const apiRes = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (apiRes.ok) {
        setSent(true);
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 6000);
        setLoading(false);
        return;
      }
    } catch (apiErr) {
      console.warn("FastAPI backend offline or unreachable, falling back to FormSubmit:", apiErr);
    }

    try {
      // 2. Fallback to FormSubmit.co direct email delivery
      const response = await fetch('https://formsubmit.co/ajax/poolasimhadri07@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          'Sender Name': form.name,
          'Sender Email': form.email,
          'Message Content': form.message,
          _replyto: form.email,
          _subject: `🚀 New Portfolio Message from ${form.name} (${form.email})`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (response.ok) {
        setSent(true);
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 6000);
      } else {
        // 3. Fallback to mailto if AJAX fails
        const subject = encodeURIComponent(`Portfolio Message from ${form.name} (${form.email})`);
        const body = encodeURIComponent(`Sender Name: ${form.name}\nSender Email: ${form.email}\n\nMessage:\n${form.message}`);
        window.location.href = `mailto:poolasimhadri07@gmail.com?subject=${subject}&body=${body}`;
        setSent(true);
        setTimeout(() => setSent(false), 4000);
      }
    } catch (err) {
      console.warn("Direct email delivery error, falling back to mailto:", err);
      // 3. Fallback to mailto if network error or adblocker
      const subject = encodeURIComponent(`Portfolio Message from ${form.name} (${form.email})`);
      const body = encodeURIComponent(`Sender Name: ${form.name}\nSender Email: ${form.email}\n\nMessage:\n${form.message}`);
      window.location.href = `mailto:poolasimhadri07@gmail.com?subject=${subject}&body=${body}`;
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="blob h-80 w-80 bg-brand-cyan" style={{ bottom: '-4rem', left: '10%', opacity: 0.15 }} />

      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mb-14 text-center">
          <p className="mb-3 font-mono text-sm font-medium text-accent-400">
            04. Contact
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
            Let&apos;s Build Together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400">
            Have a project in mind or just want to say hi? Drop a message and
            I&apos;ll get back to you soon.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact info with staggered cascading reveal */}
          <div className="space-y-4 lg:col-span-2">
            {contactInfo.map((c, i) => {
              const content = (
                <div className="interactive-glow group flex items-center gap-4 rounded-2xl glass glass-hover p-5 border border-white/10 transition-all duration-300 hover:border-accent-500/50 hover:bg-accent-500/5 hover:translate-x-2 hover:shadow-[0_0_20px_rgba(0,242,254,0.15)]">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-glow-sm">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      {c.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-200 group-hover:text-accent-200 transition-colors">
                      {c.value}
                    </p>
                  </div>
                </div>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  className="reveal-left block"
                  style={{ transitionDelay: `${i * 0.15}s` }}
                >
                  {content}
                </a>
              ) : (
                <div
                  key={c.label}
                  className="reveal-left"
                  style={{ transitionDelay: `${i * 0.15}s` }}
                >
                  {content}
                </div>
              );
            })}
          </div>

          {/* Form with spring scale portal opening and top accent */}
          <form
            onSubmit={handleSubmit}
            className="reveal-scale relative glass rounded-2xl p-7 lg:col-span-3 border border-white/10 transition-all duration-500 hover:border-accent-500/30 hover:shadow-[0_0_30px_rgba(0,242,254,0.12)]"
            style={{ transitionDelay: '0.2s' }}
          >
            {/* Top glowing accent line */}
            <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-accent-400 to-transparent" />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-400">
                  Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-ink-900/50 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all duration-300 focus:border-accent-500/50 focus:bg-ink-900/80 focus:ring-2 focus:ring-accent-500/20 focus:-translate-y-0.5 focus:shadow-[0_0_15px_rgba(0,242,254,0.15)]"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-400">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-ink-900/50 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all duration-300 focus:border-accent-500/50 focus:bg-ink-900/80 focus:ring-2 focus:ring-accent-500/20 focus:-translate-y-0.5 focus:shadow-[0_0_15px_rgba(0,242,254,0.15)]"
                />
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-400">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-xl border border-white/10 bg-ink-900/50 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all duration-300 focus:border-accent-500/50 focus:bg-ink-900/80 focus:ring-2 focus:ring-accent-500/20 focus:-translate-y-0.5 focus:shadow-[0_0_15px_rgba(0,242,254,0.15)]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || sent}
              className="btn-primary shimmer-effect transition-all duration-300 mt-6 w-full sm:w-auto disabled:opacity-75 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:shadow-glow shadow-glow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Sending Message...
                </>
              ) : sent ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  Message Sent Successfully!
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
