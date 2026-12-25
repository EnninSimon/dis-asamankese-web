import Image from "next/image";
import Link from "next/link";
import { mapsHref, navLinks, site, telHref, whatsappHref } from "@/lib/site";

export function Footer() {
  const whatsapp = whatsappHref();
  const tel = telHref();
  return (
    <footer className="mt-auto bg-navy text-cream">
      <div className="h-1 bg-gold" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/branding/crest.png"
              alt=""
              width={48}
              height={53}
              className="h-12 w-auto rounded-md bg-cream p-1"
            />
            <div>
              <p className="font-semibold">{site.name}</p>
              <p className="text-sm text-cream/75">{site.motto}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-cream/80">
            {site.town}, {site.region}
          </p>
        </div>
        <div>
          <p className="text-sm font-bold tracking-[0.16em] text-gold uppercase">Visit</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-cream/90 hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={mapsHref()} className="text-cream/90 hover:text-white hover:underline" target="_blank" rel="noreferrer">
                Map
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold tracking-[0.16em] text-gold uppercase">Talk to us</p>
          <ul className="mt-3 space-y-2 text-sm">
            {tel ? (
              <li>
                <a href={tel} className="text-cream/90 hover:text-white hover:underline">
                  {site.phoneDisplay}
                </a>
              </li>
            ) : null}
            <li>
              <a href={`mailto:${site.email}`} className="text-cream/90 hover:text-white hover:underline">
                {site.email}
              </a>
            </li>
            {whatsapp ? (
              <li>
                <a href={whatsapp} className="text-cream/90 hover:text-white hover:underline">
                  WhatsApp
                </a>
              </li>
            ) : (
              <li className="text-cream/70">WhatsApp number to be added</li>
            )}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-cream/60">
        © {site.name}, {site.town}
      </p>
    </footer>
  );
}
