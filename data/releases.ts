/**
 * Music catalogue for JadoeFromTheTrap.
 *
 * Every own release below was read from Apple's public iTunes catalogue for
 * artist 1634685371 (release date, label credit, duration, artwork, track id)
 * and is linked to its Apple Music page. Spotify links are added only where the
 * album page was verified. Track durations are Apple's trackTimeMillis,
 * formatted as m:ss.
 *
 * Featured appearances (tracks by other artists that credit JadoeFromTheTrap)
 * live in FEATURES at the bottom of this file so "Music" and "Collaborations"
 * read from one source.
 */

export type ReleaseKind = "Single" | "Freestyle";

export interface ReleaseLink {
  platform: "Apple Music" | "Spotify";
  url: string;
}

export interface ReleaseCredit {
  /** Role as printed on the source, for example "Engineer" or "Producer". */
  role: string;
  /** Name as printed. Songwriter legal names are never reproduced on this site. */
  name: string;
  /** Optional extra detail printed on the same source page. */
  detail?: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface Release {
  slug: string;
  /** Title as shown on the release. */
  title: string;
  /** Title without the "(feat. ...)" suffix, for cards and headings. */
  shortTitle: string;
  kind: ReleaseKind;
  /** ISO date (UTC) of digital release. */
  releaseDate: string;
  artists: string[];
  features: string[];
  /** Phonographic copyright line shown on Apple Music. */
  label: string;
  duration: string;
  artworkUrl: string;
  links: ReleaseLink[];
  sourceUrl: string;
  /** Matching video entry slug in data/videos.ts, when an official video exists. */
  videoSlug?: string;
  /** Producer / engineer credits published on Shazam (from Apple Music credits). */
  credits?: ReleaseCredit[];
  /** One factual line used on cards and in metadata. */
  summary: string;
  /** Highlighted on the home page and music page. */
  featured?: boolean;
}

const apple = (albumId: number) => `https://music.apple.com/us/album/${albumId}`;
const spotify = (albumId: string) => `https://open.spotify.com/album/${albumId}`;
const art = (path: string) =>
  `https://is1-ssl.mzstatic.com/image/thumb/${path}/1000x1000bb.jpg`;

const LABEL_DK = "℗ 4117098 Records DK";
const LABEL_FTT = "℗ 2026 FROMTHETRAP Ent // Untitledexport Records";

export const RELEASES: Release[] = [
  {
    slug: "get-it-and-go",
    title: "Get it & go",
    shortTitle: "Get it & go",
    kind: "Single",
    releaseDate: "2022-07-17",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "1:45",
    artworkUrl: art("Music112/v4/2e/46/c1/2e46c111-7260-5eb4-bd6d-f9d053e66918/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1635012161) }],
    sourceUrl: apple(1635012161),
    videoSlug: "get-it-and-go",
    summary: "The first JadoeFromTheTrap single. An official music video followed five days later.",
  },
  {
    slug: "trap-season",
    title: "TRAP SEASON (feat. Cache capri)",
    shortTitle: "TRAP SEASON",
    kind: "Single",
    releaseDate: "2022-11-14",
    artists: ["JadoeFromTheTrap", "Cache Capri"],
    features: ["Cache Capri"],
    label: LABEL_DK,
    duration: "2:14",
    artworkUrl: art("Music122/v4/73/f8/05/73f80569-ff4b-81e8-eea0-e14c08a2cb71/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1654986724) }],
    sourceUrl: apple(1654986724),
    summary: "First released collaboration with Cache Capri. Both artists are credited on the single.",
  },
  {
    slug: "felony",
    title: "Felony",
    shortTitle: "Felony",
    kind: "Single",
    releaseDate: "2023-01-03",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "1:50",
    artworkUrl: art("Music113/v4/eb/32/4a/eb324a23-ade5-20e6-61fb-126c01d4c79e/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1663387901) }],
    sourceUrl: apple(1663387901),
    summary: "Solo single released 3 January 2023.",
  },
  {
    slug: "trap-back-open",
    title: "Trap Back Open",
    shortTitle: "Trap Back Open",
    kind: "Single",
    releaseDate: "2023-08-03",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "2:40",
    artworkUrl: art("Music126/v4/a5/31/80/a5318049-7338-f2f2-994f-24711688d547/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1701012933) }],
    sourceUrl: apple(1701012933),
    videoSlug: "trap-back-open",
    summary: "Single with an official video directed by Marcel Richardson and shot by BOSSWALD.",
  },
  {
    slug: "alright-ok",
    title: "Alright, ok (feat. Cache Capri)",
    shortTitle: "Alright, ok",
    kind: "Single",
    releaseDate: "2024-04-19",
    artists: ["JadoeFromTheTrap", "Cache Capri"],
    features: ["Cache Capri"],
    label: LABEL_DK,
    duration: "2:37",
    artworkUrl: art("Music211/v4/c0/a4/e2/c0a4e2e5-5837-250b-5da9-a59c522e6f5b/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1742361680) }],
    sourceUrl: apple(1742361680),
    videoSlug: "alright-ok",
    summary: "Second collaboration with Cache Capri. The official video premiered on 11 April 2024, eight days before the single.",
  },
  {
    slug: "slide-freestyle",
    title: "Slide (FREESTYLE)",
    shortTitle: "Slide (FREESTYLE)",
    kind: "Freestyle",
    releaseDate: "2024-10-31",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "1:47",
    artworkUrl: art("Music221/v4/b4/0f/b5/b40fb5c7-beac-1a90-27d8-be9db48d3b13/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1777766281) }],
    sourceUrl: apple(1777766281),
    summary: "Freestyle single released on 31 October 2024.",
  },
  {
    slug: "ceo",
    title: "CEO",
    shortTitle: "CEO",
    kind: "Single",
    releaseDate: "2025-01-07",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "2:14",
    artworkUrl: art("Music211/v4/42/47/2d/42472dbf-ed91-bc74-6d1d-dc7c43731054/artwork.jpg"),
    links: [
      { platform: "Apple Music", url: apple(1789853803) },
      { platform: "Spotify", url: spotify("3RId4YScHhnyuxvUYLfPFA") },
    ],
    sourceUrl: apple(1789853803),
    videoSlug: "ceo",
    credits: [
      {
        role: "Engineer",
        name: "Moe",
        sourceLabel: "Shazam",
        sourceUrl: "https://www.shazam.com/en-us/song/1789853804/ceo",
      },
    ],
    featured: true,
    summary: "Single and official music video, both released 7 January 2025. The video is credited to EliShotEm717.",
  },
  {
    slug: "bring-yo-friends",
    title: "Bring Yo Friends (feat. Lil Kurr)",
    shortTitle: "Bring Yo Friends",
    kind: "Single",
    releaseDate: "2025-03-25",
    artists: ["JadoeFromTheTrap", "Lil Kurr"],
    features: ["Lil Kurr"],
    label: LABEL_DK,
    duration: "3:06",
    artworkUrl: art("Music211/v4/7d/61/99/7d6199a4-9308-1f77-cfa4-1c62d4bdc71e/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1805065044) }],
    sourceUrl: apple(1805065044),
    videoSlug: "bring-yo-friend",
    credits: [
      {
        role: "Producer",
        name: "M.A.R Producer (M.A.R)",
        sourceLabel: "Shazam",
        sourceUrl: "https://www.shazam.com/song/1805065045/bring-yo-friends-feat-lil-kurr",
      },
    ],
    summary: "Single with Lil Kurr. The official \"Bring Yo Friend\" video arrived on 21 March 2025.",
  },
  {
    slug: "shot-o-clock",
    title: "Shot'O'Clock",
    shortTitle: "Shot'O'Clock",
    kind: "Single",
    releaseDate: "2025-06-26",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "1:47",
    artworkUrl: art("Music221/v4/b3/19/eb/b319eb28-57fd-ca9d-6f63-54de027c0da5/artwork.jpg"),
    links: [
      { platform: "Apple Music", url: apple(1823453002) },
      { platform: "Spotify", url: spotify("59oOj5Idcwng4SPtChsgkh") },
    ],
    sourceUrl: apple(1823453002),
    videoSlug: "shot-o-clock",
    summary: "Single released 26 June 2025. The official video, directed by Eli ShotEm and CM Ghapo, followed the next day.",
  },
  {
    slug: "3am",
    title: "3AM (feat. BuggUp)",
    shortTitle: "3AM",
    kind: "Single",
    releaseDate: "2025-08-06",
    artists: ["JadoeFromTheTrap", "BuggUp"],
    features: ["BuggUp"],
    label: LABEL_DK,
    duration: "1:37",
    artworkUrl: art("Music211/v4/78/ca/fc/78cafc1e-183d-7a61-c20d-0d2b2add9e8c/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1831639102) }],
    sourceUrl: apple(1831639102),
    summary: "Single with BuggUp, released 6 August 2025.",
  },
  {
    slug: "bops",
    title: "BOPS (feat. CelNoLackin)",
    shortTitle: "BOPS",
    kind: "Single",
    releaseDate: "2025-11-20",
    artists: ["JadoeFromTheTrap", "CelNoLackin"],
    features: ["CelNoLackin"],
    label: LABEL_DK,
    duration: "3:04",
    artworkUrl: art("Music211/v4/36/52/75/36527541-bf2a-8efd-c895-8cd833f6bcd8/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1855820775) }],
    sourceUrl: apple(1855820775),
    summary: "Single with CelNoLackin, released 20 November 2025.",
  },
  {
    slug: "how-you-doing",
    title: "How You Doing",
    shortTitle: "How You Doing",
    kind: "Single",
    releaseDate: "2026-02-23",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "2:03",
    artworkUrl: art("Music221/v4/53/30/1f/53301fa6-1fb7-642f-824a-6068572b236b/artwork.jpg"),
    links: [{ platform: "Apple Music", url: apple(1880323923) }],
    sourceUrl: apple(1880323923),
    videoSlug: "how-you-doing",
    summary: "Single released 23 February 2026. The official video, directed by EliShotEm717, premiered on 20 February 2026.",
  },
  {
    slug: "burn-me-out",
    title: "Burn me out",
    shortTitle: "Burn me out",
    kind: "Single",
    releaseDate: "2026-04-26",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "2:16",
    artworkUrl: art("Music211/v4/ef/b1/75/efb175a9-89d8-efa5-e587-54bb947b4b8b/artwork.jpg"),
    links: [
      { platform: "Apple Music", url: apple(6765829190) },
      { platform: "Spotify", url: spotify("0LMhdFGlKEsNatxx10LNg1") },
    ],
    sourceUrl: apple(6765829190),
    videoSlug: "burn-me-out",
    summary: "Single released 26 April 2026. An official audio track is published on the JadoeFromTheTrap Topic channel.",
  },
  {
    slug: "move-bitch",
    title: "Move Bitch (feat. Cache Capri)",
    shortTitle: "Move Bitch",
    kind: "Single",
    releaseDate: "2026-05-04",
    artists: ["JadoeFromTheTrap", "Cache Capri"],
    features: ["Cache Capri"],
    label: LABEL_DK,
    duration: "2:04",
    artworkUrl: art("Music221/v4/66/9d/ca/669dca85-e2a5-86e0-a036-7fa30661fdd0/artwork.jpg"),
    links: [
      { platform: "Apple Music", url: apple(6768151648) },
      { platform: "Spotify", url: spotify("26jYLLy83sCoOqwgFwitS4") },
    ],
    sourceUrl: apple(6768151648),
    videoSlug: "move-bitch-visualizer",
    summary: "Third collaboration with Cache Capri. The official visualizer was published on 10 May 2026.",
  },
  {
    slug: "okay",
    title: "OKAY!",
    shortTitle: "OKAY!",
    kind: "Single",
    releaseDate: "2026-05-23",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "1:48",
    artworkUrl: art("Music211/v4/72/a6/72/72a6720e-3434-eb88-d9a5-c80ef538798e/artwork.jpg"),
    links: [
      { platform: "Apple Music", url: apple(6773107191) },
      { platform: "Spotify", url: spotify("6Uz1kJNrSuX1N3Fepwc3s5") },
    ],
    sourceUrl: apple(6773107191),
    videoSlug: "okay-mic-performance",
    credits: [
      {
        role: "Production & Engineering",
        name: "Almighty Almighty",
        detail: "Also credited as producer and on bass drum",
        sourceLabel: "Shazam",
        sourceUrl: "https://www.shazam.com/en-us/song/6773107192/okay",
      },
    ],
    featured: true,
    summary: "Single released 23 May 2026. An Okay! mic performance was published on the official YouTube channel on 13 May 2026.",
  },
  {
    slug: "band-4-band",
    title: "BAND 4 BAND",
    shortTitle: "BAND 4 BAND",
    kind: "Single",
    releaseDate: "2026-07-15",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_DK,
    duration: "1:24",
    artworkUrl: art("Music221/v4/34/0d/69/340d69f7-dae9-8769-6ecf-b2c3f000da08/artwork.jpg"),
    links: [
      { platform: "Apple Music", url: apple(6791183714) },
      { platform: "Spotify", url: spotify("36Rbm7XoFLRJSFd7un2io7") },
    ],
    sourceUrl: apple(6791183714),
    videoSlug: "band-4-band",
    summary: "Single released 15 July 2026. The official video, shot by EliShotEm717, was published on 31 May 2025.",
  },
  {
    slug: "exotic",
    title: "Exotic",
    shortTitle: "Exotic",
    kind: "Single",
    releaseDate: "2026-11-06",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_FTT,
    duration: "2:23",
    artworkUrl: art("Music221/v4/a4/48/fd/a448fd67-711a-bf55-77bd-dfb6876628c9/712132275286_cover.jpg"),
    links: [
      { platform: "Apple Music", url: apple(6831715903) },
      { platform: "Spotify", url: spotify("4UIDb0ccomrsodFPFDuwTX") },
    ],
    sourceUrl: apple(6831715903),
    summary: "Single released 6 November 2026. The first release credited to FROMTHETRAP Ent // Untitledexport Records.",
  },
  {
    slug: "doing-enough",
    title: "Doing Enough",
    shortTitle: "Doing Enough",
    kind: "Single",
    releaseDate: "2026-11-20",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_FTT,
    duration: "2:10",
    artworkUrl: art("Music221/v4/89/57/6f/89576fdd-07a2-a01c-0d8c-bc4732c2d8dc/712132283076_cover.jpg"),
    links: [
      { platform: "Apple Music", url: apple(6835952682) },
      { platform: "Spotify", url: spotify("58ZEHxCdCZCsNCGX7ljIqu") },
    ],
    sourceUrl: apple(6835952682),
    videoSlug: "doing-enough",
    featured: true,
    summary: "Single released 20 November 2026. The official video, directed by Eli ShotEm, premiered on 18 December 2026.",
  },
  {
    slug: "stay-in-ya-lane",
    title: "Stay In Ya Lane",
    shortTitle: "Stay In Ya Lane",
    kind: "Single",
    releaseDate: "2026-12-04",
    artists: ["JadoeFromTheTrap"],
    features: [],
    label: LABEL_FTT,
    duration: "2:53",
    artworkUrl: art("Music221/v4/84/66/12/846612f6-a3ba-088f-c39c-703bad39efc4/712132311809_cover.jpg"),
    links: [
      { platform: "Apple Music", url: apple(6842042658) },
      { platform: "Spotify", url: spotify("5A7OY8850x1b1mvZVIp8s6") },
    ],
    sourceUrl: apple(6842042658),
    featured: true,
    summary: "Latest single, released 4 December 2026 on FROMTHETRAP Ent // Untitledexport Records.",
  },
];

/** Featured appearances: tracks by other artists that credit JadoeFromTheTrap. */
export interface FeatureAppearance {
  slug: string;
  trackTitle: string;
  albumTitle: string;
  hostArtist: string;
  featuredArtists: string[];
  releaseDate: string;
  duration: string;
  artworkUrl: string;
  links: ReleaseLink[];
  sourceUrl: string;
  videoSlug?: string;
  summary: string;
}

export const FEATURES: FeatureAppearance[] = [
  {
    slug: "show-me-dat",
    trackTitle: "Show me dat (feat. SMYKEENO & JadoeFromTheTrap)",
    albumTitle: "Upcoming Industry Plant",
    hostArtist: "Vic Taur",
    featuredArtists: ["SMYKEENO", "JadoeFromTheTrap"],
    releaseDate: "2025-11-10",
    duration: "1:25",
    artworkUrl: art("Music211/v4/3d/3a/09/3d3a09e8-cac5-f83d-6cd3-26f1ad6d3a6d/artwork.jpg"),
    links: [{ platform: "Apple Music", url: "https://music.apple.com/us/album/1853246863" }],
    sourceUrl: "https://music.apple.com/us/album/1853246863",
    summary: "Vic Taur track from the album Upcoming Industry Plant that features SMYKEENO and JadoeFromTheTrap.",
  },
  {
    slug: "presidental",
    trackTitle: "Presidental (feat. JadoeFromTheTrap)",
    albumTitle: "Better Days",
    hostArtist: "HBK Dinero",
    featuredArtists: ["JadoeFromTheTrap"],
    releaseDate: "2026-09-25",
    duration: "2:45",
    artworkUrl: art("Music221/v4/fe/4d/25/fe4d259c-94fd-a213-da0c-ab545c4adf9e/artwork.jpg"),
    links: [{ platform: "Apple Music", url: "https://music.apple.com/us/album/6815038666" }],
    sourceUrl: "https://music.apple.com/us/album/6815038666",
    videoSlug: "presidental",
    summary: "HBK Dinero track from the album Better Days, released 25 September 2026. The official video premiered on 27 September 2026.",
  },
];

// ---------------------------------------------------------------------------
// Helpers used by pages and components
// ---------------------------------------------------------------------------

export const RELEASES_NEWEST_FIRST: Release[] = [...RELEASES].sort(
  (a, b) => b.releaseDate.localeCompare(a.releaseDate),
);

export function getRelease(slug: string): Release | undefined {
  return RELEASES.find((r) => r.slug === slug);
}

export function getReleaseByVideoSlug(videoSlug: string): Release | undefined {
  return RELEASES.find((r) => r.videoSlug === videoSlug);
}

export function getFeature(slug: string): FeatureAppearance | undefined {
  return FEATURES.find((f) => f.slug === slug);
}

export function getFeatureByVideoSlug(videoSlug: string): FeatureAppearance | undefined {
  return FEATURES.find((f) => f.videoSlug === videoSlug);
}

export const LATEST_RELEASE: Release = RELEASES_NEWEST_FIRST[0];

/** Printed catalogue number for an own release, oldest pressing first: FTT–001 … */
export function releaseCatalog(slug: string): string {
  const i = RELEASES.findIndex((r) => r.slug === slug);
  return `FTT–${String((i < 0 ? 0 : i) + 1).padStart(3, "0")}`;
}

export const RELEASE_YEARS: number[] = Array.from(
  new Set(RELEASES.map((r) => Number(r.releaseDate.slice(0, 4)))),
).sort((a, b) => b - a);
