import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, PointList, Section, SplitImage, StepRail } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { PraxisLinks } from "@/components/site/PraxisLinks";
import { IconBuilding, IconChart, IconClock, IconCrm, IconDatabase, IconFacade, IconHouse, IconLayers, IconLeads, IconQuartier } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Vertriebssoftware für Bauträger: Wohnungsfinder",
  description:
    "Schneller zur Vorverkaufsquote: Wohnungen live auf der Fassade, Anfragen mit WE-Nummer, Reporting für Geschäftsführung und Bank. Demo anfragen.",
  path: "/branchen/bautraeger",
});

const t = trail([{ name: "Bauträger", path: "/branchen/bautraeger" }]);

const gains = [
  {
    icon: <IconClock size={18} />,
    title: "Früher verkaufen",
    text: "Banken verlangen vor der Finanzierung häufig einen Vorverkaufsanteil. Der Finder startet den Verkauf, sobald die Pläne stehen, nicht erst mit der Musterwohnung.",
  },
  {
    icon: <IconLayers size={18} />,
    title: "Status ohne Rückfrage",
    text: "Frei, reserviert, verkauft als Farbe und Schraffur auf Fassade und Etage. Käufer, Makler und Portale sehen denselben Stand.",
  },
  {
    icon: <IconLeads size={18} />,
    title: "Warteliste vor dem Start",
    text: "Projektseite mit Countdown und Double-Opt-in. Am Starttag schreiben Sie an eine bestätigte Liste von Menschen, die schon eine Wohnung gemerkt haben.",
  },
  {
    icon: <IconDatabase size={18} />,
    title: "Preisliste und Portale",
    text: "CSV, Excel und OpenImmo-XML aus denselben Daten wie der Finder. Ein CRM wie onOffice binden wir an, wenn Sie eines nutzen.",
  },
];

const questions = [
  {
    icon: <IconChart size={20} />,
    title: "Wie weit ist der Vorverkauf?",
    text: "Der Vertriebsstand zeigt Verkaufsvolumen und Quote, je Haus und im Verlauf. Die Zahlen ergeben sich aus dem gepflegten Status, nicht aus einer separaten Tabelle.",
  },
  {
    icon: <IconLeads size={20} />,
    title: "Woher kommen die Interessenten?",
    text: "Über UTM-Parameter und QR-Codes je Projekt und Wohnung sehen Sie, ob eine Anfrage vom Bauzaun, aus einer Anzeige oder vom Portal kommt.",
  },
  {
    icon: <IconFacade size={20} />,
    title: "Welche Wohnungen laufen nicht?",
    text: "Aufrufe, Merklisten und Anfragen je Einheit zeigen, wo Interesse fehlt. So wird eine Preis- oder Grundrissfrage früh sichtbar, nicht erst bei der Restvermarktung.",
  },
];

const types = [
  { icon: <IconBuilding size={20} />, title: "Mehrfamilienhaus", text: "Ein Haus, eine Fassade, Etagenpläne mit allen Einheiten. Der typische Einstieg mit einem Finder je Bauvorhaben." },
  { icon: <IconQuartier size={20} />, title: "Quartier mit Bauabschnitten", text: "Mehrere Häuser in einem Finder, eigene Ansichten je Haus und getrennte Auswertung je Abschnitt." },
  { icon: <IconHouse size={20} />, title: "Reihen- und Doppelhäuser", text: "Jedes Haus ist eine anklickbare Einheit auf der Gesamtansicht, mit Grundriss je Geschoss und eigenem Status." },
];

const faq: FaqItem[] = [
  {
    q: "Ersetzt flatplan unsere Bauträger-Software?",
    a: "Nein. ERP, Buchhaltung, Kalkulation und Ihr CRM bleiben, wie sie sind. flatplan ist die Vertriebsoberfläche für Käufer und Vertrieb: Wohnungsfinder, Anfragen, Exposé und Auswertung. Daten tauschen Sie per CRM-Anbindung, Webhook, lesender REST-API oder CSV/Excel aus.",
  },
  {
    q: "Welche Vorverkaufsquote verlangt die Bank?",
    a: "Das legt jede Bank je Projekt selbst fest. Häufig wird eine Spanne zwischen einem Drittel und der Hälfte der Wohnfläche oder des Volumens genannt, eine feste Regel gibt es nicht. Der Finder hilft, schneller dorthin zu kommen, und zeigt den Stand jederzeit.",
  },
  {
    q: "Können wir den Verkaufsstand der Bank zeigen?",
    a: "Ja. Den Vertriebsstand mit Volumen und Vorverkaufsquote speichern Sie als PDF oder CSV und legen ihn Ihrer üblichen Berichterstattung bei. Er beruht auf den gepflegten Angaben und ist nicht gegen die Kaufverträge geprüft.",
  },
  {
    q: "Wann können wir mit dem Vertrieb starten?",
    a: "Sobald Pläne und Wohnungsliste vorliegen. Modell, Renderings und fehlende Grundrisse erstellt die Immowoo Group. Den Zeitplan legen wir nach der Sichtung Ihrer Unterlagen fest.",
  },
  {
    q: "Wer pflegt Status und Preise?",
    a: "Ihr Vertrieb im Dashboard. Über Rollen legen Sie fest, wer reservieren, verkaufen oder Preise ändern darf. Jede Änderung steht im Änderungsprotokoll.",
  },
  {
    q: "Arbeiten auch externe Makler mit dem Finder?",
    a: "Ja. Makler und Vertriebspartner erhalten eigene Rollen. Alle sehen denselben Status, was Doppelvergaben vermeidet.",
  },
  {
    q: "Wo werden die Daten gespeichert?",
    a: "Auf Servern in Deutschland, mit täglicher Sicherung und Zwei-Faktor-Anmeldung für das Dashboard. Die Messung kommt ohne Cookie-Banner und ohne IP-Speicherung aus.",
  },
];

export default function BautraegerPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="bautraeger-title"
        crumbs={t.visible}
        eyebrow="Für Bauträger"
        title="Vertriebssoftware für Bauträger, die ab dem Plan verkauft."
        lead={
          <p>
            Die Bank will eine Quote sehen, Käufer wollen ihre Wohnung sehen. Der Wohnungsfinder zeigt jede Einheit auf der Fassade, mit Grundriss, Preis und Live-Status,
            ab dem Tag, an dem die Pläne stehen.
          </p>
        }
        actions={<ButtonLink href="/demo">Demo anfragen</ButtonLink>}
        scene="/images/dashboard-vertrieb-laptop.webp"
        sceneAlt="Laptop mit Vertriebsdashboard und Wohnungsstatus eines Neubauprojekts"
        cards={[
          { title: "Verkauf ab Plan", text: "Keine Musterwohnung nötig.", icon: <IconFacade size={28} /> },
          { title: "Quote im Blick", text: "Status je Haus und Abschnitt.", icon: <IconChart size={28} /> },
          { title: "Anfragen mit WE", text: "Weniger Rückfragen im Vertrieb.", icon: <IconLeads size={28} /> },
        ]}
      />

      <Section labelledBy="nutzen-title">
        <div className="split">
          <div>
            <p className="eyebrow">Was sich ändert</p>
            <h2 id="nutzen-title" className="type-section">
              Der Vorverkauf beginnt mit dem Plan.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Jede Woche, in der Käufer nichts sehen können, verlängert die Phase bis zur Finanzierung. Der Finder gibt dem Vertrieb vom ersten Tag an etwas Konkretes in
              die Hand.
            </p>
          </div>
          <PointList items={gains} />
        </div>
      </Section>

      <SplitImage
        id="quote-title"
        tone="page"
        eyebrow="Vorverkaufsquote"
        title="Die Quote, die die Bank sehen will, an einer Stelle."
        image="/images/bank-finanzierung-gespraech.webp"
        imageAlt="Gespräch zur Projektfinanzierung mit Unterlagen auf dem Tisch"
      >
        <p>
          Viele Bauträgerfinanzierungen werden erst ausgezahlt, wenn ein Teil der Einheiten verkauft ist. Welcher Anteil das ist, legt die Bank je Projekt fest. Für Sie zählt
          zweierlei: schnell dorthin kommen und den Stand jederzeit belegen können.
        </p>
        <p>
          Im Finder ist der Status jeder Wohnung die eine Quelle. Was der Vertrieb reserviert oder verkauft, sehen Käufer sofort auf der Fassade, und der{" "}
          <Link href="/funktionen/vertriebsstand" className="inline-link">
            Vertriebsstand
          </Link>{" "}
          rechnet daraus die Quote für den Termin mit der Bank.
        </p>
        <CheckList items={["Quote mit Zielwert und fehlendem Betrag", "Als PDF oder CSV, auf Wunsch im Wochenbericht", "Änderungsprotokoll für jede Statusänderung"]} />
        <p>
          Wie Sie die Quote schneller erreichen, beschreibt der Artikel{" "}
          <Link href="/blog/vorverkaufsquote-steigern" className="inline-link">
            Vorverkaufsquote steigern
          </Link>
          , die Grundlagen der Finanzierung stehen unter{" "}
          <Link href="/blog/bautraegerfinanzierung-grundlagen" className="inline-link">
            Bauträgerfinanzierung
          </Link>
          .
        </p>
      </SplitImage>

      <Section labelledBy="gf-title">
        <PanelHead
          id="gf-title"
          eyebrow="Reporting"
          title="Antworten für die Geschäftsführung."
          aside={
            <p>
              Welche Kennzahlen wirklich zählen, steht im Artikel{" "}
              <Link href="/blog/neubau-vertriebskennzahlen" className="inline-link">
                Kennzahlen im Neubauvertrieb
              </Link>
              .
            </p>
          }
        />
        <div className="panel-body grid grid-3">
          {questions.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
        <p className="text-body" style={{ marginTop: "1.5rem", lineHeight: 1.7, maxWidth: "52rem" }}>
          Aufrufe, Kanäle und Anfragen kommen als Wochenbericht. Die Messung läuft ohne Cookie-Banner und ohne IP-Speicherung, damit nichts die Fassade verdeckt und die
          Zahlen nicht von der Zustimmung zu einem Banner abhängen.
        </p>
      </Section>

      <SplitImage
        id="marge-title"
        tone="page"
        eyebrow="Preisgestaltung"
        title="Sehen, welche Wohnungen gefragt sind."
        image="/images/neubau-abendlicht.webp"
        imageAlt="Mehrgeschossiger Neubau im Abendlicht"
        reverse
      >
        <p>
          Das Dashboard zeigt, welche Einheiten angesehen, gemerkt und angefragt werden. Das ist ein frühes Signal für die Preise der nächsten Abschnitte, lange bevor die
          letzte Wohnung verkauft ist.
        </p>
        <CheckList items={["Aufrufe und Anfragen je Wohnung", "Kanäle über UTM, auch vom Bauzaun", "Wochenbericht für die Geschäftsführung"]} />
        <p>
          Mehr dazu im Artikel{" "}
          <Link href="/blog/preisstrategie-neubau" className="inline-link">
            Preisstrategie im Neubau
          </Link>
          .
        </p>
      </SplitImage>

      <Section labelledBy="systeme-title">
        <div className="split">
          <div>
            <p className="eyebrow">Bestehende Systeme</p>
            <h2 id="systeme-title" className="type-section">
              Ihr ERP und Ihr CRM bleiben.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Bauträger-Software für Kalkulation, Bauabrechnung und Buchhaltung ersetzt flatplan nicht. Der Finder ergänzt sie um das, was Käufer sehen, und gibt Daten über
              Schnittstellen weiter.
            </p>
          </div>
          <PointList
            items={[
              {
                icon: <IconCrm size={18} />,
                title: "CRM optional",
                text: (
                  <>
                    Anfragen mit Wohnungsnummer gehen an onOffice, Propstack oder Flowfact, wenn Sie eines davon nutzen. Details unter{" "}
                    <Link href="/funktionen/integrationen" className="inline-link">
                      Integrationen
                    </Link>
                    .
                  </>
                ),
              },
              {
                icon: <IconDatabase size={18} />,
                title: "Webhook und REST-API",
                text: "Für eigene Systeme: Ereignisse per Webhook, Bestand über eine lesende REST-API.",
              },
              {
                icon: <IconLayers size={18} />,
                title: "OpenImmo und Preisliste",
                text: "OpenImmo-Export für Portale, Preisliste als CSV oder Excel aus denselben Daten wie der Finder.",
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="page" labelledBy="typen-title">
        <PanelHead id="typen-title" eyebrow="Projekttypen" title="Für Einzelhaus, Reihenhaus und Quartier." />
        <div className="panel-body grid grid-3">
          {types.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <Section labelledBy="start-title">
        <PanelHead
          id="start-title"
          eyebrow="Start"
          title="Was Sie liefern, was wir übernehmen."
          aside={
            <ButtonLink href="/use-cases/neubauvertrieb" variant="text">
              Ablauf im Detail
            </ButtonLink>
          }
        />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail
            steps={[
              { title: "Sie liefern", text: "Pläne und Wohnungsliste mit Flächen, Zimmern und Preisen." },
              { title: "Wir erstellen", text: "3D-Modell, Renderings und fehlende Grundrisse." },
              { title: "Wir richten ein", text: "Finder, Exposé-Gate, Domain oder Einbettung." },
              { title: "Sie verkaufen", text: "Status und Preise pflegen Sie im Dashboard." },
            ]}
          />
        </div>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <PanelHead
          id="faq-title"
          eyebrow="Häufige Fragen"
          title="Fragen von Bauträgern."
          aside={
            <ButtonLink href="/preise" variant="text">
              Preise und Tarife
            </ButtonLink>
          }
        />
        <div className="panel-body">
          <Faq items={faq} />
        </div>
      </Section>

      <PraxisLinks page="/branchen/bautraeger" />

      <PassendDazu path="/branchen/bautraeger" />
      <CtaSection title="Zeigen Sie Ihr nächstes Projekt, bevor es gebaut ist." />
    </main>
  );
}
