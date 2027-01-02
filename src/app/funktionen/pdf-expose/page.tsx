import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, Section, SplitImage, StepRail } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { PraxisLinks } from "@/components/site/PraxisLinks";
import { IconChart, IconExpose, IconQr, IconShield } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Exposé-Generator für Neubauwohnungen",
  description:
    "Exposé je Wohnung mit aktuellem Preis und Status, Versand nach Double-Opt-in. Schluss mit veralteten PDF-Preislisten.",
  path: "/funktionen/pdf-expose",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Exposé-Generator", path: "/funktionen/pdf-expose" },
]);

const items = [
  {
    icon: <IconShield size={20} />,
    title: "Download nach Bestätigung",
    text: "Pflichtfelder, Double-Opt-in und Nachweis der Einwilligung. Jeder Download ist eine Anfrage mit Wohnungsnummer.",
  },
  {
    icon: <IconExpose size={20} />,
    title: "Wohnungsblatt aus Live-Daten",
    text: "Preis, Fläche, Energiedaten und Grundriss aus dem aktuellen Stand erzeugt. Oder Ihr gestaltetes PDF, unverändert hinterlegt.",
  },
  {
    icon: <IconChart size={20} />,
    title: "Preisliste als CSV und Excel",
    text: "Synchron mit dem Status im Finder. Wer die Liste druckt, druckt den Stand von heute.",
  },
  {
    icon: <IconQr size={20} />,
    title: "QR je Projekt und Wohnung",
    text: "Als SVG in jeder Größe druckfähig. Auf der Zielseite auf Wunsch nur „x von y frei“, ganz ohne Preise.",
  },
];

const faqs: FaqItem[] = [
  {
    q: "Wie erstelle ich ein Exposé für ein Neubauprojekt?",
    a: "Hinterlegen Sie die Wohnungen einmal im Dashboard: Grundriss, Fläche, Zimmer, Geschoss, Energiedaten, Preis und Status. Daraus erzeugt flatplan je Wohnung ein Exposé als PDF, das beim Download über das Double-Opt-in läuft und bei jeder Änderung automatisch aktuell ist.",
  },
  {
    q: "Was macht der Exposé-Generator?",
    a: "Er erzeugt für jede Wohnung ein Exposé aus den Daten im Dashboard: Grundriss, Fläche, Zimmer, Geschoss, Energiedaten, Preis und Status. Ändern Sie einen Wert, ist das nächste Exposé automatisch auf dem neuen Stand.",
  },
  {
    q: "Können wir unser eigenes, gestaltetes Exposé verwenden?",
    a: "Ja. Sie können ein fertig gestaltetes PDF hinterlegen, das unverändert ausgeliefert wird. Der Download läuft dann trotzdem über das Double-Opt-in.",
  },
  {
    q: "Warum erst nach Double-Opt-in?",
    a: "So wissen Sie, dass die E-Mail-Adresse stimmt und der Interessent den Versand selbst angestoßen hat. Die Einwilligung wird dokumentiert. Welche Texte und Hinweise rechtlich nötig sind, klären Sie mit Ihrem Datenschutzbeauftragten, das hier ist keine Rechtsberatung.",
  },
  {
    q: "Was passiert mit bereits verschickten Exposés, wenn sich der Preis ändert?",
    a: "Ein schon heruntergeladenes PDF bleibt, wie es ist. Neue Abrufe zeigen den neuen Preis, und der Finder zeigt immer den aktuellen Stand. Deshalb verweist das Exposé auf die Wohnung im Finder.",
  },
  {
    q: "Sehen wir, wer welches Exposé angefordert hat?",
    a: "Ja. Jeder Abruf ist eine Anfrage mit Wohnungsnummer im Dashboard. Sie sehen, welche Wohnungen besonders oft angefragt werden.",
  },
  {
    q: "Gibt es die Preisliste weiter als Datei?",
    a: "Ja, als CSV oder Excel aus dem aktuellen Stand. Für Bank, Partner oder den internen Bericht exportieren Sie sie jederzeit neu.",
  },
  {
    q: "Ist das Exposé auch ohne CRM nutzbar?",
    a: "Ja. Exposé-Anfragen landen im Dashboard. Ein CRM wie onOffice, Propstack oder Flowfact kann optional angebunden werden.",
  },
];

export default function ExposePage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <StageHero
        id="expose-title"
        crumbs={t.visible}
        eyebrow="Exposé-Generator"
        title="Der Exposé-Generator, der immer aktuell ist."
        lead={
          <p>
            Exposé, Preisliste und QR-Code kommen aus denselben Daten wie die Fassade. Ändert sich ein Preis oder Status, stimmen alle neuen Unterlagen, ohne dass
            jemand ein PDF neu baut.
          </p>
        }
        actions={<ButtonLink href="/demo">Demo anfragen</ButtonLink>}
        scene="/images/expose-preisliste.webp"
        sceneAlt="Gedrucktes Exposé und Preisliste einer Neubauwohnung auf einem Schreibtisch"
        cards={[
          { title: "Exposé-Gate", text: "Download nach bestätigter E-Mail.", icon: <IconExpose size={28} /> },
          { title: "Preisliste", text: "Immer der aktuelle Stand.", icon: <IconChart size={28} /> },
          { title: "Signal im Dashboard", text: "Jeder Abruf mit Wohnungsnummer.", icon: <IconQr size={28} /> },
        ]}
      />

      <Section labelledBy="unterlagen-title">
        <PanelHead
          id="unterlagen-title"
          title="Ein Datenstand für alles, was verschickt und gedruckt wird."
          aside={<p>Sie entscheiden, ob Exposés aus dem Finder erzeugt werden oder ob Ihr gestaltetes PDF hinterlegt bleibt.</p>}
        />
        <div className="panel-body grid grid-4">
          {items.map((i) => (
            <IconCard key={i.title} {...i} />
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="doi-title">
        <PanelHead
          id="doi-title"
          title="So läuft der Exposé-Abruf mit Double-Opt-in."
          aside={<p>Der Interessent fordert das Exposé aus der Wohnung heraus an. Erst die bestätigte E-Mail-Adresse löst den Versand aus.</p>}
        />
        <div className="panel-body">
          <StepRail
            steps={[
              { title: "Wohnung öffnen", text: "Der Interessent wählt die Wohnung auf der Fassade oder im Etagenplan." },
              { title: "Formular ausfüllen", text: "Die Pflichtfelder bestimmen Sie, mindestens die E-Mail-Adresse." },
              { title: "E-Mail bestätigen", text: "Ein Link in der Bestätigungs-E-Mail belegt, dass die Adresse stimmt." },
              { title: "Exposé erhalten", text: "Das Exposé geht raus, die Anfrage steht mit Wohnungsnummer im Dashboard." },
            ]}
          />
          <p className="text-body" style={{ marginTop: "1.5rem" }}>
            Die Einwilligung wird dokumentiert. Welche Hinweise im Formular stehen müssen, klären Sie mit Ihrem Datenschutzbeauftragten. Mehr dazu im
            Artikel{" "}
            <Link href="/blog/double-opt-in-expose" className="inline-link">
              Double-Opt-in für Exposés
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section labelledBy="inhalt-title">
        <div className="split">
          <div>
            <h2 id="inhalt-title" className="type-section">
              Was im Exposé je Wohnung steht.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Der Exposé-Generator nimmt die Daten, die Sie im Dashboard pflegen. Es gibt keine zweite Quelle, die veralten kann.
            </p>
          </div>
          <div className="stack text-body">
            <CheckList
              items={[
                "Wohnungsnummer, Geschoss und Lage im Haus",
                "Grundriss der Wohnung",
                "Wohnfläche, Zimmerzahl, Balkon oder Loggia",
                "Energieausweis-Angaben mit Art, Kennwerten und Ausstellungsdatum",
                "Voraussichtliche Fertigstellung",
                "Preis, Aktionspreis oder „auf Anfrage“, wie im Finder eingestellt",
                "Aktueller Status: frei, reserviert, verkauft",
              ]}
            />
            <p>
              Welche Angaben Käufer im Neubau-Exposé erwarten und wie Sie Texte aufbauen, beschreibt der Leitfaden{" "}
              <Link href="/blog/expose-neubau-erstellen" className="inline-link">
                Exposé für den Neubau erstellen
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <SplitImage
        id="aktuell-title"
        tone="page"
        title="Immer der aktuelle Preis und Status."
        image="/images/neubau-fassade-sued.webp"
        imageAlt="Südfassade eines fünfgeschossigen Neubaus mit Loggien"
        objectPosition="center 30%"
      >
        <p>
          Die klassische PDF-Preisliste ist am Tag nach dem Versand veraltet: Eine Wohnung ist reserviert, ein Preis angepasst, und im Umlauf sind drei Fassungen.
          Der Exposé-Generator erzeugt jedes Exposé aus dem Stand im Moment des Abrufs.
        </p>
        <p>
          Setzen Sie eine Wohnung auf reserviert, zeigen Fassade, Etagenplan, Preisliste und neue Exposés sofort denselben Status. Warum sich die PDF-Liste so ablösen
          lässt, steht in{" "}
          <Link href="/blog/pdf-preisliste-ersetzen" className="inline-link">
            PDF-Preisliste ersetzen
          </Link>
          .
        </p>
      </SplitImage>

      <Section labelledBy="signal-title">
        <div className="split center">
          <div>
            <h2 id="signal-title" className="type-section">
              Der Exposé-Abruf als Signal im Dashboard.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Wer ein Exposé anfordert, hat sich eine bestimmte Wohnung angesehen und seine E-Mail-Adresse bestätigt. Das ist ein deutliches Kaufinteresse.
            </p>
          </div>
          <div className="stack text-body">
            <p>
              Jeder Abruf erscheint als Anfrage mit Wohnungsnummer, Merkliste und Kanal. Über die Auswertung sehen Sie, welche Wohnungen und Wohnungstypen besonders
              oft angefordert werden. Das hilft bei der Frage, wo die Nachfrage liegt und welche Einheiten Aufmerksamkeit brauchen.
            </p>
            <p>
              Welche Kennzahlen im Vertrieb sinnvoll sind, beschreibt{" "}
              <Link href="/blog/neubau-vertriebskennzahlen" className="inline-link">
                Vertriebskennzahlen im Neubau
              </Link>
              . Wie Anfragen weiterlaufen, zeigt die Seite{" "}
              <Link href="/funktionen/lead-generierung" className="inline-link">
                Leads für Bauträger
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <SplitImage
        id="bauzaun-title"
        tone="page"
        title="Vom Bauzaun direkt zum Exposé."
        image="/images/neubau-bauzaun.webp"
        imageAlt="Projekttafel am Bauzaun einer Neubaustelle"
        reverse
      >
        <p>
          Ein QR-Code je Wohnung führt direkt zur Einheit auf der Fassade, von dort ist das Exposé einen Klick entfernt. Über UTM-Parameter sehen Sie im Dashboard,
          welche Anfragen von der Straße kamen.
        </p>
        <CheckList items={["Codes für Bauschild, Flyer, Anzeige und Newsletter", "Kanal steht an jeder Anfrage", "Auswertung ohne Cookie-Banner"]} />
      </SplitImage>

      <Section labelledBy="faq-title">
        <div className="split split-4-8">
          <div>
            <h2 id="faq-title" className="type-section">
              Fragen zum Exposé-Generator.
            </h2>
            <p className="text-body" style={{ marginTop: "1rem" }}>
              Alle Funktionen im Überblick finden Sie unter{" "}
              <Link href="/features" className="inline-link">
                Funktionen
              </Link>
              .
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </Section>

      <PraxisLinks page="/funktionen/pdf-expose" />

      <PassendDazu path="/funktionen/pdf-expose" />
      <CtaSection />
    </main>
  );
}
