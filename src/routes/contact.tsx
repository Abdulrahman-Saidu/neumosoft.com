import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PageTransition } from "@/components/site/PageTransition";
import contactHero from "@/assets/contact-hero.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Project Planner — Neumosoft" },
      { name: "description", content: "Scope a Neumosoft engagement in five minutes — scale, platform, requirements, timeline." },
      { property: "og:title", content: "Project Planner — Neumosoft" },
      { property: "og:description", content: "Scope a Neumosoft engagement in five minutes." },
    ],
  }),
  component: ContactPage,
});

type Step = { key: string; title: string; subtitle: string; options: { id: string; label: string; hint?: string }[]; multi?: boolean };

const STEPS: Step[] = [
  {
    key: "scale", title: "What scale are we engineering for?",
    subtitle: "We optimise stack choices to the order of magnitude, not the brand name.",
    options: [
      { id: "seed", label: "Early stage", hint: "Pre-launch · < 10k MAU" },
      { id: "growth", label: "Growth", hint: "10k – 250k MAU" },
      { id: "scale", label: "Scale", hint: "250k – 5M MAU" },
      { id: "enterprise", label: "Enterprise", hint: "Multi-region · regulated" },
    ],
  },
  {
    key: "platform", title: "Which surfaces are in scope?", subtitle: "Pick everything we'll be responsible for.",
    multi: true,
    options: [
      { id: "web", label: "Web application" },
      { id: "mobile", label: "Mobile (iOS / Android)" },
      { id: "api", label: "Public API / SDK" },
      { id: "internal", label: "Internal tooling" },
    ],
  },
  {
    key: "needs", title: "What capabilities do you need built?", subtitle: "Choose the systems we should ship.",
    multi: true,
    options: [
      { id: "auth", label: "Auth, SSO, SCIM" },
      { id: "billing", label: "Billing & metering" },
      { id: "data", label: "Data pipeline / warehouse" },
      { id: "workflows", label: "Durable workflows" },
      { id: "ai", label: "AI / inference layer" },
      { id: "design", label: "Design system" },
    ],
  },
  {
    key: "timeline", title: "When does this need to be in production?", subtitle: "Honest answers produce honest plans.",
    options: [
      { id: "6w", label: "6 weeks" },
      { id: "3m", label: "3 months" },
      { id: "6m", label: "6 months" },
      { id: "flex", label: "Flexible" },
    ],
  },
];

type Answers = Record<string, string[]>;

function ContactPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", notes: "" });

  const isForm = step === STEPS.length;
  const total = STEPS.length + 1;
  const progress = ((step + (isForm ? 1 : 0)) / total) * 100;

  const current = STEPS[step];
  const selected = answers[current?.key] ?? [];

  const canAdvance = useMemo(() => isForm ? form.name && form.email : selected.length > 0, [isForm, form, selected]);

  const toggle = (id: string) => {
    if (!current) return;
    setAnswers((prev) => {
      const cur = prev[current.key] ?? [];
      if (current.multi) {
        return { ...prev, [current.key]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
      }
      return { ...prev, [current.key]: [id] };
    });
  };

  const next = () => {
    if (isForm) { setSubmitted(true); return; }
    setStep((s) => Math.min(s + 1, STEPS.length));
  };
  const back = () => setStep((s) => Math.max(0, s - 1));

  return (
    <PageTransition>
      <section className="relative">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden">
          <img
            src={contactHero}
            alt=""
            width={1600}
            height={1280}
            className="h-full w-full object-cover opacity-[0.42]"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, var(--background) 0%, transparent 35%, var(--background) 100%)" }}
          />
        </div>
        <div className="mx-auto max-w-5xl px-5 pt-24 pb-24 sm:px-8 sm:pt-32">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Project planner</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight text-display sm:text-6xl">
            Scope your engagement.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Five short questions. We reply within one working day with a written scope and an indicative team plan.
          </p>

        {/* Progress */}
        <div className="mt-12 flex items-center gap-4">
          <div className="h-1 flex-1 overflow-hidden rounded-full" style={{ background: "oklch(1 0 0 / 0.06)" }}>
            <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full" style={{ background: "var(--gradient-brand)" }} />
          </div>
          <span className="font-mono text-xs text-muted-foreground">{Math.min(step + 1, total)} / {total}</span>
        </div>

        <div className="mt-10 card-surface p-7 md:p-10 min-h-[480px]">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid place-items-center py-16 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full"
                  style={{ background: "var(--gradient-brand)", boxShadow: "var(--shadow-glow-cyan)" }}>
                  <Check className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="mt-6 text-3xl font-bold tracking-tight">Scope received.</h2>
                <p className="mt-3 max-w-md text-muted-foreground">
                  Thanks {form.name.split(" ")[0]}. We&apos;ll reply to <span className="text-foreground">{form.email}</span> within one working day with a written scope and team proposal.
                </p>
              </motion.div>
            ) : isForm ? (
              <motion.div key="form" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Where should we send the scope?</h2>
                <p className="mt-2 text-sm text-muted-foreground">All four answers above are saved with this submission.</p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                  <Field label="Work email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                  <Field label="Company" value={form.company} onChange={(v) => setForm({ ...form, company: v })} className="md:col-span-2" />
                  <Field label="Anything we should know?" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} textarea className="md:col-span-2" />
                </div>

                <Summary answers={answers} />
              </motion.div>
            ) : (
              <motion.div key={current.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{current.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{current.subtitle}</p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {current.options.map((opt) => {
                    const active = selected.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        onClick={() => toggle(opt.id)}
                        className="group relative flex items-start gap-3 rounded-2xl border hairline p-5 text-left transition-all"
                        data-active={active}
                        style={active ? { borderColor: "transparent", boxShadow: "inset 0 0 0 1px var(--blue-glow), 0 0 30px -10px oklch(0.68 0.20 245 / 0.5)" } : undefined}
                      >
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border hairline transition-colors"
                          style={active ? { background: "var(--gradient-brand)", borderColor: "transparent" } : undefined}>
                          {active && <Check className="h-3 w-3 text-primary-foreground" />}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium">{opt.label}</span>
                          {opt.hint && <span className="mt-0.5 block text-xs text-muted-foreground">{opt.hint}</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!submitted && (
          <div className="mt-6 flex items-center justify-between">
            <button onClick={back} disabled={step === 0}
              className="inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-sm text-foreground/80 disabled:opacity-40">
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <button onClick={next} disabled={!canAdvance}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
              style={{ background: "var(--gradient-brand)", boxShadow: "var(--shadow-glow-blue)" }}>
              {isForm ? "Send scope" : "Continue"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
        </div>
      </section>
    </PageTransition>
  );
}

function Field({ label, value, onChange, type = "text", textarea, className = "" }: { label: string; value: string; onChange: (v: string) => void; type?: string; textarea?: boolean; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-transparent focus:ring-1 focus:ring-[var(--blue-glow)]" />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-xl border hairline bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-transparent focus:ring-1 focus:ring-[var(--blue-glow)]" />
      )}
    </label>
  );
}

function Summary({ answers }: { answers: Answers }) {
  const items = STEPS.map((s) => {
    const ids = answers[s.key] ?? [];
    const labels = ids.map((id) => s.options.find((o) => o.id === id)?.label).filter(Boolean).join(", ");
    return { key: s.key, label: s.title.replace(/\?$/, ""), value: labels || "—" };
  });
  return (
    <div className="mt-10 rounded-xl border hairline p-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Scope summary</div>
      <dl className="mt-3 grid gap-2 text-sm">
        {items.map((i) => (
          <div key={i.key} className="grid grid-cols-[1fr_2fr] gap-4">
            <dt className="text-muted-foreground truncate">{i.label}</dt>
            <dd className="text-foreground/90">{i.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
