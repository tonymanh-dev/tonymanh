"use client";

import dynamic from "next/dynamic";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

const HeroLens = dynamic(() => import("@/components/home/hero-lens"), {
  ssr: false,
});

export default function Hero() {
  const { locale } = useLocale();

  return (
    <section className="relative grid gap-6 pb-12 pt-14 sm:pb-16 sm:pt-24 lg:grid-cols-[1.6fr_1fr] lg:items-end">
      <h1 className="text-balance font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl [&:lang(ja)]:text-4xl [&:lang(ja)]:leading-tight sm:[&:lang(ja)]:text-6xl">
        {t(locale, "hero_title")}
      </h1>
      <p className="max-w-md text-lg leading-relaxed text-foreground/90 lg:pb-2">
        {t(locale, "hero_bio")}
      </p>
      <HeroLens />
    </section>
  );
}
