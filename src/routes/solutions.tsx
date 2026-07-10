import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Banknote, Boxes, Database, GitBranch, MapPin, Server, Workflow } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";
import solutionsHero from "@/assets/solutions-hero.jpg";
import solutionsArch from "@/assets/solutions-arch.jpg";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — Neumosoft" },
      { name: "description", content: "Fintech utilities, automated workflows, and internal tooling engineered for production." },
      { property: "og:title", content: "Solutions — Neumosoft" },
      { property: "og:description", content: "Fintech utilities, automated workflows, and internal tooling." },
    ],
  }),
  component: SolutionsPage,
});

const TABS = [
  {
    id: "fintech",
    label: "Fintech & Utility",
    icon: Banknote,
    title: "Money, metering, and ledgers.",
    body: "Double-entry ledgers, reconciliation pipelines, and metering systems that hold up under audit.",
    bullets: ["Idempotent payment intents", "Multi-currency ledger with closing entries", "Reconciliation against provider webhooks"],
    code: `// ledger.ts
import { paystack, monnify } from "@neumosoft/providers";

export async function postEntry(tx: Tx, e: Entry) {
  assertBalanced(e);
  await tx.insert(entries).values(e);
  await tx.update(accounts).set({
    balance: sql\`balance + \${e.amount}\`,
  }).where(eq(accounts.id, e.accountId));
}`,
  },
  {
    id: "workflows",
    label: "Automated Workflows",
    icon: GitBranch,
    title: "Durable orchestration.",
    body: "Long-running workflows with retries, compensation, and human-in-the-loop steps treated as first-class citizens.",
    bullets: ["Retry-safe job queues", "Backpressure-aware processing", "Replayable execution history"],
    code: `// onboarding.workflow.ts
import { workflow } from "@neumosoft/workflows";

export const onboarding = workflow(async (ctx, user) => {
  const acct = await ctx.step("provision", () => provision(user));
  await ctx.step("notify",  () => sms(user, acct));
  await ctx.sleep("grace", "24h");
  await ctx.step("verify",  () => verify(acct));
});`,
  },
  {
    id: "internal-tooling",
    label: "Internal Tooling",
    icon: Server,
    title: "Systems your team actually uses.",
    body: "Internal dashboards, data movement, and integration layers built for lean operations teams that need to move fast.",
    bullets: ["Role-based admin dashboards", "Data sync between internal tools", "Audit-friendly activity logs"],
    code: `// integration.ts
import { defineConnector } from "@neumosoft/sync";

const sync = defineConnector({
  source: crm.contacts,
  target: warehouse.dim_contact,
  mode: "polling",
  onConflict: "merge-by-key",
});`,
  },
];

function SolutionsPage() {
  const [active, setActive] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === active)!;

  return (
    <PageTransition>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <img
            src={solutionsHero}
            alt=""
            width={1920}
            height={1280}
            className="h-full w-full object-cover opacity-[0.45]"
            style={{ filter: "saturate(0.9)" }}
          />

        </div>
        <div className="mx-auto max-w-7xl px-5 pt-15 pb-16 sm:px-8 sm:pt-24">
          <Reveal>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-display sm:text-4xl md:text-5xl">
              One ecosystem.<br />Three vectors of work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              We build the products you use, the systems behind them, and the automation that keeps everything running without babysitting.            </p>
          </Reveal>
        </div>
      </section>

      {/* Tabs */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap gap-2 rounded-full border hairline p-1.5 glass max-w-fit">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className="relative rounded-full px-4 py-2 text-sm transition-colors"
              data-active={active === t.id}
            >
              {active === t.id && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 -z-10 rounded-full"
                  style={{ background: "var(--gradient-brand)" }} />
              )}
              <span className={active === t.id ? "text-primary-foreground" : "text-muted-foreground"}>
                {t.label}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            <div className="card-surface p-8 md:p-10">
              <current.icon className="h-6 w-6" style={{ color: "var(--blue-glow)" }} />
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-display sm:text-4xl">{current.title}</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{current.body}</p>
              <ul className="mt-8 space-y-3">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--cyan-glow)", boxShadow: "0 0 8px var(--cyan-glow)" }} />
                    <span className="text-foreground/85">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface overflow-hidden">
              <div className="flex items-center justify-between border-b hairline px-4 py-2.5">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: "oklch(0.55 0.18 25)" }} />
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: "oklch(0.78 0.16 85)" }} />
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: "oklch(0.70 0.16 150)" }} />
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">{current.id}.ts</span>
              </div>
              <pre className="overflow-auto p-6 text-[13px] leading-[1.65] font-mono text-foreground/90">
                <code>{current.code}</code>
              </pre>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Architecture band with imagery */}
      <section className="relative overflow-hidden border-y hairline">
        <div className="mx-auto grid max-w-7xl items-stretch md:grid-cols-2">
          <div className="relative min-h-[320px]">
            <img
              src={solutionsArch}
              alt=""
              loading="lazy"
              width={1600}
              height={900}
              className="absolute inset-0 h-full w-full object-cover opacity-[0.45]"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, var(--background) 0%, transparent 30%, transparent 55%, var(--background) 100%)" }}
            />
          </div>
          <div className="px-5 py-20 sm:px-12 md:py-24">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Reference architecture</p>
            <h2 className="mt-4 max-w-md text-4xl font-semibold tracking-tight text-display sm:text-5xl">
              How data moves through a Neumosoft system.
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Every request moves the same way: through the API, into a workflow if it needs one, then to storage — with logging at each step so nothing gets lost.            </p>
          </div>
        </div>
      </section>

      {/* Architecture diagram */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal delay={0.1}>
          <div className="card-surface p-8 md:p-12">
            <div className="grid gap-4 md:grid-cols-4 items-stretch">
              {ARCH.map((node, i) => (
                <div key={node.label} className="relative">
                  <div className="card-surface flex h-full flex-col items-start gap-3 p-5">
                    <node.icon className="h-5 w-5" style={{ color: node.color }} />
                    <div className="text-sm font-semibold">{node.label}</div>
                    <div className="text-xs text-muted-foreground">{node.body}</div>
                  </div>
                  {i < ARCH.length - 1 && (
                    <div aria-hidden className="absolute -right-3 top-1/2 hidden h-px w-6 md:block"
                      style={{ background: "linear-gradient(90deg, var(--hairline), transparent)" }} />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PRINCIPLES.map((p) => <PrincipleCard key={p.label} {...p} />)}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Where we work */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal>
          <div className="card-surface p-8 md:p-12">
            <div className="flex items-start gap-4">
              <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border hairline">
                <MapPin className="h-4 w-4" style={{ color: "var(--blue-glow)" }} />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Where we work</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Based in Kaduna. Building for Nigeria.
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-muted-foreground leading-relaxed">
                  We work on-site with clients across Kaduna and remotely with teams across Nigeria — from early-stage founders to businesses running real payment and operational infrastructure.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

const ARCH = [
  { icon: Boxes, label: "API", body: "Typed contracts, schema validation", color: "var(--blue-glow)" },
  { icon: GitBranch, label: "Workflows", body: "Durable orchestration", color: "var(--purple-glow)" },
  { icon: Database, label: "Storage", body: "Postgres · Redis · Object", color: "var(--pink-glow)" },
  { icon: Workflow, label: "Logging", body: "Structured logs, alerts", color: "var(--cyan-glow)" },
];

const PRINCIPLES = [
  { label: "Idempotent by default", body: "Retries never double-charge or double-post." },
  { label: "Audit trail on everything", body: "Every state change is logged and attributable." },
  { label: "Boring where it counts", body: "The payment path is the least clever code we write." },
];

function PrincipleCard({ label, body }: { label: string; body: string }) {
  return (
    <div className="rounded-xl border hairline p-5">
      <div className="text-sm font-semibold tracking-tight">{label}</div>
      <div className="mt-2 text-xs text-muted-foreground leading-relaxed">{body}</div>
    </div>
  );
}