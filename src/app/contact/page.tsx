import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { mapsHref, site, telHref, whatsappHref } from "@/lib/site";
import { btnWhatsapp } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  const whatsapp = whatsappHref();
  const tel = telHref();
  return (
    <div>
      <PageIntro eyebrow="Contact" title="Visit or write to us">
        {site.name} is in {site.town}, {site.region}. WhatsApp is the fastest way to reach the office.
      </PageIntro>

      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:py-12">
        <article className="rounded-2xl border border-navy/10 bg-white p-6">
          <h2 className="text-sm font-bold tracking-[0.16em] text-green uppercase">Address</h2>
          <p className="mt-3 text-base leading-7 text-navy/80">
            {site.name}
            <br />
            {site.town}, {site.region}
          </p>
          <a
            href={mapsHref()}
            className="mt-4 inline-block text-sm font-semibold text-green underline underline-offset-2"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps
          </a>
        </article>

        <article className="rounded-2xl border border-navy/10 bg-white p-6">
          <h2 className="text-sm font-bold tracking-[0.16em] text-green uppercase">Email</h2>
          <a href={`mailto:${site.email}`} className="mt-3 inline-block text-base font-semibold text-green underline underline-offset-2">
            {site.email}
          </a>
        </article>

        <article className="rounded-2xl border border-navy/10 bg-white p-6">
          <h2 className="text-sm font-bold tracking-[0.16em] text-green uppercase">Phone</h2>
          {tel ? (
            <a href={tel} className="mt-3 inline-block text-base font-semibold text-green underline underline-offset-2">
              {site.phoneDisplay}
            </a>
          ) : (
            <p className="mt-3 text-base text-navy/80">Office number will be published here.</p>
          )}
        </article>

        <article className="rounded-2xl border border-navy/10 bg-white p-6">
          <h2 className="text-sm font-bold tracking-[0.16em] text-green uppercase">WhatsApp</h2>
          {whatsapp ? (
            <a href={whatsapp} className={`${btnWhatsapp} mt-4`}>
              Message on WhatsApp
            </a>
          ) : (
            <p className="mt-3 text-base leading-7 text-navy/80">
              Send the school WhatsApp number and it will appear as a button here and in the header.
            </p>
          )}
        </article>
      </div>
    </div>
  );
}
