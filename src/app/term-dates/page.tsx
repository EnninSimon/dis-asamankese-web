import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Term dates",
};

export default function TermDatesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-sm font-semibold tracking-[0.2em] text-green uppercase">Term dates</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-navy">School calendar</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-navy/80">
        Term dates for {site.name} in {site.town} will be published on this page. The office will
        confirm the calendar, including when each term starts and ends, before those dates appear here.
      </p>

      <div className="mt-10 max-w-3xl space-y-8 text-base leading-7 text-navy/80">
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-navy">Current calendar</h2>
          <blockquote className="mt-4 rounded-2xl border border-navy/10 bg-white px-6 py-5">
            <p>
              The term calendar is not on this site yet. Until it is published, please ask the office
              for the current term dates.
            </p>
          </blockquote>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-navy">Ask the office</h2>
          <p className="mt-3">
            Use the{" "}
            <Link href="/contact" className="font-medium text-green underline">
              Contact
            </Link>{" "}
            page, or write to{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-green underline">
              {site.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
