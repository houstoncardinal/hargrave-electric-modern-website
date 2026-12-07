import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Calculator,
  Camera,
  ChevronRight,
  MapPin,
  MessageSquare,
  Phone,
  Printer,
  Wrench,
} from "lucide-react";
import { banners, company, contact, financial, home } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { Testimonial } from "@/components/site/Page";
import { Affiliations } from "@/components/site/Chrome";
import { InquiryForm } from "@/components/site/InquiryForm";
import { StatsBar } from "@/components/site/Sections";
import { cn } from "@/lib/utils";

type Search = { type?: string | undefined };

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    type:
      typeof s["type"] === "string" &&
      (contact.inquiryTypes as readonly string[]).includes(s["type"])
        ? s["type"]
        : undefined,
  }),
  head: () =>
    pageHead(
      contact.title,
      `${company.name} ${company.street} ${company.cityLine} Phone: ${company.phone} Fax: ${company.fax}`,
    ),
  component: Contact,
});

/** Each inquiry type with its icon and a line quoted from the site about that side of the business. */
const types: Record<string, { icon: ReactNode; line: string }> = {
  General: {
    icon: <MessageSquare className="h-5 w-5" />,
    line: (home.body[0] ?? "").split(/(?<=\.)\s+/)[0] ?? "",
  },
  Accounting: {
    icon: <Calculator className="h-5 w-5" />,
    line: "We are able to bond projects up to $10 Million Dollars in size.",
  },
  "Service and Repair": {
    icon: <Wrench className="h-5 w-5" />,
    line: "Electrical Service, Construction & Maintenance",
  },
};

function Contact() {
  const { type } = Route.useSearch();
  const active = type ?? contact.inquiryDefault;

  const quick =
    "glass group flex items-center gap-4 rounded-xl p-4 transition-colors hover:bg-white/15 md:p-5";

  return (
    <>
      {/* Header */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <img
          aria-hidden
          src={banners.contact.src}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover animate-kenburns"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/45" />
        <div className="shell pb-10 pt-8 md:pb-12 md:pt-12 lg:pt-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {contact.label}
              </li>
            </ol>
          </nav>
          <div className="mt-6">
            <div>
              <h1 className="t-page text-white">{contact.title}</h1>
              <p className="mt-4 text-lg text-white/80">{company.name}</p>
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              <a href={company.phoneHref} className={quick}>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-signal text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-white/60">Phone:</span>
                  <span className="t-figure block text-[1.375rem] text-white">{company.phone}</span>
                </span>
              </a>
              <div className={cn(quick, "hover:bg-transparent")}>
                <Printer className="h-5 w-5 shrink-0 text-sky" />
                <span className="min-w-0">
                  <span className="block text-xs text-white/60">Fax:</span>
                  <span className="block font-semibold">{company.fax}</span>
                </span>
              </div>
              <a href={company.mapUrl} target="_blank" rel="noreferrer" className={quick}>
                <MapPin className="h-5 w-5 shrink-0 text-sky" />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{company.street}</span>
                  <span className="block truncate text-xs text-white/60">{company.cityLine}</span>
                </span>
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/50 group-hover:text-white" />
              </a>
            </div>
          </div>
          <p className="mt-8 flex items-center gap-2 border-t border-white/15 pt-4 text-sm text-white/60">
            <Camera className="h-4 w-4" />
            {banners.contact.caption}
          </p>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="scroll-mt-20 bg-surface">
        <div className="shell section-y grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <div className="card overflow-hidden">
              <div aria-hidden className="brand-stripe h-1" />
              <div className="p-6 md:p-10">
                <h2 className="t-section text-[clamp(1.5rem,2.4vw,2.125rem)]">
                  {contact.inquiryLabel}
                </h2>
                <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
                  {contact.inquiryTypes.map((t) => {
                    const on = t === active;
                    return (
                      <Link
                        key={t}
                        to="/contact"
                        search={{ type: t }}
                        hash="inquiry"
                        replace
                        resetScroll={false}
                        aria-current={on ? "true" : undefined}
                        className={cn(
                          "group flex flex-col rounded-xl border-2 p-3 text-left transition-colors sm:p-4 md:p-5",
                          on
                            ? "border-brand bg-brand-soft"
                            : "border-border bg-white hover:border-brand/40",
                        )}
                      >
                        <span className="flex items-center justify-between">
                          <span
                            className={cn(
                              "inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
                              on ? "bg-brand text-white" : "bg-surface text-brand",
                            )}
                          >
                            {types[t]?.icon}
                          </span>
                          <span
                            className={cn(
                              "hidden h-5 w-5 rounded-full border-2 transition-colors sm:block",
                              on
                                ? "border-brand bg-brand shadow-[inset_0_0_0_3px_white]"
                                : "border-input",
                            )}
                          />
                        </span>
                        <span className="t-title mt-3 text-[0.875rem] leading-snug sm:mt-4 sm:text-[1.0625rem]">
                          {t}
                        </span>
                        <span className="mt-1.5 hidden text-sm leading-snug text-text sm:block">
                          {types[t]?.line}
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-8 border-t pt-8">
                  <InquiryForm initialType={active} hideType />
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="card overflow-hidden">
              <div className="aspect-[4/3] bg-surface-2">
                <iframe
                  title={`${company.street}, ${company.cityLine}`}
                  src={company.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
              <a
                href={company.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3 p-5 hover:bg-surface"
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink group-hover:text-brand">
                    {company.name}
                  </span>
                  <span className="block text-sm text-text">
                    {company.street}, {company.cityLine}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-brand" />
              </a>
            </div>
            <a
              href={company.phoneHref}
              className="group block rounded-xl bg-brand p-6 text-white transition-colors hover:bg-brand-dark"
            >
              <span className="flex items-center gap-2 text-sm text-white/75">
                <Phone className="h-4 w-4" /> Phone:
              </span>
              <span className="t-figure mt-2 block text-[1.875rem] text-white">
                {company.phone}
              </span>
              <span className="mt-2 block text-sm text-white/70">Fax: {company.fax}</span>
            </a>
            <div className="card p-5">
              <Link
                to="/about/financial-ability"
                hash="insurance"
                className="flex items-center justify-between text-sm font-semibold text-ink hover:text-brand"
              >
                {financial.insurance.heading}
                <ArrowUpRight className="h-4 w-4 text-brand" />
              </Link>
              <ul className="mt-3 space-y-2 text-sm">
                {financial.insurance.lines.map((l) => {
                  const m = l.match(/^(\$[\d,]+)\s(.*)$/);
                  return (
                    <li key={l} className="flex items-baseline gap-3">
                      <span className="t-figure w-24 shrink-0 text-base text-ink">{m?.[1]}</span>
                      <span className="text-text">{m?.[2] ?? l}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t pt-4">
                <Affiliations size={36} className="justify-between" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <StatsBar />
      <Testimonial className="bg-white" />
    </>
  );
}
