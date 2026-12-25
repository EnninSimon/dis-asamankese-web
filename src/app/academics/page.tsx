import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/notice";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Academics",
};

export default function AcademicsPage() {
  return (
    <div>
      <PageIntro eyebrow="Academics" title="Learning at DIS" motto={site.motto}>
        What the school has confirmed about learning so far. Subjects, year groups, and the timetable will
        follow when the office publishes them.
      </PageIntro>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 text-base leading-7 text-navy/80 sm:px-6 lg:py-12">
        <section className="max-w-3xl">
          <h2 className="font-display text-2xl text-navy sm:text-3xl">What we aim for</h2>
          <p className="mt-3">
            {site.name} in {site.town} exists to raise children who can learn well, live well, and lead
            with character. That aim is the same one set out on the{" "}
            <Link href="/about" className="font-semibold text-green underline underline-offset-2">
              About
            </Link>{" "}
            page.
          </p>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-display text-2xl text-navy sm:text-3xl">Classes and curriculum</h2>
          <div className="mt-4">
            <Notice>
              <p>
                Subjects, year groups, and the daily timetable are not on this site yet. The office will
                confirm academic details before they are published here.
              </p>
            </Notice>
          </div>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-display text-2xl text-navy sm:text-3xl">Questions</h2>
          <p className="mt-3">
            Ask the school office from the{" "}
            <Link href="/contact" className="font-semibold text-green underline underline-offset-2">
              Contact
            </Link>{" "}
            page, or write to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-green underline underline-offset-2">
              {site.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
