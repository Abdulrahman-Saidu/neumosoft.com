import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo withTagline />
          <p className="mt-5 max-w-xs text-sm text-muted-foreground">
            Engineering studio building production software for B2B and B2C teams.
          </p>
        </div>
        <FooterCol title="Product" items={[["Solutions", "/solutions"], ["Company", "/company"], ["Planner", "/contact"]]} />
        <FooterCol title="Disciplines" items={[["Platform engineering", "/solutions"], ["Data architecture", "/solutions"], ["Automation", "/solutions"]]} />
        <FooterCol title="Contact" items={[["hello@neumosoft.com", "/contact"], ["Start a project", "/contact"]]} />
      </div>
      <div className="border-t hairline">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:px-8">
          <span>© {new Date().getFullYear()} Neumosoft. All rights reserved.</span>
          <span className="font-mono">v1.0 · build the future</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div>
      <h4 className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="text-foreground/85 transition-colors hover:text-foreground">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
