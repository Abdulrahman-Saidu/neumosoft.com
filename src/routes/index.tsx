import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { PageTransition } from "@/components/site/PageTransition";
import heroBg from "@/assets/hero-img.jpg";
import whoWeAre from "@/assets/who-we-are.jpg";
import offeringStudio from "@/assets/offering-studio.jpg";
import offeringVenture from "@/assets/offering-venture.jpg";
import offeringPlatform from "@/assets/offering-platform.jpg";
import post1 from "@/assets/post-1.jpg";
import post2 from "@/assets/post-2.jpg";
import ctaBg from "@/assets/cta-bg.jpg";
import africasTalking from "@/assets/partners/at.png";
import monnify from "@/assets/partners/monnify.png";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neumosoft" },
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
      {/* Ambient background — hero image visible on mobile, subtle vignette on all */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1280}
          className="h-full w-full object-cover object-center md:hidden"
          style={{ opacity: 0.55 }}
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, oklch(0 0 0 / 0.55) 0%, oklch(0 0 0 / 0.35) 40%, var(--background) 92%)",
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(180deg, var(--background) 0%, transparent 30%, var(--background) 100%)",
          }}
        />
      </div>
      <div aria-hidden className="absolute inset-0 grid-noise opacity-[0.06]" />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-28 pb-24 sm:px-8 sm:pt-20 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-14 md:pb-32">
        {/* Text column */}
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[10.5vw] font-semibold leading-[0.98] tracking-[-0.04em] text-display sm:text-6xl md:text-[64px] lg:text-[55px]"
          >
            Building the software, ventures, and platforms shaping what comes next.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-lg text-base text-muted-foreground sm:text-lg"
          >
            B2B. B2C. Pure SaaS. A Nigerian software company partnering with teams that ship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--gradient-brand)" }}
            >
              Get in touch <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 rounded-full border hairline bg-background/40 px-5 py-2.5 text-sm font-medium backdrop-blur hover:bg-secondary/60"
            >
              See what we do
            </Link>
          </motion.div>
        </div>

        {/* Image column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden md:block"
        >
          <div className="relative overflow-hidden rounded-3xl border hairline shadow-elegant">
            <img
              src={heroBg}
              alt="Neumosoft engineers collaborating in the Kaduna studio"
              width={1920}
              height={1280}
              className="h-[560px] w-full object-cover object-center"
              style={{ opacity: 1, filter: "saturate(1.05) contrast(1.02)" }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, transparent 65%, var(--background) 100%)",
              }}
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] opacity-40 blur-3xl"
            style={{ background: "var(--gradient-brand)" }}
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- OUR OFFERINGS ---------- */
const OFFERINGS = [
  {
    eyebrow: "01",
    title: "Embedded Teams",
    body: "Design, engineering, and architecture — fully embedded with your team from discovery through launch.",
    image: offeringStudio,
  },
  {
    eyebrow: "02",
    title: "Venture Build",
    body: "We co-build SaaS products end-to-end. Strategy, technical foundations, and a launch-ready platform — built to scale.",
    image: offeringVenture,
  },
  {
    eyebrow: "03",
    title: "Platform & Growth",
    body: "Long-term engineering partnership for scaling teams. Infrastructure, security, and continuous delivery capacity.",
    image: offeringPlatform,
  },
];

function Offerings() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal>
        <SectionLabel>Our offerings</SectionLabel>
        <h2 className="mt-5 max-w-3xl text-2xl font-semibold tracking-tight text-display sm:text-4xl md:text-4xl">
          Three ways we work.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {OFFERINGS.map((o, i) => (
          <Reveal key={o.title} delay={i * 0.06}>
            <Link
              to="/solutions"
              className="group relative flex h-full flex-col overflow-hidden card-surface transition-all duration-500 hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={o.image}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  style={{ filter: "saturate(0.7)" }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 40%, var(--card) 100%)" }}
                />
                <span className="absolute left-5 top-5 text-xs font-mono tracking-[0.2em] text-white/85">
                  {o.eyebrow}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight md:text-3xl">{o.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
                </div>
                <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-foreground/85">
                  Explore more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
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
  { value: 3, suffix: "+", label: "Products" },
  { value: 2, suffix: "+", label: "Years building" },
  { value: 2, suffix: "+", label: "Active clients" },
  { value: 2, suffix: "", label: "Countries served" },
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
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border hairline">
            <img
              src={whoWeAre}
              alt="Two Neumosoft team members collaborating"
              loading="lazy"
              width={1280}
              height={1600}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(180deg, transparent 60%, oklch(0 0 0 / 0.4))" }}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionLabel>Who we are</SectionLabel>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-display sm:text-4xl md:text-5xl">
            Software, with intent.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Neumosoft is a software company based in Nigeria. We work directly with founders, product
              leaders, and institutions to build real platforms — through structured
              engagements, technical partnerships, and hands-on delivery that goes
              beyond consulting.
            </p>
            <p>
              We do not work with everyone. We work with teams ready to commit:
              founders building viable businesses, leaders who measure success by
              outcomes over outputs, and organizations that ship.
            </p>
            <p>If that is you, we should talk.</p>
          </div>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground"
              style={{ background: "var(--gradient-brand)" }}
            >
              Book a discovery call <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- PARTNERS ---------- */
const PARTNERS: { name: string; logo: string }[] = [
  { name: "Africa's Talking", logo: africasTalking },
];

function Partners() {
  return (
    <section className="border-y hairline">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Reveal>
          <SectionLabel>Partners</SectionLabel>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground md:text-base">
            Companies and platforms we build with and alongside.
          </p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border hairline sm:grid-cols-1">
          {PARTNERS.map((p) => (
            <div
              key={p.name}
              className="flex h-24 flex-row items-center justify-center gap-3 bg-surface px-4 sm:px-8"
            >
              <img
                src={p.logo}
                alt={p.name}
                className="max-h-10 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
                draggable={false}
              />
              <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                {p.name}
              </span>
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
    date: "November 12, 2024",
    title: "Consistency is the only project management tool that actually works.",
    excerpt: "Not the best framework. Not the biggest team. The teams that ship are the ones that show up the same way every single day.",
    image: post1,
  },
  {
    tag: "Client work",
    date: "February 3, 2025",
    title: "Engineering the emotions: how we handle clients the right way.",
    excerpt: "Great software relationships aren't just about code. We learned early that managing expectations and feelings is as technical as managing infrastructure.",
    image: post2,
  },

];

function RecentPosts() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <Reveal>
        <SectionLabel>Recent writing</SectionLabel>
        <h2 className="mt-5 max-w-3xl text-2xl font-semibold tracking-tight text-display sm:text-4xl">
          From the studio.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {POSTS.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.05}>
            <article className="group flex h-full flex-col overflow-hidden card-surface transition-all duration-500 hover:-translate-y-1">
              <div className="relative h-64 overflow-hidden md:h-72">
                <img
                  src={post.image}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-8 md:p-10">
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    <span>{post.tag}</span>
                    <span className="h-px w-6 bg-border" />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">{post.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{post.excerpt}</p>
                </div>
                <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium">
                  Read article
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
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
        <div className="relative overflow-hidden rounded-3xl border hairline">
          <img
            src={ctaBg}
            alt=""
            loading="lazy"
            width={1920}
            height={1080}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: "saturate(0.7) brightness(0.7)" }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, oklch(0 0 0 / 0.7) 0%, oklch(0 0 0 / 0.4) 60%, oklch(0 0 0 / 0.65) 100%)",
            }}
          />
          <div className="relative grid items-center gap-10 p-10 md:grid-cols-[1.4fr_1fr] md:p-16 lg:p-20">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                Are you building the next big thing?
              </h3>
              <p className="mt-5 max-w-lg text-white/75 md:text-lg">
                We constantly seek out individuals and teams with ideas that can become category-defining platforms.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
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
