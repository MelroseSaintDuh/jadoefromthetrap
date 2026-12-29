import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { ContactForm, ContactFallback } from "@/components/site/ContactForm";
import { JsonLd } from "@/components/site/JsonLd";
import { CONTACT_TOPICS } from "@data/site";
import { contactConfig } from "@/lib/email";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  path: "/contact",
  title: "Contact — Booking, business, press and collaborations",
  description:
    "Contact JadoeFromTheTrap about bookings, business, press and music collaborations. The message form validates input, blocks spam and sends to the configured inbox.",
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
        lead="Booking, business, press and music collaboration inquiries go through one desk. Choose the topic, include the details that matter and send. Messages are delivered to the configured inbox; nothing is agreed until you get a reply."
        meta={["Booking", "Business", "Press", "Collaboration"]}
        line="Contact"
      />

      <section className="chapter chapter--chalk chapter--tight" aria-labelledby="contact-form-title">
        <div className="wrap contact-layout">
          <div>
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
              The email address shown here is the site&apos;s configured contact inbox, not a personal address. The form uses a honeypot field and a
              timing check to block automated spam.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
