"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NAV, SOCIALS } from "@data/site";
import { cn } from "@/lib/format";
import { ArrowUpRightIcon, CloseIcon } from "@/components/ui/Icons";
import { BrandMark } from "@/components/ui/BrandMark";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const isHome = pathname === "/";
  const solid = scrolled || open || !isHome;
  const desktopNav = NAV.filter((n) => n.href !== "/contact");

  return (
    <header className={cn("site-header", solid && "is-solid", open && "is-open")}>
      <div className="site-header__inner">
        <Link href="/" className="brand" aria-label="JadoeFromTheTrap — home">
          <BrandMark className="brand__mark" />
          <span className="brand__text">
            <strong>JadoeFromTheTrap</strong>
            <span className="mono">Hip-hop · Since 2022</span>
          </span>
        </Link>

        <span className="mono site-header__cat" aria-hidden="true">FTT–LP–001</span>

        <nav className="site-nav" aria-label="Primary">
          {desktopNav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href} className={cn("site-nav__link", active && "is-active")} aria-current={active ? "page" : undefined}>
                {item.short ?? item.label}
              </Link>
            );
          })}
          <Link href="/contact" className={cn("btn btn--crimson site-nav__cta", pathname === "/contact" && "is-active")}>
            Book <ArrowUpRightIcon width={15} height={15} />
          </Link>
        </nav>

        <button
          ref={closeRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="mono">{open ? "Close" : "Menu"}</span>
          {open ? <CloseIcon /> : <span className="menu-toggle__bars" aria-hidden="true"><i /><i /></span>}
        </button>
      </div>

      <span className="site-header__progress" aria-hidden="true" />

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <div className="mobile-menu__inner">
            <p className="mono mobile-menu__kicker">Index</p>
            <nav aria-label="Mobile primary">
              <ol className="mobile-menu__list">
                {NAV.map((item, i) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      ref={i === 0 ? firstLinkRef : undefined}
                      className="mobile-menu__link"
                      style={{ "--i": i } as CSSProperties}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                      <strong>{item.label}</strong>
                      <ArrowUpRightIcon />
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mobile-menu__foot">
              <p className="mono">Official accounts</p>
              <div className="mobile-menu__socials">
                {SOCIALS.slice(0, 5).map((s) => (
                  <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{s.platform}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
