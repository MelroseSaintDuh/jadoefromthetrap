/**
 * Playable previews for the persistent music player.
 *
 * Generated once on 29 December 2026 from Apple's public iTunes lookup API
 * (https://itunes.apple.com/lookup?id=<albumId>&entity=song&country=US).
 * Each entry carries the official 30-second Apple Music preview clip
 * (previewUrl) and the track's own Apple Music link. Audio is streamed from
 * Apple's servers; this site does not host or download any audio file.
 *
 * A release with no preview clip simply has no entry here.
 */

export type PlayerTrackKind = "Single" | "Freestyle" | "Feature";

export interface PlayerTrack {
  /** Apple Music track id. */
  id: string;
  /** Release or feature slug used on this site. */
  slug: string;
  title: string;
  artist: string;
  releaseTitle: string;
  kind: PlayerTrackKind;
  releaseDate: string;
  featuring: string[];
  durationMs: number;
  /** Full track length as m:ss. The preview clip itself is 30 seconds. */
  duration: string;
  artworkUrl: string;
  /** Official 30-second preview clip from Apple Music. */
  previewUrl: string;
  /** The track's own Apple Music link. */
  appleMusicUrl: string;
  /** Page on this site for the release or feature. */
  releaseHref: string;
  videoSlug?: string;
}

export const PLAYER_TRACKS: PlayerTrack[] = [
  {
    "id": "6842042660",
    "slug": "stay-in-ya-lane",
    "title": "Stay In Ya Lane",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Stay In Ya Lane",
    "kind": "Single",
    "releaseDate": "2026-12-04",
    "featuring": [],
    "durationMs": 173376,
    "duration": "2:53",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/84/66/12/846612f6-a3ba-088f-c39c-703bad39efc4/712132311809_cover.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ac/8a/bf/ac8abfa3-9943-4f7d-6383-0e11eda5afdb/mzaf_2125762794436635769.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/stay-in-ya-lane/6842042658?i=6842042660&uo=4",
    "releaseHref": "/music/stay-in-ya-lane"
  },
  {
    "id": "6835952684",
    "slug": "doing-enough",
    "title": "Doing Enough",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Doing Enough",
    "kind": "Single",
    "releaseDate": "2026-11-20",
    "featuring": [],
    "durationMs": 129936,
    "duration": "2:10",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/89/57/6f/89576fdd-07a2-a01c-0d8c-bc4732c2d8dc/712132283076_cover.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/da/b7/04/dab70419-8577-897e-1d49-2aa47e9eddc8/mzaf_14400649257915378254.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/doing-enough/6835952682?i=6835952684&uo=4",
    "releaseHref": "/music/doing-enough",
    "videoSlug": "doing-enough"
  },
  {
    "id": "6831715904",
    "slug": "exotic",
    "title": "Exotic",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Exotic",
    "kind": "Single",
    "releaseDate": "2026-11-06",
    "featuring": [],
    "durationMs": 142800,
    "duration": "2:23",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a4/48/fd/a448fd67-711a-bf55-77bd-dfb6876628c9/712132275286_cover.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e5/47/6b/e5476ba5-1eb2-d819-9587-edb04121946c/mzaf_13334633259284008154.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/exotic/6831715903?i=6831715904&uo=4",
    "releaseHref": "/music/exotic"
  },
  {
    "id": "6815038677",
    "slug": "presidental",
    "title": "Presidental",
    "artist": "HBK Dinero",
    "releaseTitle": "Better Days",
    "kind": "Feature",
    "releaseDate": "2026-09-25",
    "featuring": [
      "JadoeFromTheTrap"
    ],
    "durationMs": 164963,
    "duration": "2:45",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fe/4d/25/fe4d259c-94fd-a213-da0c-ab545c4adf9e/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ee/b1/fa/eeb1faec-f4d7-880d-aed2-5aee055b4f14/mzaf_5284076684110014793.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/presidental-feat-jadoefromthetrap/6815038666?i=6815038677&uo=4",
    "releaseHref": "/collaborations#presidental",
    "videoSlug": "presidental"
  },
  {
    "id": "6791183715",
    "slug": "band-4-band",
    "title": "BAND 4 BAND",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "BAND 4 BAND",
    "kind": "Single",
    "releaseDate": "2026-07-15",
    "featuring": [],
    "durationMs": 84078,
    "duration": "1:24",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/0d/69/340d69f7-dae9-8769-6ecf-b2c3f000da08/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/44/16/9d/44169d06-8ebd-4ddf-4f1d-2023f7aca9f2/mzaf_16479403547291435924.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/band-4-band/6791183714?i=6791183715&uo=4",
    "releaseHref": "/music/band-4-band",
    "videoSlug": "band-4-band"
  },
  {
    "id": "6773107192",
    "slug": "okay",
    "title": "OKAY!",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "OKAY!",
    "kind": "Single",
    "releaseDate": "2026-05-23",
    "featuring": [],
    "durationMs": 108227,
    "duration": "1:48",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/a6/72/72a6720e-3434-eb88-d9a5-c80ef538798e/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7c/86/ca/7c86cab2-54c5-779b-4287-f7bc1aa4dc2d/mzaf_14956711089999018273.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/okay/6773107191?i=6773107192&uo=4",
    "releaseHref": "/music/okay",
    "videoSlug": "okay-mic-performance"
  },
  {
    "id": "6768151739",
    "slug": "move-bitch",
    "title": "Move Bitch",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Move Bitch (feat. Cache Capri)",
    "kind": "Single",
    "releaseDate": "2026-05-04",
    "featuring": [
      "Cache Capri"
    ],
    "durationMs": 123847,
    "duration": "2:04",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/66/9d/ca/669dca85-e2a5-86e0-a036-7fa30661fdd0/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ab/c9/fe/abc9fe67-84c6-a7b5-bdea-087869e4652e/mzaf_115646794447087315.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/move-bitch-feat-cache-capri/6768151648?i=6768151739&uo=4",
    "releaseHref": "/music/move-bitch",
    "videoSlug": "move-bitch-visualizer"
  },
  {
    "id": "6765829281",
    "slug": "burn-me-out",
    "title": "Burn me out",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Burn me out",
    "kind": "Single",
    "releaseDate": "2026-04-26",
    "featuring": [],
    "durationMs": 136416,
    "duration": "2:16",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ef/b1/75/efb175a9-89d8-efa5-e587-54bb947b4b8b/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0c/61/74/0c617489-71ac-f2a7-9fb8-2d9ec594da38/mzaf_8389237338082782813.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/burn-me-out/6765829190?i=6765829281&uo=4",
    "releaseHref": "/music/burn-me-out",
    "videoSlug": "burn-me-out"
  },
  {
    "id": "1880323924",
    "slug": "how-you-doing",
    "title": "How You Doing",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "How You Doing",
    "kind": "Single",
    "releaseDate": "2026-02-23",
    "featuring": [],
    "durationMs": 123273,
    "duration": "2:03",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/53/30/1f/53301fa6-1fb7-642f-824a-6068572b236b/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/57/a2/bb/57a2bbdd-2cc2-c48d-7042-cba4f418147b/mzaf_14515689479545349894.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/how-you-doing/1880323923?i=1880323924&uo=4",
    "releaseHref": "/music/how-you-doing",
    "videoSlug": "how-you-doing"
  },
  {
    "id": "1855820776",
    "slug": "bops",
    "title": "BOPS",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "BOPS (feat. CelNoLackin)",
    "kind": "Single",
    "releaseDate": "2025-11-20",
    "featuring": [
      "CelNoLackin"
    ],
    "durationMs": 183529,
    "duration": "3:04",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/36/52/75/36527541-bf2a-8efd-c895-8cd833f6bcd8/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6c/6a/89/6c6a89ed-b40d-4222-9615-b69428013299/mzaf_15933159301488629928.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/bops-feat-celnolackin/1855820775?i=1855820776&uo=4",
    "releaseHref": "/music/bops"
  },
  {
    "id": "1853246873",
    "slug": "show-me-dat",
    "title": "Show me dat",
    "artist": "Vic Taur",
    "releaseTitle": "Upcoming Industry Plant",
    "kind": "Feature",
    "releaseDate": "2025-11-10",
    "featuring": [
      "SMYKEENO",
      "JadoeFromTheTrap"
    ],
    "durationMs": 85289,
    "duration": "1:25",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3d/3a/09/3d3a09e8-cac5-f83d-6cd3-26f1ad6d3a6d/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/32/41/16/32411651-0f49-e776-6e14-d1b1a965c513/mzaf_1327472182723709597.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/show-me-dat-feat-smykeeno-jadoefromthetrap/1853246863?i=1853246873&uo=4",
    "releaseHref": "/collaborations#show-me-dat"
  },
  {
    "id": "1831639104",
    "slug": "3am",
    "title": "3AM",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "3AM (feat. BuggUp)",
    "kind": "Single",
    "releaseDate": "2025-08-06",
    "featuring": [
      "BuggUp"
    ],
    "durationMs": 96617,
    "duration": "1:37",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/ca/fc/78cafc1e-183d-7a61-c20d-0d2b2add9e8c/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ba/ef/66/baef662f-6d9e-6c63-ef0f-b00a9c0b20e7/mzaf_5463166319575335104.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/3am-feat-buggup/1831639102?i=1831639104&uo=4",
    "releaseHref": "/music/3am"
  },
  {
    "id": "1823453003",
    "slug": "shot-o-clock",
    "title": "Shot'O'Clock",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Shot'O'Clock",
    "kind": "Single",
    "releaseDate": "2025-06-26",
    "featuring": [],
    "durationMs": 107368,
    "duration": "1:47",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b3/19/eb/b319eb28-57fd-ca9d-6f63-54de027c0da5/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1f/68/2f/1f682fb6-a022-9911-9494-eb3b65a56ee6/mzaf_14345985125966340759.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/shotoclock/1823453002?i=1823453003&uo=4",
    "releaseHref": "/music/shot-o-clock",
    "videoSlug": "shot-o-clock"
  },
  {
    "id": "1805065045",
    "slug": "bring-yo-friends",
    "title": "Bring Yo Friends",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Bring Yo Friends (feat. Lil Kurr)",
    "kind": "Single",
    "releaseDate": "2025-03-25",
    "featuring": [
      "Lil Kurr"
    ],
    "durationMs": 185874,
    "duration": "3:06",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7d/61/99/7d6199a4-9308-1f77-cfa4-1c62d4bdc71e/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e2/ca/24/e2ca2424-a5d5-61ae-456c-4814b63fd4ac/mzaf_12842471728954290596.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/bring-yo-friends-feat-lil-kurr/1805065044?i=1805065045&uo=4",
    "releaseHref": "/music/bring-yo-friends",
    "videoSlug": "bring-yo-friend"
  },
  {
    "id": "1789853804",
    "slug": "ceo",
    "title": "CEO",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "CEO",
    "kind": "Single",
    "releaseDate": "2025-01-07",
    "featuring": [],
    "durationMs": 134071,
    "duration": "2:14",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/42/47/2d/42472dbf-ed91-bc74-6d1d-dc7c43731054/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/99/1a/f9/991af972-6a30-0254-f0b7-92538681620f/mzaf_3963566659273163198.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/ceo/1789853803?i=1789853804&uo=4",
    "releaseHref": "/music/ceo",
    "videoSlug": "ceo"
  },
  {
    "id": "1777766283",
    "slug": "slide-freestyle",
    "title": "Slide (FREESTYLE)",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Slide (FREESTYLE)",
    "kind": "Freestyle",
    "releaseDate": "2024-10-31",
    "featuring": [],
    "durationMs": 106692,
    "duration": "1:47",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b4/0f/b5/b40fb5c7-beac-1a90-27d8-be9db48d3b13/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7a/6e/80/7a6e808d-7fe2-37bc-8fc6-3e917ca0fdef/mzaf_5052886563726195817.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/slide-freestyle/1777766281?i=1777766283&uo=4",
    "releaseHref": "/music/slide-freestyle"
  },
  {
    "id": "1742361681",
    "slug": "alright-ok",
    "title": "Alright, ok",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Alright, ok (feat. Cache Capri)",
    "kind": "Single",
    "releaseDate": "2024-04-19",
    "featuring": [
      "Cache Capri"
    ],
    "durationMs": 157022,
    "duration": "2:37",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c0/a4/e2/c0a4e2e5-5837-250b-5da9-a59c522e6f5b/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a0/b8/a7/a0b8a785-d4c7-f1e4-4cb1-dbeca6d311d0/mzaf_7103498675343783506.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/alright-ok-feat-cache-capri/1742361680?i=1742361681&uo=4",
    "releaseHref": "/music/alright-ok",
    "videoSlug": "alright-ok"
  },
  {
    "id": "1701012934",
    "slug": "trap-back-open",
    "title": "Trap Back Open",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Trap Back Open",
    "kind": "Single",
    "releaseDate": "2023-08-03",
    "featuring": [],
    "durationMs": 160052,
    "duration": "2:40",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a5/31/80/a5318049-7338-f2f2-994f-24711688d547/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/8a/cc/4e/8acc4e48-2270-473e-d2b1-52b9513f66b4/mzaf_4326148364875750356.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/trap-back-open/1701012933?i=1701012934&uo=4",
    "releaseHref": "/music/trap-back-open",
    "videoSlug": "trap-back-open"
  },
  {
    "id": "1663387902",
    "slug": "felony",
    "title": "Felony",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Felony",
    "kind": "Single",
    "releaseDate": "2023-01-03",
    "featuring": [],
    "durationMs": 110420,
    "duration": "1:50",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/eb/32/4a/eb324a23-ade5-20e6-61fb-126c01d4c79e/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/71/4e/4e/714e4e6f-1b37-1e4e-6f91-ba9cece917ff/mzaf_326401253397153196.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/felony/1663387901?i=1663387902&uo=4",
    "releaseHref": "/music/felony"
  },
  {
    "id": "1654986726",
    "slug": "trap-season",
    "title": "TRAP SEASON",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "TRAP SEASON (feat. Cache capri)",
    "kind": "Single",
    "releaseDate": "2022-11-14",
    "featuring": [
      "Cache Capri"
    ],
    "durationMs": 134452,
    "duration": "2:14",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/73/f8/05/73f80569-ff4b-81e8-eea0-e14c08a2cb71/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/24/ab/83/24ab834c-6164-bf86-8437-0fcc48c6c868/mzaf_8639776250949703811.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/trap-season-feat-cache-capri/1654986724?i=1654986726&uo=4",
    "releaseHref": "/music/trap-season"
  },
  {
    "id": "1635012162",
    "slug": "get-it-and-go",
    "title": "Get it & go",
    "artist": "JadoeFromTheTrap",
    "releaseTitle": "Get it & go",
    "kind": "Single",
    "releaseDate": "2022-07-17",
    "featuring": [],
    "durationMs": 105096,
    "duration": "1:45",
    "artworkUrl": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/2e/46/c1/2e46c111-7260-5eb4-bd6d-f9d053e66918/artwork.jpg/300x300bb.jpg",
    "previewUrl": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/cc/6e/e7/cc6ee7e8-e546-4502-2de8-872e2888de5d/mzaf_5119738528894625840.plus.aac.p.m4a",
    "appleMusicUrl": "https://music.apple.com/us/album/get-it-go/1635012161?i=1635012162&uo=4",
    "releaseHref": "/music/get-it-and-go",
    "videoSlug": "get-it-and-go"
  }
];

/** Newest playable track, used by the bar when nothing is loaded yet. */
export const LATEST_PLAYABLE_TRACK: PlayerTrack | undefined = PLAYER_TRACKS[0];

export function getPlayerTrackByRelease(slug: string): PlayerTrack | undefined {
  return PLAYER_TRACKS.find((t) => t.kind !== "Feature" && t.slug === slug);
}

/** Any playable track by release or feature slug. */
export function getPlayerTrack(slug: string): PlayerTrack | undefined {
  return PLAYER_TRACKS.find((t) => t.slug === slug);
}
