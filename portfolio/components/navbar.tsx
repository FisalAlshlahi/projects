"use client";

import { useLang, useTheme } from "./providers";
import { profile, ui } from "@/lib/content";
import { SunIcon, MoonIcon } from "./icons";

export function Navbar() {
  const { lang, toggle: toggleLang } = useLang();
  const { theme, toggle: toggleTheme } = useTheme();

  const links = [
    { href: "#about", label: ui.nav.about[lang] },
    { href: "#skills", label: ui.nav.skills[lang] },
    { href: "#projects", label: ui.nav.projects[lang] },
    { href: "#contact", label: ui.nav.contact[lang] },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-card-border/60 bg-background/70 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <a href="#top" className="text-lg font-extrabold text-gradient">
          {profile.initials}
        </a>

        <div className="hidden items-center gap-6 sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg border border-card-border p-2 text-muted transition-colors hover:bg-card hover:text-foreground"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="rounded-lg border border-card-border px-3 py-2 text-sm font-bold text-muted transition-colors hover:bg-card hover:text-foreground"
          >
            {lang === "ar" ? "EN" : "ع"}
          </button>
        </div>
      </nav>
    </header>
  );
}
