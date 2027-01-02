import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { CheckList, PageHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { UseCase } from "@/components/site/UseCase";
import { VorverkaufRechner } from "@/components/site/VorverkaufRechner";
import { BEISPIEL, berechne } from "@/lib/vorverkaufsquote";

const path = "/vorverkaufsquote-rechner";

export const metadata: Metadata = pageMetadata({
  title: "Vorverkaufsquote berechnen: Rechner für Bauträger",
  description:
    "Vorverkaufsquote nach Volumen und Wohnungen berechnen: mit Zielwert der Bank, fehlendem Betrag, nötigen Verkäufen und Rechenweg. Kostenlos, ohne Anmeldung.",
  path,
});

const t = trail([{ name: "Vorverkaufsquote-Rechner", path }]);

const faq: FaqItem[] = [
  { q: "Wie berechnet man die Vorverkaufsquote?", a: "Verkauftes Volumen geteilt durch das gesamte Verkaufsvolumen, mal 100. Manche Kreditverträge beziehen die Quote auf die Zahl der Wohnungen oder auf die Wohnfläche. Maßgeblich ist die Bezugsgröße in Ihrem Vertrag." },
  { q: "Zählen Reservierungen mit?", a: "In der Regel zählen beurkundete Kaufverträge, keine Reservierungen. Der Rechner zeigt deshalb beide Werte getrennt: die Quote mit verkauften Wohnungen und den Stand, falls alle Reservierungen beurkundet werden." },
  { q: "Welche Vorverkaufsquote verlangt die Bank?", a: "Das legt jede Bank im Einzelfall fest. Tragen Sie den Wert aus Ihrem Kreditvertrag ein. Die 50 Prozent im Beispiel sind nur ein Startwert." },
  { q: "Warum weichen Quote nach Volumen und nach Wohnungen voneinander ab?", a: "Weil Wohnungen unterschiedlich viel kosten. Verkaufen sich zuerst die kleinen Wohnungen, liegt die Quote nach Wohnungen höher als die nach Volumen. Bei einem früh verkauften Penthouse ist es umgekehrt." },
  { q: "Werden meine Eingaben gespeichert?", a: "Nein. Gerechnet wird im Browser. Erst wenn Sie von hier eine Demo anfragen, übernimmt das Formular die Zahl der Wohnungen." },
];

const euro = (n: number) => n.toLocaleString("de-DE") + " €";
const eine = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function Page() {
  const b = BEISPIEL;
  const r = berechne(b);
  return (
    <main>
      <JsonLd
        data={[
          t.schema,
          faqSchema(faq),
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Vorverkaufsquote-Rechner",
            url: `https://flatplan.de${path}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Browser",
            inLanguage: "de",
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
          },
        ]}
      />
      <PageHead
        crumbs={t.visible}
        title="Vorverkaufsquote berechnen."
        lead="Wie weit ist Ihr Projekt, was fehlt bis zur Vorgabe der Bank und wie viele Wohnungen sind das? Sieben Angaben genügen."
      />

      <Section tone="soft" labelledBy="rechner-title">
        <h2 id="rechner-title" className="type-section" style={{ marginBottom: "1.5rem" }}>
          Ihre Zahlen.
        </h2>
        <VorverkaufRechner />
      </Section>

      <Section labelledBy="weg-title">
        <h2 id="weg-title" className="type-section">
          So wird gerechnet.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>
            Ein erfundenes Beispiel: {b.einheiten} Wohnungen für zusammen {euro(b.volumen)}. {b.verkauft} sind für {euro(b.verkauftVolumen)} beurkundet, {b.reserviert} reserviert.
            Das Ziel liegt bei {b.zielProzent} Prozent des Volumens.
          </p>
          <CheckList
            items={[
              `Quote nach Volumen: ${euro(b.verkauftVolumen)} geteilt durch ${euro(b.volumen)} ergibt ${eine(r.quoteVolumen)} Prozent.`,
              `Quote nach Wohnungen: ${b.verkauft} von ${b.einheiten} ergibt ${eine(r.quoteEinheiten)} Prozent.`,
              `Fehlbetrag: Zielvolumen ${euro(r.zielVolumen)} minus ${euro(b.verkauftVolumen)} ergibt ${euro(r.fehlbetrag)}.`,
              `Nötige Verkäufe: Die offenen Wohnungen kosten im Schnitt ${euro(r.preisOffen!)}. Es fehlen also ${r.fehlendeVerkaeufe} weitere Beurkundungen.`,
              `Reservierungen: Werden alle ${b.reserviert} beurkundet, steigt die Quote rechnerisch auf ${eine(r.quoteMitReservierungen)} Prozent.`,
            ]}
          />
          <p>
            Der Durchschnittspreis ist eine Näherung. Welche Wohnungen als Nächstes verkauft werden, verändert die Zahl der nötigen Verkäufe. Ob nach Volumen, Wohnungen oder
            Wohnfläche gemessen wird und ab wann ein Verkauf zählt, steht im Kreditvertrag. Der Rechner ersetzt keine Finanzierungsberatung.
          </p>
          <p>
            Weiterlesen:{" "}
            <Link href="/blog/vorverkaufsquote-steigern" className="inline-link">Vorverkaufsquote steigern</Link>,{" "}
            <Link href="/blog/bautraegerfinanzierung-grundlagen" className="inline-link">Grundlagen der Bauträgerfinanzierung</Link>,{" "}
            <Link href="/blog/neubau-vertriebskennzahlen" className="inline-link">Kennzahlen im Neubauvertrieb</Link>. Weitere Werkzeuge:{" "}
            <Link href="/mabv-ratenplan-rechner" className="inline-link">MaBV-Ratenplan-Rechner</Link>,{" "}
            <Link href="/vorlagen/preisliste-neubau" className="inline-link">Preisliste als Excel-Vorlage</Link>.
          </p>
        </div>
      </Section>

      <Section tone="page" labelledBy="laufend-title">
        <h2 id="laufend-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Im laufenden Projekt rechnet das Dashboard mit.
        </h2>
        <UseCase
          title="Status setzen, Quote ablesen."
          href="/funktionen/vertriebsstand"
          linkText="Vertriebsstand ansehen"
          shot="vertriebsstand"
          alt="Vertriebsstand eines Beispielprojekts mit Vorverkaufsquote, Reservierungen und fehlendem Betrag bis zum Ziel"
        >
          <p>
            Wer Status und Preise in flatplan pflegt, trägt nichts mehr zusammen. Die Quote steht je Projekt und je Haus im Dashboard, als PDF oder CSV für den Banktermin. Die Ansicht
            zeigt Beispieldaten.
          </p>
        </UseCase>
      </Section>

      <Section labelledBy="faq-title">
        <h2 id="faq-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Fragen zur Vorverkaufsquote.
        </h2>
        <Faq items={faq} />
      </Section>

      <PassendDazu path="/vorverkaufsquote-rechner" />
      <CtaSection />
    </main>
  );
}
