import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { team } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { MemberLink, PageBanner, SectionHead, Testimonial } from "@/components/site/Page";
import { Reveal } from "@/components/site/Motion";
import { ContactCta } from "@/components/site/Sections";

export const Route = createFileRoute("/great-people-do-great-work")({
  head: () => pageHead(team.title, team.subtitle),
  component: Team,
});

/** Banner backdrop: the team's portraits side by side. */
const Mosaic = () => (
  <div className="grid h-full grid-cols-5">
    {team.members.map((m) => (
      <img key={m.slug} src={m.img} alt="" className="h-full w-full object-cover object-top" />
    ))}
  </div>
);

function Team() {
  return (
    <>
      <PageBanner label="Our Team" title={team.title} intro={team.subtitle} backdrop={<Mosaic />} />

      {/* Directory: credentials and an excerpt of each bio, leading to the full page. */}
      <section className="bg-surface">
        <div className="shell section-y">
          <SectionHead eyebrow="Our Team" title={team.subtitle} className="mb-10" />
          <ul className="grid gap-4">
            {team.members.map((m, k) => {
              const sections = m.sections ?? [];
              const narrative = sections.find((s) => !s.label || s.label === "Experience:");
              const facts = sections.filter((s) => s !== narrative);
              return (
                <li key={m.slug} id={m.slug} className="scroll-mt-36">
                  <Reveal delay={(k % 3) * 60}>
                    <MemberLink
                      m={m}
                      className="group card grid gap-6 p-5 transition-shadow hover:shadow-float sm:grid-cols-[8rem_1fr] md:grid-cols-[10rem_1fr_auto] md:items-center md:gap-8 md:p-6"
                    >
                      <img
                        src={m.img}
                        alt={m.name}
                        loading="lazy"
                        className="aspect-square w-24 rounded-xl object-cover object-top sm:w-full"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-brand">{m.role}</p>
                        <h2 className="t-title mt-1 text-[1.5rem] group-hover:text-brand">
                          {m.name}
                        </h2>
                        {facts.length > 0 && (
                          <dl className="mt-3 grid gap-x-8 gap-y-1.5 text-sm lg:grid-cols-2">
                            {facts.map((f) => (
                              <div key={f.label ?? f.text[0]} className="flex gap-2">
                                <dt className="shrink-0 font-semibold text-ink">{f.label}</dt>
                                <dd className="line-clamp-1 text-text">{f.text[0]}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {narrative && (
                          <p className="mt-3 line-clamp-2 text-[0.9375rem] leading-relaxed text-text">
                            {narrative.text[0]}
                          </p>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand sm:col-start-2 md:col-start-auto">
                        {m.sections ? "Read More" : "contact"}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </MemberLink>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Testimonial className="bg-white" />
      <ContactCta />
    </>
  );
}
