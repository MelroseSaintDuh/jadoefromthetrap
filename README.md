# JadoeFromTheTrap — Official Website

Next.js (App Router) + TypeScript + plain CSS site for the hip-hop artist JadoeFromTheTrap. It follows the design architecture of the MelroseMade artist site template (typed content, a token-based design system, a fixed channel bar, full-bleed hero, rule-led listings, YouTube facades, accessible forms) with Jadoe's own palette, cover art, photography (official video stills) and copy.

- **Repo:** MelroseSaintDuh/jadoefromthetrap
- **Production:** https://jadoefromthetrap.vercel.app (Vercel team `saints-work`)

## Routes

| Route | What it is |
| --- | --- |
| `/` | Home: hero stills, artist identity, latest single, catalogue preview, video archive preview, career milestones, booking CTA |
| `/music` | Full discography from `data/releases.ts` with filters by year / collaborations / freestyles and search |
| `/music/[slug]` | Release page: cover art, facts (date, label credit, duration, featured artists, producer/engineer credit where published), Play preview button, Apple Music embed, listening links, matching video |
| `/videos` | Video archive from `data/videos.ts` with category filters and search; YouTube facades load only on click |
| `/videos/[slug]` | Video page with the YouTube embed, exact title, credits, channel and related links |
| `/career` | Dated career timeline generated from releases, videos, features and shows |
| `/collaborations` | Featured appearances (HBK Dinero, Vic Taur), collaborators (Cache Capri, Lil Kurr, BuggUp, CelNoLackin, SMYKEENO), crew credits and producer/engineer credits |
| `/gallery` | Official cover art, official video thumbnails and interview stills |
| `/about` | Short biography, a note on the 2026 4x4 Productions interview, and a fact sheet |
| `/news` | Dated news list generated from releases, videos, features, interviews and announced shows |
| `/contact` | Public features and bookings contact from her Instagram bio, plus the contact form (Resend) with validation, honeypot and timing check; mailto fallback when the inbox is not configured |
| `/socials` | Official accounts and streaming profiles, plus the public features and bookings contact |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Generated SEO routes |
| `/favicon.ico`, `/icon.svg`, `/icon-192.png`, `/icon-512.png`, `/apple-touch-icon.png`, `/manifest.webmanifest` | Brand mark icons and web app manifest (`public/`) |
| `/api/health` | Configuration status, no secrets |
| `/api/contact` | `POST` contact endpoint |

## Edit the content

All content lives in typed files under `data/`. Components never hard-code releases, videos, credits or news.

| File | Holds |
| --- | --- |
| `data/site.ts` | Name, navigation, social accounts, public features and bookings contact (`BOOKING_CONTACT`), contact topics, SEO defaults |
| `data/releases.ts` | `RELEASES` (own singles) and `FEATURES` (featured appearances). Add a new release here. |
| `data/videos.ts` | `VIDEOS` (music videos, visualizer, mic performance, official audio, interviews). Add a new video here. |
| `data/collaborations.ts` | `COLLABORATORS`, `CREW_CREDITS`, and `PRODUCTION_CREDITS` (derived from `Release.credits`) |
| `data/shows.ts` | `SHOWS`: dated live shows (add a new show here) |
| `data/player.ts` | `PLAYER_TRACKS`: playable 30-second Apple Music preview clips for the persistent player, with each track's own Apple Music link (generated once from the iTunes lookup API on 29 December 2026) |
| `data/gallery.ts` | Gallery derived from releases, features and videos |
| `data/news.ts` | News derived from releases, videos, features and shows |
| `data/career.ts` | Timeline derived from releases, videos, features and shows + `STATS` |
| `data/gallery.ts` | Artwork and thumbnail records with credits |

News, career timeline, gallery and stats are **derived** from the release/video/feature/show records, so adding one row to `data/releases.ts`, `data/videos.ts` or `data/shows.ts` updates Music, Videos, Career, News, Gallery, Home and the sitemap together. Producer and engineer credits live on the release record (`credits`), so the release page and the Collaborations page read the same entry.

Cover art and thumbnails are hotlinked from Apple Music (`is1-ssl.mzstatic.com`) and YouTube (`i.ytimg.com`), allowed in `next.config.ts`. If an image is unavailable, a card still shows its title, metadata and links; no stock or generated portrait is used.

## Persistent music player

One player is mounted once in `src/app/(site)/layout.tsx` (`MusicPlayerProvider` in `src/components/site/Player.tsx`), so it stays fixed at the bottom of every page and keeps playing across client-side navigation. It has one `Audio` element for the whole site. Nothing loads or plays until the visitor presses play. The bar has play/pause, previous/next, a progress bar with seek, current time and duration, mute and volume, a track list panel with search, and a collapse button (useful on mobile). It has safe-area padding for iPhone and the page adds bottom padding so content is not hidden behind it.

Audio comes from `data/player.ts`: the official 30-second preview clips from Apple's public iTunes lookup API (`previewUrl`), streamed from Apple's servers. No audio is hosted here. All 19 own releases and both featured appearances have a preview. `Play` buttons on release cards, release pages, the Home hero and the Music page load that track in the player; when nothing is loaded the bar shows a `Play latest` control. Clips are labelled `Preview` in the bar and track list.

## Home hero background video

The Home hero plays **BAND 4 BAND** (`8uQlaYU3_Gk`, from `getVideo("band-4-band")` in `data/videos.ts`, official channel JadoeFromTheTrap) as a silent, looping background behind the hero content (`src/components/site/Hero.tsx`). It is a YouTube privacy-enhanced IFrame embed (`youtube-nocookie.com`) with `autoplay=1`, `mute=1`, `loop=1`, `playlist=8uQlaYU3_Gk`, `controls=0`, `modestbranding=1`, `playsinline=1`, `rel=0` and `iv_load_policy=3`; no video file is hosted here. The hosted poster is the video's own thumbnail (`i.ytimg.com`), shown while the embed loads and whenever the video is not playing.

- **Always muted:** the hero is visual only. It sends `mute` on start and again if the player ever reports that sound is on; it never competes with the persistent music player.
- **Loads on idle:** the embed mounts only after the page settles (`requestIdleCallback`, 2.5 s timeout, 1.4 s fallback), never under `prefers-reduced-motion` and not when the browser reports `saveData`.
- **Pauses:** when the tab is hidden (`visibilitychange`), when the hero scrolls out of view (IntersectionObserver), and never plays under `prefers-reduced-motion` (poster only).
- **Cover fit, no controls:** the 16:9 iframe is scaled with container query units so it always fills the hero with no letterbox bars, ignores pointer events, and has no sound control. Captions are unloaded on ready.
- **Readable type:** when the video plays, `hero--video` adds a stronger left-to-right scrim on top of the base gradient. Measured against frames across the video, the hero text passes WCAG AA (kicker and small labels at 4.5:1 or more, the display headline at 3:1 or more).
- **Fallback:** before load and in reduced motion, the hero shows the poster image (plus the existing still slides/static copy). The headline, buttons and Upcoming show line are unchanged.

## Brand mark and icons

The logo is a custom monogram drawn for JadoeFromTheTrap: an interlocked **JF** crest in one red (CEO crimson `#d8232a`) with no gradients or thin strokes. The left stem and two arms draw the **F**; the right stem and foot draw the **J**. Both share the top bar and lock into one hard-edged shape, with cut top-left and bottom-right corners.

- **Shape source:** `BRAND_MARK_PATH` in `src/lib/brand.ts` (64x64 grid). The header renders it inline through `src/components/ui/BrandMark.tsx` (`.brand__mark` in `src/app/globals.css`, 44px square, `currentColor`). The footer uses its text wordmark only.
- **Contrast:** crimson on night black `#0b0b0d` is 3.93:1 (passes the 3:1 graphical minimum for the header and icons); crimson on chalk `#f5f3ef` is 4.52:1.
- **Files:** `public/favicon.ico` (16, 32 and 48 px), `public/icon.svg` (crimson mark on a night square), `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png` (mark inside the safe zone), `public/apple-touch-icon.png` (180 px, solid night background with safe padding) and `public/manifest.webmanifest`. They are linked from `src/app/layout.tsx`.
- **Share and structured data:** the mark is drawn into `src/app/opengraph-image.tsx`, and `src/lib/jsonld.ts` uses `/icon-512.png` as the `logo` for the `MusicGroup` and the publisher `Organization`.

If the shape changes, update `BRAND_MARK_PATH` and re-export the raster icons and `public/icon.svg` from the same path.

## Contact form and environment variables

Set these in Vercel (Project → Settings → Environment Variables) and in `.env.local` for local work. See `.env.example`.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for metadata, sitemap, robots and JSON-LD. On Vercel the production URL is used automatically when unset. |
| `RESEND_API_KEY` | Resend API key. **Required for the form to send.** Without it the contact page shows a mailto fallback instead of the form. |
| `CONTACT_TO_EMAIL` | Inbox that receives inquiries. Also shown as the mailto fallback when email is not configured. The public features and bookings contact is separate: it comes from `BOOKING_CONTACT` in `data/site.ts`, from her Instagram bio. |
| `CONTACT_FROM_EMAIL` | Verified Resend sender. Defaults to `JadoeFromTheTrap Website <onboarding@resend.dev>`. Use an address on a Resend-verified domain in production. |

The endpoint validates with Zod (422 + field errors), rejects malformed JSON (400), silently accepts honeypot hits without sending, refuses submissions faster than two seconds (422), rate limits each IP to 5 messages per 10 minutes (429), returns 503 when the inbox is not configured and 502 when Resend rejects the message. It never reports success unless Resend accepted the message.

Test it locally:

```bash
curl -s -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test User","email":"test@example.com","topic":"press","message":"This is a validation test message.","website":"","form_started_at":"'$(( $(date +%s%3N) - 5000 ))''"}'
```

## Design system

Tokens live only in `src/app/globals.css`. The palette comes from the artist's own public material: night black `#0b0b0d`, CEO crimson `#d8232a`, money gold `#f2b33d`, ocean teal `#1fa39b`, cool chalk `#e8e9e6`. Fonts: Bowlby One (display), Instrument Sans (body), DM Mono (data), loaded with `next/font`.

- Fixed channel bar that turns solid on scroll; full-screen index menu under 1180px.
- Full-bleed hero stage with official video stills, a muted looping background video (poster fallback), staggered wordmark and reduced-motion support.
- Rules, square artwork and tape-label tags; no gradients on text or surfaces, no marquees, no pill cards.
- Every image has alt text; focus states are visible on both dark and light sections; headings are ordered and each page has one `<h1>`.
- Video and audio embeds load only after explicit user action (detail pages embed on purpose so the player is in the HTML).

## Checks

```bash
npm run typecheck
npm run lint
npm run build
npm run start -- -p 3000 &        # then:
npm run check:links               # opens every sitemap route + every external link/asset in the HTML
```

`scripts/check-links.mjs` checks all sitemap routes and the machine routes, extracts every external `a[href]`, `img[src]` and `iframe[src]` from the rendered HTML and verifies each one resolves. Bot-protected hosts (Beatport 403; Threads 429; Shazam 405 to data-centre requests) are reported as notes, not failures; each of those pages opens in a browser.

## SEO

Per-page `title`, `description`, canonical URL, Open Graph and Twitter cards via `buildPageMetadata` in `src/lib/seo.ts`. JSON-LD (`MusicGroup`, `MusicAlbum`/`MusicRecording`, `VideoObject`, `BreadcrumbList`) via `src/lib/jsonld.ts`. `sitemap.xml` and `robots.txt` are generated in `src/app/sitemap.ts` and `src/app/robots.ts`; the Open Graph image is generated in `src/app/opengraph-image.tsx`.

## Sources and content policy

Sources are no longer shown in the public interface. The site reads as an official artist site: no source notes, source labels or source-link rows are rendered. The source fields in `data/` are kept for maintenance, and the notes below record where each fact came from. User-facing links stay: listen links to Apple Music, Spotify and the other streaming services, watch-on-YouTube links, social links, the interview links on the About note and the show link.

- **Releases:** Apple Music / iTunes public catalogue for artist `1634685371` (release dates, durations, label credits, artwork, track IDs). Spotify links only where the album page was verified. The 2026 singles "Exotic", "Doing Enough" and "Stay In Ya Lane" carry the copyright line "FROMTHETRAP Ent // Untitledexport Records"; earlier singles credit "4117098 Records DK".
- **Featured appearances:** "Show me dat (feat. SMYKEENO & JadoeFromTheTrap)" by Vic Taur, album *Upcoming Industry Plant* (10 Nov 2025); "Presidental (feat. JadoeFromTheTrap)" by HBK Dinero, album *Better Days* (25 Sep 2026).
- **Videos:** the official YouTube channel `UCYMatSXnTOMF8XRYM3qM4NA` (RSS feed dates), plus the publishing channels for "Trap Back Open" (7ViewsBOSSWALD), "Presidental" (HBK Dinero), official audio (JadoeFromTheTrap - Topic) and two interviews (4x4 Productions). Credits are taken from the exact titles and stated descriptions.
- **About note:** the About page carries one short note under the biography: in a 2026 4x4 Productions interview she spoke about making music while battling cancer. It is based only on the episode title ("JadoeFromTheTrap: Battling Cancer at 25, Burying Friends, and Building Herself Back From Nothing", 4x4 Productions, 31 August 2026, https://www.youtube.com/watch?v=8voovb-HBvs) and the @4x4shotthat Instagram post (https://www.instagram.com/4x4shotthat/reel/DcuK0lAxzD_/). It adds no medical details, timeline, treatment, prognosis, quotes or claim about her health today.
- **Credits:** producer and engineer credits appear for three releases only, as published on Shazam song pages (which carry Apple Music credits): CEO — Engineer "Moe"; OKAY! — Production & Engineering "Almighty Almighty" (also credited as producer and on bass drum); Bring Yo Friends (feat. Lil Kurr) — Producer "M.A.R Producer (M.A.R)". Songwriter legal names shown on those pages are not reproduced on this site.
- **Live show:** a post by @smackerz_official dated 26 December 2026 announces a live performance in Brooklyn, NY for @mor.bookingsagency on Thursday, 7 January 2027 at @patsypavillion (https://www.instagram.com/smackerz_official/p/DhbS8Lrv3QK/). The post credits @lifeofsmorris with the booking, lists a special appearance by @lifeofsmorris, @__kitkatkait, @yunnostra and more, and names @soundestatestudios as sponsor. No venue address or ticket link was given, so none is shown.
- **Socials and booking contact:** her Instagram profile (https://www.instagram.com/jadoefromthetrap_/, seen while logged in on 29 December 2026) shows display name "TRAAAAP", category "Artist", about 17.9K followers, 80 posts, pinned posts with the full "Okay!" mic performance and the TracksondaTrack episode 720 performance, a link to Threads (https://www.threads.com/@jadoefromthetrap_), and the bio line "Features & bookings contact @kapodasmacker or email: JadoeTrap00@gmail.com". The bio hashtags are memorial tributes and are left off the site.
- **Not verified, therefore not included:** a standalone official video for "TRAP SEASON"; "Stand On It", "Princess Diana Freestyle" and "Do It" as streaming singles; live shows other than the announced 7 January 2027 date; chart positions, sales or awards; hometown or personal history; an official TikTok, X or Genius account; any statement of management or label ownership; a venue address or ticket link for the announced show. See the final report for the full list.
- Collaborations are credits on songs or videos only and do not imply management, label ownership or professional affiliation.
