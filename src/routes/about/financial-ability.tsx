import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Building2, Landmark, Phone, ShieldCheck } from "lucide-react";
import { banners, financial } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { ContactBtn, JumpNav, PageBanner, Testimonial } from "@/components/site/Page";
import { Reveal, CountUp } from "@/components/site/Motion";
import { ContactCta, InsuranceCards } from "@/components/site/Sections";

export const Route = createFileRoute("/about/financial-ability")({
  head: () => pageHead(financial.title, financial.body),
  component: Financial,
});

const PHONE = /^\(?\d{3}\)?[\s-]\d{3}-\d{4}$/;

/** One original address/contact line; phone numbers become tap-to-call links. */
function Line({ children }: { children: string }) {
  if (PHONE.test(children.trim())) {
    return (
      <p>
        <a
          href={`tel:+1${children.replace(/\D/g, "")}`}
          className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-brand-dark"
        >
          <Phone className="h-3.5 w-3.5" />
          {children}
        </a>
      </p>
    );
  }
  return <p>{children}</p>;
}

function OrgCard({
  id,
  icon,
  heading,
  name,
  lines,
}: {
  id?: string | undefined;
  icon: ReactNode;
  heading: string;
  name: string;
  lines: string[];
}) {
  return (
    <Reveal className="h-full">
      <article
        id={id}
        className="card flex h-full scroll-mt-36 flex-col border-t-2 border-t-brand p-6 md:p-7"
      >
        <p className="flex items-center gap-2 text-sm font-semibold text-brand">
          <span className="text-brand/70">{icon}</span>
          {heading}
        </p>
        <h3 className="t-title mt-3">{name}</h3>
        <div className="mt-3 space-y-1 text-[0.9375rem] text-text">
          {lines.map((l) => (
            <Line key={l}>{l}</Line>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function Financial() {
  const { surety, insurance, agency, banks } = financial;
  const jump = [
    { id: "overview", label: financial.title },
    { id: "insurance", label: insurance.heading },
    { id: "surety", label: surety.heading },
    { id: "agency", label: agency.heading },
    { id: "banks", label: banks.heading },
  ];
  return (
    <>
      <PageBanner
        label={financial.label}
        title={financial.title}
        photo={banners.financial}
        aside={
          <div className="glass rounded-2xl p-6">
            <ShieldCheck className="h-6 w-6 text-sky" />
            <CountUp
              value="$10 Million"
              className="t-figure mt-4 block whitespace-nowrap text-[2.5rem] text-white"
            />
            <p className="mt-2 text-sm text-white/75">
              We are able to bond projects up to $10 Million Dollars in size.
            </p>
          </div>
        }
      />
      <JumpNav items={jump} label={financial.title} />

      <section id="overview" className="scroll-mt-36 bg-white">
        <div className="shell section-y grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">{financial.label}</p>
            <p className="t-lead mt-5">{financial.body}</p>
            <div className="mt-8">
              <ContactBtn />
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <div className="relative isolate overflow-hidden rounded-2xl bg-ink p-8 text-white">
              <img
                src="/images/projects/superior-energy/2.webp"
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
              />
              <p className="text-sm font-semibold text-sky">{surety.heading}</p>
              <p className="t-title mt-2 text-white">{surety.name}</p>
              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/15">
                {[agency.name, ...banks.items.map((b) => b.name)].map((n, k) => (
                  <div key={n} className={k === 0 ? "col-span-2 bg-ink/80 p-4" : "bg-ink/80 p-4"}>
                    <p className="text-xs text-white/60">
                      {k === 0 ? agency.heading : banks.heading}
                    </p>
                    <p className="mt-1 text-sm font-semibold">{n}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="insurance" className="scroll-mt-36 bg-surface">
        <div className="shell section-y">
          <Reveal>
            <InsuranceCards />
          </Reveal>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <OrgCard
              id="surety"
              icon={<ShieldCheck className="h-5 w-5" />}
              heading={surety.heading}
              name={surety.name}
              lines={surety.lines}
            />
            <OrgCard
              id="agency"
              icon={<Building2 className="h-5 w-5" />}
              heading={agency.heading}
              name={agency.name}
              lines={agency.lines}
            />
            {banks.items.map((b, k) => (
              <OrgCard
                key={b.name}
                id={k === 0 ? "banks" : undefined}
                icon={<Landmark className="h-5 w-5" />}
                heading={banks.heading}
                name={b.name}
                lines={b.lines}
              />
            ))}
          </div>
        </div>
      </section>

      <Testimonial className="[&>div]:pt-0 md:[&>div]:pt-0" />
      <ContactCta />
    </>
  );
}
