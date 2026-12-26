"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const tabs = [
  {
    id: "who",
    label: "Who we are",
    body: `Deutsche International School is a school in ${site.town}, ${site.region}. We exist to raise children who can learn well, live well, and lead with character.`,
  },
  {
    id: "where",
    label: "Where we are",
    body: `The campus is in ${site.town}, ${site.region}. Parents and visitors can reach the office from the Contact page.`,
  },
  {
    id: "head",
    label: "Head of School",
    body: "A welcome from the Head of School will be published here.",
  },
] as const;

export function AboutTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("who");
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="About the school">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={`rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wide uppercase ${
              active === tab.id ? "border-blue bg-blue text-white" : "border-blue/30 bg-white text-ink"
            }`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <p className="mt-5 max-w-xl text-base leading-7 text-ink md:text-lg" role="tabpanel">
        {current.body}
      </p>
    </div>
  );
}
