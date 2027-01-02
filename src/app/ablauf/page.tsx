import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { ButtonLink, CheckList, PageHead, PanelHead, Section, StepRail } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

export const metadata: Metadata = pageMetadata({
  title: "So kommt Ihr Projekt in den Wohnungsfinder",
  description:
    "Vom Terminwunsch bis zum laufenden Betrieb: Ablauf, benötigte Unterlagen und Checkliste, damit Ihr Bauvorhaben im Wohnungsfinder live gehen kann.",
  path: "/ablauf",
});

const t = trail([{ name: "Ablauf und Unterlagen", path: "/ablauf" }]);

const steps = [
  { title: "Anfrage", text: "Sie wünschen einen Demo-Termin. Wir zeigen den Wohnungsfinder an einem laufenden Projekt und besprechen Ihr Vorhaben." },
  { title: "Unterlagen sichten", text: "Sie schicken Pläne und Wohnungsliste. Nach der Sichtung sagen wir, was verwertbar ist und was fehlt." },
  { title: "Modell und Bilder", text: "Aus den Unterlagen entstehen 3D-Modell, Renderings, Grundrisse je Wohnung und der Rundumblick. Vorhandenes Material wird verwendet, wo es passt." },
  { title: "Projekt einrichten", text: "Häuser, Etagen, Wohnungen, Grundrisse und Ansichten werden als Projekt angelegt. Neue Projekte starten als Entwurf und sind noch nicht öffentlich." },
  { title: "Prüfung", text: "Sie prüfen den Entwurf: Wohnungsnummern, Flächen, Zuordnung auf der Fassade. Korrekturen arbeiten wir ein." },
  { title: "Veröffentlichung", text: "Nach Ihrer Freigabe geht der Finder live, eingebettet in Ihre Projektseite oder unter eigener Domain." },
  { title: "Pflege im Dashboard", text: "Sie pflegen Status, Preise und Anfragen im Dashboard. Hosting und Updates übernehmen wir." },
];

const documents = [
  "Grundrisse und Schnitte als PDF oder CAD (Werkplanung oder Vertriebsgrundrisse)",
  "Ansichten des Gebäudes und Angaben zu Materialien und Farben",
  "Wohnungsliste mit Nummer, Wohnfläche, Zimmerzahl, Geschoss und Status (Preise, wenn sie im Finder erscheinen sollen)",
  "Lageplan und Adresse des Bauvorhabens",
  "Vorhandene Renderings oder Visualisierungen, falls vorhanden",
  "Logo und Farben für die Gestaltung, falls der Finder in Ihr Erscheinungsbild passen soll",
  "Ansprechperson für Rückfragen und für die Freigabe",
];

const faqs: FaqItem[] = [
  {
    q: "Muss ich eigene 3D-Modelle mitbringen?",
    a: "Nein. Sie liefern Pläne und Wohnungsliste, Modell und Renderings erstellt die Immowoo Group. Liegen schon Visualisierungen vor, prüfen wir, ob sie sich verwenden lassen.",
  },
  {
    q: "Gibt es eine Registrierung, um den Wohnungsfinder selbst anzulegen?",
    a: "Nein. Der Einstieg ist ein Demo-Termin. Wer zuerst selbst schauen möchte, kann das Demo-Projekt ohne Formular öffnen.",
  },
  {
    q: "Wie lange dauert es, bis der Finder live ist?",
    a: "Das hängt von der Zahl der Einheiten und Ansichten und vom vorhandenen Material ab. Den Zeitplan legen wir nach der Sichtung Ihrer Unterlagen fest.",
  },
  {
    q: "Was kostet die Einrichtung?",
    a: "Die Preise sind individuell und richten sich nach Wohneinheiten, Häusern und Ansichten. Für ein Projekt mit 10 Wohnungen beginnen sie bei 6.500 €. Ein Angebot erstellen wir, sobald Einheiten und Ansichten klar sind. Die Systematik steht unter Preise.",
  },
  {
    q: "Wer prüft die Daten vor der Veröffentlichung?",
    a: "Sie. Das Projekt liegt zunächst als Entwurf vor, und erst nach Ihrer Freigabe geht es live.",
  },
  {
    q: "Was, wenn sich die Planung ändert?",
    a: "Änderungen an Wohnungen, Preisen und Status pflegen Sie im Dashboard. Größere Planänderungen, etwa neue Grundrisse, besprechen wir mit Ihnen.",
  },
];

export default function AblaufPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <PageHead
        crumbs={t.visible}
        title="So kommt Ihr Projekt in den Wohnungsfinder."
        lead="Sie liefern Pläne und Wohnungsliste, wir richten den Finder ein. Hier steht, welche Schritte es gibt und was Sie vorbereiten können."
      >
        <div style={{ marginTop: "1.5rem" }}>
          <ButtonLink href="/demo">Demo anfragen</ButtonLink>
        </div>
      </PageHead>

      <Section labelledBy="schritte-title">
        <PanelHead id="schritte-title" title="Der Weg vom Plan zum laufenden Finder." />
        <div className="panel-body">
          <StepRail steps={steps} />
          <p className="text-body" style={{ marginTop: "1.5rem" }}>
            Den Vorverkauf rund um den Finder, von der Warteliste bis zum Notar, beschreibt die Seite{" "}
            <Link href="/use-cases/neubauvertrieb" className="inline-link">
              Neubau-Vorverkauf
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section tone="page" labelledBy="unterlagen-title">
        <h2 id="unterlagen-title" className="type-section">
          Diese Unterlagen helfen beim Start.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <CheckList items={documents} />
          <p>
            Es muss nicht alles vollständig sein. Nach der ersten Sichtung sagen wir, was verwertbar ist. Welche Daten für 3D-Grundrisse nötig sind, erklärt der Ratgeber{" "}
            <Link href="/blog/3d-grundriss-erstellen" className="inline-link">
              3D-Grundriss erstellen lassen
            </Link>
            , zur Wohnungsnummerierung der Beitrag{" "}
            <Link href="/blog/aufteilungsplan-wohnungsnummern" className="inline-link">
              Aufteilungsplan und Wohnungsnummern
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <PanelHead
          id="faq-title"
          title="Fragen zu Ablauf und Unterlagen."
          aside={
            <p>
              Kosten:{" "}
              <Link href="/preise" className="inline-link">
                Preise und Pakete
              </Link>
            </p>
          }
        />
        <div className="panel-body">
          <Faq items={faqs} />
        </div>
      </Section>

      <PassendDazu path="/ablauf" />
      <CtaSection />
    </main>
  );
}
