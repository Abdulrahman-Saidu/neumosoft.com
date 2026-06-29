import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Gauge, Layers, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { DeviceMockup } from "@/components/site/DeviceMockup";
import { Reveal } from "@/components/site/Reveal";
import { PageTransition } from "@/components/site/PageTransition";
import arch1 from "@/assets/architecture-1.jpg";
import arch2 from "@/assets/architecture-2.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neumosoft — The complete software suite" },
      { name: "description", content: "B2B and B2C SaaS engineering: tailored architecture, responsive interfaces, performant builds, and scalable infrastructure." },
      { property: "og:title", content: "Neumosoft — The complete software suite" },
      { property: "og:description", content: "B2B. B2C. Simply SaaS." },
    ],
  }),
  component: Home,
});

const PILLARS = [
  { icon: Sparkles, title: "Tailored Solutions", body: "Custom technical architecture mapped to your domain, not a templated stack.", glow: "var(--cyan-glow)" },
  { icon: Layers, title: "Responsive Design", body: "Pixel-precise interfaces engineered for every viewport and input model.", glow: "var(--blue-glow)" },
  { icon: Gauge, title: "Performance Optimized", body: "Lightweight builds, edge delivery, sub-100ms interaction budgets.", glow: "var(--purple-glow)" },
  { icon: ShieldCheck, title: "Scalable & Secure", body: "Enterprise-grade infrastructure with audited access, isolation, and observability.", glow: "var(--pink-glow)" },
];

function Home() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 grid-noise opacity-[0.35]" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[640px] w-[1100px] -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, oklch(0.45 0.22 250 / 0.45), transparent 70%)" }} />

        <div className="mx-auto max-w-7xl px-5 pt-24 pb-20 sm:px-8 sm:pt-32 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex max-w-fit items-center gap-2 rounded-full border hairline px-4 py-1.5 text-xs text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--cyan-glow)", boxShadow: "0 0 12px var(--cyan-glow)" }} />
            Engineering studio · est. 2021
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: [0.22, 1, 0.36seller, 1] as never }}
            className="mt-8 text-center text-[14vw] font-extrabold leading-[0.92] tracking-[-0.045em] text-display sm:text-7xl md:text-[112px]"
            style={{ fontFeatureSettings: "'ss01'" }}
          >
            The complete<br />software suite.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-center text-lg text-muted-foreground sm:text-xl"
          >
            B2B. B2C. Simply SaaS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--gradient-brand)", boxShadow: "var(--shadow-glow-blue)" }}>
              Plan a project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/solutions" className="inline-flex items-center gap-2 rounded-full border hairline px-5 py-2.5 text-sm font-medium hover:bg-secondary/50">
              See capabilities
            </Link>
          </motion.div>

          <div className="mt-20">
            <DeviceMockup />
          </div>
        </div>
      </section>

      {/* PILLARS — bento */}
      <section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <SectionLabel index="01" label="Core pillars" />
          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-display sm:text-5xl md:text-6xl">
            Four disciplines.<br />One delivery standard.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-6 md:grid-rows-2">
          {PILLARS.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.06}
              className={
                i === 0 ? "md:col-span-3 md:row-span-2" :
                i === 1 ? "md:col-span-3" :
                "md:col-span-3 md:col-start-4"
              }
            >
              <PillarCard {...p} large={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* PARALLAX 1 */}
      <ParallaxBand
        image={arch1}
        eyebrow="Infrastructure"
        title="Built for production from day one."
        body="Every system we ship runs against the same observability, deployment, and incident-response standards we use internally. No staging-only optimism."
      />

      {/* SERVICE MATRIX */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <SectionLabel index="02" label="Service matrix" />
          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-display sm:text-5xl md:text-6xl">
            What we engineer.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border hairline md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="group relative h-full bg-surface p-8 transition-colors hover:bg-surface-elevated">
                <s.icon className="h-6 w-6 text-foreground/70 transition-colors group-hover:text-foreground" />
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <ul className="mt-6 space-y-1.5 text-xs text-muted-foreground/80 font-mono">
                  {s.stack.map((t) => <li key={t}>— {t}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PARALLAX 2 */}
      <ParallaxBand
        image={arch2}
        eyebrow="Hardware-aware"
        title="Software shaped by the metal it runs on."
        body="We profile against real workloads, real networks, and real devices. Decisions are measured, not assumed."
        flipped
      />

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <Reveal>
          <div className="card-surface relative overflow-hidden p-10 md:p-16">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
              style={{ background: "radial-gradient(closest-side, oklch(0.70 0.30 340 / 0.4), transparent 70%)" }} />
            <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
              <div>
                <h3 className="text-3xl font-bold tracking-tight text-display sm:text-5xl">Let&apos;s build the future.</h3>
                <p className="mt-4 max-w-lg text-muted-foreground">Open the project planner — scope, scale, and timeline in five minutes.</p>
              </div>
              <div className="flex md:justify-end">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground"
                  style={{ background: "var(--gradient-brand)", boxShadow: "var(--shadow-glow-pink)" }}>
                  Open the planner <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

const SERVICES = [
  { icon: Cpu, title: "Platform engineering", body: "Multi-tenant SaaS cores with isolated workspaces, RBAC, and audit trails wired in from the schema up.", stack: ["TypeScript · Node · Edge", "Postgres · Redis · S3", "OIDC · SAML · SCIM"] },
  { icon: Workflow, title: "Automation systems", body: "Event-driven pipelines that move data between systems with idempotent retries and observable state.", stack: ["Temporal · Inngest", "Kafka · NATS", "OpenTelemetry"] },
  { icon: Layers, title: "Interface systems", body: "Design systems and front-end runtimes built for long-term editorial control, not vendor lock-in.", stack: ["React · Vue · Solid", "Tailwind · Vanilla Extract", "Motion · WebGL"] },
];

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
      <span className="text-foreground/60">{index}</span>
      <span className="h-px w-8 bg-border" />
      <span>{label}</span>
    </div>
  );
}

function PillarCard({ icon: Icon, title, body, glow, large }: { icon: any; title: string; body: string; glow: string; large?: boolean }) {
  return (
    <div className="group relative h-full overflow-hidden card-surface p-7 transition-all duration-500 hover:-translate-y-1">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: `radial-gradient(closest-side, ${glow}, transparent 70%)` }}
      />
      <div className="grid h-11 w-11 place-items-center rounded-xl border hairline" style={{ boxShadow: `inset 0 0 0 1px ${glow}33` }}>
        <Icon className="h-5 w-5" style={{ color: glow }} />
      </div>
      <h3 className={`relative mt-${large ? "10" : "6"} font-semibold ${large ? "text-3xl md:text-4xl" : "text-xl"} tracking-tight`}>{title}</h3>
      <p className={`relative mt-3 ${large ? "max-w-md text-base" : "text-sm"} text-muted-foreground leading-relaxed`}>{body}</p>
      {large && (
        <div className="mt-8 grid grid-cols-3 gap-3 text-xs font-mono text-muted-foreground/80">
          <Metric k="Lighthouse" v="98+" />
          <Metric k="TTI" v="< 1.2s" />
          <Metric k="Uptime" v="99.99%" />
        </div>
      )}
    </div>
  );
}

function Metric({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg border hairline p-3">
      <div className="text-foreground text-base">{v}</div>
      <div className="mt-0.5 uppercase tracking-wider">{k}</div>
    </div>
  );
}

function ParallaxBand({ image, eyebrow, title, body, flipped }: { image: string; eyebrow: string; title: string; body: string; flipped?: boolean }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-stretch gap-px overflow-hidden rounded-2xl border hairline px-5 sm:px-8 md:grid-cols-2">
        <div className={`relative min-h-[360px] ${flipped ? "md:order-2" : ""}`}>
          <img src={image} alt="" loading="lazy" width={1600} height={1024}
            className="absolute inset-0 h-full w-full object-cover grayscale" />
          <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(0.10 0.02 258 / 0.4), oklch(0.10 0.02 258 / 0.85))" }} />
        </div>
        <div className="relative bg-surface p-10 md:p-14">
          <SectionLabel index="·" label={eyebrow} />
          <h3 className="mt-5 text-3xl font-bold tracking-tight text-display sm:text-4xl md:text-5xl">{title}</h3>
          <p className="mt-5 max-w-md text-muted-foreground leading-relaxed">{body}</p>
        </div>
      </div>
    </section>
  );
}
