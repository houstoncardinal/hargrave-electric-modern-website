import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin, Menu, Phone, Printer, Search, X } from "lucide-react";
import { company, home, nav } from "@/lib/content";
import { program, programPath, servicePath } from "@/lib/service";
import { Logo } from "./Logo";
import { buttonClass } from "./button";
import { cn } from "@/lib/utils";
import { openSearch } from "@/lib/ui";

/**
 * Enterprise header, always white: a brand stripe in the logo's two colours, a utility row
 * (25-year mark, address, fax, search) that tucks away on scroll, and the main bar with the
 * logo, navigation links, phone and the inquiry call to action.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[80] rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300",
          scrolled || open
            ? "shadow-[0_1px_0_var(--color-border),0_12px_32px_-20px_rgb(10_45_85/0.45)]"
            : "shadow-[0_1px_0_var(--color-border)]",
        )}
      >
        <div aria-hidden className="brand-stripe h-[3px]" />

        {/* Utility row */}
        <div
          className={cn(
            "hidden overflow-hidden border-b bg-surface/70 text-[0.8125rem] text-text transition-[height,border-color] duration-300 lg:block",
            scrolled ? "h-0 border-transparent" : "h-10",
          )}
        >
          <div className="shell flex h-10 items-center justify-between gap-6">
            <div className="flex items-center divide-x divide-border">
              <p className="inline-flex items-center gap-2 pr-5 font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                {home.banner}
              </p>
              <Link
                to={programPath}
                className="inline-flex items-center gap-1.5 pl-5 font-semibold text-brand hover:text-brand-dark"
              >
                {program.label}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="flex items-center divide-x divide-border">
              <a
                href={company.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 pr-5 hover:text-brand"
              >
                <MapPin className="h-3.5 w-3.5 text-brand" />
                {company.street}, {company.cityLine}
              </a>
              <span className="inline-flex items-center gap-1.5 px-5">
                <Printer className="h-3.5 w-3.5 text-brand" />
                Fax: {company.fax}
              </span>
              <button
                type="button"
                onClick={openSearch}
                className="inline-flex items-center gap-2 pl-5 hover:text-brand"
              >
                <Search className="h-3.5 w-3.5 text-brand" />
                Search
                <kbd className="rounded border bg-white px-1.5 font-sans text-[0.6875rem]">⌘K</kbd>
              </button>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="shell flex h-[4.25rem] items-stretch justify-between gap-6 lg:h-[4.75rem]">
          <Link to="/" aria-label="Home" className="flex shrink-0 items-center">
            <Logo className="h-9 md:h-11" />
          </Link>

          <nav aria-label="Primary" className="hidden items-stretch lg:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="relative flex items-center whitespace-nowrap px-3 text-[0.9375rem] font-semibold text-ink transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-t after:bg-signal after:transition-transform after:duration-300 hover:text-brand hover:after:scale-x-100 data-[status=active]:text-brand data-[status=active]:after:scale-x-100 xl:px-4 xl:after:inset-x-4"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <a
              href={company.phoneHref}
              className="group hidden items-center gap-3 md:flex lg:hidden xl:flex"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Phone className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted-foreground">Phone:</span>
                <span className="block text-[0.9375rem] font-bold text-ink group-hover:text-brand">
                  {company.phone}
                </span>
              </span>
            </a>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink/10 text-ink lg:hidden"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              to={servicePath}
              hash="request"
              className={cn(
                buttonClass.accent,
                "hidden h-11 whitespace-nowrap px-5 text-sm sm:inline-flex",
              )}
            >
              Request Service
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-white lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          aria-hidden={!open}
          className={cn(
            "grid overflow-hidden bg-white transition-[grid-template-rows] duration-300 lg:hidden",
            open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]",
          )}
        >
          <div className="min-h-0">
            <nav
              aria-label="Mobile"
              className="shell grid max-h-[calc(100svh-5rem)] overflow-y-auto pb-6 pt-2"
            >
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  tabIndex={open ? 0 : -1}
                  className="wide border-b py-4 text-[1.25rem] text-ink data-[status=active]:text-brand"
                >
                  {n.label}
                </Link>
              ))}
              <div className="mt-5 grid grid-cols-2 gap-2">
                <a
                  href={company.phoneHref}
                  tabIndex={open ? 0 : -1}
                  className={cn(buttonClass.outline, "px-3")}
                >
                  <Phone className="h-4 w-4" /> {company.phone}
                </a>
                <Link
                  to={servicePath}
                  hash="request"
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className={cn(buttonClass.accent, "px-3")}
                >
                  Request Service
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
