import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Twitter, Check } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team & Careers — Neumosoft" },
      { name: "description", content: "Meet the engineers, designers, and operators behind Neumosoft — and the roles we're hiring for." },
      { property: "og:title", content: "Team & Careers — Neumosoft" },
      { property: "og:description", content: "The people, hiring, and what we look for." },
    ],
  }),
  component: TeamPage,
});

type Person = {
  name: string;
  title: string;
  bio: string;
  initials: string;
  gradient: string;
  socials: { kind: "linkedin" | "twitter" | "github"; href: string }[];
};

const TEAM: Person[] = [
  {
    name: "Abdulrahman Saidu",
    title: "CEO & Co-Founder",
    bio: "Leads product direction and client engagements. Keeps the team focused on what ships and what matters.",
    initials: "AS",
    gradient: "linear-gradient(135deg, oklch(0.55 0.18 250), oklch(0.30 0.10 260))",
    socials: [
      { kind: "linkedin", href: "#" },
      { kind: "twitter", href: "#" },
    ],
  },
  {
    name: "Musa Zubairu",
    title: "CTO & Co-Founder",
    bio: "Owns the technical foundation. Architecture, infrastructure, and every critical engineering decision.",
    initials: "MZ",
    gradient: "linear-gradient(135deg, oklch(0.62 0.14 220), oklch(0.32 0.08 250))",
    socials: [
      { kind: "linkedin", href: "#" },
      { kind: "github", href: "#" },
    ],
  },
  {
    name: "Muhammad Muhammad Nuraddeen",
    title: "COO",
    bio: "Oversees day-to-day operations, keeping delivery, process, and the team running in sync.",
    initials: "MMN",
    gradient: "linear-gradient(135deg, oklch(0.58 0.16 280), oklch(0.30 0.09 270))",
    socials: [{ kind: "linkedin", href: "#" }],
  },
  {
    name: "Ibrahim Usman",
    title: "CFO",
    bio: "Manages financial operations, partnerships, and the business structures that keep Neumosoft running clean.",
    initials: "IU",
    gradient: "linear-gradient(135deg, oklch(0.65 0.10 320), oklch(0.30 0.08 290))",
    socials: [{ kind: "linkedin", href: "#" }],
  },
  {
    name: "Sanusi Abdulkadir",
    title: "Senior Developer",
    bio: "Builds across the stack. Turns requirements into working, production-ready software.",
    initials: "SA",
    gradient: "linear-gradient(135deg, oklch(0.60 0.12 200), oklch(0.30 0.08 230))",
    socials: [
      { kind: "linkedin", href: "#" },
      { kind: "github", href: "#" },
    ],
  },
];

const REQUIREMENTS = [
  "You write code that works in production, not just locally.",
  "You communicate clearly and take ownership without being told twice.",
  "You are comfortable with ambiguity and can scope your own work.",
  "You care about the product, not just the task.",
  "You want to grow inside a team that ships real things.",
];

function TeamPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0" style={{
            background: "radial-gradient(60% 50% at 30% 0%, oklch(0.30 0.10 250 / 0.55), transparent 65%), radial-gradient(40% 40% at 90% 20%, oklch(0.40 0.12 220 / 0.35), transparent 70%)",
          }} />
        </div>
        <div className="mx-auto max-w-7xl px-5 pt-15 pb-16 sm:px-8 sm:pt-32">
          <Reveal>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-display sm:text-4xl md:text-6xl">
              The people behind every decision.</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              A focused leadership team with full accountability across every product we ship.</p>
          </Reveal>
        </div>
      </section>

      {/* Team grid */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.04}>
              <motion.article
                whileHover={{ y: -4 }}
                className="card-surface group relative overflow-hidden p-5"
              >
                <div
                  className="relative aspect-square w-full overflow-hidden rounded-xl" style={{ background: p.gradient }}
                >
                  <div aria-hidden className="absolute inset-0 grid-noise opacity-[0.12]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="text-4xl font-semibold tracking-tight text-white/95">                      {p.initials}
                    </span>
                  </div>
                  <div aria-hidden className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, transparent 55%, oklch(0 0 0 / 0.55))" }} />
                </div>
                <div className="mt-5">
                  <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {p.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.bio}</p>
                  <div className="mt-4 flex items-center gap-2">
                    {p.socials.map((s) => (
                      <a
                        key={s.kind}
                        href={s.href}
                        aria-label={`${p.name} on ${s.kind}`}
                        className="grid h-8 w-8 place-items-center rounded-full border hairline text-foreground/70 transition-colors hover:text-foreground"
                      >
                        {s.kind === "linkedin" && <Linkedin className="h-3.5 w-3.5" />}
                        {s.kind === "twitter" && <Twitter className="h-3.5 w-3.5" />}
                        {s.kind === "github" && <Github className="h-3.5 w-3.5" />}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Hiring */}
      <section className="border-t hairline">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Work with us</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-display sm:text-5xl md:text-6xl">
                We work with people who take their craft seriously.
              </h2>
              <p className="mt-6 max-w-lg text-muted-foreground">
                If that is you, reach out.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-surface p-6 md:p-8">
                <h3 className="text-lg font-semibold">What we're looking for</h3>
                <ul className="mt-5 space-y-3">
                  {REQUIREMENTS.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-foreground/85">
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full"
                        style={{ background: "var(--gradient-brand)" }}>
                        <Check className="h-2.5 w-2.5 text-primary-foreground" />
                      </span>
                      <span className="leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
