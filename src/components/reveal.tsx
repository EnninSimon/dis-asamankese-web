"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealFrom = "up" | "left" | "right";

export function Reveal({
  children,
  from = "up",
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  from?: RevealFrom;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const show = () => {
      node.classList.remove("reveal-wait", "reveal-left", "reveal-right");
      node.classList.add("reveal-in");
    };

    const rect = node.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 40;
    if (alreadyVisible) {
      show();
      return;
    }

    node.style.transitionDelay = `${delay}ms`;
    node.classList.add("reveal-wait");
    if (from === "left") node.classList.add("reveal-left");
    if (from === "right") node.classList.add("reveal-right");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        observer.disconnect();
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [delay, from]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
