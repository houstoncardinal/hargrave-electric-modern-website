import { createFileRoute } from "@tanstack/react-router";
import { positioning } from "@/lib/service";
import { pageHead } from "@/lib/seo";
import { Testimonial } from "@/components/site/Page";
import { PortfolioBento } from "@/components/site/Sections";
import {
  ClientStrip,
  Industries,
  LeadSection,
  MaintenanceProgram,
  Partnership,
  Reasons,
  ServiceHero,
  ServiceLines,
  ServiceTeam,
} from "@/components/site/Service";

export const Route = createFileRoute("/")({
  head: () => pageHead(positioning.seoTitle, `${positioning.summary} ${positioning.lead}`),
  component: Home,
});

/**
 * Home, built for plant, facility and maintenance managers: the service promise and who we have
 * worked for; what the Service Department does; how we work alongside a maintenance department and
 * who we suit; the maintenance program; the industries we know; why teams choose Hargrave; the
 * proof (portfolio and people); and a qualified request form.
 */
function Home() {
  return (
    <>
      <ServiceHero />
      <ClientStrip />
      <ServiceLines />
      <Partnership />
      <MaintenanceProgram />
      <Industries />
      <Reasons />

      <section className="border-t bg-white">
        <div className="shell section-y">
          <PortfolioBento />
        </div>
      </section>

      <ServiceTeam />
      <Testimonial className="bg-white [&>div]:pt-4 md:[&>div]:pt-6" />
      <LeadSection />
    </>
  );
}
