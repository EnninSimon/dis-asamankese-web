import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  motto?: string;
  children?: ReactNode;
};

export function PageIntro({ eyebrow, title, motto, children }: PageIntroProps) {
  return (
    <div className="border-b border-navy/10 bg-white/50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <p className="text-sm font-bold tracking-[0.22em] text-green uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-navy sm:text-5xl">{title}</h1>
        {motto ? <p className="mt-4 text-xl text-orange">{motto}</p> : null}
        {children ? <div className="mt-5 max-w-3xl text-base leading-7 text-navy/80">{children}</div> : null}
      </div>
    </div>
  );
}
