import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { team, type Member } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";
import { Testimonial } from "@/components/site/SiteFooter";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team | Hargrave Electric Co." },
      { name: "description", content: "Great People do great work. Meet the key team members of Hargrave Electric Co." },
      { property: "og:title", content: "Our Team — Hargrave Electric Co." },
      { property: "og:description", content: "Key Team Members: Bryan A. Hargrave, Jimmy Edmonds Jr., Brandon Gonzalez, Matt Snow and Jennifer A." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Team,
});

function MemberCard({ m }: { m: Member }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="rounded-sm border bg-card shadow-lift">
      <div className="flex items-center gap-6 p-6">
        <img src={m.img} alt={m.name} className="h-28 w-28 shrink-0 rounded-sm object-cover" />
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl font-bold">{m.name}</h3>
          <p className="mt-1 eyebrow text-accent">{m.role}</p>
          <div className="mt-4 flex gap-5 text-sm font-semibold">
            <Link to="/contact" className="text-primary hover:text-accent">contact</Link>
            {m.sections && (
              <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1 text-primary hover:text-accent">
                Read More <ChevronDown className={cn("h-4 w-4 transition", open && "rotate-180")} />
              </button>
            )}
          </div>
        </div>
      </div>
      {open && m.sections && (
        <div className="space-y-5 border-t px-6 py-6 animate-rise">
          <h4 className="text-lg font-bold">{m.bioName}</h4>
          {m.sections.map((s, i) => (
            <div key={i}>
              {s.label && <p className="font-bold">{s.label}</p>}
              {s.text.map((t) => <p key={t} className="mt-1 leading-relaxed text-muted-foreground">{t}</p>)}
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function Team() {
  return (
    <>
      <PageHero eyebrow="Our Team" title={team.title} />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-3xl font-extrabold">{team.subtitle}</h2>
        <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
          {team.members.map((m) => <MemberCard key={m.name} m={m} />)}
        </div>
      </section>
      <Testimonial />
    </>
  );
}
