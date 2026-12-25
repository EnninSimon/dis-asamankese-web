import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";

export default function Home() {
  const whatsapp = whatsappHref();
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-green uppercase">{site.town}</p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-navy md:text-5xl">
            {site.name}
          </h1>
          <p className="mt-4 text-xl text-orange">{site.motto}</p>
          <p className="mt-5 max-w-xl text-base leading-7 text-navy/80">
            A school in {site.town}, {site.region}. This site is the school’s public home. Find{" "}
            <Link href="/admissions" className="font-medium text-green underline">
              Admissions
            </Link>
            ,{" "}
            <Link href="/academics" className="font-medium text-green underline">
              Academics
            </Link>
            , and{" "}
            <Link href="/term-dates" className="font-medium text-green underline">
              Term dates
            </Link>{" "}
            here. The office will confirm details that are not yet on those pages.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex h-11 items-center rounded-lg bg-navy px-5 text-sm font-medium text-cream hover:bg-navy/90"
            >
              About DIS
            </Link>
            <Link
              href="/admissions"
              className="inline-flex h-11 items-center rounded-lg border border-navy/20 bg-white px-5 text-sm font-medium text-navy hover:bg-navy/5"
            >
              Admissions
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-lg border border-navy/20 bg-white px-5 text-sm font-medium text-navy hover:bg-navy/5"
            >
              Contact
            </Link>
            {whatsapp ? (
              <a
                href={whatsapp}
                className="inline-flex h-11 items-center rounded-lg bg-whatsapp px-5 text-sm font-medium text-white hover:bg-whatsapp/90"
              >
                WhatsApp
              </a>
            ) : null}
          </div>
        </div>
        <div className="flex justify-center rounded-3xl border border-navy/10 bg-white p-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/branding/crest.png"
            alt={`${site.name} crest`}
            className="h-56 w-56 object-contain md:h-64 md:w-64"
          />
        </div>
      </div>

      <ul className="mt-12 grid gap-4 sm:grid-cols-3">
        <li>
          <Link
            href="/admissions"
            className="block h-full rounded-2xl border border-navy/10 bg-white px-5 py-5 hover:bg-navy/5"
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl text-navy">Admissions</h2>
            <p className="mt-2 text-sm leading-6 text-navy/80">
              Ask the office how to join. Requirements will be published once they are confirmed.
            </p>
          </Link>
        </li>
        <li>
          <Link
            href="/academics"
            className="block h-full rounded-2xl border border-navy/10 bg-white px-5 py-5 hover:bg-navy/5"
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl text-navy">Academics</h2>
            <p className="mt-2 text-sm leading-6 text-navy/80">
              Learning at DIS. Curriculum details will follow when the office confirms them.
            </p>
          </Link>
        </li>
        <li>
          <Link
            href="/term-dates"
            className="block h-full rounded-2xl border border-navy/10 bg-white px-5 py-5 hover:bg-navy/5"
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl text-navy">Term dates</h2>
            <p className="mt-2 text-sm leading-6 text-navy/80">
              The school calendar will appear here once the office confirms the dates.
            </p>
          </Link>
        </li>
      </ul>
    </div>
  );
}
