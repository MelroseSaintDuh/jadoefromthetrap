import Link from "next/link";
import { FOOTER_EXPLORE, SITE, SOCIALS } from "@data/site";
import { Reveal } from "./Reveal";
import { BrandMark } from "@/components/ui/BrandMark";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <Reveal className="site-footer__brand">
            <BrandMark className="site-footer__crest" />
            <span className="mono site-footer__kicker"><i className="dot" aria-hidden="true" /> From the trap</span>
            <p className="site-footer__wordmark">JADOE<br />FROMTHETRAP<span>.</span></p>
            <p className="site-footer__line">{SITE.tagline}</p>
          </Reveal>
          <Reveal className="site-footer__cols" delay={0.08}>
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
          </Reveal>
        </div>

        <Reveal className="site-footer__bottom" delay={0.12}>
          <span className="mono">© {year} {SITE.name}. All rights reserved.</span>
          <span className="mono">Official website · <Link href="/contact">Contact</Link> · <Link href="/socials">All accounts</Link></span>
        </Reveal>

        <div className="site-footer__back">
          <span className="site-footer__barcode" aria-hidden="true" />
          <span className="mono">FTT–LP–0001 · Fromthetrap Ent // Untitledexport Records</span>
          <span className="mono">℗ 2022–{year} {SITE.name}</span>
        </div>
      </div>
    </footer>
  );
}
