import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/notice";
import { PageIntro } from "@/components/page-intro";
import { site, telHref, whatsappHref } from "@/lib/site";
import { btnWhatsapp } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Admissions",
};

export default function AdmissionsPage() {
  const whatsapp = whatsappHref();
  const tel = telHref();
  return (
    <div>
      <PageIntro eyebrow="Admissions" title="Joining DIS">
        Families who would like a child to join {site.name} in {site.town} can speak with the school
        office. How to apply, which year groups are open, and any fees are not listed here yet. The
        office will confirm those details.
      </PageIntro>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] lg:py-12">
        <div className="space-y-10 text-base leading-7 text-navy/80">
          <section>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">Ask the office</h2>
            <p className="mt-3">
              Write, call, or send a WhatsApp message. The{" "}
              <Link href="/contact" className="font-semibold text-green underline underline-offset-2">
                Contact
              </Link>{" "}
              page has the campus location and map.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">What comes next</h2>
            <div className="mt-4">
              <Notice>
                <p>
                  Admissions steps and requirements will be published here once the office confirms them.
                  Until then, please ask the office directly.
                </p>
              </Notice>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-3xl border border-navy/10 bg-white p-6">
          <p className="text-xs font-bold tracking-[0.18em] text-green uppercase">Reach the office</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <p className="font-semibold text-navy">Email</p>
              <a href={`mailto:${site.email}`} className="mt-1 inline-block font-semibold text-green underline underline-offset-2">
                {site.email}
              </a>
            </li>
            {tel ? (
              <li>
                <p className="font-semibold text-navy">Phone</p>
                <a href={tel} className="mt-1 inline-block font-semibold text-green underline underline-offset-2">
                  {site.phoneDisplay}
                </a>
              </li>
            ) : null}
          </ul>
          {whatsapp ? (
            <a href={whatsapp} className={`${btnWhatsapp} mt-5 w-full`}>
              Message on WhatsApp
            </a>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
