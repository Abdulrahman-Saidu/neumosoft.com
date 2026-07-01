import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Calendar, Code2, Compass, GraduationCap, Home, Paintbrush, Server, Sparkles, Users, Wifi } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/internship")({
  head: () => ({
    meta: [
      { title: "Internship — Neumosoft" },
      { name: "description", content: "A six-month paid residency for emerging engineers, designers, and product thinkers. Kaduna, Nigeria — 3 days on site, 2 remote." },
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

const TRACKS = [
  {
    icon: Code2,
    name: "Frontend Engineering",
    body: "Modern React / TypeScript, design systems, accessibility, and shipping polished interfaces.",
    tags: ["React", "TypeScript", "Tailwind", "Accessibility"],
  },
  {
    icon: Paintbrush,
    name: "UI / UX Design",
    body: "From research to interaction. Figma as a working document, not a deliverable.",
    tags: ["Figma", "Prototyping", "User research", "Design systems"],
  },
  {
    icon: Server,
    name: "Backend Engineering",
    body: "APIs, data modelling, ledgers, workers, and operational thinking from day one.",
    tags: ["Node / Go", "SQL", "APIs", "Observability"],
  },
  {
    icon: Sparkles,
    name: "Product Design",
    body: "Own end-to-end product problems. Discovery, framing, prototyping, and measurable outcomes.",
    tags: ["Discovery", "Framing", "Prototyping", "Metrics"],
  },
];

const SCHEDULE = [
  { day: "Mon", mode: "On site", icon: Home, tone: "brand" as const },
  { day: "Tue", mode: "On site", icon: Home, tone: "brand" as const },
  { day: "Wed", mode: "Remote",  icon: Wifi, tone: "muted" as const },
  { day: "Thu", mode: "Remote",  icon: Wifi, tone: "muted" as const },
  { day: "Fri", mode: "On site", icon: Home, tone: "brand" as const },
];

const TIMELINE = [
  { month: "Month 1",   title: "Onboarding & shadowing", body: "Tooling, environment, codebase tour. Pair with mentor on small fixes." },
  { month: "Month 2–3", title: "First real ticket",       body: "Own a feature end-to-end with mentor review. Begin cross-track rotation." },
  { month: "Month 4–5", title: "Project lead",            body: "Lead a small project, present at internal review, write the changelog." },
  { month: "Month 6",   title: "Public artifact",         body: "Ship a public essay or open-source contribution under your name." },
];

const REQUIREMENTS = [
  "Currently studying, recently graduated, or self-taught with a portfolio.",
  "Based in — or willing to commute weekly to — Kaduna, Nigeria.",
  "Comfortable with 3 on-site days (Mon, Tue, Fri) and 2 remote days (Wed, Thu).",
  "Curiosity beats credentials. Show us something you built.",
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
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Internship · 6 months · Paid · Kaduna, Nigeria
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-display sm:text-6xl md:text-7xl">
              A residency for the next ten years of your craft.
            </h1>
            <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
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

      {/* Weekly schedule */}
      <section className="mx-auto max-w-7xl px-5 pb-6 sm:px-8">
        <Reveal>
          <div className="card-surface p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Weekly rhythm
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  3 days on site. 2 days remote.
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Mon, Tue and Fri at Hafsat Plaza 4 in Kaduna — for pairing, whiteboards, and
                  the parts of the craft that only happen in person. Wed and Thu are deep-work
                  remote days.
                </p>
              </div>
              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {SCHEDULE.map((s) => (
                  <div
                    key={s.day}
                    className="flex flex-col items-center gap-2 rounded-2xl border hairline p-3 text-center"
                    style={{
                      background:
                        s.tone === "brand"
                          ? "var(--gradient-brand)"
                          : "transparent",
                      color:
                        s.tone === "brand"
                          ? "var(--primary-foreground)"
                          : "var(--foreground)",
                    }}
                  >
                    <div className="text-xs font-mono uppercase tracking-[0.18em] opacity-80">
                      {s.day}
                    </div>
                    <s.icon className="h-4 w-4" />
                    <div className="text-[10px] font-medium uppercase tracking-wider">
                      {s.mode}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Tracks */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Tracks</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-display sm:text-4xl md:text-5xl">
            Four disciplines. One studio.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {TRACKS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <div className="card-surface h-full p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border hairline">
                    <t.icon className="h-4 w-4" style={{ color: "var(--blue-glow)" }} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{t.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.body}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {t.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border hairline px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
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
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-display sm:text-4xl md:text-5xl">
              A clear arc, not a holding pattern.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        <div className="card-surface grid gap-10 p-7 sm:p-10 md:grid-cols-2 md:p-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Who we want</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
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
              Send us a one-page note: who you are, one thing you've built and why, and which track
              you'd choose (Frontend, UI/UX, Backend, or Product Design).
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
