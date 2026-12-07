import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { contact, thumb, type Project } from "@/lib/content";
import { openContact } from "@/lib/ui";
import { cn } from "@/lib/utils";

export function Lightbox({
  project,
  group,
  index,
  onIndexChange,
  onClose,
}: {
  project: Project | null;
  group?: string | undefined;
  index: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const count = project?.images.length ?? 0;
  const go = useCallback(
    (dir: 1 | -1) => {
      if (count > 1) onIndexChange((index + dir + count) % count);
    },
    [count, index, onIndexChange],
  );

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, go]);

  useEffect(() => {
    if (!project || count < 2) return;
    [project.images[(index + 1) % count], project.images[(index - 1 + count) % count]].forEach(
      (src) => {
        if (!src) return;
        const img = new Image();
        img.src = src;
      },
    );
  }, [project, index, count]);

  const touch = useRef<number | null>(null);

  return (
    <DialogPrimitive.Root open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-[#070c18]/95 backdrop-blur-md data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed inset-0 z-[61] flex flex-col text-white outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0"
          onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? touch.current) - touch.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          {project && (
            <>
              <div className="shell flex h-20 shrink-0 items-center justify-between gap-6">
                <div className="min-w-0">
                  {group && <p className="text-sm font-medium text-white/60">{group}</p>}
                  <DialogPrimitive.Title className="wide truncate text-lg text-white md:text-xl">
                    {project.name}
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="sr-only">
                    {index + 1} / {count}
                  </DialogPrimitive.Description>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openContact();
                    }}
                    className="hidden h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-white/90 sm:inline-flex"
                  >
                    {contact.title}
                  </button>
                  <span className="text-sm text-white/70">
                    {index + 1} / {count}
                  </span>
                  <DialogPrimitive.Close
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" />
                  </DialogPrimitive.Close>
                </div>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-24">
                <img
                  key={project.images[index]}
                  src={project.images[index]}
                  alt={project.name}
                  className="max-h-full max-w-full select-none rounded-md object-contain shadow-2xl animate-in fade-in-0 duration-300"
                />
                {count > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      aria-label="Previous"
                      className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 md:inline-flex md:left-8"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      aria-label="Next"
                      className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 md:inline-flex md:right-8"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              {count > 1 && (
                <div className="flex shrink-0 justify-center gap-2 overflow-x-auto px-5 pb-6 pt-2">
                  {project.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => onIndexChange(i)}
                      aria-label={`${i + 1} / ${count}`}
                      aria-current={i === index}
                      className={cn(
                        "relative h-14 w-20 shrink-0 overflow-hidden rounded-md transition md:h-16 md:w-24",
                        i === index
                          ? "ring-2 ring-white ring-offset-2 ring-offset-ink"
                          : "opacity-45 hover:opacity-100",
                      )}
                    >
                      <img
                        src={thumb(src)}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
