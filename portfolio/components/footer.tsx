"use client";

import { useLang } from "./providers";
import { profile, ui } from "@/lib/content";

export function Footer() {
  const { lang } = useLang();

  return (
    <footer className="border-t border-card-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name[lang]}
        </p>
        <p>{ui.footer.builtWith[lang]}</p>
      </div>
    </footer>
  );
}
