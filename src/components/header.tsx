"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, whatsappHref } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const onHero = pathname === "/";
  const whatsapp = whatsappHref();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!onHero) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHero]);

  const solid = !onHero || scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-30 ${solid ? "bg-white/95 text-ink shadow-sm" : "text-white"}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/branding/crest.png" alt="" className="h-12 w-12 object-contain" />
          </span>
          <span className="leading-tight">
            <span className={`block text-sm font-semibold tracking-wide uppercase ${solid ? "text-ink" : "text-white"}`}>
              {site.shortName}
            </span>
            <span className={`block text-xs ${solid ? "text-green" : "text-white/80"}`}>{site.motto}</span>
          </span>
        </Link>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue shadow-sm"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </span>
        </button>
      </div>

      {open ? (
        <div id="site-menu" className="mx-4 mb-4 rounded-3xl border border-line bg-white p-4 text-ink shadow-lg md:mx-8">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 text-base">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl px-4 py-3 font-medium hover:bg-page"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {whatsapp ? (
              <a
                href={whatsapp}
                className="mt-2 rounded-full bg-blue px-4 py-3 text-center font-medium text-white"
                onClick={() => setOpen(false)}
              >
                WhatsApp
              </a>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
