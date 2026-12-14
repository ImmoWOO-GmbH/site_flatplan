import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { CheckList, ExternalButton, PageHead, Section } from "@/components/site/blocks";
import MaterialForm from "@/components/MaterialForm";

export const metadata: Metadata = pageMetadata({
  title: "Demo-Unterlagen zum Wohnungsfinder als PDF",
  description:
    "PDF per E-Mail: Selbsttest am Demo-Projekt, Unterlagen-Checkliste, Vorlage für die Wohnungsliste und zehn Fragen an jeden Anbieter.",
  path: "/demo-unterlagen",
});

const t = trail([{ name: "Demo-Unterlagen", path: "/demo-unterlagen" }]);

const content = [
  "Selbsttest am Demo-Projekt: acht Dinge, die Sie ohne Anmeldung ausprobieren können",
  "Checkliste der Unterlagen für den Start, mit Feldern für Zuständigkeit und Termin",
  "Vorlage für Ihre Wohnungsliste, zusätzlich als CSV-Datei für Excel",
  "Ablauf vom Plan zum laufenden Finder und Aufbau der Kosten",
  "Zehn Prüffragen, mit denen Sie Anbieter nebeneinander vergleichen",
];

export default function DemoUnterlagenPage() {
  return (
    <main>
      <JsonLd data={[t.schema]} />
      <PageHead
        crumbs={t.visible}
        title="Demo-Unterlagen: Wohnungsfinder statt PDF-Preisliste."
        lead="Sechs Seiten zum Ausprobieren, Vorbereiten und Vergleichen. Sie bekommen sie als PDF per E-Mail."
      />
      <Section labelledBy="inhalt-title">
        <div className="split split-even">
          <div>
            <h2 id="inhalt-title" className="type-section">
              Das steht drin.
            </h2>
            <div className="text-body" style={{ marginTop: "1.5rem", marginBottom: "2rem" }}>
              <CheckList items={content} />
            </div>
            <ExternalButton href={site.demoUrl}>Demo-Projekt öffnen</ExternalButton>
          </div>
          <MaterialForm />
        </div>
      </Section>
    </main>
  );
}
