import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { ButtonLink, CheckList, PageHead, PanelHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder auswählen: Kriterien-Checkliste",
  description:
    "Woran Sie einen guten Wohnungsfinder für den Neubau erkennen: Kriterien-Tabelle, Fragen an jeden Anbieter und Checkliste für die Demo.",
  path: "/wohnungsfinder-auswaehlen",
});

const t = trail([{ name: "Wohnungsfinder auswählen", path: "/wohnungsfinder-auswaehlen" }]);

const criteria: { name: string; question: string; why: string }[] = [
  { name: "Live-Status", question: "Zeigt der Finder frei, reserviert und verkauft sofort, nachdem der Vertrieb den Status ändert?", why: "Ein veralteter Stand erzeugt Anfragen zu vergebenen Wohnungen." },
  { name: "Anfragen mit Wohnungsnummer", question: "Nennt jede Anfrage die gewählte Wohnung?", why: "Der Vertrieb muss nicht nachfragen, um welche Einheit es geht." },
  { name: "Pflege durch den Vertrieb", question: "Wer ändert Status und Preise, und wie viele Schritte braucht das?", why: "Der Pflegealltag entscheidet, ob der Finder aktuell bleibt." },
  { name: "Rollen und Rechte", question: "Gibt es getrennte Zugänge, etwa für Vertrieb und Partner, und wird protokolliert, wer was geändert hat?", why: "Verhindert geteilte Zugangsdaten und unklare Änderungen." },
  { name: "Schnittstellen", question: "Welche CRM-Systeme lassen sich anbinden, gibt es OpenImmo-Export, und in welche Richtung fließen die Daten?", why: "Doppelte Pflege in mehreren Systemen vermeiden." },
  { name: "Hosting und Messung", question: "Wo liegen die Daten, und braucht die Messung ein Cookie-Banner?", why: "Betrifft Datenschutzprüfung und Einbindung in Ihre Projektseite." },
  { name: "Mobile Nutzung", question: "Lässt sich der Finder auf dem Smartphone vollständig bedienen?", why: "Viele Interessenten rufen die Seite zuerst mobil auf." },
  { name: "Bildmaterial", question: "Wer liefert Rendering, 3D-Modell und Grundrisse, und wer hält die Nutzungsrechte?", why: "Bildmaterial kann den größten Teil der Gesamtkosten ausmachen." },
  { name: "Gesamtkosten", question: "Was fällt über die gesamte Vermarktungsdauer an, einschließlich Hosting, Änderungen und Verlängerung?", why: "Angebote sind nur mit gleichen Posten vergleichbar." },
  { name: "Projektende", question: "Was passiert mit Daten und Finder nach der Vermarktung?", why: "Archivierung und Datenexport sollten vorher geklärt sein." },
];

const demoChecks = [
  "Der Finder läuft öffentlich als Demo und lässt sich auf dem Smartphone öffnen.",
  "Ich sehe nicht nur die Ansicht für Interessenten, sondern auch das Dashboard für die Pflege.",
  "Eine Wohnung lässt sich auf der Fassade oder im Etagenplan wählen und zeigt Grundriss, Fläche, Preis und Status.",
  "Eine Testanfrage kommt mit Wohnungsnummer an.",
  "Die Person, die später pflegt, ist bei der Demo dabei.",
  "Alle Kostenposten stehen schriftlich im Angebot.",
];

const faqs: FaqItem[] = [
  {
    q: "Woran erkenne ich einen guten Wohnungsfinder?",
    a: "An der Pflege im Alltag: Der Status ist sofort überall aktuell, Anfragen nennen die Wohnungsnummer, und der Finder ist mobil voll nutzbar. Die Inszenierung ist nachrangig.",
  },
  {
    q: "Sollte ich mehrere Anbieter vergleichen?",
    a: "Ja. Fragen Sie jeden mit demselben Kriterienkatalog an und lassen Sie sich die Pflegeoberfläche zeigen, nicht nur die Ansicht für Interessenten.",
  },
  {
    q: "Welche Kosten gehören in den Vergleich?",
    a: "Einrichtung, Bildmaterial, laufende Gebühr, Hosting, Änderungen bei Planänderung, Schnittstellen und Verlängerung. Details stehen im Ratgeber zum Anbietervergleich.",
  },
  {
    q: "Brauche ich für einen Wohnungsfinder ein CRM?",
    a: "Nein. Ein eigenes Dashboard für Status und Anfragen reicht. Eine CRM-Anbindung lohnt sich, wenn Ihr Vertrieb bereits damit arbeitet.",
  },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <PageHead
        crumbs={t.visible}
        title="Wohnungsfinder auswählen: diese Kriterien zählen."
        lead="Eine Entscheidungshilfe für Bauträger und Vertriebsteams: zehn Kriterien mit Prüffrage, dazu eine Checkliste für die Demo. Ohne Anbieternamen, damit Sie jeden Anbieter an denselben Fragen messen können."
      >
        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <ButtonLink href="/demo">Demo anfragen</ButtonLink>
        </div>
      </PageHead>

      <Section labelledBy="kriterien-title">
        <PanelHead id="kriterien-title" title="Zehn Kriterien mit Prüffrage." />
        <div className="panel-body">
          <div className="pb-table">
          <table>
            <thead>
              <tr>
                <th scope="col">Kriterium</th>
                <th scope="col">Prüffrage an den Anbieter</th>
                <th scope="col">Warum es zählt</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((c) => (
                <tr key={c.name}>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.question}</td>
                  <td>{c.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      </Section>

      <Section tone="page" labelledBy="demo-title">
        <h2 id="demo-title" className="type-section">
          Checkliste für die Demo.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <CheckList items={demoChecks} />
          <p>
            Anbieterarten, Kostenmodelle und typische Fehler beschreibt der Ratgeber{" "}
            <Link href="/blog/wohnungsfinder-anbieter-vergleich" className="inline-link">
              Wohnungsfinder-Anbieter im Vergleich
            </Link>
            , die Grundlagen die Seite{" "}
            <Link href="/blog/interaktiver-wohnungsfinder-was-ist-das" className="inline-link">
              Was ist ein interaktiver Wohnungsfinder?
            </Link>
            . Den Funktionsumfang von flatplan.de zeigt die Übersicht{" "}
            <Link href="/features" className="inline-link">
              Funktionen
            </Link>
            , den Weg ins Projekt die Seite{" "}
            <Link href="/ablauf" className="inline-link">
              Ablauf und Unterlagen
            </Link>
            . Weiter: {" "}
            <Link href="/wohnungsfinder-eigenbau-oder-anbieter" className="inline-link">Eigenbau oder Anbieter</Link>,{" "}
            <Link href="/vertriebssoftware-bautraeger" className="inline-link">Vertriebssoftware für Bauträger</Link> und{" "}
            <Link href="/verfuegbarkeitsliste-neubau-online" className="inline-link">Verfügbarkeitsliste online</Link>.
          </p>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <PanelHead id="faq-title" title="Fragen zur Auswahl." />
        <div className="panel-body">
          <Faq items={faqs} />
        </div>
      </Section>

      <PassendDazu path="/wohnungsfinder-auswaehlen" />
      <CtaSection />
    </main>
  );
}
