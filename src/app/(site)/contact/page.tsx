import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { ContactForm, ContactFallback } from "@/components/site/ContactForm";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowUpRightIcon, MailIcon } from "@/components/ui/Icons";
import { BOOKING_CONTACT, CONTACT_TOPICS } from "@data/site";
import { UPCOMING_SHOW } from "@data/shows";
import { contactConfig } from "@/lib/email";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  path: "/contact",
  title: "Contact — Booking, business, press and collaborations",
  description:
    "Contact JadoeFromTheTrap about bookings, business, press and music collaborations. Features and bookings contact from her Instagram bio, plus a message form that validates input and blocks spam.",
});

const TOPIC_COPY: Record<string, string> = {
  booking: "Live shows, club and festival dates, hosting and private events. Include the date, city, venue and set length.",
  business: "Brand campaigns, sponsorships, licensing and paid partnerships. Include the brand, scope and timing.",
  press: "Interviews, features, quotes and press assets. Include the outlet, format and deadline.",
  collaboration: "Feature verses and joint tracks. Include the song, your artist name, a link to the instrumental or demo and the timeline.",
};

const SUBJECT: Record<string, string> = {
  booking: "Booking inquiry",
  business: "Business inquiry",
  press: "Press inquiry",
  collaboration: "Collaboration inquiry",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const cfg = contactConfig();
  const defaultTopic = topic && CONTACT_TOPICS.some((t) => t.value === topic) ? topic : "";
  const fallbackHref = cfg.mailto
    ? `mailto:${cfg.mailto}?subject=${encodeURIComponent(`${SUBJECT[defaultTopic] || "Website inquiry"} — JadoeFromTheTrap`)}`
    : null;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <PageIntro
        index="09"
        kicker="Contact"
        title={<>Send the <em>brief.</em></>}
        lead="For features and bookings, her own Instagram bio lists a direct contact below. For business, press and music collaborations, choose a topic, include the details that matter and send. Messages are delivered to the configured inbox; nothing is agreed until you get a reply."
        meta={[BOOKING_CONTACT.label, "Business", "Press", "Collaboration"]}
        line="Contact"
      />

      <section className="chapter chapter--chalk chapter--tight" aria-labelledby="contact-form-title">
        <div className="wrap contact-layout">
          <div>
            <div className="contact-direct">
              <span className="mono"><i className="dot" aria-hidden="true" /> Public contact · from her Instagram bio</span>
              <h2>{BOOKING_CONTACT.label}</h2>
              <p>
                Her own Instagram bio lists this contact for features and bookings: Instagram{" "}
                <strong>{BOOKING_CONTACT.instagramHandle}</strong> or email <strong>{BOOKING_CONTACT.email}</strong>.
              </p>
              <div className="contact-direct__links">
                <a href={BOOKING_CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--big">
                  Instagram {BOOKING_CONTACT.instagramHandle} <ArrowUpRightIcon width={16} height={16} />
                </a>
                <a href={`mailto:${BOOKING_CONTACT.email}`} className="btn btn--crimson btn--big">
                  <MailIcon width={16} height={16} /> {BOOKING_CONTACT.email}
                </a>
              </div>
              {UPCOMING_SHOW && (
                <p className="contact-direct__show mono">
                  <i className="dot" aria-hidden="true" /> Upcoming show · {formatDate(UPCOMING_SHOW.date)} · {UPCOMING_SHOW.city} —{" "}
                  <Link href="/news">details in News</Link>
                </p>
              )}
            </div>
            <div className="section-head" style={{ marginBottom: 22 }}>
              <div>
                <p className="index mono"><span>01</span> What to send</p>
                <h2 className="display" style={{ fontSize: "clamp(1.9rem,3.6vw,3.2rem)", textTransform: "uppercase" }}>Four topics</h2>
              </div>
            </div>
            <div className="contact-cats">
              {CONTACT_TOPICS.map((t, i) => (
                <div key={t.value} className="contact-cat">
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{t.label}</strong>
                    <span>{TOPIC_COPY[t.value]}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="contact-steps">
              <span className="mono">What happens next</span>
              <h2>Three clear steps</h2>
              <ol>
                <li><span className="mono">01</span> The message lands in the contact inbox with your reply address attached.</li>
                <li><span className="mono">02</span> If it is a fit, the team replies to discuss availability, terms and timing.</li>
                <li><span className="mono">03</span> Nothing is confirmed until both sides agree in writing.</li>
              </ol>
            </div>
          </div>

          <div className="contact-form-wrap">
            <p className="mono">Contact form</p>
            <h2 id="contact-form-title">Start the conversation</h2>
            {cfg.configured ? (
              <ContactForm defaultTopic={defaultTopic} mailto={cfg.mailto} />
            ) : (
              <ContactFallback mailto={cfg.mailto} />
            )}
            {!cfg.configured && fallbackHref && (
              <div style={{ marginTop: 18 }}>
                <a href={fallbackHref} className="btn btn--crimson btn--big">Open email with subject pre-filled</a>
              </div>
            )}
            <p className="mono contact-form__note" style={{ marginTop: 16 }}>
              The form uses a honeypot field and a timing check to block automated spam. For features and bookings, use the contact her
              Instagram bio lists above.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
