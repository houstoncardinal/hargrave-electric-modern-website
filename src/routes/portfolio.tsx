import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Images, Search } from "lucide-react";
import { allProjects, banners, portfolio, projectBySlug } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { PageBanner, PhoneBtn, Testimonial } from "@/components/site/Page";
import { ContactCta, ProjectTile } from "@/components/site/Sections";
import { buttonClass } from "@/components/site/button";
import { cn } from "@/lib/utils";

type Search = { project?: string | undefined; photo?: number | undefined };

export const Route = createFileRoute("/portfolio")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    project: typeof s["project"] === "string" ? s["project"] : undefined,
    photo: typeof s["photo"] === "number" && s["photo"] > 0 ? Math.floor(s["photo"]) : undefined,
  }),
  // Older links opened a project in a lightbox (?project=…&photo=…); each project now has its own page.
  beforeLoad: ({ search }) => {
    if (search.project && projectBySlug(search.project)) {
      throw redirect({
        to: "/portfolio/$project",
        params: { project: search.project },
        search: { photo: search.photo },
        replace: true,
      });
    }
  },
  head: () => pageHead(portfolio.title, portfolio.intro),
  component: Portfolio,
});

const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

/**
 * Grid spans so each group fills whole rows: the first project is large (2×2); with three
 * projects the other two run wide beside it; otherwise the last tile stretches to close the row.
 */
const tileSpan = (i: number, n: number) => {
  if (i === 0) return "col-span-2 row-span-2";
  if (n === 3) return "lg:col-span-2";
  const last = i === n - 1;
  return cn(
    last && (n - 1) % 2 === 1 && "max-lg:col-span-2",
    last && (n + 3) % 4 === 3 && "lg:col-span-2",
  );
};

function Portfolio() {
  const [filter, setFilter] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();

  const groups = portfolio.groups
    .filter((g) => !filter || g.heading === filter)
    .map((g) => ({
      ...g,
      projects: needle
        ? g.projects.filter((p) => p.name.toLowerCase().includes(needle))
        : g.projects,
    }))
    .filter((g) => g.projects.length > 0);

  const tab = (on: boolean) =>
    cn(
      "inline-flex h-10 shrink-0 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors",
      on ? "bg-ink text-white" : "text-text hover:bg-surface hover:text-ink",
    );

  return (
    <>
      <PageBanner
        label={portfolio.label}
        title={portfolio.title}
        intro={portfolio.intro}
        photo={banners.portfolio}
        actions={
          <>
            <a href="#work" className={buttonClass.primary}>
              <Images className="h-4 w-4" />
              {portfolio.label}
            </a>
            <PhoneBtn variant="glass" />
          </>
        }
        aside={
          <ul className="glass grid grid-cols-3 overflow-hidden rounded-2xl">
            {portfolio.groups.map((g, k) => (
              <li key={g.heading} className={k > 0 ? "border-l border-white/10" : ""}>
                <a href={`#${slugify(g.heading)}`} className="group block p-4">
                  <span className="t-figure block text-[2rem] text-white group-hover:text-sky">
                    {g.projects.length}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-white/65">{g.heading}</span>
                </a>
              </li>
            ))}
          </ul>
        }
      />

      {/* Filter bar */}
      <nav
        id="work"
        aria-label={portfolio.title}
        className="sticky top-[var(--header-h)] z-30 scroll-mt-[var(--header-h)] border-b bg-white/95 shadow-[0_8px_24px_-18px_rgb(10_34_64/0.4)] backdrop-blur-xl"
      >
        <div className="shell flex items-center justify-between gap-4 py-2.5">
          <div className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none]">
            <button type="button" onClick={() => setFilter(null)} className={tab(!filter)}>
              {portfolio.label}
              <span className="text-xs opacity-60">{allProjects.length}</span>
            </button>
            {portfolio.groups.map((g) => (
              <button
                key={g.heading}
                type="button"
                onClick={() => setFilter(g.heading)}
                className={tab(filter === g.heading)}
              >
                {g.heading}
                <span className="text-xs opacity-60">{g.projects.length}</span>
              </button>
            ))}
          </div>
          <label className="relative hidden shrink-0 md:block">
            <span className="sr-only">Search</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="h-10 w-64 rounded-lg border bg-surface pl-10 pr-4 text-sm outline-none transition-[border-color,box-shadow,background-color] focus:border-brand focus:bg-white focus:shadow-[0_0_0_3px_rgb(0_85_165/0.15)]"
            />
          </label>
        </div>
      </nav>

      <div className="bg-surface">
        <div className="shell space-y-12 section-y">
          {groups.length === 0 && (
            <div className="py-10">
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setFilter(null);
                }}
                className={buttonClass.outline}
              >
                {portfolio.label}
              </button>
            </div>
          )}
          {groups.map((g) => (
            <section key={g.heading} id={slugify(g.heading)} className="scroll-mt-40">
              <div className="flex items-end justify-between gap-4 border-b pb-4">
                <h2 className="t-section text-[1.75rem]">{g.heading}</h2>
                <span className="text-sm font-semibold text-muted-foreground">
                  {g.projects.length}
                </span>
              </div>
              <div className="mt-6 grid auto-rows-[13rem] grid-cols-2 gap-3 md:auto-rows-[15rem] lg:grid-cols-4">
                {g.projects.map((p, i) => (
                  <ProjectTile
                    key={p.slug}
                    p={p}
                    big={i === 0}
                    className={tileSpan(i, g.projects.length)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <Testimonial className="bg-white" />
      <ContactCta />
    </>
  );
}
