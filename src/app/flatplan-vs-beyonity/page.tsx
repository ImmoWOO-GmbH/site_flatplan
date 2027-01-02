import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { pageMetadata, site } from "@/lib/site";
import { ButtonLink, CheckList, PageHead, PanelHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

export const metadata: Metadata = pageMetadata({
  title: "flatplan und beyonity im Vergleich: Funktionen und Preise",
  description:
    "Sachlicher Vergleich zweier Lösungen für den Immobilienvertrieb: Funktionen, Schnittstellen und Preismodell nach Anbieterangaben, mit Quelle und Stand.",
  path: "/flatplan-vs-beyonity",
});

const t = trail([{ name: "flatplan und beyonity", path: "/flatplan-vs-beyonity" }]);

const rows: { topic: string; beyonity: string; flatplan: string }[] = [
  { topic: "Schwerpunkt", beyonity: "Plattform von der 3D-Darstellung bis zum Vertrag mit mehreren Produkten (Navigator, Configurator, Tour, HELLO OS).", flatplan: "3D-Wohnungsfinder mit Live-Status für ein Bauvorhaben: Fassade, Etagenplan, Grundriss, 360°-Rundgang, Sonnenstand, Exposé, Anfragen." },
  { topic: "Konfigurator für die Ausstattung", beyonity: "Living Configurator mit Raumnavigation, Perspektiven, Grundrissvarianten, Möblierung, Tag-/Nacht-Funktion.", flatplan: "Living Configurator: Möbel-, Ausbau-, Boden- und Wandvarianten mit Aufpreis, möbliert oder leer. Keine Tag-/Nachtansicht." },
  { topic: "Vermietung, Bewerbung, E-Signatur", beyonity: "Digitaler Bewerbungs- und Reservationsprozess, Identitäts- und Bonitätsprüfung, Vertragsgenerierung, digitale Signatur.", flatplan: "Nicht enthalten. Interessenten fragen an, der Vertrieb setzt den Status im Dashboard." },
  { topic: "Sonnenstand", beyonity: "Als Add-on (Sun Simulation) genannt.", flatplan: "Sonnenstand-Simulation je Wohnung." },
  { topic: "Schnittstellen", beyonity: "Laut Integrationsseite u. a. ERP, Portale, CRM, E-Signatur, DMS, REST-API, Webhooks, OpenImmo.", flatplan: "onOffice, Propstack, Flowfact, Webhook, lesende REST-API, OpenImmo-Export." },
  { topic: "Demo", beyonity: "30 Minuten Live-Demo buchen.", flatplan: "Demo am Beispielprojekt anfragen." },
  { topic: "Preismodell", beyonity: "Keine Beträge öffentlich: Setup, Lizenz nach Einheiten oder Projekten, Services; ab 4 Einheiten oder 1 Projekt pro Jahr.", flatplan: "Einmaliges Setup, monatliche Lizenz nach Einheiten und Ansichten. Ab 6.500 € für ein Projekt mit 10 Wohnungen, der genaue Preis ist individuell." },
];

const faqs: FaqItem[] = [
  { q: "Ist flatplan ein Ersatz für beyonity?", a: "Nur teilweise. Beide zeigen Wohnungen in 3D und bieten einen Configurator. beyonity beschreibt darüber hinaus Bewerbung, Prüfung und digitale Signatur, die flatplan nicht abdeckt. flatplan konzentriert sich auf Verfügbarkeit, Live-Status und Anfragen." },
  { q: "Warum gibt es keinen Preisvergleich?", a: "beyonity nennt keine öffentlichen Beträge, und die Produkte haben einen unterschiedlichen Umfang. flatplan beginnt bei 6.500 € für ein Projekt mit 10 Wohnungen. Ein Preisvergleich wäre daher nicht belastbar." },
  { q: "Wie aktuell sind die Angaben zu beyonity?", a: "Sie geben die öffentlichen Seiten von beyonity.com wieder, abgerufen am 18.12.2026. Maßgeblich sind die aktuellen Angaben des Anbieters." },
  { q: "Kann ich beide kombinieren?", a: "flatplan lässt sich per iframe einbinden, Status und Preise gibt es als Export und über Webhook und API. Ob eine Kombination sinnvoll ist, klären wir in der Demo." },
];

export default function Page() {
  return (
    <main>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${site.url}/flatplan-vs-beyonity#webpage`,
            name: "flatplan und beyonity im Vergleich: Funktionen und Preise",
            url: `${site.url}/flatplan-vs-beyonity`,
            inLanguage: "de-DE",
            datePublished: "2026-12-18",
            dateModified: "2026-12-18",
          },
          t.schema,
          faqSchema(faqs),
        ]}
      />
      <PageHead
        crumbs={t.visible}
        title="flatplan und beyonity: zwei Wege zum digitalen Immobilienvertrieb."
        lead="beyonity ist laut Anbieterangaben eine Plattform bis zum digitalen Vertragsabschluss. flatplan ist ein Wohnungsfinder mit Live-Status und Living Configurator. Hier die Unterschiede, nach öffentlichen Angaben."
      >
        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <ButtonLink href="/demo">Demo anfragen</ButtonLink>
          <ButtonLink href="/funktionen/living-configurator" variant="secondary">Living Configurator</ButtonLink>
        </div>
      </PageHead>

      <Section tone="soft" labelledBy="kurz-title">
        <div className="kurz-box">
          <h2 id="kurz-title">Kurz gesagt</h2>
          <p>Wer den Weg bis zu Bewerbung, Prüfung und E-Signatur digital abbilden will, findet bei beyonity laut Anbieter einen größeren Prozessumfang. Wer Interessenten die Wohnungen anschaulich mit Live-Status zeigen will, mit Sonnenstand, Rundgang und Configurator, findet das bei flatplan.</p>
          <p className="kauf-stand">Stand: 18.12.2026 · Redaktion flatplan.de · Angaben zu beyonity laut beyonity.com, abgerufen am 18.12.2026</p>
        </div>
      </Section>

      <Section labelledBy="matrix-title">
        <PanelHead id="matrix-title" title="Funktionen nebeneinander." />
        <div className="panel-body">
          <div className="pb-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Thema</th>
                  <th scope="col">beyonity (Angaben des Anbieters)</th>
                  <th scope="col">flatplan</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.topic}>
                    <td><strong>{r.topic}</strong></td>
                    <td>{r.beyonity}</td>
                    <td>{r.flatplan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-body" style={{ marginTop: "1rem" }}>
            Kennzahlen und Kundenaussagen von beyonity (z. B. Conversion, Besuchszeit, Pilotprojekte) sind Eigenangaben des Anbieters; wir übernehmen sie hier nicht und haben sie nicht geprüft. Funktionen und Preise können sich ändern.
          </p>
        </div>
      </Section>

      <Section tone="page" labelledBy="wann-title">
        <h2 id="wann-title" className="type-section">Wann passt was?</h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <CheckList
            items={[
              "Sie wollen Bewerbung, Prüfung und digitale Signatur im selben System: prüfen Sie eine Plattform mit diesem Umfang.",
              "Sie wollen Verfügbarkeit, Preise und Status anschaulich auf der Projektseite, mit Anfragen in Ihr CRM: ein Wohnungsfinder wie flatplan.",
              "Sie wollen Käufer die Ausstattung im 3D-Modell wählen lassen: der Living Configurator, Näheres auf der Funktionsseite.",
            ]}
          />
          <p>
            Mehr dazu: <Link href="/features" className="inline-link">alle Funktionen</Link>,{" "}
            <Link href="/bautraeger-vertriebssoftware-vergleich" className="inline-link">Vertriebssoftware im Vergleich</Link>,{" "}
            <Link href="/wohnungsfinder-auswaehlen" className="inline-link">Wohnungsfinder auswählen</Link>,{" "}
            <Link href="/preise" className="inline-link">Preise</Link>.
          </p>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <PanelHead id="faq-title" title="Häufige Fragen." />
        <div className="panel-body"><Faq items={faqs} /></div>
      </Section>

      <Section tone="soft" labelledBy="quellen-title">
        <h2 id="quellen-title" className="type-section">Quellen.</h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <p>
            beyonity, abgerufen am 18.12.2026:{" "}
            <a href="https://beyonity.com/de/" className="inline-link" rel="nofollow noopener" target="_blank">Startseite</a>,{" "}
            <a href="https://beyonity.com/de/living-configurator/" className="inline-link" rel="nofollow noopener" target="_blank">Living Configurator</a>,{" "}
            <a href="https://beyonity.com/de/integrationen/" className="inline-link" rel="nofollow noopener" target="_blank">Integrationen</a>,{" "}
            <a href="https://beyonity.com/de/preise/" className="inline-link" rel="nofollow noopener" target="_blank">Preise</a>. Alle Angaben sind Angaben des Anbieters.
          </p>
          <p>flatplan: <Link href="/features" className="inline-link">Funktionen</Link>, <Link href="/funktionen/integrationen" className="inline-link">Integrationen</Link>, <Link href="/preise" className="inline-link">Preise</Link>. Stand 18.12.2026.</p>
          <p>Alle genannten Marken gehören den jeweiligen Inhabern und werden nur zur Beschreibung genannt. Es besteht keine Verbindung zu den genannten Anbietern.</p>
        </div>
      </Section>

      <PassendDazu path="/flatplan-vs-beyonity" />
      <CtaSection />
    </main>
  );
}
