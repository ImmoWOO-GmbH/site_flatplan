import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { PageHead, Section } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";

const path = "/werkzeuge";

export const metadata: Metadata = pageMetadata({
  title: "Rechner und Vorlagen für den Neubauvertrieb",
  description:
    "Kostenlose Werkzeuge für Bauträger und Vertrieb: MaBV-Ratenplan-Rechner, Vorverkaufsquote, OpenImmo-Prüfer, Sonnenstunden-Rechner, Preisliste als Excel-Vorlage, Baubeschreibung als Muster.",
  path,
});

const t = trail([{ name: "Rechner und Vorlagen", path }]);

type Eintrag = { href: string; art: string; titel: string; text: string };

const rechner: Eintrag[] = [
  { href: "/mabv-ratenplan-rechner", art: "Rechner", titel: "MaBV-Ratenplan-Rechner", text: "Vertragssumme eingeben, Bautenstände zu höchstens sieben Raten bündeln. Jede Rate nach § 3 Abs. 2 MaBV in Euro und Prozent, auch als CSV." },
  { href: "/vorverkaufsquote-rechner", art: "Rechner", titel: "Vorverkaufsquote-Rechner", text: "Quote nach Volumen und nach Wohnungen, fehlender Betrag bis zur Vorgabe der Bank und die Zahl der Verkäufe, die noch nötig sind." },
  { href: "/openimmo-xml-pruefen", art: "Prüfer", titel: "OpenImmo-XML prüfen", text: "OpenImmo-Datei im Browser prüfen: fehlende Angaben, falsche Formate, doppelte Objektnummern. Mit Beispieldatei für ein Neubauprojekt." },
  { href: "/sonnenstunden-rechner", art: "Rechner", titel: "Sonnenstunden-Rechner", text: "Von wann bis wann die Sonne auf Balkon oder Fenster scheint, nach Ort, Ausrichtung und Datum, für jeden Monat des Jahres." },
];

const vorlagen: Eintrag[] = [
  { href: "/vorlagen/preisliste-neubau", art: "Excel", titel: "Preisliste Neubau: Vorlage", text: "Preis- und Verfügbarkeitsliste mit Statusauswahl, Preis je m² und einem Blatt, das die Vorverkaufsquote rechnet." },
  { href: "/vorlagen/baubeschreibung-muster", art: "Word", titel: "Baubeschreibung: Muster", text: "Gegliedert nach den neun Mindestangaben aus Art. 249 § 2 EGBGB, mit Platzhaltern je Gewerk und dem Fertigstellungstermin." },
  { href: "/blog/expose-neubau-erstellen", art: "Word", titel: "Exposé Neubau: Vorlage", text: "Wohnungs-Exposé in sieben Teilen von der Titelseite bis zum nächsten Schritt. Die Vorlage liegt im Ratgeber zum Exposé." },
  { href: "/blog/vertriebsstart-neubau-checkliste", art: "Checkliste", titel: "Checkliste Vertriebsstart", text: "Was bis zum ersten Verkaufstag stehen muss: Unterlagen, Preise, Website, Abläufe im Vertrieb." },
  { href: "/wohnungsfinder-auswaehlen", art: "Checkliste", titel: "Wohnungsfinder auswählen", text: "Kriterien und Fragen an Anbieter, bevor Sie einen Wohnungsfinder beauftragen." },
  { href: "/wissen/glossar", art: "Nachschlagen", titel: "Glossar Neubauvertrieb", text: "Begriffe von Aufteilungsplan bis Vorverkaufsquote, kurz erklärt." },
];

function Karten({ items }: { items: Eintrag[] }) {
  return (
    <div className="tool-grid">
      {items.map((e) => (
        <Link key={e.href} href={e.href} className="card tool-card">
          <span className="tag">{e.art}</span>
          <h3 className="type-card" style={{ margin: 0 }}>
            {e.titel}
          </h3>
          <p>{e.text}</p>
        </Link>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main>
      <JsonLd
        data={[
          t.schema,
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Rechner und Vorlagen für den Neubauvertrieb",
            url: `https://flatplan.de${path}`,
            inLanguage: "de",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: [...rechner, ...vorlagen].map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.titel, url: `https://flatplan.de${e.href}` })),
            },
          },
        ]}
      />
      <PageHead
        crumbs={t.visible}
        title="Rechner und Vorlagen für den Neubauvertrieb."
        lead="Werkzeuge, die wir für Bauträger, Projektentwickler und Vertriebsteams gebaut haben. Alle kostenlos und ohne Anmeldung, die Rechner laufen im Browser und speichern nichts."
      />

      <Section labelledBy="rechner-title">
        <h2 id="rechner-title" className="type-section">
          Rechner und Prüfer.
        </h2>
        <Karten items={rechner} />
      </Section>

      <Section tone="page" labelledBy="vorlagen-title">
        <h2 id="vorlagen-title" className="type-section">
          Vorlagen, Muster und Checklisten.
        </h2>
        <Karten items={vorlagen} />
        <p className="text-body" style={{ marginTop: "2rem", maxWidth: "46rem" }}>
          Zusätzlich gibt es die <Link href="/demo-unterlagen" className="inline-link">Demo-Unterlagen</Link> mit Onepager und Wohnungsliste als CSV; sie kommen per E-Mail. Die
          Rechts- und Normangaben in den Vorlagen nennen ihre Quelle und ihren Stand. Sie ersetzen keine Rechtsberatung.
        </p>
      </Section>

      <CtaSection />
    </main>
  );
}
