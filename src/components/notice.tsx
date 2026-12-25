import type { ReactNode } from "react";

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-gold/25 bg-white px-5 py-5 shadow-[0_1px_0_rgba(27,36,51,0.04)] sm:px-6">
      <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Awaiting confirmation</p>
      <div className="mt-2 text-base leading-7 text-navy/80">{children}</div>
    </div>
  );
}
