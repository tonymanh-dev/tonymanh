"use client";

import Image from "next/image";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

const socials = [
  { name: "X", href: "https://twitter.com/tonymanh_", Icon: FaXTwitter },
  {
    name: "Instagram",
    href: "https://www.instagram.com/manh_eng/",
    Icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/tonymanh/",
    Icon: FaLinkedinIn,
  },
  { name: "GitHub", href: "https://github.com/tonymanh-dev", Icon: FaGithub },
];

export default function About() {
  const { locale } = useLocale();

  return (
    <footer
      id="about"
      className="mt-20 flex flex-col gap-8 border-t py-14 sm:mt-28 md:flex-row md:items-center md:py-20"
    >
      <Image
        src="/profile.jpg"
        alt="Tony Manh"
        width={128}
        height={128}
        className="h-28 w-28 shrink-0 rounded-full object-cover md:h-32 md:w-32"
      />
      <div className="max-w-lg">
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          {t(locale, "about_title")}
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          {t(locale, "about_body")}
        </p>
      </div>
      <ul className="flex gap-2 md:ml-auto">
        {socials.map(({ name, href, Icon }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} (${t(locale, "new_tab")})`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
