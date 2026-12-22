import { softwareSchema as buildSoftwareSchema } from "@/lib/software-schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { formatDate, getAllPosts, postImage } from "@/lib/posts";
import { StageHero, HeroStrip } from "@/components/site/StageHero";
import {
  BrandCard,
  ButtonLink,
  CheckList,
  IconCard,
  PanelHead,
  Section,
  ServiceCard,
  SplitImage,
  StepRail,
  ThumbRow,
  btnClass,
} from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { faqSchema, type FaqItem } from "@/lib/faq";
import UnterlagenTeaser from "@/components/site/UnterlagenTeaser";
import { CtaSection } from "@/components/site/CtaSection";
import DemoFrame from "@/components/site/DemoFrame";
import { AppShot, AppShotGrid } from "@/components/site/AppShot";
import {
  IconBuilding,
  IconChart,
  IconExpose,
  IconFacade,
  IconGlobe,
  IconLeads,
  IconLayers,
  IconShield,
} from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Interaktiver Wohnungsfinder für den Neubau | flatplan.de",
    description:
      "Wohnungsfinder für den Neubau: Wohnungen auf der Fassade wählen, Live-Status, Grundriss und 360°-Rundgang, Anfragen mit Wohnungsnummer. Für Bauträger.",
    path: "/",
  }),
  title: { absolute: "Interaktiver Wohnungsfinder für den Neubau | flatplan.de" },
};

const softwareSchema = buildSoftwareSchema();

const problems = [
  {
    icon: <IconExpose size={18} />,
    title: "Die Preisliste ist schon wieder alt.",
    text: "Sobald eine Wohnung reserviert ist, stimmt das PDF im Postfach der Interessenten nicht mehr. Korrigierte Fassungen gehen hinterher, oft nicht an alle.",
  },
  {
    icon: <IconLeads size={18} />,
    title: "„Ist die noch frei?“ kostet den Vertrieb Stunden.",
    text: "Die häufigste Frage im Vorverkauf lässt sich nur per Rückruf beantworten. Und die Anfrage selbst sagt selten, um welche Wohnung es eigentlich geht.",
  },
  {
    icon: <IconBuilding size={18} />,
    title: "Es gibt noch nichts zu besichtigen.",
    text: "Käufer sollen sich für eine Wohnung entscheiden, die es nur auf dem Plan gibt. Eine Musterwohnung kommt, wenn überhaupt, erst mit dem Rohbau.",
  },
];

const features = [
  {
    title: "Wohnung auf der Fassade",
    text: "Jede Einheit ist auf dem Rendering anklickbar, mit Grundriss, Fläche, Preis und Status.",
    image: "/images/neubau-fassade-sued.webp",
    href: "/funktionen/3d-grundrisse",
  },
  {
    title: "360°-Rundgang",
    text: "Wohnen, Küche, Loggia: begehbar aus dem 3D-Modell, lange bevor eine Musterwohnung steht.",
    image: "/images/neubau-wohnen.webp",
    href: "/use-cases/virtuelle-besichtigung",
  },
  {
    title: "Sonnenstand",
    text: "Uhrzeit und Jahreszeit einstellen, der Schatten liegt auf Fassade und Loggia.",
    image: "/images/neubau-abendlicht.webp",
    href: "/funktionen/sonnenstand",
  },
  {
    title: "Living Configurator",
    text: "Möbel, Boden, Wandfarbe und Küche im 3D-Modell wählen, Aufpreis live, Konfiguration als Anfrage.",
    image: "/images/neubau-kueche.webp",
    href: "/funktionen/living-configurator",
  },
];

const overview = [
  {
    title: "Für Käufer",
    links: [
      { href: "/funktionen/3d-grundrisse", label: "Fassade, Etagenplan und 3D-Grundriss" },
      { href: "/use-cases/virtuelle-besichtigung", label: "360°-Rundgang aus dem 3D-Modell" },
      { href: "/funktionen/matterport-rundgang", label: "Matterport-Rundgang je Wohnung" },
      { href: "/funktionen/sonnenstand", label: "Sonnenstand-Simulation" },
      { href: "/funktionen/living-configurator", label: "Living Configurator" },
      { href: "/funktionen/live-status", label: "Live-Status und Merkliste" },
    ],
  },
  {
    title: "Für den Vertrieb",
    links: [
      { href: "/funktionen/lead-generierung", label: "Anfragen mit Wohnungsnummer und Suchagent" },
      { href: "/funktionen/fragebogen-und-berichte", label: "Fragebogen, Vorab-Link und Wochenbericht" },
      { href: "/funktionen/pdf-expose", label: "Exposé, Preisliste und QR-Codes" },
      { href: "/funktionen/ab-tests", label: "A/B-Test für den Einstiegstext" },
    ],
  },
  {
    title: "Für Projektleitung und IT",
    links: [
      { href: "/funktionen/integrationen", label: "Dashboard, CRM und OpenImmo" },
      { href: "/funktionen/anmeldung-passkey", label: "Anmeldung mit Passkey, Rollen, Protokoll" },
      { href: "/funktionen/ki-zugriff-mcp", label: "MCP-Zugriff aus Claude und ChatGPT" },
      { href: "/flatplan-vs-beyonity", label: "flatplan und beyonity im Vergleich" },
    ],
  },
];

const units = [
  { id: "WE 1.02", rooms: "2", area: "58,4 m²", price: "472.000 €", status: "verkauft" },
  { id: "WE 2.03", rooms: "3", area: "84,3 m²", price: "689.000 €", status: "frei" },
  { id: "WE 3.01", rooms: "3", area: "79,6 m²", price: "671.000 €", status: "reserviert" },
  { id: "WE 4.02", rooms: "4", area: "112,8 m²", price: "910.000 €", status: "frei" },
];

const steps = [
  { title: "Unterlagen sichten", text: "Pläne, Wohnungsliste und vorhandene Bilder. Wir sagen, was verwertbar ist." },
  { title: "Modell und Bilder", text: "3D-Modell, Renderings, bei Bedarf Grundrisse und 360°-Panoramen." },
  { title: "Finder einrichten", text: "Wohnungen auf der Fassade, Etagen, Texte, Exposé-Gate, Domain." },
  { title: "Vertriebsstart", text: "Projektseite, Portale, Bauzaun-QR. Anfragen kommen ins Dashboard." },
  { title: "Laufender Betrieb", text: "Sie pflegen Status und Preise. Hosting und Updates übernehmen wir." },
];

const faq: FaqItem[] = [
  {
    q: "Was ist ein interaktiver Wohnungsfinder?",
    a: "Eine Projektansicht im Browser, in der Interessenten jede Wohnung direkt auf der Fassade, im Etagenplan oder über Filter auswählen. Zu jeder Einheit gibt es Grundriss, Fläche, Preis und den aktuellen Status frei, reserviert oder verkauft. ",
  },
  {
    q: "Brauchen wir ein 3D-Modell oder Renderings?",
    a: "Für die Fassadenansicht braucht es Bilder des Gebäudes. Die Immowoo Group erstellt 3D-Modell und Renderings im Rahmen des Setups. Vorhandene Renderings und Pläne bereiten wir auf, wenn sie sich eignen.",
  },
  {
    q: "Ersetzt der Wohnungsfinder die Musterwohnung?",
    a: "Er macht den Vertrieb unabhängig von ihr. Fassade, Grundriss, 360°-Rundgang und Sonnenstand zeigen die Wohnung, bevor gebaut ist. Ob zusätzlich eine Musterwohnung sinnvoll ist, hängt vom Projekt ab.",
  },
  {
    q: "Was brauchen Sie von uns für den Start?",
    a: "Die Wohnungsliste mit Flächen, Zimmern und Preisen sowie die Pläne. 3D-Modell und Renderings erstellen wir, Grundrisse ebenfalls, wenn sie fehlen. Vorhandenes Material bereiten wir auf.",
  },
  {
    q: "Brauchen wir ein CRM?",
    a: "Nein. Anfragen, Status und Auswertung liegen im Dashboard. Nutzen Sie onOffice, Propstack oder Flowfact, binden wir es an. Zusätzlich gibt es Webhook, lesende REST-API und OpenImmo-Export.",
  },
  {
    q: "Wo läuft der Wohnungsfinder?",
    a: "Im Browser, auf Desktop, Tablet und Smartphone, ohne App. Sie binden ihn in Ihre Website ein oder betreiben ihn unter einer eigenen Projektdomain. Gehostet wird in Deutschland.",
  },
  {
    q: "Wer pflegt Status und Preise?",
    a: "Ihr Team, im Dashboard. Eine Änderung erscheint sofort auf Fassade, Etagenplan, Preisliste, Exposé und QR-Seite. Über Rollen legen Sie fest, wer was ändern darf.",
  },
  {
    q: "Können Interessenten die Ausstattung im 3D-Modell wählen?",
    a: "Ja, mit dem Living Configurator, einer optionalen Erweiterung. Interessenten wählen Möbel, Boden, Wandfarbe oder Küche, sehen jeden Aufpreis und senden die Konfiguration als Anfrage. Er braucht ein vorbereitetes 3D-Modell und wird pro Projekt eingeschaltet.",
  },
  {
    q: "Lässt sich ein Matterport-Rundgang einbinden?",
    a: "Ja. Link oder Modell-ID des Matterport-Rundgangs im Dashboard eintragen und der Wohnung zuordnen. Im Finder öffnet der Knopf 3D-Rundgang ihn an der Wohnung. Den Rundgang selbst erstellen Sie bei Matterport.",
  },
  {
    q: "Kann ich den Wohnungsfinder aus Claude oder ChatGPT bedienen?",
    a: "Ja, über den MCP-Zugriff. Sie verbinden Claude oder ChatGPT mit Ihrem Konto und lesen oder pflegen Projekte, Wohnungen und Anfragen. Es gelten Ihre Rollen, kritische Aktionen verlangen eine Bestätigung.",
  },
  {
    q: "Wie unterscheidet sich flatplan von beyonity?",
    a: "Beides sind Anbieter für digitalen Wohnungsvertrieb mit unterschiedlichem Zuschnitt. Einen sachlichen Vergleich mit Quelle und Stand finden Sie auf der Seite flatplan und beyonity im Vergleich.",
  },
  {
    q: "Wie wird abgerechnet?",
    a: "Einmalig für das Setup mit Modell, Renderings und Einrichtung, danach monatlich nach Zahl der Wohneinheiten und Ansichten, nicht nach Klicks oder Anfragen. Für ein Projekt mit 10 Wohnungen beginnt der Preis bei 6.500 €, Ihr Angebot kalkulieren wir nach der Demo individuell.",
  },
];

export default function Home() {
  const [featured, ...rest] = getAllPosts();

  return (
    <main>
      <JsonLd data={[softwareSchema, faqSchema(faq)]} />

      <StageHero
        id="hero-title"
        size="lg"
        eyebrow="Interaktiver Wohnungsfinder für den Neubau-Vorverkauf"
        title={
          <>
            Ihre Käufer wählen die Wohnung <span className="text-brand">direkt auf der <span className="mark-brush">Fassade</span>.</span>
          </>
        }
        lead={
          <p>
            Grundriss, Preis, 360°-Rundgang und ob sie noch frei ist: alles mit einem Klick auf das Rendering. Die Anfrage erreicht Sie mit der Wohnungsnummer, nicht als
            „Interesse am Projekt“.
          </p>
        }
        actions={
          <>
            <ButtonLink href="/demo">Demo anfragen</ButtonLink>
            <Link href="#live-demo" className={btnClass("secondary")}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-brand">
                <circle cx="12" cy="12" r="9" />
                <path d="m10 8.5 5 3.5-5 3.5v-7Z" />
              </svg>
              Live-Demo ansehen
            </Link>
          </>
        }
        scene="/images/finder-3d-fassade.webp"
        sceneAlt="3D-Ansicht eines Wohnprojekts im Wohnungsfinder, aus der Vogelperspektive"
        cards={[
          { title: "Wohnung anklicken", text: "Auf der Fassade, im Etagenplan oder über Filter.", icon: <IconFacade size={30} /> },
          { title: "Status live sehen", text: "Frei, reserviert, verkauft, ohne Rückfrage.", icon: <IconLayers size={30} /> },
          { title: "Anfrage mit WE-Nummer", text: "Sie wissen sofort, worum es geht.", icon: <IconLeads size={30} /> },
        ]}
        badge={
          <a href={site.demoUrl} target="_blank" rel="noopener noreferrer" className="stage-badge">
            <span aria-hidden="true" className="dot" />
            Live-Projekt
            <span aria-hidden="true" className="sep" />
            <strong>Demo öffnen</strong>
            <span aria-hidden="true" className="arrow-up">
              ↗
            </span>
            <span className="sr-only"> (öffnet in neuem Tab)</span>
          </a>
        }
      />
      <HeroStrip
        items={[
          { title: "Im Browser", text: "Ohne App, auf jedem Gerät.", icon: <IconGlobe size={24} /> },
          { title: "Hosting in Deutschland", text: "Messung ohne Cookie-Banner.", icon: <IconShield size={24} /> },
          { title: "Bilder inklusive", text: "Modelle und Renderings im Setup.", icon: <IconBuilding size={24} /> },
          { title: "Ein Datenstand", text: "Fassade, Exposé, Preisliste, QR.", icon: <IconChart size={24} /> },
        ]}
      />

      {/* Ausgangslage */}
      <div className="section tone-page">
        <div className="container">
          <section aria-labelledby="problem-title">
            <p className="eyebrow">Vorverkauf heute</p>
            <h2 id="problem-title" className="type-section">
              Verkauft wird, bevor es etwas zu sehen gibt.
            </h2>
            <p className="type-lead mt-s" style={{ marginTop: "1.25rem", maxWidth: "56rem" }}>
              Die Bank verlangt eine Vorverkaufsquote, Käufer wollen ihre Wohnung sehen. Beides fällt in eine Phase, in der das Haus nur auf dem Plan existiert.
            </p>
          </section>
          <div className="grid grid-3" style={{ marginTop: "2.5rem" }}>
            {problems.map((p) => (
              <IconCard key={p.title} icon={p.icon} title={p.title} text={p.text} />
            ))}
          </div>
          <p className="note-box" style={{ marginTop: "2rem" }}>
            Der Wohnungsfinder macht aus Plänen eine Ansicht, in der jede Wohnung ihren Platz, ihren Preis und ihren aktuellen Status hat.
          </p>
        </div>
      </div>

      {/* Live-Demo */}
      <Section id="live-demo" labelledBy="demo-title">
        <PanelHead
          id="demo-title"
          eyebrow="Live-Demo"
          title="Klicken Sie sich durch ein laufendes Projekt."
          aside={<p>Wohnung auf der Fassade wählen, Etagenansicht öffnen, Filter setzen. So sieht es für Ihre Käufer aus.</p>}
        />
        <div className="panel-body">
          <DemoFrame />
        </div>
      </Section>

      {/* App-Ansichten */}
      <Section labelledBy="app-title">
        <h2 id="app-title" className="type-section">
          Living Configurator und Dashboard.
        </h2>
        <p className="type-lead" style={{ marginTop: "1.25rem", maxWidth: "56rem" }}>
          Die Ansichten zeigen ein Beispielprojekt mit Demodaten.
        </p>
        <div style={{ marginTop: "2rem" }}>
          <AppShotGrid>
            <AppShot name="configurator-konfiguriert" alt="Living Configurator: 3D-Musterwohnung mit Ecksofa, Kücheninsel und Wandfarbe Salbei, daneben die Optionen mit Aufpreisen und der Gesamtpreis" />
            <AppShot name="dashboard" alt="Dashboard mit Projektübersicht: offene Anfragen, Aufgaben und zuletzt bearbeitete Wohnungen" />
          </AppShotGrid>
        </div>
      </Section>

      {/* Funktionen */}
      <Section tone="page" labelledBy="funktionen-title">
        <PanelHead
          id="funktionen-title"
          eyebrow="Was Käufer sehen"
          title="Alles, was Interessenten fragen, auf einer Ansicht."
          aside={<p>Der Finder ersetzt die PDF-Preisliste, das Exposé aus der Schublade und den Anruf mit der Frage, ob die Wohnung noch zu haben ist.</p>}
        />
        <div className="panel-body grid grid-4">
          {features.map((f) => (
            <ServiceCard key={f.title} {...f} />
          ))}
        </div>
        <div className="section-foot">
          <p>
            <strong>Für jedes Bauvorhaben ein eigener Finder:</strong> eingebettet in Ihre Website oder unter eigener Projektdomain.
          </p>
          <ButtonLink href="/features" variant="text">
            Alle Funktionen
          </ButtonLink>
        </div>
      </Section>

      {/* Alle Funktionen */}
      <Section labelledBy="uebersicht-title">
        <PanelHead
          id="uebersicht-title"
          eyebrow="Funktionsüberblick"
          title="Für Käufer, Vertrieb und Projektleitung."
          aside={<p>Jede Funktion hat eine eigene Seite mit Ablauf und ehrlichen Grenzen. Die ganze Liste steht unter Funktionen.</p>}
        />
        <div className="panel-body grid grid-3">
          {overview.map((g) => (
            <article key={g.title} className="card icon-card reveal">
              <h3 className="type-card" style={{ marginTop: 0 }}>
                {g.title}
              </h3>
              <ul className="stack" style={{ listStyle: "none", padding: 0, margin: "1rem 0 0" }}>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="section-foot">
          <p>
            <strong>Sie wollen es sehen?</strong> Die Demo zeigt Finder und Dashboard an einem laufenden Projekt.
          </p>
          <ButtonLink href="/demo?utm_source=website&utm_medium=startseite&utm_campaign=funktionsueberblick">Demo anfragen</ButtonLink>
        </div>
      </Section>

      {/* Anfragen */}
      <SplitImage
        id="anfragen-title"
        eyebrow="Was Ihr Vertrieb bekommt"
        title="Jede Anfrage weiß, um welche Wohnung es geht."
        image="/images/neubau-loggien.webp"
        imageAlt="Loggien eines Neubaus im warmen Abendlicht"
      >
        <p>Wer anfragt, hatte eine konkrete Wohnung offen. Genau diese Wohnungsnummer steht in der Anfrage, dazu die Merkliste des Interessenten.</p>
        <CheckList
          items={[
            "Exposé erst nach bestätigter E-Mail-Adresse (Double-Opt-in)",
            "Suchagent für alle, deren Wunschwohnung gerade vergeben ist",
            "Anfragen, Termine und Auswertung im Dashboard",
            "onOffice, Propstack oder Flowfact nur, wenn Sie es nutzen",
          ]}
        />
        <p>
          <Link href="/funktionen/lead-generierung" className="inline-link">
            Mehr zu Anfragen und Exposé-Gate
          </Link>
        </p>
      </SplitImage>

      {/* Ein Datenstand */}
      <Section labelledBy="stand-title">
        <p className="eyebrow">Ein Datenstand</p>
        <h2 id="stand-title" className="type-section">
          Einmal gepflegt, überall aktuell.
        </h2>
        <div className="split center" style={{ marginTop: "1.75rem" }}>
          <div>
            <p className="type-lead">
              Preis geändert, Wohnung reserviert: Sie setzen den Stand im Dashboard. Fassade, Etagenplan, Preisliste, Exposé, QR-Seite und der Export an die Portale ziehen
              sofort nach.
            </p>
            <div className="actions">
              <ButtonLink href="/funktionen/integrationen" variant="text">
                Dashboard und Schnittstellen
              </ButtonLink>
            </div>
          </div>
          <div className="card reveal" style={{ padding: "0.5rem 0.5rem 1rem" }}>
            <div className="table-wrap">
              <table className="unit-table">
                <caption className="sr-only">Beispiel einer Preisliste mit Live-Status</caption>
                <thead>
                  <tr>
                    <th scope="col">Einheit</th>
                    <th scope="col">Zimmer</th>
                    <th scope="col">Fläche</th>
                    <th scope="col">Kaufpreis</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {units.map((u) => (
                    <tr key={u.id}>
                      <td>{u.id}</td>
                      <td>{u.rooms}</td>
                      <td>{u.area}</td>
                      <td>{u.status === "verkauft" ? "–" : u.price}</td>
                      <td>
                        <span className="chip" data-status={u.status}>
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small text-body" style={{ padding: "0.75rem 1rem 0" }}>
              Beispieldaten. Im Finder kommt dieser Stand live aus dem Dashboard.
            </p>
          </div>
        </div>
      </Section>

      {/* Vergleich */}
      <Section labelledBy="vergleich-title">
        <PanelHead
          id="vergleich-title"
          eyebrow="Statt PDF und Portal-Inserat"
          title="Was der Wohnungsfinder besser macht als Preisliste und Inserat."
          aside={<p>Portale bringen Reichweite, PDF-Listen sind schnell verschickt. Beide zeigen aber nicht, welche Wohnung heute noch frei ist und wie sie liegt.</p>}
        />
        <div className="panel-body grid grid-3">
          <article className="card icon-card reveal">
            <h3 className="type-card" style={{ marginTop: 0 }}>PDF-Preisliste</h3>
            <p>Ein Stand zum Zeitpunkt des Versands. Nach der nächsten Reservierung kursieren mehrere Fassungen, Rückfragen sind die Folge.</p>
          </article>
          <article className="card icon-card reveal">
            <h3 className="type-card" style={{ marginTop: 0 }}>Portal-Inserat</h3>
            <p>Gute Reichweite für das Projekt, aber meist ohne Lage der einzelnen Wohnung im Haus. Anfragen kommen oft ohne Bezug zu einer Einheit.</p>
          </article>
          <article className="card icon-card reveal" style={{ borderColor: "var(--brand)" }}>
            <h3 className="type-card" style={{ marginTop: 0 }}>Interaktiver Wohnungsfinder</h3>
            <p>Jede Wohnung an ihrem Platz auf der Fassade, mit Live-Status, Grundriss und Preis. Portale verlinken auf den Finder, Anfragen tragen die Wohnungsnummer.</p>
          </article>
        </div>
        <div className="section-foot">
          <p>
            <strong>Portale bleiben wichtig:</strong> Per OpenImmo-Export gehen dieselben Daten an die Immobilienportale.
          </p>
          <ButtonLink href="/blog/pdf-preisliste-ersetzen" variant="text">
            Warum die PDF-Preisliste veraltet
          </ButtonLink>
        </div>
      </Section>

      {/* Projekttypen */}
      <Section tone="page" labelledBy="projekttypen-title">
        <PanelHead
          id="projekttypen-title"
          eyebrow="Projekttypen"
          title="Ein Wohnungsfinder für jede Art von Wohnungsneubau."
          aside={<p>Ob ein Haus mit wenigen Einheiten oder ein Quartier in Bauabschnitten: Jedes Bauvorhaben bekommt seinen eigenen Finder.</p>}
        />
        <div className="panel-body grid grid-3">
          <ServiceCard
            title="Mehrfamilienhaus"
            text="Eine Fassade, mehrere Etagen, klare Übersicht. Häufig der schnellste Weg zum laufenden Finder."
            image="/images/neubau-fassade-sued.webp"
            href="/branchen/bautraeger"
          />
          <ServiceCard
            title="Quartier und Bauabschnitte"
            text="Mehrere Häuser und Ansichten in einem Finder, Status und Preise an einer Stelle gepflegt."
            image="/images/quartier-luftbild.webp"
            href="/branchen/projektentwicklung"
          />
          <ServiceCard
            title="Reihen- und Doppelhäuser"
            text="Auch Häuser statt Wohnungen lassen sich als Einheiten auf der Ansicht auswählen."
            image="/images/neubau-abendlicht.webp"
            href="/use-cases/neubauvertrieb"
          />
        </div>
      </Section>

      <SplitImage
        id="musterwohnung-title"
        eyebrow="Ohne Musterwohnung"
        title="Besichtigen lassen, was noch nicht gebaut ist."
        image="/images/rundgang-tablet-wohnung.webp"
        imageAlt="Tablet mit 360°-Ansicht einer Wohnung in einem hellen Neubau"
        reverse
      >
        <p>
          Eine Musterwohnung entsteht meist erst mit dem Rohbau. Der Wohnungsfinder zeigt die Wohnung vorher: Lage auf der Fassade, Grundriss, 360°-Rundgang aus dem
          3D-Modell und die <Link href="/funktionen/sonnenstand" className="inline-link">Sonnenstand-Simulation</Link> für Licht und Schatten.
        </p>
        <CheckList items={["Rund um die Uhr im Browser besichtigen", "Termine direkt in der Wohnungsansicht buchen", "Im Verkaufsbüro auf dem Tablet zeigen"]} />
        <p>
          <Link href="/use-cases/virtuelle-besichtigung" className="inline-link">
            Mehr zum virtuellen Rundgang
          </Link>
        </p>
      </SplitImage>

      {/* Zielgruppen */}
      <Section tone="page" labelledBy="zielgruppen-title">
        <PanelHead
          id="zielgruppen-title"
          eyebrow="Für wen"
          title="Gebaut für alle, die Neubau vor der Fertigstellung verkaufen."
          aside={
            <ButtonLink href="/referenzen" variant="text">
              Referenzen ansehen
            </ButtonLink>
          }
        />
        <div className="panel-body stack-rows">
          <ThumbRow
            href="/branchen/bautraeger"
            image="/images/neubau-bauzaun.webp"
            title="Bauträger"
            sub="Vorverkaufsquote vor dem Baustart"
            text="Den Verkauf starten, sobald die Pläne stehen. Mit einer Ansicht, die Käufer und Bank verstehen."
          />
          <ThumbRow
            href="/branchen/projektentwicklung"
            image="/images/neubau-abendlicht.webp"
            title="Projektentwicklung"
            sub="Quartiere, Häuser, Bauabschnitte"
            text="Mehrere Häuser und Ansichten in einem Finder, Status und Preise an einer Stelle gepflegt."
          />
          <ThumbRow
            href="/branchen/immobilienmakler"
            image="/images/verkaufsgespraech-tablet.webp"
            title="Makler"
            sub="Neubaumandate gewinnen und führen"
            text="Bauträgern im Pitch eine fertige Projektansicht zeigen statt eines Vertriebskonzepts auf Papier."
          />
        </div>
      </Section>

      {/* Ablauf */}
      <Section labelledBy="ablauf-title">
        <PanelHead
          id="ablauf-title"
          eyebrow="Ablauf"
          title="So entsteht Ihr Wohnungsfinder."
          aside={<p>Sie liefern Pläne und Wohnungsliste. Bilder, Modell und Einrichtung übernehmen wir. Die Dauer hängt von der Zahl der Einheiten und Ansichten ab.</p>}
        />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail steps={steps} />
        </div>
        <div className="actions" style={{ marginTop: "2.5rem" }}>
          <ButtonLink href="/use-cases/neubauvertrieb" variant="text">
            Den Ablauf im Detail
          </ButtonLink>
        </div>
      </Section>

      <BrandCard
        id="setup-title"
        eyebrow="Aus einer Hand"
        title="Bilder und Software kommen vom selben Team."
        items={[
          "3D-Modell und Renderings der Fassade",
          "Grundrisse, wenn sie fehlen",
          "360°-Panoramen aus dem Modell",
          "Einrichtung, Hosting und Updates",
        ]}
      >
        Die Immowoo Group in Grünwald erstellt Modelle und Renderings und entwickelt den Wohnungsfinder selbst. Sie brauchen keine zweite Agentur für die Bilder.
      </BrandCard>

      {/* Blog */}
      {featured ? (
      <Section labelledBy="blog-title">
        <PanelHead
          id="blog-title"
          eyebrow="Aus der Praxis"
          title="Wissen für den Neubauvertrieb."
          aside={
            <ButtonLink href="/blog" variant="text">
              Alle Artikel
            </ButtonLink>
          }
        />
        <div className="panel-body">
          <Link href={`/blog/${featured.slug}`} className="post-featured reveal">
            {postImage(featured) ? (
              <div className="media">
                <Image src={postImage(featured)!} alt={featured.imageAlt} fill sizes="(min-width:1024px) 55vw, 100vw" />
              </div>
            ) : null}
            <div className="body">
              <p className="post-meta">
                {featured.category} · {formatDate(featured.date)}
              </p>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <span className="go">
                Artikel lesen <span aria-hidden="true" className="arrow-nudge">→</span>
              </span>
            </div>
          </Link>
          <div className="grid grid-3" style={{ marginTop: "1.25rem" }}>
            {rest.slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="card post-card reveal">
                {postImage(post) ? (
                  <div className="media">
                    <Image src={postImage(post)!} alt={post.imageAlt} fill sizes="(min-width:1024px) 24rem, 100vw" />
                  </div>
                ) : null}
                <div className="body">
                  <p className="post-meta">
                    {post.category} · {formatDate(post.date)}
                  </p>
                  <h3>{post.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>
      ) : null}

      {/* FAQ */}
      <Section tone="page" labelledBy="faq-title">
        <div>
          <p className="eyebrow">Häufige Fragen</p>
          <h2 id="faq-title" className="type-section">
            Fragen zum Wohnungsfinder.
          </h2>
          <p className="text-body" style={{ margin: "1rem 0 2rem", lineHeight: 1.7, maxWidth: "56rem" }}>
            Mehr zu Technik, Datenschutz und Ablauf finden Sie in den{" "}
            <Link href="/faq" className="inline-link">
              ausführlichen FAQ
            </Link>
            , Schritt für Schritt in den{" "}
            <Link href="/anleitungen" className="inline-link">
              Anleitungen
            </Link>
            . Einen Überblick über Funktionen und Auswahlkriterien gibt der Ratgeber{" "}
            <Link href="/blog/interaktiver-wohnungsfinder-was-ist-das" className="inline-link">
              Was ist ein interaktiver Wohnungsfinder?
            </Link>
          </p>
          <Faq items={faq} />
        </div>
        <div style={{ marginTop: "2.5rem" }}>
          <UnterlagenTeaser />
        </div>
      </Section>

      <CtaSection />
    </main>
  );
}
