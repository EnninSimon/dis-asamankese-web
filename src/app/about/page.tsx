import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Notice } from "@/components/notice";
import { PageIntro } from "@/components/page-intro";
import { campusDemoPhotos, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div>
      <PageIntro eyebrow="About" title={site.name} motto={site.motto}>
        A short introduction to the school in {site.town}, {site.region}.
      </PageIntro>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] lg:py-12">
        <div className="space-y-10 text-base leading-7 text-navy/80">
          <section>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">Who we are</h2>
            <p className="mt-3">
              Deutsche International School is a school in {site.town}, {site.region}. We exist to raise
              children who can learn well, live well, and lead with character.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">Where we are</h2>
            <p className="mt-3">
              The campus is in {site.town}. Parents and visitors can reach us from the{" "}
              <Link href="/contact" className="font-semibold text-green underline underline-offset-2">
                Contact
              </Link>{" "}
              page.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">A word from the Head of School</h2>
            <div className="mt-4">
              <Notice>
                <p>A welcome from the Head of School will be published here when it is ready.</p>
              </Notice>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-3xl border border-navy/10 bg-white p-6">
          <p className="text-xs font-bold tracking-[0.18em] text-green uppercase">School</p>
          <p className="mt-3 font-display text-2xl text-navy">{site.shortName}</p>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-navy">Town</dt>
              <dd className="mt-1 text-navy/75">
                {site.town}, {site.region}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Motto</dt>
              <dd className="mt-1 text-navy/75">{site.motto}</dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Office</dt>
              <dd className="mt-1 text-navy/75">{site.email}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <section className="border-t border-navy/10 bg-white/40">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <h2 className="font-display text-2xl text-navy sm:text-3xl">Campus</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-navy/80">
            These pictures are <strong>demo photographs from the internet</strong>, not DIS. They stand in
            until the school sends campus photos taken with consent. No children&apos;s faces are used here
            on purpose.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {campusDemoPhotos.map((photo) => (
              <li key={photo.src} className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={1200}
                  height={800}
                  className="h-44 w-full object-cover"
                />
                <p className="px-3 py-2 text-xs text-navy/65">{photo.alt.replace(/^Demo:\s*/, "")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
