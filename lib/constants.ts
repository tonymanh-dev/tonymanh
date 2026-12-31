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

const productData = [
  {
    name: "Midori",
    descriptions: {
      en: "Scroll less, focus more. Block distracting apps, set a daily screen time limit, and focus without interruptions on iPhone and iPad.",
      ja: "スクロールを減らして、もっと集中。気が散るアプリをブロックし、1日のスクリーンタイム上限を設定して、iPhoneとiPadで邪魔されずに集中。",
    },
    link: "https://getmidori.app/",
    icon: "/midori.png",
    phLink: "https://getmidori.app/",
  },
  {
    name: "rallydate",
    descriptions: {
      en: "Join sports events and clubs near you, from social runs to padel nights, and meet people who play what you play. Also a sports-first dating app.",
      ja: "ランニングからパデルまで、近くのスポーツイベントやクラブに参加して、同じスポーツを楽しむ仲間と出会える。スポーツから始まるデーティングアプリとしても。",
    },
    link: "https://rallydate.app/",
    icon: "/rallydate.png",
    phLink: "https://rallydate.app/",
  },
  {
    name: "Voicera",
    descriptions: {
      en: "Talk. It's written. Dictate, edit, and ask questions by voice on your Mac, turning speech into polished text without leaving your current app.",
      ja: "話すだけで文章に。Macで音声による入力・編集・質問ができ、今使っているアプリを離れずに話し言葉を整った文章へ変換。",
    },
    link: "https://voicera.app/",
    icon: "/voicera.png",
    phLink: "https://voicera.app/",
  },
  {
    name: "Kitte",
    descriptions: {
      en: "Turn your photos into collectible postage stamps with perforated edges, then pin them to scrapbook boards or mail them to friends. No account required.",
      ja: "写真をミシン目付きの切手風コレクションに変換。スクラップブックに貼ったり友達に送ったりできる、アカウント登録不要のアプリ。",
    },
    link: "https://apps.apple.com/us/app/kitte-snap-stamps/id6774886822",
    icon: "/kitte.png",
    phLink: "https://apps.apple.com/us/app/kitte-snap-stamps/id6774886822",
  },
  {
    name: "OnceRoll",
    descriptions: {
      en: "Your wedding, through everyone who was there. Guests scan a QR code to leave photos, videos, and voice messages you'll treasure forever.",
      ja: "そこにいた全員による、あなたの結婚式。ゲストがQRコードをスキャンして写真・動画・音声メッセージを残せる、一生の宝物になるサービス。",
    },
    link: "https://onceroll.com/",
    icon: "/onceroll.png",
    phLink: "https://onceroll.com/",
  },
  {
    name: "Stuley",
    descriptions: {
      en: "The #1 study tool that helps you ace exams and learn faster without burnout.",
      ja: "試験に合格し、燃え尽きずに速く学べる、ナンバーワンの学習ツール。",
    },
    link: "https://stuley.com/",
    icon: "/stuley.png",
    phLink: "https://stuley.com/",
  },
  {
    name: "Loomr",
    descriptions: {
      en: "Build a standalone AI agent in minutes to automate conversations, answer questions, and qualify leads with a simple link.",
      ja: "数分でスタンドアロンのAIエージェントを構築し、会話を自動化、質問に回答、リードを獲得。",
    },
    link: "https://loomr.vercel.app/",
    icon: "/loomr.png",
    phLink: "https://www.loomr.co/",
  },
  {
    name: "Kachi AI",
    descriptions: {
      en: "Transform your trading strategy with real-time AI analysis, predictive insights, and actionable recommendations.",
      ja: "リアルタイムAI分析、予測インサイト、実行可能な推奨事項で取引戦略を変革。",
    },
    link: "https://www.kachiai.app/",
    icon: "/kachiai.png",
    phLink: "https://www.kachiai.app/",
  },
  {
    name: "Frametify",
    descriptions: {
      en: "Turn app screenshots and videos into professional iPhone mockups in seconds, no design software needed.",
      ja: "アプリのスクリーンショットや動画を、デザインソフト不要で数秒で本格的なiPhoneモックアップに変換。",
    },
    link: "https://apps.apple.com/us/app/frametify/id6764835050",
    icon: "/frametify.png",
    phLink: "https://apps.apple.com/us/app/frametify/id6764835050",
  },
  {
    name: "Instagen",
    descriptions: {
      en: "Instantly create stunning images and videos with the world's top AI model. Perfect for creators, marketers, and businesses.",
      ja: "世界トップのAIモデルで、驚くほど美しい画像と動画を即座に生成。クリエイター、マーケター、ビジネスに最適。",
    },
    link: "https://instagen-ai.vercel.app/",
    icon: "/instagen.png",
    phLink: "https://www.producthunt.com/posts/instagen",
  },
  {
    name: "Honkist",
    descriptions: {
      en: "Expand your mind with collections of short, concise ideas from books, enhanced by powerful AI insights.",
      ja: "本からの短く簡潔なアイデアのコレクションで、強力なAIインサイトで知識を拡張。",
    },
    link: "https://honkist.vercel.app/",
    icon: "/honkist.png",
    phLink: "https://www.producthunt.com/products/honkist",
  },
];

export const getLocalizedProducts = (locale: Locale) =>
  productData.map((p) => ({
    ...p,
    description: p.descriptions[locale] ?? p.descriptions.en,
  }));
