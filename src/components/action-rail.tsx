import Link from "next/link";
import { whatsappHref } from "@/lib/site";

function RailIcon({ kind }: { kind: "about" | "contact" | "whatsapp" }) {
  if (kind === "about") {
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 9v5M10 6.2v.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "contact") {
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
        <path
          d="M4 6.5h12v8H4z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d="M4 6.5 10 11l6-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
      <path
        d="M5 4.5h10a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 15 13.5H9l-3.5 2.5V13.5H5A1.5 1.5 0 0 1 3.5 12V6A1.5 1.5 0 0 1 5 4.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

const railClass =
  "inline-flex h-11 min-w-32 items-center justify-between gap-3 rounded-full bg-blue px-4 text-xs font-semibold tracking-wide text-white uppercase hover:bg-blue/90";

export function ActionRail() {
  const whatsapp = whatsappHref();
  return (
    <div className="fixed top-1/2 right-4 z-20 hidden -translate-y-1/2 flex-col gap-2 md:flex">
      <Link href="/about" className={railClass}>
        About
        <RailIcon kind="about" />
      </Link>
      <Link href="/contact" className={railClass}>
        Contact
        <RailIcon kind="contact" />
      </Link>
      {whatsapp ? (
        <a href={whatsapp} className={railClass}>
          WhatsApp
          <RailIcon kind="whatsapp" />
        </a>
      ) : null}
    </div>
  );
}
