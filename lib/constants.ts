import type { Locale } from "./i18n";

export const navLinks = [
  {
    href: "/",
    title: "home",
  },
  {
    href: "/",
    title: "products",
  },
  {
    href: "/",
    title: "blog",
  },
];

export type LinkKind = "appStore" | "googlePlay" | "website" | "productHunt";
export type AppLink = { kind: LinkKind; href: string };
export type Category = "life" | "create" | "work";
type Localized = Record<Locale, string>;

export type FeaturedApp = {
  id: "midori" | "rallydate" | "voicera";
  name: string;
  icon: string;
  tagline: Localized;
  description: Localized;
  links: AppLink[];
};

export type App = {
  name: string;
  icon: string;
  category: Category;
  tagline: Localized;
  // The first link is where the whole card leads.
  links: AppLink[];
};

export const featuredApps: FeaturedApp[] = [
  {
    id: "midori",
    name: "Midori",
    icon: "/midori.png",
    tagline: {
      en: "Scroll less. Focus more.",
      ja: "スクロールを減らして、もっと集中。",
    },
    description: {
      en: "Block distracting apps, set a daily screen time limit, and focus without interruptions on iPhone and iPad.",
      ja: "気が散るアプリをブロックし、1日のスクリーンタイム上限を設定。iPhoneとiPadで邪魔されずに集中できます。",
    },
    links: [
      { kind: "appStore", href: "https://apps.apple.com/us/app/midori-focus-app-blocker/id6767803497" },
      { kind: "website", href: "https://getmidori.app/" },
    ],
  },
  {
    id: "rallydate",
    name: "rallydate",
    icon: "/rallydate.png",
    tagline: {
      en: "Meet people who play what you play.",
      ja: "同じスポーツを楽しむ人と出会おう。",
    },
    description: {
      en: "Join sports events and clubs near you, from social runs to padel nights. Also a sports-first dating app.",
      ja: "ランニングからパデルまで、近くのスポーツイベントやクラブに参加。スポーツから始まるデーティングアプリでもあります。",
    },
    links: [
      { kind: "googlePlay", href: "https://play.google.com/store/apps/details?id=com.rallydate.app" },
      { kind: "website", href: "https://rallydate.app/" },
    ],
  },
  {
    id: "voicera",
    name: "Voicera",
    icon: "/voicera.png",
    tagline: {
      en: "Talk. It's written.",
      ja: "話すだけで、文章に。",
    },
    description: {
      en: "Dictate, edit, and ask questions by voice on your Mac, without leaving the app you're in.",
      ja: "Macで音声による入力・編集・質問ができます。使っているアプリを離れる必要はありません。",
    },
    links: [
      { kind: "website", href: "https://voicera.app/" },
    ],
  },
];

export const moreApps: App[] = [
  {
    name: "Kitte",
    icon: "/kitte.png",
    category: "life",
    tagline: {
      en: "Turn your photos into collectible postage stamps.",
      ja: "写真を切手風のコレクションに。",
    },
    links: [
      { kind: "appStore", href: "https://apps.apple.com/us/app/kitte-snap-stamps/id6774886822" },
    ],
  },
  {
    name: "OnceRoll",
    icon: "/onceroll.png",
    category: "life",
    tagline: {
      en: "Your wedding, through everyone who was there.",
      ja: "そこにいた全員で残す、あなたの結婚式。",
    },
    links: [
      { kind: "website", href: "https://onceroll.com/" },
    ],
  },
  {
    name: "Frametify",
    icon: "/frametify.png",
    category: "create",
    tagline: {
      en: "iPhone mockups from your screenshots in seconds.",
      ja: "スクリーンショットを数秒でiPhoneモックアップに。",
    },
    links: [
      { kind: "appStore", href: "https://apps.apple.com/us/app/frametify/id6764835050" },
    ],
  },
  {
    name: "Instagen",
    icon: "/instagen.png",
    category: "create",
    tagline: {
      en: "Create images and videos with AI.",
      ja: "AIで画像と動画を生成。",
    },
    links: [
      { kind: "website", href: "https://instagen-ai.vercel.app/" },
      { kind: "productHunt", href: "https://www.producthunt.com/posts/instagen" },
    ],
  },
  {
    name: "Stuley",
    icon: "/stuley.png",
    category: "work",
    tagline: {
      en: "Learn faster and ace exams without burnout.",
      ja: "燃え尽きずに速く学び、試験に合格。",
    },
    links: [
      { kind: "website", href: "https://stuley.com/" },
    ],
  },
  {
    name: "Honkist",
    icon: "/honkist.png",
    category: "work",
    tagline: {
      en: "Short, concise ideas from great books.",
      ja: "本から集めた、短く簡潔なアイデア。",
    },
    links: [
      { kind: "website", href: "https://honkist.vercel.app/" },
      { kind: "productHunt", href: "https://www.producthunt.com/products/honkist" },
    ],
  },
  {
    name: "Loomr",
    icon: "/loomr.png",
    category: "work",
    tagline: {
      en: "Build an AI agent you can share with a link.",
      ja: "リンクで共有できるAIエージェントを構築。",
    },
    links: [
      { kind: "website", href: "https://loomr.vercel.app/" },
    ],
  },
  {
    name: "Kachi AI",
    icon: "/kachiai.png",
    category: "work",
    tagline: {
      en: "Real-time AI analysis for your trading.",
      ja: "トレードのためのリアルタイムAI分析。",
    },
    links: [
      { kind: "website", href: "https://www.kachiai.app/" },
    ],
  },
];
