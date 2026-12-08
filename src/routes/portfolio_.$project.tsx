import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronRight as Crumb,
  Expand,
  Images,
} from "lucide-react";
import { allProjects, experience, portfolio, projectBySlug, thumb } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { Btn, ContactBtn } from "@/components/site/Page";
import { ContactCta, ProjectTile } from "@/components/site/Sections";
import { Lightbox } from "@/components/site/Lightbox";
import { cn } from "@/lib/utils";

type Search = { photo?: number | undefined };

const groupOf = (slug: string) =>
  portfolio.groups.find((g) => g.projects.some((p) => p.slug === slug));

/** Portfolio projects that are also written up on the Experience page, with their figure. */
const experienceFor: Record<string, { k: number; figure: string }> = {
  "diamond-beach": { k: 1, figure: "750 Ft." },
  "vintage-park": { k: 3, figure: "380,000 SF" },
};

export const Route = createFileRoute("/portfolio_/$project")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    photo: typeof s["photo"] === "number" && s["photo"] > 1 ? Math.floor(s["photo"]) : undefined,
  }),
  loader: ({ params }) => {
    if (!projectBySlug(params.project)) throw notFound();
  },
  head: ({ params }) => {
    const p = projectBySlug(params.project);
    const g = p ? groupOf(p.slug) : undefined;
    return pageHead(
      p?.name ?? portfolio.title,
      g ? `${g.heading} — ${portfolio.intro}` : portfolio.intro,
    );
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useParams();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/portfolio/$project" });
  const p = projectBySlug(project);
  const [full, setFull] = useState(false);
  const touch = useRef<number | null>(null);
  const thumbs = useRef<HTMLDivElement>(null);

  const count = p?.images.length ?? 0;
  const i = Math.min(Math.max((search.photo ?? 1) - 1, 0), Math.max(count - 1, 0));
  const setI = (k: number) =>
    navigate({
      search: { photo: k > 0 ? k + 1 : undefined },
      replace: true,
      resetScroll: false,
    });
  const go = (d: number) => count > 1 && setI((i + d + count) % count);

  useEffect(() => {
    const row = thumbs.current;
    const el = row?.children[i] as HTMLElement | undefined;
    if (!row || !el) return;
    const left =
      row.scrollLeft + el.getBoundingClientRect().left - row.getBoundingClientRect().left;
    row.scrollTo({ left: left - row.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [i]);

  if (!p) return null;
  const group = groupOf(p.slug);
  const exp = experienceFor[p.slug];
  const expProject = exp ? experience.projects[exp.k] : undefined;
  const idx = allProjects.indexOf(p);
  const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(idx + 1) % allProjects.length];
  const more = (group?.projects ?? []).filter((x) => x.slug !== p.slug).slice(0, 4);
  const src = p.images[i] ?? "";
  const ctl =
    "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-card transition-colors hover:bg-white";

  return (
    <>
      {/* Header */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <img
          aria-hidden
          src={p.images[0]}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40 animate-kenburns"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="shell py-10 md:py-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <Crumb className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white">
                  {portfolio.label}
                </Link>
              </li>
              <li aria-hidden>
                <Crumb className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {p.name}
              </li>
            </ol>
          </nav>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              {group && (
                <Link
                  to="/portfolio"
                  hash={group.heading.toLowerCase().replace(/\s+/g, "-")}
                  className="text-sm font-semibold text-sky hover:text-white"
                >
                  {group.heading}
                </Link>
              )}
              <h1 className="t-page mt-2 text-white">{p.name}</h1>
              <p className="mt-4 inline-flex items-center gap-2 text-white/75">
                <Images className="h-4 w-4" />
                <span className="">
                  {i + 1} / {count}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ContactBtn />
              <Btn to="/portfolio" variant="glass">
                <ArrowLeft className="h-4 w-4" />
                {portfolio.label}
              </Btn>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery + details */}
      <section className="bg-surface">
        <div className="shell section-y grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-8">
            <div
              className="group relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-ink sm:aspect-[16/10]"
              onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? null)}
              onTouchEnd={(e) => {
                if (touch.current === null) return;
                const dx = (e.changedTouches[0]?.clientX ?? touch.current) - touch.current;
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
                touch.current = null;
              }}
            >
              <img
                aria-hidden
                src={thumb(src)}
                alt=""
                className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
              />
              <img
                key={src}
                src={src}
                alt={`${p.name} ${i + 1} / ${count}`}
                className="h-full w-full object-contain animate-in fade-in-0 duration-500"
              />
              {count > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous"
                    onClick={() => go(-1)}
                    className={cn(ctl, "absolute left-3 top-1/2 -translate-y-1/2 md:left-4")}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next"
                    onClick={() => go(1)}
                    className={cn(ctl, "absolute right-3 top-1/2 -translate-y-1/2 md:right-4")}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setFull(true)}
                className="absolute right-3 top-3 inline-flex h-10 items-center gap-2 rounded-lg bg-white/90 px-3 text-sm font-semibold text-ink shadow-card hover:bg-white md:right-4 md:top-4"
              >
                <Expand className="h-4 w-4 text-brand" />
                <span className="">
                  {i + 1} / {count}
                </span>
              </button>
            </div>
            {count > 1 && (
              <div
                ref={thumbs}
                className="mt-3 flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"
              >
                {p.images.map((s, k) => (
                  <button
                    key={s}
                    type="button"
                    aria-label={`${p.name} ${k + 1} / ${count}`}
                    aria-current={k === i}
                    onClick={() => setI(k)}
                    className={cn(
                      "relative h-16 w-24 shrink-0 snap-start overflow-hidden rounded-lg transition md:h-20 md:w-28",
                      k === i
                        ? "ring-2 ring-brand ring-offset-2 ring-offset-surface"
                        : "opacity-60 hover:opacity-100",
                    )}
                  >
                    <img src={thumb(s)} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="card divide-y lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <div className="p-6">
                <p className="eyebrow">{portfolio.label}</p>
                <p className="t-title mt-2 text-[1.375rem]">{p.name}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                  {group && (
                    <Link
                      to="/portfolio"
                      hash={group.heading.toLowerCase().replace(/\s+/g, "-")}
                      className="rounded-md bg-brand-soft px-2.5 py-1 font-semibold text-brand hover:bg-brand hover:text-white"
                    >
                      {group.heading}
                    </Link>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-surface px-2.5 py-1 font-semibold text-ink">
                    <Images className="h-4 w-4 text-brand" />
                    {count}
                  </span>
                </div>
              </div>
              {exp && expProject && (
                <div className="p-6">
                  <p className="eyebrow">{experience.label}</p>
                  <p className="t-figure mt-3 text-[2rem] text-brand">{exp.figure}</p>
                  <p className="mt-2 font-semibold text-ink">{expProject.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-text">{expProject.text}</p>
                  <Link
                    to="/about/experience"
                    hash={`project-${exp.k + 1}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark"
                  >
                    {experience.title}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
              <div className="p-6">
                <p className="text-sm text-text">{portfolio.intro}</p>
                <ContactBtn className="mt-4 w-full" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Neighbours */}
      <section className="bg-white">
        <div className="shell section-y">
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { o: prev, dir: "prev" as const },
              { o: next, dir: "next" as const },
            ].map(
              ({ o, dir }) =>
                o && (
                  <Link
                    key={dir}
                    to="/portfolio/$project"
                    params={{ project: o.slug }}
                    className={cn(
                      "group flex min-w-0 items-center gap-4 rounded-xl border p-3 transition-colors hover:border-brand/40 hover:bg-surface",
                      dir === "next" && "sm:justify-end sm:text-right",
                    )}
                  >
                    {dir === "prev" && <ArrowLeft className="h-4 w-4 shrink-0 text-brand" />}
                    {dir === "prev" && (
                      <img
                        src={thumb(o.images[0] ?? "")}
                        alt=""
                        className="h-16 w-24 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <span className="min-w-0">
                      <span className="block text-xs text-muted-foreground">
                        {groupOf(o.slug)?.heading}
                      </span>
                      <span className="block truncate font-semibold text-ink group-hover:text-brand">
                        {o.name}
                      </span>
                    </span>
                    {dir === "next" && (
                      <img
                        src={thumb(o.images[0] ?? "")}
                        alt=""
                        className="h-16 w-24 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    {dir === "next" && <ArrowRight className="h-4 w-4 shrink-0 text-brand" />}
                  </Link>
                ),
            )}
          </div>

          {more.length > 0 && group && (
            <div className="mt-14">
              <div className="flex items-end justify-between gap-4">
                <h2 className="t-section text-[1.75rem]">{group.heading}</h2>
                <Btn to="/portfolio" variant="outline">
                  {portfolio.label}
                </Btn>
              </div>
              <div className="mt-6 grid auto-rows-[12rem] grid-cols-2 gap-3 md:auto-rows-[14rem] lg:grid-cols-4">
                {more.map((x) => (
                  <ProjectTile key={x.slug} p={x} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Lightbox
        project={full ? p : null}
        group={group?.heading}
        index={i}
        onIndexChange={setI}
        onClose={() => setFull(false)}
      />

      <ContactCta />
    </>
  );
}
