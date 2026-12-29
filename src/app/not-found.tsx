import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export default function NotFound() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-shell">
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          <section className="notfound">
            <div className="wrap">
              <p className="index mono intro-in"><span>404</span> Off the record</p>
              <h1 className="intro-in" style={{ "--d": "0.08s" } as React.CSSProperties}>This page is<br />not in the catalogue.</h1>
              <p className="intro-in" style={{ "--d": "0.18s" } as React.CSSProperties}>The link may be old or mistyped. Everything released so far is indexed under Music, and every video is under Videos.</p>
              <div className="intro-in" style={{ display: "flex", flexWrap: "wrap", gap: 10, "--d": "0.26s" } as React.CSSProperties}>
                <Link href="/" className="btn btn--gold">Back to home</Link>
                <Link href="/music" className="btn btn--ghost-light">Browse the music</Link>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
