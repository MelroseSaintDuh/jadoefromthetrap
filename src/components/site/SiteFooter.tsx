import Link from "next/link";
import { FOOTER_EXPLORE, SITE, SOCIALS } from "@data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <span className="mono site-footer__kicker"><i className="dot" aria-hidden="true" /> From the trap</span>
            <p className="site-footer__wordmark">JADOE<br />FROMTHETRAP<span>.</span></p>
            <p className="site-footer__line">{SITE.tagline}</p>
          </div>
          <div className="site-footer__cols">
            <div>
              <p className="mono site-footer__col-title">Explore</p>
              <ul>
                {FOOTER_EXPLORE.map((n) => (
                  <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono site-footer__col-title">Listen &amp; follow</p>
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.platform} ↗</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono site-footer__col-title">Business</p>
              <ul>
                <li><Link href="/contact">Booking &amp; press</Link></li>
                <li><Link href="/contact?topic=collaboration">Music collaborations</Link></li>
                <li><Link href="/music">Full discography</Link></li>
                <li><Link href="/videos">Video archive</Link></li>
                <li><Link href="/news">Release news</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__transmission">
          <p className="mono">Source notes</p>
          <p>
            Music data comes from Apple Music and the artist&apos;s public singles catalogue; Spotify links are added where the album page was verified.
            Videos and thumbnails come from the official JadoeFromTheTrap YouTube channel and the publishing channels credited on each page.
            Cover art is hotlinked from Apple Music with credit. Every release, video and news entry links back to its source.
          </p>
        </div>

        <div className="site-footer__bottom">
          <span className="mono">© {year} {SITE.name}. All rights reserved.</span>
          <span className="mono">Official website · <Link href="/contact">Contact</Link> · <Link href="/socials">All accounts</Link></span>
        </div>
      </div>
    </footer>
  );
}
