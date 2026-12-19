"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";
import { TERMIN_HREF } from "@/lib/termin";
import { directNav, produktNav, wissenNav, zielgruppenNav, type NavGroup } from "@/lib/nav";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

function Chevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  );
}

function MegaMenu({ group, open, onToggle, pathname }: { group: NavGroup; open: boolean; onToggle: () => void; pathname: string }) {
  const id = `mega-${group.label.toLowerCase().replace(/\s+/g, "-")}`;
  const active = group.items.some((i) => isActive(pathname, i.href));
  return (
    <li>
      <button type="button" className={`nav-link${active ? " is-active" : ""}`} aria-expanded={open} aria-controls={id} onClick={onToggle}>
        {group.label}
        <Chevron />
      </button>
      <div id={id} className={`mega${open ? " is-open" : ""}`} inert={!open}>
        <div className="container mega-inner">
          <div>
            <p className="eyebrow">{group.label}</p>
            <ul className="mega-list">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="mega-item" aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                    <strong>
                      {item.label}
                      <span aria-hidden="true" className="arrow-nudge text-brand">
                        →
                      </span>
                    </strong>
                    {item.desc ? <span className="desc">{item.desc}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mega-aside">
            <div>
              <p className="type-card">{group.aside.title}</p>
              <p style={{ marginTop: "0.6rem" }} className="text-body">
                {group.aside.text}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {group.aside.links.map((l) => (
                <Link key={l.href} href={l.href} className="link-underline">
                  {l.label} <span aria-hidden="true" className="arrow-nudge">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setDrawer(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setDrawer(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const toggle = (label: string) => setOpenMenu((cur) => (cur === label ? null : label));
  const groups = [produktNav, zielgruppenNav];

  return (
    <header className={`site-header${scrolled || drawer ? " is-scrolled" : ""}`}>
      <a href="#main" className="skip-link">
        Zum Inhalt springen
      </a>
      <div className="container header-row">
        <Link href="/" aria-label="flatplan.de – Startseite" className="brand-link">
          <Logo />
        </Link>

        <nav ref={navRef} aria-label="Hauptnavigation" className="main-nav">
          <ul>
            {groups.map((g) => (
              <MegaMenu key={g.label} group={g} open={openMenu === g.label} onToggle={() => toggle(g.label)} pathname={pathname} />
            ))}
            {directNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`nav-link link-underline${isActive(pathname, item.href) ? " is-active" : ""}`}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <MegaMenu group={wissenNav} open={openMenu === wissenNav.label} onToggle={() => toggle(wissenNav.label)} pathname={pathname} />
          </ul>
        </nav>

        <a href={site.company.phoneHref} className="header-phone link-underline">
          {site.company.phone}
        </a>

        <div className="header-cta">
          <a href={TERMIN_HREF} className="btn btn-secondary btn-sm header-cta-termin">
            Termin buchen
          </a>
          <Link href="/demo" className="btn btn-primary btn-sm">
            Demo anfragen <span aria-hidden="true" className="arrow-nudge">→</span>
          </Link>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={drawer}
          aria-controls="mobile-nav"
          aria-label={drawer ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setDrawer((v) => !v)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {drawer ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <div id="mobile-nav" className="drawer" hidden={!drawer}>
        <nav aria-label="Mobile Navigation" className="container">
          {[produktNav, zielgruppenNav].map((g) => (
            <div key={g.label}>
              <p className="drawer-label">{g.label}</p>
              {g.items.map((i) => (
                <Link key={i.href} href={i.href} className="drawer-link" aria-current={isActive(pathname, i.href) ? "page" : undefined}>
                  {i.label}
                </Link>
              ))}
            </div>
          ))}
          <p className="drawer-label">Mehr</p>
          {[...directNav, ...wissenNav.items, { href: "/kontakt", label: "Kontakt" }].map((i) => (
            <Link key={i.href} href={i.href} className="drawer-link" aria-current={isActive(pathname, i.href) ? "page" : undefined}>
              {i.label}
            </Link>
          ))}
          <a href={TERMIN_HREF} className="btn btn-secondary">
            Termin buchen
          </a>
          <Link href="/demo" className="btn btn-primary">
            Demo anfragen <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
