"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type StageCard = {
  href: string;
  title: string;
  detail: string;
  body: string;
  photo: { src: string; alt: string };
};

export function StageCards({ cards }: { cards: StageCard[] }) {
  const [active, setActive] = useState(0);
  const pendingLinkFocus = useRef<number | null>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const index = pendingLinkFocus.current;
    if (index === null) return;
    pendingLinkFocus.current = null;
    linkRefs.current[index]?.focus();
  }, [active]);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card, index) => {
        const open = active === index;
        return (
          <article
            key={card.title}
            className="group relative h-[28rem] rounded-[2rem] md:h-[32rem]"
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <div className="relative h-full overflow-hidden rounded-[2rem] shadow-md ring-0 transition duration-200 ease-out group-hover:shadow-xl group-hover:ring-2 group-hover:ring-blue group-focus-within:shadow-xl group-focus-within:ring-2 group-focus-within:ring-blue motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-within:-translate-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={card.photo.src} alt={card.photo.alt} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
              <div
                className={`absolute inset-x-4 bottom-4 rounded-[1.5rem] border-2 border-transparent bg-white px-5 py-5 text-center shadow-lg transition duration-200 ease-out group-hover:border-blue group-hover:shadow-xl group-focus-within:border-blue group-focus-within:shadow-xl ${
                  open ? "block" : "block md:hidden"
                }`}
              >
                <h3 className="text-lg font-semibold tracking-wide text-blue uppercase">{card.title}</h3>
                <p className="mt-1 text-sm text-muted">{card.detail}</p>
                <p className="mt-3 text-sm leading-6 text-ink">{card.body}</p>
                <Link
                  ref={(node) => {
                    linkRefs.current[index] = node;
                  }}
                  href={card.href}
                  className="mt-4 inline-flex h-11 items-center rounded-full bg-blue px-5 text-sm font-semibold text-white outline-offset-2 focus-visible:outline-2 focus-visible:outline-blue"
                >
                  Learn more
                </Link>
              </div>
              {open ? null : (
                <button
                  type="button"
                  className="absolute inset-x-0 bottom-6 hidden px-4 text-center text-lg font-semibold tracking-wide text-white uppercase outline-offset-2 focus-visible:outline-2 focus-visible:outline-white md:block"
                  onClick={() => setActive(index)}
                  onFocus={() => {
                    pendingLinkFocus.current = index;
                    setActive(index);
                  }}
                >
                  {card.title}
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
