"use client";

import Image from "next/image";
import { useState } from "react";
import AppLinks from "@/components/home/app-links";
import { useLocale } from "@/components/locale-provider";
import { moreApps, type Category } from "@/lib/constants";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const filters: ("all" | Category)[] = ["all", "life", "create", "work"];

export default function MoreApps() {
  const { locale } = useLocale();
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const apps = moreApps.filter(
    (app) => filter === "all" || app.category === filter,
  );

  return (
    <section className="pt-20 sm:pt-28">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {t(locale, "more_title")}
        </h2>
        <div
          role="group"
          aria-label={t(locale, "filter_label")}
          className="flex flex-wrap gap-1.5"
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className="rounded-full bg-secondary px-4 py-2 text-sm transition-colors hover:bg-border aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {t(locale, `filter_${f}`)}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {apps.map((app) => (
          <li
            key={app.name}
            className="relative flex flex-col rounded-3xl bg-card p-6 ring-1 ring-border transition-transform duration-300 motion-safe:hover:-translate-y-1"
          >
            <Image
              src={app.icon}
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 rounded-[14px] object-cover ring-1 ring-white/15"
            />
            <h3 className="mt-5 text-lg font-semibold">{app.name}</h3>
            <p className="mb-5 mt-1 leading-snug text-muted-foreground">
              {app.tagline[locale]}
            </p>
            <AppLinks
              appName={app.name}
              links={app.links}
              className="mt-auto gap-x-4 gap-y-1 text-sm font-medium"
              linkClassName={(i) =>
                cn(
                  "underline-offset-4 hover:underline",
                  i === 0
                    ? "after:absolute after:inset-0 after:rounded-3xl"
                    : "relative z-10",
                )
              }
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
