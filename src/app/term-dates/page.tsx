import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Term dates",
};

export default function TermDatesPage() {
  return (
    <div className="bg-page">
      <PageHero
        src="/about/demo-03.jpg"
        alt="Demo photograph, not the DIS campus"
        kicker="Term dates"
        title="School calendar"
        body={`Term dates for ${site.name} in ${site.town} will be published on this page.`}
      />

      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-16 md:grid-cols-2 md:px-8">
        <Reveal>
          <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">Current calendar</h2>
            <p className="mt-3 text-base leading-7 text-muted">
              The term calendar is not on this site yet. The office will confirm term start and end
              dates before they appear here. Until then, please ask the office for the current dates.
            </p>
          </section>
        </Reveal>
        <Reveal delay={80}>
          <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">Ask the office</h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Use the{" "}
              <Link href="/contact" className="font-medium text-blue underline">
                Contact
              </Link>{" "}
              page, or write to{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-blue underline">
                {site.email}
              </a>
              .
            </p>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
