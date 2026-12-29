/**
 * Official video archive for JadoeFromTheTrap.
 *
 * Upload dates for the official channel come from the channel RSS feed
 * (channel UCYMatSXnTOMF8XRYM3qM4NA). Dates for other channels come from each
 * watch page. Credits are taken from the exact video titles and, where stated,
 * the publisher's description. Thumbnails are the official YouTube thumbnails.
 */

export type VideoCategory =
  | "music-video"
  | "visualizer"
  | "performance"
  | "audio"
  | "interview";

export interface VideoItem {
  slug: string;
  /** Exact or lightly tidied video title. */
  title: string;
  /** Short title used on cards and headings. */
  displayTitle: string;
  youtubeId: string;
  /** ISO date of upload or premiere. */
  uploadDate: string;
  category: VideoCategory;
  /** Channel that published the video. */
  channel: string;
  channelUrl: string;
  official: boolean;
  /** Credits stated in the title/description, shown verbatim. */
  credits: string[];
  description: string;
  sourceUrl: string;
  /** Link to the related release in data/releases.ts (own or featured). */
  releaseSlug?: string;
  featureSlug?: string;
  /** Custom thumbnail when maxresdefault is not published. */
  thumbnailUrl?: string;
  featured?: boolean;
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const ytThumb = (id: string, quality: "maxresdefault" | "hqdefault" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${quality}.jpg`;

const OWN_CHANNEL = "JadoeFromTheTrap";
const OWN_CHANNEL_URL = "https://www.youtube.com/@jadoefromthetrap";

export const VIDEOS: VideoItem[] = [
  {
    slug: "get-it-and-go",
    title: "JadoeFromTheTrap - Get It & Go (Official Music Video)",
    displayTitle: "Get It & Go",
    youtubeId: "M76atpLn22k",
    uploadDate: "2022-07-22",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: [],
    description:
      "Official music video for \"Get it & go\", published on the JadoeFromTheTrap channel on 22 July 2022, five days after the single.",
    sourceUrl: yt("M76atpLn22k"),
    releaseSlug: "get-it-and-go",
  },
  {
    slug: "stand-on-it",
    title: "JadoeFromTheTrap - Stand On It (Official Music Video)",
    displayTitle: "Stand On It",
    youtubeId: "C9SsUxJys2M",
    uploadDate: "2022-10-22",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: [],
    description:
      "Official music video published on the JadoeFromTheTrap channel on 22 October 2022.",
    sourceUrl: yt("C9SsUxJys2M"),
  },
  {
    slug: "princess-diana-freestyle",
    title: "JadoeFromTheTrap - Princess Diana Freestyle' official video",
    displayTitle: "Princess Diana Freestyle",
    youtubeId: "3vEo06_zOC0",
    uploadDate: "2023-05-27",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: [],
    description:
      "Freestyle video published on the JadoeFromTheTrap channel on 27 May 2023.",
    sourceUrl: yt("3vEo06_zOC0"),
  },
  {
    slug: "trap-back-open",
    title: "JADOE FROMTHETRAP - TRAP BACK OPEN (OFFICIAL VIDEO)",
    displayTitle: "TRAP BACK OPEN",
    youtubeId: "xgmnAxlQmkg",
    uploadDate: "2023-07-28",
    category: "music-video",
    channel: "7ViewsBOSSWALD",
    channelUrl: "https://www.youtube.com/@brandonosswald2",
    official: false,
    credits: ["Directed by Marcel Richardson", "Shot by BOSSWALD"],
    description:
      "Official video for \"Trap Back Open\", premiered on the 7ViewsBOSSWALD channel on 28 July 2023, ahead of the single's digital release on 3 August 2023.",
    sourceUrl: yt("xgmnAxlQmkg"),
    releaseSlug: "trap-back-open",
  },
  {
    slug: "alright-ok",
    title: "JadoeFromTheTrap FT. Caché Capri - ALRIGHT, OK! (Official music video)",
    displayTitle: "ALRIGHT, OK! (ft. Caché Capri)",
    youtubeId: "gdPd4dDyF-o",
    uploadDate: "2024-04-11",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Shot by BOSSWALD"],
    description:
      "Official video for \"Alright, ok (feat. Cache Capri)\", published on the JadoeFromTheTrap channel on 11 April 2024. The video thumbnail carries the credit \"Shot by BOSSWALD\".",
    sourceUrl: yt("gdPd4dDyF-o"),
    releaseSlug: "alright-ok",
  },
  {
    slug: "do-it",
    title: "JadoeFromTheTrap - 'Do It' (OFFICIAL MUSIC VIDEO)",
    displayTitle: "Do It",
    youtubeId: "AexylzBC6Vs",
    uploadDate: "2024-06-15",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: [],
    description:
      "Official music video published on the JadoeFromTheTrap channel on 15 June 2024.",
    sourceUrl: yt("AexylzBC6Vs"),
    thumbnailUrl: ytThumb("AexylzBC6Vs", "hqdefault"),
  },
  {
    slug: "ceo",
    title: "JadoeFromTheTrap - CEO (Official Music Video)(Shot By. @EliShotEm717)",
    displayTitle: "CEO",
    youtubeId: "ZZiqy4pAZks",
    uploadDate: "2025-01-07",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Shot by EliShotEm717"],
    description:
      "Official music video for \"CEO\", published on the same day as the single, 7 January 2025. The title credits EliShotEm717.",
    sourceUrl: yt("ZZiqy4pAZks"),
    releaseSlug: "ceo",
    featured: true,
  },
  {
    slug: "bring-yo-friend",
    title: "JadoeFromTheTrap - Bring Yo Friend Feat. Lil Kurr (Official Music Video)",
    displayTitle: "Bring Yo Friend (ft. Lil Kurr)",
    youtubeId: "mRl0PKNEud8",
    uploadDate: "2025-03-21",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Featuring Lil Kurr"],
    description:
      "Official video for \"Bring Yo Friends\", published on the JadoeFromTheTrap channel on 21 March 2025, four days before the single.",
    sourceUrl: yt("mRl0PKNEud8"),
    releaseSlug: "bring-yo-friends",
  },
  {
    slug: "band-4-band",
    title: "JadoeFromTheTrap - Band 4 Band (Official Music Video)(Shot By. @EliShotEm717)",
    displayTitle: "BAND 4 BAND",
    youtubeId: "8uQlaYU3_Gk",
    uploadDate: "2025-05-31",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Shot by EliShotEm717"],
    description:
      "Official music video published on the JadoeFromTheTrap channel on 31 May 2025. The single followed on 15 July 2026.",
    sourceUrl: yt("8uQlaYU3_Gk"),
    releaseSlug: "band-4-band",
  },
  {
    slug: "shot-o-clock",
    title: "JadoeFromTheTrap - ShotOClock (Official Music Video) (Dir. Eli ShotEm & CM Ghapo)",
    displayTitle: "Shot'O'Clock",
    youtubeId: "tI5DX9F-uxc",
    uploadDate: "2025-06-27",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Directed by Eli ShotEm & CM Ghapo"],
    description:
      "Official music video for \"Shot'O'Clock\", published on 27 June 2025, the day after the single.",
    sourceUrl: yt("tI5DX9F-uxc"),
    releaseSlug: "shot-o-clock",
  },
  {
    slug: "how-you-doing",
    title: "JadoeFromTheTrap - How You Doing (Official Music Video) (Dir. By.@EliShotEm717)",
    displayTitle: "How You Doing",
    youtubeId: "m4Zzqesiemc",
    uploadDate: "2026-02-20",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Directed by EliShotEm717"],
    description:
      "Official music video for \"How You Doing\", published on the JadoeFromTheTrap channel on 20 February 2026, three days before the single.",
    sourceUrl: yt("m4Zzqesiemc"),
    releaseSlug: "how-you-doing",
  },
  {
    slug: "burn-me-out",
    title: "Burn me out",
    displayTitle: "Burn me out (Official audio)",
    youtubeId: "O_WJVJ1Dzko",
    uploadDate: "2026-04-29",
    category: "audio",
    channel: "JadoeFromTheTrap - Topic",
    channelUrl: "https://www.youtube.com/channel/UClUg5jZN_6oQ029PNlAx3eQ",
    official: true,
    credits: [],
    description:
      "Official audio for \"Burn me out\", published on the JadoeFromTheTrap Topic channel on 29 April 2026, three days after the single.",
    sourceUrl: yt("O_WJVJ1Dzko"),
    releaseSlug: "burn-me-out",
  },
  {
    slug: "move-bitch-visualizer",
    title: "Jadoefromthetrap ft Cache Capri 'MOVE B!TCH' official visualizer",
    displayTitle: "MOVE B!TCH (ft. Cache Capri) — Official Visualizer",
    youtubeId: "w2bzMcWBtp0",
    uploadDate: "2026-05-10",
    category: "visualizer",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Featuring Cache Capri"],
    description:
      "Official visualizer for \"Move Bitch (feat. Cache Capri)\", published as a YouTube Short on the JadoeFromTheTrap channel on 10 May 2026.",
    sourceUrl: "https://www.youtube.com/shorts/w2bzMcWBtp0",
    releaseSlug: "move-bitch",
  },
  {
    slug: "okay-mic-performance",
    title: "JadoeFromTheTrap- Okay! (Mic Performance) TracksondaTrack",
    displayTitle: "Okay! (Mic Performance)",
    youtubeId: "zgFC2aloJh4",
    uploadDate: "2026-05-13",
    category: "performance",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Published with TracksondaTrack"],
    description:
      "Mic performance of \"OKAY!\", published on the JadoeFromTheTrap channel on 13 May 2026, ten days before the single.",
    sourceUrl: yt("zgFC2aloJh4"),
    releaseSlug: "okay",
  },
  {
    slug: "presidental",
    title: "HBK Dinero - Presidential Feat. JadoeFromTheTrap (Official Music Video)",
    displayTitle: "Presidental (HBK Dinero, ft. JadoeFromTheTrap)",
    youtubeId: "LLM4cE_q5nA",
    uploadDate: "2026-09-27",
    category: "music-video",
    channel: "HBK Dinero",
    channelUrl: "https://www.youtube.com/@hbkdinero",
    official: false,
    credits: ["HBK Dinero featuring JadoeFromTheTrap"],
    description:
      "Official video for HBK Dinero's \"Presidental (feat. JadoeFromTheTrap)\", premiered on the HBK Dinero channel on 27 September 2026.",
    sourceUrl: yt("LLM4cE_q5nA"),
    featureSlug: "presidental",
  },
  {
    slug: "doing-enough",
    title: "JadoeFromTheTrap - Doing Enough (Official Music Video) (Dir. Eli ShotEm)",
    displayTitle: "Doing Enough",
    youtubeId: "-akgJmepUGI",
    uploadDate: "2026-12-18",
    category: "music-video",
    channel: OWN_CHANNEL,
    channelUrl: OWN_CHANNEL_URL,
    official: true,
    credits: ["Directed by Eli ShotEm"],
    description:
      "Official music video for \"Doing Enough\", published on the JadoeFromTheTrap channel on 18 December 2026.",
    sourceUrl: yt("-akgJmepUGI"),
    releaseSlug: "doing-enough",
    featured: true,
  },
  {
    slug: "interview-cancer",
    title:
      "JadoeFromTheTrap: Battling Cancer at 25, Burying Friends, and Building Herself Back From Nothing",
    displayTitle: "Battling Cancer at 25, Burying Friends, and Building Herself Back From Nothing",
    youtubeId: "8voovb-HBvs",
    uploadDate: "2026-08-31",
    category: "interview",
    channel: "4x4 Productions",
    channelUrl: "https://www.youtube.com/@4x4shotthat",
    official: false,
    credits: ["Interview by 4x4 Productions"],
    description:
      "Interview with JadoeFromTheTrap published by 4x4 Productions on 31 August 2026. The subject of the episode is stated in its title.",
    sourceUrl: yt("8voovb-HBvs"),
  },
  {
    slug: "interview-chief-keef",
    title: "JadoeFromTheTrap on Chief Keef & Lil Durk Shaping Her, Gravitating to West Coast Sound",
    displayTitle: "On Chief Keef & Lil Durk Shaping Her, Gravitating to West Coast Sound",
    youtubeId: "YNudFaaOM2g",
    uploadDate: "2026-09-18",
    category: "interview",
    channel: "4x4 Productions",
    channelUrl: "https://www.youtube.com/@4x4shotthat",
    official: false,
    credits: ["Interview by 4x4 Productions"],
    description:
      "Interview with JadoeFromTheTrap published by 4x4 Productions on 18 September 2026.",
    sourceUrl: yt("YNudFaaOM2g"),
  },
];

export const VIDEO_CATEGORY_LABEL: Record<VideoCategory, string> = {
  "music-video": "Music video",
  visualizer: "Visualizer",
  performance: "Mic performance",
  audio: "Official audio",
  interview: "Interview",
};

export const VIDEO_CATEGORIES: VideoCategory[] = [
  "music-video",
  "visualizer",
  "performance",
  "audio",
  "interview",
];

export const VIDEOS_NEWEST_FIRST: VideoItem[] = [...VIDEOS].sort(
  (a, b) => b.uploadDate.localeCompare(a.uploadDate),
);

/** Printed catalogue number for a video, oldest upload first: FTV–001 … */
export function videoCatalog(slug: string): string {
  const sorted = [...VIDEOS].sort((a, b) => a.uploadDate.localeCompare(b.uploadDate));
  const i = sorted.findIndex((v) => v.slug === slug);
  return `FTV–${String((i < 0 ? 0 : i) + 1).padStart(3, "0")}`;
}

export function getVideo(slug: string): VideoItem | undefined {
  return VIDEOS.find((v) => v.slug === slug);
}

export function videoThumbnail(video: VideoItem, quality: "maxresdefault" | "hqdefault" = "maxresdefault"): string {
  return video.thumbnailUrl ?? ytThumb(video.youtubeId, quality);
}

export const LATEST_VIDEO: VideoItem = VIDEOS_NEWEST_FIRST[0];
