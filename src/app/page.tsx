import Link from "next/link";
import { AboutTabs } from "@/components/about-tabs";
import { DiscoverVideos } from "@/components/discover-videos";
import { HeroPhoto } from "@/components/hero-photo";
import { Reveal } from "@/components/reveal";
import { StageCards } from "@/components/stage-cards";
import { campusDemoPhotos, mapsHref, site } from "@/lib/site";

const stageCards = [
  {
    href: "/about",
    title: "About DIS",
    detail: site.motto,
    body: "Who we are, where the school is, and a welcome from the Head of School.",
    photo: campusDemoPhotos[4],
  },
  {
    href: "/contact",
    title: "Contact",
    detail: `${site.town}, ${site.region}`,
    body: "Write, call, or message the office. The map link opens the school location.",
    photo: campusDemoPhotos[5],
  },
  {
    href: "/about",
    title: "Campus",
    detail: "Demo photographs until DIS pictures arrive",
    body: "These pictures are from the internet, not DIS. They stand in until campus photos arrive.",
    photo: campusDemoPhotos[7],
  },
];

export default function Home() {
  return (
    <div className="bg-page">
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden text-white">
        <HeroPhoto src="/about/demo-01.jpg" alt="Demo photograph, not the DIS campus" />
        <div className="absolute inset-0 bg-navy/55" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-24 text-center">
          <h1 className="max-w-4xl font-[family-name:var(--font-display)] text-5xl leading-tight md:text-7xl">
            {site.motto}
          </h1>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap justify-center gap-3 px-4 pb-6 md:px-8">
          <Link
            href="/about"
            className="inline-flex h-14 min-w-36 items-center justify-center rounded-full border border-white/70 bg-white/10 px-6 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm"
          >
            About
          </Link>
          <Link
            href="/admissions"
            className="inline-flex h-14 min-w-36 items-center justify-center rounded-full border border-white/70 bg-white/10 px-6 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm"
          >
            Admissions
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-14 min-w-36 items-center justify-center rounded-full border border-white/70 bg-white/10 px-6 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm"
          >
            Contact
          </Link>
          <a
            href={mapsHref()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-14 min-w-36 items-center justify-center rounded-full border border-white/70 bg-white/10 px-6 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm"
          >
            Visit
          </a>
        </div>

        <a href="#know" className="relative z-10 pb-6 text-center text-xs font-semibold tracking-[0.22em] text-white uppercase">
          Scroll to explore
        </a>
        <p className="relative z-10 pb-4 text-center text-xs text-white/70">Demo photograph, not the DIS campus.</p>
      </section>

      <section id="know" className="mx-auto max-w-4xl scroll-mt-28 px-4 py-20 text-center md:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] text-green uppercase">The school</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-blue md:text-5xl">{site.name}</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-ink md:text-xl">
            A school in {site.town}, {site.region}. We raise children who can learn well, live well, and lead
            with character.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 md:grid-cols-[0.85fr_1.15fr] md:px-8">
        <Reveal from="left">
          <div className="overflow-hidden rounded-[2rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/demo-05.jpg" alt="Demo photograph of a lecture room" className="h-[28rem] w-full object-cover" />
          </div>
        </Reveal>
        <Reveal from="right" delay={80}>
          <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-green uppercase">
            <span className="h-px w-8 bg-green" />
            About
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-blue md:text-5xl">Get to know us</h2>
          <AboutTabs />
          <Link href="/about" className="mt-6 inline-flex text-sm font-medium text-blue hover:underline">
            Read the About page
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-8">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-green uppercase">
            <span className="h-px w-8 bg-green" />
            Campus
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-blue md:text-5xl">Photographs</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            These pictures are demo photographs from the internet, not DIS. They stand in until the school sends campus photos.
          </p>
          <div className="relative mt-6 overflow-hidden rounded-[2rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/demo-02.jpg" alt="Demo photograph of a campus building" className="h-72 w-full object-cover md:h-[26rem]" />
            <Link
              href="/about"
              className="absolute bottom-6 left-1/2 inline-flex h-12 -translate-x-1/2 items-center rounded-full bg-blue px-6 text-sm font-semibold text-white"
            >
              See the campus pictures
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-8">
        <Reveal>
          <StageCards cards={stageCards} />
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-8">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-green uppercase">
            <span className="h-px w-8 bg-green" />
            Families
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-blue md:text-5xl">Joining and learning</h2>
        </Reveal>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          <li>
            <Reveal>
              <Link href="/admissions" className="block h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm hover:shadow-md">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-blue">Admissions</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Ask the office how to join. How to apply, year groups, and fees will be published once the office confirms them.
                </p>
              </Link>
            </Reveal>
          </li>
          <li>
            <Reveal delay={80}>
              <Link href="/academics" className="block h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm hover:shadow-md">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-blue">Academics</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Learning at DIS. Subjects, year groups, and the timetable will follow when the office confirms them.
                </p>
              </Link>
            </Reveal>
          </li>
          <li>
            <Reveal delay={160}>
              <Link href="/term-dates" className="block h-full rounded-[1.75rem] bg-white px-6 py-6 shadow-sm hover:shadow-md">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-blue">Term dates</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  The school calendar will appear here once the office confirms the dates.
                </p>
              </Link>
            </Reveal>
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 md:px-8">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-green uppercase">
            <span className="h-px w-8 bg-green" />
            Discover
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-blue md:text-5xl">Life at school</h2>
        </Reveal>
        <DiscoverVideos />
        <p className="mt-3 text-xs text-muted">
          These short clips are demos from the internet, not DIS. They stand in until the school sends its own videos.
        </p>
      </section>
    </div>
  );
}
