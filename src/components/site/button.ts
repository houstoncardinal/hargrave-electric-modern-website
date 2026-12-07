import { cn } from "@/lib/utils";

const base =
  "group/btn inline-flex h-12 items-center justify-center gap-2.5 rounded-lg px-6 text-[0.9375rem] font-semibold transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:translate-y-px";

/** Hargrave buttons. Blue is the action colour; navy, outline and on-photo variants support it. */
export const buttonClass = {
  primary: cn(
    base,
    "bg-brand text-white shadow-[0_10px_24px_-12px_rgb(0_85_165/0.8)] hover:bg-brand-dark",
  ),
  /** Logo red — for the main inquiry call to action. */
  accent: cn(
    base,
    "bg-signal text-white shadow-[0_10px_24px_-12px_rgb(216_80_90/0.85)] hover:bg-signal-dark",
  ),
  dark: cn(base, "bg-ink text-white hover:bg-navy-2"),
  outline: cn(
    base,
    "border border-ink/15 bg-white text-ink hover:border-brand hover:text-brand [&_svg]:text-brand",
  ),
  /** White button for photos and navy. */
  light: cn(base, "bg-white text-ink hover:bg-white/90 [&_svg]:text-brand"),
  /** Outline for photos and navy. */
  onBlue: cn(base, "border border-white/35 text-white hover:border-white hover:bg-white/10"),
  glass: cn(base, "glass text-white hover:bg-white/15"),
};
