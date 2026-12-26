import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { mapsHref, site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  const whatsapp = whatsappHref();
  const tel = telHref();

  return (
    <div className="bg-page">
      <section className="relative flex min-h-[22rem] items-end overflow-hidden pt-28 text-white md:min-h-[26rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/demo-01.jpg"
          alt="Demo photograph, not the DIS campus"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 md:px-8">
          <p className="text-sm font-semibold tracking-[0.18em] text-white/80 uppercase">Contact</p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl md:text-6xl">Visit or write to us</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/90">
            {site.name} is in {site.town}, {site.region}. Use WhatsApp for the fastest reply.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-16 md:grid-cols-2 md:px-8">
        <Reveal>
          <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
            <h2 className="text-sm font-semibold tracking-[0.16em] text-green uppercase">Address</h2>
            <p className="mt-3 text-lg text-ink">
              {site.name}
              <br />
              {site.town}, {site.region}
            </p>
            <a
              href={mapsHref()}
              className="mt-5 inline-flex h-11 items-center rounded-full bg-blue px-5 text-sm font-medium text-white"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
            </a>
          </section>
        </Reveal>

        <Reveal delay={80}>
          <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
            <h2 className="text-sm font-semibold tracking-[0.16em] text-green uppercase">Email</h2>
            <a href={`mailto:${site.email}`} className="mt-3 block text-lg text-blue underline">
              {site.email}
            </a>
            <h2 className="mt-8 text-sm font-semibold tracking-[0.16em] text-green uppercase">Phone</h2>
            {tel ? (
              <a href={tel} className="mt-3 block text-lg text-blue underline">
                {site.phoneDisplay}
              </a>
            ) : (
              <p className="mt-3 text-muted">Office number will be published here.</p>
            )}
          </section>
        </Reveal>

        <Reveal className="md:col-span-2" delay={120}>
          <section className="rounded-[1.75rem] bg-white px-6 py-8 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-blue">Portals</h2>
            <p className="mt-2 max-w-2xl text-ink">
              Staff sign in to the performance system. Parents sign in to see attendance, homework, reports, and fees.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.staffPortal}
                className="inline-flex h-12 items-center rounded-full bg-blue px-6 text-sm font-semibold text-white"
              >
                Staff portal
              </a>
              <a
                href={site.parentPortal}
                className="inline-flex h-12 items-center rounded-full border border-blue px-6 text-sm font-semibold text-blue"
              >
                Parent portal
              </a>
            </div>
          </section>
        </Reveal>

        <Reveal className="md:col-span-2" delay={160}>
          <section className="rounded-[1.75rem] bg-navy px-6 py-8 text-white md:flex md:items-center md:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl">Message the office</h2>
              <p className="mt-2 text-white/80">WhatsApp is the fastest way to reach the school.</p>
            </div>
            {whatsapp ? (
              <a
                href={whatsapp}
                className="mt-5 inline-flex h-12 items-center rounded-full bg-blue px-6 text-sm font-semibold text-white md:mt-0"
              >
                Message on WhatsApp
              </a>
            ) : (
              <p className="mt-4 text-white/80">The school WhatsApp number will appear here.</p>
            )}
          </section>
        </Reveal>
      </div>
    </div>
  );
}
