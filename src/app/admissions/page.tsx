import type { Metadata } from "next";
import Link from "next/link";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admissions",
};

export default function AdmissionsPage() {
  const whatsapp = whatsappHref();
  const tel = telHref();
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-sm font-semibold tracking-[0.2em] text-green uppercase">Admissions</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-navy">Joining DIS</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-navy/80">
        Families who would like a child to join {site.name} in {site.town} can speak with the school
        office. How to apply, which year groups are open, and any fees are not listed here yet. The
        office will confirm those details.
      </p>

      <div className="mt-10 max-w-3xl space-y-8 text-base leading-7 text-navy/80">
        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-navy">Ask the office</h2>
          <p className="mt-3">
            Write, call, or send a WhatsApp message. The{" "}
            <Link href="/contact" className="font-medium text-green underline">
              Contact
            </Link>{" "}
            page has the campus location and map.
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-green underline">
                {site.email}
              </a>
            </li>
            {tel ? (
              <li>
                Phone:{" "}
                <a href={tel} className="font-medium text-green underline">
                  {site.phoneDisplay}
                </a>
              </li>
            ) : null}
            {whatsapp ? (
              <li>
                <a
                  href={whatsapp}
                  className="inline-flex h-11 items-center rounded-lg bg-whatsapp px-5 text-sm font-medium text-white hover:bg-whatsapp/90"
                >
                  Message on WhatsApp
                </a>
              </li>
            ) : null}
          </ul>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-navy">What comes next</h2>
          <blockquote className="mt-4 rounded-2xl border border-navy/10 bg-white px-6 py-5">
            <p>
              Admissions steps and requirements will be published here once the office confirms them.
              Until then, please ask the office directly.
            </p>
          </blockquote>
        </section>
      </div>
    </div>
  );
}
