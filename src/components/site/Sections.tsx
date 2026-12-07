import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Camera,
  Building2,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  Images,
  Landmark,
  MapPin,
  MessageSquare,
  Phone,
  Printer,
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
  projectBySlug,
  team,
  thumb,
  type Project,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import { openContact } from "@/lib/ui";
import { Btn, ContactBtn, MemberLink, PhoneBtn, SectionHead } from "./Page";
import { CountUp, Reveal } from "./Motion";
import { Affiliations } from "./Chrome";
import { InquiryForm } from "./InquiryForm";

const groupOf = (slug: string) =>
  portfolio.groups.find((g) => g.projects.some((p) => p.slug === slug))?.heading ?? "";

const inquiryIcons: Record<string, ReactNode> = {
  General: <MessageSquare className="h-4 w-4" />,
  Accounting: <Calculator className="h-4 w-4" />,
  "Service and Repair": <Wrench className="h-4 w-4" />,
};

/** The three sentences of the home statement, kept verbatim. */
const sentences = (home.body[0] ?? "").split(/(?<=\.)\s+/);
const president = team.members[0];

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
const heroProject = projectBySlug("astoria-condominium");
const heroPhoto = banners.portfolio;

export function HomeHero() {
  const split = home.title.indexOf(" & ");
  const lines = [home.title.slice(0, split), home.title.slice(split + 1)];
  const group = heroProject ? groupOf(heroProject.slug) : "";
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Duotone photograph in the logo blue */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={heroPhoto.src}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-[65%_35%] grayscale contrast-[1.2] brightness-110 animate-kenburns"
        />
        <div className="absolute inset-0 bg-brand/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/0 max-lg:via-ink/85 max-lg:to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/40" />
        <div className="absolute inset-y-0 left-0 w-1/2 bg-[radial-gradient(60%_60%_at_20%_40%,rgb(0_85_165/0.35),transparent)]" />
      </div>

      <div className="shell relative flex flex-col justify-center pb-10 pt-14 md:pt-20 lg:min-h-[min(calc(100svh-var(--header-full)-5.5rem),40rem)] lg:pb-16">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-sm font-semibold text-white/85 animate-rise">
            <span aria-hidden className="brand-stripe h-1 w-10 rounded-full" />
            {home.banner}
          </p>
          <h1 className="t-hero mt-6 text-[clamp(2.75rem,6.2vw,5.75rem)] leading-[0.98] text-white">
            {lines.map((l, k) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <span
                  className="block animate-line"
                  style={{ animationDelay: `${100 + k * 120}ms` }}
                >
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 animate-rise [animation-delay:300ms] md:text-[1.375rem] md:leading-relaxed">
            {sentences[0]}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3 animate-rise [animation-delay:400ms]">
            <ContactBtn className="h-14 px-8 text-base" />
            <Btn to="/about/experience" variant="onBlue" className="h-14 px-7 text-base">
              {home.cta}
            </Btn>
          </div>
        </div>

        {/* Project credit */}
        {heroProject && (
          <Link
            to="/portfolio/$project"
            params={{ project: heroProject.slug }}
            className="glass group absolute bottom-10 right-5 hidden items-center gap-3 rounded-xl py-2.5 pl-2.5 pr-4 transition-colors hover:bg-white/15 md:right-8 lg:bottom-16 lg:flex"
          >
            <img
              src={thumb(heroProject.images[0] ?? "")}
              alt=""
              className="h-11 w-14 rounded-md object-cover"
            />
            <span className="leading-tight">
              <span className="flex items-center gap-1.5 text-[0.6875rem] text-white/60">
                <Camera className="h-3 w-3" />
                {group}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-white">
                {heroProject.name}
              </span>
            </span>
            <ArrowUpRight className="ml-1 h-4 w-4 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </Link>
        )}
      </div>

      {/* Inquiry bar */}
      <div className="shell">
        <div className="relative grid overflow-hidden rounded-t-2xl bg-white text-ink lg:grid-cols-[auto_1fr_auto]">
          <div aria-hidden className="brand-stripe absolute inset-x-0 top-0 h-1" />
          <p className="flex items-center px-5 pb-1 pt-5 text-sm font-semibold text-ink lg:border-r lg:px-7 lg:py-0">
            {contact.inquiryLabel}
          </p>
          <div className="grid grid-cols-3">
            {contact.inquiryTypes.map((t, k) => (
              <Link
                key={t}
                to="/contact"
                search={{ type: t }}
                hash="inquiry"
                className={cn(
                  "group flex items-center gap-3 px-3 py-4 text-sm font-semibold transition-colors hover:bg-surface sm:px-5 lg:px-6 lg:py-6",
                  k > 0 && "border-l",
                )}
              >
                <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white sm:inline-flex lg:hidden xl:inline-flex">
                  {inquiryIcons[t]}
                </span>
                <span className="min-w-0 flex-1 leading-snug">{t}</span>
                <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand md:block lg:hidden xl:block" />
              </Link>
            ))}
          </div>
          <a
            href={company.phoneHref}
            className="group hidden items-center gap-3 border-t bg-surface px-5 py-4 transition-colors hover:bg-brand-soft sm:flex lg:border-l lg:border-t-0 lg:px-7"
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
const points = [
  "design-build electrical contracting firm",
  "family-owned business",
  "turnkey electrical installations",
  "on time and on budget",
];

export function About() {
  return (
    <section className="bg-white">
      <div className="shell section-y grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Collage */}
        <Reveal className="relative lg:col-span-6">
          <div className="grid aspect-[4/3] grid-cols-6 grid-rows-6 gap-2 sm:aspect-square sm:gap-3">
            <img
              src={banners.portfolio.src}
              alt={banners.portfolio.caption}
              loading="lazy"
              className="col-span-4 row-span-6 h-full w-full rounded-2xl object-cover"
            />
            <img
              src="/images/projects/newpark-corporate-office/1.webp"
              alt=""
              loading="lazy"
              className="col-span-2 row-span-3 h-full w-full rounded-2xl object-cover"
            />
            <img
              src="/images/projects/mercedes-benz-greenspoint/1.webp"
              alt=""
              loading="lazy"
              className="col-span-2 row-span-3 h-full w-full rounded-2xl object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 rounded-2xl bg-ink p-5 text-white shadow-float md:left-8 md:p-7">
            <CountUp
              value="25 Years"
              className="t-figure block text-[1.875rem] text-white md:text-[2.5rem]"
            />
            <p className="mt-2 max-w-[13rem] text-sm text-white/70">{home.banner}</p>
          </div>
        </Reveal>

        {/* Statement */}
        <Reveal delay={100} className="lg:col-span-6">
          <p className="eyebrow">{company.name}</p>
          <h2 className="t-section mt-4">{sentences[0]}</h2>
          <p className="mt-6 text-lg leading-relaxed text-text">{sentences[1]}</p>
          <ul className="mt-8 grid border-t sm:grid-cols-2 sm:gap-x-8">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-center gap-3 border-b py-3.5 text-[0.9375rem] font-semibold text-ink"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                <span className="first-letter:uppercase">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center justify-between gap-6 border-t pt-7">
            {president && (
              <MemberLink m={president} className="group flex items-center gap-4">
                <img
                  src={president.img}
                  alt={president.name}
                  loading="lazy"
                  className="h-14 w-14 rounded-full object-cover object-top ring-4 ring-brand-soft"
                />
                <span>
                  <span className="block font-semibold text-ink group-hover:text-brand">
                    {president.name}
                  </span>
                  <span className="block text-sm text-muted-foreground">{president.role}</span>
                </span>
              </MemberLink>
            )}
            <Btn to="/about/experience" variant="dark">
              {home.cta}
            </Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why Hargrave — the promise "On time, on budget, & always reliable." */
/* split into its three parts, each backed by evidence quoted from the */
/* site and linked to where it comes from.                             */
/* ------------------------------------------------------------------ */
type Proof = { quote: string; source: string } & (
  | { kind: "project"; hash: string }
  | { kind: "member"; slug: string }
  | { kind: "page"; to: "/about/financial-ability" | "/" }
);

const promises: { title: string; proofs: Proof[] }[] = [
  {
    title: "On time",
    proofs: [
      {
        kind: "project",
        hash: "project-3",
        quote: "completed in record time to accommodate the Super Bowl XXXVIII",
        source: experience.projects[2]?.name ?? "",
      },
      {
        kind: "project",
        hash: "project-1",
        quote: "fast track utilizing design-build delivery",
        source: experience.projects[0]?.name ?? "",
      },
    ],
  },
  {
    title: "on budget",
    proofs: [
      {
        kind: "page",
        to: "/",
        quote: "providing the customer with a final product that is on time and on budget",
        source: company.name,
      },
      {
        kind: "member",
        slug: team.members[1]?.slug ?? "",
        quote: "purchasing required materials for our day to day operations",
        source: `${team.members[1]?.name ?? ""}, ${team.members[1]?.role ?? ""}`,
      },
    ],
  },
  {
    title: "always reliable",
    proofs: [
      {
        kind: "page",
        to: "/about/financial-ability",
        quote: "We are able to bond projects up to $10 Million Dollars in size.",
        source: financial.label,
      },
      {
        kind: "page",
        to: "/about/financial-ability",
        quote: "We have maintained great working relationships with many financial institutions",
        source: financial.title,
      },
    ],
  },
];

function ProofLink({
  p,
  className,
  children,
}: {
  p: Proof;
  className: string;
  children: ReactNode;
}) {
  if (p.kind === "project")
    return (
      <Link to="/about/experience" hash={p.hash} className={className}>
        {children}
      </Link>
    );
  if (p.kind === "member")
    return (
      <Link
        to="/great-people-do-great-work/$member"
        params={{ member: p.slug }}
        className={className}
      >
        {children}
      </Link>
    );
  return (
    <Link to={p.to} className={className}>
      {children}
    </Link>
  );
}

export function WhyHargrave() {
  return (
    <section className="border-y bg-white">
      <div className="shell py-12 md:py-16">
        <h2 className="sr-only">{home.title}</h2>
        <div className="grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-3">
          {promises.map((pr, k) => (
            <Reveal key={pr.title} delay={k * 80} className="bg-white">
              <div className="flex h-full flex-col p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="t-section text-[clamp(1.75rem,2.6vw,2.375rem)] first-letter:uppercase">
                    {pr.title}
                  </h3>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-signal" />
                </div>
                <ul className="mt-6 space-y-4 border-t pt-6">
                  {pr.proofs.map((p) => (
                    <li key={p.quote}>
                      <ProofLink p={p} className="group block">
                        <span className="block leading-snug text-ink group-hover:text-brand">
                          “{p.quote}”
                        </span>
                        <span className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                          {p.source}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                        </span>
                      </ProofLink>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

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
                  <ContactBtn type="Service and Repair">
                    <Wrench className="h-4 w-4" />
                    Service and Repair
                  </ContactBtn>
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

export function ExperienceCards() {
  return (
    <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-4">
      {experience.projects.map((p, k) => (
        <Reveal key={p.name} delay={k * 70} className="w-[78vw] shrink-0 snap-start sm:w-auto">
          <Link
            to="/about/experience"
            hash={`project-${k + 1}`}
            className="group card flex h-full flex-col overflow-hidden transition-shadow hover:shadow-float"
          >
            <ExpMedia k={k} className="h-48" />
            <span className="flex flex-1 flex-col p-5 md:p-6">
              <span className="t-title text-[1.0625rem] text-ink group-hover:text-brand">
                {p.name}
              </span>
              <span className="mt-3 line-clamp-4 text-sm leading-relaxed text-text">{p.text}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand">
                {experience.label}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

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

const partners = [
  {
    id: "surety",
    icon: <ShieldCheck className="h-5 w-5" />,
    heading: financial.surety.heading,
    name: financial.surety.name,
  },
  {
    id: "agency",
    icon: <Building2 className="h-5 w-5" />,
    heading: financial.agency.heading,
    name: financial.agency.name,
  },
  ...financial.banks.items.map((b) => ({
    id: "banks",
    icon: <Landmark className="h-5 w-5" />,
    heading: financial.banks.heading,
    name: b.name,
  })),
];

export function FinancialSplit() {
  return (
    <section className="bg-surface">
      <div className="shell section-y grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="relative isolate flex h-full min-h-[18rem] flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 text-white md:min-h-[26rem] md:p-9">
            <img
              src="/images/projects/superior-energy/1.webp"
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
            <CountUp
              value="$10 Million"
              className="t-figure block whitespace-nowrap text-[clamp(2.5rem,4.4vw,4rem)] text-white"
            />
            <p className="mt-3 max-w-sm text-white/80">
              We are able to bond projects up to $10 Million Dollars in size.
            </p>
            <p className="mt-6 flex flex-wrap items-center gap-x-2 border-t border-white/15 pt-5 text-sm text-white/70">
              <span className="font-semibold text-white">{financial.surety.heading}</span>
              {financial.surety.name}
            </p>
          </div>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7">
          <p className="eyebrow">{financial.label}</p>
          <h2 className="t-section mt-4">{financial.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-text">{financial.body}</p>
          <InsuranceCards className="mt-8" />
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
            {partners.map((p) => (
              <li key={p.name}>
                <Link
                  to="/about/financial-ability"
                  hash={p.id}
                  className="group block h-full rounded-xl border bg-white p-4 transition-colors hover:border-brand/40"
                >
                  <span>
                    <span className="block text-xs text-muted-foreground">{p.heading}</span>
                    <span className="mt-0.5 block text-sm font-semibold leading-snug text-ink group-hover:text-brand">
                      {p.name}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn to="/about/financial-ability">{financial.label}</Btn>
            <ContactBtn variant="outline" type="Accounting">
              <Calculator className="h-4 w-4" />
              Accounting
            </ContactBtn>
          </div>
        </Reveal>
      </div>
    </section>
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
          <div className="relative overflow-hidden rounded-2xl bg-ink text-white">
            <div aria-hidden className="brand-stripe h-1" />
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
              <div className="lg:col-span-5">
                <p className="eyebrow text-sky">{contact.label}</p>
                <h2 className="t-section mt-3 text-white">{contact.title}</h2>
                <a
                  href={company.phoneHref}
                  className="t-figure mt-5 inline-flex items-center gap-3 text-[clamp(1.5rem,2.4vw,2rem)] text-white hover:text-sky"
                >
                  <Phone className="h-6 w-6 text-signal" />
                  {company.phone}
                </a>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/65">
                  <span>Fax: {company.fax}</span>
                  <a
                    href={company.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    {company.street}, {company.cityLine}
                  </a>
                </p>
              </div>
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold text-white/80">{contact.inquiryLabel}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {contact.inquiryTypes.map((t) => (
                    <Link
                      key={t}
                      to="/contact"
                      search={{ type: t }}
                      hash="inquiry"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-4 text-[0.9375rem] font-semibold transition-colors hover:border-white hover:bg-white hover:text-ink sm:flex-col sm:items-start sm:py-5"
                    >
                      <span className="text-sky group-hover:text-brand">{inquiryIcons[t]}</span>
                      <span className="flex-1 sm:flex-none">{t}</span>
                      <ArrowUpRight className="h-4 w-4 text-white/50 group-hover:text-brand sm:hidden" />
                    </Link>
                  ))}
                </div>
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
export function ContactSection({
  heading = true,
  initialType,
}: {
  heading?: boolean;
  initialType?: string | undefined;
}) {
  const row = "flex items-start gap-4 border-t border-white/10 py-5";
  const ico =
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky";
  return (
    <section id="inquiry" className="scroll-mt-20 bg-white">
      <div className="shell section-y grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col rounded-2xl bg-ink p-7 text-white md:p-9">
            <p className="eyebrow text-sky">{contact.label}</p>
            {heading && <h2 className="t-section mt-4 text-white">{contact.title}</h2>}
            <div className="mt-7">
              <a href={company.phoneHref} className={cn(row, "group")}>
                <span className={ico}>
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-white/60">Phone:</span>
                  <span className="t-figure mt-1 block text-[1.75rem] text-white group-hover:text-sky">
                    {company.phone}
                  </span>
                </span>
              </a>
              <div className={row}>
                <span className={ico}>
                  <Printer className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-white/60">Fax:</span>
                  <span className="mt-1 block font-semibold">{company.fax}</span>
                </span>
              </div>
              <a
                href={company.mapUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(row, "group")}
              >
                <span className={ico}>
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold group-hover:text-sky">{company.street}</span>
                  <span className="block text-white/70">{company.cityLine}</span>
                </span>
              </a>
            </div>
            <div className="mt-2 min-h-[12rem] flex-1 overflow-hidden rounded-xl bg-navy-2">
              <iframe
                title={`${company.street}, ${company.cityLine}`}
                src={company.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[12rem] w-full"
              />
            </div>
          </div>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-7">
          <div className="card h-full p-6 md:p-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b pb-6">
              <div>
                <p className="t-title text-[1.375rem]">{contact.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{company.name}</p>
              </div>
              <Affiliations size={34} />
            </div>
            <InquiryForm initialType={initialType} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Experience rows (Experience page)                                   */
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
