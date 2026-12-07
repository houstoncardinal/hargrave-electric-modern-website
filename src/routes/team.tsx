import { createFileRoute, redirect } from "@tanstack/react-router";

// Short URL alias; the canonical page lives at the original site's path.
export const Route = createFileRoute("/team")({
  beforeLoad: () => {
    throw redirect({ to: "/great-people-do-great-work", statusCode: 301 });
  },
});
