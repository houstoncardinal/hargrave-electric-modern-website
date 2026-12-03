import { createFileRoute } from "@tanstack/react-router";
import { Building2, Landmark, ShieldCheck, Umbrella } from "lucide-react";
import { financial } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { Testimonial } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/financial-ability")({
  head: () => ({
    meta: [
      { title: "Financial Ability | Hargrave Electric Co." },
      { name: "description", content: "Stable and Solid: Hargrave Electric can bond projects up to $10 Million. Surety, insurance and banking references." },
      { property: "og:title", content: "Financial Ability — Hargrave Electric Co." },
      { property: "og:description", content: "Bonding up to $10 Million, insurance limits and banking references." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Financial,
});

function Card({ icon: Icon, heading, name, lead, lines }: { icon: typeof Landmark; heading: string; name?: string; lead?: string; lines: string[] }) {
  return (
    <div className="rounded-sm border bg-card p-8 shadow-lift">
      <Icon className="h-6 w-6 text-accent" />
      <p className="mt-6 eyebrow text-muted-foreground">{heading}</p>
      {name && <h3 className="mt-2 text-2xl font-bold">{name}</h3>}
      {lead && <p className="mt-3 font-semibold">{lead}</p>}
      <ul className="mt-4 space-y-1.5 text-muted-foreground">{lines.map((l) => <li key={l}>{l}</li>)}</ul>
    </div>
  );
}

function Financial() {
  const f = financial;
  return (
    <>
      <PageHero eyebrow="Financial Ability" title={f.title} image="/images/hero-financial-ability_0.jpg" caption={f.caption} />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12">
        <p className="text-2xl leading-relaxed lg:col-span-8">{f.body}</p>
        <div className="rounded-sm bg-primary p-10 text-primary-foreground lg:col-span-4">
          <p className="eyebrow opacity-80">Bonding capacity</p>
          <p className="mt-3 font-display text-7xl font-black">$10M</p>
          <p className="mt-2 opacity-80">per project</p>
        </div>
      </section>
      <section className="bg-muted">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-24 md:grid-cols-2 lg:grid-cols-3">
          <Card icon={ShieldCheck} heading={f.surety.heading} name={f.surety.name} lines={f.surety.lines} />
          <Card icon={Umbrella} heading={f.insuranceLimits.heading} lead={f.insuranceLimits.lead} lines={f.insuranceLimits.lines} />
          <Card icon={Building2} heading={f.agency.heading} name={f.agency.name} lines={f.agency.lines} />
          {f.banks.map((b) => <Card key={b.name} icon={Landmark} heading="Banks" name={b.name} lines={b.lines} />)}
        </div>
      </section>
      <Testimonial />
    </>
  );
}
