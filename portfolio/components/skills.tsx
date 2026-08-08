"use client";

import { useLang } from "./providers";
import { skills, ui } from "@/lib/content";
import { SectionHeading } from "./section-heading";

export function Skills() {
  const { lang } = useLang();

  return (
    <section id="skills" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHeading
        kicker={ui.sections.skillsKicker[lang]}
        title={ui.sections.skills[lang]}
      />

      <div className="mt-8 flex flex-wrap gap-3">
        {skills.map((s) => (
          <span
            key={s.name}
            className="inline-flex items-center gap-2 rounded-full border border-card-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            <span aria-hidden>{s.icon}</span>
            {s.name}
          </span>
        ))}
      </div>
    </section>
  );
}
