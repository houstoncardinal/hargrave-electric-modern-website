import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { company, experience, financial, home, portfolio } from "@/lib/content";
import { Testimonial } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hargrave Electric Co. | On time, on budget, & always reliable" },
      { name: "description", content: "Family-owned design-build electrical contracting firm in Houston, Texas — from small service work to multi-million dollar installations." },
      { property: "og:title", content: "Hargrave Electric Co. — Houston Design-Build Electrical" },
      { property: "og:description", content: "On time, on budget, & always reliable. Turnkey electrical installations in Houston, Texas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { v: "25", l: "Years of Quality Service" },
  { v: "$10M", l: "Bonding capacity per project" },
  { v: "381,400", l: "SF Men's Wearhouse distribution facility" },
  { v: "1,000+", l: "Outdoor fixtures at Vintage Park" },
];

function Index() {
  const featured = portfolio.groups.flatMap((g) => g.items).filter((i) => ["Top Golf", "Belfiore Hi-Rise Condominium", "Mercedes Benz Greenspoint", "K-Solv Chemicals", "Riva at the Park Condominium"].includes(i.name));
  return (
    <>
      <section className="relative flex min-h-screen items-end overflow-hidden bg-ink text-ink-foreground">
        <img src="/images/hero-top-golf_0.jpg" alt={home.bannerCaption} className="absolute inset-0 h-full w-full object-cover animate-kenburns" />
        <div className="absolute inset-0 bg-side-fade" />
        <div className="absolute inset-0 bg-hero-fade opacity-80" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-44">
          <p className="eyebrow text-volt animate-rise">{home.banner}</p>
          <h1 className="mt-6 max-w-5xl text-6xl font-black leading-[0.9] md:text-8xl animate-rise">{home.title}</h1>
          <div className="mt-10 flex flex-wrap gap-4 animate-rise">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-4 font-bold text-accent-foreground transition hover:brightness-110">Reach Out to Us <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-sm border border-ink-border px-7 py-4 font-bold transition hover:bg-ink-foreground/10">View Portfolio</Link>
          </div>
          <p className="mt-16 eyebrow text-ink-muted">{home.bannerCaption}</p>
        </div>
      </section>

      <section className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="border-r px-6 py-10 last:border-r-0">
              <div className="font-display text-4xl font-black text-primary md:text-5xl">{s.v}</div>
              <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-accent">About Hargrave</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Design-build electrical contracting. Houston, Texas.</h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-7">
          {home.body.map((p) => <p key={p}>{p}</p>)}
          <Link to="/experience" className="inline-flex items-center gap-2 font-bold text-primary hover:text-accent">Learn more about Hargrave <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6 py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-volt">Portfolio</p>
              <h2 className="mt-4 text-4xl font-extrabold md:text-6xl">{portfolio.title}</h2>
            </div>
            <Link to="/portfolio" className="inline-flex items-center gap-2 font-bold hover:text-volt">All projects <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3 md:grid-rows-2">
            {featured.map((f, i) => (
              <Link to="/portfolio" key={f.name} className={`group relative overflow-hidden rounded-sm ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
                <img src={f.img} alt={f.name} loading="lazy" className="h-full min-h-64 w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-hero-fade opacity-80" />
                <span className="absolute bottom-5 left-5 right-5 text-xl font-bold">{f.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <p className="eyebrow text-accent">Experience</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-extrabold md:text-5xl">{experience.title}</h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border bg-border md:grid-cols-2">
          {experience.projects.map((p, i) => (
            <div key={p.name} className="bg-card p-10">
              <span className="eyebrow text-muted-foreground">0{i + 1}</span>
              <h3 className="mt-3 text-2xl font-bold">{p.name}</h3>
              <p className="mt-4 line-clamp-3 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src="/images/hero-financial-ability_0.jpg" alt={financial.caption} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-side-fade" />
        <div className="relative mx-auto max-w-7xl px-6 py-28">
          <p className="eyebrow text-volt">Financial Ability</p>
          <h2 className="mt-4 text-4xl font-extrabold md:text-6xl">{financial.title}</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted">{financial.body}</p>
          <Link to="/financial-ability" className="mt-8 inline-flex items-center gap-2 font-bold hover:text-volt">Bonding, insurance & banking <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <Testimonial />

      <section className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-24 md:flex-row md:items-center">
        <h2 className="text-4xl font-extrabold md:text-5xl">Reach Out to Us</h2>
        <div className="flex flex-wrap gap-4">
          <a href={company.phoneHref} className="rounded-sm bg-accent px-7 py-4 font-bold text-accent-foreground hover:brightness-110">{company.phone}</a>
          <Link to="/contact" className="rounded-sm border px-7 py-4 font-bold hover:bg-muted">Contact</Link>
        </div>
      </section>
    </>
  );
}
