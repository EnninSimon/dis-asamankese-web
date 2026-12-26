import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { campusDemoPhotos, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="bg-page">
      <section className="relative flex min-h-[22rem] items-end overflow-hidden pt-28 text-white md:min-h-[28rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/demo-02.jpg"
          alt="Demo photograph, not the DIS campus"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 md:px-8">
          <p className="text-sm font-semibold tracking-[0.18em] text-white/80 uppercase">About</p>
          <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl md:text-6xl">{site.name}</h1>
          <p className="mt-3 text-xl text-white/90">{site.motto}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <Reveal>
            <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">Who we are</h2>
              <p className="mt-3 text-base leading-7 text-muted">
                Deutsche International School is a school in {site.town}, {site.region}. We exist to raise
                children who can learn well, live well, and lead with character.
              </p>
            </section>
          </Reveal>
          <Reveal delay={80}>
            <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">Where we are</h2>
              <p className="mt-3 text-base leading-7 text-muted">
                The campus is in {site.town}. Parents and visitors can reach us from the{" "}
                <Link href="/contact" className="font-medium text-blue underline">
                  Contact
                </Link>{" "}
                page.
              </p>
            </section>
          </Reveal>
          <Reveal delay={160}>
            <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">Head of School</h2>
              <p className="mt-3 text-base leading-7 text-muted">
                A welcome from the Head of School will be published here. Paste the letter in chat and it
                will replace this note.
              </p>
            </section>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-green uppercase">
            <span className="h-px w-8 bg-green" />
            Campus
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-blue">Photographs</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
            These pictures are <strong>demo photographs from the internet</strong>, not DIS. They stand in
            until the school sends campus photos taken with consent. No children&apos;s faces are used here
            on purpose.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {campusDemoPhotos.map((photo) => (
              <li key={photo.src} className="overflow-hidden rounded-[1.25rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt={photo.alt} className="h-44 w-full object-cover" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
