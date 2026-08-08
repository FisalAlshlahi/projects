"use client";

import { useLang } from "./providers";
import { ui, type Project } from "@/lib/content";
import { ExternalLinkIcon, CodeIcon } from "./icons";

export function ProjectCard({ project }: { project: Project }) {
  const { lang } = useLang();

  const hasLive = project.liveUrl && project.liveUrl !== "#";
  const hasCode = project.githubUrl && project.githubUrl !== "#";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-card-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5">
      <div
        className="flex h-40 items-center justify-center text-6xl"
        style={{ backgroundImage: project.gradient }}
      >
        <span className="drop-shadow-lg transition-transform duration-300 group-hover:scale-110">
          {project.icon}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{project.title[lang]}</h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-muted">
          {project.description[lang]}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-card-border bg-background px-2.5 py-1 text-xs font-semibold text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {(hasLive || hasCode) && (
          <div className="mt-5 flex gap-5">
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
              >
                <ExternalLinkIcon />
                {ui.buttons.live[lang]}
              </a>
            )}
            {hasCode && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-muted transition-colors hover:text-foreground"
              >
                <CodeIcon />
                {ui.buttons.code[lang]}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
