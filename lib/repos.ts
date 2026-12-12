// Snapshot of github.com/yur1-dev (public repos).
export type Repo = { owner?: string; name: string; lang: string | null; created: string; pushed: string; live: string | null; desc: string | null };
const MAIN: Repo[] = [
  {"name": "phinviet-landing", "lang": "TypeScript", "created": "2026-12-12", "pushed": "2026-12-12", "live": "https://phinviet-landing.vercel.app", "desc": null},
  {"name": "koka", "lang": "TypeScript", "created": "2025-10-20", "pushed": "2026-10-30", "live": null, "desc": null},
  {"name": "yur1.lms", "lang": "TypeScript", "created": "2026-09-27", "pushed": "2026-09-27", "live": "https://yur1-lms.vercel.app", "desc": null},
  {"name": "trenchers-terminal", "lang": "TypeScript", "created": "2025-09-07", "pushed": "2026-08-24", "live": null, "desc": null},
  {"name": "lore-pos", "lang": "TypeScript", "created": "2026-08-19", "pushed": "2026-08-19", "live": null, "desc": null},
  {"name": "shoepreme", "lang": "TypeScript", "created": "2026-06-24", "pushed": "2026-07-11", "live": "https://shoepreme.vercel.app", "desc": null},
  {"name": "yur1.dev", "lang": "TypeScript", "created": "2025-01-20", "pushed": "2026-05-29", "live": "https://yur1-dev.vercel.app", "desc": null},
  {"name": "vyns-app", "lang": "TypeScript", "created": "2026-01-25", "pushed": "2026-03-28", "live": "https://vyns-app.vercel.app", "desc": null},
  {"name": "urban-grail-app", "lang": "TypeScript", "created": "2026-03-21", "pushed": "2026-03-27", "live": "https://urban-grail.vercel.app", "desc": null},
  {"name": "wraith-app", "lang": "TypeScript", "created": "2026-02-17", "pushed": "2026-02-28", "live": "https://wraith-app.vercel.app", "desc": null},
  {"name": "lireon", "lang": "TypeScript", "created": "2025-12-01", "pushed": "2025-12-03", "live": "https://lireon.vercel.app", "desc": null},
  {"name": "vello-protocol", "lang": null, "created": "2025-10-23", "pushed": "2025-10-23", "live": "https://vello-protocol.vercel.app", "desc": "Chain Abstraction MPC"},
  {"name": "pnl-trading", "lang": "TypeScript", "created": "2025-10-15", "pushed": "2025-10-16", "live": null, "desc": null},
  {"name": "pnl-journal", "lang": "TypeScript", "created": "2025-10-14", "pushed": "2025-10-15", "live": "https://pnl-journal.vercel.app", "desc": null},
  {"name": "notpumpfun", "lang": null, "created": "2025-09-18", "pushed": "2025-09-18", "live": "https://notpumpfun.vercel.app", "desc": null},
  {"name": "pumpbot", "lang": "Python", "created": "2025-02-05", "pushed": "2025-09-14", "live": null, "desc": null},
  {"name": "lockd", "lang": "TypeScript", "created": "2025-09-13", "pushed": "2025-09-13", "live": "https://lockd-rust.vercel.app", "desc": null},
  {"name": "maps-token", "lang": "TypeScript", "created": "2025-08-15", "pushed": "2025-08-26", "live": null, "desc": null},
  {"name": "stims", "lang": "TypeScript", "created": "2025-03-17", "pushed": "2025-08-24", "live": null, "desc": null},
  {"name": "rei9", "lang": "TypeScript", "created": "2025-08-06", "pushed": "2025-08-12", "live": "https://rei9.vercel.app", "desc": null},
  {"name": "proj", "lang": "JavaScript", "created": "2025-07-30", "pushed": "2025-07-30", "live": "https://proj-wheat-sigma.vercel.app", "desc": null},
  {"name": "portf", "lang": "TypeScript", "created": "2025-07-30", "pushed": "2025-07-30", "live": "https://portf-jet.vercel.app", "desc": null},
  {"name": "moonbot-click", "lang": "TypeScript", "created": "2025-07-28", "pushed": "2025-07-29", "live": "https://moonbot-click-2133.vercel.app", "desc": null},
  {"name": "connect-rainbow", "lang": "TypeScript", "created": "2025-04-15", "pushed": "2025-04-15", "live": null, "desc": null},
  {"name": "rainbowkit-next", "lang": "TypeScript", "created": "2025-04-13", "pushed": "2025-04-13", "live": "https://rainbowkit-next.vercel.app", "desc": null},
  {"name": "herny", "lang": "HTML", "created": "2025-04-12", "pushed": "2025-04-12", "live": "https://herny.vercel.app", "desc": null},
  {"name": "vincent", "lang": "HTML", "created": "2025-04-12", "pushed": "2025-04-12", "live": "https://vincent-one.vercel.app", "desc": null},
  {"name": "jasmine", "lang": "CSS", "created": "2025-04-01", "pushed": "2025-04-09", "live": "https://jasmine-eight.vercel.app", "desc": null},
  {"name": "ramskie", "lang": "CSS", "created": "2025-04-02", "pushed": "2025-04-02", "live": "https://ramskie.vercel.app", "desc": null},
  {"name": "lev1", "lang": "CSS", "created": "2025-04-01", "pushed": "2025-04-01", "live": "https://lev1.vercel.app", "desc": null},
  {"name": "lotus", "lang": null, "created": "2025-03-31", "pushed": "2025-03-31", "live": null, "desc": null},
  {"name": "portfolio", "lang": null, "created": "2025-03-28", "pushed": "2025-03-28", "live": null, "desc": null},
  {"name": "healthcarescheduler", "lang": null, "created": "2025-03-23", "pushed": "2025-03-23", "live": null, "desc": null},
  {"name": "coreloop", "lang": "TypeScript", "created": "2025-03-23", "pushed": "2025-03-23", "live": "https://coreloop-lilac.vercel.app", "desc": null},
  {"name": "stim", "lang": "CSS", "created": "2025-03-17", "pushed": "2025-03-17", "live": "https://stim-black.vercel.app", "desc": null},
  {"name": "bento-ui", "lang": "TypeScript", "created": "2025-02-17", "pushed": "2025-02-17", "live": null, "desc": null},
  {"name": "yur1-dev", "lang": null, "created": "2025-02-15", "pushed": "2025-02-17", "live": null, "desc": null},
  {"name": "svs-website", "lang": "JavaScript", "created": "2025-02-16", "pushed": "2025-02-16", "live": "https://solanavibestation.vercel.app", "desc": null},
  {"name": "puponsol", "lang": "CSS", "created": "2025-02-16", "pushed": "2025-02-16", "live": "https://puponsol.vercel.app", "desc": null},
];

// First GitHub account (Rii1126, opened Dec 2021): the early work, 2022 to 2024. Own repos only, forks left out.
const EARLY: Repo[] = [
  { name: "smartcontract", lang: null, created: "2022-03-01", pushed: "2022-03-01", live: null, desc: null },
  { name: "yuridesigns-xyz", lang: "CSS", created: "2022-11-08", pushed: "2023-02-11", live: null, desc: null },
  { name: "shin.acads.github.io", lang: "HTML", created: "2022-11-12", pushed: "2022-11-12", live: null, desc: null },
  { name: "coinmarket-cap-clone", lang: "TypeScript", created: "2023-01-19", pushed: "2023-01-19", live: null, desc: null },
  { name: "-mcaps", lang: null, created: "2023-01-22", pushed: "2023-01-22", live: null, desc: null },
  { name: "yuri-designs", lang: "TypeScript", created: "2024-02-13", pushed: "2024-02-13", live: "https://yuri-designs.vercel.app", desc: null },
  { name: "nicknosenose", lang: "HTML", created: "2024-03-11", pushed: "2024-03-14", live: "https://nicknosenose.vercel.app", desc: null },
  { name: "pup-landing", lang: "CSS", created: "2024-03-22", pushed: "2024-03-26", live: "https://pup-landing.vercel.app", desc: null },
  { name: "duchiwifhat-landing", lang: "CSS", created: "2024-03-24", pushed: "2024-03-25", live: "https://duchiwifhat-landing.vercel.app", desc: null },
  { name: "migs", lang: null, created: "2024-04-21", pushed: "2024-04-21", live: null, desc: null },
  { name: "ufuy", lang: null, created: "2024-04-21", pushed: "2024-04-21", live: null, desc: null },
  { name: "test-svs", lang: "JavaScript", created: "2024-08-24", pushed: "2024-08-24", live: "https://test-svs.vercel.app", desc: null },
  { name: "test-svs-website", lang: null, created: "2024-08-26", pushed: "2024-08-26", live: null, desc: null },
  { name: "svs-portal", lang: "JavaScript", created: "2024-09-11", pushed: "2024-09-12", live: "https://svs-portal-one.vercel.app", desc: null },
].map((x) => ({ ...x, owner: "Rii1126" }));

export const OWNERS = { main: "yur1-dev", early: "Rii1126" } as const;
export const MAIN_REPOS: Repo[] = MAIN.map((x) => ({ ...x, owner: OWNERS.main }));
export const EARLY_REPOS: Repo[] = EARLY;
export const REPOS: Repo[] = [...MAIN_REPOS, ...EARLY_REPOS];
