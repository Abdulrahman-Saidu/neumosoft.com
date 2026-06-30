import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";
import post1 from "@/assets/post-1.jpg";
import post2 from "@/assets/post-2.jpg";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Events — Neumosoft" },
      { name: "description", content: "Essays, releases, and the events we host or attend." },
      { property: "og:title", content: "News & Events — Neumosoft" },
      { property: "og:description", content: "Essays, releases, and events." },
    ],
  }),
  component: NewsPage,
});

const FILTERS = ["All", "Engineering", "Studio notes", "Releases", "Events"] as const;

const POSTS = [
  { tag: "Engineering", date: "Jun 24, 2026", title: "Designing platforms that survive their second year.",
    excerpt: "A framework for building for the year-two team, not the launch team.", image: post1 },
  { tag: "Studio notes", date: "May 12, 2026", title: "Neumosoft achieves SOC 2 Type II — what changed internally.",
    excerpt: "Compliance is usually theatre. Here is what we kept, what we rebuilt.", image: post2 },
  { tag: "Releases", date: "Apr 02, 2026", title: "Ledger Kit v2: idempotent intents and closing entries.",
    excerpt: "Our internal ledger library, now stable for the SaaS core engagements.", image: post1 },
  { tag: "Engineering", date: "Mar 18, 2026", title: "Durable workflows without the vendor lock-in.",
    excerpt: "A patterns paper from three years of running long-lived business processes.", image: post2 },
  { tag: "Studio notes", date: "Feb 01, 2026", title: "Hiring slowly, on purpose.",
    excerpt: "Notes on staying small while the demand says otherwise.", image: post1 },
  { tag: "Releases", date: "Jan 09, 2026", title: "Design tokens 0.9 — color, motion, density.",
    excerpt: "A peek at the internal design runtime now powering five client products.", image: post2 },
] as const;

const EVENTS = [
  { date: "Sep 14, 2026", city: "Lagos, NG", title: "Neumosoft Studio Open House", body: "An evening at the studio with the team. Talks, demos, drinks." },
  { date: "Oct 02, 2026", city: "Accra, GH", title: "West Africa Platform Engineering Meetup", body: "We're co-hosting a meetup on durable workflows and event sourcing." },
  { date: "Nov 21, 2026", city: "Remote", title: "Internship cohort kickoff", body: "Public kickoff stream introducing the autumn residency cohort." },
];

function NewsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const posts = filter === "All" ? POSTS : POSTS.filter((p) => p.tag === filter);

  return (
    <PageTransition>
      <section className="relative">
        <div aria-hidden className="absolute inset-0 -z-10" style={{
          background: "radial-gradient(60% 50% at 50% 0%, oklch(0.30 0.10 250 / 0.55), transparent 65%)",
        }} />
        <div className="mx-auto max-w-7xl px-5 pt-24 pb-12 sm:px-8 sm:pt-32">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">News & Events</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight text-display sm:text-6xl md:text-7xl">
              What we're shipping<br />and where we'll be.
            </h1>
          </Reveal>

          {/* Filters */}
          <div className="mt-10 flex flex-wrap gap-2 rounded-full border hairline p-1.5 glass max-w-fit">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="relative rounded-full px-4 py-1.5 text-xs sm:text-sm transition-colors"
                data-active={filter === f}
              >
                {filter === f && (
                  <motion.span layoutId="news-pill" className="absolute inset-0 -z-10 rounded-full"
                    style={{ background: "var(--gradient-brand)" }} />
                )}
                <span className={filter === f ? "text-primary-foreground" : "text-muted-foreground"}>
                  {f}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.04}>
              <article className="card-surface group flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <img src={post.image} alt="" loading="lazy" width={1200} height={900}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.18em] text-white/90 backdrop-blur">
                    {post.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{post.date}</p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-foreground/85">
                    Read article
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Events */}
      <section className="border-t hairline">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Upcoming events</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-display sm:text-5xl">
              Come say hello in person.
            </h2>
          </Reveal>

          <ul className="mt-12 divide-y divide-[var(--hairline)] border-y hairline">
            {EVENTS.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.04}>
                <li className="grid gap-4 py-6 md:grid-cols-[160px_140px_1fr_auto] md:items-center">
                  <div className="flex items-center gap-2 text-sm text-foreground/85">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" /> {e.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> {e.city}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">{e.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{e.body}</p>
                  </div>
                  <Link to="/contact" className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/85 hover:text-foreground">
                    RSVP <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}
