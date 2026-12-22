import { softwareSchema } from "@/lib/software-schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { ButtonLink, CheckList, ExternalButton, IconCard, PageHead, PanelHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { IconCrm, IconDatabase, IconFacade, IconLayers, IconLeads, IconShield } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Interaktiver Wohnungsfinder für Bauträger",
  description:
    "Interaktiver Wohnungsfinder statt PDF-Preisliste: Live-Status, Anfragen mit Wohnungsnummer, Exposé und Preisliste aus einer Datenbasis. Demo anfragen.",
  path: "/wohnungsfinder-fuer-bautraeger",
});

const t = trail([{ name: "Wohnungsfinder für Bauträger", path: "/wohnungsfinder-fuer-bautraeger" }]);

const faqs: FaqItem[] = [
  {
    q: "Was ist ein interaktiver Wohnungsfinder für Bauträger?",
    a: "Eine Webanwendung, in der Interessenten Wohnungen auf der Fassade oder im Etagenplan wählen und Grundriss, Fläche, Preis und Status sehen. Der Bauträger pflegt die Daten einmal, der Finder zeigt sie live.",
  },
  {
    q: "Was ist der Unterschied zur PDF-Preisliste?",
    a: "Eine PDF-Preisliste ist beim Versand schon veraltet. Im Wohnungsfinder sehen Käufer und Vertrieb denselben Stand. Exposé, Preisliste und QR-Code entstehen aus denselben Daten.",
  },
  {
    q: "Ab wie vielen Wohnungen lohnt sich ein Wohnungsfinder?",
    a: "Das hängt vom Projekt ab. Wir schauen in der Demo gemeinsam auf Einheiten, Ansichten und vorhandenes Material.",
  },
  {
    q: "Wo wird der Finder gehostet?",
    a: "In Deutschland. Die Messung kommt ohne Cookie-Banner aus.",
  },
  {
    q: "Was kostet das?",
    a: "Einmaliges Setup plus monatliche Lizenz nach Wohneinheiten, Häusern und Ansichten. Ab 6.500 € für ein Projekt mit 10 Wohnungen, der genaue Preis ist individuell. Die Systematik steht unter Preise.",
  },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={[t.schema, softwareSchema("/wohnungsfinder-fuer-bautraeger"), faqSchema(faqs)]} />
      <PageHead
        crumbs={t.visible}
        title="Interaktiver Wohnungsfinder für Bauträger: der Vorverkauf ohne PDF-Preisliste."
        lead="Wohnungen auf der Fassade wählen, Status live sehen, Anfragen mit Wohnungsnummer erhalten. Aus denselben Daten entstehen Exposé, Preisliste und QR-Code."
      >
        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <ButtonLink href="/demo">Demo anfragen</ButtonLink>
          <ExternalButton href={site.demoUrl}>Demo-Projekt selbst ausprobieren</ExternalButton>
        </div>
      </PageHead>

      <Section labelledBy="nutzen-title">
        <Image src="/images/wohnungsfinder-fuer-bautraeger-hero.webp" alt="Zwei Wohntürme im Wohnungsfinder, Einheiten farbig nach Status markiert" width={1600} height={900} sizes="(min-width: 1200px) 1152px, 100vw" style={{ width: "100%", height: "auto", borderRadius: 12, marginBottom: "3rem" }} priority />
        <PanelHead id="nutzen-title" title="Was der Wohnungsfinder im Neubauvertrieb ändert." />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconFacade size={20} />} title="Wohnung auf der Fassade" text="Jede Einheit ist anklickbar, mit Grundriss, Fläche, Preis und Status. Dazu Filter und Etagenpläne." />
          <IconCard icon={<IconLayers size={20} />} title="Live-Status" text="Frei, reserviert, verkauft: Käufer und Vertrieb sehen denselben Stand, ohne Rückfrage." />
          <IconCard icon={<IconLeads size={20} />} title="Anfragen mit Wohnungsnummer" text="Jede Anfrage nennt die gewählte Einheit. Exposé-Gate mit Double-Opt-in, Suchagent und Terminbuchung sind möglich." />
          <IconCard icon={<IconDatabase size={20} />} title="Eine Datenbasis" text="Exposé, Preisliste und QR-Code stammen aus den Live-Daten. Export auch als OpenImmo-XML." />
          <IconCard icon={<IconCrm size={20} />} title="CRM optional" text="Anfragen lassen sich an onOffice, Propstack oder Flowfact übergeben, wenn Ihr Vertrieb dort arbeitet." />
          <IconCard icon={<IconShield size={20} />} title="Datenschutz im Betrieb" text="Hosting in Deutschland, Messung ohne Cookie-Banner." />
        </div>
      </Section>

      <Section tone="page" labelledBy="vergleich-title">
        <h2 id="vergleich-title" className="type-section">
          Wohnungsfinder statt PDF-Preisliste.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <CheckList
            items={[
              "Eine Pflegestelle statt PDF und Excel nebeneinander",
              "Käufer sehen den aktuellen Stand, nicht den vom Versandtag",
              "Anfragen nennen die Einheit, der Vertrieb muss nicht nachfragen",
              "Auswertung zeigt, welche Wohnungen Interesse finden",
            ]}
          />
          <p>
            Die Funktionen im Detail:{" "}
            <Link href="/funktionen/3d-grundrisse" className="inline-link">
              3D-Grundrisse und Fassade
            </Link>
            ,{" "}
            <Link href="/funktionen/lead-generierung" className="inline-link">
              Anfragen
            </Link>
            ,{" "}
            <Link href="/funktionen/pdf-expose" className="inline-link">
              Exposé, Preisliste und QR
            </Link>
            . Für Ihre Rolle:{" "}
            <Link href="/branchen/bautraeger" className="inline-link">
              Bauträger
            </Link>
            ,{" "}
            <Link href="/branchen/projektentwicklung" className="inline-link">
              Projektentwicklung
            </Link>
            ,{" "}
            <Link href="/use-cases/neubauvertrieb" className="inline-link">
              Ablauf der Einführung
            </Link>
            . Anbindungen: {" "}
            <Link href="/integrationen/onoffice" className="inline-link">
              onOffice
            </Link>
            ,{" "}
            <Link href="/integrationen/propstack" className="inline-link">
              Propstack
            </Link>
            ,{" "}
            <Link href="/integrationen/flowfact" className="inline-link">
              Flowfact
            </Link>
            ,{" "}
            <Link href="/integrationen/openimmo" className="inline-link">
              OpenImmo
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <PanelHead
          id="faq-title"
          title="Fragen zum Wohnungsfinder für Bauträger."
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

      <CtaSection />
    </main>
  );
}
