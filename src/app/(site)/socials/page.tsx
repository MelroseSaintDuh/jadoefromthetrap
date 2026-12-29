import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { SOCIALS } from "@data/site";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = buildPageMetadata({
  path: "/socials",
  title: "Socials — Official accounts and streaming profiles",
  description:
    "Verified official JadoeFromTheTrap accounts: Instagram, YouTube, Spotify, Apple Music, Amazon Music, Audiomack and Beatport.",
});

export default function SocialsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Socials", path: "/socials" },
          ]),
        ]}
      />
      <PageIntro
        index="10"
        kicker="Socials"
        title={<>Official <em>accounts.</em></>}
        lead="Direct links to the accounts and streaming profiles that were verified while building this site. Each card opens the official page in a new tab. No other accounts are linked."
        meta={[`${SOCIALS.length} verified links`, "Instagram · YouTube · Streaming"]}
        line="Channels"
      />

      <section className="chapter chapter--chalk chapter--tight" aria-label="Official channels">
        <div className="wrap">
          <div className="channel-directory">
            {SOCIALS.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="channel-card">
                <span className="channel-card__platform">{s.platform} <ArrowUpRightIcon width={14} height={14} /></span>
                <span className="channel-card__handle">{s.handle}</span>
                <span className="channel-card__note">{s.note}</span>
                <span className="channel-card__url">{s.url.replace(/^https:\/\//, "")}</span>
              </a>
            ))}
          </div>
          <div className="note-box">
            <span className="mono">How the accounts were verified</span>
            <p>
              Instagram, YouTube, Spotify, Apple Music, Amazon Music and Audiomack were opened in a browser during the build. Beatport lists
              the 2026 singles under the FROMTHETRAP Ent // Untitledexport Records label page. If an account is not on this page, it was not
              confirmed as official. No TikTok, X or Genius account is listed because none was verified.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
