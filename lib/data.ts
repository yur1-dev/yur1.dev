// Single source of truth for the whole portfolio. Edit content here.

export const BIRTH = { year: 2001, month: 0, day: 5 }; // January 5, 2001

/** Age in whole years today, plus days until the next birthday. */
export function ageInfo(now = new Date()) {
  const { year, month, day } = BIRTH;
  let age = now.getFullYear() - year;
  const thisBirthday = new Date(now.getFullYear(), month, day);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (today < thisBirthday) age -= 1;
  let next = new Date(now.getFullYear(), month, day);
  if (today > next) next = new Date(now.getFullYear() + 1, month, day);
  const days = Math.round((next.getTime() - today.getTime()) / 86400000);
  return { age, nextAge: age + 1, daysToBirthday: days, isBirthday: days === 0 };
}

export const ME = {
  name: "Yuri Esber",
  handle: "yur1",
  email: "yuriesb01@gmail.com",
  location: "Nueva Ecija & Tarlac, Philippines",
  tz: "Asia/Manila",
  roles: ["dApps.", "AI trading tools.", "POS systems.", "websites.", "web systems.", "mobile games."],
  github: "https://github.com/yur1-dev",
  telegram: "https://t.me/yuri_dev",
  linkedin: "https://www.linkedin.com/in/yuri-esber-9422b1227/",
  cv: "/marc_yuri_esber_cv.pdf",
};

export type Project = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  technologies: string[];
  features: string[];
  githubLink?: string;
  liveDemoLink?: string;
  year: string;
  category: string;
  color: string;
  featured?: boolean;
  fit?: "cover" | "contain";
  pos?: string;
  gallery?: string[];
  video?: string;
  poster?: string;
  wide?: boolean;
  status?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Wraith",
    subtitle: "See it first. Buy it from any chain.",
    description:
      "A multi-chain token scanner and trading app. It ranks fresh tokens on Solana, Base, Ethereum, BNB Chain, Monad, Arc and Robinhood Chain by momentum, tracks every call from the market cap where it was spotted, and lets you buy with the stablecoins you already hold. Includes pro charts, paper trading, a Telegram bot and an Android app.",
    imageSrc: "/wraith-cover.jpg",
    video: "/videos/wraith.mp4",
    poster: "/videos/wraith.jpg",
    wide: true,
    technologies: ["Next.js", "TypeScript", "Three.js", "Solana", "MongoDB"],
    features: ["7 networks, one balance", "Live signal scanner", "Pro charts + paper trading", "Telegram alerts"],
    liveDemoLink: "https://www.wraith.farm",
    year: "2026",
    category: "Web3 / Trading",
    color: "#a3e635",
    featured: true,
  },
  {
    id: 2,
    title: "KŌKA",
    subtitle: "Collect. Trade. Own.",
    description:
      "A digital collectibles platform where users trade rare cards, build their collection, and connect with fellow enthusiasts. Built for early collectors with exclusive legendary card drops.",
    imageSrc: "/koka-hero.png",
    video: "/videos/koka.mp4",
    poster: "/videos/koka.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind", "React"],
    features: ["Digital card collecting", "Whitelist system", "Rarity tiers", "Early collector rewards"],
    githubLink: "https://github.com/yur1-dev/koka",
    liveDemoLink: "https://koka-landing.vercel.app",
    year: "2025",
    category: "NFT / Collectibles",
    color: "#22d3ee",
  },
  {
    id: 3,
    title: "Vyns",
    subtitle: "Your next-gen creative platform",
    description:
      "A modern creative platform built for artists and designers. Vyns delivers a seamless, high-performance experience for showcasing and discovering creative work.",
    imageSrc: "/vyns-hero.png",
    video: "/videos/vyns.mp4",
    poster: "/videos/vyns.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind", "React"],
    features: ["Creator profiles", "Portfolio showcase", "Smooth animations", "Mobile first"],
    githubLink: "https://github.com/yur1-dev/vyns-app",
    liveDemoLink: "https://vyns-app.vercel.app",
    year: "2026",
    category: "Design / Creative",
    color: "#f472b6",
  },
  {
    id: 4,
    title: "PumpBot",
    subtitle: "The fastest way to launch and manage your assets",
    description:
      "An automated trading and asset management platform for the Solana ecosystem. Built for speed, reliability, and ease of use.",
    imageSrc: "/pumpbot-hero.png",
    video: "/videos/pumpbot.mp4",
    poster: "/videos/pumpbot.jpg",
    technologies: ["React", "Next.js", "Tailwind", "Node.js"],
    features: ["Asset management", "Automated trading", "Real-time data", "Mobile responsive"],
    githubLink: "https://github.com/yur1-dev/pumpbot",
    liveDemoLink: "https://pump-bot-five.vercel.app/",
    year: "2024",
    category: "Web3 / Trading",
    color: "#f59e0b",
  },
  {
    id: 5,
    title: "Solana Vibe Station",
    subtitle: "Your Solana RPC gateway",
    description:
      "A high-performance RPC gateway built for the Solana ecosystem. Lightning-fast transactions powered by The Beast and Gorilla for supercharged services.",
    imageSrc: "/svs-hero.png",
    video: "/videos/svs.mp4",
    poster: "/videos/svs.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Solana"],
    features: ["Public RPC node access", "Developer tools", "Lightning fast", "Always on"],
    githubLink: "https://github.com/Rii1126/svs-portal",
    liveDemoLink: "https://solanavibestation.vercel.app",
    year: "2023",
    category: "Web3 / Infra",
    color: "#a855f7",
  },
];

export const EXTRA_PROJECTS: Project[] = [
  {
    id: 11,
    title: "Break & Barrel",
    subtitle: "POS + billiards table timer",
    description:
      "An offline-first, installable POS for a real billiards and resto bar. Tables run on a timer (₱150 for the first hour, then by the minute), guests order from their own phone by scanning a QR code, and the kitchen, bar, setter and cashier each get their own live board with sound alerts. Includes bookings, shifts, stock with recipes and wastage, and a profit report. Synced across devices with Upstash Redis.",
    imageSrc: "/shots/bnb-tables.jpg",
    video: "/videos/bnb.mp4",
    poster: "/videos/bnb.jpg",
    gallery: ["/shots/bnb-tables.jpg", "/shots/bnb-kitchen.jpg"],
    technologies: ["Next.js 15", "TypeScript", "Tailwind", "PWA", "Upstash Redis"],
    features: ["Table timers + billing", "QR ordering per table", "Kitchen & bar boards", "Stock, shifts, profit reports"],
    year: "2026",
    category: "Client / POS",
    color: "#22d3ee",
    status: "In production",
  },
  {
    id: 12,
    title: "Clashpoint",
    subtitle: "Build your hero. Win the clash.",
    description:
      "A 5v5 mobile hero shooter in Unity. Aim decides who survives, items decide who wins: Dota-style itemization and lanes with FPS/TPS combat and 10 to 15 minute matches. Five launch heroes (Gravedigger, Lamplighter, Stormcaller, Marsh Witch, Scarecrow), each with their own kit and ultimate. Currently a playable prototype with an Android build.",
    imageSrc: "/clashpoint.jpg",
    video: "/videos/clashpoint.mp4",
    poster: "/videos/clashpoint.jpg",
    pos: "62% 50%",
    technologies: ["Unity", "C#", "Android", "Blender"],
    features: ["5v5 hero shooter", "MOBA-style items & gold", "5 unique heroes + ultimates", "Android build"],
    year: "2026",
    category: "Game / Mobile",
    color: "#a855f7",
    status: "In development",
  },
  {
    id: 13,
    title: "3rd Space",
    subtitle: "Where coffee, community and creativity come together",
    description:
      "The full website and ordering system for 3RD SPACE, a café and community hangout open daily from 8am to midnight. Guests browse the live menu by category, order online and track their order, collect food and drink vouchers, check events, see the gallery and post on the community board. Behind it sits an admin dashboard for the team, a directory of partner shops, and an Android POS app.",
    imageSrc: "/shots/3rdspace-home.jpg",
    video: "/videos/3rdspace.mp4",
    poster: "/videos/3rdspace.jpg",
    gallery: ["/shots/3rdspace-home.jpg", "/shots/3rdspace-menu.jpg", "/shots/3rdspace-store.jpg"],
    technologies: ["Next.js 15", "MongoDB", "Tailwind", "Framer Motion", "AWS S3", "Capacitor"],
    features: ["Online ordering + order tracking", "Digital vouchers", "Events, gallery & community board", "Admin dashboard + Android POS"],
    liveDemoLink: "https://www.3rdspace.shop",
    year: "2026",
    category: "Café / Web app",
    color: "#e9c46a",
    status: "Live",
  },
];

PROJECTS.splice(1, 0, ...EXTRA_PROJECTS);

export const WORK = [
  { image: "/pumpbot-experience.png", duration: "Jan 2024 — Sep 2024", company: "PUMPBOT", role: "Fullstack Developer", skills: ["Fullstack", "Figma", "Web Design"] },
  { image: "/svs-experience.png", duration: "Nov 2023 — Dec 2023", company: "Solana Vibe Station", role: "Fullstack Developer", skills: ["Web Design", "Web Development"] },
  { image: "/vyns-experience.png", duration: "Mar 2023 — Jul 2023", company: "Vyns", role: "Fullstack Developer", skills: ["Next.js", "Tailwind", "TypeScript"] },
];

export const STUDIES = [
  { image: "/au.png", duration: "2024 — Present", institution: "PHINMA-Araullo University", degree: "BS in Information Technology", details: "Web technologies and software development." },
  { image: "/maliwalo.png", duration: "2017 — 2019", institution: "Maliwalo Senior High School", degree: "Senior High School Diploma", details: "Specialized in front-end development." },
  { image: "/scholastica.png", duration: "2015 — 2017", institution: "Scholastica de Leau Mer Academy", degree: "High School Diploma", details: "Basic programming and minor subjects." },
];

export const STACK_GROUPS = [
  {
    group: "Frontend",
    items: [
      { name: "React", src: "/react.svg" },
      { name: "Next.js", src: "/nextjs.svg" },
      { name: "TypeScript", src: "/typescript.svg" },
      { name: "Tailwind CSS", src: "/tailwindcss.svg" },
      { name: "Framer Motion", src: "/stack/framer.svg" },
      { name: "Three.js", src: "/stack/threejs.svg" },
    ],
  },
  {
    group: "Backend & data",
    items: [
      { name: "Node.js", src: "/nodejs.png" },
      { name: "MongoDB", src: "/mongodb.png" },
      { name: "Upstash Redis", src: "/stack/upstash.svg" },
      { name: "AWS S3", src: "/stack/s3.svg" },
    ],
  },
  {
    group: "Web3",
    items: [{ name: "Solana", src: "/stack/solana.svg" }],
  },
  {
    group: "Mobile & games",
    items: [
      { name: "Capacitor", src: "/stack/capacitor.svg" },
      { name: "Android", src: "/stack/android.svg" },
      { name: "PWA", src: "/stack/pwa.svg" },
      { name: "Unity", src: "/stack/unity.svg" },
      { name: "C#", src: "/stack/csharp.svg" },
      { name: "Blender", src: "/stack/blender.svg" },
    ],
  },
  {
    group: "Design",
    items: [
      { name: "Figma", src: "/figma.svg" },
      { name: "shadcn/ui", src: "/shadcn.svg" },
    ],
  },
];

export const STACK = STACK_GROUPS.flatMap((g) => g.items);

export const STATS = [
  { n: 5, suffix: "+", label: "Years building" },
  { n: 38, suffix: "", label: "Public repos" },
  { n: 25, suffix: "", label: "Live sites" },
  { n: 7, suffix: "", label: "Chains in Wraith" },
];

export const NAV = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "numbers", label: "Numbers" },
  { id: "journey", label: "Journey" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];
