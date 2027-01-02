import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { PageHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

const path = "/vorlagen/baubeschreibung-muster";
const datei = "/downloads/baubeschreibung-muster.docx";

export const metadata: Metadata = pageMetadata({
  title: "Baubeschreibung Muster: Word-Vorlage nach Art. 249 EGBGB",
  description:
    "Muster für die Baubeschreibung im Neubau als Word-Datei: gegliedert nach den neun Mindestangaben aus Art. 249 § 2 EGBGB, mit Platzhaltern je Gewerk. Kostenlos, ohne Anmeldung.",
  path,
});

const t = trail([
  { name: "Rechner und Vorlagen", path: "/werkzeuge" },
  { name: "Baubeschreibung Muster (Word)", path },
]);

const faq: FaqItem[] = [
  { q: "Was muss in einer Baubeschreibung stehen?", a: "Die wesentlichen Eigenschaften des Bauwerks in klarer Weise, mindestens die neun Punkte aus Art. 249 § 2 Abs. 1 EGBGB: allgemeine Beschreibung, Art und Umfang der Leistungen, Gebäudedaten und Pläne, Energie-, Brandschutz- und Schallschutzstandard, Baukonstruktion, Innenausbau, Gebäudetechnik, Qualitätsmerkmale sowie Sanitär, Elektro, Informationstechnik und Außenanlagen. Dazu kommen verbindliche Angaben zur Fertigstellung." },
  { q: "Gilt das auch für Bauträger?", a: "Ja. § 650u BGB erklärt für den Bauträgervertrag die Vorschriften über den Bauvertrag für anwendbar und nimmt nur einzelne Paragrafen aus. § 650j BGB, der auf Art. 249 EGBGB verweist, gehört nicht zu den Ausnahmen." },
  { q: "Wann muss der Käufer die Baubeschreibung bekommen?", a: "Rechtzeitig vor Abgabe seiner Vertragserklärung und in Textform (Art. 249 § 1 EGBGB). Im Neubauvertrieb heißt das: vor dem Notartermin, mit genug Zeit zum Lesen." },
  { q: "Was passiert bei unklaren Angaben?", a: "Dann wird der Vertrag unter Berücksichtigung aller Umstände ausgelegt, vor allem des Komfort- und Qualitätsstandards der übrigen Beschreibung. Zweifel gehen zu Lasten des Unternehmers (§ 650k Abs. 2 BGB). Formulierungen wie „hochwertig“ oder „nach Wahl des Bauträgers“ sind deshalb ein Risiko." },
  { q: "Muss ein Fertigstellungstermin drinstehen?", a: "Ja. Die Baubeschreibung muss verbindliche Angaben zum Zeitpunkt der Fertigstellung enthalten. Steht der Baubeginn noch nicht fest, ist die Dauer der Baumaßnahme anzugeben (Art. 249 § 2 Abs. 2 EGBGB)." },
  { q: "Ersetzt das Muster die rechtliche Prüfung?", a: "Nein. Das Muster ist ein Gerüst mit Platzhaltern. Die fertige Baubeschreibung wird Teil der notariellen Urkunde und sollte vorher rechtlich und fachlich geprüft werden." },
];

const punkte: [string, string, string][] = [
  ["1", "Allgemeine Beschreibung des Gebäudes, gegebenenfalls Haustyp und Bauweise", "Art des Gebäudes, Zahl der Wohnungen und Geschosse, Bauweise, Gegenstand des Vertrags"],
  ["2", "Art und Umfang der Leistungen, gegebenenfalls Planung, Bauleitung, Arbeiten am Grundstück, Baustelleneinrichtung, Ausbaustufe", "Was enthalten ist und was nicht, Verfahren für Sonderwünsche"],
  ["3", "Gebäudedaten, Pläne mit Raum- und Flächenangaben, Ansichten, Grundrisse und Schnitte", "Wohnfläche mit Berechnungsgrundlage, Raumliste, Planstand mit Datum"],
  ["4", "Gegebenenfalls Energie-, Brandschutz- und Schallschutzstandard, Bauphysik", "Energiestandard, vereinbartes Schallschutzniveau mit Norm und Ausgabe"],
  ["5", "Baukonstruktionen aller wesentlichen Gewerke", "Gründung, Wände, Decken, Dach, Fassade, Fenster, Balkone"],
  ["6", "Gegebenenfalls Innenausbau", "Böden je Raum, Oberflächen, Fliesen, Türen"],
  ["7", "Gegebenenfalls gebäudetechnische Anlagen", "Heizung, Warmwasser, Lüftung, Aufzug, Photovoltaik"],
  ["8", "Qualitätsmerkmale, denen das Gebäude genügen muss", "Normen mit Ausgabe, Barrierefreiheit, Nachweise, Maßstab für „gleichwertig“"],
  ["9", "Gegebenenfalls Sanitärobjekte, Armaturen, Elektroanlage, Installationen, Informationstechnologie, Außenanlagen", "Stückzahlen und Serien, Steckdosen je Raum, Datennetz, Wege und Bepflanzung"],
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
            name: "Baubeschreibung Muster (Word-Vorlage)",
            description: "Muster für die Baubeschreibung eines Neubaus, gegliedert nach Art. 249 § 2 EGBGB.",
            url: `https://flatplan.de${path}`,
            encodingFormat: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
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
        title="Baubeschreibung: Muster als Word-Vorlage."
        lead="Ein Gerüst für die Baubeschreibung im Neubau, gegliedert nach den neun Mindestangaben des Gesetzes und dem Fertigstellungstermin. Mit Platzhaltern je Gewerk, zum Überschreiben."
      >
        <p className="tool-download">
          <a href={datei} download className="btn btn-primary">
            Muster laden (DOCX, 39 KB)
          </a>
          <small>Ohne Anmeldung, frei verwendbar. Stand 30.12.2026.</small>
        </p>
      </PageHead>

      <Section labelledBy="gliederung-title">
        <h2 id="gliederung-title" className="type-section">
          Die Gliederung folgt dem Gesetz.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>
            Seit 2018 schreibt das Bauvertragsrecht vor, was Verbraucher vor Vertragsschluss über das Bauwerk erfahren müssen. Die Mindestangaben stehen in Art. 249 § 2 EGBGB.
            Das Muster übernimmt diese Reihenfolge, damit kein Pflichtpunkt fehlt, und nennt je Abschnitt, was in der Praxis hineingehört.
          </p>
        </div>
        <div className="pb-table">
          <table>
            <thead>
              <tr>
                <th scope="col">Nr.</th>
                <th scope="col">Mindestangabe nach Art. 249 § 2 Abs. 1 EGBGB</th>
                <th scope="col">Im Muster vorbereitet</th>
              </tr>
            </thead>
            <tbody>
              {punkte.map(([n, a, b]) => (
                <tr key={n}>
                  <td>{n}</td>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
              <tr>
                <td>Abs. 2</td>
                <td>Verbindliche Angaben zum Zeitpunkt der Fertigstellung, ersatzweise zur Dauer der Baumaßnahme</td>
                <td>Fertigstellungsdatum oder Bauzeit in Monaten</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="kauf-stand">Quelle: Art. 249 §§ 1 und 2 EGBGB, §§ 650j, 650k, 650u BGB, gelesen am 29.12.2026 auf gesetze-im-internet.de.</p>
      </Section>

      <Section tone="page" labelledBy="formulieren-title">
        <h2 id="formulieren-title" className="type-section">
          So wird aus dem Muster eine belastbare Baubeschreibung.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>
            <strong>Konkret statt wertend.</strong> „Eichenparkett, Landhausdiele, geölt“ lässt sich prüfen, „hochwertiger Bodenbelag“ nicht. Weil Zweifel zu Lasten des
            Unternehmers gehen, lohnt sich jede Zahl und jede Serie.
          </p>
          <p>
            <strong>Fehlendes benennen.</strong> Was nicht gebaut oder nicht geliefert wird, steht ausdrücklich drin: keine Küche, keine Malerarbeiten in der Tiefgarage. Schweigen
            wird im Streit selten zugunsten des Bauträgers gelesen.
          </p>
          <p>
            <strong>Normen mit Ausgabe.</strong> Beim Schallschutz reicht „nach DIN“ nicht. Nennen Sie Norm, Teil, Ausgabe und das vereinbarte Niveau.
          </p>
          <p>
            <strong>Eine Fassung für alle.</strong> Exposé, Website und Vertriebsgespräch dürfen der Baubeschreibung nicht widersprechen. Versionsnummer und Datum auf jeder Seite
            helfen, wenn sich während des Vertriebs etwas ändert.
          </p>
          <p>
            Wie man den Text für Käufer lesbar macht, zeigt der Ratgeber <Link href="/blog/baubeschreibung-verstaendlich" className="inline-link">Baubeschreibung im Neubau</Link>.
            Wie verbindlich Bilder sind, steht im Beitrag zu <Link href="/blog/renderings-verbindlichkeit-bautraeger" className="inline-link">Renderings und Verbindlichkeit</Link>.
            Für das Exposé gibt es eine eigene <Link href="/blog/expose-neubau-erstellen" className="inline-link">Exposé-Vorlage für den Neubau</Link>.
          </p>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <h2 id="faq-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Fragen zur Baubeschreibung.
        </h2>
        <Faq items={faq} />
      </Section>

      <PassendDazu path="/vorlagen/baubeschreibung-muster" />
      <CtaSection />
    </main>
  );
}
