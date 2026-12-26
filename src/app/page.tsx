import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";

export default function Home() {
  const whatsapp = whatsappHref();
  return (
    <div>
      <section className="relative flex min-h-svh flex-col justify-end bg-navy px-4 pb-8 pt-28 text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold tracking-[0.2em] text-success uppercase">{site.town}</p>
              <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[1.05] md:text-7xl">
                {site.motto}
              </h1>
              <p className="mt-5 font-[family-name:var(--font-display)] text-2xl text-white/90 md:text-3xl">
                {site.name}
              </p>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
                A school in {site.town}, {site.region}. This site is the school’s public home. Admissions,
                academics and term dates will be added next.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 lg:w-48">
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center rounded-full bg-blue px-5 text-sm font-medium text-white hover:bg-blue/90"
              >
                About DIS
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full bg-blue px-5 text-sm font-medium text-white hover:bg-blue/90"
              >
                Contact
              </Link>
              {whatsapp ? (
                <a
                  href={whatsapp}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-blue px-5 text-sm font-medium text-white hover:bg-blue/90"
                >
                  WhatsApp
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex w-full max-w-6xl flex-wrap gap-3">
          <Link
            href="/about"
            className="inline-flex h-12 min-w-36 flex-1 items-center justify-center rounded-full border border-white/40 px-5 text-sm font-medium text-white hover:bg-white/10 sm:flex-none"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 min-w-36 flex-1 items-center justify-center rounded-full border border-white/40 px-5 text-sm font-medium text-white hover:bg-white/10 sm:flex-none"
          >
            Contact
          </Link>
          <a
            href="#visit"
            className="inline-flex h-12 min-w-36 flex-1 items-center justify-center rounded-full border border-white/40 px-5 text-sm font-medium text-white hover:bg-white/10 sm:flex-none"
          >
            Visit
          </a>
        </div>
      </section>

      <section id="visit" className="mx-auto grid max-w-6xl gap-4 px-4 py-16 md:grid-cols-3">
        <article className="rounded-3xl border border-line bg-white p-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-green uppercase">School</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-ink">About DIS</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            A short introduction to the school in {site.town}, {site.region}.
          </p>
          <Link href="/about" className="mt-5 inline-flex text-sm font-medium text-blue hover:underline">
            Read more
          </Link>
        </article>
        <article className="rounded-3xl border border-line bg-white p-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-green uppercase">Visit</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-ink">{site.town}</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            {site.name}
            <br />
            {site.town}, {site.region}
          </p>
          <Link href="/contact" className="mt-5 inline-flex text-sm font-medium text-blue hover:underline">
            Contact the office
          </Link>
        </article>
        <article className="rounded-3xl bg-navy p-6 text-white">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/branding/crest.png" alt={`${site.name} crest`} className="h-20 w-20 object-contain" />
          </div>
          <p className="mt-5 text-sm text-sidebar-muted">{site.motto}</p>
        </article>
      </section>
    </div>
  );
}
