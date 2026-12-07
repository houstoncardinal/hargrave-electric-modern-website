import { createFileRoute } from "@tanstack/react-router";
import { home, team } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { Btn, SectionHead, Testimonial } from "@/components/site/Page";
import {
  About,
  Capabilities,
  ContactSection,
  FinancialSplit,
  HomeHero,
  PortfolioBento,
  TeamCards,
  WhyHargrave,
} from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => pageHead(home.title, home.body[0] ?? ""),
  component: Home,
});

/**
 * Home, in reading order: who we are (About), why choose us (the three promises), what we do and
 * offer (scope), the proof (portfolio), our financial strength, the team, and how to reach us.
 */
function Home() {
  return (
    <>
      <HomeHero />
      <About />
      <WhyHargrave />
      <Capabilities />

      <section className="bg-white">
        <div className="shell section-y">
          <PortfolioBento />
        </div>
      </section>

      <FinancialSplit />

      <section className="bg-white">
        <div className="shell pt-14 md:pt-20">
          <SectionHead
            eyebrow="Our Team"
            title={team.title}
            intro={team.subtitle}
            action={
              <Btn to="/great-people-do-great-work" variant="outline">
                Our Team
              </Btn>
            }
          />
          <TeamCards />
        </div>
      </section>
      <Testimonial className="bg-white [&>div]:pt-8 md:[&>div]:pt-10" />
      <ContactSection />
    </>
  );
}
