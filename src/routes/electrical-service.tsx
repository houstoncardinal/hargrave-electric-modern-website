import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { company } from "@/lib/content";
import { needIds, positioning, program, programPath, services } from "@/lib/service";
import { pageHead } from "@/lib/seo";
import { JumpNav, RequestBtn, Testimonial } from "@/components/site/Page";
import { buttonClass } from "@/components/site/button";
import {
  ClientStrip,
  Industries,
  LeadSection,
  MaintenanceProgram,
  Partnership,
  Reasons,
  ServiceHeader,
  ServiceLines,
  ServiceTeam,
} from "@/components/site/Service";
import { cn } from "@/lib/utils";

type Search = { need?: string | undefined };

export const Route = createFileRoute("/electrical-service")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    need: typeof s["need"] === "string" && needIds.includes(s["need"]) ? s["need"] : undefined,
  }),
  head: () =>
    pageHead(
      "Commercial & Industrial Electrical Service in Houston",
      `${positioning.summary} Troubleshooting, repair, planned maintenance programs and equipment upgrades for plants and facilities.`,
    ),
  component: ServicePage,
});

const jump = [
  { id: "services", label: "Services" },
  { id: "partnership", label: "How we work" },
  { id: "maintenance", label: "Maintenance program" },
  { id: "industries", label: "Industries" },
  { id: "why", label: "Why Hargrave" },
  { id: "request", label: "Request service" },
];

const chip =
  "inline-flex rounded-md border border-white/20 bg-white/5 px-3 py-1.5 text-sm font-medium text-white/85 transition-colors hover:border-white hover:bg-white hover:text-ink";

function ServicePage() {
  const { need } = Route.useSearch();
  return (
    <>
      <ServiceHeader
        crumbs={[{ label: "Service" }]}
        tag="Service Department"
        title="Commercial & industrial electrical service"
        lead={positioning.lead}
        photo="/images/projects/newpark-blending/6.webp"
        actions={
          <>
            <RequestBtn className="h-13 px-7" />
            <a href={company.phoneHref} className={cn(buttonClass.glass, "h-13 px-6")}>
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
          </>
        }
      >
        <ul className="mt-9 flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={chip}>
                {s.title}
              </a>
            </li>
          ))}
          <li>
            <Link to={programPath} className={chip}>
              {program.label}
            </Link>
          </li>
        </ul>
      </ServiceHeader>

      <JumpNav
        label="Service"
        items={jump}
        cta={<RequestBtn className="hidden h-9 px-4 text-sm shadow-none md:inline-flex" />}
      />
      <ClientStrip />
      <ServiceLines detailed id="services" />
      <Partnership id="partnership" />
      <MaintenanceProgram detailed id="maintenance" />
      <Industries id="industries" />
      <Reasons id="why" />
      <ServiceTeam />
      <LeadSection initialNeed={need} hideType />
      <Testimonial className="bg-white" />
    </>
  );
}
