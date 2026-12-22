import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { PageHead } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { Faq as FaqList } from "@/components/site/Faq";

export const metadata: Metadata = pageMetadata({
  title: "Häufige Fragen zum Wohnungsfinder",
  description:
    "Antworten zu Einbindung, Datenpflege, CRM-Anbindung, Datenschutz, Hosting, Kosten und Ablauf des Wohnungsfinders für den Neubau-Vorverkauf.",
  path: "/faq",
});

type Faq = { q: string; a: string };
type FaqGroup = { title: string; items: Faq[] };

const groups: FaqGroup[] = [
  {
    title: "Grundlagen",
    items: [
      {
        q: "Was ist der Wohnungsfinder?",
        a: "Die interaktive Ansicht für Ihr Bauvorhaben: Wohnungen auf der Fassade oder im 3D-Modell anklicken, Etagenplan, Grundriss, 360°-Rundgang, Preis und Live-Status frei, reserviert oder verkauft für jede Wohneinheit. Dazu gehört das Dashboard, in dem Sie Wohnungen, Inhalte und Anfragen verwalten. Jedes Projekt hat seinen eigenen Finder.",
      },
      {
        q: "Was kann die Ansicht zeigen?",
        a: "Fassade oder 3D-Ansicht mit anklickbaren Wohnungen, Etagenplan, Grundriss, 360°-Rundgang, Sonnenstand-Simulation sowie Filter und Merkliste. Welche Bausteine Sie einsetzen, hängt vom vorhandenen Material und vom Projekt ab.",
      },
      {
        q: "Worin unterscheidet sich der Finder von einem Portal-Inserat oder einer PDF-Preisliste?",
        a: "Ein Inserat zeigt meist das Projekt als Ganzes, eine PDF-Preisliste ist mit dem ersten Verkauf veraltet. Im Finder ändern Sie den Status einer Wohnung einmal im Dashboard, und die Ansicht ist sofort aktuell. Anfragen kommen mit der Wohnungsnummer statt als allgemeines Interesse am Projekt.",
      },
      {
        q: "Brauche ich ein 3D-Modell?",
        a: "Nein, aber es hilft. Ist noch kein Modell vorhanden, erstellt die Immowoo Group 3D-Modelle und Renderings. Vorhandenes Material wie Pläne, CAD-Daten oder Renderings bereiten wir auf.",
      },
    ],
  },
  {
    title: "Einbindung und Nutzung",
    items: [
      {
        q: "Wie binde ich den Finder in meine Website ein?",
        a: "Per iframe in Ihre bestehende Projektseite oder unter einer eigenen Domain bzw. Subdomain, etwa wohnungen.ihr-projekt.de. In beiden Fällen ist es derselbe Finder mit demselben Datenstand.",
      },
      {
        q: "Brauchen Besucher eine App?",
        a: "Nein. Der Finder läuft im Browser auf Desktop, Tablet und Smartphone. Ein Link oder ein QR-Code genügt.",
      },
      {
        q: "Funktioniert der Finder auf dem Smartphone?",
        a: "Ja. Viele Interessenten kommen mobil, etwa über den QR-Code am Bauzaun. Ansicht, Filter, Grundriss und Anfrageformular sind für kleine Bildschirme ausgelegt. Wie sich Ihr Projekt mobil anfühlt, prüfen Sie am besten direkt in der Live-Demo.",
      },
      {
        q: "Kann ich den Finder im Verkaufsbüro nutzen?",
        a: "Ja. Auf einem Tablet oder großen Bildschirm im Verkaufsbüro zeigt der Finder denselben aktuellen Status wie online. So arbeiten Beratung vor Ort und Website mit einer Datenquelle.",
      },
      {
        q: "Lässt sich die Darstellung an unser Projekt anpassen?",
        a: "Der Finder zeigt Ihre Bilder, Renderings, Grundrisse und Texte. Welche Anpassungen an Erscheinungsbild und Inhalten möglich sind, besprechen wir am konkreten Projekt.",
      },
    ],
  },
  {
    title: "Einrichtung und Datenpflege",
    items: [
      {
        q: "Welche Unterlagen braucht es?",
        a: "Zum Start die Wohnungsliste mit Fläche, Zimmerzahl, Preis und Ausstattung, dazu Grundrisse und Bilder. Fehlt Material, erstellen wir es oder bereiten Vorhandenes auf. Exposé-PDFs je Wohnung binden Sie ein, wenn vorhanden.",
      },
      {
        q: "Wie lange dauert die Einrichtung?",
        a: "Das hängt vor allem davon ab, ob Modell, Bilder, Grundrisse und Wohnungsliste schon vorliegen. Sind sie vollständig, geht es deutlich schneller, als wenn Renderings erst entstehen müssen. Einen realistischen Zeitplan nennen wir nach Sichtung Ihrer Unterlagen.",
      },
      {
        q: "Wer pflegt den Finder im laufenden Vertrieb?",
        a: "Sie, im Dashboard: Status, Preise, Bilder und Texte. Mehrere Personen arbeiten mit eigenen Rollen, jede Änderung steht im Änderungsprotokoll, die Daten werden täglich gesichert.",
      },
      {
        q: "Kann ich eine Preisliste exportieren?",
        a: "Ja. Die Preisliste lässt sich als CSV oder Excel exportieren, etwa für Bank, Geschäftsführung oder Vertriebspartner. Grundlage ist derselbe Datenstand wie im Finder.",
      },
      {
        q: "Gibt es eine Warteliste vor dem Vertriebsstart?",
        a: "Ja. Eine Warteliste mit Countdown sammelt Interessenten vor dem Launch, mit Bestätigung per Double-Opt-in. Am Starttag haben Sie eine bestätigte Liste statt eines leeren Postfachs.",
      },
    ],
  },
  {
    title: "Anfragen, Vertrieb und CRM",
    items: [
      {
        q: "Sehen wir unsere Vorverkaufsquote?",
        a: "Ja, im Vertriebsstand: Verkaufsvolumen, Quote, Zielwert, Stand je Haus und Verlauf, zum Drucken oder als CSV. Zur Quote zählt nur, was als verkauft gepflegt ist. Reservierungen werden getrennt ausgewiesen.",
      },
      {
        q: "Wen sprechen wir an, wenn eine Reservierung platzt?",
        a: "In der Wohnung sehen Sie, wer sie angefragt hat und wer laut Fragebogen zu Budget und Zimmerzahl passt. Fehlende Werbe-Einwilligungen sind markiert. flatplan verschickt dabei nichts.",
      },
      {
        q: "Können Käufer die Ausstattung online wählen?",
        a: "Ja, mit dem Living Configurator, einer optionalen Erweiterung: im 3D-Modell oder ohne Modell Raum für Raum, mit Mehrpreisen. Die Auswahl kommt als unverbindliche Anfrage an.",
      },
      {
        q: "Welche Angaben zum Energieausweis lassen sich pflegen?",
        a: "Unter anderem Art des Ausweises, Ausstellungsdatum, Jahres-Primärenergie, Endenergie-Kennwert, Klasse, Baujahr und Energieträger. Die Checkliste im Dashboard zeigt, wo etwas fehlt. Welche Angaben Sie machen müssen, klären Sie rechtlich; das ist keine Rechtsberatung.",
      },
      {
        q: "Woher kommen die Anfragen?",
        a: "Aus der Wohnung selbst: Anfrageformular mit Merkliste, Exposé nach Double-Opt-in, Suchagent, Preis-Alarm und Warteliste. Jede Anfrage trägt die Wohnungsnummer.",
      },
      {
        q: "Brauchen wir ein CRM?",
        a: "Nein. Anfragen liegen im Dashboard, jede mit Wohnungsnummer. Die CRM-Anbindung ist optional.",
      },
      {
        q: "Welche CRM-Systeme lassen sich anbinden?",
        a: "onOffice, Propstack und Flowfact. Anfragen landen dann mit allen Angaben in Ihrem CRM. Für andere Systeme gibt es Webhook und eine lesende REST-API.",
      },
      {
        q: "Können wir die Wohnungen auf Immobilienportale exportieren?",
        a: "Ja, über den OpenImmo-Export. Damit gehen dieselben Wohnungen und Daten an die Portale, die auch im Finder stehen.",
      },
      {
        q: "Wie werden Besichtigungen organisiert?",
        a: "Besichtigungstermine lassen sich aus der Anfrage heraus vereinbaren. Interessenten erhalten eine Kalenderdatei, damit der Termin direkt im eigenen Kalender steht.",
      },
      {
        q: "Sehen wir, welcher Kanal Anfragen bringt?",
        a: "Ja. Links und QR-Codes je Projekt und Wohnung lassen sich mit UTM-Parametern versehen. Im Dashboard sehen Sie, ob eine Anfrage vom Bauzaun, aus einer Anzeige oder aus dem Newsletter kam.",
      },
    ],
  },
  {
    title: "Datenschutz, Sicherheit und Barrierefreiheit",
    items: [
      {
        q: "Braucht der Finder einen Cookie-Banner?",
        a: "Die eingebaute Messung arbeitet ohne Cookies und ohne IP-Speicherung, ein Banner ist dafür nicht nötig. Die UTM-Auswertung bis zur Anfrage bleibt trotzdem möglich. Ob Ihre gesamte Website einen Banner braucht, hängt von den übrigen eingesetzten Diensten ab.",
      },
      {
        q: "Wo werden die Daten gespeichert?",
        a: "Auf Servern in Deutschland. Die Daten werden täglich gesichert.",
      },
      {
        q: "Wie ist der Zugang zum Dashboard abgesichert?",
        a: "Mit Zwei-Faktor-Anmeldung, Rollen je Projekt und einem Änderungsprotokoll, in dem jede Preis- und Statusänderung nachvollziehbar ist.",
      },
      {
        q: "Wie funktioniert die Einwilligung beim Exposé?",
        a: "Interessenten bestätigen ihre E-Mail-Adresse per Double-Opt-in, erst dann geht das Exposé hinaus. So haben Sie einen Nachweis der Einwilligung und weniger Tippfehler im Verteiler. Dies ist keine Rechtsberatung, die Ausgestaltung im Einzelfall klären Sie mit Ihrer Datenschutzberatung.",
      },
      {
        q: "Ist der Finder barrierefrei im Sinne des BFSG?",
        a: "Ob und in welchem Umfang das Barrierefreiheitsstärkungsgesetz für Ihr Angebot gilt und welche Anforderungen daraus folgen, hängt vom Einzelfall ab. Sprechen Sie uns an, wenn Barrierefreiheit für Ihr Projekt eine Rolle spielt. Wir besprechen dann, wie wir den Finder mit Ihnen darauf ausrichten.",
      },
    ],
  },
  {
    title: "Kosten, Laufzeit und Datenhoheit",
    items: [
      {
        q: "Was kostet der Wohnungsfinder?",
        a: "Das hängt vom Projekt ab, vor allem von der Zahl der Wohnungen und davon, ob 3D-Modell und Renderings neu entstehen. Für 10 Wohnungen beginnt der Preis bei 6.500 €. Was enthalten ist, steht auf der Preisseite. Ein konkretes Angebot erhalten Sie nach einem kurzen Gespräch über Ihr Bauvorhaben.",
      },
      {
        q: "Wie lange läuft der Finder?",
        a: "Der Finder begleitet in der Regel den Vertrieb eines Bauvorhabens, vom Vertriebsstart bis zur letzten Wohnung. Die Laufzeit stimmen wir mit Ihnen auf den geplanten Vertriebszeitraum ab.",
      },
      {
        q: "Was passiert nach dem Abverkauf?",
        a: "Ist die letzte Wohnung verkauft, kann der Finder abgeschaltet oder als Referenz mit Status verkauft weiter gezeigt werden. Vorher exportieren Sie die Daten, die Sie behalten möchten. Den Ablauf vereinbaren wir mit Ihnen.",
      },
      {
        q: "Wem gehören die Daten?",
        a: "Ihre Projekt- und Anfragedaten verwalten Sie selbst im Dashboard. Über den Export der Preisliste als CSV oder Excel, die REST-API, den Webhook oder die CRM-Anbindung bekommen Sie Ihre Daten jederzeit heraus.",
      },
    ],
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) =>
    g.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  ),
};

export default function FaqPage() {
  return (
    <main>
      <JsonLd
        data={[
          faqSchema,
          breadcrumbs([
            { name: "Start", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />

      <PageHead
        crumbs={[{ name: "Start", href: "/" }, { name: "Häufige Fragen" }]}
        title="Häufige Fragen zum Wohnungsfinder."
        lead="Einbindung, Datenpflege, CRM-Anbindung, Datenschutz, Kosten und Laufzeit: die Fragen, die vor dem ersten Projekt meist gestellt werden. Was hier fehlt, klären wir gern in der Demo."
      />

      <section className="section" style={{ borderTop: 0, paddingTop: "2.5rem" }}>
        <div className="container">
          {groups.map((group, i) => (
            <div key={group.title} className="split split-4-8" style={{ marginTop: i ? "4rem" : 0 }}>
              <h2 className="type-section" style={{ fontSize: "clamp(1.4rem, 1.1rem + 1vw, 1.9rem)" }}>
                {group.title}
              </h2>
              <FaqList items={group.items} />
            </div>
          ))}
          <p className="note-box" style={{ marginTop: "4rem" }}>
            Begriffe wie WE, Exposé-Gate oder OpenImmo erklärt das{" "}
            <Link href="/wissen/glossar" className="inline-link">Glossar</Link>. Was enthalten ist, steht unter{" "}
            <Link href="/preise" className="inline-link">Preise</Link>. Den Weg ins Projekt beschreibt der{" "}
            <Link href="/ablauf" className="inline-link">Ablauf mit Unterlagen</Link>. Schritt für Schritt zeigen die{" "}
            <Link href="/anleitungen" className="inline-link">Anleitungen</Link>. Vertiefend:{" "}
            <Link href="/blog/wohnungsfinder-einbinden-website" className="inline-link">Wohnungsfinder einbinden</Link>,{" "}
            <Link href="/blog/crm-integration-neubauvertrieb" className="inline-link">CRM-Integration</Link>,{" "}
            <Link href="/blog/dsgvo-immobilienmarketing" className="inline-link">DSGVO im Immobilienmarketing</Link> und{" "}
            <Link href="/blog/barrierefreiheit-immobilien-website" className="inline-link">Barrierefreiheit auf Immobilien-Webseiten</Link>.
          </p>
        </div>
      </section>

      <CtaSection title="Ihre Frage war nicht dabei?" text="Fragen Sie uns direkt oder sehen Sie sich den Wohnungsfinder in einer Demo an einem laufenden Projekt an." />
    </main>
  );
}
