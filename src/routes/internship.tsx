import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Calendar, Compass, GraduationCap, Sparkles, Users } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/internship")({
  head: () => ({
    meta: [
      { title: "Internship — Neumosoft" },
      { name: "description", content: "A six-month paid residency for emerging engineers, designers, and product thinkers." },
      { property: "og:title", content: "Internship — Neumosoft" },
      { property: "og:description", content: "Residency for emerging engineers, designers, and product thinkers." },
    ],
  }),
  component: InternshipPage,
});

const PILLARS = [
  { icon: GraduationCap, title: "Mentorship by default", body: "Paired with a senior on day one. Weekly 1:1s, code reviews as conversations." },
  { icon: Compass, title: "Real systems", body: "You work on production code paths, not toy projects on the side." },
  { icon: Users, title: "Cross-discipline", body: "Rotate through design, product, and engineering touchpoints over the six months." },
  { icon: Sparkles, title: "Public artifact", body: "Every resident ships a public technical essay or library by the end." },
];

const TIMELINE = [
  { month: "Month 1", title: "Onboarding & shadowing", body: "Tooling, environment, codebase tour. Pair with mentor on small fixes." },
  { month: "Month 2–3", title: "First real ticket", body: "Own a feature end-to-end with mentor review. Begin design / product rotation." },
  { month: "Month 4–5", title: "Project lead", body: "Lead a small project, present at internal review, write the changelog." },
  { month: "Month 6", title: "Public artifact", body: "Ship a public essay or open-source contribution under your name." },
];

const REQUIREMENTS = [
  "Currently studying, recently graduated, or self-taught with a portfolio.",
  "Comfortable writing code in any modern language.",
  "Curiosity > credentials. Show us something you built.",
];

function InternshipPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10" style={{
          background: "radial-gradient(60% 50% at 70% 0%, oklch(0.35 0.12 250 / 0.55), transparent 65%), radial-gradient(40% 40% at 10% 30%, oklch(0.30 0.10 280 / 0.35), transparent 70%)",
        }} />
        <div className="mx-auto max-w-7xl px-5 pt-24 pb-16 sm:px-8 sm:pt-32">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Internship · 6 months · Paid</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight text-display sm:text-6xl md:text-7xl">
              A residency for the next ten years of your craft.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              We take in a small cohort twice a year. You learn by shipping alongside seniors who care
              about the morning after launch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                Apply for the next cohort <ArrowUpRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" /> Next cohort opens Aug 2026
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="card-surface h-full p-6">
                <p.icon className="h-5 w-5" style={{ color: "var(--blue-glow)" }} />
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t hairline">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">How the six months unfold</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-display sm:text-5xl">
              A clear arc, not a holding pattern.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.month} delay={i * 0.05}>
                <div className="relative rounded-2xl border hairline p-6">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    {t.month}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{t.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.body}</p>
                  <span className="absolute right-5 top-5 text-xs font-mono text-muted-foreground/70">
                    0{i + 1}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements + CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="card-surface grid gap-10 p-8 md:grid-cols-2 md:p-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Who we want</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight">
              Curiosity beats credentials.
            </h3>
            <ul className="mt-6 space-y-3 text-sm">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="flex items-start gap-3 text-foreground/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--blue-glow)" }} />
                  <span className="leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border hairline p-6 md:p-8">
            <h4 className="text-lg font-semibold">How to apply</h4>
            <p className="mt-3 text-sm text-muted-foreground">
              Send us a one-page note: who you are, one thing you've built and why, and what you'd want to learn here.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground"
              style={{ background: "var(--gradient-brand)" }}
            >
              Start your application <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
