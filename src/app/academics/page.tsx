import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Academics",
};

export default function AcademicsPage() {
  return (
    <div className="bg-page">
      <PageHero
        src="/about/demo-06.jpg"
        alt="Demo photograph, not the DIS campus"
        kicker="Academics"
        title="Learning at DIS"
        body={`${site.name} in ${site.town} exists to raise children who can learn well, live well, and lead with character.`}
      />

      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-16 md:grid-cols-2 md:px-8">
        <Reveal>
          <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">What we aim for</h2>
            <p className="mt-3 text-base leading-7 text-muted">
              That aim is the same one set out on the{" "}
              <Link href="/about" className="font-medium text-blue underline">
                About
              </Link>{" "}
              page.
            </p>
          </section>
        </Reveal>
        <Reveal delay={80}>
          <section className="h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-blue">Classes and curriculum</h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Subjects, year groups, and the daily timetable are not on this site yet. The office will
              confirm academic details before they are published here.
            </p>
          </section>
        </Reveal>

        <Reveal className="md:col-span-2" delay={120}>
          <section className="rounded-[1.75rem] bg-navy px-6 py-8 text-white md:flex md:items-center md:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl">Questions</h2>
              <p className="mt-2 text-white/80">
                Ask the school office from the Contact page, or write to {site.email}.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-5 inline-flex h-12 items-center rounded-full bg-blue px-6 text-sm font-semibold text-white md:mt-0"
            >
              Contact
            </Link>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
