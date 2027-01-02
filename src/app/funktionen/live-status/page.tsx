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
import { IconBuilding, IconExpose, IconFacade, IconQr, IconLeads, IconClock } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Verfügbarkeit im Neubau: frei, reserviert, verkauft",
  description:
    "Reservierungsstatus im Neubau einmal pflegen: Fassade, Etagenplan, Preisliste, Exposé und QR-Seite zeigen denselben Stand. Statt Excel und PDF.",
  path: "/funktionen/live-status",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Live-Status", path: "/funktionen/live-status" },
]);

const faq: FaqItem[] = [
  {
    q: "Ist das ein Reservierungssystem, in dem Käufer selbst buchen?",
    a: "Nein. Interessenten sehen den Status und fragen zur Wohnung an. Die Reservierung vereinbart Ihr Vertrieb mit ihnen und setzt danach den Status im Dashboard.",
  },
  {
    q: "Wer darf den Status ändern?",
    a: "Ihr Team im Dashboard. Über Rollen legen Sie fest, wer reservieren, verkaufen oder Preise ändern darf. Jede Änderung steht im Änderungsprotokoll.",
  },
  {
    q: "Wo wird eine Statusänderung sichtbar?",
    a: "Auf Fassade, Etagenplan, Preisliste, Exposé und QR-Zielseite, ohne dass Sie Dateien neu verschicken.",
  },
  {
    q: "Was passiert, wenn eine Reservierung platzt?",
    a: "Sie setzen die Wohnung wieder auf frei. Interessenten mit passendem Suchagenten werden benachrichtigt, und Ihr Team sieht in der Wohnung passende Interessenten.",
  },
  {
    q: "Gibt es die Verfügbarkeitsliste auch als Datei?",
    a: "Ja. Die Preisliste lässt sich als CSV oder Excel exportieren, mit dem Stand des Tages.",
  },
];

export default function LiveStatusPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="status-title"
        crumbs={t.visible}
        eyebrow="Verfügbarkeit und Reservierung"
        title="Frei, reserviert, verkauft: ein Stand für alle."
        lead={
          <p>
            Im Neubauvertrieb kursieren schnell mehrere Preislisten. Im Wohnungsfinder setzen Sie den Status jeder Einheit einmal, und alle Ansichten zeigen ihn.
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
        scene="/images/finder-3d-fassade.webp"
        sceneAlt="Fassade eines Neubaus mit farbig markiertem Wohnungsstatus im Wohnungsfinder"
        cards={[
          { title: "Frei", text: "Anfragen möglich.", icon: <IconBuilding size={28} /> },
          { title: "Reserviert", text: "Sofort sichtbar.", icon: <IconClock size={28} /> },
          { title: "Verkauft", text: "Ohne neue Liste.", icon: <IconFacade size={28} /> },
        ]}
      />

      <Section labelledBy="wo-title">
        <PanelHead id="wo-title" title="Wo der Status erscheint." aside={<p>Eine Änderung im Dashboard wirkt überall dort, wo Interessenten und Vertrieb die Wohnung sehen.</p>} />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconFacade size={20} />} title="Fassade und Etage" text="Farbe und Schraffur zeigen je Wohnung, ob sie frei, reserviert oder verkauft ist." />
          <IconCard icon={<IconExpose size={20} />} title="Preisliste und Exposé" text="Beide entstehen aus denselben Daten. Preise lassen sich offen, als Aktion oder auf Anfrage zeigen." />
          <IconCard icon={<IconQr size={20} />} title="QR-Zielseite" text="Wer am Bauzaun oder im Flyer scannt, sieht den aktuellen Stand statt eines Druckdatums." />
        </div>
      </Section>

      <Section tone="page" labelledBy="ablauf-title">
        <PanelHead id="ablauf-title" title="Von der Anfrage bis zum Verkauf." />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail
            steps={[
              { title: "Anfrage", text: "Mit Wohnungsnummer im Dashboard." },
              { title: "Reservierung", text: "Ihr Vertrieb vereinbart sie und setzt den Status." },
              { title: "Verkauf", text: "Status auf verkauft, der Vertriebsstand rechnet mit." },
              { title: "Absage", text: "Zurück auf frei, Suchagenten werden benachrichtigt." },
            ]}
          />
        </div>
      </Section>

      <SplitImage
        id="liste-title"
        title="Was gegenüber Excel und PDF wegfällt."
        image="/images/dashboard-vertrieb-laptop.webp"
        imageAlt="Laptop mit Vertriebsdashboard auf einem Schreibtisch"
        reverse
      >
        <p>Eine verschickte Liste ist nur bis zur nächsten Reservierung richtig. Der gemeinsame Status ersetzt das Nachpflegen an mehreren Stellen.</p>
        <CheckList
          items={[
            "Keine veralteten Preislisten bei Vertriebspartnern",
            "Keine Anfragen zu längst verkauften Wohnungen aus alten Exposés",
            "Stand je Haus und Bauabschnitt im Dashboard",
            "Nachvollziehbar, wer was wann geändert hat",
          ]}
        />
      </SplitImage>

      <Section labelledBy="mehr-title">
        <PanelHead id="mehr-title" title="Passt dazu." />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconLeads size={20} />} title="Anfragen und Suchagent">
            <p>
              <Link href="/funktionen/lead-generierung" className="inline-link">So kommen Anfragen mit Wohnungsnummer an</Link>
            </p>
          </IconCard>
          <IconCard icon={<IconExpose size={20} />} title="Exposé und Preisliste">
            <p>
              <Link href="/funktionen/pdf-expose" className="inline-link">Exposé aus Live-Daten</Link>
            </p>
          </IconCard>
          <IconCard icon={<IconBuilding size={20} />} title="Für Bauträger">
            <p>
              <Link href="/branchen/bautraeger" className="inline-link">Vorverkauf im Überblick</Link>
            </p>
          </IconCard>
        </div>
        <p className="text-body" style={{ marginTop: "2rem" }}>
          Aus demselben Status entsteht die{" "}
          <Link href="/funktionen/vertriebsstand" className="inline-link">Vorverkaufsquote im Vertriebsstand</Link>. So ändern Sie Status und Preise:{" "}
          <Link href="/anleitungen/wohnungen-und-verfuegbarkeit-pflegen" className="inline-link">Anleitung zu Wohnungen und Verfügbarkeit</Link>.
        </p>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <h2 id="faq-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Verfügbarkeit und Reservierung: häufige Fragen.
        </h2>
        <Faq items={faq} />
      </Section>

      <PassendDazu path="/funktionen/live-status" />
      <CtaSection title="Ein Stand für Vertrieb und Käufer." />
    </main>
  );
}
