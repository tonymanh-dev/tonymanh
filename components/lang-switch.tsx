"use client";

import { useLocale } from "@/components/locale-provider";
import type { Locale } from "@/lib/i18n";

const options: { locale: Locale; label: string }[] = [
  { locale: "en", label: "English" },
  { locale: "ja", label: "日本語" },
];

export default function LangSwitch() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex rounded-full bg-secondary p-1 text-sm">
      {options.map((option) => (
        <button
          key={option.locale}
          type="button"
          lang={option.locale}
          aria-pressed={locale === option.locale}
          onClick={() => setLocale(option.locale)}
          className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
