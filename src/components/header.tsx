import Image from "next/image";
import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";
import { SiteNav } from "@/components/site-nav";

export function Header() {
  const whatsapp = whatsappHref();
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-cream/95 backdrop-blur">
      <div className="h-1 bg-gold" />
      <div className="relative mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <Image
              src="/branding/crest.png"
              alt=""
              width={56}
              height={62}
              className="h-12 w-auto object-contain sm:h-14"
              priority
            />
            <span className="min-w-0 leading-tight">
              <span className="block whitespace-nowrap text-sm font-bold tracking-[0.08em] text-navy uppercase xl:hidden">
                {site.shortName}
              </span>
              <span className="hidden text-xs font-bold tracking-[0.14em] text-navy uppercase xl:block">
                {site.name}
              </span>
              <span className="mt-0.5 block text-xs text-green sm:text-sm">{site.motto}</span>
            </span>
          </Link>
          <SiteNav whatsapp={whatsapp} />
        </div>
      </div>
    </header>
  );
}
