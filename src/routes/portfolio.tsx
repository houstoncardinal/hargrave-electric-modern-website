import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";
import { portfolio } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { Testimonial } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio | Hargrave Electric Co." },
      { name: "description", content: "Seeing is Believing! Current, recent and past Hargrave Electric projects and quality workmanship." },
      { property: "og:title", content: "Portfolio — Hargrave Electric Co." },
      { property: "og:description", content: "Here's a few examples of Hargrave Electric's projects and quality workmanship." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [active, setActive] = useState<{ name: string; img: string } | null>(null);
  return (
    <>
      <PageHero eyebrow="Portfolio" title={portfolio.title} image="/images/hero-astoria_2_0.jpg" caption="Astoria Condominiums" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="max-w-3xl text-2xl leading-relaxed">{portfolio.intro}</p>
        {portfolio.groups.map((g) => (
          <div key={g.heading} className="mt-20">
            <div className="flex items-baseline justify-between border-b pb-4">
              <h2 className="text-3xl font-extrabold">{g.heading}</h2>
              <span className="eyebrow text-muted-foreground">{g.items.length} projects</span>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((it) => (
                <button key={it.name} onClick={() => setActive(it)} className="group text-left">
                  <div className="aspect-[4/3] overflow-hidden rounded-sm bg-muted">
                    <img src={it.img} alt={it.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-3 font-bold group-hover:text-accent">{it.name}</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>
      {active && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-6" onClick={() => setActive(null)}>
          <button className="absolute right-6 top-6 text-ink-foreground" aria-label="Close"><X className="h-8 w-8" /></button>
          <figure className="max-w-5xl">
            <img src={active.img} alt={active.name} className="max-h-[80vh] w-auto rounded-sm" />
            <figcaption className="mt-4 text-center text-lg font-bold text-ink-foreground">{active.name}</figcaption>
          </figure>
        </div>
      )}
      <Testimonial />
    </>
  );
}
