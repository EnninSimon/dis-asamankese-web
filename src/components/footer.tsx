import Link from "next/link";
import { mapsHref, site, telHref, whatsappHref } from "@/lib/site";

export function Footer() {
  const whatsapp = whatsappHref();
  const tel = telHref();
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-sidebar-muted">{site.motto}</p>
          <p className="mt-2 text-sm text-sidebar-muted">
            {site.town}, {site.region}
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Visit</p>
          <ul className="mt-2 space-y-1 text-sidebar-muted">
            <li>
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <a href={mapsHref()} className="hover:text-white hover:underline" target="_blank" rel="noreferrer">
                Map
              </a>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Portals</p>
          <ul className="mt-2 space-y-1 text-sidebar-muted">
            <li>
              <a href={site.staffPortal} className="hover:text-white hover:underline">
                Staff portal
              </a>
            </li>
            <li>
              <a href={site.parentPortal} className="hover:text-white hover:underline">
                Parent portal
              </a>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Talk to us</p>
          <ul className="mt-2 space-y-1 text-sidebar-muted">
            {tel ? (
              <li>
                <a href={tel} className="hover:text-white hover:underline">
                  {site.phoneDisplay}
                </a>
              </li>
            ) : null}
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">
                {site.email}
              </a>
            </li>
            {whatsapp ? (
              <li>
                <a href={whatsapp} className="hover:text-white hover:underline">
                  WhatsApp
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-sidebar-muted">
        © {site.name}, {site.town}
      </p>
    </footer>
  );
}
