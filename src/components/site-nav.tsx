"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { navLinks } from "@/lib/site";
import { btnWhatsapp } from "@/lib/ui";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav({ whatsapp }: { whatsapp: string | null }) {
  const pathname = usePathname();
  const [openedFor, setOpenedFor] = useState<string | null>(null);
  const open = openedFor === pathname;
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenedFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav aria-label="Site" className="hidden items-center gap-1 xl:flex">
        {navLinks.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-lg px-2.5 py-2 text-sm font-semibold ${
                active ? "bg-navy text-cream" : "text-navy hover:bg-navy/5"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        {whatsapp ? (
          <a href={whatsapp} className={`${btnWhatsapp} ml-2 h-10 px-4`}>
            WhatsApp
          </a>
        ) : null}
      </nav>

      <div className="flex w-full items-center justify-end gap-2 xl:hidden">
        {whatsapp ? (
          <a href={whatsapp} className={`${btnWhatsapp} h-10 px-3`}>
            WhatsApp
          </a>
        ) : null}
        <button
          type="button"
          className="inline-flex h-10 items-center rounded-lg border border-navy/15 bg-white px-3 text-sm font-semibold text-navy hover:bg-navy/5"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpenedFor(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div id={menuId} className="absolute inset-x-0 top-full border-b border-navy/10 bg-cream shadow-lg xl:hidden">
          <nav aria-label="Site" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpenedFor(null)}
                  className={`rounded-lg px-3 py-3 text-base font-semibold ${
                    active ? "bg-navy text-cream" : "text-navy hover:bg-navy/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </>
  );
}
