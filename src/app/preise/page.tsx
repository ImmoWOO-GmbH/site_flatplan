import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import Link from "next/link";
import { ButtonLink, CheckList, IconCard, PageHead, PanelHead, PointList, Section, SplitImage, FactRow } from "@/components/site/blocks";
import { IconBuilding, IconCalendar, IconCrm, IconLayers, IconOrbit, IconPlan, IconQuartier, IconShield } from "@/components/icons";
import { Faq } from "@/components/site/Faq";
import TarifFinder from "@/components/site/TarifFinder";
import UnterlagenTeaser from "@/components/site/UnterlagenTeaser";
import { CtaSection } from "@/components/site/CtaSection";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder Kosten: ab 6.500 €",
  description:
    "Was kostet ein Wohnungsfinder? Ab 6.500 € für 10 Wohnungen, Preis individuell je Bauvorhaben. Was enthalten ist und wovon der Preis abhängt.",
  path: "/preise",
});

const t = trail([{ name: "Preise", path: "/preise" }]);

const faqs: FaqItem[] = [
  {
    q: "Was kostet ein Wohnungsfinder?",
    a: "Das hängt vor allem von der Zahl der Wohneinheiten, Häuser und Ansichten ab und davon, wie viel Material schon vorhanden ist. Für ein Projekt mit 10 Wohnungen beginnt der Preis bei 6.500 €. Er wird immer individuell kalkuliert: Nach der Demo und einer Sichtung Ihrer Unterlagen erhalten Sie ein konkretes Angebot.",
  },
  {
    q: "Woraus setzen sich die Kosten zusammen?",
    a: "Aus zwei Teilen: dem einmaligen Setup mit 3D-Modell, Renderings und Grundrissen, von uns erstellt oder aus Ihrem Material aufbereitet, und einer monatlichen Lizenz für Hosting, Betrieb und Updates. Die Lizenz richtet sich nach Wohneinheiten, Häusern und Ansichten, nicht nach Besucherzahl.",
  },
  {
    q: "Was kostet ein Update extra?",
    a: "Software, Sicherheit und Betrieb sind in der Lizenz enthalten. Gesondert berechnet wird nur, was neu gezeichnet werden muss, etwa ein neues Rendering-Set nach einer Umplanung.",
  },
  {
    q: "Was braucht es zum Start?",
    a: "Ihre Wohnungsliste mit Flächen, Zimmern und Preisen. Modelle, Renderings und Grundrisse erstellen wir. Vorhandenes Material bereiten wir auf, das wird Teil des Setups.",
  },
  {
    q: "Wer pflegt Status und Preise?",
    a: "Ihr Team im Dashboard: Verfügbarkeit, Preise, Bilder und Dokumente. Über Rollen legen Sie fest, wer was ändern darf.",
  },
  {
    q: "Wie lange läuft der Vertrag?",
    a: "So lange das Projekt läuft. Ist die letzte Einheit verkauft, archivieren wir den Finder oder Sie behalten ihn als Dokumentation. Eine automatische Verlängerung über das Projekt hinaus gibt es nicht.",
  },
  {
    q: "Kostet die CRM-Anbindung extra?",
    a: "Im Tarif Quartier ist die Einrichtung der CRM-Anbindung enthalten. In den anderen Tarifen ist sie optional und Teil des Angebots, wenn Sie onOffice, Propstack oder Flowfact nutzen.",
  },
  {
    q: "Gibt es Kosten pro Anfrage oder Besucher?",
    a: "Nein. Die Lizenz richtet sich nach Wohneinheiten, Häusern und Ansichten. Wie viele Besucher den Finder öffnen oder wie viele Anfragen eingehen, ändert den Preis nicht.",
  },
];

const plans = [
  {
    name: "Haus",
    meta: "ein Finder · bis 30 Wohneinheiten",
    desc: "Für Einzelprojekte und kleinere Bauvorhaben.",
    items: ["Fassade mit anklickbaren Wohnungen", "Etagenpläne mit Live-Status", "Dashboard mit Pflege und Auswertung", "Exposé-Gate, Suchagent, QR-Codes", "CRM-Anbindung optional"],
    cta: "Angebot für ein Haus",
  },
  {
    name: "Quartier",
    meta: "ein Finder · 30 bis über 500 Wohneinheiten",
    desc: "Für mehrere Häuser und Bauabschnitte.",
    featured: true,
    items: ["Alles aus Haus", "360°-Rundgänge und Sonnenstand", "Mehrere Häuser in einem Finder", "Eigene Domain, OpenImmo-Export", "CRM-Anbindung inklusive Einrichtung"],
    cta: "Angebot für ein Quartier",
  },
  {
    name: "Mandate",
    meta: "ein Finder je Mandat",
    desc: "Für Maklerbüros mit mehreren Neubauprojekten.",
    items: ["Hosting in Deutschland", "Ihre Marke oder die des Mandanten", "Lesende API für Ihre Systeme", "Rollen und Rechte über alle Projekte"],
    cta: "Gespräch zu Mandaten",
  },
];

export default function PreisePage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <PageHead
        crumbs={t.visible}
        title="Kosten für den Wohnungsfinder: einmal Setup, danach eine Lizenz nach Wohneinheiten."
        lead="Bezahlt wird nach Zahl der Wohnungen und Ansichten, nicht nach Klicks oder Anfragen. Modelle, Renderings und bei Bedarf Grundrisse gehören zum Setup, Updates zur Lizenz. Für ein Projekt mit 10 Wohnungen beginnt der Preis bei 6.500 €, Ihr Angebot kalkulieren wir individuell."
      >
        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <ButtonLink href="/demo">Demo anfragen</ButtonLink>
        </div>
      </PageHead>

      <Section labelledBy="kosten-title" tight>
        <h2 id="kosten-title" className="type-section">
          Was kostet ein Wohnungsfinder?
        </h2>
        <p className="text-body" style={{ marginTop: "1rem", maxWidth: "46rem", lineHeight: 1.7 }}>
          {faqs[0].a}
        </p>
      </Section>

      <Section labelledBy="tarife-title" tight>
        <h2 id="tarife-title" className="sr-only">
          Tarife
        </h2>
        <div className="grid grid-3">
          {plans.map((p) => (
            <article key={p.name} className={`card plan-card reveal${p.featured ? " featured" : ""}`}>
              {p.featured ? <span className="tag">Für Quartiere</span> : null}
              <h3>{p.name}</h3>
              <p className="meta">{p.meta}</p>
              <p className="desc">{p.desc}</p>
              <CheckList items={p.items} />
              <ButtonLink href="/demo" variant={p.featured ? "primary" : "secondary"} className="btn-block">
                {p.cta}
              </ButtonLink>
            </article>
          ))}
        </div>
        <p className="small text-body" style={{ marginTop: "1.5rem" }}>
          Ab 6.500 € für 10 Wohnungen, Preis immer individuell nach Projekt. Alle Tarife: Hosting in Deutschland, Messung ohne Cookie-Banner, Angebot nach der Demo.
        </p>
        <TarifFinder />
      </Section>

      <Section tone="page" labelledBy="bestandteile-title">
        <h2 id="bestandteile-title" className="type-section">
          Was im Preis steckt.
        </h2>
        <div className="panel-body">
          <FactRow
            items={[
              { value: "Setup", text: "einmalig: 3D-Modell, Renderings, Grundrisse und Einrichtung des Finders" },
              { value: "Lizenz", text: "monatlich nach Wohneinheiten, Häusern und Ansichten, inklusive Hosting und Updates" },
              { value: "Laufzeit", text: "so lange das Projekt läuft, ohne automatische Verlängerung darüber hinaus" },
            ]}
          />
        </div>
      </Section>

      <SplitImage
        id="setup-title"
        eyebrow="Setup"
        title="Was das Setup umfasst."
        image="/images/grundriss-plaene-tisch.webp"
        imageAlt="Grundrisspläne eines Neubauprojekts auf einem Arbeitstisch"
      >
        <p>
          Das Setup ist der einmalige Teil. Es deckt alles ab, was vor dem ersten Interessenten entstehen muss: Modell, Bilder und die Einrichtung des Finders für Ihr
          Bauvorhaben.
        </p>
        <CheckList
          items={[
            "Sichtung von Plänen, CAD, Fotos und Wohnungsliste",
            "3D-Modell und Fassadenrenderings durch die Immowoo Group",
            "Fehlende Grundrisse in einheitlichem Strichbild",
            "Wohnungen auf der Fassade, Etagenpläne, Texte",
            "Exposé-Gate, Domain oder Einbettung per iframe",
          ]}
        />
        <p>
          Wie die Modelle entstehen, steht unter{" "}
          <Link href="/funktionen/3d-grundrisse" className="inline-link">
            3D-Grundrisse
          </Link>{" "}
          und im Artikel{" "}
          <Link href="/blog/3d-visualisierung-neubau-kosten" className="inline-link">
            3D-Visualisierung im Neubau
          </Link>
          .
        </p>
      </SplitImage>

      <Section tone="page" labelledBy="faktoren-title">
        <PanelHead
          id="faktoren-title"
          eyebrow="Preisfaktoren"
          title="Wovon der Preis abhängt."
          aside={<p>Ab 6.500 € für 10 Wohnungen. Den genauen Preis nennen wir, wenn Einheiten, Ansichten und Material klar sind.</p>}
        />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconBuilding size={20} />} title="Wohneinheiten" text="Die Zahl der Wohnungen bestimmt den Umfang von Grundrissen, Etagenplänen und Pflege." />
          <IconCard icon={<IconQuartier size={20} />} title="Häuser und Ansichten" text="Jedes Haus und jede Kameraposition braucht eigene Renderings und eigene Flächen auf der Fassade." />
          <IconCard icon={<IconPlan size={20} />} title="Vorhandenes Material" text="Gibt es schon ein Modell oder Renderings, bereiten wir sie auf. Fehlt es, erstellen wir es." />
          <IconCard icon={<IconOrbit size={20} />} title="360° und Sonnenstand" text="Rundgänge und Sonnenstand-Simulation brauchen zusätzliche Arbeit am Modell. Im Tarif Quartier sind sie enthalten." />
          <IconCard icon={<IconCrm size={20} />} title="CRM-Anbindung" text="Optional für onOffice, Propstack oder Flowfact. Im Tarif Quartier ist die Einrichtung enthalten." />
          <IconCard icon={<IconLayers size={20} />} title="Mehrere Projekte" text="Für Maklerbüros mit mehreren Neubauprojekten gibt es den Tarif Mandate mit einem Finder je Mandat." />
        </div>
      </Section>

      <Section labelledBy="lizenz-title">
        <div className="split">
          <div>
            <p className="eyebrow">Lizenz</p>
            <h2 id="lizenz-title" className="type-section">
              Was die monatliche Lizenz abdeckt.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Die Lizenz ist der laufende Teil. Sie bezahlen damit den Betrieb, nicht die Nutzung: Besucher und Anfragen ändern den Preis nicht.
            </p>
          </div>
          <PointList
            items={[
              { icon: <IconShield size={18} />, title: "Hosting und Sicherheit", text: "Hosting in Deutschland, tägliche Sicherung, Zwei-Faktor-Anmeldung für das Dashboard." },
              { icon: <IconLayers size={18} />, title: "Software und Updates", text: "Neue Funktionen und Sicherheitsupdates ohne Zusatzkosten. Gesondert berechnet wird nur, was neu gezeichnet werden muss." },
              { icon: <IconCrm size={18} />, title: "Dashboard und Auswertung", text: "Status, Preise, Anfragen, Wochenbericht und Messung ohne Cookie-Banner." },
            ]}
          />
        </div>
      </Section>

      <Section tone="page" labelledBy="laufzeit-title">
        <PanelHead
          id="laufzeit-title"
          eyebrow="Laufzeit"
          title="So lange das Projekt läuft."
          aside={
            <p>
              Wie die letzten Einheiten verkauft werden, steht im Artikel{" "}
              <Link href="/blog/neubau-restvermarktung" className="inline-link">
                Restvermarktung im Neubau
              </Link>
              .
            </p>
          }
        />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconCalendar size={20} />} title="Vor dem Start" text="Mit Warteliste und Countdown kann der Finder schon vor dem Vertriebsstart Kontakte sammeln." />
          <IconCard icon={<IconBuilding size={20} />} title="Im Vertrieb" text="Status und Preise pflegt Ihr Team im Dashboard, wir kümmern uns um Hosting und Updates." />
          <IconCard icon={<IconShield size={20} />} title="Nach dem Abverkauf" text="Wir archivieren den Finder oder Sie behalten ihn als Dokumentation. Eine automatische Verlängerung gibt es nicht." />
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <PanelHead
          id="faq-title"
          eyebrow="Fragen zu den Kosten"
          title="Woraus sich der Preis zusammensetzt."
          aside={
            <p>
              Was vor dem Angebot zu liefern ist:{" "}
              <Link href="/ablauf" className="inline-link">
                Ablauf und Unterlagen
              </Link>
              . Worauf Sie bei der Auswahl achten sollten:{" "}
              <Link href="/blog/wohnungsfinder-anbieter-vergleich" className="inline-link">
                Wohnungsfinder-Anbieter im Vergleich
              </Link>
              .
            </p>
          }
        />
        <div className="panel-body">
          <Faq items={faqs} />
          <div style={{ marginTop: "2.5rem" }}>
            <UnterlagenTeaser />
          </div>
        </div>
      </Section>

      <CtaSection
        title="Ihr Angebot nach der Demo."
        text="Wir sehen uns Einheiten und Ansichten an, klären die CRM-Frage und nennen Ihnen danach den genauen Preis."
      />
    </main>
  );
}
