import {
  Bug,
  Stethoscope,
  ShoppingCart,
  UtensilsCrossed,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
import { useTilt } from '@/hooks/useTilt';
import AnimatedCounter from '@/components/AnimatedCounter';

const projects = [
  {
    id: 1,
    title: 'Smart Ensemble Pest Detection & Soil Fertility Analysis',
    category: 'AI / Machine Learning & Agriculture',
    icon: Bug,
    image:
      'https://images.pexels.com/photos/2886937/pexels-photo-2886937.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
    features: [
      'Built a GPU-independent pest detection and soil analysis system achieving 94% pest classification and 92% soil fertility accuracy.',
      'Implemented real-time NPK-based soil assessment with crop-specific fertilizer recommendations.',
      'Designed an interpretable feature analysis module to enhance decision transparency for farmers.',
    ],
    stack: ['Python', 'OpenCV', 'Scikit-Learn', 'CatBoost', 'XGBoost', 'Random Forest', 'MySQL'],
    metrics: [
      { label: 'Pest Accuracy', value: '94%' },
      { label: 'Soil Accuracy', value: '92%' },
    ],
    demoUrl: 'https://github.com/poolasimhadri0-create/Smart-Ensemble-Pest-Detection',
    githubUrl: 'https://github.com/poolasimhadri0-create/Smart-Ensemble-Pest-Detection',
  },
  {
    id: 2,
    title: 'Hospital Management System',
    category: 'Full Stack Web Application',
    icon: Stethoscope,
    image:
      'https://media.istockphoto.com/id/2232013016/photo/doctor-using-laptop-with-holographic-shield-and-lock-representing-healthcare-cybersecurity.jpg?s=612x612&w=0&k=20&c=pmm-0RNDDt2MLiJsf1QUAIbsEA8ea05xJUwlQaUy_6g=',
    features: [
      'Developed an end-to-end management platform to streamline administrative workflows and department operations.',
      'Implemented modules for patient registration, medical history tracking, dynamic doctor scheduling, and record management.',
      'Built a secure database architecture to ensure fast query responses and accurate data storage.',
    ],
    stack: ['Python', 'FastAPI/Django', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    demoUrl: 'https://poolasimhadri0-create.github.io/Hospital-Management-System/',
    githubUrl: 'https://github.com/poolasimhadri0-create/Hospital-Management-System',
  },
  {
    id: 3,
    title: 'Grocery E-Commerce Platform',
    category: 'Web Development / E-Commerce',
    icon: ShoppingCart,
    image:
      'https://media.istockphoto.com/id/1027666252/photo/e-commerce-internet-shopping-cart-mobile-phone-app-supermarket.jpg?s=612x612&w=0&k=20&c=dlBaH-HHGIDd7BDPXF9WQKGzoE9-n57Ivv4ku0hnb40=',
    features: [
      'Designed an interactive e-commerce platform for digital grocery ordering and inventory management.',
      'Built real-time cart functionality, product search filters, category sorting, and total price calculation.',
      'Created an intuitive admin dashboard to update stock availability and manage incoming orders.',
    ],
    stack: ['JavaScript', 'React.js', 'HTML5', 'CSS3', 'MySQL'],
    demoUrl: 'https://groceryfresh.netlify.app/',
    githubUrl: 'https://github.com/poolasimhadri0-create/GROCERY-',
  },
  {
    id: 4,
    title: 'Meal Finder Application',
    category: 'Frontend & Web API Application',
    icon: UtensilsCrossed,
    image:
      'https://media.istockphoto.com/id/1253933465/photo/online-food-delivery-concept-for-indian-restaurant-showing-plastic-containers-with-food.jpg?s=612x612&w=0&k=20&c=Q87_m-AtS7JsB_ChICD7t88U2L_J5nbSxRvPoiTbuok=',
    features: [
      'Created a dynamic recipe search engine integrated with third-party culinary REST APIs.',
      'Implemented features to search meals by main ingredient, view step-by-step cooking instructions, and fetch video tutorials.',
      'Optimized UI responsiveness for instant search filtering and mobile recipe browsing.',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    demoUrl: 'https://poolasimhadri0-create.github.io/MEAL-FINDER/',
    githubUrl: 'https://github.com/poolasimhadri0-create/MEAL-FINDER',
  },
];

function ProjectCard({ p, i }) {
  const { ref, tiltProps, glareStyle } = useTilt({ maxDeg: 7, scale: 1.02 });
  const revealClass = i % 2 === 0 ? 'reveal-left' : 'reveal-right';

  return (
    <article
      ref={ref}
      {...tiltProps}
      className={`${revealClass} card-tilt-wrapper group relative overflow-hidden rounded-2xl glass border border-white/8 transition-all duration-500 hover:border-accent-500/60 hover:shadow-glow`}
      style={{
        ...tiltProps.style,
        transitionDelay: `${i * 0.12}s`,
      }}
    >
      {/* Glare reflection overlay */}
      <div style={glareStyle} className="card-glare" />

      {/* Photo */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={p.image}
          alt={p.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* gradient overlay */}
        <div className="project-img-overlay" />

        {/* category pill over image */}
        <span className="absolute left-4 top-4 rounded-full bg-ink-950/70 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-300 backdrop-blur-sm ring-1 ring-accent-500/30">
          {p.category}
        </span>

        {/* icon on image */}
        <div className="absolute right-4 top-4 flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand shadow-glow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <p.icon className="h-5 w-5 text-ink-950" strokeWidth={2.2} />
          </div>
        </div>

        {/* Live Demo button slides up on hover */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center pb-5 transition-transform duration-400 group-hover:translate-y-0 z-20">
          <a
            href={p.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shimmer-effect interactive-glow inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-glow transition-transform duration-300 hover:scale-105"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="h-4 w-4" strokeWidth={2.5} />
            Live Demo
          </a>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 relative z-10">
        <h3 className="mb-4 text-lg font-bold leading-snug text-slate-100 group-hover:text-accent-200 transition-colors">
          {p.title}
        </h3>

        {/* metrics */}
        {p.metrics && (
          <div className="mb-5 grid grid-cols-2 gap-3">
            {p.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-accent-500/20 bg-accent-500/5 px-4 py-3 text-center transition-all duration-300 group-hover:border-accent-500/50 group-hover:bg-accent-500/15 group-hover:scale-[1.03]"
              >
                <AnimatedCounter
                  value={m.value}
                  className="text-2xl font-bold text-gradient inline-block"
                />
                <p className="mt-0.5 text-xs text-slate-400">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* features */}
        <ul className="space-y-2.5">
          {p.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* stack + demo/github link row */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-5">
          <div className="flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <span
                key={t}
                className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300 ring-1 ring-white/5 transition-colors group-hover:text-accent-200 group-hover:border-accent-500/30"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={p.githubUrl || p.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-glow inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white hover:scale-105"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={p.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-effect interactive-glow inline-flex items-center gap-1.5 rounded-lg border border-accent-500/30 bg-accent-500/5 px-3 py-1.5 text-xs font-semibold text-accent-300 transition-all duration-300 hover:border-accent-400 hover:bg-accent-500/15 hover:text-accent-100 hover:scale-105"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-grid opacity-[0.07]" />

      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mb-14 text-center">
          <p className="mb-3 font-mono text-sm font-medium text-accent-400">
            03. Projects
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
            Featured Work
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400">
            A selection of projects spanning full-stack web development and
            applied machine learning.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
