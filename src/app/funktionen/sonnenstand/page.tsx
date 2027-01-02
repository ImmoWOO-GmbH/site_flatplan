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
import { IconBuilding, IconCalendar, IconClock, IconFacade, IconLeads, IconNorth, IconSun } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Sonnenstand-Simulation für Neubauprojekte",
  description:
    "Sonnenstand und Schattenwurf je Wohnung zeigen, bevor gebaut ist: Uhrzeit und Jahreszeit einstellen, Licht auf Fassade und Loggia sehen.",
  path: "/funktionen/sonnenstand",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Sonnenstand-Simulation", path: "/funktionen/sonnenstand" },
]);

const faq: FaqItem[] = [
  {
    q: "Wie funktioniert die Sonnenstand-Simulation im Wohnungsfinder?",
    a: "Grundlage ist das 3D-Modell Ihres Bauvorhabens mit Lage und Nordausrichtung. Interessenten stellen über Regler Tageszeit und Jahreszeit ein, der Wohnungsfinder zeigt den Sonnenstand und den Schattenwurf auf Fassade, Balkonen und Loggien.",
  },
  {
    q: "Was brauchen Sie dafür von uns?",
    a: "Lageplan bzw. Grundstückslage und die Pläne des Gebäudes. Das 3D-Modell erstellt die Immowoo Group im Rahmen des Setups. Liegt bereits ein Modell vor, prüfen wir, ob es sich übernehmen lässt.",
  },
  {
    q: "Berücksichtigt die Simulation Nachbargebäude und Bäume?",
    a: "Die Simulation zeigt, was im Modell enthalten ist. Welche Umgebung wir abbilden, etwa angrenzende Gebäude, klären wir bei der Sichtung Ihrer Unterlagen. Interessenten sollten die Darstellung als Orientierung verstehen.",
  },
  {
    q: "Ist die Darstellung eine verbindliche Zusage zur Besonnung?",
    a: "Nein. Die Simulation ist eine Visualisierung zur Orientierung und ersetzt keine Baubeschreibung und kein Gutachten. Wir empfehlen, im Finder einen entsprechenden Hinweis zu zeigen.",
  },
  {
    q: "Funktioniert die Sonnenstand-Simulation auf dem Smartphone?",
    a: "Ja. Der Wohnungsfinder läuft im Browser auf Desktop, Tablet und Smartphone, ohne App.",
  },
  {
    q: "In welchem Tarif ist die Simulation enthalten?",
    a: "Sonnenstand und 360°-Rundgänge sind Teil des Tarifs Quartier. Für einzelne Häuser besprechen wir sie gern als Ergänzung. Details auf der Seite Preise.",
  },
];

const questions = [
  { icon: <IconClock size={18} />, title: "„Wann scheint die Sonne auf die Loggia?“", text: "Abendsonne auf dem Balkon ist für viele Käufer ein Kaufgrund. Mit der Simulation sehen sie es selbst, statt nur eine Himmelsrichtung im Exposé zu lesen." },
  { icon: <IconCalendar size={18} />, title: "„Wie sieht es im Winter aus?“", text: "Im Dezember steht die Sonne flach. Wer die Jahreszeit umstellen kann, versteht, wie viel Licht ein Erdgeschoss oder eine Nordwohnung auch im Winter bekommt." },
  { icon: <IconBuilding size={18} />, title: "„Welche Etage ist die richtige?“", text: "Höhere Geschosse bekommen oft mehr Licht. Die Simulation macht diesen Unterschied sichtbar und erklärt Preisabstufungen zwischen Etagen." },
  { icon: <IconNorth size={18} />, title: "„Wohin zeigen die Fenster?“", text: "Ausrichtung nach Süden, Westen oder Osten wird auf der Fassade erlebbar, ohne Kompass und Lageplan." },
];

export default function SonnenstandPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="sonne-title"
        crumbs={t.visible}
        eyebrow="Sonnenstand-Simulation"
        title="Sonnenstand und Schattenwurf sehen, bevor gebaut ist."
        lead={
          <p>
            Uhrzeit und Jahreszeit einstellen, und das Licht liegt auf Fassade und Loggia. Die Sonnenstand-Simulation beantwortet eine der häufigsten Käuferfragen im Neubau
            direkt im Wohnungsfinder.
          </p>
        }
        actions={
          <>
            <ButtonLink href="/demo">Demo anfragen</ButtonLink>
            <ButtonLink href="/features" variant="secondary">
              Alle Funktionen
            </ButtonLink>
          </>
        }
        scene="/images/sonnenstand-loggia.webp"
        sceneAlt="Sonnige Loggia eines Neubaus mit langen Schatten am Abend"
        cards={[
          { title: "Tageszeit", text: "Morgen, Mittag, Abend.", icon: <IconClock size={28} /> },
          { title: "Jahreszeit", text: "Von Sommer bis Winter.", icon: <IconCalendar size={28} /> },
          { title: "Je Wohnung", text: "Licht auf Fassade und Loggia.", icon: <IconSun size={28} /> },
        ]}
      />

      <Section labelledBy="fragen-title">
        <div className="split">
          <div>
            <p className="eyebrow">Käuferfragen</p>
            <h2 id="fragen-title" className="type-section">
              Die Lagefrage, beantwortet vor dem Aushub.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Ausrichtung und Besonnung entscheiden mit über Wohnqualität und Preis. Im Verkaufsgespräch lassen sie sich ohne Modell nur schwer erklären.
            </p>
          </div>
          <PointList items={questions} />
        </div>
      </Section>

      <Section tone="page" labelledBy="ablauf-title">
        <PanelHead
          id="ablauf-title"
          eyebrow="So entsteht die Simulation"
          title="Aus Plänen wird ein Modell mit Sonnenlauf."
          aside={<p>Die Sonnenstand-Simulation nutzt dasselbe 3D-Modell wie Fassade, Etagenplan und Rundgang. Es entsteht kein separates Projekt.</p>}
        />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail
            steps={[
              { title: "Lage und Pläne", text: "Grundstückslage, Nordausrichtung und Gebäudepläne." },
              { title: "3D-Modell", text: "Erstellt von der Immowoo Group, abgestimmt mit Ihnen." },
              { title: "Einbindung", text: "Regler für Tages- und Jahreszeit im Wohnungsfinder." },
              { title: "Im Vertrieb", text: "Online, im Verkaufsbüro und im Beratungsgespräch." },
            ]}
          />
        </div>
      </Section>

      <SplitImage
        id="vertrieb-title"
        eyebrow="Im Vertrieb"
        title="Ein Argument, das Interessenten selbst prüfen können."
        image="/images/neubau-abendlicht.webp"
        imageAlt="Neubau mit Loggien im warmen Abendlicht"
        reverse
      >
        <p>
          Statt „Westbalkon mit Abendsonne“ zu versprechen, zeigt der Vertrieb die Situation am Bildschirm. Interessenten probieren es zu Hause noch einmal aus und kommen
          mit konkreteren Fragen ins nächste Gespräch.
        </p>
        <CheckList
          items={[
            "Preisunterschiede zwischen Etagen und Ausrichtungen nachvollziehbar machen",
            "Fragen zu Licht und Verschattung früh klären",
            "Wohnungen mit weniger Sonne ehrlich und mit Stärken zeigen",
          ]}
        />
      </SplitImage>

      <Section labelledBy="kombi-title">
        <PanelHead id="kombi-title" eyebrow="Im Zusammenspiel" title="Teil des Wohnungsfinders, nicht ein weiteres Tool." />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconFacade size={20} />} title="Fassade und Status" text="Die Wohnung wählen, deren Licht man gerade gesehen hat, mit Grundriss, Preis und Verfügbarkeit." />
          <IconCard icon={<IconSun size={20} />} title="360°-Rundgang" text="Vom Sonnenstand auf der Fassade in die Räume der Wohnung, im selben Finder." />
          <IconCard icon={<IconLeads size={20} />} title="Anfrage mit Wohnungsnummer" text="Wer überzeugt ist, fragt direkt zu dieser Wohnung an. Der Vertrieb weiß, worum es geht." />
        </div>
        <p className="note-box" style={{ marginTop: "2rem" }}>
          Hintergründe für Käufer und Vertrieb lesen Sie im Ratgeber{" "}
          <Link href="/blog/sonnenstand-simulation-wohnung" className="inline-link">
            Sonnenstand und Schattenwurf
          </Link>
          . Wie das 3D-Modell entsteht, erklärt{" "}
          <Link href="/blog/3d-visualisierung-neubau-kosten" className="inline-link">
            3D-Visualisierung im Neubau
          </Link>
          . Ohne Gebäudemodell rechnet der{" "}
          <Link href="/sonnenstunden-rechner" className="inline-link">
            Sonnenstunden-Rechner
          </Link>{" "}
          die direkte Sonne nach Ort und Ausrichtung.
        </p>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <div className="split split-4-8">
          <div>
            <p className="eyebrow">Fragen</p>
            <h2 id="faq-title" className="type-section">
              Sonnenstand-Simulation: häufige Fragen.
            </h2>
          </div>
          <Faq items={faq} />
        </div>
      </Section>

      <PraxisLinks page="/funktionen/sonnenstand" />

      <PassendDazu path="/funktionen/sonnenstand" />
      <CtaSection title="Zeigen Sie Ihren Käufern, wo die Sonne steht." />
    </main>
  );
}
