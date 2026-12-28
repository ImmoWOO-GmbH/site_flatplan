import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { FeatureDetail } from "@/components/site/FeatureDetail";
import { Section } from "@/components/site/blocks";
import { UseCase } from "@/components/site/UseCase";
import { IconChart, IconExpose, IconKey, IconLayers, IconClock, IconBuilding } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Vorverkaufsquote und Vertriebsstand im Neubau",
  description:
    "Verkaufsvolumen und Vorverkaufsquote je Projekt auf einen Blick: mit Zielwert, Stand je Haus, Abschlussdaten, Druck, CSV und Wochenbericht.",
  path: "/funktionen/vertriebsstand",
});

export default function Page() {
  return (
    <FeatureDetail
      path="/funktionen/vertriebsstand"
      crumbName="Vertriebsstand"
      eyebrow="Vertriebsstand"
      title="Die Vorverkaufsquote, ohne eine Tabelle zu bauen."
      lead="Ihr Status und Ihre Preise sind gepflegt. Daraus rechnet das Dashboard, wie viel verkauft ist, was reserviert ist und was bis zum Ziel fehlt."
      utm="vertriebsstand"
      scene="/images/bank-finanzierung-gespraech.webp"
      sceneAlt="Gespräch zur Projektfinanzierung mit Unterlagen auf dem Tisch"
      heroCards={[
        { title: "Quote", text: "Nach Volumen und Einheiten.", icon: <IconChart size={28} /> },
        { title: "Ziel", text: "Was noch fehlt.", icon: <IconClock size={28} /> },
        { title: "Für die Bank", text: "Als PDF oder CSV.", icon: <IconExpose size={28} /> },
      ]}
      intro={
        <Section labelledBy="fall-title">
          <h2 id="fall-title" className="type-section" style={{ marginBottom: "2rem" }}>
            Am Donnerstag ist der Termin mit der Bank.
          </h2>
          <UseCase
            title="Stand öffnen, speichern, mitnehmen."
            href="/blog/vorverkaufsquote-steigern"
            linkText="Ratgeber: Vorverkaufsquote steigern"
            shot="vertriebsstand"
            alt="Vertriebsstand eines Beispielprojekts: 46,6 Prozent des Volumens verkauft, 2 Wohnungen reserviert, 4 offen, bis zum Ziel fehlen 767.400 Euro"
          >
            <p>
              Sie öffnen den Vertriebsstand, sehen die Quote und den fehlenden Betrag und speichern die Ansicht als PDF. Wer weiterrechnen will, bekommt dieselben
              Zahlen als CSV. Die Ansicht zeigt Beispieldaten.
            </p>
          </UseCase>
        </Section>
      }
      mainTitle="Was im Vertriebsstand steht."
      mainAside="Alle Projektmitglieder können ihn ansehen. Das Ziel legen Verwalter fest."
      cards={[
        { icon: <IconChart size={20} />, title: "Quote nach Volumen und Einheiten", text: "Verkauft, reserviert und offen, jeweils mit Anzahl und Betrag. Zur Quote zählt nur „Verkauft“." },
        { icon: <IconClock size={20} />, title: "Vorverkaufsziel", text: "Als Prozentwert des Volumens oder als fester Betrag. Die Ansicht zeigt, wie viel noch fehlt." },
        { icon: <IconBuilding size={20} />, title: "Je Haus und je Monat", text: "Stand nach Häusern und der Verlauf der letzten zwölf Monate mit Verkäufen, Aufhebungen und Reservierungen." },
        { icon: <IconKey size={20} />, title: "Abschlussdaten je Wohnung", text: "Notartermin, Beurkundung und Vertragspreis. Wo ein Vertragspreis steht, ersetzt er den Listenpreis. Keine Käuferdaten, nichts davon ist öffentlich." },
        { icon: <IconLayers size={20} />, title: "Im Wochenbericht", text: "Auf Wunsch schickt der Bericht die Quote und die Veränderung zur Vorwoche mit. Je Projekt einschaltbar, standardmäßig aus." },
        { icon: <IconExpose size={20} />, title: "PDF und CSV", text: "Zum Drucken, Ablegen oder Weiterrechnen. Die CSV enthält keine Daten von Käufern oder Interessenten." },
      ]}
      limits={[
        "Die Zahlen beruhen auf dem, was Sie in flatplan pflegen. Sie werden nicht gegen Kaufverträge geprüft.",
        "Welche Quote gilt und was als verkauft zählt, steht in Ihrem Kreditvertrag. flatplan gibt keinen Wert vor.",
        "Mietwohnungen sind nicht enthalten. Wohnungen ohne Preis werden gemeldet und fehlen im Volumen.",
        "Der Vergleich zur Vorwoche braucht einen gespeicherten Stand. Im ersten Bericht fehlt er.",
      ]}
      limitsTitle="Wie gerechnet wird."
      faqTitle="Vertriebsstand: häufige Fragen."
      faq={[
        { q: "Zählen Reservierungen zur Vorverkaufsquote?", a: "Nein. Reservierungen werden getrennt ausgewiesen. Zur Quote zählt nur der Status „Verkauft“." },
        { q: "Mit welchem Preis wird gerechnet?", a: "Mit dem Vertragspreis, wo einer in den Abschlussdaten eingetragen ist, sonst mit dem Listenpreis. Aktionspreise fließen nicht ein. Die Ansicht zeigt beide Anteile getrennt." },
        { q: "Wer sieht die Abschlussdaten?", a: "Nur die Verwaltung. Sie erscheinen weder in der Besucheransicht noch in Preisliste, API oder Portalexport. Ändern dürfen sie Bearbeiter und Verwalter." },
        { q: "Kann die Geschäftsführung den Stand per Mail bekommen?", a: "Ja, über den Wochenbericht. Sie schalten den Vertriebsstand je Projekt dazu und sehen dabei, wer den Bericht erhält." },
      ]}
      related={[
        { href: "/vorverkaufsquote-rechner", label: "Vorverkaufsquote-Rechner" },
        { href: "/funktionen/live-status", label: "Live-Status" },
        { href: "/funktionen/lead-generierung", label: "Anfragen und Nachrücker" },
        { href: "/funktionen/fragebogen-und-berichte", label: "Wochenbericht" },
        { href: "/branchen/bautraeger", label: "Für Bauträger" },
      ]}
      ctaTitle="Den Vertriebsstand in der Demo ansehen."
    />
  );
}
