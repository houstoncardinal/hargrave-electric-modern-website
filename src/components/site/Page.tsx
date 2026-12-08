import { Link, type LinkProps } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Camera, ChevronRight, Phone, Quote } from "lucide-react";
import { servicePath } from "@/lib/service";
import { allProjects, company, contact, portfolio, team, type Member } from "@/lib/content";
import { cn } from "@/lib/utils";
import { buttonClass } from "./button";
import { Reveal } from "./Motion";

type Variant = keyof typeof buttonClass;

/** Router link rendered as a button. */
export function Btn({
  children,
  variant = "primary",
  className,
  ...props
}: LinkProps & { children: ReactNode; variant?: Variant; className?: string }) {
  return (
    <Link {...props} className={cn(buttonClass[variant], className)}>
      {children}
    </Link>
  );
}

/** Phone number as a button. */
export function PhoneBtn({
  variant = "outline",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <a href={company.phoneHref} className={cn(buttonClass[variant], className)}>
      <Phone className="h-4 w-4" />
      <span className="">{company.phone}</span>
    </a>
  );
}

/** "Reach Out to Us": a link to the Contact page form, optionally with the inquiry type chosen. */
export function ContactBtn({
  variant = "accent",
  className,
  type,
  children,
}: {
  variant?: Variant;
  className?: string;
  type?: string;
  children?: ReactNode;
}) {
  return (
    <Link
      to="/contact"
      search={type ? { type } : {}}
      hash="inquiry"
      className={cn(buttonClass[variant], className)}
    >
      {children ?? contact.title}
    </Link>
  );
}

/** "Request Service": the Service Department form, optionally with the need chosen. */
export function RequestBtn({
  need,
  variant = "accent",
  className,
  children,
}: {
  need?: string;
  variant?: Variant;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Link
      to={servicePath}
      search={need ? { need } : {}}
      hash="request"
      className={cn(buttonClass[variant], className)}
    >
      {children ?? "Request Service"}
    </Link>
  );
}

/**
 * Link to a team member: their own bio page, or — for a member without a bio — the Contact page
 * (the original site's card offered "contact").
 */
export function MemberLink({
  m,
  className,
  children,
  ...rest
}: {
  m: Pick<Member, "slug" | "sections">;
  className?: string;
  children: ReactNode;
  "aria-current"?: "page" | undefined;
}) {
  return m.sections ? (
    <Link
      to="/great-people-do-great-work/$member"
      params={{ member: m.slug }}
      className={className}
      {...rest}
    >
      {children}
    </Link>
  ) : (
    <Link to="/contact" className={className} {...rest}>
      {children}
    </Link>
  );
}

/** Section label, title, intro and an optional action. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  action,
  dark,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string | undefined;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12",
        className,
      )}
    >
      <div className="max-w-3xl">
        <p className={cn("eyebrow", dark && "text-sky")}>{eyebrow}</p>
        <h2 className={cn("t-section mt-4", dark && "text-white")}>{title}</h2>
        {intro && (
          <p className={cn("mt-4 max-w-2xl text-lg", dark ? "text-white/70" : "text-text")}>
            {intro}
          </p>
        )}
      </div>
      {action && <div className="flex shrink-0 flex-wrap gap-3">{action}</div>}
    </Reveal>
  );
}

/**
 * Inner-page banner: the page's original photo full-bleed under the transparent header, with
 * breadcrumb, title, intro, actions and the original caption.
 */
export function PageBanner({
  label,
  title,
  intro,
  photo,
  backdrop,
  actions,
  aside,
}: {
  label: string;
  title: string;
  intro?: string | undefined;
  photo?: { src: string; caption: string } | undefined;
  backdrop?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        {photo ? (
          <img
            src={photo.src}
            alt=""
            fetchPriority="high"
            className="duotone h-full w-full object-cover animate-kenburns"
          />
        ) : (
          backdrop
        )}
        {photo && <div className="absolute inset-0 bg-brand/85 mix-blend-multiply" />}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
      </div>
      <div aria-hidden className="brand-stripe absolute inset-x-0 bottom-0 h-1" />

      <div className="shell pb-10 pt-8 md:pb-14 md:pt-12 lg:pb-16 lg:pt-16">
        <nav aria-label="Breadcrumb" className="animate-rise">
          <ol className="flex items-center gap-1.5 text-sm text-white/70">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-white">
              {label}
            </li>
          </ol>
        </nav>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-white/85 animate-rise">{label}</p>
            <h1 className="t-page mt-5 text-white">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block animate-line">{title}</span>
              </span>
            </h1>
            {intro && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80 animate-rise [animation-delay:150ms]">
                {intro}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3 animate-rise [animation-delay:250ms]">
              {actions ?? (
                <>
                  <RequestBtn />
                  <PhoneBtn variant="glass" />
                </>
              )}
            </div>
          </div>
          {aside && (
            <div className="animate-rise [animation-delay:300ms] lg:col-span-4">{aside}</div>
          )}
        </div>
        {photo && (
          <p className="mt-10 flex items-center gap-2 text-sm text-white/60 md:mt-12">
            <Camera className="h-4 w-4" />
            {photo.caption}
          </p>
        )}
      </div>
    </section>
  );
}

/** Sticky in-page navigation with scroll-spy. */
export function JumpNav({
  items,
  label,
  cta,
}: {
  items: { id: string; label: string }[];
  label: string;
  /** Replaces the default "Reach Out to Us" button. */
  cta?: ReactNode;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav
      aria-label={label}
      className="sticky top-[var(--header-h)] z-30 border-b bg-white/95 shadow-[0_8px_24px_-18px_rgb(10_34_64/0.4)] backdrop-blur-xl"
    >
      <div className="shell flex items-center justify-between gap-6">
        <div className="flex min-w-0 gap-2 overflow-x-auto py-2.5 [scrollbar-width:none]">
          {items.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={cn(
                "inline-flex h-9 shrink-0 items-center rounded-lg px-3.5 text-sm font-semibold transition-colors",
                active === i.id ? "bg-ink text-white" : "text-text hover:bg-surface hover:text-ink",
              )}
            >
              {i.label}
            </a>
          ))}
        </div>
        {cta ?? <RequestBtn className="hidden h-9 px-4 text-sm shadow-none md:inline-flex" />}
      </div>
    </nav>
  );
}

/** The original testimonial as a compact blue band, attributed to the team it thanks. */
export function Testimonial({ className }: { className?: string }) {
  return (
    <section className={cn("bg-surface", className)}>
      <div className="shell py-12 md:py-16">
        <Reveal>
          <figure className="relative isolate grid gap-8 overflow-hidden rounded-2xl bg-brand px-6 py-8 text-white sm:px-10 md:py-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12">
            <img
              aria-hidden
              src="/images/projects/city-center-5/1.webp"
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.12] mix-blend-luminosity"
            />
            <blockquote className="flex gap-4 lg:col-span-8 md:gap-6">
              <Quote
                aria-hidden
                className="h-8 w-8 shrink-0 fill-white/20 text-white/50 md:h-10 md:w-10"
              />
              <p className="wide text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.22] text-white">
                “{company.testimonial}”
              </p>
            </blockquote>
            <figcaption className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Link
                to="/great-people-do-great-work"
                className="group inline-flex items-center gap-3 rounded-xl bg-white/10 py-2 pl-2 pr-4 transition-colors hover:bg-white/20"
              >
                <span className="flex -space-x-2.5">
                  {team.members.map((m) => (
                    <img
                      key={m.slug}
                      src={m.img}
                      alt=""
                      loading="lazy"
                      className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-brand"
                    />
                  ))}
                </span>
                <span className="text-sm">
                  <span className="block font-semibold">{team.title}</span>
                  <span className="block text-white/70">{team.subtitle}</span>
                </span>
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white/90"
              >
                <span className="t-figure text-base text-brand">{allProjects.length}</span>
                {portfolio.label}
                <ArrowUpRight className="h-4 w-4 text-brand" />
              </Link>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
