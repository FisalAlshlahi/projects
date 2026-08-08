"use client";

import { useLang } from "./providers";
import { profile, ui } from "@/lib/content";
import { GitHubIcon, LinkedInIcon, TwitterIcon, MailIcon } from "./icons";

export function Contact() {
  const { lang } = useLang();

  const socials = [
    { href: profile.social.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: profile.social.twitter, label: "X / Twitter", Icon: TwitterIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
  ].filter((s) => s.href && s.href !== "#");

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-card-border bg-card p-10 text-center sm:p-14">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]" />
        </div>

        <h2 className="text-3xl font-extrabold sm:text-4xl">
          {ui.sections.contact[lang]}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {ui.sections.contactSubtitle[lang]}
        </p>

        <a href={`mailto:${profile.email}`} className="btn-primary mt-8">
          <MailIcon className="h-5 w-5" />
          {ui.buttons.sendEmail[lang]}
        </a>

        <div className="mt-8 flex items-center justify-center gap-4">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted transition-colors hover:text-accent"
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
