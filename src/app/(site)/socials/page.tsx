import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowUpRightIcon, MailIcon } from "@/components/ui/Icons";
import { BOOKING_CONTACT, SOCIALS } from "@data/site";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = buildPageMetadata({
  path: "/socials",
  title: "Socials — Official accounts and streaming profiles",
  description:
    "Official JadoeFromTheTrap accounts — Instagram, Threads, YouTube, Spotify, Apple Music, Amazon Music, Audiomack and Beatport — plus the features and bookings contact.",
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
        lead="Official accounts and streaming profiles. Each card opens the page in a new tab."
        meta={[`${SOCIALS.length} links`, "Instagram · Threads · YouTube · Streaming"]}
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
          <div className="booking-contact">
            <div>
              <span className="mono"><i className="dot" aria-hidden="true" /> {BOOKING_CONTACT.label}</span>
              <h2>Features &amp; bookings contact</h2>
              <p>
                Contact for features and bookings: Instagram <strong>{BOOKING_CONTACT.instagramHandle}</strong> or email{" "}
                <strong>{BOOKING_CONTACT.email}</strong>.
              </p>
            </div>
            <div className="booking-contact__links">
              <a href={BOOKING_CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
                Instagram {BOOKING_CONTACT.instagramHandle} <ArrowUpRightIcon width={15} height={15} />
              </a>
              <a href={`mailto:${BOOKING_CONTACT.email}`} className="btn btn--crimson">
                <MailIcon width={15} height={15} /> {BOOKING_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
