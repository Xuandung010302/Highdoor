export function PageHero({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand pt-[var(--header-h)] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 80% at 100% 0%, rgba(232,184,32,0.35), transparent 55%), radial-gradient(ellipse 40% 60% at 0% 100%, rgba(78,163,212,0.25), transparent 50%)",
        }}
      />
      {/* Sliding door panel accent */}
      <div
        className="slide-open pointer-events-none absolute inset-y-0 left-0 w-[42%] bg-brand-deep/80"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <h1 className="animate-rise text-4xl font-semibold tracking-tight md:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="animate-rise-delay-1 mt-4 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
