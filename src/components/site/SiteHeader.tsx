import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { company, nav } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled || open ? "bg-background/95 shadow-lift backdrop-blur" : "bg-transparent")}>
      <div className="hidden border-b border-ink-border bg-ink text-ink-muted md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 eyebrow">
          <span>Design-Build Electrical Contractor · Houston, Texas</span>
          <span>{company.street}, {company.cityLine}</span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="shrink-0 rounded-sm bg-card px-2 py-1" aria-label="Hargrave Electric home">
          <img src="/images/logo.png" alt="Hargrave Electric" className="h-9 w-auto md:h-10" />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className={cn("text-sm font-semibold transition-colors", scrolled ? "text-foreground hover:text-accent" : "text-ink-foreground hover:text-volt")} activeProps={{ className: "text-accent" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={company.phoneHref} className="hidden items-center gap-2 rounded-sm bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground transition hover:brightness-110 sm:inline-flex">
            <Phone className="h-4 w-4" /> {company.phone}
          </a>
          <button onClick={() => setOpen(!open)} className={cn("lg:hidden", scrolled || open ? "text-foreground" : "text-ink-foreground")} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t bg-background px-6 pb-6 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block border-b py-4 text-lg font-semibold">
              {n.label}
            </Link>
          ))}
          <a href={company.phoneHref} className="mt-4 flex items-center justify-center gap-2 rounded-sm bg-accent py-3 font-bold text-accent-foreground">
            <Phone className="h-4 w-4" /> {company.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
