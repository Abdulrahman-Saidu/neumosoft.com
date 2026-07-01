import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Banknote, Zap, LineChart, ShieldCheck, Layers, Sparkles } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";
import productsHero from "@/assets/products-hero.jpg";
import productFintech from "@/assets/product-fintech.jpg";
import productUtility from "@/assets/product-utility.jpg";
import productPlatform from "@/assets/product-platform.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Neumosoft" },
      { name: "description", content: "Neumosoft products across fintech, utility payments, and enterprise platforms." },
      { property: "og:title", content: "Products — Neumosoft" },
      { property: "og:description", content: "Fintech. Utility. Platform. Software with intent." },
      { property: "og:image", content: productsHero },
    ],
  }),
  component: ProductsPage,
});

type Product = {
  id: string;
  eyebrow: string;
  name: string;
  tagline: string;
  overview: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  features: { title: string; body: string }[];
  stats: { k: string; v: string }[];
};

const PRODUCTS: Product[] = [
  {
    id: "fintech",
    eyebrow: "Fintech",
    name: "Neumo Pay",
    tagline: "The account your money actually understands.",
    overview:
      "A production-grade banking core built for African rails — instant transfers, cards, ledgers, and compliance in a single, embeddable stack.",
    image: productFintech,
    icon: Banknote,
    features: [
      { title: "Instant transfers", body: "NIP, direct debit and cross-bank rails wired at the ledger level." },
      { title: "Programmable cards", body: "Virtual and physical card issuance with granular spend controls." },
      { title: "Audit-first ledger", body: "Double-entry accounting with immutable event streams, ready for CBN review." },
    ],
    stats: [
      { k: "Uptime", v: "99.99%" },
      { k: "Ledger events / sec", v: "12k" },
      { k: "Time-to-first-transfer", v: "< 60s" },
    ],
  },
  {
    id: "utility",
    eyebrow: "Utility",
    name: "Neumo Bills",
    tagline: "Every bill your household forgets, in one screen.",
    overview:
      "Pay electricity, water, internet, cable and airtime across every major provider in Nigeria — with receipts your accountant will actually accept.",
    image: productUtility,
    icon: Zap,
    features: [
      { title: "All major billers", body: "DisCos, ISPs, Pay-TV, meter tokens, airtime and data — one integration." },
      { title: "Auto-schedules", body: "Set a bill once. We handle the next twelve months in the background." },
      { title: "Verified receipts", body: "Signed PDF receipts for every payment, with token vending confirmations." },
    ],
    stats: [
      { k: "Billers", v: "40+" },
      { k: "Success rate", v: "99.6%" },
      { k: "Avg. payment", v: "8.4s" },
    ],
  },
  {
    id: "platform",
    eyebrow: "Enterprise",
    name: "Neumo Platform",
    tagline: "One control plane for your entire operation.",
    overview:
      "A managed platform for institutions — analytics, identity, workflows and observability wired into a single tenant with SLAs built for regulated environments.",
    image: productPlatform,
    icon: LineChart,
    features: [
      { title: "Realtime analytics", body: "Streaming metrics with sub-second dashboards for revenue, ops and risk." },
      { title: "Role-aware access", body: "Fine-grained RBAC and SSO across every tool your team already uses." },
      { title: "Compliance ready", body: "SOC 2 controls, audit exports, and data residency options out of the box." },
    ],
    stats: [
      { k: "Dashboards", v: "unlimited" },
      { k: "Data retention", v: "7 yrs" },
      { k: "Deploy", v: "single tenant" },
    ],
  },
];

function ProductsPage() {
  const [activeId, setActiveId] = useState<string>(PRODUCTS[0].id);
  const active = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <img
            src={productsHero}
            alt=""
            width={1920}
            height={1088}
            className="h-full w-full object-cover"
            style={{ opacity: 0.85 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, oklch(0 0 0 / 0.35) 0%, transparent 40%, var(--background) 100%)",
            }}
          />
        </div>
        <div className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Products · Neumosoft
            </p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold tracking-tight text-display sm:text-6xl md:text-7xl">
              Software that ships.<br /> And keeps shipping.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Three products, one philosophy — build serious systems the way Apple builds hardware:
              obsessive detail, quiet reliability, no compromises.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Product switcher — Apple keynote style */}
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <div className="flex flex-wrap gap-2">
          {PRODUCTS.map((p) => {
            const isActive = p.id === activeId;
            return (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className="group inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-sm transition-all"
                style={{
                  background: isActive ? "var(--gradient-brand)" : "transparent",
                  color: isActive ? "var(--primary-foreground)" : "var(--muted-foreground)",
                }}
              >
                <p.icon className="h-3.5 w-3.5" />
                <span className="font-medium">{p.name}</span>
                <span className="hidden sm:inline text-xs opacity-70">· {p.eyebrow}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active product showcase */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.article
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="card-surface overflow-hidden"
          >
            <div className="grid gap-0 md:grid-cols-2">
              {/* Image */}
              <div className="relative min-h-[320px] overflow-hidden md:min-h-[520px]">
                <img
                  src={active.image}
                  alt={`${active.name} product preview`}
                  loading="lazy"
                  width={1600}
                  height={1200}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 55%, var(--card) 100%)",
                  }}
                />
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border hairline bg-black/30 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-white backdrop-blur">
                  <active.icon className="h-3 w-3" />
                  {active.eyebrow}
                </div>
              </div>

              {/* Copy */}
              <div className="flex flex-col justify-between p-7 md:p-12">
                <div>
                  <h2 className="text-4xl font-semibold tracking-tight text-display sm:text-5xl">
                    {active.name}
                  </h2>
                  <p className="mt-3 text-lg text-foreground/85">{active.tagline}</p>
                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {active.overview}
                  </p>

                  <ul className="mt-8 space-y-4">
                    {active.features.map((f) => (
                      <li key={f.title} className="flex gap-3">
                        <span
                          className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full"
                          style={{ background: "var(--gradient-brand)", color: "var(--primary-foreground)" }}
                        >
                          <Sparkles className="h-3 w-3" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold">{f.title}</div>
                          <div className="mt-0.5 text-sm text-muted-foreground">{f.body}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-3 border-t hairline pt-6">
                  {active.stats.map((s) => (
                    <div key={s.k}>
                      <div className="text-2xl font-semibold tracking-tight text-display sm:text-3xl">
                        {s.v}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {s.k}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    Request a demo <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/solutions"
                    className="inline-flex items-center gap-2 rounded-full border hairline px-5 py-2.5 text-sm font-medium hover:bg-secondary/60"
                  >
                    See what we build
                  </Link>
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </section>

      {/* All-products grid */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">The lineup</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-display sm:text-5xl">
            One studio. Three flagships.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <button
                onClick={() => {
                  setActiveId(p.id);
                  document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group flex h-full w-full flex-col overflow-hidden card-surface text-left transition-all hover:-translate-y-1"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    width={1600}
                    height={1200}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, transparent 45%, var(--card) 100%)" }}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    <p.icon className="h-3 w-3" /> {p.eyebrow}
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground/85">
                    View product <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why they're different */}
      <section className="border-y hairline">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Secure by construction", body: "Signed audit logs, encrypted at rest, secrets managed with rotation. Nothing loose." },
            { icon: Layers, title: "Composable", body: "Use one product, or wire the whole suite. APIs are the seams, not the destination." },
            { icon: Sparkles, title: "Designed like a product", body: "No enterprise-CRUD dashboards. Interfaces our own team would want to open every day." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div className="flex items-start gap-4">
                <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border hairline">
                  <f.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="card-surface p-8 md:p-14">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                See a live product in your context.
              </h3>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Book a 30-minute working session. We'll walk through the product against your actual
                workflows — no slideware.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                Book a walkthrough <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
