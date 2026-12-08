import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowUp, MapPin, Phone, Printer, Search } from "lucide-react";
import { company, nav, portfolio, team } from "@/lib/content";
import { positioning, program, programPath, servicePath, services } from "@/lib/service";
import { openSearch } from "@/lib/ui";
import { Logo } from "./Logo";
import { Affiliations } from "./Chrome";
import { MemberLink } from "./Page";
import { RequestBtn } from "./Service";

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");
const link = "text-text transition-colors hover:text-brand";

function Col({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

/**
 * Compact enterprise footer on white: who we are with phone, fax, address and the
 * inquiry action; four link columns; affiliations and the copyright line.
 */
export function SiteFooter() {
  return (
    <footer className="bg-white text-ink">
      <div aria-hidden className="brand-stripe h-1" />
      <div className="shell grid gap-10 py-12 md:py-14 lg:grid-cols-12 lg:gap-10">
        {/* Who we are + contact */}
        <div className="lg:col-span-4">
          <Link to="/" aria-label="Home" className="inline-block">
            <Logo className="h-10 md:h-11" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-text">{positioning.summary}</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li>
              <a
                href={company.phoneHref}
                className="flex items-center gap-2.5 text-base font-semibold text-ink hover:text-brand"
              >
                <Phone className="h-4 w-4 text-signal" />
                {company.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-text">
              <Printer className="h-4 w-4 text-brand" />
              Fax: {company.fax}
            </li>
            <li>
              <a
                href={company.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 text-text hover:text-brand"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>
                  {company.street}, {company.cityLine}
                </span>
              </a>
            </li>
          </ul>
          <RequestBtn className="mt-6 h-11 px-5 text-sm" />
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
          <Col title="Menu">
            <li>
              <Link to="/" className={link}>
                Home
              </Link>
            </li>
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={openSearch}
                className={`${link} inline-flex items-center gap-1.5`}
              >
                <Search className="h-3.5 w-3.5" /> Search
              </button>
            </li>
          </Col>
          <Col title="Service">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={servicePath} hash={s.id} className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to={programPath} className={link}>
                {program.label}
              </Link>
            </li>
          </Col>
          <Col title={portfolio.label} className="hidden sm:block">
            {portfolio.groups.map((g) => (
              <li key={g.heading}>
                <Link to="/portfolio" hash={slug(g.heading)} className={link}>
                  {g.heading}
                  <span className="ml-1.5 text-muted-foreground/70">{g.projects.length}</span>
                </Link>
              </li>
            ))}
          </Col>
          <Col title="Our Team" className="hidden sm:block">
            {team.members.map((m) => (
              <li key={m.slug}>
                <MemberLink m={m} className={link}>
                  {m.name}
                </MemberLink>
              </li>
            ))}
          </Col>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t bg-surface">
        <div className="shell flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Affiliations size={30} />
            <span className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} {company.name}
            </span>
          </div>
          <a
            href="#main-content"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text hover:text-brand"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
