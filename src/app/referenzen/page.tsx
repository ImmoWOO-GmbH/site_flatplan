import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import Link from "next/link";
import { ButtonLink, CheckList, PageHead, PanelHead, Section, SplitImage, FactRow } from "@/components/site/blocks";
import DemoFrame from "@/components/site/DemoFrame";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder Beispiele und Referenzen",
  description:
    "Projekte mit dem flatplan-Wohnungsfinder ansehen und die Live-Demo selbst ausprobieren: Bauträger, Sparkassen-Vertrieb und Maklerbüro im Neubau-Vorverkauf.",
  path: "/referenzen",
});

const t = trail([{ name: "Referenzen", path: "/referenzen" }]);

export default function ReferenzenPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <PageHead
        crumbs={t.visible}
        title="Referenzen und Beispiele: der Wohnungsfinder im Einsatz."
        lead="Ein Bauträgerprojekt in München-Riem, ein Sparkassen-Vertrieb und ein Maklerbüro. Dazu zwei Live-Demos, in denen Sie den Wohnungsfinder selbst ausprobieren."
      />

      <Section labelledBy="demo-title">
        <PanelHead
          id="demo-title"
          eyebrow="Live-Demo"
          title="Beispiel zum Ausprobieren."
          aside={
            <p>
              Wohnung auf der Fassade wählen, Etagenansicht öffnen, Filter setzen. Die Demo zeigt einen Wohnungsfinder so, wie ihn Ihre Interessenten sehen würden.
            </p>
          }
        />
        <div className="panel-body">
          <DemoFrame />
        </div>
      </Section>

      <SplitImage
        id="zinn"
        eyebrow="Zinn Architektur · München-Riem"
        title="48 Wohnungen, die Quote für die Bank in drei Wochen."
        image="/images/neubau-abendlicht.webp"
        imageAlt="Wohnquartier mit Neubauten im Abendlicht"
      >
        <p>
          Das Quartier existierte nur als Zeichnung. Mit Fassade, Etagenplänen und Exposé-Gate im Finder sprach der Vertrieb mit Interessenten, die ihre Wohnung schon
          kannten.
        </p>
        <FactRow
          items={[
            { value: "48", text: "Wohneinheiten" },
            { value: "3 Wochen", text: "bis zur Vorverkaufsquote" },
            { value: "Riem", text: "München" },
          ]}
        />
      </SplitImage>

      <SplitImage
        id="sparkasse"
        tone="page"
        reverse
        eyebrow="Sparkasse Immobilien"
        title="Anfragen mit Merkliste, angebunden an onOffice."
        image="/images/verkaufsgespraech-tablet.webp"
        imageAlt="Beratungsgespräch am Tablet"
        objectPosition="60% center"
      >
        <p>
          Vorher führten Portal-Landingpages zu einem allgemeinen Formular. Seit der Finder in der Website sitzt, kommt die Wohnung mit der Anfrage. Anfragen liegen im
          Dashboard, onOffice ist angebunden, weil das Haus es ohnehin nutzt.
        </p>
      </SplitImage>

      <SplitImage
        id="hm"
        eyebrow="HM Immobilien · München"
        title="Vier Exklusivmandate in einem Jahr."
        image="/images/neubau-fassade-sued.webp"
        imageAlt="Fassade eines Neubaus mit Loggien"
        objectPosition="center 30%"
      >
        <p>
          Das Maklerbüro legt Bauträgern den Finder als Teil der Präsentation vor. Zuvor hatte es in drei Jahren ein Neubaumandat gewonnen, mit fertiger Projektansicht im
          Pitch waren es vier in einem Jahr.
        </p>
        <p>
          <ButtonLink href="/branchen/immobilienmakler" variant="text">
            Wohnungsfinder für Makler
          </ButtonLink>
        </p>
      </SplitImage>

      <Section labelledBy="umfang-title">
        <PanelHead
          id="umfang-title"
          eyebrow="Projektumfang"
          title="Was ein Projekt typischerweise umfasst."
          aside={
            <p>
              Welche Bausteine ein Projekt nutzt, hängt vom Bauvorhaben und vom vorhandenen Material ab. Diese Teile kommen in der Regel zusammen.
            </p>
          }
        />
        <div className="panel-body grid grid-2">
          <div>
            <h3 className="type-card">Ansicht für Interessenten</h3>
            <CheckList
              items={[
                "Wohnungen auf der Fassade oder im 3D-Modell anklicken",
                "Live-Status frei, reserviert, verkauft je Wohnung",
                "Etagenplan, Grundriss und 360°-Rundgang",
                "Sonnenstand-Simulation, Filter und Merkliste",
                "3D-Modelle und Renderings von der Immowoo Group",
              ]}
            />
          </div>
          <div>
            <h3 className="type-card">Anfragen und Vertrieb</h3>
            <CheckList
              items={[
                "Anfragen mit Wohnungsnummer, Exposé nach Double-Opt-in",
                "Suchagent, Preis-Alarm und Warteliste mit Countdown",
                "QR-Code je Projekt und Wohnung, UTM-Auswertung",
                "Dashboard mit Rollen, Änderungsprotokoll und Zwei-Faktor-Anmeldung",
                "CRM-Anbindung optional, OpenImmo-Export, Preisliste als CSV oder Excel",
              ]}
            />
          </div>
        </div>
        <p className="text-body" style={{ maxWidth: "60ch", marginTop: "2rem" }}>
          Alle Funktionen im Detail stehen in der <Link href="/features" className="inline-link">Funktionsübersicht</Link>. Wie Anfragen mit Wohnungsnummer entstehen,
          beschreibt der Artikel <Link href="/blog/lead-qualitaet-verdoppeln" className="inline-link">Lead-Qualität im Neubau verbessern</Link>, worauf es bei der
          Auswahl ankommt, der <Link href="/blog/wohnungsfinder-anbieter-vergleich" className="inline-link">Anbietervergleich</Link>.
        </p>
      </Section>

      <Section tone="page" tight>
        <p className="text-body" style={{ maxWidth: "60ch" }}>
          Sie möchten mit einem der Projekte sprechen oder einen laufenden Finder sehen? In der Demo zeigen wir Ihnen echte Projekte.
        </p>
      </Section>

      <PassendDazu path="/referenzen" />
      <CtaSection />
    </main>
  );
}
