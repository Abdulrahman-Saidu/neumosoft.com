import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Banknote, GraduationCap, Mic2, Layers, Hammer, Sparkles } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";
import productsHero from "@/assets/products-hero.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Neumosoft" },
      { name: "description", content: "Neumosoft products in active development. More coming soon." },
      { property: "og:title", content: "Products — Neumosoft" },
      { property: "og:description", content: "Building now. More coming soon." },
      { property: "og:image", content: productsHero },
    ],
  }),
  component: ProductsPage,
});

const TEASERS = [
  { icon: Banknote, eyebrow: "Fintech" },
  { icon: GraduationCap, eyebrow: "Student Fintech" },
  { icon: Mic2, eyebrow: "EdTech" },
];

function ProductsPage() {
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
        <div className="mx-auto max-w-7xl px-5 pt-15 pb-20 sm:px-8 sm:pt-24">
          <Reveal>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-display sm:text-4xl md:text-5xl">
              What we're building next.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Three products in active development. Same standard we hold client work to — built properly before we ship, not the other way around.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Teaser grid — locked cards, no details yet */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {TEASERS.map((t, i) => (
            <Reveal key={t.eyebrow} delay={i * 0.06}>
              <div className="card-surface group relative flex h-full flex-col items-start gap-4 overflow-hidden p-7">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(60% 60% at 50% 0%, oklch(0.45 0.22 250 / 0.25), transparent 70%)" }}
                />
                <span
                  className="grid h-11 w-11 place-items-center rounded-full border hairline"
                  style={{ color: "var(--blue-glow)" }}
                >
                  <t.icon className="h-4.5 w-4.5" />
                </span>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {t.eyebrow}
                </div>
                <div className="mt-1 inline-flex items-center gap-1.5 rounded-full border hairline px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  <Hammer className="h-3 w-3" /> In development
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Details under wraps for now — we'd rather show you something real than talk about it early.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why they're built this way */}
      <section className="border-y hairline">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-3">
          {[
            { icon: Layers, title: "Composable from day one", body: "Each product is built on shared infrastructure — the ledger, workflow, and auth patterns we already use in client work." },
            { icon: Hammer, title: "Built before it's marketed", body: "We'd rather ship something real a season later than promise something that isn't ready yet." },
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
                Want to be first to know?
              </h3>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Get on the list and we'll reach out the moment any of these are ready for early users.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                Join the waitlist <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}