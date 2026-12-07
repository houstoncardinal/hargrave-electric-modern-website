import { createFileRoute } from "@tanstack/react-router";
import { banners, experience } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { JumpNav, PageBanner, Testimonial } from "@/components/site/Page";
import { Capabilities, ContactCta, ExperienceRows } from "@/components/site/Sections";

export const Route = createFileRoute("/about/experience")({
  head: () => pageHead(experience.title, experience.intro),
  component: Experience,
});

const jump = experience.projects.map((p, i) => ({ id: `project-${i + 1}`, label: p.name }));

/** Banner aside: the four key figures, quoted from the project descriptions. */
const figures = ["381,400 SF", "750 Ft.", "Super Bowl XXXVIII", "380,000 SF"];

function Experience() {
  return (
    <>
      <PageBanner
        label={experience.label}
        title={experience.title}
        intro={experience.intro}
        photo={banners.experience}
        aside={
          <ul className="glass grid grid-cols-2 overflow-hidden rounded-2xl">
            {experience.projects.map((p, k) => (
              <li
                key={p.name}
                className="border-white/10 p-4 [&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t"
              >
                <a href={`#project-${k + 1}`} className="group block">
                  <span className="t-figure block text-[1.375rem] text-white group-hover:text-sky">
                    {figures[k]}
                  </span>
                  <span className="mt-1.5 block text-xs leading-snug text-white/65">{p.name}</span>
                </a>
              </li>
            ))}
          </ul>
        }
      />
      <JumpNav items={jump} label={experience.title} />

      <section className="bg-surface">
        <div className="shell section-y">
          <ExperienceRows />
        </div>
      </section>

      <Capabilities tone="white" />
      <Testimonial />
      <ContactCta />
    </>
  );
}
