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
import { IconChart, IconDatabase, IconFacade, IconKey, IconLayers, IconLeads, IconPlan, IconQuartier } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Software für Projektentwickler im Vertrieb",
  description:
    "Software für Projektentwickler: Nachfrage je Wohnung messen, Status live zeigen, Dashboard für Steuerung und Finanzierer. Vom Wohnungsmix bis zur letzten Einheit.",
  path: "/branchen/projektentwicklung",
});

const t = trail([{ name: "Projektentwicklung", path: "/branchen/projektentwicklung" }]);

const cards = [
  {
    icon: <IconQuartier size={20} />,
    title: "Häuser und Ansichten",
    text: "Jedes Haus bekommt eigene Ansichten: Vogelperspektive, Straßenraum, Hofseite. Die Wohnungen bleiben dieselben Datensätze.",
  },
  {
    icon: <IconLayers size={20} />,
    title: "Der nächste Abschnitt",
    text: "Struktur übernehmen, Preise und Status neu setzen. Getrennte Finder, wenn Abschnitte getrennt vermarktet werden, verwaltet an einer Stelle.",
  },
  {
    icon: <IconChart size={20} />,
    title: "Quote je Abschnitt",
    text: "Preisliste, Auswertung und OpenImmo-Export aus dem Dashboard. Den Verkaufsstand je Abschnitt lesen Sie ab, statt ihn zusammenzusuchen.",
  },
  {
    icon: <IconKey size={20} />,
    title: "Rollen je Haus",
    text: "Eigenvertrieb, Makler und Partner sehen und ändern nur, was zu ihnen gehört. Jede Änderung steht im Protokoll.",
  },
];

const signals = [
  {
    icon: <IconFacade size={18} />,
    title: "Aufrufe je Wohnung",
    text: "Welche Einheiten werden geöffnet, welche übersprungen? Legen Sie die Werte nach Zimmerzahl, Etage oder Ausrichtung nebeneinander, entsteht ein Bild der Nachfrage je Wohnungstyp.",
  },
  {
    icon: <IconLeads size={18} />,
    title: "Merklisten und Anfragen",
    text: "Gemerkt ist ein stärkeres Signal als angesehen, angefragt ein stärkeres als gemerkt. Jede Anfrage trägt die Wohnungsnummer.",
  },
  {
    icon: <IconChart size={18} />,
    title: "Suchagent und Preis-Alarm",
    text: "Wer sich für vergebene Wohnungen oder eine Preisänderung vormerkt, zeigt, wo die Nachfrage das Angebot übersteigt.",
  },
];

const faq: FaqItem[] = [
  {
    q: "Was unterscheidet flatplan von einer Software für die Projektentwicklung?",
    a: "flatplan ist keine Software für Kalkulation, Planung oder Projektsteuerung. Es ist die Vertriebsoberfläche: Wohnungsfinder, Anfragen, Exposé und Auswertung. Vorhandene Systeme bleiben und bekommen Daten per Webhook, lesender REST-API oder CSV/Excel.",
  },
  {
    q: "Können wir die Nachfrage messen, bevor alle Preise feststehen?",
    a: "Ja. Mit einer Warteliste vor dem Vertriebsstart sammeln Sie bestätigte Kontakte, und Merklisten zeigen, welche Wohnungen vorgemerkt werden. Wie Sie das in Preise übersetzen, bleibt Ihre Entscheidung.",
  },
  {
    q: "Wie bilden wir mehrere Bauabschnitte ab?",
    a: "Als Häuser in einem Finder oder als getrennte Finder je Abschnitt, verwaltet an einer Stelle. Die Struktur übernehmen Sie für den nächsten Abschnitt und setzen Preise und Status neu.",
  },
  {
    q: "Welche Auswertungen gibt es?",
    a: "Aufrufe, geöffnete Wohnungen, Merklisten und Anfragen je Einheit und je Kanal über UTM, dazu einen Wochenbericht. Die Messung läuft ohne Cookie-Banner und ohne IP-Speicherung.",
  },
  {
    q: "Können wir den Vertriebsstand an Finanzierer weitergeben?",
    a: "Ja. Die Preisliste mit Status exportieren Sie als CSV oder Excel. Für eigene Berichtssysteme gibt es die lesende REST-API.",
  },
  {
    q: "Wer arbeitet im Dashboard?",
    a: "Eigenvertrieb, Makler und Partner mit eigenen Rollen je Haus oder Abschnitt. Die Anmeldung ist mit Zwei-Faktor-Verfahren abgesichert, Änderungen stehen im Protokoll.",
  },
  {
    q: "Brauchen wir eigene Renderings?",
    a: "Nein. 3D-Modelle und Renderings erstellt die Immowoo Group aus Ihren Plänen. Vorhandenes Material bereiten wir auf.",
  },
];

export default function ProjektentwicklungPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="pe-title"
        crumbs={t.visible}
        eyebrow="Für Projektentwicklung"
        title="Software für Projektentwickler, die den Vertrieb sichtbar macht."
        lead={
          <p>
            Mehrere Häuser und Bauabschnitte, verschiedene Vertriebspartner: Status und Preise pflegen Sie trotzdem nur an einer Stelle, und die Nachfrage je Wohnung lesen Sie
            im Dashboard ab.
          </p>
        }
        actions={<ButtonLink href="/demo">Demo anfragen</ButtonLink>}
        scene="/images/quartier-luftbild.webp"
        sceneAlt="Luftbild eines Wohnquartiers mit mehreren Neubauten"
        cards={[
          { title: "Mehrere Häuser", text: "In einem Finder vereint.", icon: <IconQuartier size={28} /> },
          { title: "Nachfrage je Typ", text: "Aufrufe, Merklisten, Anfragen.", icon: <IconChart size={28} /> },
          { title: "Rollen", text: "Je Haus und Partner.", icon: <IconKey size={28} /> },
        ]}
      />

      <Section labelledBy="quartier-title">
        <PanelHead
          id="quartier-title"
          eyebrow="Quartiere"
          title="Gebaut für Projekte mit mehr als einem Haus."
          aside={<p>Für Projekte mit vielen Einheiten gibt es den Tarif Quartier, inklusive 360°, Sonnenstand und CRM-Einrichtung.</p>}
        />
        <div className="panel-body grid grid-4">
          {cards.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="signale-title">
        <div className="split">
          <div>
            <p className="eyebrow">Wohnungsmix und Preise</p>
            <h2 id="signale-title" className="type-section">
              Nachfragesignale je Wohnungstyp.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Ob Zweizimmerwohnungen schneller gehen als Vierzimmerwohnungen oder ob die Südseite gefragter ist: Der Finder zeigt es, solange sich am Mix und an den Preisen
              noch etwas ändern lässt.
            </p>
            <p className="text-body" style={{ marginTop: "1rem", lineHeight: 1.7 }}>
              Die Signale ersetzen keine Marktanalyse, ergänzen sie aber um das tatsächliche Verhalten der Interessenten. Mehr im Artikel{" "}
              <Link href="/blog/projektentwicklung-vertriebsplanung" className="inline-link">
                Vertriebsplanung in der Projektentwicklung
              </Link>{" "}
              und unter{" "}
              <Link href="/blog/preisstrategie-neubau" className="inline-link">
                Preisstrategie im Neubau
              </Link>
              .
            </p>
          </div>
          <PointList items={signals} />
        </div>
      </Section>

      <SplitImage
        id="reporting-title"
        eyebrow="Reporting"
        title="Ein Stand für Steuerung und Finanzierer."
        image="/images/architekturmodell-buero.webp"
        imageAlt="Architekturmodell eines Quartiers auf einem Besprechungstisch"
      >
        <p>
          In der Projektentwicklung fragen mehrere Seiten nach dem Vertriebsstand: Geschäftsführung, Gesellschafter, Finanzierer. Wenn jede Antwort aus einer anderen Liste
          kommt, weichen die Zahlen voneinander ab.
        </p>
        <p>
          Im Dashboard ergibt sich der Stand aus dem Status jeder Wohnung. Den Wochenbericht lesen Sie direkt, die Preisliste mit Status geht als CSV oder Excel in Ihre
          Berichte.
        </p>
        <p>
          Wer den Vertrieb ganz auslagern möchte, findet bei der Immowoo Group den{" "}
          <a href="https://immowoo-group.de/de/bautraegervertrieb" className="inline-link">
            Bauträgervertrieb für Neubauprojekte
          </a>
          .
        </p>
        <CheckList items={["Verkaufsstand je Haus und Abschnitt", "Kanäle über UTM-Auswertung", "Preisliste als CSV oder Excel, lesende REST-API"]} />
        <p>
          Welche Zahlen wirklich gefragt sind, steht im Artikel{" "}
          <Link href="/blog/neubau-vertriebskennzahlen" className="inline-link">
            Kennzahlen im Neubauvertrieb
          </Link>
          .
        </p>
      </SplitImage>

      <Section tone="page" labelledBy="abschnitte-title">
        <PanelHead
          id="abschnitte-title"
          eyebrow="Bauabschnitte"
          title="Vom ersten Abschnitt zur Restvermarktung."
          aside={
            <p>
              Für die letzten Einheiten:{" "}
              <Link href="/blog/neubau-restvermarktung" className="inline-link">
                Restvermarktung im Neubau
              </Link>
              .
            </p>
          }
        />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail
            steps={[
              { title: "Erster Abschnitt", text: "Warteliste, Launch, Nachfrage je Wohnungstyp messen." },
              { title: "Auswerten", text: "Aufrufe, Merklisten und Anfragen mit dem Wohnungsmix abgleichen." },
              { title: "Nächster Abschnitt", text: "Struktur übernehmen, Preise und Status neu setzen." },
              { title: "Restvermarktung", text: "Suchagent und Preis-Alarm für die letzten Einheiten." },
            ]}
          />
        </div>
      </Section>

      <SplitImage
        id="kamera-title"
        eyebrow="Ansichten"
        title="Ein Quartier, mehrere Kamerapositionen."
        image="/images/finder-3d-fassade.webp"
        imageAlt="Zwei Wohnhäuser aus der Vogelperspektive im Wohnungsfinder"
        reverse
      >
        <p>
          Interessenten wechseln zwischen Gesamtansicht und einzelnen Häusern. Wer eine Wohnung aus der Hofansicht öffnet, sieht dieselbe Einheit wie aus der Straße.
        </p>
        <CheckList items={["Gesamtansicht und Hausansichten", "Etagenpläne je Haus", "Eigene Domain je Projekt oder Abschnitt"]} />
        <p>
          Wie die Modelle entstehen, steht unter{" "}
          <Link href="/funktionen/3d-grundrisse" className="inline-link">
            3D-Grundrisse
          </Link>
          .
        </p>
        <p>
          Für das Verkaufsbüro gibt es das Quartier auch als gedrucktes Modell: Die Immowoo-Marke{" "}
          <a href="https://formfuge.de/immobilienmodelle" className="inline-link">
            Formfuge
          </a>{" "}
          bietet 3D-Druck von Immobilienmodellen an.
        </p>
      </SplitImage>

      <Section tone="page" labelledBy="daten-title">
        <PanelHead id="daten-title" eyebrow="Schnittstellen" title="Daten dort, wo Sie sie brauchen." />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconDatabase size={20} />} title="REST-API und Webhook" text="Bestand lesend abfragen, Anfragen und Statusänderungen als Ereignis empfangen." />
          <IconCard icon={<IconPlan size={20} />} title="Preisliste und OpenImmo" text="CSV und Excel für Berichte, OpenImmo-Export für Portale, alles aus einem Datenstand." />
          <IconCard icon={<IconLeads size={20} />} title="CRM optional">
            <p>
              onOffice, Propstack oder Flowfact, wenn Ihr Vertrieb eines nutzt. Mehr unter{" "}
              <Link href="/funktionen/integrationen" className="inline-link">
                Integrationen
              </Link>
              .
            </p>
          </IconCard>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <PanelHead id="faq-title" eyebrow="Häufige Fragen" title="Fragen aus der Projektentwicklung." />
        <div className="panel-body">
          <Faq items={faq} />
        </div>
      </Section>

      <PraxisLinks page="/branchen/projektentwicklung" />

      <PassendDazu path="/branchen/projektentwicklung" />
      <CtaSection />
    </main>
  );
}
