"use client";

import LangSwitch from "@/components/lang-switch";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

export default function SiteHeader() {
  const { locale } = useLocale();

  return (
    <header className="flex items-center justify-between gap-4 py-5">
      <a href="/" className="font-display text-lg font-semibold">
        Tony Manh
      </a>
      <div className="flex items-center gap-6">
        <nav className="hidden gap-6 text-sm sm:flex">
          <a href="#apps" className="underline-offset-4 hover:underline">
            {t(locale, "nav_apps")}
          </a>
          <a href="#about" className="underline-offset-4 hover:underline">
            {t(locale, "nav_about")}
          </a>
        </nav>
        <LangSwitch />
      </div>
    </header>
  );
}
