import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUp, Phone, Wrench } from "lucide-react";
import { affiliations, company, contact } from "@/lib/content";
import { OPEN_CONTACT_EVENT } from "@/lib/ui";
import { servicePath } from "@/lib/service";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Contact routing — "Reach Out to Us" anywhere opens the Contact page */
/* with the inquiry type chosen and the form in view.                  */
/* ------------------------------------------------------------------ */
export function ContactRouter() {
  const navigate = useNavigate();
  useEffect(() => {
    const on = (e: Event) => {
      const t = (e as CustomEvent<string | undefined>).detail;
      const type = t && (contact.inquiryTypes as readonly string[]).includes(t) ? t : undefined;
      void navigate({ to: "/contact", search: type ? { type } : {}, hash: "inquiry" });
    };
    window.addEventListener(OPEN_CONTACT_EVENT, on);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, on);
  }, [navigate]);
  return null;
}

/* ------------------------------------------------------------------ */
/* Affiliations (AGC, IEC, NFIB) from the original footer             */
/* ------------------------------------------------------------------ */
export function Affiliations({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <ul className={cn("flex items-center gap-4", className)}>
      {affiliations.map((a) => (
        <li key={a.src}>
          <img
            src={a.src}
            alt={a.alt}
            title={a.alt}
            width={Math.round((a.w / a.h) * size)}
            height={size}
            loading="lazy"
            className="block object-contain"
            style={{ height: size, width: "auto" }}
          />
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Sticky mobile action bar                                           */
/* ------------------------------------------------------------------ */
export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-lg lg:hidden"
      data-no-print
    >
      <a
        href={company.phoneHref}
        className="flex h-12 items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white text-sm font-semibold text-ink"
      >
        <Phone className="h-4 w-4" />
        {company.phone}
      </a>
      <Link
        to={servicePath}
        hash="request"
        className="flex h-12 items-center justify-center gap-2 rounded-lg bg-signal text-sm font-semibold text-white"
      >
        <Wrench className="h-4 w-4" />
        Request Service
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Floating back-to-top (desktop)                                     */
/* ------------------------------------------------------------------ */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 1.2);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={cn(
        "fixed bottom-6 right-6 z-40 hidden h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-[opacity,transform] duration-300 hover:text-brand lg:inline-flex",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
      data-no-print
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
