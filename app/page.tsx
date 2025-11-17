import Link from "next/link";
import { GlowCard } from "../components/GlowCard";
import { Typewriter } from "../components/Typewriter";

const studioHighlights = [
  {
    title: "Design & Front-end",
    description:
      "Interfaces raffinées, micro interactions léchées et performances web au cordeau pour un impact durable.",
    icon: "🎨",
    accent: "#ff8ed4"
  },
  {
    title: "Automation intelligente",
    description:
      "Workflows IA, connecteurs no-code et scripts sur mesure pour accélérer vos équipes produit et marketing.",
    icon: "⚡️",
    accent: "#8be3ff"
  },
  {
    title: "Produits expérientiels",
    description:
      "Prototypage rapide, tests utilisateurs et itérations data-driven afin de transformer les idées en produits cultes.",
    icon: "🧪",
    accent: "#ffd166"
  }
];

const processSteps = [
  {
    label: "01. Immersion",
    title: "On s’imbibe de votre vision",
    description:
      "Une session stratégique pour comprendre votre ADN, vos utilisateurs et les défis à résoudre."
  },
  {
    label: "02. Design Sprint",
    title: "Maquette, prototype, tester",
    description:
      "Nous posons une direction forte, matérialisée par des prototypes interactifs validés auprès de vrais utilisateurs."
  },
  {
    label: "03. Build",
    title: "Code propre, déploiement rapide",
    description:
      "Stack moderne, CI/CD prête à Vercel et documentation claire pour vos équipes internes."
  },
  {
    label: "04. Scaling",
    title: "Mesurer, optimiser, itérer",
    description:
      "Des métriques pilotées en continu afin d’améliorer conversion, rétention et performances techniques."
  }
];

const toolset = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Framer Motion",
  "Supabase",
  "Prisma",
  "LangChain",
  "Playwright",
  "Vercel"
];

export default function HomePage() {
  return (
    <>
      <main className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_top,_rgba(164,120,255,0.5),_transparent_55%)]" />

        <section className="relative flex flex-col gap-12">
          <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60">
                studio créatif
                <span aria-hidden className="text-lg leading-none text-[#ffd166]">
                  •
                </span>
                paris • remote
              </span>
              <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
                Tu sais coder, mais tu veux{" "}
                <span className="text-[#ffd166]">
                  <Typewriter words={["provoquer", "impressionner", "délivrer", "surperformer"]} />
                </span>
              </h1>
              <p className="text-lg text-white/70 md:text-xl">
                Nous fusionnons design, IA et engineering pour créer des expériences web qui laissent
                une empreinte. Produit complet, landing high-converting ou MVP en temps record : on
                ship, on mesure, on recommence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#process"
                  className="accent-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-900 shadow-[0_12px_30px_-15px_rgba(255,141,212,0.8)] transition-transform hover:-translate-y-0.5"
                >
                  Voir notre méthode
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="mailto:hello@tusaiscoder.studio"
                  className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white/80 transition-transform hover:-translate-y-0.5"
                >
                  Lancer un projet
                  <span aria-hidden>✦</span>
                </Link>
              </div>
            </div>

            <div className="glass relative flex w-full max-w-sm flex-col gap-4 overflow-hidden rounded-3xl px-6 py-8">
              <span className="text-xs uppercase tracking-[0.4em] text-white/30">signal</span>
              <h2 className="text-2xl font-semibold text-white">Radar innovation</h2>
              <p className="text-sm leading-relaxed text-white/70">
                Chaque semaine, nous livrons une sélection d’outils, tendances et frameworks pour
                accélérer vos chantiers numériques.
              </p>
              <form className="relative mt-2 flex gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="vous@startup.com"
                  className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 outline-none transition focus:border-[#ff8ed4]"
                  required
                />
                <button
                  type="submit"
                  className="rounded-full border border-[#ffd166]/40 bg-[#ffd166] px-4 py-3 text-xs font-bold uppercase tracking-wide text-slate-900 transition hover:bg-white"
                >
                  S’inscrire
                </button>
              </form>
              <p className="text-xs text-white/40">
                Zéro spam. Que de l’inspiration actionnable.
              </p>
              <span className="pointer-events-none absolute -right-12 bottom-0 h-32 w-32 rounded-full bg-[#ff8ed4]/40 blur-3xl" aria-hidden />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {studioHighlights.map((highlight) => (
              <GlowCard key={highlight.title} {...highlight} />
            ))}
          </div>
        </section>

        <section id="process" className="relative mt-16 space-y-10">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.4em] text-white/40">process</span>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">L’alchimie Tu sais coder</h2>
            <p className="max-w-3xl text-base leading-relaxed text-white/65">
              Une boucle continue entre intuition créative et rigueur produit. Nous limitons les
              slides au strict nécessaire pour privilégier la matière : prototypes, maquettes,
              scénarios utilisateurs, code déjà prêt à shipper.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {processSteps.map((step) => (
              <article
                key={step.label}
                className="glass relative flex flex-col gap-2 rounded-2xl p-6 md:p-7"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.3em] text-white/30">
                  {step.label}
                </span>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-white/65">{step.description}</p>
                <span
                  aria-hidden
                  className="absolute -left-16 top-1/2 hidden h-px w-12 bg-gradient-to-r from-transparent via-white/30 to-white/10 md:block"
                />
              </article>
            ))}
          </div>
        </section>

        <section className="relative mt-16">
          <div className="glass relative flex flex-col gap-10 overflow-hidden rounded-3xl p-8 md:p-12">
            <div className="absolute inset-0 opacity-10">
              <div className="accent-gradient absolute -left-10 top-10 h-40 w-40 rounded-full blur-3xl" />
              <div className="accent-gradient absolute -bottom-10 right-0 h-48 w-48 rounded-full blur-3xl" />
            </div>
            <div className="relative flex flex-col gap-4">
              <span className="text-xs uppercase tracking-[0.4em] text-white/40">stack</span>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Le set-up moderne, sans compromis
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-white/70">
                Nous mélangeons frameworks éprouvés et technologies avant-gardistes pour livrer vite,
                sans sacrifier la maintenabilité. Chaque projet arrive avec un design system prêt,
                des tests automatisés et un pipeline CI/CD optimisé pour Vercel.
              </p>
            </div>

            <div className="relative grid gap-4 md:grid-cols-5">
              {toolset.map((tool) => (
                <span
                  key={tool}
                  className="glass flex items-center justify-center rounded-2xl px-3 py-4 text-sm font-semibold text-white/80"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="relative mt-16">
          <div className="glass flex flex-col gap-8 rounded-3xl px-8 py-10 md:flex-row md:items-center md:justify-between md:px-12">
            <div className="max-w-xl space-y-3">
              <span className="text-xs uppercase tracking-[0.4em] text-[#8be3ff]">next step</span>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Prêt à shipper quelque chose de grand ?
              </h2>
              <p className="text-base text-white/65">
                Partagez votre défi. On vous répond sous 24h avec une proposition honnête, un plan
                d’action et un calendrier réaliste.
              </p>
            </div>
            <Link
              href="https://cal.com/tusaiscoder/30min"
              className="accent-gradient inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-semibold text-slate-900 shadow-[0_12px_30px_-15px_rgba(255,209,102,0.9)]"
            >
              Bookez un call
            </Link>
          </div>
        </section>
      </main>

      <footer className="flex flex-col items-center gap-4 px-6 pb-10 pt-6 text-xs text-white/40">
        <span>© {new Date().getFullYear()} Tu sais coder — Studio produit indépendant</span>
        <div className="flex gap-6">
          <Link href="https://twitter.com/" className="hover:text-white">
            Twitter
          </Link>
          <Link href="https://www.linkedin.com/" className="hover:text-white">
            LinkedIn
          </Link>
          <Link href="mailto:hello@tusaiscoder.studio" className="hover:text-white">
            Contact
          </Link>
        </div>
      </footer>
    </>
  );
}
