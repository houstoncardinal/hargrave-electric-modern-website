import { createFileRoute, redirect } from "@tanstack/react-router";

// Short URL alias; the canonical page lives at the original site's path.
export const Route = createFileRoute("/financial-ability")({
  beforeLoad: () => {
    throw redirect({ to: "/about/financial-ability", statusCode: 301 });
  },
});
