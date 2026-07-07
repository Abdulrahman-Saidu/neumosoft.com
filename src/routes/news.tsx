import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Bell, Instagram, Linkedin } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";
import post1 from "@/assets/post-1.jpg";
import post2 from "@/assets/post-2.jpg";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News — Neumosoft" },
      { name: "description", content: "Notes from the team — what we're building and how we work." },
      { property: "og:title", content: "News — Neumosoft" },
      { property: "og:description", content: "Notes from the team." },
    ],
  }),
  component: NewsPage,
});

const FILTERS = ["All", "Engineering", "Team notes"] as const;

type Filter = (typeof FILTERS)[number];



function NewsPage() {

  return (
    <PageTransition>
      <section className="border-t hairline">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Reveal>
            <div className="card-surface grid gap-10 p-7 sm:p-10 md:grid-cols-2 md:p-14">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-full border hairline">
                  <Bell className="h-4 w-4" style={{ color: "var(--blue-glow)" }} />
                </span>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Events
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Nothing on the calendar yet.
                </h2>
                <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
                  We're a small team and don't run public events regularly. When we host an open house, meetup, or internship info session, we'll post it here first — and on LinkedIn and Instagram in the meantime.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-3">
                <a
                  href="https://www.linkedin.com/in/neumosoft-technologies-275474374?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-xl border hairline px-5 py-3.5 text-sm font-medium text-foreground/85 transition-colors hover:text-foreground"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4" /> Follow on LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/neumo.soft?igsh=MXZ5cWNwNGJ5czh4cw=="
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-xl border hairline px-5 py-3.5 text-sm font-medium text-foreground/85 transition-colors hover:text-foreground"
                >
                  <span className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4" /> Follow on Instagram
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-between gap-3 rounded-xl px-5 py-3.5 text-sm font-medium text-primary-foreground"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <span>Get in touch instead</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}

export default NewsPage;