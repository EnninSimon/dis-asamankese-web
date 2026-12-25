import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/notice";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Term dates",
};

export default function TermDatesPage() {
  return (
    <div>
      <PageIntro eyebrow="Term dates" title="School calendar">
        Term dates for {site.name} in {site.town} will be published on this page. The office will
        confirm the calendar, including when each term starts and ends, before those dates appear here.
      </PageIntro>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 text-base leading-7 text-navy/80 sm:px-6 lg:py-12">
        <section className="max-w-3xl">
          <h2 className="font-display text-2xl text-navy sm:text-3xl">Current calendar</h2>
          <div className="mt-4">
            <Notice>
              <p>
                The term calendar is not on this site yet. Until it is published, please ask the office
                for the current term dates.
              </p>
            </Notice>
          </div>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-display text-2xl text-navy sm:text-3xl">Ask the office</h2>
          <p className="mt-3">
            Use the{" "}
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
