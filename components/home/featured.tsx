"use client";

import Image from "next/image";
import AppLinks from "@/components/home/app-links";
import MacDemo from "@/components/home/mac-demo";
import { useLocale } from "@/components/locale-provider";
import { featuredApps, type FeaturedApp } from "@/lib/constants";
import { cn } from "@/lib/utils";

const panels: Record<FeaturedApp["id"], { panel: string; button: string }> = {
  midori: {
    panel: "bg-[#CDE9AB] text-[#1D3314]",
    button: "bg-[#1D3314] text-white",
  },
  rallydate: {
    panel: "bg-[#FF8A6B] text-[#380F06]",
    button: "bg-[#380F06] text-white",
  },
  voicera: {
    panel: "bg-[#0E3B35] text-[#EAF7F3] lg:col-span-2",
    button: "bg-white text-[#0E3B35]",
  },
};

const phones = {
  midori: {
    front: "/showcase/midori-home.webp",
    back: "/showcase/midori-focus.webp",
    alt: "Midori's home screen showing today's screen time and focus",
  },
  rallydate: {
    front: "/showcase/rallydate-explore.webp",
    back: "/showcase/rallydate-events.webp",
    alt: "rallydate's Explore screen showing a runner's profile and their sports",
  },
};

function Phones({ front, back, alt }: (typeof phones)["midori"]) {
  const phone =
    "absolute h-auto transition-transform duration-500 ease-out motion-reduce:transition-none";
  return (
    <div className="relative mx-auto mt-10 h-[340px] w-full max-w-[440px] sm:h-[420px]">
      <Image
        src={back}
        alt=""
        width={580}
        height={1184}
        sizes="240px"
        className={cn(
          phone,
          "right-0 top-14 w-[52%] motion-safe:group-hover:translate-x-2",
        )}
      />
      <Image
        src={front}
        alt={alt}
        width={580}
        height={1184}
        sizes="260px"
        className={cn(
          phone,
          "left-0 top-0 w-[58%] motion-safe:group-hover:-translate-y-3",
        )}
      />
    </div>
  );
}

export default function Featured() {
  const { locale } = useLocale();

  return (
    <section
      id="apps"
      className="grid scroll-mt-6 gap-4 lg:grid-cols-2 lg:gap-5"
    >
      {featuredApps.map((app) => {
        const style = panels[app.id];
        const wide = app.id === "voicera";
        return (
          <article
            key={app.id}
            className={cn(
              "group flex flex-col justify-between overflow-hidden rounded-[2rem] px-6 pt-7 sm:px-10 sm:pt-10",
              wide && "lg:flex-row lg:items-center lg:gap-8 lg:pr-6 lg:pt-0",
              style.panel,
            )}
          >
            <div className={cn(wide && "lg:w-[38%] lg:shrink-0 lg:py-14")}>
              <div className="flex items-center gap-3">
                <Image
                  src={app.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="rounded-[10px]"
                />
                <h2 className="text-lg font-semibold">{app.name}</h2>
              </div>
              <p className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl [&:lang(ja)]:text-3xl [&:lang(ja)]:leading-snug sm:[&:lang(ja)]:text-4xl sm:[&:lang(ja)]:leading-snug">
                {app.tagline[locale]}
              </p>
              <p className="mt-4 max-w-md leading-relaxed">
                {app.description[locale]}
              </p>
              <AppLinks
                appName={app.name}
                links={app.links}
                className="mt-6 gap-2"
                linkClassName={(i) =>
                  cn(
                    "rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-85",
                    i === 0 ? style.button : "ring-1 ring-inset ring-current",
                  )
                }
              />
            </div>
            {app.id === "voicera" ? (
              <div className="-mx-2 mb-8 mt-10 lg:mx-0 lg:mb-0 lg:mt-0 lg:flex-1 lg:py-12">
                <MacDemo />
              </div>
            ) : (
              <Phones {...phones[app.id]} />
            )}
          </article>
        );
      })}
    </section>
  );
}
