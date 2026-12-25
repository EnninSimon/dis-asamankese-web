import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Academics",
};

export default function AcademicsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-sm font-semibold tracking-[0.2em] text-green uppercase">Academics</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-navy">Learning at DIS</h1>
      <p className="mt-4 text-xl text-orange">{site.motto}</p>

      <div className="mt-10 max-w-3xl space-y-8 text-base leading-7 text-navy/80">
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-navy">What we aim for</h2>
          <p className="mt-3">
            {site.name} in {site.town} exists to raise children who can learn well, live well, and lead
            with character. That aim is the same one set out on the{" "}
            <Link href="/about" className="font-medium text-green underline">
              About
            </Link>{" "}
            page.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-navy">Classes and curriculum</h2>
          <blockquote className="mt-4 rounded-2xl border border-navy/10 bg-white px-6 py-5">
            <p>
              Subjects, year groups, and the daily timetable are not on this site yet. The office will
              confirm academic details before they are published here.
            </p>
          </blockquote>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-navy">Questions</h2>
          <p className="mt-3">
            Ask the school office from the{" "}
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
