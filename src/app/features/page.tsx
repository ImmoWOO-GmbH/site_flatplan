import { softwareSchema } from "@/lib/software-schema";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { AppShot, AppShotGrid } from "@/components/site/AppShot";
import { BrowserShot, ButtonLink, CheckList, IconCard, PanelHead, Section, ServiceCard, SplitImage } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import DemoFrame from "@/components/site/DemoFrame";
import {
  IconChart,
  IconCode,
  IconExpose,
  IconFacade,
  IconKey,
  IconLeads,
  IconQr,
  IconShield,
} from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder-Software: alle Funktionen",
  description:
    "Fassade, Etagenplan, 3D-Grundriss, 360°-Rundgang, Sonnenstand, Exposé, Suchagent, QR je Wohnung, Dashboard. Alle Funktionen im Überblick.",
  path: "/features",
});

const t = trail([{ name: "Funktionen", path: "/features" }]);

const jump = [
  { href: "#fassade", label: "Wohnung auf der Fassade" },
  { href: "#etagenplan", label: "Etagenplan und Grundriss" },
  { href: "#rundgang", label: "3D-Grundriss und 360°-Rundgang" },
  { href: "#sonnenstand", label: "Sonnenstand-Simulation" },
  { href: "#filter", label: "Filter und Merkliste" },
  { href: "#live-status", label: "Live-Status" },
  { href: "/funktionen/living-configurator", label: "Living Configurator" },
  { href: "/funktionen/matterport-rundgang", label: "Matterport-Rundgang je Wohnung" },
  { href: "#anfragen", label: "Anfragen mit Wohnungsnummer" },
  { href: "/funktionen/lead-generierung#nachruecker", label: "Passende Interessenten je Wohnung" },
  { href: "/funktionen/vertriebsstand", label: "Vertriebsstand und Vorverkaufsquote" },
  { href: "#expose", label: "Exposé und Preisliste" },
  { href: "#suchagent", label: "Suchagent und Preis-Alarm" },
  { href: "#qr-utm", label: "QR-Codes und UTM" },
  { href: "#dashboard", label: "Dashboard und Statistik" },
  { href: "/funktionen/fragebogen-und-berichte", label: "Fragebogen, Vorab-Link, Bericht" },
  { href: "/funktionen/ab-tests", label: "A/B-Tests" },
  { href: "/funktionen/anmeldung-passkey", label: "Anmeldung mit Passkey" },
  { href: "/funktionen/ki-zugriff-mcp", label: "MCP-Zugriff (Claude, ChatGPT)" },
  { href: "#verkaufsbuero", label: "Im Verkaufsbüro" },
  { href: "#schnittstellen", label: "Schnittstellen" },
];

const team = [
  { icon: <IconLeads size={20} />, title: "Anfragen mit Wohnungsnummer", text: "Jede Anfrage nennt die Wohnung, aus der sie kam, und die Merkliste des Interessenten." },
  { icon: <IconExpose size={20} />, title: "Exposé-Gate", text: "Download erst nach bestätigter E-Mail-Adresse. Pflichtfelder legen Sie fest." },
  { icon: <IconQr size={20} />, title: "QR-Codes und UTM", text: "Ein Code je Projekt und je Wohnung, druckfähig als SVG. Der Kanal steht an der Anfrage." },
  { icon: <IconChart size={20} />, title: "Auswertung ohne Cookie", text: "Aufrufe, geöffnete Wohnungen und Anfragen je Kanal. Ohne Banner und ohne IP-Speicherung." },
  { icon: <IconKey size={20} />, title: "Rollen und Protokoll", text: "Wer darf was ändern. Jede Änderung wird protokolliert, Anmeldung mit zweitem Faktor." },
  { icon: <IconCode size={20} />, title: "Schnittstellen", text: "onOffice, Propstack, Flowfact. Dazu Webhook, lesende REST-API und OpenImmo-Export." },
  { icon: <IconChart size={20} />, title: "Vertriebsstand", text: "Vorverkaufsquote mit Ziel, Stand je Haus, als PDF oder CSV." },
  { icon: <IconLeads size={20} />, title: "Nachrücker je Wohnung", text: "Wer angefragt hat und wer laut Fragebogen passt, wenn eine Wohnung wieder frei wird." },
  { icon: <IconShield size={20} />, title: "Veröffentlichen mit Checkliste", text: "Die Launch-Checkliste zeigt, was fehlt. Verwalter veröffentlichen dort selbst." },
];

const faqs: FaqItem[] = [
  {
    q: "Was unterscheidet eine Wohnungsfinder-Software von einer Projektwebsite?",
    a: "Eine Projektwebsite beschreibt das Bauvorhaben. Der Wohnungsfinder zeigt jede einzelne Einheit mit Grundriss, Preis und aktuellem Status und nimmt Anfragen mit Wohnungsnummer entgegen. Er lässt sich in Ihre bestehende Website einbetten oder unter eigener Projektdomain betreiben.",
  },
  {
    q: "Brauche ich ein 3D-Modell?",
    a: "Für die Fassadenansicht braucht es Bilder des Gebäudes. Modelle und Renderings erstellt die Immowoo Group, vorhandene Visualisierungen bereiten wir auf. Etagenplan, Grundrisse, Merkliste und Anfragen funktionieren auch ohne 3D.",
  },
  {
    q: "Wer pflegt Preise und Status?",
    a: "Ihr Team im Dashboard. Ein Statuswechsel erscheint sofort auf Fassade, Etagenplan, Exposé, Preisliste und QR-Zielseite. Jede Änderung steht im Änderungsprotokoll.",
  },
  {
    q: "Läuft der Wohnungsfinder auf dem Smartphone?",
    a: "Ja, im Browser auf Desktop, Tablet und Smartphone, ohne App-Installation. Bilder liegen in Desktop- und Mobilvariante vor.",
  },
  {
    q: "Brauche ich ein CRM?",
    a: "Nein. Das Dashboard deckt Anfragen, Termine und Auswertung ab. Wer onOffice, Propstack oder Flowfact nutzt, kann die Anfragen optional dorthin übergeben.",
  },
  {
    q: "Brauche ich für die Auswertung einen Cookie-Banner?",
    a: "Die Messung im Finder arbeitet ohne Cookies und ohne IP-Speicherung. Ob auf Ihrer Website insgesamt ein Banner nötig ist, hängt von den übrigen Diensten dort ab. Das ist keine Rechtsberatung.",
  },
  {
    q: "Wo werden die Daten gespeichert?",
    a: "Auf Servern in Deutschland, mit täglicher Sicherung, Rollen und Rechten sowie Anmeldung mit zweitem Faktor.",
  },
];

/** Funktionsabschnitt: Überschrift und Einleitung über dem Inhalt. */
function Feature({ id, title, lead, children, tone }: { id: string; title: string; lead: string; children: ReactNode; tone?: "page" }) {
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <h2 id={`${id}-title`} className="type-section">
        {title}
      </h2>
      <p className="type-lead" style={{ marginTop: "1.25rem", maxWidth: "56rem" }}>
        {lead}
      </p>
      <div className="stack text-body" style={{ marginTop: "1.75rem", maxWidth: "56rem" }}>
        {children}
      </div>
    </Section>
  );
}

export default function FeaturesPage() {
  return (
    <main>
      <JsonLd data={[t.schema, softwareSchema("/features"), faqSchema(faqs)]} />
      <StageHero
        id="features-title"
        crumbs={t.visible}
        eyebrow="Funktionen"
        title="Wohnungsfinder-Software: alle Funktionen für Käufer und Vertrieb."
        lead={
          <p>
            Für Interessenten eine Ansicht, in der jede Wohnung Grundriss, Preis und aktuellen Status hat. Für Ihr Team ein Dashboard, in dem Wohnungen, Anfragen und
            Zahlen zusammenlaufen.
          </p>
        }
        actions={
          <>
            <ButtonLink href="/demo">Demo anfragen</ButtonLink>
            <ButtonLink href="#live-demo" variant="secondary">
              Live-Demo ansehen
            </ButtonLink>
          </>
        }
        scene="/images/finder-3d-fassade.webp"
        sceneAlt="Wohnungsfinder mit 3D-Ansicht eines Wohnprojekts"
        cards={[
          { title: "Für Käufer", text: "Fassade, Etage, Grundriss, 360°, Sonnenstand.", icon: <IconFacade size={28} /> },
          { title: "Für den Vertrieb", text: "Anfragen mit WE-Nummer, Exposé-Gate, Suchagent.", icon: <IconLeads size={28} /> },
          { title: "Für die Leitung", text: "Auswertung, Rollen, Schnittstellen.", icon: <IconShield size={28} /> },
        ]}
      />

      <Section labelledBy="uebersicht-title">
        <PanelHead
          id="uebersicht-title"
          title="Die Funktionen auf einen Blick."
          aside={
            <p>
              Eine Wohnungsfinder-Software für genau ein Bauvorhaben: eingebettet in Ihre Website oder unter eigener Projektdomain. Springen Sie direkt zur Funktion, die
              Sie interessiert.
            </p>
          }
        />
        <div className="panel-body">
          <CheckList
            className="grid grid-3"
            items={jump.map((j) => (
              <a key={j.href} href={j.href} className="inline-link">
                {j.label}
              </a>
            ))}
          />
        </div>
      </Section>

      <Section id="video" labelledBy="video-title">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "Der Wohnungsfinder in 70 Sekunden",
            description: "Vom Gebäude zur Wohnung, zum Grundriss und zur Anfrage. Projekt und Wohnungsdaten im Video sind Beispieldaten.",
            thumbnailUrl: "https://flatplan.de/videos/flatplan-wohnungsfinder-demo.webp",
            contentUrl: "https://flatplan.de/videos/flatplan-wohnungsfinder-demo.mp4",
            uploadDate: "2026-12-14T00:00:00+01:00",
            duration: "PT1M10S",
            inLanguage: "de",
          }}
        />
        <PanelHead
          id="video-title"
          title="Der Wohnungsfinder in 70 Sekunden."
          aside={<p>Vom Gebäude zur Wohnung, zum Grundriss und zur Anfrage. Projekt und Wohnungsdaten im Video sind Beispieldaten.</p>}
        />
        <div className="panel-body">
          <video
            controls
            playsInline
            preload="none"
            poster="/videos/flatplan-wohnungsfinder-demo.webp"
            aria-label="Demo des Wohnungsfinders: Wohnung wählen, Grundriss ansehen, Anfrage senden"
            style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", borderRadius: "12px", display: "block" }}
          >
            <source src="/videos/flatplan-wohnungsfinder-demo.mp4" type="video/mp4" />
          </video>
          <p style={{ marginTop: "1.5rem" }}>
            <ButtonLink href="/demo?utm_source=website&utm_medium=video&utm_campaign=demo-video">Demo für Ihr Projekt anfragen</ButtonLink>
            <a
              href="/downloads/flatplan-wohnungsfinder-onepager.pdf"
              download
              className="inline-link"
              style={{ display: "inline-block", marginLeft: "1.5rem" }}
            >
              Onepager als PDF herunterladen
            </a>
          </p>
        </div>
      </Section>

      <Section id="live-demo" tone="page" labelledBy="demo-title">
        <PanelHead
          id="demo-title"
          title="Probieren Sie den Wohnungsfinder selbst aus."
          aside={<p>Wohnung auf der Fassade wählen, Etagenansicht öffnen, Filter setzen. So sieht es für Ihre Käufer aus.</p>}
        />
        <div className="panel-body">
          <DemoFrame />
        </div>
      </Section>

      <Feature
        id="fassade"
        title="Wohnung auf der Fassade wählen."
        lead="Jede Einheit ist eine anklickbare Fläche auf dem Rendering des Gebäudes. Interessenten sehen sofort, wo die Wohnung im Haus liegt."
      >
        <p>
          Farbe und Schraffur zeigen frei, reserviert oder verkauft. Ein Klick öffnet die Wohnung mit Grundriss, Fläche, Zimmerzahl und Preis. Mehrere Ansichten wie
          Straße, Hof oder Vogelperspektive lassen sich per Klick wechseln, die Wohnungen bleiben dieselben Datensätze.
        </p>
        <p>
          So beantwortet der Finder die erste Frage jedes Käufers, nämlich welche Wohnung wo liegt, ohne Telefonat und ohne PDF-Preisliste. Wie das im Detail
          funktioniert, lesen Sie im Artikel{" "}
          <Link href="/blog/interaktiver-wohnungsfinder-was-ist-das" className="inline-link">
            Was ist ein interaktiver Wohnungsfinder
          </Link>
          .
        </p>
      </Feature>

      <Feature
        id="etagenplan"
        tone="page"
        title="Etagenplan und Grundriss je Geschoss."
        lead="Nicht jede Wohnung ist von außen sichtbar. Der Etagenplan zeigt auch Einheiten zur Hofseite, im Erdgeschoss hinter Bäumen oder im Staffelgeschoss."
      >
        <p>
          Interessenten wählen das Geschoss und sehen alle Wohnungen der Etage mit Status. Die Wohnung öffnet sich mit Grundriss, Fläche, Balkonanrechnung,
          Energieklasse und Fertigstellung. Zwischen 3D-Ansicht und Etagenansicht wechseln sie mit einem Klick.
        </p>
        <p>
          Wie Sie Etagen online verständlich darstellen, beschreibt der Beitrag{" "}
          <Link href="/blog/etagenplan-online-darstellen" className="inline-link">
            Etagenplan online darstellen
          </Link>
          .
        </p>
      </Feature>

      <Feature
        id="rundgang"
        title="3D-Grundriss und 360°-Rundgang."
        lead="Käufer im Vorverkauf kaufen etwas, das es noch nicht gibt. 3D-Grundrisse und verbundene Panoramen machen Räume und Proportionen greifbar."
      >
        <p>
          Im Neubau entstehen die Panoramen aus dem 3D-Modell, im Bestand aus Fotografie vor Ort. Standpunkte sind miteinander verbunden, vom Wohnen bis auf die
          Loggia. Modelle und Renderings erstellt die Immowoo Group.
        </p>
        <p>
          <Link href="/funktionen/3d-grundrisse" className="inline-link">
            Mehr zu 3D-Grundrissen und Rundgängen
          </Link>
        </p>
      </Feature>

      <SplitImage
        id="sonnenstand"
        tone="page"
        title="Sonnenstand-Simulation für jede Wohnung."
        image="/images/sonnenstand-loggia.webp"
        imageAlt="Loggia eines Neubaus mit Sonnenlicht am Nachmittag"
      >
        <p>
          Tageszeit und Jahreszeit einstellen, der Schattenwurf erscheint auf Fassade und Loggia. So sehen Interessenten vor dem ersten Spatenstich, wann ihr Balkon
          Sonne hat.
        </p>
        <p>
          <Link href="/funktionen/sonnenstand" className="inline-link">
            Zur Sonnenstand-Simulation im Detail
          </Link>
        </p>
      </SplitImage>

      <Feature
        id="filter"
        title="Filter und Merkliste."
        lead="Interessenten grenzen die Auswahl selbst ein und sammeln Favoriten, bevor sie Kontakt aufnehmen."
      >
        <p>
          Gefiltert wird nach Kaufpreis, Fläche, Zimmern und Verfügbarkeit. Favoriten landen auf einer Merkliste und lassen sich vergleichen. Fragt der Interessent an,
          kommt die Merkliste mit, und Ihr Vertrieb sieht, welche Wohnungen in der engeren Wahl sind.
        </p>
      </Feature>

      <Section tone="page" id="live-status" labelledBy="status-title">
        <h2 id="status-title" className="type-section">
          Live-Status: frei, reserviert, verkauft.
        </h2>
        <div className="split center" style={{ marginTop: "1.75rem" }}>
          <div>
            <p className="type-lead">
              Sie setzen den Status einmal im Dashboard. Fassade, Etagenplan, Preisliste, Exposé und QR-Seite zeigen sofort denselben Stand.
            </p>
            <p className="text-body" style={{ marginTop: "1rem" }}>
              Preise lassen sich offen anzeigen, als Aktion markieren oder auf Anfrage stellen. Warum das die PDF-Preisliste ablöst, steht in{" "}
              <Link href="/blog/pdf-preisliste-ersetzen" className="inline-link">
                PDF-Preisliste ersetzen
              </Link>
              . Alles zum{" "}
              <Link href="/funktionen/live-status" className="inline-link">
                Reservierungsstatus im Neubau
              </Link>
              .
            </p>
          </div>
          <BrowserShot src="/images/finder-3d-oberflaeche.webp" alt="Oberfläche des Wohnungsfinders mit Projektübersicht, Filtern und 3D-Ansicht des Gebäudes" />
        </div>
      </Section>

      <Feature
        id="anfragen"
        title="Anfragen mit Wohnungsnummer."
        lead="Wer anfragt, hatte eine bestimmte Wohnung offen. Genau diese steht im Datensatz, zusammen mit Merkliste und Kanal."
      >
        <p>
          Ihr Vertrieb ruft zurück und weiß, worüber er spricht. Anfragen laufen im Dashboard auf einem Board mit neu, in Arbeit und erledigt. Besichtigungstermine
          lassen sich direkt aus der Wohnungsansicht buchen, der Interessent erhält eine Kalenderdatei.
        </p>
        <p>
          <Link href="/funktionen/lead-generierung" className="inline-link">
            Mehr zu Anfragen und Leads
          </Link>
        </p>
      </Feature>

      <Feature
        id="expose"
        tone="page"
        title="Exposé nach Double-Opt-in und Preisliste."
        lead="Das Exposé je Wohnung kommt aus denselben Live-Daten wie die Fassade. Der Download folgt erst nach bestätigter E-Mail-Adresse."
      >
        <p>
          Preis und Status im Exposé sind immer aktuell. Die Preisliste exportieren Sie als CSV oder Excel, ebenfalls mit dem Stand von heute. Wer ein gestaltetes PDF
          bevorzugt, hinterlegt es unverändert.
        </p>
        <p>
          <Link href="/funktionen/pdf-expose" className="inline-link">
            Mehr zum Exposé-Generator
          </Link>
        </p>
      </Feature>

      <Feature
        id="suchagent"
        title="Suchagent und Preis-Alarm."
        lead="Ist die Wunschwohnung vergeben, bleibt der Interessent trotzdem erreichbar."
      >
        <p>
          Interessenten hinterlegen ihre Kriterien. Wird eine passende Wohnung frei, etwa nach einer geplatzten Reservierung, oder ändert sich ein Preis, erhalten sie
          eine Nachricht. Aus „leider vergeben“ wird eine Liste von Nachrückern.
        </p>
        <p>
          Wie Sie Nachrücker gezielt ansprechen, zeigt der Artikel{" "}
          <Link href="/blog/suchagent-neubau-nachruecker" className="inline-link">
            Suchagent im Neubau
          </Link>
          .
        </p>
      </Feature>

      <Feature
        id="qr-utm"
        tone="page"
        title="QR-Codes je Projekt und Wohnung, Auswertung über UTM."
        lead="Bauzaun, Flyer, Anzeige und Newsletter führen direkt in den Finder, auf Wunsch direkt zur einzelnen Wohnung."
      >
        <p>
          Jeder Code ist als SVG in jeder Größe druckfähig. Über UTM-Parameter steht der Kanal an jeder Anfrage, Sie sehen also, ob der Kontakt vom Bauschild oder aus
          der Zeitungsanzeige kam.
        </p>
        <p>
          Praxisbeispiele finden Sie unter{" "}
          <Link href="/blog/digitaler-bauzaun-qr-marketing" className="inline-link">
            Digitaler Bauzaun mit QR-Codes
          </Link>
          .
        </p>
      </Feature>

      <Section id="dashboard" labelledBy="dashboard-title">
        <PanelHead
          id="dashboard-title"
          title="Dashboard und Statistik für Ihr Team."
          aside={
            <p>
              Wohnungen, Anfragen und Zahlen an einer Stelle. Die Auswertung zeigt Aufrufe, geöffnete Wohnungen und Anfragen je Kanal, ohne Cookies und ohne
              IP-Speicherung. Ein CRM ist willkommen, aber keine Voraussetzung.
            </p>
          }
        />
        <div className="panel-body grid grid-3">
          {team.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="ansichten-title">
        <h2 id="ansichten-title" className="type-section">
          Finder und Dashboard im Beispielprojekt.
        </h2>
        <p className="type-lead" style={{ marginTop: "1.25rem", maxWidth: "56rem" }}>
          Die Ansichten zeigen ein Beispielprojekt mit Demodaten.
        </p>
        <div style={{ marginTop: "2rem" }}>
          <AppShotGrid>
            <AppShot name="navigator-buehne" alt="Wohnungsfinder: Außenansicht mit nach Status eingefärbten Wohnungen, links Projektinfos, Baufortschritt und Wohnungsliste" />
            <AppShot name="navigator-grundriss" alt="Wohnungsfinder: Etagenansicht mit Grundrissen, eingefärbt nach Wohnungsstatus" />
            <AppShot name="wohnungen" alt="Dashboard: Wohnungsverwaltung mit Vermarktungsstand und Wohnungsliste" />
            <AppShot name="anfragen" alt="Dashboard: Anfrageverwaltung, eine Anfrage mit der gewählten Konfiguration als Positionsliste und Gesamtsumme" />
          </AppShotGrid>
        </div>
      </Section>

      <SplitImage
        id="verkaufsbuero"
        tone="page"
        title="Auch im Verkaufsbüro."
        image="/images/verkaufsgespraech-tablet.webp"
        imageAlt="Zwei Personen besprechen eine Wohnung am Tablet im Verkaufsbüro"
        objectPosition="60% center"
        reverse
      >
        <p>
          Der Wohnungsfinder läuft im Browser, auch auf dem Tablet im Verkaufsbüro, optional als Web-App auf dem Startbildschirm. Im Beratungsgespräch zeigen Sie
          dieselbe Ansicht, die Interessenten von zu Hause kennen, mit dem aktuellen Status.
        </p>
        <p>
          <Link href="/blog/vertriebsbuero-touchscreen-neubau" className="inline-link">
            Das digitale Vertriebsbüro im Neubau
          </Link>
        </p>
      </SplitImage>

      <Feature
        id="schnittstellen"
        title="Schnittstellen und Einbindung."
        lead="Der Finder fügt sich in Ihre bestehenden Systeme ein, ohne dass Sie eines davon brauchen."
      >
        <CheckList
          items={[
            "Optional: Anfragen an onOffice, Propstack oder Flowfact",
            "Webhook für eigene Systeme, lesende REST-API",
            "OpenImmo-Export für Immobilienportale",
            "Einbettung per iframe oder eigene Domain",
          ]}
        />
        <p>
          <Link href="/funktionen/integrationen" className="inline-link">
            Mehr zu CRM-Anbindung und Integrationen
          </Link>
          {" · "}
          <Link href="/anleitungen" className="inline-link">
            Anleitungen zu Einbindung und Pflege
          </Link>
        </p>
      </Feature>

      <Section tone="page" labelledBy="details-title">
        <PanelHead id="details-title" title="Die Funktionen einzeln erklärt." />
        <div className="panel-body grid grid-4">
          <ServiceCard title="3D-Grundrisse" text="Fassade, Etage, Grundriss und 360°." image="/images/neubau-fassade-sued.webp" href="/funktionen/3d-grundrisse" />
          <ServiceCard title="Anfragen" text="Wohnungsnummer, QR, Suchagent." image="/images/neubau-kueche.webp" href="/funktionen/lead-generierung" />
          <ServiceCard title="Exposé und Preisliste" text="Aus denselben Live-Daten erzeugt." image="/images/neubau-bauzaun.webp" href="/funktionen/pdf-expose" />
          <ServiceCard title="Integrationen" text="CRM, Webhook, OpenImmo." image="/images/neubau-loggien.webp" href="/funktionen/integrationen" />
          <ServiceCard title="Matterport-Rundgang" text="3D-Rundgang je Wohnung." image="/images/rundgang-tablet-wohnung.webp" href="/funktionen/matterport-rundgang" />
          <ServiceCard title="Fragebogen und Berichte" text="Fragebogen, Vorab-Link, Wochenbericht." image="/images/expose-preisliste.webp" href="/funktionen/fragebogen-und-berichte" />
          <ServiceCard title="Vertriebsstand" text="Vorverkaufsquote für Bank und Leitung." image="/images/bank-finanzierung-gespraech.webp" href="/funktionen/vertriebsstand" />
          <ServiceCard title="MCP und Anmeldung" text="Claude, ChatGPT, Passkey." image="/images/vertriebsteam-buero.webp" href="/funktionen/ki-zugriff-mcp" />
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <h2 id="faq-title" className="type-section">
          Fragen zur Wohnungsfinder-Software.
        </h2>
        <p className="text-body" style={{ margin: "1rem 0 2rem" }}>
          Kriterien zur Auswahl:{" "}
          <Link href="/wohnungsfinder-auswaehlen" className="inline-link">
            Wohnungsfinder auswählen
          </Link>
          . Weitere Antworten im{" "}
          <Link href="/blog/wohnungsfinder-anbieter-vergleich" className="inline-link">
            Anbietervergleich
          </Link>
          .
        </p>
        <Faq items={faqs} />
      </Section>

      <CtaSection />
    </main>
  );
}
