import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { company } from "@/lib/content";
import { positioning, program, servicePath } from "@/lib/service";
import { pageHead } from "@/lib/seo";
import { RequestBtn, Testimonial } from "@/components/site/Page";
import { buttonClass } from "@/components/site/button";
import {
  Comparison,
  Faq,
  Industries,
  LeadSection,
  MaintenanceProgram,
  Partnership,
  ServiceHeader,
} from "@/components/site/Service";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/electrical-maintenance-program")({
  head: () =>
    pageHead(
      "Electrical Maintenance Program for Plants & Facilities",
      `${program.intro} ${positioning.summary}`,
    ),
  component: ProgramPage,
});

function ProgramPage() {
  return (
    <>
      <ServiceHeader
        crumbs={[{ label: "Service", to: servicePath }, { label: program.label }]}
        tag="Service Department"
        title={program.label}
        lead={program.intro}
        photo="/images/projects/k-solv-chemicals/1.webp"
        actions={
          <>
            <RequestBtn need="maintenance" className="h-13 px-7">
              {program.cta}
            </RequestBtn>
            <a href={company.phoneHref} className={cn(buttonClass.glass, "h-13 px-6")}>
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
          </>
        }
      />
      <Comparison />
      <MaintenanceProgram detailed id="how-it-works" />
      <Partnership />
      <Industries />
      <Faq />
      <LeadSection initialNeed="maintenance" hideType />
      <Testimonial className="bg-white" />
    </>
  );
}
