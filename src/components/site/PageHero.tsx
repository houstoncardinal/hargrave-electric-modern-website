export function PageHero({ eyebrow, title, image, caption }: { eyebrow: string; title: string; image?: string; caption?: string }) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-ink text-ink-foreground">
      {image ? (
        <img src={image} alt={caption ?? title} className="absolute inset-0 h-full w-full object-cover animate-kenburns" />
      ) : (
        <div className="absolute inset-0 grid-lines" />
      )}
      <div className="absolute inset-0 bg-hero-fade" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40">
        <p className="eyebrow text-volt animate-rise">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-extrabold leading-[0.95] md:text-7xl animate-rise">{title}</h1>
        {caption && <p className="mt-6 eyebrow text-ink-muted">{caption}</p>}
      </div>
    </section>
  );
}
