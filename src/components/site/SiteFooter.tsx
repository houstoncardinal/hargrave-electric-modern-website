import { Link } from "@tanstack/react-router";
import { company, nav } from "@/lib/content";

export function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="mx-auto max-w-5xl px-6 py-24 text-center">
        <span className="font-display text-7xl leading-none text-volt">“</span>
        <h2 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">"{company.testimonial}"</h2>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="inline-block rounded-sm bg-card px-3 py-2"><img src="/images/logo.png" alt="Hargrave Electric" className="h-10 w-auto" /></div>
          <p className="mt-6 max-w-sm text-ink-muted">On time, on budget, & always reliable.</p>
        </div>
        <div>
          <p className="eyebrow text-volt">Navigate</p>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="text-ink-muted transition hover:text-ink-foreground">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-volt">{company.name}</p>
          <address className="mt-5 space-y-2 not-italic text-ink-muted">
            <a href={company.mapUrl} target="_blank" rel="noreferrer" className="block hover:text-ink-foreground">{company.street}<br />{company.cityLine}</a>
            <a href={company.phoneHref} className="block hover:text-ink-foreground">Phone: {company.phone}</a>
            <p>Fax: {company.fax}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-6 py-6 text-sm text-ink-muted md:flex-row">
          <span>© {new Date().getFullYear()} {company.name}</span>
          <span className="eyebrow">Houston, Texas</span>
        </div>
      </div>
    </footer>
  );
}
