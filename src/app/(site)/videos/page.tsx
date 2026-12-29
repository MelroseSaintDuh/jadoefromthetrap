import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { VideoLibrary } from "@/components/site/VideoLibrary";
import { VIDEOS_NEWEST_FIRST } from "@data/videos";
import { STATS } from "@data/career";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/videos",
  title: "Videos — Official music videos, visualizers and interviews",
  description:
    "Watch every JadoeFromTheTrap video: official music videos, the MOVE B!TCH visualizer, the Okay! mic performance, official audio and two 4x4 Productions interviews. Playable YouTube embeds with original credits.",
});

export default function VideosPage() {
  return (
    <>
      <PageIntro
        index="03"
        kicker="Videos"
        title={<>On <em>camera.</em></>}
        lead={`${STATS.videos} videos on record: official music videos from the JadoeFromTheTrap channel, the MOVE B!TCH visualizer, the Okay! mic performance, official audio and two interviews. Press play to load the YouTube player, or open the original upload.`}
        meta={[`${STATS.videos} videos`, `${STATS.officialChannelVideos} from the official channel`, `${STATS.interviews} interviews`]}
        line="Video archive"
      />
      <section className="chapter chapter--chalk chapter--tight" aria-label="Video archive">
        <div className="wrap">
          <VideoLibrary videos={VIDEOS_NEWEST_FIRST} />
          <div className="note-box">
            <span className="mono">Credits &amp; sources</span>
            <p>
              Videos are embedded from YouTube with <span className="mono">youtube-nocookie.com</span> and only load after you press play.
              Upload dates come from the official channel feed or the watch page. Credits are shown exactly as published in each video title
              or description. Videos published on other channels link back to those channels.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
