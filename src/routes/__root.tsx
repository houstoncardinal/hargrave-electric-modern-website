import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { BackToTop, ContactRouter, MobileActionBar } from "@/components/site/Chrome";
import { CommandMenu } from "@/components/site/CommandMenu";
import { Toaster } from "@/components/ui/sonner";
import { buttonClass } from "@/components/site/button";
import { company, home } from "@/lib/content";
import { positioning, services } from "@/lib/service";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <img
        aria-hidden
        src="/images/heroes/top-golf.webp"
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
      />
      <div className="shell flex min-h-[60svh] flex-col justify-end py-20">
        <p className="eyebrow text-sky">404</p>
        <h1 className="t-hero mt-5 text-white">Page not found</h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/" className={buttonClass.light}>
            Home
          </Link>
          <a href={company.phoneHref} className={buttonClass.glass}>
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route, / included, sets its own title/description. Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#ffffff" },
      { title: "Hargrave Electric" },
      { name: "description", content: positioning.summary },
      { name: "author", content: company.name },
      { property: "og:site_name", content: "Hargrave Electric" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:opsz,wght@14..32,400..700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Electrician",
          name: company.name,
          slogan: home.title,
          description: positioning.summary,
          knowsAbout: services.map((s) => s.title),
          makesOffer: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.text },
          })),
          telephone: "+1-281-955-5491",
          faxNumber: "+1-281-955-5698",
          address: {
            "@type": "PostalAddress",
            streetAddress: company.street,
            addressLocality: company.locality,
            addressRegion: company.region,
            postalCode: company.postalCode,
            addressCountry: "US",
          },
          hasMap: company.mapUrl,
          areaServed: "Houston, Texas",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Opt in to scroll-reveal motion once the client is running (content stays visible without JS).
  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <main id="main-content" tabIndex={-1} className="pt-[var(--header-full)] outline-none">
        <Outlet />
      </main>
      <SiteFooter />
      <div aria-hidden className="h-16 lg:hidden" />
      <MobileActionBar />
      <ContactRouter />
      <CommandMenu />
      <BackToTop />
      <Toaster position="bottom-center" />
    </QueryClientProvider>
  );
}
