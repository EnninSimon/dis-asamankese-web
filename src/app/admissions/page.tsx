import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admissions",
};

export default function AdmissionsPage() {
  const whatsapp = whatsappHref();
  const tel = telHref();

  return (
    <div className="bg-page">
      <PageHero
        src="/about/demo-04.jpg"
        alt="Demo photograph, not the DIS campus"
        kicker="Admissions"
        title="Joining DIS"
        body={`Families who would like a child to join ${site.name} in ${site.town} can speak with the school office.`}
      />

      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-16 md:grid-cols-2 md:px-8">
        <Reveal>
          <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">How to apply</h2>
            <p className="mt-3 text-base leading-7 text-muted">
              How to apply, which year groups are open, and any fees are not listed here yet. The office
              will confirm those details.
            </p>
          </section>
        </Reveal>
        <Reveal delay={80}>
          <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">What comes next</h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Admissions steps and requirements will be published here once the office confirms them.
              Until then, please ask the office directly.
            </p>
          </section>
        </Reveal>

        <Reveal className="md:col-span-2" delay={120}>
          <section className="rounded-[1.75rem] bg-white px-6 py-8 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-blue">Ask the office</h2>
            <p className="mt-2 max-w-2xl text-ink">
              Write, call, or send a WhatsApp message. The{" "}
              <Link href="/contact" className="font-medium text-blue underline">
                Contact
              </Link>{" "}
              page has the campus location and map.
            </p>
            <ul className="mt-6 space-y-2 text-lg">
              <li>
                <a href={`mailto:${site.email}`} className="text-blue underline">
                  {site.email}
                </a>
              </li>
              {tel ? (
                <li>
                  <a href={tel} className="text-blue underline">
                    {site.phoneDisplay}
                  </a>
                </li>
              ) : null}
            </ul>
            {whatsapp ? (
              <a
                href={whatsapp}
                className="mt-6 inline-flex h-12 items-center rounded-full bg-blue px-6 text-sm font-semibold text-white"
              >
                Message on WhatsApp
              </a>
            ) : null}
          </section>
        </Reveal>
      </div>
    </div>
  );
}
