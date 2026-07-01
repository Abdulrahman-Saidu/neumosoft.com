import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

type NavItem =
  | { to: string; label: string }
  | { label: string; children: { to: string; label: string; desc?: string }[] };

const NAV: NavItem[] = [
  { to: "/", label: "Home" },
  {
    label: "Company",
    children: [
      { to: "/company", label: "About", desc: "Our studio, philosophy and timeline." },
      { to: "/team", label: "Team & Careers", desc: "The people, hiring, and what we look for." },
      { to: "/internship", label: "Internship", desc: "Six-month residency for emerging engineers." },
    ],
  },
  {
    label: "Products",
    children: [
      { to: "/products", label: "All Products", desc: "Fintech, utility and enterprise platforms." },
      { to: "/solutions", label: "What We Do", desc: "The studio, ventures, and platform services." },
    ],
  },
  {
    label: "Resources",
    children: [
      { to: "/news", label: "News & Events", desc: "Releases, essays, and what we're shipping." },
    ],
  },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setHovered(null); }, [pathname]);

  return (
    <motion.header
      initial={false}
      animate={{ paddingTop: scrolled ? 8 : 16, paddingBottom: scrolled ? 8 : 16 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="glass-strong fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link to="/" className="flex items-center min-w-0 shrink-0"><Logo /></Link>

        <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)}>
          {NAV.map((item) => {
            if ("to" in item) {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onMouseEnter={() => setHovered(item.label)}
                  className="relative rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-foreground"
                  data-active={active}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ background: "oklch(1 0 0 / 0.07)", border: "1px solid var(--hairline)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            }
            const activeGroup = item.children.some((c) => c.to === pathname);
            const isOpen = hovered === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setHovered(item.label)}
              >
                <button
                  className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-foreground"
                  data-active={activeGroup}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full z-50 mt-3 w-[320px] -translate-x-1/2"
                    >
                      <div className="glass rounded-2xl p-2 shadow-2xl">
                        {item.children.map((c) => (
                          <Link
                            key={c.to}
                            to={c.to}
                            className="block rounded-xl px-4 py-3 transition-colors hover:bg-[oklch(1_0_0_/_0.05)]"
                          >
                            <div className="text-sm font-medium text-foreground">{c.label}</div>
                            {c.desc && (
                              <div className="mt-0.5 text-xs text-muted-foreground">{c.desc}</div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <Link
            to="/contact"
            className="group relative hidden lg:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary-foreground transition-all"
            style={{ background: "var(--gradient-brand)" }}
          >
            <span className="relative z-10">Start a project</span>
          </Link>

          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full hairline border lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t hairline lg:hidden max-h-[70vh] overflow-y-auto"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3">
            {NAV.map((item) =>
              "to" in item ? (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground data-[active=true]:bg-muted data-[active=true]:text-foreground"
                  data-active={pathname === item.to}
                >
                  {item.label}
                </Link>
              ) : (
                <div key={item.label} className="mt-2">
                  <div className="px-3 pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {item.label}
                  </div>
                  {item.children.map((c) => (
                    <Link
                      key={c.to}
                      to={c.to}
                      className="block rounded-lg px-3 py-2 text-sm text-foreground/85 hover:bg-[oklch(1_0_0_/_0.05)]"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              ),
            )}
            <Link
              to="/contact"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-primary-foreground"
              style={{ background: "var(--gradient-brand)" }}
            >
              Start a project
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
