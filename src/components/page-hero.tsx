export function PageHero({
  src,
  alt,
  kicker,
  title,
  body,
}: {
  src: string;
  alt: string;
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <section className="relative flex min-h-[22rem] items-end overflow-hidden pt-28 text-white md:min-h-[26rem]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-navy/60" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 md:px-8">
        <p className="text-sm font-semibold tracking-[0.18em] text-white/80 uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl md:text-6xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/90">{body}</p>
      </div>
    </section>
  );
}
