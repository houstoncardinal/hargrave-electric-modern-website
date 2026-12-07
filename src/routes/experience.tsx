import { createFileRoute, redirect } from "@tanstack/react-router";

// Short URL alias; the canonical page lives at the original site's path.
export const Route = createFileRoute("/experience")({
  beforeLoad: () => {
    throw redirect({ to: "/about/experience", statusCode: 301 });
  },
});
