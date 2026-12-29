/**
 * Verified collaborators, featured appearances and crew credits.
 * Only credits shown on Apple Music releases, Shazam song pages (which carry
 * Apple Music credits) or official video titles are listed.
 * Collaborations do not imply management, label ownership or any other affiliation.
 */

import { RELEASES } from "./releases";

export interface CollabItem {
  title: string;
  date: string;
  role: string;
  /** Release in data/releases.ts (for own releases). */
  releaseSlug?: string;
  /** Featured appearance in data/releases.ts. */
  featureSlug?: string;
  /** Video entry in data/videos.ts. */
  videoSlug?: string;
  sourceUrl: string;
}

export interface Collaborator {
  slug: string;
  name: string;
  role: string;
  summary: string;
  items: CollabItem[];
}

export const COLLABORATORS: Collaborator[] = [
  {
    slug: "cache-capri",
    name: "Cache Capri",
    role: "Featured artist",
    summary:
      "Three released collaborations between 2022 and 2026, plus an official visualizer for the 2026 single. Apple Music credits Cache Capri as a featured artist on each single.",
    items: [
      {
        title: "TRAP SEASON (feat. Cache capri)",
        date: "2022-11-14",
        role: "Featured on the single",
        releaseSlug: "trap-season",
        sourceUrl: "https://music.apple.com/us/album/1654986724",
      },
      {
        title: "Alright, ok (feat. Cache Capri)",
        date: "2024-04-19",
        role: "Featured on the single and the official video",
        releaseSlug: "alright-ok",
        videoSlug: "alright-ok",
        sourceUrl: "https://music.apple.com/us/album/1742361680",
      },
      {
        title: "Move Bitch (feat. Cache Capri)",
        date: "2026-05-04",
        role: "Featured on the single and the official visualizer",
        releaseSlug: "move-bitch",
        videoSlug: "move-bitch-visualizer",
        sourceUrl: "https://music.apple.com/us/album/6768151648",
      },
    ],
  },
  {
    slug: "lil-kurr",
    name: "Lil Kurr",
    role: "Featured artist",
    summary: "Featured on the 2025 single \"Bring Yo Friends\" and its official music video.",
    items: [
      {
        title: "Bring Yo Friends (feat. Lil Kurr)",
        date: "2025-03-25",
        role: "Featured on the single and the official video",
        releaseSlug: "bring-yo-friends",
        videoSlug: "bring-yo-friend",
        sourceUrl: "https://music.apple.com/us/album/1805065044",
      },
    ],
  },
  {
    slug: "buggup",
    name: "BuggUp",
    role: "Featured artist",
    summary: "Featured on the 2025 single \"3AM\".",
    items: [
      {
        title: "3AM (feat. BuggUp)",
        date: "2025-08-06",
        role: "Featured on the single",
        releaseSlug: "3am",
        sourceUrl: "https://music.apple.com/us/album/1831639102",
      },
    ],
  },
  {
    slug: "celnolackin",
    name: "CelNoLackin",
    role: "Featured artist",
    summary: "Featured on the 2025 single \"BOPS\".",
    items: [
      {
        title: "BOPS (feat. CelNoLackin)",
        date: "2025-11-20",
        role: "Featured on the single",
        releaseSlug: "bops",
        sourceUrl: "https://music.apple.com/us/album/1855820775",
      },
    ],
  },
  {
    slug: "hbk-dinero",
    name: "HBK Dinero",
    role: "Host artist — JadoeFromTheTrap appears as a featured artist",
    summary:
      "JadoeFromTheTrap is credited as a featured artist on HBK Dinero's \"Presidental\", from the album Better Days.",
    items: [
      {
        title: "Presidental (feat. JadoeFromTheTrap)",
        date: "2026-09-25",
        role: "JadoeFromTheTrap featured on HBK Dinero's track and official video",
        featureSlug: "presidental",
        videoSlug: "presidental",
        sourceUrl: "https://music.apple.com/us/album/6815038666",
      },
    ],
  },
  {
    slug: "smykeeno",
    name: "SMYKEENO",
    role: "Co-featured artist",
    summary:
      "Shares the feature credit with JadoeFromTheTrap on Vic Taur's \"Show me dat\", from the album Upcoming Industry Plant.",
    items: [
      {
        title: "Show me dat (feat. SMYKEENO & JadoeFromTheTrap)",
        date: "2025-11-10",
        role: "Co-featured with JadoeFromTheTrap on Vic Taur's track",
        featureSlug: "show-me-dat",
        sourceUrl: "https://music.apple.com/us/album/1853246863",
      },
    ],
  },
  {
    slug: "vic-taur",
    name: "Vic Taur",
    role: "Host artist — JadoeFromTheTrap appears as a featured artist",
    summary:
      "Primary artist on \"Show me dat (feat. SMYKEENO & JadoeFromTheTrap)\", from the album Upcoming Industry Plant.",
    items: [
      {
        title: "Show me dat (feat. SMYKEENO & JadoeFromTheTrap)",
        date: "2025-11-10",
        role: "Vic Taur track featuring SMYKEENO and JadoeFromTheTrap",
        featureSlug: "show-me-dat",
        sourceUrl: "https://music.apple.com/us/album/1853246863",
      },
    ],
  },
];

/** Directors, videographers and publishers credited on official JadoeFromTheTrap videos. */
export interface CrewCredit {
  name: string;
  role: string;
  work: string;
  videoSlug: string;
  sourceUrl: string;
}

/**
 * Producer and engineer credits, derived from data/releases.ts so the detail
 * pages and this list stay one record. Songwriter legal names are not copied.
 */
export interface ProductionCredit {
  name: string;
  role: string;
  detail?: string;
  releaseSlug: string;
  releaseTitle: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const PRODUCTION_CREDITS: ProductionCredit[] = RELEASES.flatMap((r) =>
  (r.credits ?? []).map((c) => ({
    name: c.name,
    role: c.role,
    detail: c.detail,
    releaseSlug: r.slug,
    releaseTitle: r.title,
    sourceLabel: c.sourceLabel,
    sourceUrl: c.sourceUrl,
  })),
);

export const CREW_CREDITS: CrewCredit[] = [
  {
    name: "Eli ShotEm (EliShotEm717)",
    role: "Shot / directed",
    work: "CEO, BAND 4 BAND, How You Doing, Doing Enough",
    videoSlug: "ceo",
    sourceUrl: "https://www.youtube.com/watch?v=ZZiqy4pAZks",
  },
  {
    name: "Eli ShotEm & CM Ghapo",
    role: "Co-directors",
    work: "Shot'O'Clock",
    videoSlug: "shot-o-clock",
    sourceUrl: "https://www.youtube.com/watch?v=tI5DX9F-uxc",
  },
  {
    name: "Marcel Richardson",
    role: "Director",
    work: "TRAP BACK OPEN",
    videoSlug: "trap-back-open",
    sourceUrl: "https://www.youtube.com/watch?v=xgmnAxlQmkg",
  },
  {
    name: "BOSSWALD",
    role: "Shot",
    work: "TRAP BACK OPEN; \"Shot by BOSSWALD\" credit on the ALRIGHT, OK! video thumbnail",
    videoSlug: "trap-back-open",
    sourceUrl: "https://www.youtube.com/watch?v=xgmnAxlQmkg",
  },
  {
    name: "4x4 Productions",
    role: "Interviews",
    work: "Two interviews published in August and September 2026",
    videoSlug: "interview-cancer",
    sourceUrl: "https://www.youtube.com/watch?v=8voovb-HBvs",
  },
  {
    name: "TracksondaTrack",
    role: "Named in the video title",
    work: "Okay! (Mic Performance)",
    videoSlug: "okay-mic-performance",
    sourceUrl: "https://www.youtube.com/watch?v=zgFC2aloJh4",
  },
];
