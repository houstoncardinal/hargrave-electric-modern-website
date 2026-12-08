import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Camera,
  CalendarCheck,
  CheckCircle2,
  Images,
  ShieldCheck,
  Trees,
  Warehouse,
  Wrench,
} from "lucide-react";
import {
  allProjects,
  banners,
  company,
  contact,
  experience,
  financial,
  home,
  portfolio,
  team,
  thumb,
  type Project,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import { Btn, ContactBtn, MemberLink, PhoneBtn, RequestBtn, SectionHead } from "./Page";
import { needs, servicePath } from "@/lib/service";
import { CountUp, Reveal } from "./Motion";

const groupOf = (slug: string) =>
  portfolio.groups.find((g) => g.projects.some((p) => p.slug === slug))?.heading ?? "";

/** The three sentences of the home statement, kept verbatim. */
const sentences = (home.body[0] ?? "").split(/(?<=\.)\s+/);

/** Figures quoted verbatim from each Experience project description. */
const figures = ["381,400 SF", "750 Ft.", "Super Bowl XXXVIII", "380,000 SF"];
const expPhotos: Record<number, { src: string; slug: string }> = {
  1: { src: "/images/projects/diamond-beach/1.webp", slug: "diamond-beach" },
  3: { src: "/images/projects/vintage-park/1.webp", slug: "vintage-park" },
};

/* ------------------------------------------------------------------ */
/* Home hero — the company's promise and who it is, over the original  */
/* home banner, with credentials and the inquiry card alongside.        */
/* ------------------------------------------------------------------ */
const glassStat =
  "glass group block h-full rounded-xl px-4 py-3 transition-colors hover:border-white/40 hover:bg-white/15";

/** The project pictured in the hero, credited and linked to its gallery. */

/* ------------------------------------------------------------------ */
/* Stats bar — directly below the hero                                      */
/* ------------------------------------------------------------------ */
const stats = [
  {
    icon: <CalendarCheck className="h-5 w-5" />,
    value: "25 Years",
    caption: "Celebrating 25 Years of Quality Service",
    to: "/about/experience",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    value: "$10 Million",
    caption: "We are able to bond projects up to $10 Million Dollars in size.",
    to: "/about/financial-ability",
  },
  {
    icon: <Warehouse className="h-5 w-5" />,
    value: "381,400 SF",
    caption: "Automated Distribution Facility located in Southwest Houston.",
    to: "/about/experience",
  },
  {
    icon: <Trees className="h-5 w-5" />,
    value: "380,000 SF",
    caption: "lifestyle center located in Northwest Houston.",
    to: "/about/experience",
  },
] as const;

export function StatsBar() {
  return (
    <div className="border-b bg-white">
      <div className="shell">
        <Reveal className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, k) => (
            <Link
              key={s.value}
              to={s.to}
              className={cn(
                "group relative block px-4 py-6 transition-colors hover:bg-surface sm:p-7 lg:first:pl-0",
                k % 2 === 1 && "border-l",
                k > 1 && "border-t lg:border-t-0",
                k === 2 && "lg:border-l",
              )}
            >
              <span>
                <CountUp
                  value={s.value}
                  className="t-figure block whitespace-nowrap text-[1.5rem] text-ink transition-colors group-hover:text-brand sm:text-[clamp(1.875rem,2.6vw,2.5rem)]"
                />
                <span className="mt-2 block text-xs leading-snug text-text first-letter:uppercase sm:text-sm">
                  {s.caption}
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-signal transition-transform duration-500 group-hover:scale-x-100" />
            </Link>
          ))}
        </Reveal>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About — photo collage beside the company statement                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Why Hargrave — the promise "On time, on budget, & always reliable." */
/* split into its three parts, each backed by evidence quoted from the */
/* site and linked to where it comes from.                             */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Scope — "small service work to multi-million dollar projects".      */
/* The home statement's own range, split into its two routes (service  */
/* and design-build projects) with the people and figures behind each, */
/* then the installation and engineering specialties, each quoted from */
/* the site and linked to where it comes from.                         */
/* ------------------------------------------------------------------ */
const bryan = team.members[0];
const jimmy = team.members[1];
const brandon = team.members[2];

type SpecItem = { text: string; source: string } & (
  { kind: "project"; hash: string } | { kind: "member"; slug: string }
);
const specs: { label: string; owner: string; items: SpecItem[] }[] = [
  {
    label: "Special systems",
    owner: experience.label,
    items: [
      {
        kind: "project",
        text: "fire alarm, UPS, and Standby Generator",
        hash: "project-1",
        source: experience.projects[0]?.name ?? "",
      },
      {
        kind: "project",
        text: "loop utility ductbank system",
        hash: "project-4",
        source: experience.projects[3]?.name ?? "",
      },
      {
        kind: "project",
        text: "8 pad mount transformers",
        hash: "project-4",
        source: experience.projects[3]?.name ?? "",
      },
      {
        kind: "project",
        text: "over a thousand outdoor light fixtures",
        hash: "project-4",
        source: experience.projects[3]?.name ?? "",
      },
    ],
  },
  {
    label: "Design Skills:",
    owner: bryan?.bioName ?? "",
    items: [
      "Short Circuit Analysis",
      "Photometric Lighting Studies",
      "Energy Efficient Building Design",
      "AutoCad",
    ].map((text) => ({ kind: "member" as const, text, slug: bryan?.slug ?? "", source: "" })),
  },
];

/** A specialty row, linked to the project or bio it is quoted from. */
function SpecLink({
  it,
  className,
  children,
}: {
  it: SpecItem;
  className: string;
  children: ReactNode;
}) {
  return it.kind === "project" ? (
    <Link to="/about/experience" hash={it.hash} className={className}>
      {children}
    </Link>
  ) : (
    <Link
      to="/great-people-do-great-work/$member"
      params={{ member: it.slug }}
      className={className}
    >
      {children}
    </Link>
  );
}

/** Small attributed quote with the person's portrait. */
function Attributed({
  m,
  quote,
  dark,
}: {
  m: (typeof team.members)[number] | undefined;
  quote: string;
  dark?: boolean;
}) {
  if (!m) return null;
  return (
    <figure className="flex gap-4">
      <img
        src={m.img}
        alt={m.name}
        loading="lazy"
        className={cn(
          "h-12 w-12 shrink-0 rounded-full object-cover object-top ring-2",
          dark ? "ring-white/30" : "ring-brand-soft",
        )}
      />
      <div>
        <blockquote className={cn("leading-snug", dark ? "text-white" : "text-ink")}>
          “…{quote}…”
        </blockquote>
        <figcaption
          className={cn("mt-1.5 text-sm", dark ? "text-white/60" : "text-muted-foreground")}
        >
          {m.name}, {m.role}
        </figcaption>
      </div>
    </figure>
  );
}

export function Capabilities({ tone = "stone" }: { tone?: "stone" | "white" }) {
  return (
    <section className={tone === "white" ? "bg-white" : "bg-surface"}>
      <div className="shell section-y">
        {/* Statement */}
        <Reveal className="max-w-4xl">
          <p className="eyebrow">{experience.intro.split("!")[0] + "!"}</p>
          <h2 className="t-section mt-4">{sentences[2]}</h2>
        </Reveal>

        {/* The range, as a measuring scale */}
        <Reveal
          delay={80}
          className="mt-10 flex items-center gap-3 text-xs font-semibold text-ink sm:gap-4 sm:text-sm md:mt-12"
        >
          <span className="flex items-center gap-2 sm:whitespace-nowrap">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-brand bg-white" />
            <span className="first-letter:uppercase">small service work</span>
          </span>
          <span
            aria-hidden
            className="h-3 min-w-8 flex-1 border-b-2 border-ink/20 bg-[repeating-linear-gradient(90deg,rgb(10_45_85/0.25)_0_1px,transparent_1px_14px)] bg-bottom bg-no-repeat [background-size:100%_8px]"
          />
          <span className="flex items-center gap-2 sm:whitespace-nowrap">
            <span className="first-letter:uppercase">multi-million dollar projects</span>
            <span className="h-2.5 w-2.5 rounded-full bg-signal" />
          </span>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          {/* Service */}
          <Reveal className="lg:col-span-5">
            <article className="card flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/8] overflow-hidden bg-surface-2">
                <img
                  src={banners.contact.src}
                  alt={banners.contact.caption}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink">
                  <Camera className="h-3.5 w-3.5 text-brand" />
                  {banners.contact.caption}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="text-sm font-semibold text-signal">Service and Repair</p>
                <h3 className="t-section mt-2 text-[clamp(1.5rem,2.2vw,1.875rem)] first-letter:uppercase">
                  small service work
                </h3>
                <div className="mt-6 space-y-5 border-t pt-6">
                  <Attributed
                    m={jimmy}
                    quote="responsible for supervising our Electrical Service Department"
                  />
                  <Attributed m={brandon} quote="Electrical Service, Construction & Maintenance" />
                </div>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <RequestBtn>
                    <Wrench className="h-4 w-4" />
                    Request Service
                  </RequestBtn>
                  <PhoneBtn />
                </div>
              </div>
            </article>
          </Reveal>

          {/* Projects */}
          <Reveal delay={100} className="lg:col-span-7">
            <article className="relative isolate flex h-full flex-col justify-end overflow-hidden rounded-xl bg-ink p-6 pt-40 text-white md:p-8 md:pt-56 lg:min-h-[34rem]">
              <img
                src="/images/projects/city-center-5/1.webp"
                alt="City Center 5 Office Bldg."
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/85 to-ink/20" />
              <p className="text-sm font-semibold text-sky first-letter:uppercase">
                design-build delivery
              </p>
              <h3 className="t-section mt-2 text-[clamp(1.5rem,2.2vw,1.875rem)] text-white first-letter:uppercase">
                multi-million dollar projects
              </h3>
              <ul className="mt-6 grid gap-2 sm:grid-cols-3">
                {[
                  {
                    v: "$10 Million",
                    l: financial.label,
                    to: "/about/financial-ability" as const,
                    hash: "insurance",
                  },
                  {
                    v: "381,400 SF",
                    l: experience.projects[0]?.name ?? "",
                    to: "/about/experience" as const,
                    hash: "project-1",
                  },
                  {
                    v: "Super Bowl XXXVIII",
                    l: experience.projects[2]?.name ?? "",
                    to: "/about/experience" as const,
                    hash: "project-3",
                  },
                ].map((f) => (
                  <li key={f.v}>
                    <Link to={f.to} hash={f.hash} className={glassStat}>
                      <span className="t-figure block text-[clamp(0.9375rem,1.6vw,1.375rem)] leading-tight text-white">
                        {f.v}
                      </span>
                      <span className="mt-1.5 block text-xs leading-snug text-white/65">{f.l}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-white/15 pt-6">
                <Attributed
                  m={bryan}
                  dark
                  quote="from the initial client meeting to the issue of As-Built drawings"
                />
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Btn to="/about/experience" variant="light">
                  {experience.label}
                  <ArrowUpRight className="h-4 w-4" />
                </Btn>
                <Btn to="/about/financial-ability" variant="glass">
                  {financial.label}
                </Btn>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Specialties */}
        <Reveal delay={120} className="card mt-4 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-5 md:px-8">
            <h3 className="t-title first-letter:uppercase">
              state-of-the-art electrical installations
            </h3>
            <span className="text-sm text-muted-foreground">{company.name}</span>
          </div>
          <div className="grid lg:grid-cols-2">
            {specs.map((g, gi) => (
              <div
                key={g.label}
                className={cn("p-6 md:p-8", gi > 0 && "border-t lg:border-l lg:border-t-0")}
              >
                <p className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-semibold text-brand">{g.label}</span>
                  <span className="text-muted-foreground">{g.owner}</span>
                </p>
                <ul className="mt-3">
                  {g.items.map((it) => (
                    <li key={it.text}>
                      <SpecLink
                        it={it}
                        className="group flex items-center justify-between gap-4 border-b py-3.5 last:border-b-0"
                      >
                        <span className="flex items-center gap-3 font-semibold text-ink group-hover:text-brand">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-signal" />
                          <span className="first-letter:uppercase">{it.text}</span>
                        </span>
                        <span className="hidden shrink-0 text-right text-xs text-muted-foreground sm:block">
                          {it.source}
                        </span>
                      </SpecLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Project tile + portfolio bento                                      */
/* ------------------------------------------------------------------ */
export function ProjectTile({
  p,
  className,
  big,
}: {
  p: Project;
  className?: string;
  big?: boolean;
}) {
  const inner = (
    <>
      <img
        src={big ? (p.images[0] ?? "") : thumb(p.images[0] ?? "")}
        alt={p.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.06]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-ink">
        <Images className="h-3.5 w-3.5 text-brand" />
        {p.images.length}
      </span>
      <span className="absolute right-3 top-3 inline-flex h-9 w-9 translate-y-1 items-center justify-center rounded-md bg-brand text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <ArrowUpRight className="h-4 w-4" />
      </span>
      <span className={cn("absolute inset-x-0 bottom-0 p-3 md:p-4", big && "md:p-7")}>
        <span className={cn("block text-xs font-medium text-white/70", !big && "max-md:hidden")}>
          {groupOf(p.slug)}
        </span>
        <span
          className={cn(
            "wide mt-1 block leading-tight text-white",
            big ? "text-[clamp(1.25rem,2vw,1.75rem)]" : "text-[0.875rem] md:text-[1rem]",
          )}
        >
          {p.name}
        </span>
      </span>
    </>
  );
  const cls = cn(
    "group relative block h-full min-h-[11rem] overflow-hidden rounded-xl bg-surface-2 text-left",
    className,
  );
  return (
    <Link to="/portfolio/$project" params={{ project: p.slug }} className={cls}>
      {inner}
    </Link>
  );
}

export function PortfolioBento() {
  const [g, setG] = useState<number | null>(null);
  const items = (g === null ? allProjects : (portfolio.groups[g]?.projects ?? [])).slice(0, 8);
  const ctaWide = items.length === 3;

  const tab = (on: boolean) =>
    cn(
      "inline-flex h-10 shrink-0 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors",
      on ? "bg-ink text-white" : "text-text hover:bg-white hover:text-ink",
    );

  return (
    <div>
      <SectionHead
        eyebrow={portfolio.label}
        title={portfolio.title}
        intro={portfolio.intro}
        action={
          <Btn to="/portfolio" variant="outline">
            <Images className="h-4 w-4" />
            {portfolio.label}
          </Btn>
        }
      />
      <div className="mt-10 overflow-x-auto [scrollbar-width:none]">
        <div className="inline-flex gap-1 rounded-xl border bg-surface p-1">
          <button type="button" onClick={() => setG(null)} className={tab(g === null)}>
            {portfolio.label}
            <span className="text-xs opacity-60">{allProjects.length}</span>
          </button>
          {portfolio.groups.map((x, j) => (
            <button key={x.heading} type="button" onClick={() => setG(j)} className={tab(g === j)}>
              {x.heading}
              <span className="text-xs opacity-60">{x.projects.length}</span>
            </button>
          ))}
        </div>
      </div>
      <div
        key={g ?? "all"}
        className="mt-5 grid auto-rows-[11rem] grid-cols-2 gap-3 animate-rise md:auto-rows-[13.5rem] lg:grid-cols-4"
      >
        {items.map((p, k) => (
          <ProjectTile
            key={p.slug}
            p={p}
            big={k === 0}
            className={cn(k === 0 && "col-span-2 row-span-2", k >= 5 && "max-lg:hidden")}
          />
        ))}
        <Link
          to="/portfolio"
          className={cn(
            "group relative flex flex-col justify-between overflow-hidden rounded-xl bg-brand p-5 text-white transition-colors hover:bg-brand-dark md:p-6",
            ctaWide ? "col-span-2" : "col-span-2 lg:col-span-1",
          )}
        >
          <span className="flex items-start justify-between">
            <CountUp
              value={String(allProjects.length)}
              className="t-figure text-[3rem] text-white"
            />
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          <span>
            <span className="block font-semibold">{portfolio.label}</span>
            <span className="mt-1 block text-sm text-white/75">{portfolio.title}</span>
          </span>
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Experience — project cards, each led by its key figure              */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Financial                                                           */
/* ------------------------------------------------------------------ */
const splitAmount = (line: string) => {
  const m = line.match(/^(\$[\d,]+)\s(.*)$/);
  return m ? { amount: m[1] ?? "", rest: m[2] ?? "" } : { amount: "", rest: line };
};

/** The three original insurance limits as figure cards. */
export function InsuranceCards({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-semibold text-ink">{financial.insurance.heading}</p>
        <p className="text-sm text-muted-foreground">{financial.insurance.lead}</p>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {financial.insurance.lines.map((l) => {
          const { amount, rest } = splitAmount(l);
          return (
            <div
              key={l}
              className="flex items-baseline justify-between gap-4 rounded-xl border border-t-2 border-t-brand bg-white p-4 sm:block sm:p-5"
            >
              <CountUp
                value={amount}
                className="t-figure block shrink-0 text-[1.375rem] text-ink sm:text-[1.75rem]"
              />
              <p className="text-right text-sm leading-snug text-text sm:mt-2 sm:text-left">
                {rest}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Team cards                                                          */
/* ------------------------------------------------------------------ */
export function TeamCards() {
  return (
    <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-5">
      {team.members.map((m, k) => (
        <Reveal
          key={m.slug}
          delay={k * 60}
          className="w-[64vw] shrink-0 snap-start sm:w-[40vw] md:w-auto"
        >
          <MemberLink
            m={m}
            className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-surface-2"
          >
            <img
              src={m.img}
              alt={m.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease)] group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/15 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-5 text-left">
              <span className="block text-[1.0625rem] font-semibold leading-snug text-white">
                {m.name}
              </span>
              <span className="mt-1 block text-sm text-white/70">{m.role}</span>
              <span className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-md bg-white/15 px-3 text-xs font-semibold text-white backdrop-blur transition-colors group-hover:bg-white group-hover:text-ink">
                {m.sections ? "Read More" : "contact"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </span>
          </MemberLink>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contact band — compact close for inner pages: phone, fax, address   */
/* and the three inquiry types, each opening the Contact page form.    */
/* ------------------------------------------------------------------ */
export function ContactCta() {
  return (
    <section className="bg-white">
      <div className="shell py-12 md:py-16">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-2xl bg-ink text-white">
            <img
              aria-hidden
              src={banners.contact.src}
              alt=""
              loading="lazy"
              className="duotone absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
            <div aria-hidden className="brand-stripe h-1" />
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
              <div className="lg:col-span-6">
                <p className="eyebrow text-sky">Service Department</p>
                <h2 className="t-section mt-4 text-white">
                  Need an electrician who knows your facility?
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75">
                  Troubleshooting, repairs, planned maintenance and upgrades for commercial and
                  industrial facilities across the Houston area.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <RequestBtn />
                  <PhoneBtn variant="glass" />
                </div>
              </div>
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold text-white/80">How can we help?</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {needs.map((n) => (
                    <Link
                      key={n.id}
                      to={servicePath}
                      search={{ need: n.id }}
                      hash="request"
                      className="group flex flex-col justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.06] p-4 transition-colors hover:border-white hover:bg-white hover:text-ink md:p-5"
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-semibold leading-snug">{n.label}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 group-hover:text-brand" />
                      </span>
                      <span className="text-sm text-white/60 group-hover:text-text">{n.short}</span>
                    </Link>
                  ))}
                </div>
                <p className="mt-4 text-sm text-white/60">
                  Accounting or general question?{" "}
                  <Link
                    to="/contact"
                    hash="inquiry"
                    className="font-semibold text-white hover:text-sky"
                  >
                    {contact.title}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact section                                                     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Experience rows (Experience page)                                   */
function ExpMedia({ k, className }: { k: number; className?: string }) {
  const ph = expPhotos[k];
  return (
    <div className={cn("relative isolate overflow-hidden bg-ink", className)}>
      {ph ? (
        <img
          src={ph.src}
          alt={experience.projects[k]?.name ?? ""}
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-brand to-ink" />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
      <p className="t-figure absolute bottom-5 left-5 right-5 text-[clamp(1.75rem,2.4vw,2.375rem)] text-white">
        {figures[k]}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function ExperienceRows() {
  return (
    <div className="space-y-5">
      {experience.projects.map((p, k) => {
        const ph = expPhotos[k];
        const flip = k % 2 === 1;
        return (
          <Reveal key={p.name}>
            <article
              id={`project-${k + 1}`}
              className="group card grid scroll-mt-36 overflow-hidden lg:grid-cols-2"
            >
              <ExpMedia
                k={k}
                className={cn("min-h-[16rem] lg:min-h-[22rem]", flip && "lg:order-2")}
              />
              <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                <p className="eyebrow">{experience.label}</p>
                <h2 className="t-section mt-4 text-[clamp(1.5rem,2.2vw,2rem)]">{p.name}</h2>
                <p className="mt-5 text-[1.0625rem] leading-relaxed text-text">{p.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {ph ? (
                    <Btn to="/portfolio/$project" params={{ project: ph.slug }} variant="outline">
                      <Images className="h-4 w-4" />
                      {portfolio.label}
                    </Btn>
                  ) : (
                    <ContactBtn variant="outline" />
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
