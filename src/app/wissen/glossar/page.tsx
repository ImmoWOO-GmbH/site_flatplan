import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { PageHead } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { getPost } from "@/lib/posts";

/** Linktext aus dem Artikeltitel (Teil vor dem Doppelpunkt), damit der Anker das Thema nennt. */
function articleLabel(href: string): string {
  const title = getPost(href.replace(/^\/blog\//, ""))?.title ?? "";
  return title.split(":")[0].trim() || title;
}

export const metadata: Metadata = pageMetadata({
  title: "Glossar Neubauvertrieb: Begriffe erklärt",
  description:
    "Vorverkaufsquote, MaBV, WE-Nummer, OpenImmo, Double-Opt-in und mehr: die wichtigsten Begriffe im Neubauvertrieb kurz erklärt.",
  path: "/wissen/glossar",
});

type Term = { term: string; def: string; more?: string };
type Group = { letter: string; terms: Term[] };

const groups: Group[] = [
  {
    letter: "0–9",
    terms: [
      {
        term: "360°-Rundgang",
        def: "Begehbares Panorama einer Wohnung im Browser: Besucher stehen an einem Standpunkt und wechseln von Raum zu Raum. Im Neubau entsteht der Rundgang aus dem 3D-Modell, weil es die Räume noch nicht gibt.",
        more: "/blog/virtueller-rundgang-neubau",
      },
    ],
  },
  {
    letter: "A",
    terms: [
      {
        term: "Abnahme",
        def: "Förmliche Billigung der fertigen Bauleistung durch den Erwerber. Beim Bauträgerkauf wird zwischen der Abnahme des Sondereigentums und des Gemeinschaftseigentums unterschieden. Mit der Abnahme beginnen in der Regel die Gewährleistungsfristen. Keine Rechtsberatung.",
      },
      {
        term: "Apartment Selector",
        def: "Englische Bezeichnung für einen interaktiven Wohnungsfinder: Wohnungen werden über eine Gebäudeansicht ausgewählt statt über eine Liste.",
        more: "/blog/interaktiver-wohnungsfinder-was-ist-das",
      },
      {
        term: "Aufteilerprojekt",
        def: "Bestandsgebäude, das in Eigentumswohnungen aufgeteilt und wohnungsweise verkauft wird. Die Vertriebsarbeit ähnelt dem Neubau: Wohnungsliste, Status, Exposé und Anfrage je Einheit.",
      },
    ],
  },
  {
    letter: "B",
    terms: [
      {
        term: "Baubeschreibung",
        def: "Beschreibung der geschuldeten Bauleistung: Konstruktion, Materialien, Haustechnik und Ausstattung. Beim Bauträgervertrag ist sie Vertragsbestandteil und für Käufer eine der wichtigsten Unterlagen.",
        more: "/blog/baubeschreibung-verstaendlich",
      },
      {
        term: "Bauträgerfinanzierung",
        def: "Finanzierung eines Bauvorhabens durch eine Bank auf Seiten des Bauträgers. Banken verlangen dafür häufig Eigenkapital und einen Nachweis über bereits verkaufte oder reservierte Wohnungen.",
        more: "/blog/bautraegerfinanzierung-grundlagen",
      },
    ],
  },
  {
    letter: "C",
    terms: [
      {
        term: "CGI",
        def: "Computer Generated Imagery: am Computer erzeugte Bilder. Im Immobilienvertrieb meist Außen- und Innenansichten eines Gebäudes, das noch nicht gebaut ist.",
        more: "/blog/3d-visualisierung-neubau-kosten",
      },
      {
        term: "CRM",
        def: "Customer-Relationship-Management-System zur Verwaltung von Kontakten, Anfragen und Vertriebsschritten. Im Immobilienvertrieb verbreitet sind etwa onOffice, Propstack und Flowfact. Beim Wohnungsfinder ist die Anbindung optional.",
        more: "/blog/crm-integration-neubauvertrieb",
      },
    ],
  },
  {
    letter: "D",
    terms: [
      {
        term: "Dashboard",
        def: "Die Verwaltung zum Wohnungsfinder: Wohnungen, Status, Preise und Inhalte pflegen, Anfragen bearbeiten, Auswertungen ansehen. Mit Rollen, Änderungsprotokoll und Zwei-Faktor-Anmeldung.",
      },
      {
        term: "Double-Opt-in",
        def: "Zweistufige Bestätigung: Nach dem Absenden eines Formulars bestätigt die Person ihre E-Mail-Adresse über einen Link. Gilt als üblicher Weg, eine Einwilligung nachzuweisen, und hält Tippfehler aus dem Verteiler.",
        more: "/blog/double-opt-in-expose",
      },
      {
        term: "DSGVO",
        def: "Datenschutz-Grundverordnung der EU. Regelt, wie personenbezogene Daten erhoben, verarbeitet und gelöscht werden, im Vertrieb etwa bei Anfrageformularen, Exposé-Versand und Webanalyse. Keine Rechtsberatung.",
        more: "/blog/dsgvo-immobilienmarketing",
      },
    ],
  },
  {
    letter: "E",
    terms: [
      {
        term: "Etagenplan",
        def: "Grundriss eines ganzen Geschosses mit allen Wohnungen. Online dient er der Orientierung: Lage der Wohnung im Haus, Nachbarn, Treppenhaus, Himmelsrichtung.",
        more: "/blog/etagenplan-online-darstellen",
      },
      {
        term: "Exposé",
        def: "Verkaufsunterlage zu einer Immobilie mit Beschreibung, Grundriss, Bildern, Flächen und Preis. Im Neubau oft je Wohnung als PDF.",
        more: "/blog/expose-neubau-erstellen",
      },
      {
        term: "Exposé-Gate",
        def: "Das Exposé gibt es erst nach Angabe und Bestätigung der E-Mail-Adresse. Aus einem anonymen Download wird so eine Anfrage mit Wohnungsnummer.",
        more: "/blog/double-opt-in-expose",
      },
    ],
  },
  {
    letter: "G",
    terms: [
      {
        term: "Gemeinschaftseigentum",
        def: "Teile einer Wohnungseigentumsanlage, die allen Eigentümern gemeinsam gehören, etwa Grundstück, tragende Bauteile, Dach und Treppenhaus. Abgrenzung zum Sondereigentum regelt die Teilungserklärung.",
      },
    ],
  },
  {
    letter: "H",
    terms: [
      {
        term: "Hosting in Deutschland",
        def: "Betrieb von Servern und Datenhaltung in Rechenzentren in Deutschland. Im Immobilienvertrieb oft ein Kriterium, weil Anfragen personenbezogene Daten enthalten. Der Wohnungsfinder wird in Deutschland gehostet.",
        more: "/blog/hosting-deutschland-immobilien-software",
      },
    ],
  },
  {
    letter: "I",
    terms: [
      {
        term: "Isochrone",
        def: "Linie gleicher Erreichbarkeit auf einer Karte, etwa alles, was in zehn Gehminuten erreichbar ist. Konkreter als allgemeine Lagebeschreibungen.",
      },
    ],
  },
  {
    letter: "K",
    terms: [
      {
        term: "Kapitalanleger",
        def: "Käufer, die eine Wohnung vermieten statt selbst nutzen. Sie achten vor allem auf Mietpotenzial, Lage, Nebenkosten und steuerliche Aspekte.",
        more: "/blog/kapitalanleger-neubau-ansprechen",
      },
      {
        term: "KfW-Effizienzhaus",
        def: "Bezeichnung der staatlichen Förderbank KfW für energetische Standards von Gebäuden. Welche Stufen und Förderprogramme gelten, ändert sich; maßgeblich sind die aktuellen Bedingungen der KfW.",
      },
    ],
  },
  {
    letter: "L",
    terms: [
      {
        term: "Lead-Bewertung",
        def: "Einordnung von Anfragen nach Abschlusswahrscheinlichkeit, häufig in Klassen wie A, B und C. Hilft dem Vertrieb, die Reihenfolge der Rückmeldungen festzulegen.",
        more: "/blog/lead-qualitaet-verdoppeln",
      },
    ],
  },
  {
    letter: "M",
    terms: [
      {
        term: "MaBV",
        def: "Makler- und Bauträgerverordnung. Regelt unter anderem, dass ein Bauträger Zahlungen des Käufers nur nach Baufortschritt in Raten entgegennehmen darf (§ 3 Abs. 2 MaBV). Keine Rechtsberatung.",
        more: "/blog/mabv-ratenplan-erklaert",
      },
      {
        term: "MCP",
        def: "Model Context Protocol: offener Standard, über den KI-Assistenten auf Daten und Funktionen anderer Systeme zugreifen können.",
        more: "/blog/ki-immobilienvertrieb-mcp",
      },
      {
        term: "Merkliste",
        def: "Auswahl von Wohnungen, die ein Interessent vergleichen möchte. Die gemerkten Wohnungen kommen mit der Anfrage beim Vertrieb an.",
      },
    ],
  },
  {
    letter: "N",
    terms: [
      {
        term: "Notartermin",
        def: "Beurkundung des Kaufvertrags beim Notar. Beim Bauträgervertrag erhalten Verbraucher den Vertragsentwurf in der Regel mindestens zwei Wochen vorher. Keine Rechtsberatung.",
        more: "/blog/bautraegervertrag-ablauf-notar",
      },
    ],
  },
  {
    letter: "O",
    terms: [
      {
        term: "OpenImmo",
        def: "XML-basierter Standard für den Austausch von Immobiliendaten zwischen Software und Portalen. Der Wohnungsfinder exportiert die Wohnungen im OpenImmo-Format.",
        more: "/blog/openimmo-schnittstelle-erklaert",
      },
    ],
  },
  {
    letter: "P",
    terms: [
      {
        term: "Polygon-Hotspot",
        def: "Klickbare Fläche, die eine Wohnung auf einem Rendering oder einer Fassade markiert. Die Farbe zeigt den Status frei, reserviert oder verkauft.",
      },
      {
        term: "PWA",
        def: "Progressive Web App: eine Website, die sich wie eine App auf dem Startbildschirm ablegen lässt, ohne App-Store.",
      },
    ],
  },
  {
    letter: "Q",
    terms: [
      {
        term: "QR-Code",
        def: "Zweidimensionaler Code, der per Smartphone-Kamera eine Adresse öffnet. Im Neubau etwa auf Bauzaun, Flyer oder Anzeige, je Projekt oder je Wohnung.",
        more: "/blog/digitaler-bauzaun-qr-marketing",
      },
    ],
  },
  {
    letter: "R",
    terms: [
      {
        term: "Ratenplan",
        def: "Zahlungsplan beim Bauträgerkauf: Der Kaufpreis wird in Raten nach Baufortschritt fällig, etwa nach Beginn der Erdarbeiten, Rohbau oder Bezugsfertigkeit. Die zulässigen Raten ergeben sich aus der MaBV.",
        more: "/blog/mabv-ratenplan-erklaert",
      },
      {
        term: "Rendering",
        def: "Fotorealistisches Bild, das aus einem 3D-Modell berechnet wird. Zeigt Gebäude, Wohnungen und Ausblicke, bevor gebaut ist.",
        more: "/blog/3d-visualisierung-neubau-kosten",
      },
      {
        term: "Reservierung",
        def: "Vorläufige Zusage einer Wohnung an einen Interessenten bis zum Notartermin. Im Wohnungsfinder wechselt der Status der Wohnung auf reserviert.",
        more: "/blog/reservierung-neubauwohnung-ablauf",
      },
      {
        term: "Reservierungsvereinbarung",
        def: "Schriftliche Abrede über eine Reservierung, oft mit Frist und gegebenenfalls Gebühr. Ob und welche Bindung sie entfaltet, hängt von Inhalt und Form ab; Grundstückskaufverträge bedürfen der notariellen Beurkundung. Keine Rechtsberatung.",
        more: "/blog/reservierung-neubauwohnung-ablauf",
      },
      {
        term: "REST-API",
        def: "Programmierschnittstelle, über die andere Systeme Daten per HTTP abrufen. Die REST-API des Wohnungsfinders ist lesend, etwa für Wohnungen und Status.",
        more: "/blog/crm-integration-neubauvertrieb",
      },
      {
        term: "Restvermarktung",
        def: "Verkauf der letzten Wohnungen eines Projekts, oft solche mit schwierigerer Lage im Haus oder höherem Preis. Erfordert meist gezieltere Ansprache als der Vertriebsstart.",
        more: "/blog/neubau-restvermarktung",
      },
    ],
  },
  {
    letter: "S",
    terms: [
      {
        term: "Sondereigentum",
        def: "Das Alleineigentum an einer bestimmten Wohnung (oder an nicht zu Wohnzwecken dienenden Räumen) innerhalb einer Wohnungseigentumsanlage, verbunden mit einem Miteigentumsanteil am Gemeinschaftseigentum.",
      },
      {
        term: "Sonnenstand-Simulation",
        def: "Darstellung von Licht und Schatten auf Gebäude und Wohnung zu wählbarer Tages- und Jahreszeit. Beantwortet die Frage nach Besonnung, solange das Haus nicht steht.",
        more: "/blog/sonnenstand-simulation-wohnung",
      },
      {
        term: "Suchagent",
        def: "Gespeicherte Suche: Interessenten hinterlegen Kriterien wie Zimmerzahl oder Budget und werden benachrichtigt, wenn eine passende Wohnung frei wird. Ergänzt durch den Preis-Alarm.",
        more: "/blog/suchagent-neubau-nachruecker",
      },
    ],
  },
  {
    letter: "T",
    terms: [
      {
        term: "Teilungserklärung",
        def: "Erklärung des Eigentümers gegenüber dem Grundbuchamt, mit der ein Grundstück in Wohnungseigentum aufgeteilt wird. Legt Sondereigentum, Gemeinschaftseigentum und Miteigentumsanteile fest, meist mit Aufteilungsplan.",
      },
    ],
  },
  {
    letter: "U",
    terms: [
      {
        term: "UTM",
        def: "Parameter am Link (utm_source, utm_medium, utm_campaign), die die Herkunft eines Besuchs kennzeichnen. So lässt sich auswerten, ob eine Anfrage vom Bauzaun, aus einer Anzeige oder aus dem Newsletter kam.",
        more: "/blog/neubau-kampagnen-utm-tracking",
      },
    ],
  },
  {
    letter: "V",
    terms: [
      {
        term: "Vorverkaufsquote",
        def: "Anteil der Wohnungen, der vor Baubeginn verkauft oder verbindlich reserviert ist. Banken machen eine bestimmte Quote häufig zur Bedingung für die Bauträgerfinanzierung; die Höhe ist je Bank und Projekt verschieden.",
        more: "/blog/vorverkaufsquote-steigern",
      },
    ],
  },
  {
    letter: "W",
    terms: [
      {
        term: "Warteliste",
        def: "Liste von Interessenten vor dem Vertriebsstart, oft mit Countdown-Seite und Double-Opt-in. Am Starttag liegt eine bestätigte Interessentenliste vor.",
        more: "/blog/warteliste-launch-strategie",
      },
      {
        term: "WE-Nummer",
        def: "Nummer der Wohneinheit (WE), mit der eine Wohnung in Plänen, Preisliste, Teilungserklärung und Vertrag eindeutig bezeichnet wird. Anfragen im Wohnungsfinder tragen diese Nummer.",
        more: "/blog/lead-qualitaet-verdoppeln",
      },
      {
        term: "Webhook",
        def: "Automatische Nachricht per HTTP an eine hinterlegte Adresse, sobald ein Ereignis eintritt, etwa eine neue Anfrage. Damit lassen sich eigene Systeme anbinden.",
        more: "/blog/crm-integration-neubauvertrieb",
      },
      {
        term: "Wohnflächenverordnung",
        def: "Verordnung zur Berechnung der Wohnfläche (WoFlV). Regelt etwa, wie Flächen unter Dachschrägen oder Balkone und Loggien angerechnet werden. Im Neubauvertrieb ist zu klären, nach welcher Methode die angegebenen Flächen berechnet sind.",
      },
      {
        term: "Wohnungsfinder",
        def: "Interaktive Ansicht eines Bauvorhabens, in der Interessenten Wohnungen auf Fassade, 3D-Modell oder Etagenplan auswählen und Status, Grundriss und Preis sehen. Auch Flatfinder oder Apartment Selector genannt.",
        more: "/blog/interaktiver-wohnungsfinder-was-ist-das",
      },
      {
        term: "Wohnungsmix",
        def: "Verteilung der Wohnungsgrößen und -typen in einem Projekt, etwa Anteil von 2-, 3- und 4-Zimmer-Wohnungen. Wird in der Projektentwicklung früh festgelegt und prägt die spätere Vermarktung.",
        more: "/blog/projektentwicklung-vertriebsplanung",
      },
    ],
  },
];

const definedTermSet = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Glossar Neubauvertrieb",
  url: `${site.url}/wissen/glossar`,
  hasDefinedTerm: groups.flatMap((g) =>
    g.terms.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      description: t.def,
      inDefinedTermSet: `${site.url}/wissen/glossar`,
    })),
  ),
};

export default function GlossarPage() {
  return (
    <main>
      <JsonLd
        data={[
          definedTermSet,
          breadcrumbs([
            { name: "Start", path: "/" },
            { name: "Glossar", path: "/wissen/glossar" },
          ]),
        ]}
      />

      <PageHead
        crumbs={[{ name: "Start", href: "/" }, { name: "Glossar" }]}
        title="Glossar Neubauvertrieb: Begriffe aus dem Vorverkauf."
        lead="Von Vorverkaufsquote über MaBV und WE-Nummer bis OpenImmo: die Fachbegriffe, die im Neubauvertrieb und rund um den Wohnungsfinder fallen, kurz erklärt. Rechtliche Begriffe sind allgemein beschrieben und ersetzen keine Rechtsberatung."
      >
        <nav aria-label="Buchstaben" className="filter-row" style={{ marginTop: "2rem" }}>
          {groups.map((g) => (
            <a key={g.letter} href={`#${g.letter}`} className="filter-chip">
              {g.letter}
            </a>
          ))}
        </nav>
      </PageHead>

      <section className="section" style={{ borderTop: 0, paddingTop: "2.5rem" }}>
        <div className="container">
          {groups.map((group, i) => (
            <div key={group.letter} id={group.letter} className="split split-4-8" style={{ marginTop: i ? "3rem" : 0 }}>
              <h2 className="type-section">{group.letter}</h2>
              <dl className="glossary">
                {group.terms.map((t) => (
                  <div key={t.term}>
                    <dt>{t.term}</dt>
                    <dd>
                      {t.def}
                      {t.more ? (
                        <>
                          {" "}
                          Im Artikel{" "}
                          <Link href={t.more} className="inline-link">
                            {articleLabel(t.more)}
                          </Link>
                        </>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <p className="note-box" style={{ marginTop: "4rem" }}>
            Weiter mit den <Link href="/faq" className="inline-link">häufigen Fragen</Link>, der{" "}
            <Link href="/features" className="inline-link">Funktionsübersicht</Link> oder dem{" "}
            <Link href="/blog" className="inline-link">Blog</Link>.
          </p>
        </div>
      </section>

      <PassendDazu path="/wissen/glossar" />
      <CtaSection />
    </main>
  );
}
