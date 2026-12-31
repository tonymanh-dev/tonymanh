"use client";

import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import type { AppLink } from "@/lib/constants";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function AppLinks({
  appName,
  links,
  className,
  linkClassName,
}: {
  appName: string;
  links: AppLink[];
  className?: string;
  linkClassName: (index: number) => string;
}) {
  const { locale } = useLocale();

  return (
    <div className={cn("flex flex-wrap", className)}>
      {links.map((link, i) => (
        <a
          key={link.kind}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={cn("inline-flex items-center gap-1", linkClassName(i))}
        >
          <span className="sr-only">{appName}: </span>
          {t(locale, `link_${link.kind}`)}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
          <span className="sr-only"> ({t(locale, "new_tab")})</span>
        </a>
      ))}
    </div>
  );
}
