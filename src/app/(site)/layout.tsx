import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { MusicPlayerProvider } from "@/components/site/Player";
import { PageTransition } from "@/components/site/PageTransition";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MusicPlayerProvider>
      <div className="site-shell">
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
      </div>
    </MusicPlayerProvider>
  );
}
