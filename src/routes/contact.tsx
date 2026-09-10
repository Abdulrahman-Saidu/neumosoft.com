import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import { ArrowUpRight, Check, Github, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react"; import { PageTransition } from "@/components/site/PageTransition";
import { Reveal } from "@/components/site/Reveal";
import contactHero from "@/assets/contact-hero.jpg";
import spaceA from "@/assets/contact-space.png";
import spaceB from "@/assets/offering-studio.png";
import spaceC from "@/assets/contact-space-3.png";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Neumosoft" },
      { name: "description", content: "Talk to Neumosoft — project enquiries, careers, partnerships. Kaduna, Nigeria." },
      { property: "og:title", content: "Contact — Neumosoft" },
      { property: "og:description", content: "Talk to Neumosoft — project, careers, partnerships." },
    ],
  }),
  component: ContactPage,
});

const SUBJECTS = ["Project", "Siwes/IT", "Internship", "Partnership"] as const;

function ContactPage() {
  const [state, handleSubmit] = useForm("mvzjykzr");
  const [form, setForm] = useState({ name: "", email: "", company: "", subject: "New project", message: "" });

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
        <div className="mx-auto max-w-7xl px-5 pt-15 pb-12 sm:px-8 sm:pt-24">
          <Reveal>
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
              {state.succeeded ? (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className="grid place-items-center py-16 text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-full"
                    style={{ background: "var(--gradient-brand)" }}>
                    <Check className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h2 className="mt-6 text-3xl font-semibold tracking-tight">Message received.</h2>
                  <p className="mt-3 max-w-md text-muted-foreground">
                    Thanks {form.name.split(" ")[0] || "there"}. We'll reply to{" "}
                    <span className="text-foreground">{form.email}</span> within one working day.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Send us a message</h2>
                  <p className="mt-2 text-sm text-muted-foreground">All fields marked with * are required.</p>

                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <div className="block">
                      <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        Full name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--blue-glow)]"
                      />
                      <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-1.5 text-xs text-red-400" />
                    </div>

                    <div className="block">
                      <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        Work email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--blue-glow)]"
                      />
                      <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1.5 text-xs text-red-400" />
                    </div>

                    <div className="block">
                      <label htmlFor="company" className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--blue-glow)]"
                      />
                    </div>

                    <label className="block">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Subject</span>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--blue-glow)]"
                      >
                        {SUBJECTS.map((s) => <option key={s} className="bg-background">{s}</option>)}
                      </select>
                    </label>

                    <div className="block md:col-span-2">
                      <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        Tell us about your project *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--blue-glow)]"
                      />
                      <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1.5 text-xs text-red-400" />
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">We don't share your details. Ever.</p>
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                      style={{ background: "var(--gradient-brand)" }}
                    >
                      {state.submitting ? "Sending..." : "Send message"}
                      {!state.submitting && <ArrowUpRight className="h-4 w-4" />}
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
                  <InfoRow icon={Mail} label="contact.neumosoft@gmail.com" href="mailto:contact.neumosoft@gmail.com" />
                  <InfoRow icon={Phone} label="+234 702 579 9968" href="tel:+2347025799968" />
                  <InfoRow icon={MapPin} label="              2nd Floor, No. 4 Hafsat Plaza, Constitution Road Kaduna
, Kaduna State, Nigeria" />
                </ul>
              </div>

              <div className="card-surface p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Hours</p>
                <dl className="mt-5 space-y-2 text-sm">
                  <Row k="Mon — Fri" v="09:00 – 18:00 WAT" />
                </dl>
              </div>

              <div className="card-surface p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Find us online</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/neumosoft-technologies-275474374?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
                    { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/neumo.soft?igsh=MXZ5cWNwNGJ5czh4cw==" },
                    { Icon: Github, label: "GitHub", href: "#" },
                  ].map(({ Icon, label, href }) => (
                    <a key={label} href={href}
                      target="_blank"
                      rel="noreferrer"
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

      {/* Inside the space */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Inside the space</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-display sm:text-4xl md:text-5xl">
                Where the work actually happens.
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
              2nd Floor, No. 4 Hafsat Plaza, Constitution Road Kaduna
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
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Location</p>
                <h3 className="mt-1 truncate text-lg font-semibold tracking-tight">
                  HAFSAT PLAZA 4, CONSTITUTION ROAD,
                  KADUNA, KADUNA STATE, NIGERIA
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
                title="Neumosoft Kaduna location"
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