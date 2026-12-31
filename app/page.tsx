import About from "@/components/home/about";
import Featured from "@/components/home/featured";
import Hero from "@/components/home/hero";
import HeroBackground from "@/components/home/hero-background";
import MoreApps from "@/components/home/more-apps";
import SiteHeader from "@/components/home/site-header";
import { LocaleProvider } from "@/components/locale-provider";
import { getLocale } from "@/lib/i18n-server";

export default function Home() {
  return (
    <LocaleProvider initialLocale={getLocale()}>
      <HeroBackground />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SiteHeader />
        <main>
          <Hero />
          <Featured />
          <MoreApps />
        </main>
        <About />
      </div>
    </LocaleProvider>
  );
}
