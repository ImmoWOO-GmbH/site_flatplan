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
import { UseCase } from "@/components/site/UseCase";
import {
  IconBuilding,
  IconChart,
  IconClock,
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
      "Käufer wählen die Wohnung auf der Fassade. Ihr Vertrieb sieht Vorverkaufsquote, Anfragen mit Wohnungsnummer und passende Nachrücker.",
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
    text: "Ausstattung im 3D-Modell oder Raum für Raum wählen, Mehrpreis sofort, Auswahl als Anfrage.",
    image: "/images/neubau-kueche.webp",
    href: "/funktionen/living-configurator",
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
    q: "Sehen wir, wie weit der Vorverkauf ist?",
    a: "Ja. Der Vertriebsstand zeigt Verkaufsvolumen und Vorverkaufsquote je Projekt, auf Wunsch mit Zielwert, zum Drucken oder als CSV. Zur Quote zählt nur, was als verkauft gepflegt ist, Reservierungen nicht.",
  },
  {
    q: "Was passiert, wenn eine Reservierung platzt?",
    a: "Die Wohnung geht zurück auf frei. In der Wohnung sehen Sie, wer sie angefragt hat und wer laut Fragebogen zu Preis und Zimmerzahl passt. Interessenten mit passendem Suchagenten werden benachrichtigt.",
  },
  {
    q: "Können Interessenten die Ausstattung wählen?",
    a: "Ja, mit dem Living Configurator, einer optionalen Erweiterung: im 3D-Modell oder ohne Modell Raum für Raum. Interessenten sehen die Mehrpreise und senden ihre Auswahl unverbindlich als Anfrage.",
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
            Grundriss, Preis, 360°-Rundgang und ob sie noch frei ist: alles mit einem Klick auf das Rendering. Ihr Vertrieb bekommt Anfragen mit Wohnungsnummer
            und sieht, wie weit der Vorverkauf ist.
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

      {/* Neue Funktionen im Vertriebsalltag */}
      <Section id="vertrieb" tone="page" labelledBy="vertrieb-title">
        <p className="eyebrow">Neu im Dashboard</p>
        <h2 id="vertrieb-title" className="type-section">
          Drei Fragen, die Ihr Vertrieb jede Woche hat.
        </h2>
        <p className="type-lead" style={{ marginTop: "1.25rem", maxWidth: "56rem" }}>
          Die Ansichten stammen aus der Anwendung und zeigen ein Beispielprojekt mit erfundenen Daten.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "4rem", marginTop: "2.5rem" }}>
          <UseCase
            title="„Wie weit sind wir?“ Die Bank fragt, die Quote steht da."
            href="/funktionen/vertriebsstand"
            linkText="Vertriebsstand und Vorverkaufsquote"
            shot="vertriebsstand"
            alt="Vertriebsstand: 46,6 Prozent des Volumens verkauft, 2 Wohnungen reserviert, 4 offen, bis zum Ziel fehlen 767.400 Euro"
          >
            <p>
              Verkauft, reserviert, offen und was bis zum Ziel fehlt: als PDF für den Termin, als CSV zum Weiterrechnen, auf Wunsch jede Woche per Mail.
            </p>
          </UseCase>
          <UseCase
            title="„Die Reservierung ist geplatzt.“ Wen rufen wir an?"
            href="/funktionen/lead-generierung#nachruecker"
            linkText="Passende Interessenten je Wohnung"
            shot="interessenten"
            alt="Interessentenliste zur Wohnung WE03: eine Anfrage zu genau dieser Wohnung und zwei passende Personen laut Fragebogen"
          >
            <p>
              In der Wohnung steht, wer sie angefragt hat und wer laut Fragebogen zu Preis und Zimmerzahl passt. Fehlt eine Werbe-Einwilligung, sehen Sie das.
              Verschickt wird nichts von selbst.
            </p>
          </UseCase>
          <UseCase
            title="„Welche Böden kann ich wählen?“ Auch ohne 3D-Modell."
            href="/funktionen/living-configurator#ohne-3d"
            linkText="Ausstattungswahl im Living Configurator"
            shot="ausstattungswahl"
            alt="Ausstattungswahl für eine Wohnung: Bodenbelag und Innentüren mit Mehrpreisen, Schritte je Raum"
          >
            <p>
              Interessenten gehen Raum für Raum durch Ihre Bemusterungsliste, sehen jeden Mehrpreis und senden die Auswahl als Anfrage. Teil des Living
              Configurator, einer optionalen Erweiterung.
            </p>
          </UseCase>
        </div>
        <div className="grid grid-2" style={{ marginTop: "4rem" }}>
          <IconCard icon={<IconLeads size={20} />} title="Anrufen statt Formular suchen">
            <p>
              Wer eine Wohnung ansieht, findet den Ansprechpartner von Wohnung oder Haus mit den Knöpfen „Anrufen“ und „E-Mail“. Dazu die Angaben zum
              Energieausweis mit Art und Ausstellungsdatum.
            </p>
          </IconCard>
          <IconCard icon={<IconClock size={20} />} title="Online gehen, wenn alles steht">
            <p>
              Die Launch-Checkliste zeigt, was noch fehlt. Ihr Verwalter veröffentlicht das Projekt dort selbst, auf Wunsch erst nach Freigabe durch eine
              zweite Person.
            </p>
          </IconCard>
        </div>
        <div className="actions" style={{ marginTop: "2.5rem" }}>
          <ButtonLink href="/demo?utm_source=website&utm_medium=startseite&utm_campaign=vertrieb">Demo anfragen</ButtonLink>
        </div>
      </Section>

      {/* Funktionen */}
      <Section labelledBy="funktionen-title">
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
            <p className="text-body" style={{ marginTop: "1rem" }}>
              So kursiert keine{" "}
              <Link href="/blog/pdf-preisliste-ersetzen" className="inline-link">
                alte PDF-Preisliste
              </Link>
              , und der{" "}
              <Link href="/funktionen/live-status" className="inline-link">
                Reservierungsstatus
              </Link>{" "}
              stimmt auch für Vertriebspartner.
            </p>
            <div className="actions">
              <ButtonLink href="/funktionen/integrationen" variant="text">
                Dashboard und Schnittstellen
              </ButtonLink>
            </div>
          </div>
          <div className="card reveal" style={{ padding: "0.5rem 0.5rem 1rem" }}>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Beispiel-Preisliste">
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
          <p className="text-body" style={{ marginTop: "1.75rem", lineHeight: 1.8, maxWidth: "62rem" }}>
            Oft gelesen:{" "}
            <Link href="/blog/3d-grundriss-erstellen" className="inline-link">3D-Grundriss erstellen lassen</Link>,{" "}
            <Link href="/blog/grundriss-visualisierung-neubau" className="inline-link">Grundriss visualisieren</Link>,{" "}
            <Link href="/integrationen/openimmo" className="inline-link">OpenImmo-Schnittstelle</Link>,{" "}
            <Link href="/blog/virtuelle-wohnungsbesichtigung-erstellen" className="inline-link">virtuelle Wohnungsbesichtigung erstellen</Link>,{" "}
            <Link href="/blog/virtuelle-musterwohnung" className="inline-link">Musterwohnung für Bauträger</Link>,{" "}
            <Link href="/blog/expose-neubau-erstellen" className="inline-link">Exposé Neubau</Link>,{" "}
            <Link href="/blog/neubau-vermarkten-leitfaden" className="inline-link">Neubauprojekt vermarkten</Link> und{" "}
            <Link href="/blog/bautraegerfinanzierung-grundlagen" className="inline-link">Bauträgerfinanzierung</Link>.
          </p>
          <p className="text-body" style={{ marginTop: "0.75rem" }}>
            Kostenlose Werkzeuge:{" "}
            <Link href="/mabv-ratenplan-rechner" className="inline-link">MaBV-Ratenplan-Rechner</Link>,{" "}
            <Link href="/openimmo-xml-pruefen" className="inline-link">OpenImmo-XML prüfen</Link>,{" "}
            <Link href="/sonnenstunden-rechner" className="inline-link">Sonnenstunden berechnen</Link>,{" "}
            <Link href="/vorlagen/preisliste-neubau" className="inline-link">Preisliste Neubau als Excel-Vorlage</Link>,{" "}
            <Link href="/vorlagen/baubeschreibung-muster" className="inline-link">Baubeschreibung Muster</Link> und{" "}
            <Link href="/werkzeuge" className="inline-link">alle Rechner und Vorlagen</Link>.
          </p>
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
