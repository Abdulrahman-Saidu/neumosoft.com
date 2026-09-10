import { Link } from "@tanstack/react-router";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div>
          <Logo withTagline />
          <p className="mt-5 max-w-xs text-sm text-muted-foreground">
            Engineering studio building production software for B2B and B2C teams.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {[
              { Icon: Linkedin, href: "https://www.linkedin.com/in/neumosoft-technologies-275474374?utm_source=share_via&utm_content=profile&utm_medium=member_android", label: "LinkedIn" },
              { Icon: Instagram, href: "https://www.instagram.com/neumo.soft?igsh=MXZ5cWNwNGJ5czh4cw==", label: "Twitter" },
              { Icon: Github, href: "#", label: "GitHub" },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label}
                className="grid h-8 w-8 place-items-center rounded-full border hairline text-foreground/70 transition-colors hover:text-foreground">
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
        <FooterCol title="Company" items={[["About", "/company"], ["Team", "/team"], ["Internship", "/internship"]]} />
        <FooterCol title="Products" items={[["All Products", "/products"], ["Solutions", "/solutions"]]} />
        <FooterCol title="Resources" items={[["News & Events", "/news"]]} />
        <FooterCol title="Contact" items={[["contact.neumosoft@gmail.com", "/contact"], ["Start a project", "/contact"]]} />
      </div>
      <div className="border-t hairline">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:px-8">
          <span>© {new Date().getFullYear()} Neumosoft. All rights reserved.</span>
          <span>HAFSAT PLAZA 4, CONSTITUTION ROAD,
            KADUNA, KADUNA STATE, NIGERIA</span>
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
