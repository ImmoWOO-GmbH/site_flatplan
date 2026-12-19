import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { anleitungBase } from "@/lib/anleitungen-schema";
import { ANLEITUNGEN, deDate, newestUpdate } from "@/content/anleitungen";
import { PageHead, Section } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";

export const metadata: Metadata = pageMetadata({
  title: "Anleitungen: Wohnungsfinder einbinden und pflegen",
  description:
    "Kurzanleitungen zum Wohnungsfinder: auf der Website einbinden, Wohnungen und Verfügbarkeit pflegen, Grundrisse, CRM-Anbindung, OpenImmo-Export, Webhook und API.",
  path: "/anleitungen",
});

const t = trail([{ name: "Anleitungen", path: "/anleitungen" }]);
const newest = newestUpdate();

export default function AnleitungenPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Anleitungen zum Wohnungsfinder",
    url: `${site.url}/anleitungen`,
    description: metadata.description,
    ...anleitungBase(newest, ANLEITUNGEN.map((a) => a.published).sort()[0]),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ANLEITUNGEN.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${site.url}/anleitungen/${a.slug}`,
        name: a.title,
      })),
    },
  };

  return (
    <main>
      <JsonLd data={[schema, t.schema]} />
      <PageHead
        crumbs={t.visible}
        title="Anleitungen zu Einbindung und Pflege."
        lead="Kurz erklärt, wie Sie den Wohnungsfinder auf Ihre Website bringen und im Vertrieb aktuell halten. Jede Anleitung nennt, was dafür vorhanden sein muss."
      >
        <p className="text-body" style={{ marginTop: "1rem" }}>
          Zuletzt aktualisiert: <time dateTime={newest}>{deDate(newest)}</time>
        </p>
      </PageHead>

      <Section labelledBy="liste-title">
        <h2 id="liste-title" className="type-section">
          Alle Anleitungen
        </h2>
        <ul className="stack-rows" style={{ marginTop: "2rem", maxWidth: "46rem", listStyle: "none", padding: 0 }}>
          {ANLEITUNGEN.map((a) => (
            <li key={a.slug} style={{ borderBottom: "1px solid var(--line, #d9dde3)", paddingBottom: "1.75rem", marginBottom: "1.75rem" }}>
              <h3 className="type-card">
                <Link href={`/anleitungen/${a.slug}`} className="inline-link">
                  {a.title}
                </Link>
              </h3>
              <p className="text-body" style={{ marginTop: "0.5rem" }}>
                {a.description}
              </p>
              <p className="text-body" style={{ marginTop: "0.5rem" }}>
                Zuletzt aktualisiert: <time dateTime={a.updated}>{deDate(a.updated)}</time>
              </p>
            </li>
          ))}
        </ul>
        <p className="note-box" style={{ marginTop: "1rem" }}>
          Kurze Antworten stehen in den <Link href="/faq" className="inline-link">häufigen Fragen</Link>, Begriffe erklärt das{" "}
          <Link href="/wissen/glossar" className="inline-link">Glossar</Link>. Die Funktionen im Überblick finden Sie unter{" "}
          <Link href="/features" className="inline-link">Funktionen</Link>.
        </p>
      </Section>

      <CtaSection title="Fehlt Ihnen eine Anleitung?" text="Schreiben Sie uns, welche Frage offen bleibt. In der Demo klären wir Einbindung, Datenpflege und Schnittstellen an Ihrem Projekt." />
    </main>
  );
}
