import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, IconCard, PanelHead, Section } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { IconBuilding, IconChart, IconKey, IconLeads, IconMail, IconShield } from "@/components/icons";

const STAND = "19. Dezember 2026";
const STAND_ISO = "2026-12-19";

export const metadata: Metadata = pageMetadata({
  title: "Sicherheit und Datenschutz bei flatplan",
  description:
    "Hosting in Deutschland, Verschlüsselung, Zugriff mit Passkey und Rollen, tägliche Sicherung und Datenschutz: die Angaben zu flatplan, mit Stand.",
  path: "/sicherheit",
});

const t = trail([{ name: "Sicherheit und Datenschutz", path: "/sicherheit" }]);

const topics = [
  { icon: <IconBuilding size={20} />, title: "Hosting in Deutschland", text: "Website und Anwendung laufen auf Servern in Deutschland." },
  { icon: <IconShield size={20} />, title: "Verschlüsselte Übertragung", text: "flatplan.de wird ausschließlich über HTTPS ausgeliefert und sendet einen HSTS-Header, der Browser auf die verschlüsselte Verbindung festlegt. Das Zertifikat stammt von Let's Encrypt." },
  { icon: <IconKey size={20} />, title: "Anmeldung mit Passkey", text: "Im Dashboard melden sich Nutzer mit Passkey oder Passwort an. Bei Passkeys liegt auf dem Server nur der öffentliche Schlüssel." },
  { icon: <IconShield size={20} />, title: "Zweiter Faktor", text: "Zusätzlich zum Passwort lässt sich ein Einmalcode per Authenticator-App aktivieren." },
  { icon: <IconBuilding size={20} />, title: "Rollen je Projekt", text: "Betrachter, Bearbeiter, Verwalter und Admin dürfen unterschiedlich viel. Jede Person sieht nur die Projekte, die ihr zugewiesen sind, und die Berechtigung wird bei jeder Anfrage serverseitig neu geprüft." },
  { icon: <IconChart size={20} />, title: "Protokolle", text: "Anmeldeversuche mit Ausgang, Zeit und Browser sowie Änderungen an Wohnungen, Preisen und Einstellungen stehen in Protokollen." },
  { icon: <IconLeads size={20} />, title: "Tägliche Sicherung", text: "Die Daten werden täglich gesichert." },
  { icon: <IconMail size={20} />, title: "Anfragen und Messung", text: "Das Exposé geht erst nach Double-Opt-in raus. Die Messung kommt ohne Cookie-Banner und ohne IP-Speicherung aus. Anfragen zu einem Bauprojekt gehen im Rahmen der Auftragsverarbeitung an den jeweiligen Bauträger oder Makler." },
];

export default function SicherheitPage() {
  return (
    <main>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${site.url}/sicherheit#webpage`,
            name: "Sicherheit und Datenschutz bei flatplan",
            url: `${site.url}/sicherheit`,
            inLanguage: "de-DE",
            dateModified: STAND_ISO,
            about: { "@id": `${site.url}/#organization` },
          },
          t.schema,
        ]}
      />
      <StageHero
        id="sicherheit-title"
        crumbs={t.visible}
        eyebrow={`Stand ${STAND}`}
        title="Sicherheit und Datenschutz bei flatplan."
        lead={
          <p>
            Hier steht, was wir zu Hosting, Verschlüsselung, Zugriff, Sicherung und Datenschutz belegen können. Mehr behaupten wir nicht. Für alles Weitere sprechen Sie uns direkt an.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Sicherheitsfrage stellen</ButtonLink>}
        scene="/images/neubau-loggien.webp"
        sceneAlt="Fassadendetail eines Neubaus mit Loggien im warmen Licht"
      />

      <Section labelledBy="themen-title">
        <PanelHead id="themen-title" title="Was für flatplan gilt." />
        <div className="panel-body grid grid-4">
          {topics.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="rechtliches-title">
        <PanelHead id="rechtliches-title" title="Rechtliches und Ansprechpartner." />
        <div className="panel-body stack">
          <p>
            Die verbindlichen Angaben zur Verarbeitung personenbezogener Daten stehen in der{" "}
            <Link href="/datenschutz" className="inline-link">Datenschutzerklärung</Link>, die Anbieterangaben im{" "}
            <Link href="/impressum" className="inline-link">Impressum</Link>. Weitere Hintergründe zum Serverstandort beschreibt der Artikel{" "}
            <Link href="/blog/hosting-deutschland-immobilien-software" className="inline-link">Hosting in Deutschland</Link>.
          </p>
          <p>
            Fragen zu Rechenzentrumsbetreiber, Auftragsverarbeitungsvertrag, Zertifizierungen oder Sicherheitsprüfungen beantworten wir auf Anfrage unter{" "}
            <a href={`mailto:${site.company.email}`} className="inline-link">{site.company.email}</a> oder{" "}
            <a href={site.company.phoneHref} className="inline-link">{site.company.phone}</a>. Anbieter ist die {site.company.legalName}, {site.company.city}.
          </p>
          <p>Stand dieser Seite: {STAND}.</p>
        </div>
      </Section>

      <PassendDazu path="/sicherheit" />
      <CtaSection />
    </main>
  );
}
