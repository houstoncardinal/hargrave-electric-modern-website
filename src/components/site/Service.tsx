import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  ChevronRight,
  Phone,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import { banners, company, contact, home, team } from "@/lib/content";
import {
  audience,
  clients,
  comparison,
  faq,
  fit,
  industries,
  partnership,
  path,
  programPath,
  needs,
  nextSteps,
  positioning,
  program,
  reasons,
  servicePath,
  services,
} from "@/lib/service";
import { cn } from "@/lib/utils";
import { buttonClass } from "./button";
import { MemberLink, RequestBtn } from "./Page";

export { RequestBtn };
import { Reveal } from "./Motion";
import { InquiryForm } from "./InquiryForm";

const jimmy = team.members.find((m) => m.slug === "jimmy-edmonds");
const brandon = team.members.find((m) => m.slug === "brandon-gonzalez");
const bryan = team.members.find((m) => m.slug === "bryan-hargrave");

/* ------------------------------------------------------------------ */
/* Service contact card — a named person, not a generic inbox          */
/* ------------------------------------------------------------------ */
export function ServiceContact({ className }: { className?: string }) {
  if (!jimmy) return null;
  return (
    <div className={cn("overflow-hidden rounded-2xl bg-white text-ink shadow-float", className)}>
      <div aria-hidden className="brand-stripe h-1" />
      <div className="p-5 md:p-6">
        <p className="text-sm font-semibold text-signal">Your Service Department</p>
        <MemberLink m={jimmy} className="group mt-4 flex items-center gap-4">
          <img
            src={jimmy.img}
            alt={jimmy.name}
            className="h-16 w-16 shrink-0 rounded-xl object-cover object-top"
          />
          <span className="min-w-0">
            <span className="block font-semibold text-ink group-hover:text-brand">
              {jimmy.name}
            </span>
            <span className="mt-0.5 block text-sm leading-snug text-text">
              Supervises our Electrical Service Department
            </span>
          </span>
        </MemberLink>
        <a
          href={company.phoneHref}
          className="group mt-5 flex items-center justify-between gap-3 rounded-xl bg-surface px-4 py-3 transition-colors hover:bg-brand-soft"
        >
          <span className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-signal text-white">
              <Phone className="h-4 w-4" />
            </span>
            <span className="t-figure text-[1.25rem] text-ink group-hover:text-brand">
              {company.phone}
            </span>
          </span>
          <ArrowUpRight className="h-4 w-4 text-brand" />
        </a>
        <RequestBtn className="mt-3 w-full" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home hero — the Service Department promise over the plant's         */
/* electrical room, with a named service contact and the four needs.   */
/* ------------------------------------------------------------------ */
export function ServiceHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={banners.contact.src}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-[70%_40%] grayscale contrast-[1.15] brightness-110 animate-kenburns"
        />
        <div className="absolute inset-0 bg-brand/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10 max-lg:via-ink/85 max-lg:to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/30" />
      </div>

      <div className="shell relative grid gap-10 pb-10 pt-12 md:pt-16 lg:min-h-[min(calc(100svh-var(--header-full)-6rem),40rem)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-14">
        <div className="lg:col-span-8">
          <p className="flex items-center gap-3 text-sm font-semibold text-white/85 animate-rise">
            <span aria-hidden className="brand-stripe h-1 w-10 shrink-0 rounded-full" />
            {positioning.tag}
          </p>
          <h1 className="t-hero mt-6 max-w-4xl text-[clamp(2.5rem,5.6vw,5rem)] leading-[1] text-white animate-rise [animation-delay:100ms]">
            {positioning.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 animate-rise [animation-delay:200ms] md:text-xl md:leading-relaxed">
            {positioning.lead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 animate-rise [animation-delay:300ms]">
            <RequestBtn className="h-14 px-8 text-base" />
            <a
              href={company.phoneHref}
              className={cn(buttonClass.glass, "h-14 px-6 text-base lg:hidden")}
            >
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
            <Link
              to={programPath}
              className={cn(buttonClass.glass, "hidden h-14 px-6 text-base lg:inline-flex")}
            >
              {program.label}
            </Link>
          </div>
          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-white/65 animate-rise [animation-delay:400ms]">
            Built for{" "}
            <span className="font-semibold text-white/90">
              {audience
                .slice(0, -1)
                .map((a) => a.toLowerCase())
                .join(", ")}{" "}
              and {audience.at(-1)?.toLowerCase()}
            </span>
            .
          </p>
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <ServiceContact className="ml-auto max-w-sm animate-rise [animation-delay:350ms]" />
        </div>
      </div>

      {/* What do you need? */}
      <div className="shell">
        <div className="relative grid overflow-hidden rounded-t-2xl bg-white text-ink lg:grid-cols-[auto_1fr_auto]">
          <div aria-hidden className="brand-stripe absolute inset-x-0 top-0 h-1" />
          <p className="flex items-center px-5 pb-1 pt-5 text-sm font-semibold text-ink lg:border-r lg:px-7 lg:py-0">
            How can we help?
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {needs.map((n, k) => (
              <Link
                key={n.id}
                to={servicePath}
                search={{ need: n.id }}
                hash="request"
                className={cn(
                  "group flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-surface lg:py-6",
                  k % 2 === 1 && "border-l",
                  k > 1 && "border-t sm:border-t-0",
                  k > 0 && "sm:border-l",
                )}
              >
                <span className="min-w-0 leading-snug">
                  <span className="block text-sm font-semibold text-ink group-hover:text-brand">
                    {n.label}
                  </span>
                  <span className="mt-0.5 hidden text-xs text-muted-foreground md:block">
                    {n.short}
                  </span>
                </span>
                <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-brand xl:block" />
              </Link>
            ))}
          </div>
          <a
            href={company.phoneHref}
            className="group flex items-center gap-3 border-t bg-surface px-5 py-4 transition-colors hover:bg-brand-soft lg:border-l lg:border-t-0 lg:px-7"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-signal text-white">
              <Phone className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-muted-foreground">Phone:</span>
              <span className="block text-base font-bold text-ink group-hover:text-brand">
                {company.phone}
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Service lines                                                       */
/* ------------------------------------------------------------------ */
export function ServiceLines({ detailed, id }: { detailed?: boolean; id?: string }) {
  return (
    <section id={id} className="scroll-mt-32 bg-white">
      <div className="shell section-y">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p className="eyebrow">Service Department</p>
            <h2 className="t-section mt-4">
              Electrical service for commercial and industrial facilities.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-text">
              From a tripped breaker to a new production line, one team handles troubleshooting,
              maintenance, upgrades and the projects that follow.
            </p>
          </div>
          {!detailed && (
            <Link
              to={servicePath}
              className={cn(buttonClass.outline, "shrink-0 self-start md:self-auto")}
            >
              Explore the Service Department
            </Link>
          )}
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-12 md:mt-12">
          {/* Feature photo with the audience */}
          <Reveal className="hidden md:block lg:col-span-4">
            <div className="relative isolate flex h-full min-h-[20rem] flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 text-white md:p-7">
              <img
                src="/images/projects/newpark-blending/6.webp"
                alt="Newpark Blending and Distribution Facility"
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink">
                <Camera className="h-3.5 w-3.5 text-brand" />
                Newpark Blending and Distribution Facility
              </span>
              <p className="text-sm font-semibold text-sky">Built for</p>
              <ul className="mt-3 space-y-2">
                {audience.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-lg font-semibold">
                    <Check className="h-4 w-4 shrink-0 text-signal" />
                    {a}
                  </li>
                ))}
              </ul>
              <RequestBtn className="mt-6 w-full sm:w-auto lg:w-full" />
            </div>
          </Reveal>

          {/* Lines */}
          <Reveal delay={80} className="lg:col-span-8">
            <ul className="grid h-full overflow-hidden rounded-2xl border sm:grid-cols-2">
              {services.map((s, k) => (
                <li
                  key={s.id}
                  id={detailed ? s.id : undefined}
                  className={cn(
                    "scroll-mt-36 border-border p-6 md:p-7",
                    k > 0 && "border-t",
                    k === 1 && "sm:border-t-0",
                    k % 2 === 1 && "sm:border-l",
                  )}
                >
                  <h3 className="t-title flex items-center gap-3 text-[1.1875rem]">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-sm bg-signal" />
                    {s.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2.5 leading-relaxed text-text",
                      !detailed && "max-sm:line-clamp-2",
                    )}
                  >
                    {s.text}
                  </p>
                  {detailed && (
                    <ul className="mt-4 grid gap-1.5 text-[0.9375rem]">
                      {s.items.map((i) => (
                        <li key={i} className="flex items-start gap-2.5 text-ink">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-brand" />
                          {i}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    to={servicePath}
                    search={{ need: s.need }}
                    hash={detailed ? "request" : s.id}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark"
                  >
                    {detailed ? "Request this service" : "Learn more"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Maintenance program — a real sequence, so the steps are numbered    */
/* ------------------------------------------------------------------ */
export function MaintenanceProgram({ detailed, id }: { detailed?: boolean; id?: string }) {
  const includes = services.find((s) => s.id === "planned-maintenance")?.items ?? [];
  return (
    <section id={id} className="relative isolate scroll-mt-32 overflow-hidden bg-ink text-white">
      <img
        aria-hidden
        src="/images/projects/k-solv-chemicals/1.webp"
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-15 grayscale"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/95 to-ink/80"
      />
      <div aria-hidden className="brand-stripe h-1" />
      <div className="shell section-y grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-sky">{program.label}</p>
          <h2 className="t-section mt-4 text-white">{program.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">{program.intro}</p>
          {detailed && (
            <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">A program can include</p>
              <ul className="mt-3 grid gap-2 text-[0.9375rem] text-white/85 sm:grid-cols-2 lg:grid-cols-1">
                {includes.map((i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-sky" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <RequestBtn need="maintenance">{program.cta}</RequestBtn>
            {!detailed && (
              <Link to={programPath} className={buttonClass.onBlue}>
                How it works
              </Link>
            )}
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <ol className="relative grid gap-3 sm:grid-cols-2">
            {program.steps.map((s, k) => (
              <li
                key={s.title}
                className="grid grid-cols-[auto_1fr] gap-x-4 rounded-xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm sm:flex sm:flex-col sm:p-6"
              >
                <span className="t-figure row-span-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-base text-ink sm:h-10 sm:w-10">
                  {k + 1}
                </span>
                <h3 className="t-title text-[1.125rem] text-white sm:mt-5 sm:text-[1.1875rem]">
                  {s.title}
                </h3>
                <p className="mt-1.5 leading-relaxed text-white/70 sm:mt-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Industries — each backed by Hargrave's own projects                 */
/* ------------------------------------------------------------------ */
export function Industries({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-32 bg-surface">
      <div className="shell section-y">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p className="eyebrow">Industries we serve</p>
            <h2 className="t-section mt-4">Facilities we know from the inside.</h2>
            <p className="mt-4 max-w-2xl text-lg text-text">
              Each sector below is backed by Hargrave projects you can see in our portfolio.
            </p>
          </div>
          <Link
            to="/portfolio"
            className={cn(buttonClass.outline, "shrink-0 self-start md:self-auto")}
          >
            Portfolio
          </Link>
        </Reveal>
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-12 lg:grid-cols-3">
          {industries.map((ind, k) => (
            <li key={ind.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <Reveal delay={(k % 3) * 60} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-white">
                  <div className="relative aspect-[16/9] overflow-hidden bg-surface-2">
                    <img
                      src={ind.img.src}
                      alt={ind.img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                    <h3 className="t-title absolute inset-x-5 bottom-4 text-[1.25rem] text-white">
                      {ind.title}
                    </h3>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[0.9375rem] leading-relaxed text-text">{ind.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5 border-t pt-4">
                      {ind.projects.map((p) => (
                        <li key={p.name}>
                          {p.slug ? (
                            <Link
                              to="/portfolio/$project"
                              params={{ project: p.slug }}
                              className="inline-flex rounded-md bg-surface px-2.5 py-1 text-xs font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
                            >
                              {p.name}
                            </Link>
                          ) : (
                            <span className="inline-flex rounded-md bg-surface px-2.5 py-1 text-xs font-semibold text-ink">
                              {p.name}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why Hargrave — reasons for facility teams, each linked to evidence  */
/* ------------------------------------------------------------------ */
export function Reasons({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-32 bg-white">
      <div className="shell section-y grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <p className="eyebrow">Why Hargrave</p>
            <h2 className="t-section mt-4">Why facility teams call Hargrave first.</h2>
            <p className="mt-5 text-lg font-semibold text-ink">{home.title}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <RequestBtn />
              <Link to="/great-people-do-great-work" className={buttonClass.outline}>
                Our Team
              </Link>
            </div>
          </div>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-8">
          <ul className="border-t">
            {reasons.map((r) => {
              const cls =
                "group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark";
              return (
                <li
                  key={r.title}
                  className="grid gap-3 border-b py-7 md:grid-cols-[1fr_1.35fr] md:gap-10"
                >
                  <h3 className="t-title text-[1.25rem] leading-snug">{r.title}</h3>
                  <div>
                    <p className="leading-relaxed text-text">{r.text}</p>
                    {r.to.kind === "member" ? (
                      <Link
                        to="/great-people-do-great-work/$member"
                        params={{ member: r.to.slug }}
                        className={cls}
                      >
                        {r.proof}
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    ) : (
                      <Link to={r.to.to} className={cls}>
                        {r.proof}
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The people a service customer works with                            */
/* ------------------------------------------------------------------ */
const crew = [
  { m: jimmy, line: "Supervises the Electrical Service Department and purchasing." },
  { m: brandon, line: "Electrical Service, Construction & Maintenance." },
  { m: bryan, line: "Engineering services from the initial client meeting to As-Built drawings." },
];

export function ServiceTeam() {
  return (
    <section className="border-t bg-white">
      <div className="shell py-12 md:py-16">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="t-section text-[clamp(1.5rem,2.4vw,2.125rem)]">Who you'll work with</h2>
          <Link
            to="/great-people-do-great-work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
          >
            {team.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {crew.map(
            ({ m, line }) =>
              m && (
                <li key={m.slug}>
                  <MemberLink
                    m={m}
                    className="group flex h-full items-center gap-4 rounded-2xl border p-4 transition-colors hover:border-brand/40 hover:bg-surface"
                  >
                    <img
                      src={m.img}
                      alt={m.name}
                      loading="lazy"
                      className="h-20 w-20 shrink-0 rounded-xl object-cover object-top"
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-brand">{m.role}</span>
                      <span className="block font-semibold text-ink group-hover:text-brand">
                        {m.name}
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-text">{line}</span>
                    </span>
                  </MemberLink>
                </li>
              ),
          )}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lead section — the qualified request form                           */
/* ------------------------------------------------------------------ */
export function LeadSection({
  initialNeed,
  hideType,
}: {
  initialNeed?: string | undefined;
  hideType?: boolean;
}) {
  return (
    <section id="request" className="scroll-mt-24 bg-surface">
      <div className="shell section-y grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col rounded-2xl bg-ink p-7 text-white md:p-9">
            <p className="eyebrow text-sky">Request Service</p>
            <h2 className="t-section mt-4 text-white">Tell us what your facility needs.</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Requests from plant, facility and maintenance teams go straight to the people who do
              the work.
            </p>
            <ol className="mt-8 hidden space-y-4 border-t border-white/10 pt-8 sm:block">
              {nextSteps.map((s, k) => (
                <li key={s} className="flex gap-4">
                  <span className="t-figure inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 text-sm text-white">
                    {k + 1}
                  </span>
                  <span className="pt-1 leading-relaxed text-white/85">{s}</span>
                </li>
              ))}
            </ol>
            <div className="relative mt-8 hidden min-h-[10rem] flex-1 overflow-hidden rounded-xl lg:block">
              <img
                src={banners.contact.src}
                alt={banners.contact.caption}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink">
                <Camera className="h-3.5 w-3.5 text-brand" />
                {banners.contact.caption}
              </span>
            </div>
            <div className="mt-auto pt-6 lg:mt-0">
              <a
                href={company.phoneHref}
                className="group flex items-center gap-4 rounded-xl bg-white/[0.07] p-4 transition-colors hover:bg-white/[0.12]"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-signal text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-white/65">
                    Urgent electrical problem? Call
                  </span>
                  <span className="t-figure block text-[1.625rem] text-white group-hover:text-sky">
                    {company.phone}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-7">
          <div className="card h-full p-6 md:p-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b pb-6">
              <div>
                <p className="t-title text-[1.375rem]">Request Service</p>
                <p className="mt-1 text-sm text-muted-foreground">{company.name}</p>
              </div>
              {jimmy && (
                <MemberLink m={jimmy} className="group flex items-center gap-3">
                  <img
                    src={jimmy.img}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover object-top"
                  />
                  <span className="text-sm leading-tight">
                    <span className="block font-semibold text-ink group-hover:text-brand">
                      {jimmy.name}
                    </span>
                    <span className="block text-muted-foreground">Service Department</span>
                  </span>
                </MemberLink>
              )}
            </div>
            <InquiryForm
              initialType="Service and Repair"
              initialNeed={initialNeed}
              hideType={hideType ?? false}
            />
            <p className="mt-6 border-t pt-5 text-sm text-muted-foreground">
              Accounting or general question?{" "}
              <Link to="/contact" hash="inquiry" className="font-semibold text-brand">
                {contact.title}
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Client strip — companies from the portfolio, set as wordmarks       */
/* ------------------------------------------------------------------ */
export function ClientStrip() {
  return (
    <section aria-label="Hargrave projects include" className="border-b bg-white">
      <div className="shell flex flex-col gap-3 py-6 lg:py-7 xl:flex-row xl:items-center xl:gap-10">
        <p className="shrink-0 text-sm font-semibold text-muted-foreground">
          Hargrave projects include
        </p>
        <ul className="-mx-5 flex gap-x-9 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:justify-between lg:gap-x-6 lg:overflow-visible lg:px-0 xl:flex-1">
          {clients.map((c) => (
            <li
              key={c}
              className="t-title shrink-0 whitespace-nowrap text-[1.0625rem] text-ink/55 xl:text-base"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Partnership — alongside the maintenance department; who it suits;   */
/* and how a relationship grows from a service call to a project.     */
/* ------------------------------------------------------------------ */
/** Licences and standing, from the team bios and the Financial Ability page. */
const credentials = [
  "Licensed Professional Engineer",
  "Texas Master Electrician",
  "Licensed Journeyman Electricians",
  "Bonding up to $10 Million",
];

export function Partnership({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-32 bg-surface">
      <div className="shell section-y">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Alongside your team */}
          <Reveal className="lg:col-span-7">
            <div className="card flex h-full flex-col p-6 md:p-9">
              <p className="eyebrow">{partnership.label}</p>
              <h2 className="t-section mt-4">{partnership.title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text">
                {partnership.intro}
              </p>
              <div className="mt-8 grid overflow-hidden rounded-xl border sm:grid-cols-2">
                {[partnership.yours, partnership.ours].map((col, k) => (
                  <div
                    key={col.heading}
                    className={cn(
                      "p-5 md:p-6",
                      k === 1 ? "bg-brand text-white" : "bg-white",
                      k === 1 && "max-sm:border-t",
                    )}
                  >
                    <p
                      className={cn(
                        "flex items-center gap-2 text-sm font-semibold",
                        k === 1 ? "text-white" : "text-ink",
                      )}
                    >
                      {k === 1 ? (
                        <img src="/favicon.png" alt="" className="h-5 w-5 rounded bg-white p-0.5" />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-ink/40" />
                      )}
                      {col.heading}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {col.items.map((i) => (
                        <li
                          key={i}
                          className={cn(
                            "flex items-start gap-2.5 text-[0.9375rem] leading-snug",
                            k === 1 ? "text-white" : "text-text",
                          )}
                        >
                          <Check
                            className={cn(
                              "mt-0.5 h-4 w-4 shrink-0",
                              k === 1 ? "text-sky" : "text-ink/40",
                            )}
                          />
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {credentials.map((c) => (
                  <li
                    key={c}
                    className="inline-flex items-center gap-1.5 rounded-md bg-surface px-3 py-1.5 text-sm font-semibold text-ink"
                  >
                    <ShieldCheck className="h-4 w-4 text-brand" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right fit */}
          <Reveal delay={80} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-2xl bg-ink p-6 text-white md:p-9">
              <p className="eyebrow text-sky">Who we work with</p>
              <h2 className="t-section mt-4 text-[clamp(1.625rem,2.6vw,2.25rem)] text-white">
                {fit.title}
              </h2>
              <p className="mt-3 leading-relaxed text-white/70">{fit.intro}</p>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {fit.items.map((i) => (
                  <li key={i} className="flex items-start gap-3 py-3.5 font-semibold leading-snug">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                    {i}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-7">
                <RequestBtn />
                <Link
                  to={programPath}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-sky"
                >
                  See the maintenance program
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* How the relationship grows */}
        <Reveal delay={120} className="card mt-4 p-6 md:p-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="t-title text-[clamp(1.25rem,1.8vw,1.5rem)]">
              Start with a service call. Grow into a long-term partner.
            </h3>
            <span className="text-sm text-muted-foreground">
              From small service work to multi-million dollar projects
            </span>
          </div>
          <ol className="relative mt-8 grid gap-6 md:grid-cols-4 md:gap-4">
            <span
              aria-hidden
              className="absolute left-[1.125rem] top-2 h-[calc(100%-1rem)] w-0.5 bg-gradient-to-b from-brand via-brand to-signal md:left-0 md:right-0 md:top-[1.125rem] md:h-0.5 md:w-full md:bg-gradient-to-r"
            />
            {path.map((s, k) => (
              <li key={s.title} className="relative flex gap-4 md:block">
                <span
                  className={cn(
                    "t-figure relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm text-white ring-4 ring-white",
                    k === path.length - 1 ? "bg-signal" : "bg-brand",
                  )}
                >
                  {k + 1}
                </span>
                <span className="block md:mt-4 md:pr-4">
                  <span className="t-title block text-[1.0625rem]">{s.title}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-relaxed text-text">
                    {s.text}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Without a plan vs. with a program                                   */
/* ------------------------------------------------------------------ */
export function Comparison() {
  const cols = [comparison.without, comparison.with];
  return (
    <section className="bg-white">
      <div className="shell section-y">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Reactive vs. planned</p>
          <h2 className="t-section mt-4">Stop managing electrical problems one call at a time.</h2>
        </Reveal>
        <Reveal delay={80} className="mt-10 grid gap-4 md:grid-cols-2">
          {cols.map((c, k) => (
            <div
              key={c.heading}
              className={cn(
                "rounded-2xl p-6 md:p-8",
                k === 0 ? "border bg-surface" : "bg-brand text-white shadow-float",
              )}
            >
              <p className={cn("t-title text-[1.25rem]", k === 1 && "text-white")}>{c.heading}</p>
              <ul className="mt-5 space-y-3">
                {c.items.map((i) => (
                  <li
                    key={i}
                    className={cn(
                      "flex items-start gap-3 leading-snug",
                      k === 0 ? "text-text" : "font-semibold text-white",
                    )}
                  >
                    {k === 0 ? (
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-ink/35" />
                    ) : (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                    )}
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */
export function Faq() {
  return (
    <section className="border-t bg-white">
      <div className="shell section-y grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Questions</p>
          <h2 className="t-section mt-4">Maintenance program questions</h2>
          <p className="mt-4 text-text">
            Anything else? Call{" "}
            <a href={company.phoneHref} className="font-semibold text-brand">
              {company.phone}
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-8">
          <ul className="border-t">
            {faq.map((f) => (
              <li key={f.q} className="border-b">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.0625rem] font-semibold text-ink hover:text-brand [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="max-w-3xl pb-6 leading-relaxed text-text">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Header for the Service Department pages                             */
/* ------------------------------------------------------------------ */
export function ServiceHeader({
  crumbs,
  tag,
  title,
  lead,
  photo,
  actions,
  children,
}: {
  crumbs: { label: string; to?: typeof servicePath }[];
  tag: string;
  title: string;
  lead: string;
  photo: string;
  actions: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={photo}
          alt=""
          fetchPriority="high"
          className="duotone h-full w-full object-cover animate-kenburns"
        />
        <div className="absolute inset-0 bg-brand/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      </div>
      <div aria-hidden className="brand-stripe absolute inset-x-0 bottom-0 h-1" />
      <div className="shell grid gap-10 pb-12 pt-8 md:pb-14 md:pt-12 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-16 lg:pt-14">
        <div className="lg:col-span-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden className="h-3.5 w-3.5" />
                  {c.to ? (
                    <Link to={c.to} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mt-8 text-white/85">{tag}</p>
          <h1 className="t-page mt-5 max-w-3xl text-white">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl md:leading-relaxed">
            {lead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
          {children}
        </div>
        <div className="lg:col-span-4">
          <ServiceContact className="max-w-md lg:ml-auto" />
        </div>
      </div>
    </section>
  );
}
