import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import Link from "next/link";
import { BrandCard, ButtonLink, CheckList, IconCard, PanelHead, PointList, Section, SplitImage, StepRail } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconBuilding, IconCalendar, IconChart, IconCode, IconMail, IconPhone, IconShield } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Über uns: Immowoo Group GmbH, Grünwald",
  description:
    "Die Immowoo Group GmbH in Grünwald baut den Wohnungsfinder für den Neubau-Vorverkauf: Modelle, Renderings, Software und Betrieb, Hosting in Deutschland.",
  path: "/ueber-uns",
});

const t = trail([{ name: "Über uns", path: "/ueber-uns" }]);

const trades = [
  { icon: <IconBuilding size={20} />, title: "Modell und Rendering", text: "3D-Modelle und Renderings erstellen wir selbst. Vorhandene Pläne, CAD-Daten und Bilder bereiten wir auf, fehlende Grundrisse zeichnen wir." },
  { icon: <IconCode size={20} />, title: "Eigene Software", text: "Wohnungsfinder und Dashboard sind selbst entwickelt, kein zugekauftes White-Label-Produkt." },
  { icon: <IconChart size={20} />, title: "Dashboard und Daten", text: "Pflege, Auswertung und Schnittstellen: optionale CRM-Anbindung, Webhook, lesende REST-API und OpenImmo-Export." },
  { icon: <IconShield size={20} />, title: "Betrieb in Deutschland", text: "Hosting in Deutschland, Rollen je Projekt, Zwei-Faktor-Anmeldung, Änderungsprotokoll, tägliche Sicherung." },
];

const steps = [
  { title: "Gespräch", text: "Wir sprechen über Bauvorhaben, Vertriebsziel und vorhandenes Material." },
  { title: "Material", text: "Wir sichten Pläne und Bilder und erstellen, was fehlt: Modell, Renderings, Grundrisse." },
  { title: "Einrichtung", text: "Wohnungsliste, Status und Inhalte kommen in den Finder, die Einbindung in Ihre Website wird abgestimmt." },
  { title: "Vertrieb", text: "Sie pflegen Status und Preise im Dashboard, Anfragen kommen mit Wohnungsnummer an. Wir bleiben erreichbar." },
];

const contactWays = [
  { icon: <IconMail size={20} />, title: "E-Mail", text: <a href={`mailto:${site.company.email}`} className="inline-link">{site.company.email}</a> },
  { icon: <IconPhone size={20} />, title: "Telefon", text: <a href={site.company.phoneHref} className="inline-link">{site.company.phone}</a> },
  { icon: <IconCalendar size={20} />, title: "Demo-Termin", text: <Link href="/demo" className="inline-link">Demo-Termin direkt wählen</Link> },
];

export default function UeberUnsPage() {
  return (
    <main>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "AboutPage", name: "Über uns | flatplan.de", url: `${site.url}/ueber-uns`, about: { "@id": `${site.url}/#organization` } },
          t.schema,
        ]}
      />
      <StageHero
        id="ueber-title"
        crumbs={t.visible}
        eyebrow={`${site.company.legalName} · ${site.company.city}`}
        title="Wir kommen aus dem Rendering und haben die Software dazu gebaut."
        lead={
          <p>
            Die{" "}
            <a href="https://immowoo-group.de" className="inline-link">
              Immowoo Group
            </a>{" "}
            in Grünwald bei München erstellt 3D-Modelle und Renderings für Neubauprojekte, die Visualisierung läuft unter{" "}
            <a href="https://maxvisions.de" className="inline-link">
              MaxVisions
            </a>
            . Dazu entwickeln wir den Wohnungsfinder, der aus diesen Bildern eine Verkaufsansicht mit Live-Status je Wohnung macht.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Kontakt aufnehmen</ButtonLink>}
        scene="/images/neubau-loggien.webp"
        sceneAlt="Fassadendetail eines Neubaus mit Loggien im warmen Licht"
      />

      <Section labelledBy="gewerke-title">
        <PanelHead
          id="gewerke-title"
          eyebrow="Aus einer Hand"
          title="Bilder, Software und Betrieb vom selben Team."
          aside={<p>Sie haben einen Ansprechpartner für das, was Käufer sehen, und für das, was im Hintergrund läuft.</p>}
        />
        <div className="panel-body grid grid-4">
          {trades.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <SplitImage
        id="warum-title"
        tone="page"
        eyebrow="Warum flatplan"
        title="Weil Vorverkauf zu oft an einer PDF hängt."
        image="/images/neubau-bauzaun.webp"
        imageAlt="Neubau im Rohbau hinter einem Bauzaun"
        reverse
      >
        <p>
          Wir haben erlebt, wie Vertriebe mit Preislisten und Exposés arbeiten, während das Haus noch Zeichnung ist. Die Renderings waren längst da, nur zeigten sie keine
          einzelnen Wohnungen. Der Finder macht jede Wohnung in der Ansicht anklickbar, mit Grundriss, Preis und aktuellem Status.
        </p>
        <p>
          Warum eine PDF-Preisliste im laufenden Vertrieb schnell veraltet, beschreibt der Artikel{" "}
          <Link href="/blog/pdf-preisliste-ersetzen" className="inline-link">Warum die PDF-Preisliste im Neubau veraltet</Link>.
        </p>
        <p>
          <ButtonLink href="/referenzen" variant="text">
            Projekte ansehen
          </ButtonLink>
        </p>
      </SplitImage>

      <Section labelledBy="arbeitsweise-title">
        <PanelHead
          id="arbeitsweise-title"
          eyebrow="Arbeitsweise"
          title="Vom ersten Gespräch bis zur letzten Wohnung."
          aside={<p>Ein Ablauf, den wir an Ihr Projekt anpassen. Wie lange er dauert, hängt vor allem davon ab, welches Material schon vorliegt.</p>}
        />
        <div className="panel-body">
          <StepRail steps={steps} />
        </div>
      </Section>

      <Section tone="page" labelledBy="datenschutz-title">
        <PanelHead
          id="datenschutz-title"
          eyebrow="Datenschutz und Hosting"
          title="Anfragen sind personenbezogene Daten. So gehen wir damit um."
          aside={
            <p>
              Mehr zum Serverstandort im Artikel{" "}
              <Link href="/blog/hosting-deutschland-immobilien-software" className="inline-link">Hosting in Deutschland</Link>, zur Messung im Artikel{" "}
              <Link href="/blog/cookie-banner-vermeiden-messung" className="inline-link">Webanalyse ohne Cookie-Banner</Link>.
            </p>
          }
        />
        <div className="panel-body">
          <CheckList
            items={[
              "Hosting auf Servern in Deutschland, tägliche Sicherung",
              "Messung ohne Cookie-Banner und ohne IP-Speicherung",
              "Exposé-Versand erst nach Double-Opt-in",
              "Zwei-Faktor-Anmeldung, Rollen je Projekt und Änderungsprotokoll im Dashboard",
            ]}
          />
        </div>
      </Section>

      <Section labelledBy="kontaktwege-title">
        <PanelHead
          id="kontaktwege-title"
          eyebrow="Ansprechpartner"
          title="So erreichen Sie uns."
          aside={
            <p>
              Für Fragen zu einem laufenden Projekt, zu einem neuen Bauvorhaben oder für eine Demo. Antworten auf häufige Fragen stehen in der{" "}
              <Link href="/faq" className="inline-link">FAQ</Link>.
            </p>
          }
        />
        <div className="panel-body">
          <PointList items={contactWays} />
        </div>
      </Section>

      <BrandCard
        id="kontaktdaten-title"
        eyebrow="Unternehmen"
        title={site.company.legalName}
        items={[`${site.company.street}`, `${site.company.zip} ${site.company.city}`, site.company.phone, site.company.email]}
      >
        Anbieter von flatplan.de. Rechtliche Angaben finden Sie im Impressum.
      </BrandCard>

      <CtaSection />
    </main>
  );
}
