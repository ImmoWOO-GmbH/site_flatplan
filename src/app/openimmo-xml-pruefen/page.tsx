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
import { OpenImmoPruefer } from "@/components/site/OpenImmoPruefer";

const path = "/openimmo-xml-pruefen";

export const metadata: Metadata = pageMetadata({
  title: "OpenImmo-XML prüfen: kostenloser Validator im Browser",
  description:
    "OpenImmo-Datei wählen oder einfügen: Der Prüfer meldet fehlende Pflichtangaben, falsche Zahlen- und Datumsformate, doppelte Objektnummern und Lücken im Energieausweis. Ohne Upload.",
  path,
});

const t = trail([
  { name: "Rechner und Vorlagen", path: "/werkzeuge" },
  { name: "OpenImmo-XML prüfen", path },
]);

const faq: FaqItem[] = [
  { q: "Wie prüfe ich eine OpenImmo-Datei?", a: "Wählen Sie die XML-Datei aus oder fügen Sie ihren Inhalt ein und klicken Sie auf „Datei prüfen“. Das Werkzeug liest die Datei im Browser, listet alle Objekte und nennt je Objekt Fehler und Hinweise mit dem betroffenen Element." },
  { q: "Ist das eine Validierung gegen das offizielle OpenImmo-Schema?", a: "Nein. Das Schema (XSD) gibt der OpenImmo e.V. heraus, es liegt diesem Werkzeug nicht bei. Geprüft werden Aufbau, die Angaben, ohne die Portale und CRM-Systeme ein Objekt in der Praxis nicht annehmen, und die Formate von Zahlen und Datumsangaben. Wer das Schema lizenziert hat, prüft zusätzlich dagegen." },
  { q: "Wird meine Datei hochgeladen?", a: "Nein. Die Datei wird nur in Ihrem Browser gelesen. Es wird nichts an einen Server übertragen und nichts gespeichert. Sie können das prüfen, indem Sie die Seite laden und danach die Netzverbindung trennen." },
  { q: "Welche Fehler findet der Prüfer in OpenImmo-Dateien?", a: "Zum Beispiel Preise mit Komma oder Tausenderpunkt statt Punkt als Dezimaltrennzeichen, fehlende Objektnummer (objektnr_extern), Kauf als Vermarktungsart ohne Kaufpreis, fehlende PLZ oder fehlender Ort und unvollständige Angaben zum Energieausweis." },
  { q: "Warum meldet der Prüfer Hinweise zum Energieausweis?", a: "Liegt ein Energieausweis vor, gehören Art des Ausweises, Kennwert, wesentlicher Energieträger, Baujahr und Effizienzklasse in die Immobilienanzeige (§ 87 GEG). Fehlen sie in der Datei, fehlen sie auch im Portal. Im Neubau vor Fertigstellung gibt es oft noch keinen Ausweis, deshalb ist das ein Hinweis und kein Fehler." },
  { q: "Kann ich ZIP-Dateien prüfen?", a: "Nein. OpenImmo-Lieferungen kommen oft als ZIP mit XML und Bildern. Entpacken Sie das Archiv und wählen Sie die XML-Datei. Ob die Bilddateien im Archiv liegen, prüft das Werkzeug nicht, nur ob jeder Anhang einen Pfad nennt." },
  { q: "Gibt es eine OpenImmo-Beispieldatei?", a: "Ja. Die Beispieldatei auf dieser Seite enthält ein erfundenes Neubauprojekt mit drei Wohnungen in den Zuständen frei, reserviert und verkauft. Sie lässt sich herunterladen und zum Testen eines Imports verwenden." },
];

const pruefungen: [string, string, string][] = [
  ["Datei", "Wohlgeformtes XML, Wurzelelement openimmo", "Fehler"],
  ["uebertragung", "Attribute art, umfang und version vorhanden und mit erlaubten Werten; sendersoftware und senderversion", "Fehler, bei Sendersoftware Hinweis"],
  ["anbieter", "openimmo_anid gefüllt, firma vorhanden, mindestens eine immobilie", "Fehler, bei Firma Hinweis"],
  ["objektkategorie", "nutzungsart und vermarktungsart mit einem Wert auf true, objektart gefüllt", "Fehler"],
  ["geo", "plz und ort vorhanden, PLZ mit vier oder fünf Ziffern, strasse", "Fehler, bei Straße und PLZ-Format Hinweis"],
  ["preise", "Kaufpreis bei KAUF, Kaltmiete bei MIETE_PACHT, Zahlen mit Punkt als Dezimaltrennzeichen, Währung", "Fehler, bei Währung Hinweis"],
  ["flaechen", "wohnflaeche bei Wohnnutzung, alle Werte als Zahl, anzahl_zimmer", "Fehler, bei Zimmern Hinweis"],
  ["freitexte", "objekttitel vorhanden und höchstens 100 Zeichen, objektbeschreibung", "Fehler, bei Länge und Beschreibung Hinweis"],
  ["verwaltung_techn", "objektnr_extern vorhanden und in der Datei eindeutig, aktionart bekannt, stand_vom als Datum, openimmo_obid", "Fehler, bei OBID Hinweis"],
  ["energiepass", "Art des Ausweises, Kennwert, Energieträger, Effizienzklasse, Baujahr", "Hinweis"],
  ["kontaktperson, anhaenge", "Ansprechperson vorhanden, jeder Anhang mit Pfad, mindestens ein Bild", "Hinweis, Anhang ohne Pfad Fehler"],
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
            "@type": "WebApplication",
            name: "OpenImmo-XML-Prüfer",
            url: `https://flatplan.de${path}`,
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Browser",
            inLanguage: "de",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
            publisher: { "@type": "Organization", name: "flatplan", url: "https://flatplan.de" },
          },
        ]}
      />
      <PageHead
        crumbs={t.visible}
        title="OpenImmo-XML prüfen."
        lead="Bevor eine OpenImmo-Datei an Portal oder CRM geht: Der Prüfer liest sie im Browser, listet alle Objekte und nennt je Objekt, was fehlt oder falsch formatiert ist. Die Datei verlässt Ihren Rechner nicht."
      />

      <Section tone="soft" labelledBy="pruefer-title">
        <h2 id="pruefer-title" className="type-section" style={{ marginBottom: "1.5rem" }}>
          Datei prüfen.
        </h2>
        <OpenImmoPruefer />
      </Section>

      <Section labelledBy="regeln-title">
        <h2 id="regeln-title" className="type-section">
          Was geprüft wird.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>
            Die Regeln stammen aus der Vorprüfung, die der flatplan-Export vor jeder Übergabe ausführt, ergänzt um Formatprüfungen. Ein Fehler heißt: Der Empfänger kann das
            Objekt so voraussichtlich nicht verarbeiten. Ein Hinweis heißt: Die Datei ist lesbar, im Portal fehlt aber etwas.
          </p>
        </div>
        <div className="pb-table">
          <table>
            <thead>
              <tr>
                <th scope="col">Element</th>
                <th scope="col">Prüfung</th>
                <th scope="col">Meldung</th>
              </tr>
            </thead>
            <tbody>
              {pruefungen.map(([a, b, c]) => (
                <tr key={a}>
                  <td>
                    <code>{a}</code>
                  </td>
                  <td>{b}</td>
                  <td>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="page" labelledBy="grenzen-title">
        <h2 id="grenzen-title" className="type-section">
          Was der Prüfer nicht leistet.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <CheckList
            items={[
              "Keine Prüfung gegen das Schema des OpenImmo e.V.: Reihenfolge der Elemente und seltene Felder bleiben ungeprüft.",
              "Keine Regeln einzelner Portale. Jedes Portal hat eigene Pflichtfelder und Grenzen, die in dessen Dokumentation stehen.",
              "Keine Prüfung der Bilddateien und keine Rückmeldedateien (openimmo_feedback).",
            ]}
          />
          <p>
            Wie die Datei aufgebaut ist, zeigt der Ratgeber <Link href="/blog/openimmo-schnittstelle-erklaert" className="inline-link">OpenImmo-XML erklärt</Link>. Was sich
            mit den jüngsten Versionen ändert, steht im Beitrag zu <Link href="/blog/openimmo-2-0-xml-1-2-7e-export" className="inline-link">OpenImmo 2.0 und 1.2.7e</Link>. Wie
            flatplan Wohnungen übergibt, beschreibt die Seite zur <Link href="/integrationen/openimmo" className="inline-link">OpenImmo-Schnittstelle</Link>.
          </p>
        </div>
      </Section>

      <Section labelledBy="beispiel-title">
        <h2 id="beispiel-title" className="type-section">
          OpenImmo-Beispieldatei für ein Neubauprojekt.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>
            Drei erfundene Wohnungen eines Hauses, je eine frei, reserviert und verkauft, mit Preisen, Flächen, Energieangaben und Objektnummern. Die Datei besteht die Prüfung
            ohne Fehler und eignet sich, um einen Import im CRM oder auf der eigenen Website zu testen.
          </p>
          <p className="tool-download">
            <a href="/downloads/openimmo-beispiel-neubau.xml" download className="btn btn-secondary">
              Beispieldatei laden (XML, 6 KB)
            </a>
            <small>Frei verwendbar, alle Angaben erfunden.</small>
          </p>
        </div>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <h2 id="faq-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Fragen zur Prüfung von OpenImmo-Dateien.
        </h2>
        <Faq items={faq} />
      </Section>

      <PassendDazu path="/openimmo-xml-pruefen" />
      <CtaSection />
    </main>
  );
}
