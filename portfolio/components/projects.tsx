"use client";

import { useLang } from "./providers";
import { projects, ui } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { ProjectCard } from "./project-card";

export function Projects() {
  const { lang } = useLang();

  return (
    <section id="projects" className="mx-auto max-w-5xl px-5 py-20">
      <SectionHeading
        kicker={ui.sections.projectsKicker[lang]}
        title={ui.sections.projects[lang]}
      />
      <p className="mt-3 max-w-xl text-muted">
        {ui.sections.projectsSubtitle[lang]}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
