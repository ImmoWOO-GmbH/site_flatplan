import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { CheckList, PageHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

const path = "/vorlagen/preisliste-neubau";
const datei = "/downloads/preisliste-neubau-vorlage.xlsx";

export const metadata: Metadata = pageMetadata({
  title: "Preisliste Neubau: Vorlage für Excel zum Download",
  description:
    "Excel-Vorlage für die Preis- und Verfügbarkeitsliste eines Neubauprojekts: Status per Auswahl, Preis je m², Auswertung mit Vorverkaufsquote. Kostenlos, ohne Anmeldung.",
  path,
});

const t = trail([
  { name: "Rechner und Vorlagen", path: "/werkzeuge" },
  { name: "Preisliste Neubau (Excel)", path },
]);

const faq: FaqItem[] = [
  { q: "Welche Spalten gehören in eine Preisliste für Neubauwohnungen?", a: "Wohnungsnummer, Haus, Geschoss, Zimmer, Wohnfläche, Balkon oder Terrasse, Ausrichtung, Kaufpreis, Preis je Quadratmeter, Preis des Stellplatzes und Status. Intern kommen das Ende der Reservierung und eine Bemerkung dazu. Genau diese Spalten hat die Vorlage." },
  { q: "Kostet die Vorlage etwas?", a: "Nein. Sie laden die Datei ohne Anmeldung und ohne Angabe einer E-Mail-Adresse und dürfen sie frei verwenden und anpassen." },
  { q: "Funktioniert die Vorlage auch in LibreOffice, Numbers oder Google Tabellen?", a: "Die Datei ist ein gewöhnliches XLSX ohne Makros. Formeln, Statusauswahl und Färbung wurden in Excel-Format angelegt und mit LibreOffice Calc geprüft. In anderen Programmen kann die Darstellung abweichen." },
  { q: "Wie rechnet die Vorlage die Vorverkaufsquote?", a: "Das Blatt Vertriebsstand zählt Wohnungen und Kaufpreise je Status. Die Quote nach Volumen ist die Summe der verkauften Kaufpreise geteilt durch die Summe aller Kaufpreise, die Quote nach Wohnungen die Zahl der verkauften Wohnungen geteilt durch alle. Reservierungen stehen getrennt." },
  { q: "Wie gebe ich die Liste an Interessenten weiter?", a: "Blenden Sie die Spalten „Reserviert bis“ und „Bemerkung“ aus und drucken Sie das Blatt als PDF. Querformat und Wiederholung der Kopfzeile sind eingestellt. Tragen Sie vorher das Datum in Zeile 2 ein, damit jeder sieht, wie alt die Liste ist." },
  { q: "Ab wann lohnt sich statt der Excel-Liste eine Online-Liste?", a: "Sobald mehrere Personen den Status ändern oder die Liste an mehreren Orten steht, etwa als PDF auf der Projektseite, im Exposé und beim Makler. Dann laufen die Stände auseinander. Eine Online-Liste zeigt überall denselben Stand." },
];

export default function Page() {
  return (
    <main>
      <JsonLd
        data={[
          t.schema,
          faqSchema(faq),
          {
            "@context": "https://schema.org",
            "@type": "DigitalDocument",
            name: "Preisliste Neubau: Vorlage für Excel",
            description: "Preis- und Verfügbarkeitsliste für Neubauprojekte mit Statusauswahl, Preis je m² und Auswertung der Vorverkaufsquote.",
            url: `https://flatplan.de${path}`,
            encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            inLanguage: "de",
            isAccessibleForFree: true,
            dateModified: "2026-12-30",
            publisher: { "@type": "Organization", name: "flatplan", url: "https://flatplan.de" },
            associatedMedia: { "@type": "MediaObject", contentUrl: `https://flatplan.de${datei}` },
          },
        ]}
      />
      <PageHead
        crumbs={t.visible}
        title="Preisliste für Neubauwohnungen: Vorlage für Excel."
        lead="Eine Tabelle für Preise und Verfügbarkeit eines Bauvorhabens. Status wählen, die Zeile färbt sich, das zweite Blatt rechnet Volumen je Status und die Vorverkaufsquote."
      >
        <p className="tool-download">
          <a href={datei} download className="btn btn-primary">
            Vorlage laden (XLSX, 16 KB)
          </a>
          <small>Ohne Anmeldung, ohne Makros, frei verwendbar. Stand 30.12.2026.</small>
        </p>
      </PageHead>

      <Section labelledBy="inhalt-title">
        <h2 id="inhalt-title" className="type-section">
          Was in der Datei steckt.
        </h2>
        <div className="pb-table" style={{ maxWidth: "52rem" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Blatt</th>
                <th scope="col">Inhalt</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Preisliste</td>
                <td>
                  13 Spalten von der Wohnungsnummer bis zur Bemerkung, zwölf erfundene Beispielwohnungen in zwei Häusern. Preis je m² als Formel, Status als Auswahlliste
                  (frei, reserviert, verkauft) mit Färbung der Zeile, Filter in der Kopfzeile, vorbereitet für 200 Wohnungen.
                </td>
              </tr>
              <tr>
                <td>Vertriebsstand</td>
                <td>
                  Wohnungen und Volumen je Status, Anteile in Prozent, Vorverkaufsquote nach Volumen und nach Wohnungen, Quote einschließlich Reservierungen, fehlendes Volumen
                  bis zu einem Ziel, das Sie eintragen.
                </td>
              </tr>
              <tr>
                <td>Hinweise</td>
                <td>Kurze Anleitung und die Punkte, die vor der Weitergabe an Interessenten zu prüfen sind.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="page" labelledBy="regeln-title">
        <h2 id="regeln-title" className="type-section">
          Fünf Regeln für eine Preisliste, die keine Rückfragen auslöst.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <CheckList
            items={[
              "Stand und Datum stehen oben auf jeder Seite. Wer eine alte Liste in der Hand hat, soll es merken.",
              "Die Wohnungsnummer ist dieselbe wie im Aufteilungsplan, im Grundriss und im Kaufvertrag.",
              "Die Wohnfläche folgt einer genannten Berechnungsgrundlage; Balkon und Terrasse stehen zusätzlich in eigener Spalte.",
              "Stellplatz und Sonderwünsche sind nicht im Wohnungspreis versteckt, damit der Preis je m² vergleichbar bleibt.",
              "Verkaufte Wohnungen bleiben mit Status sichtbar, aber ohne Preis für Außenstehende, wenn Sie Preise nicht offenlegen wollen.",
            ]}
          />
          <p>
            Mehr zur Nummerierung steht im Beitrag zu <Link href="/blog/aufteilungsplan-wohnungsnummern" className="inline-link">Aufteilungsplan und Wohnungsnummern</Link>, zur
            Preisfindung im Beitrag zur <Link href="/blog/preisstrategie-neubau" className="inline-link">Preisstrategie im Neubau</Link>. Die Quote mit eigenen Zahlen
            durchrechnen: <Link href="/vorverkaufsquote-rechner" className="inline-link">Vorverkaufsquote-Rechner</Link>.
          </p>
        </div>
      </Section>

      <Section labelledBy="online-title">
        <h2 id="online-title" className="type-section">
          Wenn die Excel-Liste nicht mehr reicht.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>
            Eine Tabelle stimmt genau so lange, wie eine Person sie pflegt und niemand eine Kopie hat. Im Vertrieb liegt sie aber als PDF auf der Projektseite, im Postfach des
            Maklers und ausgedruckt im Musterbüro. In flatplan ändern Sie den Status an einer Stelle; Fassadenansicht, Etagenplan, Exposé und Liste zeigen ihn sofort. Wohnungsnummer,
            Haus, Geschoss, Zimmer, Flächen, Preis und Status dieser Vorlage sind dieselben Spalten wie in der Wohnungsliste, mit der ein Projekt in flatplan angelegt wird.
          </p>
          <p>
            <Link href="/verfuegbarkeitsliste-neubau-online" className="inline-link">Verfügbarkeitsliste online statt Excel und PDF</Link>
          </p>
        </div>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <h2 id="faq-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Fragen zur Preisliste.
        </h2>
        <Faq items={faq} />
      </Section>

      <PassendDazu path="/vorlagen/preisliste-neubau" />
      <CtaSection />
    </main>
  );
}
