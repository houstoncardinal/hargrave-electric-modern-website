import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronRight, Phone } from "lucide-react";
import { company, contact, team, type Member } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { Btn, ContactBtn, PhoneBtn, Testimonial } from "@/components/site/Page";
import { ContactCta } from "@/components/site/Sections";
import { cn } from "@/lib/utils";

const withBio = team.members.filter((m) => m.sections);
const find = (slug: string) => withBio.find((m) => m.slug === slug);

export const Route = createFileRoute("/great-people-do-great-work_/$member")({
  loader: ({ params }) => {
    if (!find(params.member)) throw notFound();
  },
  head: ({ params }) => {
    const m = find(params.member);
    return pageHead(m?.name ?? team.title, m ? `${m.name} — ${m.role}` : team.subtitle);
  },
  component: MemberPage,
});

/** The bio's narrative section (labelled "Experience:", or Brandon's unlabelled one). */
const isNarrative = (s: NonNullable<Member["sections"]>[number]) =>
  !s.label || s.label === "Experience:";

function MemberPage() {
  const { member } = Route.useParams();
  const m = find(member);
  if (!m) return null;

  const sections = m.sections ?? [];
  const narrative = sections.find(isNarrative);
  const facts = sections.filter((s) => s !== narrative);
  const idx = withBio.indexOf(m);
  const prev = withBio[(idx - 1 + withBio.length) % withBio.length];
  const next = withBio[(idx + 1) % withBio.length];

  return (
    <>
      {/* Profile header */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <img
          aria-hidden
          src={m.img}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/70" />
        <div className="shell grid items-end gap-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-14 lg:py-16">
          <div className="lg:col-span-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
                <li>
                  <Link to="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li>
                  <Link to="/great-people-do-great-work" className="hover:text-white">
                    Our Team
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li aria-current="page" className="font-semibold text-white">
                  {m.name}
                </li>
              </ol>
            </nav>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={m.img}
                alt=""
                className="h-20 w-20 shrink-0 rounded-xl object-cover object-top ring-1 ring-white/20 lg:hidden"
              />
              <div>
                <p className="text-sm font-semibold text-sky">{m.role}</p>
                <h1 className="t-page mt-2 text-[clamp(1.875rem,4.6vw,4.125rem)] text-white">
                  {m.bioName ?? m.name}
                </h1>
              </div>
            </div>
            {facts[0] && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
                {facts.find((f) => /Registration|CERTIFICATION/.test(f.label ?? ""))?.text[0] ??
                  facts[0].text[0]}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <ContactBtn />
              <PhoneBtn variant="glass" />
            </div>
          </div>
          <div className="hidden lg:col-span-4 lg:block">
            <img
              src={m.img}
              alt={m.name}
              className="ml-auto aspect-[4/5] w-full max-w-[20rem] rounded-2xl object-cover object-top shadow-float ring-1 ring-white/20"
            />
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="bg-white">
        <div className="shell section-y grid gap-12 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-8">
            {narrative && (
              <div>
                <p className="eyebrow">{narrative.label ?? m.role}</p>
                <div className="mt-4 space-y-5">
                  {narrative.text.map((t) => (
                    <p key={t} className="t-lead">
                      {t}
                    </p>
                  ))}
                </div>
              </div>
            )}
            {facts.length > 0 && (
              <dl className="mt-12 border-t">
                {facts.map((s) => (
                  <div
                    key={s.label ?? s.text[0]}
                    className="grid gap-2 border-b py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
                  >
                    <dt className="text-[0.9375rem] font-semibold text-brand">{s.label}</dt>
                    <dd className="space-y-2 text-[1.0625rem] leading-relaxed text-ink">
                      {s.text.map((t) => (
                        <p key={t}>{t}</p>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Previous / next */}
            <nav aria-label="Our Team" className="mt-12 grid gap-3 sm:grid-cols-2">
              {[
                { m: prev, dir: "prev" as const },
                { m: next, dir: "next" as const },
              ].map(
                ({ m: o, dir }) =>
                  o && (
                    <Link
                      key={dir}
                      to="/great-people-do-great-work/$member"
                      params={{ member: o.slug }}
                      className={cn(
                        "group flex items-center gap-4 rounded-xl border p-4 transition-colors hover:border-brand/40 hover:bg-surface",
                        dir === "next" && "sm:flex-row-reverse sm:text-right",
                      )}
                    >
                      {dir === "prev" ? (
                        <ArrowLeft className="h-4 w-4 shrink-0 text-brand" />
                      ) : (
                        <ArrowRight className="h-4 w-4 shrink-0 text-brand" />
                      )}
                      <img
                        src={o.img}
                        alt=""
                        className="h-12 w-12 shrink-0 rounded-full object-cover object-top"
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-ink group-hover:text-brand">
                          {o.name}
                        </span>
                        <span className="block truncate text-sm text-muted-foreground">
                          {o.role}
                        </span>
                      </span>
                    </Link>
                  ),
              )}
            </nav>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <div className="card overflow-hidden">
                <div className="border-b bg-surface px-6 py-4">
                  <p className="t-title text-[1.0625rem]">{team.title}</p>
                  <p className="text-sm text-muted-foreground">{team.subtitle}</p>
                </div>
                <ul className="p-2">
                  {team.members.map((o) => {
                    const on = o.slug === m.slug;
                    const inner = (
                      <>
                        <img
                          src={o.img}
                          alt=""
                          className="h-10 w-10 shrink-0 rounded-full object-cover object-top"
                        />
                        <span className="min-w-0">
                          <span
                            className={cn(
                              "block truncate text-sm font-semibold",
                              on ? "text-brand" : "text-ink",
                            )}
                          >
                            {o.name}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {o.role}
                          </span>
                        </span>
                      </>
                    );
                    const cls = cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
                      on ? "bg-brand-soft" : "hover:bg-surface",
                    );
                    return (
                      <li key={o.slug}>
                        {o.sections ? (
                          <Link
                            to="/great-people-do-great-work/$member"
                            params={{ member: o.slug }}
                            aria-current={on ? "page" : undefined}
                            className={cls}
                          >
                            {inner}
                          </Link>
                        ) : (
                          <div className={cls}>{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="rounded-xl bg-ink p-6 text-white">
                <p className="t-title text-white">{contact.title}</p>
                <a
                  href={company.phoneHref}
                  className="t-figure mt-4 flex items-center gap-3 text-[1.5rem] text-white hover:text-sky"
                >
                  <Phone className="h-5 w-5 text-sky" />
                  {company.phone}
                </a>
                <p className="mt-2 text-sm text-white/60">Fax: {company.fax}</p>
                <ContactBtn className="mt-6 w-full" />
                <Btn to="/great-people-do-great-work" variant="onBlue" className="mt-2 w-full">
                  Our Team
                </Btn>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Testimonial />
      <ContactCta />
    </>
  );
}
