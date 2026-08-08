"use client";

import { useLang } from "./providers";
import { profile, ui } from "@/lib/content";
import {
  GitHubIcon,
  LinkedInIcon,
  TwitterIcon,
  MailIcon,
  ArrowIcon,
} from "./icons";

export function Hero() {
  const { lang } = useLang();

  return (
    <section id="top" className="relative overflow-hidden">
      {/* توهّج خلفي / background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-8%] h-[380px] w-[560px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 pb-24 pt-36 text-center">
        <div className="animate-fade-up flex h-24 w-24 items-center justify-center rounded-full bg-brand-gradient text-3xl font-black text-white shadow-lg shadow-accent/30">
          {profile.initials}
        </div>

        <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          {ui.hero.greeting[lang]}
        </p>

        <h1 className="animate-fade-up max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
          {profile.name[lang]}
        </h1>

        <h2 className="animate-fade-up text-xl font-bold text-gradient sm:text-2xl">
          {profile.role[lang]}
        </h2>

        <p className="animate-fade-up max-w-xl text-base leading-8 text-muted sm:text-lg">
          {profile.tagline[lang]}
        </p>

        <div className="animate-fade-up flex flex-wrap items-center justify-center gap-3 pt-2">
          <a href="#projects" className="btn-primary">
            {ui.hero.ctaProjects[lang]}
            <ArrowIcon className="h-4 w-4 rtl:rotate-180" />
          </a>
          <a href="#contact" className="btn-secondary">
            {ui.hero.ctaContact[lang]}
          </a>
        </div>

        <div className="animate-fade-up flex items-center gap-3 pt-4 text-muted">
          {profile.social.github && profile.social.github !== "#" && (
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-card-border p-2.5 transition-colors hover:border-accent hover:text-accent"
            >
              <GitHubIcon />
            </a>
          )}
          {profile.social.linkedin && profile.social.linkedin !== "#" && (
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-card-border p-2.5 transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedInIcon />
            </a>
          )}
          {profile.social.twitter && profile.social.twitter !== "#" && (
            <a
              href={profile.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="rounded-lg border border-card-border p-2.5 transition-colors hover:border-accent hover:text-accent"
            >
              <TwitterIcon />
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="rounded-lg border border-card-border p-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            <MailIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
