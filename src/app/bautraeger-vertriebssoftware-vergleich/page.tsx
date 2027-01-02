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
  title: "Vesturium-Alternative? Vesturium und flatplan im Vergleich",
  description:
    "Vesturium-Alternative gesucht? Vesturium mit digitaler Reservierung, flatplan als 3D-Wohnungsfinder mit Live-Status: Funktionen und Preise mit Quelle und Stand.",
  path: "/bautraeger-vertriebssoftware-vergleich",
});

const t = trail([{ name: "Vertriebssoftware im Vergleich", path: "/bautraeger-vertriebssoftware-vergleich" }]);

const rows: { topic: string; vesturium: string; flatplan: string }[] = [
  { topic: "Schwerpunkt", vesturium: "Vertriebssoftware für Bauträger und Kapitalanlage: digitales Exposé, digitale Reservierung, Projektverwaltung.", flatplan: "Wohnungsfinder: anklickbare 3D-Fassade mit Grundriss, Fläche, Preis und Status je Wohnung." },
  { topic: "Digitale Reservierung", vesturium: "Ja, laut Anbieterangabe.", flatplan: "Nein. Interessenten fragen an, der Vertrieb setzt den Status im Dashboard." },
  { topic: "Notarkoordination, Kaufvertragsverwaltung", vesturium: "Im Tarif Business genannt.", flatplan: "Nicht enthalten." },
  { topic: "3D-Fassade und Grundrisse im Browser", vesturium: "In der Quelle nicht beschrieben.", flatplan: "Ja, einschließlich 360°-Rundgang aus dem Modell und Sonnenstand." },
  { topic: "Live-Status auf Fassade, Etagenplan, Exposé, QR-Seite", vesturium: "Digitales Exposé mit Link genannt, Status-Darstellung nicht näher beschrieben.", flatplan: "Ja, ein Stand für alle Ansichten." },
  { topic: "Schnittstellen", vesturium: "API; Investagon, TeamProQ, HubSpot, Pipedrive (Tarif Pro).", flatplan: "onOffice, Propstack, Flowfact, Webhook, lesende REST-API, OpenImmo-Export." },
  { topic: "Projektanlage", vesturium: "KI-Projektanlage aus PDFs (Tarif Pro).", flatplan: "3D-Modell, Renderings und fehlende Grundrisse erstellt die Immowoo Group im Setup." },
  { topic: "Test", vesturium: "14 Tage und Demo laut Anbieterangabe.", flatplan: "Demo am Beispielprojekt, danach Angebot nach Sichtung Ihrer Unterlagen." },
  { topic: "Preis", vesturium: "Starter 69 €, Pro 299 €, Business 699 € pro Monat, netto, Enterprise auf Anfrage (Stand Oktober 2026, Quelle unten).", flatplan: "Einmaliges Setup und monatliche Lizenz nach Einheiten und Ansichten. Ab 6.500 € für ein Projekt mit 10 Wohnungen, der genaue Preis ist individuell." },
];

const faqs: FaqItem[] = [
  { q: "Ist flatplan eine Alternative zu Vesturium?", a: "Nur für einen Teil der Aufgaben. Wer vor allem zeigen will, welche Wohnung frei ist, was sie kostet und wie sie aussieht, findet das bei flatplan: 3D-Fassade, Grundriss, Rundgang und Live-Status. Wer digitale Reservierung, Notarkoordination und Vertragsverwaltung sucht, findet das laut Anbieterangaben bei Vesturium und nicht bei flatplan." },
  { q: "Ersetzt flatplan eine Vertriebssoftware mit digitaler Reservierung?", a: "Nein. flatplan zeigt Verfügbarkeit, Preise und Status auf der 3D-Fassade und nimmt Anfragen mit Wohnungsnummer entgegen. Eine digitale Reservierung, Notarkoordination oder Kaufvertragsverwaltung gehört nicht zum Umfang." },
  { q: "Kann man beides gemeinsam nutzen?", a: "Technisch ja: flatplan lässt sich per iframe auf der Projektseite einbinden, Status und Preise gibt es als Export (OpenImmo, CSV, Excel) und über Webhook und lesende API. Ob sich eine konkrete Kombination mit einem anderen System lohnt, klären wir gern in der Demo." },
  { q: "Warum nennen Sie keinen Preisvergleich?", a: "Die Produkte lösen unterschiedliche Aufgaben, daher wäre ein Preisvergleich irreführend. Die Preise des anderen Anbieters nennen wir mit Quelle und Stand zur Orientierung." },
  { q: "Wie aktuell sind die Angaben zu anderen Anbietern?", a: "Sie geben die Angaben der Anbieter bzw. der genannten Quelle wieder, abgerufen am 18.12.2026. Maßgeblich sind die aktuellen Angaben der Anbieter selbst." },
];

export default function Page() {
  return (
    <main>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${site.url}/bautraeger-vertriebssoftware-vergleich#webpage`,
            name: "Vesturium-Alternative? Vesturium und flatplan im Vergleich",
            url: `${site.url}/bautraeger-vertriebssoftware-vergleich`,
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
        title="Vesturium und flatplan im Vergleich: Reservierung oder 3D-Verfügbarkeit?"
        lead="Es gibt Software für den Vertriebsprozess bis zum Notar und es gibt Wohnungsfinder, die Verfügbarkeit anschaulich zeigen. Die beiden Ansätze lösen unterschiedliche Aufgaben und ergänzen sich häufig. Hier der sachliche Überblick."
      >
        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <ButtonLink href="/demo">Demo anfragen</ButtonLink>
          <ButtonLink href="/preise" variant="secondary">Tarife ansehen</ButtonLink>
        </div>
      </PageHead>

      <Section tone="soft" labelledBy="kurz-title">
        <div className="kurz-box">
          <h2 id="kurz-title">Kurz gesagt</h2>
          <p>
            Vesturium ist laut Anbieterangaben eine Vertriebssoftware mit digitaler Reservierung und Vertragsverwaltung. flatplan ist ein Wohnungsfinder mit 3D-Fassade und Live-Status ohne Reservierungsstrecke. Wer beides braucht, kann beides einsetzen; wer nur eine Aufgabe hat, wählt das passende Produkt.
          </p>
          <p className="kauf-stand">Stand: 18.12.2026 · Redaktion flatplan.de · Angaben zu Vesturium laut Quelle, abgerufen am 18.12.2026</p>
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
                  <th scope="col">Vesturium (Angaben des Anbieters)</th>
                  <th scope="col">flatplan</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.topic}>
                    <td><strong>{r.topic}</strong></td>
                    <td>{r.vesturium}</td>
                    <td>{r.flatplan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-body" style={{ marginTop: "1rem" }}>
            Angaben zu Vesturium: Anbieterangaben laut OMR-Produktseite, abgerufen am 18.12.2026, Preise Stand Oktober 2026. Funktionen und Preise können sich ändern; maßgeblich sind die Angaben des Anbieters. Angaben zu flatplan: unsere Seiten, Stand 18.12.2026.
          </p>
        </div>
      </Section>

      <Section tone="page" labelledBy="wann-title">
        <h2 id="wann-title" className="type-section">Wann passt was?</h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <p>Ein Vertriebssystem mit Reservierung und Notarkoordination passt, wenn Ihr Team den Prozess vom Interessenten bis zur Beurkundung digital abbilden will. Ein Wohnungsfinder passt, wenn Interessenten auf Ihrer Projektseite die Wohnungen sehen, vergleichen und anfragen sollen.</p>
          <CheckList
            items={[
              "Sie brauchen digitale Reservierung oder Vertragsverwaltung: prüfen Sie dafür eine Vertriebssoftware mit diesem Umfang.",
              "Sie brauchen eine anschauliche Verfügbarkeit mit Live-Status auf der Projektseite: ein Wohnungsfinder wie flatplan.",
              "Sie brauchen beides: Finder auf der Projektseite, Vertriebsprozess im eigenen System, verbunden über Export, Webhook oder API.",
            ]}
          />
          <p>
            Mehr dazu:{" "}
            <Link href="/vertriebssoftware-bautraeger" className="inline-link">Vertriebssoftware für Bauträger</Link>,{" "}
            <Link href="/wohnungsfinder-auswaehlen" className="inline-link">Wohnungsfinder auswählen</Link>,{" "}
            <Link href="/interaktiver-wohnungsfinder" className="inline-link">Interaktiver Wohnungsfinder</Link>,{" "}
            <Link href="/funktionen/live-status" className="inline-link">Live-Status</Link>.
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
            Vesturium: Preise, Tarife und Funktionen laut{" "}
            <a href="https://omr.com/de/reviews/product/vesturium/pricing" className="inline-link" rel="nofollow noopener" target="_blank">OMR Reviews, Vesturium Preise</a>, abgerufen am 18.12.2026 (Preisstand Oktober 2026). Alle Angaben sind Angaben des Anbieters bzw. der Quelle.
          </p>
          <p>
            flatplan: <Link href="/features" className="inline-link">Funktionen</Link>, <Link href="/funktionen/integrationen" className="inline-link">Integrationen</Link>, <Link href="/preise" className="inline-link">Preise</Link>. Stand 18.12.2026.
          </p>
          <p>Alle genannten Marken gehören den jeweiligen Inhabern und werden nur zur Beschreibung genannt. Es besteht keine Verbindung zu den genannten Anbietern.</p>
        </div>
      </Section>

      <PassendDazu path="/bautraeger-vertriebssoftware-vergleich" />
      <CtaSection />
    </main>
  );
}
