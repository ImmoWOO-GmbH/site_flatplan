import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, PointList, Section, SplitImage } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { IconCalendar, IconChart, IconDatabase, IconExpose, IconFacade, IconGlobe, IconKey, IconLeads, IconLayers, IconShield } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Vorteile: Live-Status, DSGVO, Hosting in Deutschland",
  description:
    "Was flatplan von PDF-Preislisten und Portal-Inseraten unterscheidet: Live-Status, Anfragen mit WE-Nummer, Hosting in DE, Messung ohne Cookie-Banner.",
  path: "/vorteile",
});

const t = trail([{ name: "Vertriebsteams", path: "/vorteile" }]);

const compare = [
  { before: "Die PDF-Preisliste geht per Mail raus und ist nach der nächsten Reservierung veraltet.", after: "Fassade, Exposé und QR-Seite zeigen immer den aktuellen Status." },
  { before: "Besichtigt wird, wenn der Rohbau steht.", after: "Fassade, Grundriss und 360°-Rundgang rund um die Uhr im Browser." },
  { before: "Anfragen lauten „Interesse am Projekt“.", after: "Jede Anfrage nennt Wohnung und Merkliste." },
  { before: "Wiedervorlagen in Excel, wenn eine Wohnung frei wird.", after: "Suchagent und Preis-Alarm benachrichtigen automatisch." },
];

const benefits = [
  { icon: <IconLayers size={20} />, title: "Online ab dem Rendering", text: "Keine Musterwohnung nötig. Der Verkauf startet mit dem Plan." },
  { icon: <IconExpose size={20} />, title: "Saubere Kontakte", text: "Exposé nach Double-Opt-in, Pflichtfelder nach Ihrer Vorgabe." },
  { icon: <IconLeads size={20} />, title: "Weniger Rückfragen", text: "Status, Preis und Grundriss beantworten die häufigsten Fragen selbst." },
  { icon: <IconCalendar size={20} />, title: "Termine mit Bezug", text: "Besichtigungen direkt aus der Wohnungsansicht gebucht." },
  { icon: <IconChart size={20} />, title: "Zahlen für die Leitung", text: "Aufrufe, Kanäle und Anfragen als Wochenbericht." },
  { icon: <IconShield size={20} />, title: "Ohne Cookie-Banner", text: "Messung ohne Cookie und ohne IP-Speicherung. Nichts verdeckt die Fassade." },
];

const channels = [
  {
    title: "PDF-Preisliste",
    rows: [
      "Stand vom Tag des Versands, danach veraltet",
      "Status muss in jeder Version nachgezogen werden",
      "Kein Bezug zwischen Anfrage und Wohnung",
      "Keine Auswertung, wer was angesehen hat",
    ],
  },
  {
    title: "Portal-Inserat",
    rows: [
      "Reichweite, aber Projekt neben vielen anderen",
      "Meist Projektansicht ohne Lage der Wohnung im Haus",
      "Anfragen oft allgemein zum Projekt",
      "Gestaltung und Daten nach den Regeln des Portals",
    ],
  },
  {
    title: "Wohnungsfinder",
    rows: [
      "Live-Status auf Fassade, Etage und Exposé",
      "Jede Wohnung anklickbar, mit Grundriss und Preis",
      "Anfragen mit Wohnungsnummer und Merkliste",
      "Auf Ihrer Website oder eigener Domain, Portale per OpenImmo",
    ],
  },
];

const faq: FaqItem[] = [
  {
    q: "Wie aktuell ist die Verfügbarkeit im Finder?",
    a: "So aktuell wie die Pflege im Dashboard. Ändert Ihr Vertrieb den Status, zeigen Fassade, Etagenplan, Exposé und QR-Seite ihn sofort.",
  },
  {
    q: "Wo werden die Daten gehostet?",
    a: "Auf Servern in Deutschland, mit täglicher Sicherung. Das Dashboard ist mit Zwei-Faktor-Anmeldung geschützt, Änderungen stehen im Protokoll.",
  },
  {
    q: "Warum braucht der Finder kein Cookie-Banner?",
    a: "Die Messung arbeitet ohne Cookies und ohne Speicherung der IP-Adresse. Ob auf Ihrer Website insgesamt ein Banner nötig ist, hängt von den übrigen Diensten dort ab. Das ist keine Rechtsberatung.",
  },
  {
    q: "Ersetzt der Finder das Portal-Inserat?",
    a: "Nein, er ergänzt es. Portale bringen Reichweite, der Finder zeigt die Wohnung im Haus und nimmt die Anfrage mit Wohnungsnummer an. Per OpenImmo-Export gehen dieselben Daten an die Portale.",
  },
  {
    q: "Brauchen wir die PDF-Preisliste noch?",
    a: "Wenn jemand eine Liste braucht, etwa die Bank, exportieren Sie sie als CSV oder Excel aus den aktuellen Daten. An Käufer geht das Exposé je Wohnung nach Double-Opt-in.",
  },
  {
    q: "Funktioniert der Finder auf dem Smartphone?",
    a: "Ja. Fassade, Grundriss und Rundgang laufen im Browser auf Smartphone, Tablet und Rechner, ohne App.",
  },
  {
    q: "Können wir den Finder mit unserem CRM verbinden?",
    a: "Optional mit onOffice, Propstack oder Flowfact. Für eigene Systeme gibt es Webhook und eine lesende REST-API.",
  },
];

export default function VorteilePage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="vorteile-title"
        crumbs={t.visible}
        eyebrow="Für Vertriebsteams"
        title="Warum flatplan: Verfügbarkeit der Wohnungen live statt PDF im Postfach."
        lead={
          <p>
            Heute geht die Preisliste per Mail raus und ist eine Woche später veraltet. Mit dem Wohnungsfinder steht der aktuelle Stand auf der Projektseite, und Anfragen,
            Status und Zahlen liegen im Dashboard.
          </p>
        }
        actions={<ButtonLink href="/demo">Demo anfragen</ButtonLink>}
        scene="/images/verkaufsgespraech-tablet.webp"
        sceneAlt="Vertriebsgespräch am Tablet mit der Fassade eines Neubaus"
        scenePosition="60% center"
      />

      <Section labelledBy="vergleich-title">
        <PanelHead id="vergleich-title" eyebrow="Vorher und nachher" title="Was der Finder im Alltag ersetzt." />
        <div className="panel-body grid grid-2">
          {compare.map((c) => (
            <article key={c.before} className="card reveal" style={{ padding: "1.5rem" }}>
              <p className="small text-body">
                <strong style={{ color: "var(--verkauft)" }}>Heute:</strong> {c.before}
              </p>
              <p style={{ marginTop: "0.9rem", paddingTop: "0.9rem", borderTop: "1px solid var(--line)", fontWeight: 600 }}>
                <span className="text-brand">Mit Finder:</span> {c.after}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <SplitImage
        id="live-title"
        tone="page"
        eyebrow="Live-Status"
        title="Ein Status, überall gleichzeitig."
        image="/images/finder-3d-oberflaeche.webp"
        imageAlt="Wohnungsfinder mit farbig markierten Wohnungen auf der Fassade"
      >
        <p>
          Frei, reserviert, verkauft: Der Status jeder Wohnung wird einmal im Dashboard gesetzt und gilt sofort auf der Fassade, im Etagenplan, im Exposé und auf der QR-Seite
          am Bauzaun. Käufer, Makler und Partner sehen denselben Stand.
        </p>
        <p>
          Dadurch fallen die Rückfragen weg, ob eine Wohnung noch zu haben ist, und niemand verhandelt über eine Einheit, die gestern reserviert wurde.
        </p>
        <CheckList items={["Farbe und Schraffur auf Fassade und Etage", "Filter und Merkliste für Interessenten", "Änderungsprotokoll mit Zeitpunkt und Nutzer"]} />
      </SplitImage>

      <Section labelledBy="kanaele-title">
        <PanelHead
          id="kanaele-title"
          eyebrow="Vergleich"
          title="PDF-Preisliste, Portal-Inserat, Wohnungsfinder."
          aside={
            <p>
              Ausführlicher in den Artikeln{" "}
              <Link href="/blog/pdf-preisliste-ersetzen" className="inline-link">
                PDF-Preisliste ersetzen
              </Link>{" "}
              und{" "}
              <Link href="/blog/immobilienportale-neubau-projektinsertion" className="inline-link">
                Projektinsertion auf Portalen
              </Link>
              .
            </p>
          }
        />
        <div className="panel-body grid grid-3">
          {channels.map((c) => (
            <article key={c.title} className="card reveal" style={{ padding: "1.5rem" }}>
              <h3 className="type-card">{c.title}</h3>
              {c.title === "Wohnungsfinder" ? (
                <CheckList items={c.rows} />
              ) : (
                <ul className="stack small text-body" style={{ marginTop: "1rem", paddingLeft: "1.1rem", listStyle: "disc", lineHeight: 1.6 }}>
                  {c.rows.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="nutzen-title">
        <PanelHead id="nutzen-title" eyebrow="Im Vertrieb" title="Mehr Zeit für Gespräche, die zu einem Kauf führen." />
        <div className="panel-body grid grid-3">
          {benefits.map((b) => (
            <IconCard key={b.title} {...b} />
          ))}
        </div>
      </Section>

      <Section labelledBy="hosting-title">
        <div className="split">
          <div>
            <p className="eyebrow">Hosting und DSGVO</p>
            <h2 id="hosting-title" className="type-section">
              Hosting in Deutschland, Daten unter Kontrolle.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Im Neubauvertrieb geht es um Namen, Adressen und Kaufabsichten. Wo diese Daten liegen und wer darauf zugreift, sollte klar sein.
            </p>
            <p className="text-body" style={{ marginTop: "1rem", lineHeight: 1.7 }}>
              Hintergrund in den Artikeln{" "}
              <Link href="/blog/hosting-deutschland-immobilien-software" className="inline-link">
                Hosting in Deutschland
              </Link>{" "}
              und{" "}
              <Link href="/blog/dsgvo-immobilienmarketing" className="inline-link">
                DSGVO im Immobilienmarketing
              </Link>
              .
            </p>
          </div>
          <PointList
            items={[
              { icon: <IconGlobe size={18} />, title: "Server in Deutschland", text: "Finder, Dashboard und Daten laufen auf Servern in Deutschland, mit täglicher Sicherung." },
              { icon: <IconKey size={18} />, title: "Zugriff mit Rollen", text: "Zwei-Faktor-Anmeldung, Rollen je Nutzer und ein Änderungsprotokoll für jede Statusänderung." },
              { icon: <IconExpose size={18} />, title: "Double-Opt-in", text: "Das Exposé geht erst raus, wenn die Adresse bestätigt ist. So landen nur bestätigte Kontakte im Dashboard." },
            ]}
          />
        </div>
      </Section>

      <SplitImage
        id="messung-title"
        tone="page"
        eyebrow="Messung"
        title="Zahlen ohne Cookie-Banner."
        image="/images/dashboard-vertrieb-laptop.webp"
        imageAlt="Laptop mit Auswertung von Aufrufen und Anfragen je Kanal"
        reverse
      >
        <p>
          Ein Cookie-Banner über der Fassade ist das Erste, was Interessenten sehen, und viele klicken es weg, ohne zuzustimmen. Die Messung im Finder arbeitet ohne Cookies
          und ohne IP-Speicherung, deshalb braucht sie kein Banner.
        </p>
        <CheckList items={["Aufrufe und geöffnete Wohnungen", "Anfragen je Kanal über UTM und QR-Code", "Wochenbericht für die Leitung"]} />
        <p>
          Mehr dazu im Artikel{" "}
          <Link href="/blog/cookie-banner-vermeiden-messung" className="inline-link">
            Webanalyse ohne Cookie-Banner
          </Link>{" "}
          und unter{" "}
          <Link href="/funktionen/lead-generierung" className="inline-link">
            Lead-Generierung
          </Link>
          .
        </p>
      </SplitImage>

      <Section labelledBy="einbindung-title">
        <PanelHead id="einbindung-title" eyebrow="Einbindung" title="Passt in das, was Sie schon haben." />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconFacade size={20} />} title="Website oder eigene Domain" text="Per iframe in die Projektwebsite oder unter einer eigenen Domain je Projekt." />
          <IconCard icon={<IconDatabase size={20} />} title="Portale und Listen" text="OpenImmo-Export an Portale, Preisliste als CSV oder Excel aus denselben Daten." />
          <IconCard icon={<IconLeads size={20} />} title="CRM optional">
            <p>
              onOffice, Propstack oder Flowfact, dazu Webhook und lesende REST-API. Mehr unter{" "}
              <Link href="/funktionen/integrationen" className="inline-link">
                Integrationen
              </Link>
              .
            </p>
          </IconCard>
        </div>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <PanelHead
          id="faq-title"
          eyebrow="Häufige Fragen"
          title="Fragen zu Status, Datenschutz und Hosting."
          aside={
            <ButtonLink href="/features" variant="text">
              Alle Funktionen
            </ButtonLink>
          }
        />
        <div className="panel-body">
          <Faq items={faq} />
        </div>
      </Section>

      <PassendDazu path="/vorteile" />
      <CtaSection />
    </main>
  );
}
