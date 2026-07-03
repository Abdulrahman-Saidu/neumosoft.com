import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";
import contactHero from "@/assets/contact-hero.jpg";
import spaceA from "@/assets/contact-space.jpg";
import spaceB from "@/assets/contact-space-2.jpg";
import spaceC from "@/assets/contact-space-3.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Neumosoft" },
      { name: "description", content: "Talk to Neumosoft — project enquiries, careers, partnerships. Lagos, Nigeria." },
      { property: "og:title", content: "Contact — Neumosoft" },
      { property: "og:description", content: "Talk to Neumosoft — project, careers, partnerships." },
    ],
  }),
  component: ContactPage,
});

const SUBJECTS = ["New project", "Careers", "Press", "Partnership"] as const;

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", subject: "New project", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden">
          <img src={contactHero} alt="" width={1600} height={1280}
            className="h-full w-full object-cover opacity-[0.42]" />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(180deg, var(--background) 0%, transparent 35%, var(--background) 100%)",
          }} />
        </div>
        <div className="mx-auto max-w-7xl px-5 pt-24 pb-12 sm:px-8 sm:pt-32">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight text-display sm:text-6xl md:text-7xl">
              Let's build something honest.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Tell us what you're working on. We reply within one working day.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + Info */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <Reveal>
            <div className="card-surface p-7 md:p-10">
              {sent ? (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className="grid place-items-center py-16 text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-full"
                    style={{ background: "var(--gradient-brand)" }}>
                    <Check className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h2 className="mt-6 text-3xl font-semibold tracking-tight">Message received.</h2>
                  <p className="mt-3 max-w-md text-muted-foreground">
                    Thanks {form.name.split(" ")[0]}. We'll reply to{" "}
                    <span className="text-foreground">{form.email}</span> within one working day.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit}>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Send us a message</h2>
                  <p className="mt-2 text-sm text-muted-foreground">All fields marked with * are required.</p>

                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <Field label="Full name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                    <Field label="Work email *" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                    <Field label="Company" value={form.company} onChange={(v) => setForm({ ...form, company: v })} />
                    <label className="block">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Subject</span>
                      <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--blue-glow)]">
                        {SUBJECTS.map((s) => <option key={s} className="bg-background">{s}</option>)}
                      </select>
                    </label>
                    <Field label="Tell us about your project *" value={form.message}
                      onChange={(v) => setForm({ ...form, message: v })} textarea className="md:col-span-2" />
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">We don't share your details. Ever.</p>
                    <button type="submit"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                      style={{ background: "var(--gradient-brand)" }}>
                      Send message <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-5">
              <div className="card-surface p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Contact</p>
                <ul className="mt-5 space-y-4 text-sm">
                  <InfoRow icon={Mail} label="hello@neumosoft.com" href="mailto:hello@neumosoft.com" />
                  <InfoRow icon={Phone} label="+234 (0) 800 NEUMO" href="tel:+2348006386" />
                  <InfoRow icon={MapPin} label="Hafsat Plaza 4, Constitution Road, Kaduna, Kaduna State, Nigeria" />
                </ul>
              </div>

              <div className="card-surface p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Studio hours</p>
                <dl className="mt-5 space-y-2 text-sm">
                  <Row k="Mon — Fri" v="09:00 – 18:00 WAT" />
                  <Row k="Saturday" v="By appointment" />
                  <Row k="Sunday" v="Closed" />
                </dl>
              </div>

              <div className="card-surface p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Find us online</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    { Icon: Linkedin, label: "LinkedIn", href: "#" },
                    { Icon: Twitter, label: "Twitter / X", href: "#" },
                    { Icon: Github, label: "GitHub", href: "#" },
                  ].map(({ Icon, label, href }) => (
                    <a key={label} href={href}
                      className="inline-flex items-center gap-2 rounded-full border hairline px-3.5 py-2 text-xs text-foreground/80 transition-colors hover:text-foreground">
                      <Icon className="h-3.5 w-3.5" /> {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Inside the studio */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Inside the studio</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-display sm:text-4xl md:text-5xl">
                Where the work actually happens.
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
              Hafsat Plaza, Constitution Road. Coffee's on when you arrive.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-6 md:grid-rows-2 md:gap-5">
          <Reveal className="md:col-span-4 md:row-span-2">
            <figure className="group relative h-72 overflow-hidden rounded-2xl border hairline md:h-full">
              <img src={spaceA} alt="Neumosoft boardroom with zebra blinds"
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">01 / Boardroom</p>
                <p className="mt-1 text-lg font-medium text-white">Kaduna, WAT</p>
              </div>
            </figure>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-2">
            <figure className="group relative h-56 overflow-hidden rounded-2xl border hairline md:h-full">
              <img src={spaceB} alt="Neumosoft workspace"
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
              <figcaption className="absolute left-4 top-4 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 backdrop-blur">
                02 / Focus room
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.14} className="md:col-span-2">
            <figure className="group relative h-56 overflow-hidden rounded-2xl border hairline md:h-full">
              <img src={spaceC} alt="Hafsat Plaza atrium"
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
              <figcaption className="absolute left-4 top-4 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 backdrop-blur">
                03 / Atrium
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Map — Kaduna, Nigeria */}
      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <Reveal>
          <div className="card-surface overflow-hidden">
            <div className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Studio location</p>
                <h3 className="mt-1 truncate text-lg font-semibold tracking-tight">
                  Hafsat Plaza 4 · Constitution Road, Kaduna
                </h3>
              </div>
              <a href="https://www.openstreetmap.org/?mlat=10.5222&mlon=7.4383#map=15/10.5222/7.4383"
                target="_blank" rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-foreground/85 hover:text-foreground">
                Open in maps <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="relative h-[380px] w-full overflow-hidden border-t hairline sm:h-[460px]">
              <iframe
                title="Neumosoft Kaduna studio location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=7.4183%2C10.5022%2C7.4583%2C10.5422&amp;layer=mapnik&amp;marker=10.5222%2C7.4383"
                className="absolute inset-0 h-full w-full"
                style={{ filter: "grayscale(0.7) contrast(0.95)" }}
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </section>

    </PageTransition>
  );
}

function Field({ label, value, onChange, type = "text", textarea, className = "" }:
  { label: string; value: string; onChange: (v: string) => void; type?: string; textarea?: boolean; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea rows={5} value={value} onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--blue-glow)]" />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--blue-glow)]" />
      )}
    </label>
  );
}

function InfoRow({ icon: Icon, label, href }: { icon: React.ComponentType<{ className?: string }>; label: string; href?: string }) {
  const inner = (
    <span className="flex items-start gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border hairline">
        <Icon className="h-3.5 w-3.5 text-foreground/80" />
      </span>
      <span className="text-foreground/85 leading-relaxed">{label}</span>
    </span>
  );
  return <li>{href ? <a href={href} className="hover:text-foreground">{inner}</a> : inner}</li>;
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="text-foreground/90">{v}</dd>
    </div>
  );
}
