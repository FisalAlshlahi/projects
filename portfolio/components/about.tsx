"use client";

import { useLang } from "./providers";
import { profile, ui } from "@/lib/content";
import { SectionHeading } from "./section-heading";

export function About() {
  const { lang } = useLang();

  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHeading
        kicker={ui.sections.aboutKicker[lang]}
        title={ui.sections.about[lang]}
      />

      <div className="mt-8 rounded-2xl border border-card-border bg-card p-8">
        <p className="text-lg leading-9 text-muted">{profile.bio[lang]}</p>

        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
          <div>
            <span className="font-bold">{ui.about.location[lang]}: </span>
            <span className="text-muted">{profile.location[lang]}</span>
          </div>
          <div>
            <span className="font-bold">{ui.about.email[lang]}: </span>
            <a
              href={`mailto:${profile.email}`}
              className="text-accent hover:underline"
              dir="ltr"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
