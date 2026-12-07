import { cn } from "@/lib/utils";

/** Hargrave Electric logo. `tone="light"` swaps to the white wordmark for dark backgrounds. */
export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <img
      src={tone === "light" ? "/images/logo-light.png" : "/images/logo.png"}
      alt="Hargrave Electric"
      width={320}
      height={82}
      className={cn("h-9 w-auto md:h-10", className)}
    />
  );
}
