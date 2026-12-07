import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fades content up (or unmasks an image with variant="img") as it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  variant,
  radius,
  style,
}: {
  children: ReactNode;
  className?: string | undefined;
  delay?: number;
  variant?: "img";
  radius?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      data-reveal={variant ?? ""}
      className={className}
      style={
        {
          "--d": `${delay}ms`,
          ...(radius !== undefined ? { "--r": `${radius}px` } : {}),
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

/** Headline whose words rise into place from behind a mask. */
export function SplitWords({
  text,
  className,
  delay = 0,
  step = 70,
  as: Tag = "h1",
}: {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
  as?: "h1" | "h2" | "p" | "span";
}) {
  const words = text.split(" ");
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span
            className="inline-block animate-word"
            style={{ animationDelay: `${delay + i * step}ms` }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** Counts a leading number up when visible; renders the final value on the server. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const target = m?.[2] ? Number(m[2].replace(/,/g, "")) : NaN;
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m || !Number.isFinite(target) || reduced()) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 1600);
          const n = Math.round(target * (1 - Math.pow(1 - k, 4)));
          setShown(`${m[1] ?? ""}${n.toLocaleString("en-US")}${m[3] ?? ""}`);
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} className={cn("", className)} aria-label={value}>
      {shown}
    </span>
  );
}

/** Paragraph whose words light up progressively as it scrolls through the viewport. */
export function WordFill({
  text,
  className,
  dimClass = "opacity-20",
}: {
  text: string;
  className?: string;
  dimClass?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));
    spans.forEach((s) => s.classList.add(dimClass));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.82 - r.top) / (r.height + vh * 0.3)));
      const lit = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle(dimClass, i >= lit));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      spans.forEach((s) => s.classList.remove(dimClass));
    };
  }, [dimClass]);

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} data-w className="transition-opacity duration-300">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

/** Moves its child vertically at a fraction of scroll speed (inside an overflow-hidden parent). */
export function Parallax({
  children,
  speed = 0.15,
  className,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.parentElement?.getBoundingClientRect();
      if (!r) return;
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      const scale = 1 + speed * 0.9;
      // Never move further than the scaled image overhangs its frame, so no edge is exposed.
      const max = (r.height * (scale - 1)) / 2;
      const y = Math.max(-max, Math.min(max, -center * speed));
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);
  return (
    <div ref={ref} className={cn("h-full w-full will-change-transform", className)}>
      {children}
    </div>
  );
}
