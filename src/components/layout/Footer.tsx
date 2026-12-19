import { TERMIN_HREF } from "@/lib/termin";
import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";
import { produktNav, wissenNav, zielgruppenNav } from "@/lib/nav";

const groups = [
  { title: "Produkt", links: [...produktNav.items, { href: "/features", label: "Alle Funktionen" }, { href: "/preise", label: "Preise" }] },
  {
    title: "Für wen",
    links: [...zielgruppenNav.items, { href: "/use-cases/neubauvertrieb", label: "Ablauf" }, { href: "/referenzen", label: "Referenzen" }],
  },
  { title: "Wissen", links: [...wissenNav.items, { href: "/demo-unterlagen", label: "Demo-Unterlagen" }, { href: "/kontakt", label: "Kontakt" }] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link href="/" aria-label="flatplan.de – Startseite" className="brand-link">
            <Logo />
          </Link>
          <p>Der Wohnungsfinder für den Neubau-Vorverkauf. Ein Produkt der {site.company.legalName}, mit Hosting in Deutschland.</p>
          <Link href="/demo" className="btn btn-text">
            <span className="link-underline">Demo anfragen</span>
            <span aria-hidden="true" className="arrow-nudge">
              →
            </span>
          </Link>
          <a href={TERMIN_HREF} className="btn btn-text">
            <span className="link-underline">Termin buchen</span>
          </a>
        </div>

        <nav aria-label="Footer" className="footer-nav">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="footer-title">{g.title}</p>
              <ul>
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="footer-link">
                      <span className="link-underline">{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div>
          <p className="footer-title">Kontakt</p>
          <ul>
            <li>
              <a href={`mailto:${site.company.email}`} className="footer-link">
                <span className="link-underline">{site.company.email}</span>
              </a>
            </li>
            <li>
              <a href={site.company.phoneHref} className="footer-link">
                <span className="link-underline">{site.company.phone}</span>
              </a>
            </li>
          </ul>
          <address className="footer-address">
            {site.company.legalName}
            <br />
            {site.company.street}
            <br />
            {site.company.zip} {site.company.city}
          </address>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} {site.company.legalName}
          </p>
          <ul>
            <li>
              <Link href="/impressum">Impressum</Link>
            </li>
            <li>
              <Link href="/datenschutz">Datenschutz</Link>
            </li>
            <li>
              <Link href="/sicherheit">Sicherheit</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
