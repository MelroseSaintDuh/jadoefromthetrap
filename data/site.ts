/**
 * Site-wide identity, navigation, social accounts and SEO defaults.
 * Single source of truth for anything that is not a release, video, collaboration,
 * gallery item or news entry.
 */

export interface NavItem {
  href: string;
  label: string;
  /** Short label used in tight desktop navigation. */
  short?: string;
}

export interface SocialAccount {
  platform: string;
  handle: string;
  url: string;
  note: string;
  /** Verification source for the account URL. */
  sourceUrl: string;
  primary?: boolean;
}

export const SITE = {
  name: "JadoeFromTheTrap",
  shortName: "Jadoe",
  wordmarkTop: "JADOE",
  wordmarkBottom: "FROMTHETRAP",
  tagline: "Hip-hop from the trap. Singles, videos and features since 2022.",
  description:
    "Official website for JadoeFromTheTrap: full discography, official music videos, career timeline, collaborations, gallery, news and booking contact. Every entry links to its source.",
  keywords: [
    "JadoeFromTheTrap",
    "Jadoe From The Trap",
    "JadoeFROMTHETRAP",
    "FROMTHETRAP Ent",
    "hip-hop",
    "rap",
    "Cache Capri",
    "Lil Kurr",
    "BuggUp",
    "CelNoLackin",
    "HBK Dinero",
    "SMYKEENO",
  ],
  locale: "en_US",
  twitterHandle: "",
  defaultTitle: "JadoeFromTheTrap — Official Website | Music, Videos, Career",
  titleTemplate: "%s | JadoeFromTheTrap",
  themeColor: "#0B0B0D",
  contactInboxFallbackLabel: "Contact",
  /** Label shown beside the site name in the footer and header. */
  eyebrow: "Hip-hop artist",
} as const;

export const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/music", label: "Music" },
  { href: "/videos", label: "Videos" },
  { href: "/career", label: "Career" },
  { href: "/collaborations", label: "Collabs", short: "Collabs" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
  { href: "/socials", label: "Socials" },
];

export const FOOTER_EXPLORE: NavItem[] = [
  { href: "/music", label: "Music" },
  { href: "/videos", label: "Videos" },
  { href: "/career", label: "Career" },
  { href: "/collaborations", label: "Collaborations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
  { href: "/socials", label: "Socials" },
];

/**
 * Verified official accounts. Each URL was opened or confirmed on the linked
 * platform while building this site (see README for the verification notes).
 */
export const SOCIALS: SocialAccount[] = [
  {
    platform: "Instagram",
    handle: "@jadoefromthetrap_",
    url: "https://www.instagram.com/jadoefromthetrap_/",
    note: "Display name TRAAAAP, category Artist. About 17.9K followers and 80 posts (seen 29 December 2026). Pinned posts include the full “Okay!” mic performance and the TracksondaTrack episode 720 performance. The bio also lists the features and bookings contact and links Threads.",
    sourceUrl: "https://www.instagram.com/jadoefromthetrap_/",
    primary: true,
  },
  {
    platform: "Threads",
    handle: "@jadoefromthetrap_",
    url: "https://www.threads.com/@jadoefromthetrap_",
    note: "Linked from her Instagram bio.",
    sourceUrl: "https://www.instagram.com/jadoefromthetrap_/",
  },
  {
    platform: "YouTube",
    handle: "@jadoefromthetrap",
    url: "https://www.youtube.com/@jadoefromthetrap",
    note: "Official music videos, the MOVE B!TCH visualizer and the Okay! mic performance.",
    sourceUrl: "https://www.youtube.com/channel/UCYMatSXnTOMF8XRYM3qM4NA",
    primary: true,
  },
  {
    platform: "Spotify",
    handle: "JadoeFromTheTrap",
    url: "https://open.spotify.com/artist/4RVOaUAXQ8fXlImczFXjoi",
    note: "Artist profile and singles.",
    sourceUrl: "https://open.spotify.com/artist/4RVOaUAXQ8fXlImczFXjoi",
    primary: true,
  },
  {
    platform: "Apple Music",
    handle: "JadoeFromTheTrap",
    url: "https://music.apple.com/us/artist/jadoefromthetrap/1634685371",
    note: "Artist profile with the full single catalogue and featured appearances.",
    sourceUrl: "https://music.apple.com/us/artist/jadoefromthetrap/1634685371",
    primary: true,
  },
  {
    platform: "Amazon Music",
    handle: "JadoeFromTheTrap",
    url: "https://music.amazon.com/artists/B0B6M9Y8CJ/jadoefromthetrap",
    note: "Artist store page supplied by the owner.",
    sourceUrl: "https://music.amazon.com/artists/B0B6M9Y8CJ/jadoefromthetrap",
    primary: true,
  },
  {
    platform: "Audiomack",
    handle: "JadoeFROMTHETRAP",
    url: "https://audiomack.com/jadoefromthetrap",
    note: "Free streaming profile.",
    sourceUrl: "https://audiomack.com/jadoefromthetrap",
  },
  {
    platform: "Beatport",
    handle: "JadoeFROMTHETRAP",
    url: "https://www.beatport.com/artist/jadoefromthetrap/2504358",
    note: "Listings for the 2026 singles credited to FROMTHETRAP Ent // Untitledexport Records.",
    sourceUrl: "https://www.beatport.com/label/fromthetrap-ent-untitledexport-records/403700/tracks",
  },
];

/**
 * Public features and bookings contact listed in her own Instagram bio
 * (seen 29 December 2026): "Features & bookings contact @kapodasmacker or
 * email: JadoeTrap00@gmail.com".
 */
export const BOOKING_CONTACT = {
  label: "Features & bookings",
  instagramHandle: "@kapodasmacker",
  instagramUrl: "https://www.instagram.com/kapodasmacker/",
  email: "JadoeTrap00@gmail.com",
  sourceUrl: "https://www.instagram.com/jadoefromthetrap_/",
} as const;

export const CONTACT_TOPICS = [
  { value: "booking", label: "Booking / live show" },
  { value: "business", label: "Business / brand inquiry" },
  { value: "press", label: "Press / interview" },
  { value: "collaboration", label: "Music collaboration" },
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number]["value"];
