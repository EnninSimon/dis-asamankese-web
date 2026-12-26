"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

  return (
    <header
      className={
        onHero
          ? "fixed inset-x-0 top-0 z-20 bg-navy/95 text-white"
          : "border-b border-line bg-white text-ink"
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/branding/crest.png" alt="" className="h-10 w-10 object-contain" />
          </span>
          <span className="leading-tight">
            <span className={`block text-sm font-semibold tracking-wide uppercase ${onHero ? "text-white" : "text-ink"}`}>
              {site.shortName}
            </span>
            <span className={`block text-xs ${onHero ? "text-white/75" : "text-green"}`}>{site.motto}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                onHero
                  ? "rounded-full px-3 py-2 font-medium text-white/90 hover:bg-white/10"
                  : "rounded-full px-3 py-2 font-medium text-ink hover:bg-page"
              }
            >
              {link.label}
            </Link>
          ))}
          {whatsapp ? (
            <a
              href={whatsapp}
              className="rounded-full bg-blue px-4 py-2 font-medium text-white hover:bg-blue/90"
            >
              WhatsApp
            </a>
          ) : null}
        </nav>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden ${
            onHero ? "bg-white text-blue" : "bg-page text-blue"
          }`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-4 bg-current" />
            <span className="block h-0.5 w-4 bg-current" />
            <span className="block h-0.5 w-4 bg-current" />
          </span>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="mx-4 mb-4 rounded-2xl border border-line bg-white p-3 text-ink shadow-lg md:hidden"
        >
          <nav className="flex flex-col gap-1 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 font-medium text-ink hover:bg-page"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {whatsapp ? (
              <a
                href={whatsapp}
                className="rounded-xl bg-blue px-3 py-3 text-center font-medium text-white"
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
