import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Boxes, Layers3, Workflow } from "lucide-react";
import { DeviceMockup } from "@/components/site/DeviceMockup";
import { Reveal } from "@/components/site/Reveal";
import { PageTransition } from "@/components/site/PageTransition";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neumosoft — The complete software suite" },
      { name: "description", content: "Engineering studio building production-grade software, ventures, and platforms for B2B and B2C teams." },
      { property: "og:title", content: "Neumosoft — The complete software suite" },
      { property: "og:description", content: "B2B. B2C. Simply SaaS." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageTransition>
      <Hero />
      <Offerings />
      <ImpactMetrics />
      <WhoWeAre />
      <Partners />
      <RecentPosts />
      <FinalCTA />
    </PageTransition>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-noise opacity-[0.18]" />
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-16 sm:px-8 sm:pt-36 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-fit items-center gap-2 rounded-full border hairline px-4 py-1.5 text-xs text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
          Engineering studio · est. 2021
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-5xl text-center text-[12vw] font-semibold leading-[0.95] tracking-[-0.04em] text-display sm:text-6xl md:text-[88px]"
        >
          Building the software,<br className="hidden sm:block" /> ventures, and platforms<br className="hidden sm:block" /> shaping what comes next.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-7 max-w-xl text-center text-base text-muted-foreground sm:text-lg"
        >
          B2B. B2C. Simply SaaS.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            style={{ background: "var(--gradient-brand)" }}
          >
            Get in touch <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link to="/solutions" className="inline-flex items-center gap-2 rounded-full border hairline px-5 py-2.5 text-sm font-medium hover:bg-secondary/50">
            See what we do
          </Link>
        </motion.div>

        <div className="mt-16">
          <DeviceMockup />
        </div>
      </div>
    </section>
  );
}

/* ---------- OUR OFFERINGS ---------- */
const OFFERINGS = [
  {
    icon: Boxes,
    eyebrow: "01",
    title: "The Studio",
    body: "A dedicated product team — design, engineering, and architecture — embedded with you from discovery to launch.",
  },
  {
    icon: Workflow,
    eyebrow: "02",
    title: "Venture Build",
    body: "We co-build SaaS products end-to-end. Strategy, technical foundations, and a launch-ready platform.",
  },
  {
    icon: Layers3,
    eyebrow: "03",
    title: "Platform Services",
    body: "Long-term partnership for scaling teams: infrastructure, security, and continuous engineering capacity.",
  },
];

function Offerings() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal>
        <SectionLabel>Our offerings</SectionLabel>
        <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-display sm:text-5xl md:text-6xl">
          Three ways we work.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {OFFERINGS.map((o, i) => (
          <Reveal key={o.title} delay={i * 0.06}>
            <Link
              to="/solutions"
              className="group relative flex h-full flex-col justify-between overflow-hidden card-surface p-8 transition-all duration-500 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono tracking-[0.2em] text-muted-foreground">{o.eyebrow}</span>
                  <o.icon className="h-5 w-5 text-foreground/60" />
                </div>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight md:text-3xl">{o.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
              </div>
              <div className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-foreground/85">
                Explore more
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- IMPACT METRICS ---------- */
const METRICS = [
  { value: 40, suffix: "+", label: "Products shipped" },
  { value: 12, prefix: "$", suffix: "M", label: "Client revenue enabled" },
  { value: 120, suffix: "+", label: "Engineers in network" },
  { value: 24, suffix: "", label: "Enterprise partners" },
];

function ImpactMetrics() {
  return (
    <section className="relative border-y hairline">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionLabel>Impact metrics</SectionLabel>
        <div className="mt-10 grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {METRICS.map((m) => (
            <Metric key={m.label} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({ value, prefix, suffix, label }: { value: number; prefix?: string; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="flex flex-col items-start">
      <div className="text-5xl font-semibold tracking-[-0.04em] text-display sm:text-6xl md:text-7xl">
        {prefix}{n}{suffix}
      </div>
      <div className="mt-3 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
    </div>
  );
}

/* ---------- WHO WE ARE ---------- */
function WhoWeAre() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
        <Reveal>
          <SectionLabel>Who we are</SectionLabel>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-display sm:text-5xl md:text-6xl">
            Software, with intent.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Neumosoft is an engineering studio. We work directly with founders, product
              leaders, and institutions to build real platforms — through structured
              engagements, technical partnerships, and hands-on delivery that goes
              beyond consulting.
            </p>
            <p>
              We do not work with everyone. We work with teams ready to commit to the
              process: founders building viable businesses, leaders measuring success by
              outcomes rather than outputs, and organizations willing to ship.
            </p>
            <p>
              If that is you or your team, we should talk.
            </p>
            <div className="pt-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                Book a discovery call <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- PARTNERS ---------- */
const PARTNERS = ["Northwind", "Helix", "Arclight", "Monovera", "Stratos", "Lumen Bank", "Vector", "Quanta"];

function Partners() {
  return (
    <section className="border-y hairline">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Reveal>
          <SectionLabel>Clients & partners</SectionLabel>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground md:text-base">
            We've had the joy of collaborating with these teams and many more over the last few years.
          </p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline sm:grid-cols-4">
          {PARTNERS.map((p) => (
            <div
              key={p}
              className="flex h-24 items-center justify-center bg-surface text-base font-medium tracking-tight text-muted-foreground transition-colors hover:text-foreground"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- RECENT POSTS ---------- */
const POSTS = [
  {
    tag: "Engineering",
    date: "April 19, 2026",
    title: "Designing platforms that survive their second year.",
    excerpt: "Most SaaS systems collapse under their own success. A framework for building for the year-two team, not the launch team.",
  },
  {
    tag: "Studio notes",
    date: "January 9, 2026",
    title: "Neumosoft achieves SOC 2 Type II — what it changed internally.",
    excerpt: "Compliance is usually theatre. Here is what we kept, what we rebuilt, and how it sharpened the engineering practice.",
  },
];

function RecentPosts() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <Reveal>
        <SectionLabel>Recent writing</SectionLabel>
        <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-display sm:text-5xl">
          From the studio.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border hairline md:grid-cols-2">
        {POSTS.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.05}>
            <article className="group flex h-full flex-col justify-between bg-surface p-8 transition-colors hover:bg-surface-elevated md:p-10">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  <span>{post.tag}</span>
                  <span className="h-px w-6 bg-border" />
                  <span>{post.date}</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight md:text-3xl">{post.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{post.excerpt}</p>
              </div>
              <div className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium">
                Read article
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
      <Reveal>
        <div className="card-surface relative overflow-hidden p-10 md:p-16">
          <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight text-display sm:text-5xl md:text-6xl">
                Are you building the next big thing?
              </h3>
              <p className="mt-5 max-w-lg text-muted-foreground md:text-lg">
                We constantly seek out individuals and teams with ideas that can become category-defining platforms.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- shared ---------- */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs font-mono uppercase tracking-[0.24em] text-muted-foreground">
      {children}
    </div>
  );
}
