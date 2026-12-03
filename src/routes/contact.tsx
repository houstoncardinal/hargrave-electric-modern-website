import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MapPin, Phone, Printer } from "lucide-react";
import { toast } from "sonner";
import { company } from "@/lib/content";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Hargrave Electric Co." },
      { name: "description", content: "Reach Out to Us. Hargrave Electric Co., 14021 Hargrave Rd, Houston, TX 77070. Phone (281) 955-5491." },
      { property: "og:title", content: "Contact — Hargrave Electric Co." },
      { property: "og:description", content: "14021 Hargrave Rd, Houston, TX 77070 · (281) 955-5491" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "w-full rounded-sm border border-input bg-card px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20";

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    toast.success("Thank you — your message has been received.");
    e.currentTarget.reset();
  };
  return (
    <>
      <PageHero eyebrow="Contact" title="Reach Out to Us" image="/images/hero-contact_0.jpg" caption="UPG Plastics Plant" />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <h2 className="text-3xl font-extrabold">{company.name}</h2>
          <a href={company.mapUrl} target="_blank" rel="noreferrer" className="flex gap-4 hover:text-accent">
            <MapPin className="mt-1 h-5 w-5 text-accent" /><span>{company.street}<br />{company.cityLine}</span>
          </a>
          <a href={company.phoneHref} className="flex gap-4 hover:text-accent"><Phone className="mt-1 h-5 w-5 text-accent" />Phone: {company.phone}</a>
          <p className="flex gap-4"><Printer className="mt-1 h-5 w-5 text-accent" />Fax: {company.fax}</p>
          <div className="overflow-hidden rounded-sm border">
            <iframe title="Map" className="h-72 w-full" loading="lazy" src="https://www.google.com/maps?q=14021+Hargrave+Rd,+Houston,+TX+77070&output=embed" />
          </div>
        </div>
        <form onSubmit={submit} className="space-y-5 rounded-sm border bg-card p-8 shadow-lift lg:col-span-7 md:p-12">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block space-y-2 text-sm font-semibold">First Name<input required name="first" className={field} /></label>
            <label className="block space-y-2 text-sm font-semibold">Last Name<input required name="last" className={field} /></label>
          </div>
          <label className="block space-y-2 text-sm font-semibold">Email<input required type="email" name="email" className={field} /></label>
          <label className="block space-y-2 text-sm font-semibold">What type of inquiry?
            <select name="type" className={field} defaultValue="">
              <option value="">- None -</option><option>General</option><option>Accounting</option><option>Service and Repair</option>
            </select>
          </label>
          <label className="block space-y-2 text-sm font-semibold">Additional Comments<textarea name="comments" rows={5} className={field} /></label>
          <button type="submit" className="w-full rounded-sm bg-accent py-4 font-bold text-accent-foreground transition hover:brightness-110">Submit</button>
          {sent && <p className="text-center text-sm text-muted-foreground">Thank you — your message has been received.</p>}
        </form>
      </section>
    </>
  );
}
