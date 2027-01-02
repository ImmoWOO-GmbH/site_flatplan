import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import Link from "next/link";
import { BrowserShot, ButtonLink, CheckList, IconCard, PanelHead, PointList, Section, SplitImage, StepRail } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { PraxisLinks } from "@/components/site/PraxisLinks";
import { IconBuilding, IconFacade, IconLayers, IconOrbit, IconPlan, IconSun } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "3D-Grundrisse online für Neubauwohnungen",
  description:
    "3D-Grundrisse und 360°-Rundgänge je Wohnung, direkt im Wohnungsfinder. Modelle und Renderings von Immowoo. Ideal, wenn noch nichts gebaut ist.",
  path: "/funktionen/3d-grundrisse",
});

const faqs = [
  {
    q: "Wie lässt sich ein Grundriss visualisieren?",
    a: "Aus dem Plan wird eine räumliche, möblierte Darstellung, die Käufer ohne Planlesen verstehen. In flatplan hängt die Visualisierung direkt an der Wohnung im Wohnungsfinder, mit Fläche, Zimmerzahl, Preis und Status. Ändert sich ein Wert im Dashboard, ändert er sich überall.",
  },
  {
    q: "Was ist ein 3D-Grundriss online?",
    a: "Ein Grundriss, der nicht als flache Zeichnung im PDF steckt, sondern räumlich im Browser dargestellt wird. Im Wohnungsfinder hängt er an der jeweiligen Wohnung, zusammen mit Fläche, Preis und Status.",
  },
  {
    q: "Können wir 3D-Grundrisse erstellen lassen, ohne selbst zu modellieren?",
    a: "Ja. Modelle, Renderings und 3D-Grundrisse erstellt die Immowoo Group auf Basis Ihrer Pläne. Sie liefern Unterlagen, wir kümmern uns um die Aufbereitung.",
  },
  {
    q: "Was passiert bei einer Planänderung?",
    a: "Geänderte Grundrisse werden nachgezogen und im Finder ersetzt. Preis und Status pflegen Sie ohnehin selbst im Dashboard, diese Werte sind sofort aktuell.",
  },
  {
    q: "Ist eine Visualisierung eine verbindliche Zusage?",
    a: "Nein. 3D-Grundrisse und Renderings veranschaulichen die Planung. Verbindlich sind Baubeschreibung und Vertragsunterlagen. Diesen Hinweis können Sie im Finder anzeigen.",
  },
  {
    q: "Welche Unterlagen braucht die Einrichtung?",
    a: "Zum Start reicht die Wohnungsliste mit Fläche, Zimmer und Preis. Modelle und Renderings erstellen wir, Grundrisse machen wir bei Bedarf. Haben Sie schon Pläne oder Bilder, schicken Sie sie uns, oft müssen wir sie aufbereiten.",
  },
  {
    q: "Geht es ohne Rendering?",
    a: "Für die Fassadenansicht brauchen wir Bilder, die machen wir, oder wir bereiten Ihre auf. Etage, Details, Merkliste und Anfragen laufen auch mit Grundrissen; den Rundgang hängen wir an, sobald die Bilder da sind.",
  },
  {
    q: "Wie lange dauert die Einrichtung?",
    a: "Sobald Modell, Bilder, Grundrisse und Liste stehen: wenige Tage, abhängig von Zahl der Einheiten und Ansichten. Preise und Status pflegen Sie danach selbst.",
  },
  {
    q: "Woher kommen die 360°-Panoramen?",
    a: "Im Neubau aus unserem Modell, im Bestand aus Fotografie vor Ort. Standpunkte sind verbunden, der Sprung zur Wohnung oder Galerie eingebaut.",
  },
];

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "3D-Grundrisse", path: "/funktionen/3d-grundrisse" },
]);

const layers = [
  {
    icon: <IconFacade size={18} />,
    title: "Die Wohnung auf dem Rendering",
    text: "Jede Einheit ist eine anklickbare Fläche. Farbe und Schraffur zeigen frei, reserviert oder verkauft. Zoom in die Ansicht, Wechsel zwischen Straße, Hof und Vogelperspektive.",
  },
  {
    icon: <IconLayers size={18} />,
    title: "Grundriss je Geschoss",
    text: "Für Wohnungen, die man von außen nicht sieht: Etage wählen, Wohnung öffnen. Fläche, Balkonanrechnung, Energieklasse und Fertigstellung auf einen Blick.",
  },
  {
    icon: <IconOrbit size={18} />,
    title: "Standpunkt in der Wohnung",
    text: "Verbundene 360°-Panoramen vom Wohnen bis auf die Loggia. Auf Wunsch mit Blickstatistik, damit Sie wissen, was Interessenten ansehen.",
  },
  {
    icon: <IconSun size={18} />,
    title: "Sonnenstand mit Nordwinkel",
    text: "Regler über Tag und Jahr. Der Schatten liegt auf Fassade und Loggia, bevor der erste Stein gesetzt ist.",
  },
];

export default function WohnungsfinderPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <StageHero
        id="finder-title"
        crumbs={t.visible}
        eyebrow="3D-Grundrisse"
        title="3D-Grundrisse online, die Käufer verstehen."
        lead={
          <p>
            Ein Klick auf die Loggia öffnet die Wohnung: 3D-Grundriss, Fläche, Preis und ob sie noch frei ist. Modelle und Renderings erstellt die Immowoo Group,
            fehlende Grundrisse ebenfalls. Ideal, wenn noch nichts gebaut ist.
          </p>
        }
        actions={
          <>
            <ButtonLink href="/demo">Demo anfragen</ButtonLink>
            <ButtonLink href="/#live-demo" variant="secondary">
              Live-Demo ansehen
            </ButtonLink>
          </>
        }
        scene="/images/grundriss-plaene-tisch.webp"
        sceneAlt="Ausgedruckte Grundrisspläne eines Neubaus auf einem Besprechungstisch"
        cards={[
          { title: "Fassade", text: "Wohnung auf dem Rendering wählen.", icon: <IconFacade size={28} /> },
          { title: "Etage und Grundriss", text: "Auch Einheiten, die man nicht sieht.", icon: <IconLayers size={28} /> },
          { title: "360° und Sonnenstand", text: "Raum und Licht vor dem Bau erleben.", icon: <IconOrbit size={28} /> },
        ]}
      />

      <Section labelledBy="ebenen-title">
        <div className="split">
          <div>
            <p className="eyebrow">Vier Ebenen</p>
            <h2 id="ebenen-title" className="type-section">
              Vom Haus bis zum Blick aus dem Fenster.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Alle Ebenen greifen auf dieselben Wohnungsdaten zu. Wer auf der Fassade eine Wohnung öffnet, sieht im Grundriss und im Rundgang dieselbe Einheit.
            </p>
          </div>
          <PointList items={layers} />
        </div>
      </Section>

      <Section tone="page" labelledBy="ui-title">
        <PanelHead
          id="ui-title"
          eyebrow="Oberfläche"
          title="Filter links, Modell rechts."
          aside={<p>Interessenten filtern nach Kaufpreis, Fläche und Verfügbarkeit und wechseln zwischen 3D-Finder und Etagenansicht.</p>}
        />
        <div className="panel-body">
          <BrowserShot src="/images/finder-3d-oberflaeche.webp" alt="Wohnungsfinder mit Projektübersicht, Preis- und Flächenfilter sowie 3D-Ansicht zweier Wohnhäuser" />
        </div>
      </Section>

      <SplitImage
        id="ansichten-title"
        eyebrow="Ansichten"
        title="Mehrere Blickwinkel, dieselben Wohnungen."
        image="/images/neubau-loggien.webp"
        imageAlt="Loggien eines Neubaus im Abendlicht"
        reverse
      >
        <p>Vogelperspektive, Straßenraum, Hofseite oder einzelne Bauabschnitte: Interessenten wechseln per Klick, die Wohnungen bleiben dieselben Datensätze.</p>
        <CheckList
          items={["Bilder in Desktop- und Mobilvariante", "Einbettung per iframe, Link oder eigene Domain", "Auf Wunsch nur „x von y frei“, ganz ohne Preise"]}
        />
      </SplitImage>


      <Section labelledBy="daten-title">
        <PanelHead
          id="daten-title"
          title="Welche Unterlagen für 3D-Grundrisse nötig sind."
          aside={<p>Sie müssen nichts selbst modellieren. Je vollständiger die Pläne, desto schneller steht der Finder.</p>}
        />
        <div className="panel-body grid grid-3">
          <IconCard
            icon={<IconPlan size={20} />}
            title="Grundrisse und Schnitte"
            text="Werkplanung oder Vertriebsgrundrisse als PDF oder CAD. Daraus entstehen die Grundrisse je Wohnung und das Modell."
          />
          <IconCard
            icon={<IconBuilding size={20} />}
            title="Ansichten und Materialien"
            text="Fassadenansichten, Materialangaben und, falls vorhanden, bestehende Renderings. Sie bestimmen, wie das Gebäude im Finder aussieht."
          />
          <IconCard
            icon={<IconLayers size={20} />}
            title="Wohnungsliste"
            text="Wohnungsnummer, Fläche, Zimmer, Geschoss und Preis. Diese Liste verbindet jede Fläche im Modell mit einem Datensatz."
          />
        </div>
      </Section>

      <Section tone="page" labelledBy="ablauf-title">
        <PanelHead id="ablauf-title" title="Vom Plan zum 3D-Grundriss im Finder." />
        <div className="panel-body">
          <StepRail
            steps={[
              { title: "Pläne übergeben", text: "Sie schicken Grundrisse, Ansichten und Wohnungsliste." },
              { title: "Modell und Renderings", text: "Die Immowoo Group baut das 3D-Modell und rendert Fassade, Grundrisse und Panoramen." },
              { title: "Finder einrichten", text: "Wir verknüpfen jede Fläche mit ihrer Wohnung und richten Ansichten ein." },
              { title: "Live gehen", text: "Preise und Status pflegen Sie danach selbst im Dashboard." },
            ]}
          />
        </div>
      </Section>

      <Section labelledBy="cgi-title">
        <div className="split">
          <div>
            <h2 id="cgi-title" className="type-section">
              CGI oder Foto-Rundgang: was wann passt.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Im Vorverkauf gibt es nichts zu fotografieren. Dort entstehen Grundrisse und Panoramen am Computer, als CGI aus dem 3D-Modell.
            </p>
          </div>
          <div className="stack text-body">
            <p>
              Ein CGI-Rundgang zeigt die Wohnung so, wie sie geplant ist: Raumfolge, Lichteinfall, Blick von der Loggia. Er lässt sich erstellen, bevor die Baugrube
              ausgehoben ist, und eignet sich deshalb für die Phase, in der die Vorverkaufsquote entsteht.
            </p>
            <p>
              Ein Foto-Rundgang entsteht vor Ort und kommt für Bestandsobjekte oder fertige Einheiten in Frage, etwa in der Restvermarktung. Beide Varianten laufen im
              selben Finder, die Standpunkte sind verbunden. Die Aufnahme vor Ort übernimmt unsere Schwestermarke FotoEstate, dort können Sie den{" "}
              <a href="https://fotoestate.de/leistungen/virtuelle-touren?utm_source=flatplan&utm_medium=referral&utm_campaign=funktionen-3d-grundrisse" className="inline-link">
                360°-Rundgang erstellen lassen
              </a>
              .
            </p>
            <p>
              Wie ein Rundgang vor Fertigstellung entsteht, beschreibt der Artikel{" "}
              <Link href="/blog/virtueller-rundgang-neubau" className="inline-link">
                Virtueller Rundgang im Neubau
              </Link>
              . Mehr zur Besichtigung ohne Musterwohnung finden Sie unter{" "}
              <Link href="/use-cases/virtuelle-besichtigung" className="inline-link">
                Virtuelle Besichtigung
              </Link>
              . Wege, Kosten und Ablauf für einzelne Wohnungen und ganze Projekte vergleicht der Ratgeber{" "}
              <Link href="/blog/3d-grundriss-erstellen" className="inline-link">
                3D-Grundriss erstellen lassen
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <SplitImage
        id="aenderung-title"
        tone="page"
        title="Wenn sich die Planung ändert."
        image="/images/architekturmodell-buero.webp"
        imageAlt="Architekturmodell eines Wohngebäudes auf einem Bürotisch"
      >
        <p>
          Im Vorverkauf ändern sich Grundrisse: Wohnungen werden zusammengelegt, Wände verschoben, Sonderwünsche eingeplant. Geänderte Grundrisse werden nachgezogen und
          im Finder ersetzt, Interessenten sehen den aktuellen Plan statt eines veralteten PDFs.
        </p>
        <p>Preis und Status ändern Sie selbst im Dashboard. Diese Werte sind sofort überall aktuell, auch im Exposé und in der Preisliste.</p>
      </SplitImage>

      <Section labelledBy="immowoo-title">
        <div className="split">
          <div>
            <h2 id="immowoo-title" className="type-section">
              3D-Grundrisse erstellen lassen: von Immowoo.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Modelle, Renderings und 3D-Grundrisse kommen von der Immowoo Group. Software und Visualisierung stammen damit aus einer Hand.
            </p>
          </div>
          <div className="stack text-body">
            <p>
              Sie brauchen keine eigene Agentur für die Visualisierung und keinen Abgleich zwischen Renderer und Softwareanbieter. Das Modell wird für den Finder
              gebaut: jede Wohnung als eigene Fläche, jede Ansicht passend zu den Datensätzen.
            </p>
            <p>
              Haben Sie bereits Renderings, bereiten wir sie auf. Was eine Visualisierung kostet und wovon der Aufwand abhängt, lesen Sie in{" "}
              <Link href="/blog/3d-visualisierung-neubau-kosten" className="inline-link">
                3D-Visualisierung im Neubau: Kosten
              </Link>
              . Den Prozess Schritt für Schritt beschreibt{" "}
              <Link href="/blog/3d-grundriss-erstellen" className="inline-link">
                3D-Grundriss erstellen
              </Link>
              .
            </p>
            <p>
              Den Sonnenstand je Wohnung zeigt die{" "}
              <Link href="/funktionen/sonnenstand" className="inline-link">
                Sonnenstand-Simulation
              </Link>
              , alle weiteren Funktionen finden Sie in der{" "}
              <Link href="/features" className="inline-link">
                Funktionsübersicht
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <div className="split split-4-8">
          <div>
            <h2 id="faq-title" className="type-section">
              Fragen zu 3D-Grundrissen.
            </h2>
          </div>
          <Faq items={faqs} />
        </div>
      </Section>

      <PraxisLinks page="/funktionen/3d-grundrisse" />

      <PassendDazu path="/funktionen/3d-grundrisse" />
      <CtaSection />
    </main>
  );
}
