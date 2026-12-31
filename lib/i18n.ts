export type Locale = "en" | "ja";

export const defaultLocale: Locale = "en";

const messages = {
  en: {
    hero_title: "Small apps for everyday life.",
    hero_bio: "I'm Tony Manh. I design and build apps that help you focus, meet people, and get things done.",
    nav_apps: "Apps",
    nav_about: "About",
    more_title: "More apps",
    filter_label: "Filter apps",
    filter_all: "All",
    filter_life: "Life",
    filter_create: "Create",
    filter_work: "Learn and work",
    link_appStore: "App Store",
    link_googlePlay: "Google Play",
    link_website: "Website",
    link_productHunt: "Product Hunt",
    about_title: "Made by one person.",
    about_body: "I'm an indie maker from Vietnam, living and working in Japan. Say hello, or follow along as I build the next one.",
    new_tab: "opens in a new tab",
  },
  ja: {
    hero_title: "毎日の暮らしに、小さなアプリを。",
    hero_bio: "Tony Manhです。集中する、人と出会う、やりたいことを進める。そんな毎日を助けるアプリをデザインし、開発しています。",
    nav_apps: "アプリ",
    nav_about: "プロフィール",
    more_title: "その他のアプリ",
    filter_label: "アプリを絞り込む",
    filter_all: "すべて",
    filter_life: "暮らし",
    filter_create: "つくる",
    filter_work: "学びと仕事",
    link_appStore: "App Store",
    link_googlePlay: "Google Play",
    link_website: "公式サイト",
    link_productHunt: "Product Hunt",
    about_title: "ひとりでつくっています。",
    about_body: "ベトナム出身、日本で活動する個人開発者です。お気軽に声をかけてください。次のアプリづくりの様子も発信しています。",
    new_tab: "新しいタブで開きます",
  },
} satisfies Record<Locale, Record<string, string>>;

export const t = (locale: Locale, key: keyof (typeof messages)["en"]) => {
  return messages[locale]?.[key] ?? messages[defaultLocale][key];
};
