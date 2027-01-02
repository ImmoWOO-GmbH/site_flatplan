import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { BrandCard, ButtonLink, CheckList, IconCard, PanelHead, PointList, Section, SplitImage } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { PraxisLinks } from "@/components/site/PraxisLinks";
import { IconChart, IconCode, IconCrm, IconDatabase, IconGlobe, IconKey, IconLayers } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "CRM-Anbindung: onOffice, Propstack, Flowfact",
  description:
    "Anfragen und Status optional mit onOffice, Propstack oder Flowfact verbinden, OpenImmo-Export an Portale. So bleibt Ihr Bestand an einer Stelle.",
  path: "/funktionen/integrationen",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Integrationen", path: "/funktionen/integrationen" },
]);

const areas = [
  {
    icon: <IconLayers size={18} />,
    title: "Wohnungen und Inhalte",
    text: "Einheiten anlegen, Status und Preise setzen, Texte, Bilder und Dokumente pflegen.",
  },
  {
    icon: <IconKey size={18} />,
    title: "Finder einstellen",
    text: "Ansichten, Domain, Exposé-Gate und Texte. Je Bauvorhaben ein Finder mit eigenen Einstellungen.",
  },
  {
    icon: <IconChart size={18} />,
    title: "Statistiken und Berichte",
    text: "Aufrufe, geöffnete Wohnungen und UTM-Kanäle bis zur Anfrage. Ohne Cookie und ohne IP-Speicherung.",
  },
];

const interfaces = [
  { icon: <IconCode size={20} />, title: "Webhook", text: "Ereignisse wie neue Anfragen an eigene Systeme senden." },
  { icon: <IconDatabase size={20} />, title: "REST-API, lesend", text: "Wohnungsdaten aus dem Finder für eigene Anwendungen abrufen." },
  { icon: <IconGlobe size={20} />, title: "OpenImmo-Export", text: "Dieselben Daten wie im Finder als XML für Immobilienportale." },
];

const faqs: FaqItem[] = [
  {
    q: "Ist eine CRM-Anbindung Pflicht?",
    a: "Nein. Das Dashboard deckt Wohnungen, Anfragen, Termine und Auswertung ab. Die Anbindung an onOffice, Propstack oder Flowfact ist optional und lohnt sich, wenn Ihr Vertrieb dort bereits arbeitet.",
  },
  {
    q: "Was wird an das CRM übertragen?",
    a: "Die Anfragen aus dem Wohnungsfinder mit allen Angaben. Welche Felder in Ihrem System wo landen, stimmen wir bei der Einrichtung mit Ihnen ab.",
  },
  {
    q: "Wir nutzen ein anderes CRM. Geht das auch?",
    a: "Über den Webhook lassen sich Ereignisse wie neue Anfragen an eigene Systeme senden. Ob das für Ihr System passt, klären wir in der Demo.",
  },
  {
    q: "Was kann die REST-API?",
    a: "Sie ist lesend: Eigene Anwendungen können Wohnungsdaten aus dem Finder abrufen, etwa für eine Übersicht auf der Unternehmenswebsite. Daten schreiben lässt sich über die API nicht.",
  },
  {
    q: "Wofür ist der OpenImmo-Export?",
    a: "OpenImmo ist der verbreitete Austauschstandard für Immobiliendaten. Mit dem Export geben Sie dieselben Wohnungsdaten wie im Finder an Immobilienportale weiter.",
  },
  {
    q: "Wie kommt der Finder auf unsere Website?",
    a: "Per iframe in eine bestehende Seite oder unter einer eigenen Projektdomain. Dazu gibt es Links und QR-Codes je Projekt und je Wohnung.",
  },
  {
    q: "Ist die Einrichtung der Schnittstellen enthalten?",
    a: "Je nach Tarif ist sie enthalten oder wird gesondert angeboten. Welche Anbindung sinnvoll ist, klären wir im Gespräch.",
  },
];

/** CRM-Abschnitt mit eigener H2. */
function CrmSection({ id, title, tone, children }: { id: string; title: string; tone?: "page"; children: ReactNode }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <div className="split">
        <div>
          <h2 id={`${id}-title`} className="type-section">
            {title}
          </h2>
        </div>
        <div className="stack text-body">{children}</div>
      </div>
    </Section>
  );
}

export default function IntegrationenPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <StageHero
        id="integrationen-title"
        crumbs={t.visible}
        eyebrow="Integrationen"
        title="Wohnungsfinder mit CRM-Anbindung, Portalen und OpenImmo."
        lead={
          <p>
            Der Wohnungsfinder arbeitet für sich allein, mit eigenem Dashboard. Nutzen Sie bereits onOffice, Propstack oder Flowfact, binden wir es optional an. Pflicht
            ist keine dieser Schnittstellen.
          </p>
        }
        actions={<ButtonLink href="/demo">Demo anfragen</ButtonLink>}
        scene="/images/vertriebsteam-buero.webp"
        sceneAlt="Vertriebsteam bespricht im Büro Anfragen zu einem Neubauprojekt am Bildschirm"
        cards={[
          { title: "CRM optional", text: "onOffice, Propstack, Flowfact.", icon: <IconCrm size={28} /> },
          { title: "Portale", text: "OpenImmo-Export.", icon: <IconDatabase size={28} /> },
          { title: "Eigene Systeme", text: "Webhook und lesende REST-API.", icon: <IconCode size={28} /> },
        ]}
      />

      <Section labelledBy="optional-title">
        <div className="split">
          <div>
            <h2 id="optional-title" className="type-section">
              Erst das Dashboard, dann optional das CRM.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Viele Teams arbeiten direkt im Dashboard. Über Rollen legen Sie fest, wer Preise ändern, Anfragen sehen oder Einstellungen anpassen darf.
            </p>
          </div>
          <PointList items={areas} />
        </div>
      </Section>

      <CrmSection id="onoffice" tone="page" title="Wohnungsfinder mit onOffice verbinden.">
        <p>
          Arbeitet Ihr Vertrieb in onOffice, landen die Anfragen aus dem Wohnungsfinder dort mit allen Angaben. Ihr Team bleibt in seinem gewohnten System und muss
          keine Kontakte von Hand übertragen.
        </p>
        <p>Die Anbindung ist optional. Welche Angaben in welchen Feldern ankommen, stimmen wir bei der Einrichtung mit Ihnen ab. Mehr dazu: <Link href="/integrationen/onoffice" className="inline-link">Wohnungsfinder mit onOffice</Link>.</p>
      </CrmSection>

      <CrmSection id="propstack" title="Wohnungsfinder mit Propstack verbinden.">
        <p>
          Für Teams mit Propstack gilt dasselbe: Jede Anfrage aus dem Finder wird mit allen Angaben übergeben. Der
          Vertrieb arbeitet weiter in Propstack.
        </p>
        <p>Auch hier gilt: optional, und die Abstimmung der Felder ist Teil der Einrichtung. Mehr dazu: <Link href="/integrationen/propstack" className="inline-link">Wohnungsfinder mit Propstack</Link>.</p>
      </CrmSection>

      <CrmSection id="flowfact" tone="page" title="Wohnungsfinder mit Flowfact verbinden.">
        <p>
          Nutzen Sie Flowfact, kommen die Anfragen aus dem Wohnungsfinder dort mit allen Angaben an. So bleibt Ihr Bestand an einer Stelle, und der Finder liefert
          zu, statt eine zweite Kontaktliste aufzubauen.
        </p>
        <p>
          Mehr dazu: <Link href="/integrationen/flowfact" className="inline-link">Wohnungsfinder mit Flowfact</Link>. Wie sich Wohnungsfinder und CRM im Neubauvertrieb ergänzen, beschreibt der Artikel{" "}
          <Link href="/blog/crm-integration-neubauvertrieb" className="inline-link">
            CRM-Integration im Neubauvertrieb
          </Link>
          .
        </p>
      </CrmSection>

      <Section labelledBy="technik-title">
        <PanelHead
          id="technik-title"
          title="Webhook, REST-API und OpenImmo-Export."
          aside={<p>Für eigene Systeme und Portale. Welche Anbindung sinnvoll ist, klären wir in der Demo.</p>}
        />
        <div className="panel-body grid grid-3">
          {interfaces.map((i) => (
            <IconCard key={i.title} {...i} />
          ))}
        </div>
      </Section>

      <Section tone="page" id="openimmo" labelledBy="openimmo-title">
        <div className="split">
          <div>
            <h2 id="openimmo-title" className="type-section">
              OpenImmo-Export an die Portale.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              OpenImmo ist der verbreitete Standard für den Austausch von Immobiliendaten zwischen Software und Portalen.
            </p>
          </div>
          <div className="stack text-body">
            <p>
              Der Export nutzt dieselben Wohnungsdaten wie der Finder. Sie pflegen Wohnungen einmal im Dashboard und geben sie an Portale weiter, statt Inserate
              getrennt zu bearbeiten.
            </p>
            <p>
              Mehr dazu:{" "}
              <Link href="/integrationen/openimmo" className="inline-link">
                OpenImmo-Export
              </Link>
              . Was hinter dem Standard steckt, erklärt{" "}
              <Link href="/blog/openimmo-schnittstelle-erklaert" className="inline-link">
                OpenImmo-Schnittstelle erklärt
              </Link>
              . Die Schritte im Dashboard stehen in den Anleitungen{" "}
              <Link href="/anleitungen/openimmo-export-erstellen" className="inline-link">
                OpenImmo-Export erstellen
              </Link>
              ,{" "}
              <Link href="/anleitungen/crm-anbindung-einrichten" className="inline-link">
                CRM-Anbindung einrichten
              </Link>{" "}
              und{" "}
              <Link href="/anleitungen/webhook-und-api-nutzen" className="inline-link">
                Webhook und API-Schlüssel nutzen
              </Link>
              . Wie Neubauprojekte auf Portalen auftreten, beschreibt{" "}
              <Link href="/blog/immobilienportale-neubau-projektinsertion" className="inline-link">
                Projektinsertion auf Immobilienportalen
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="webhook-title">
        <div className="split">
          <div>
            <h2 id="webhook-title" className="type-section">
              Webhook und lesende REST-API für eigene Systeme.
            </h2>
          </div>
          <div className="stack text-body">
            <p>
              Der Webhook sendet Ereignisse, etwa eine neue Anfrage, an eine Adresse Ihrer Wahl. So lassen sich auch Systeme anbinden, für die es keine fertige
              CRM-Anbindung gibt.
            </p>
            <p>
              Die REST-API ist lesend. Eigene Anwendungen rufen damit Wohnungsdaten aus dem Finder ab, zum Beispiel für eine Projektübersicht auf Ihrer
              Unternehmenswebsite. Änderungen an Wohnungen erfolgen weiterhin im Dashboard.
            </p>
          </div>
        </div>
      </Section>

      <SplitImage
        id="einbindung-title"
        tone="page"
        title="Einbindung per iframe oder eigene Domain."
        image="/images/verkaufsgespraech-tablet.webp"
        imageAlt="Zwei Personen betrachten ein Neubauprojekt auf dem Tablet"
        objectPosition="60% center"
      >
        <p>
          Der Wohnungsfinder läuft per iframe in Ihrer bestehenden Website oder unter einer eigenen Projektdomain. Dazu kommen Links und QR-Codes je Projekt und je
          Wohnung.
        </p>
        <CheckList items={["Einbettung per iframe", "Eigene Projektdomain", "QR-Codes je Projekt und Wohnung"]} />
        <p>
          <Link href="/blog/wohnungsfinder-einbinden-website" className="inline-link">
            Wohnungsfinder in die Website einbinden
          </Link>
        </p>
      </SplitImage>

      <BrandCard
        id="sicherheit-title"
        title="Gehostet in Deutschland, gesichert im Alltag."
        items={["Server in Deutschland", "Rollen und Rechte", "Anmeldung mit zweitem Faktor", "Änderungsprotokoll", "Tägliche Sicherung"]}
      >
        Software, Sicherheit und Updates sind Teil der Lizenz. Sie kümmern sich um Wohnungen und Käufer, nicht um Server.
      </BrandCard>

      <Section tone="page" labelledBy="faq-title">
        <div className="split split-4-8">
          <div>
            <h2 id="faq-title" className="type-section">
              Fragen zur CRM-Anbindung.
            </h2>
            <p className="text-body" style={{ marginTop: "1rem" }}>
              Wie Anfragen entstehen, zeigt die Seite{" "}
              <Link href="/funktionen/lead-generierung" className="inline-link">
                Leads für Bauträger
              </Link>
              , alle Funktionen stehen unter{" "}
              <Link href="/features" className="inline-link">
                Funktionen
              </Link>
              .
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </Section>

      <PraxisLinks page="/funktionen/integrationen" />

      <PassendDazu path="/funktionen/integrationen" />
      <CtaSection />
    </main>
  );
}
