import Image from "next/image";
import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";
import { btnCream, btnGhostLight, btnNavy, btnOutline, btnWhatsapp } from "@/lib/ui";

const highlights = [
  {
    href: "/admissions",
    title: "Admissions",
    body: "Ask the office how to join. Requirements will be published once they are confirmed.",
  },
  {
    href: "/academics",
    title: "Academics",
    body: "Learning at DIS. Curriculum details will follow when the office confirms them.",
  },
  {
    href: "/term-dates",
    title: "Term dates",
    body: "The school calendar will appear here once the office confirms the dates.",
  },
] as const;

export default function Home() {
  const whatsapp = whatsappHref();
  return (
    <div>
      <section className="bg-navy text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div>
            <p className="text-sm font-bold tracking-[0.22em] text-gold uppercase">{site.town}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">{site.name}</h1>
            <p className="mt-4 text-xl text-orange sm:text-2xl">{site.motto}</p>
            <p className="mt-5 max-w-xl text-base leading-7 text-cream/80">
              A school in {site.town}, {site.region}. This site is the school’s public home. Find{" "}
              <Link href="/admissions" className="font-semibold text-cream underline decoration-gold/70 underline-offset-2">
                Admissions
              </Link>
              ,{" "}
              <Link href="/academics" className="font-semibold text-cream underline decoration-gold/70 underline-offset-2">
                Academics
              </Link>
              , and{" "}
              <Link href="/term-dates" className="font-semibold text-cream underline decoration-gold/70 underline-offset-2">
                Term dates
              </Link>{" "}
              here. The office will confirm details that are not yet on those pages.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className={btnCream}>
                About DIS
              </Link>
              <Link href="/admissions" className={btnGhostLight}>
                Admissions
              </Link>
              <Link href="/contact" className={btnGhostLight}>
                Contact
              </Link>
              {whatsapp ? (
                <a href={whatsapp} className={btnWhatsapp}>
                  WhatsApp
                </a>
              ) : null}
            </div>
          </div>
          <div className="flex justify-center rounded-3xl border border-white/10 bg-cream p-8 sm:p-10">
            <Image
              src="/branding/crest.png"
              alt={`${site.name} crest`}
              width={280}
              height={312}
              className="h-48 w-auto object-contain sm:h-56 lg:h-64"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold tracking-[0.22em] text-green uppercase">Explore</p>
            <h2 className="mt-2 font-display text-3xl text-navy">Pages for families</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-navy/70">
            These pages share what the school has confirmed so far. Missing details stay with the office until they are published.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_1px_0_rgba(27,36,51,0.04)] transition-colors hover:border-gold/40 hover:bg-white"
              >
                <span className="h-1 w-12 rounded-full bg-gold" />
                <h3 className="mt-4 font-display text-2xl text-navy">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-navy/80">{item.body}</p>
                <span className="mt-5 text-sm font-semibold text-green">Open {item.title}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-4 rounded-3xl border border-navy/10 bg-white p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl text-navy">Talk to the school office</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-navy/80">
              {site.phoneDisplay} · {site.email}. WhatsApp is the fastest way to reach the office.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className={btnNavy}>
              Contact
            </Link>
            <Link href="/about" className={btnOutline}>
              About
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
