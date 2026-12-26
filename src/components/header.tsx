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

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = !onHero || scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 ${solid ? "bg-white text-ink shadow-sm" : "text-white"}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/branding/crest.png" alt="" className="h-12 w-12 object-contain" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className={`block text-sm font-semibold tracking-wide ${solid ? "text-ink" : "text-white"}`}>
              {site.name}
            </span>
            <span className={`block text-xs ${solid ? "text-green" : "text-white/80"}`}>{site.motto}</span>
          </span>
        </Link>

        <button
          type="button"
          className="inline-flex h-12 w-14 items-center justify-center rounded-full border border-line bg-white text-blue shadow-md"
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

      <div
        className={`fixed inset-0 z-40 bg-navy/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div
        id="site-menu"
        className={`fixed top-0 right-0 z-50 flex h-dvh w-[min(22rem,88vw)] flex-col bg-white px-6 py-6 text-ink shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold tracking-wide text-ink">{site.name}</p>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-page text-blue"
            onClick={() => setOpen(false)}
          >
            <span className="sr-only">Close menu</span>
            <span aria-hidden="true" className="text-2xl leading-none">
              ×
            </span>
          </button>
        </div>
        <div className="mt-6 min-h-0 flex-1 overflow-y-auto">
          <nav className="flex flex-col gap-2 text-2xl">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-2xl px-3 py-3 font-semibold ${
                  pathname === link.href ? "bg-page text-blue" : "text-ink hover:bg-page"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 border-t border-line pt-4">
            <p className="px-3 text-xs font-semibold tracking-[0.16em] text-green uppercase">Portals</p>
            <a
              href={site.staffPortal}
              className="mt-2 block rounded-2xl px-3 py-3 text-lg font-semibold text-ink hover:bg-page"
              onClick={() => setOpen(false)}
            >
              Staff portal
            </a>
            <a
              href={site.parentPortal}
              className="block rounded-2xl px-3 py-3 text-lg font-semibold text-ink hover:bg-page"
              onClick={() => setOpen(false)}
            >
              Parent portal
            </a>
          </div>
          <p className="mt-6 text-sm leading-6 text-muted">
            {site.town}, {site.region}
          </p>
        </div>
        {whatsapp ? (
          <a
            href={whatsapp}
            className="mt-4 inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-blue px-4 font-medium text-white"
            onClick={() => setOpen(false)}
          >
            WhatsApp
          </a>
        ) : null}
      </div>
    </header>
  );
}
