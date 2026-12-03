import { createFileRoute } from "@tanstack/react-router";
import { experience } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { Testimonial } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience | Hargrave Electric Co." },
      { name: "description", content: "Large or small, we do it all! Selected Hargrave Electric projects across Houston and Galveston." },
      { property: "og:title", content: "Experience — Hargrave Electric Co." },
      { property: "og:description", content: "We've Been Around the Block: Men's Wearhouse, Diamond Beach, Hotel Icon, Vintage Park and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Experience,
});

function Experience() {
  return (
    <>
      <PageHero eyebrow="Experience" title={experience.title} image="/images/hero-p9211579_0.jpg" caption="Top Golf" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="max-w-3xl text-2xl leading-relaxed">{experience.intro}</p>
        <div className="mt-16 space-y-6">
          {experience.projects.map((p, i) => (
            <article key={p.name} className="grid overflow-hidden rounded-sm border bg-card shadow-lift md:grid-cols-12">
              <div className="flex flex-col justify-center p-10 md:col-span-7 md:p-14">
                <span className="eyebrow text-accent">Project 0{i + 1}</span>
                <h2 className="mt-3 text-3xl font-extrabold">{p.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
              <div className="relative min-h-64 bg-ink md:col-span-5">
                {p.img ? <img src={p.img} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /> : <div className="absolute inset-0 grid-lines" />}
              </div>
            </article>
          ))}
        </div>
      </section>
      <Testimonial />
    </>
  );
}
