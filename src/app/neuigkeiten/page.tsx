import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { PageHead, Section } from "@/components/site/blocks";
import { NEUIGKEITEN } from "@/content/neuigkeiten";

export const metadata: Metadata = pageMetadata({
  title: "Neuigkeiten zum Wohnungsfinder",
  description: "Was bei flatplan.de dazugekommen ist: neue Funktionen, Unterlagen und Seiten rund um den Wohnungsfinder für Bauträger und Makler, mit Datum.",
  path: "/neuigkeiten",
});

const t = trail([{ name: "Neuigkeiten", path: "/neuigkeiten" }]);

const datum = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Berlin" });

export default function NeuigkeitenPage() {
  return (
    <main>
      <JsonLd data={[t.schema]} />
      <PageHead
        crumbs={t.visible}
        title="Neuigkeiten bei flatplan.de."
        lead="Was dazugekommen ist, mit Datum. Hier steht nur, was bereits nutzbar ist."
      />
      <Section labelledBy="news-title">
        <h2 id="news-title" className="type-section">Aktuelle Meldungen</h2>
        <ol className="mt-6 space-y-8" style={{ maxWidth: "46rem" }}>
          {NEUIGKEITEN.map((n) => (
            <li key={n.titel} style={{ borderBottom: "1px solid var(--line, #d9dde3)", paddingBottom: "2rem" }}>
              <time dateTime={n.datum} className="text-body">{datum(n.datum)}</time>
              <h3 className="type-card" style={{ marginTop: "0.25rem" }}>{n.titel}</h3>
              <p className="text-body" style={{ marginTop: "0.5rem" }}>{n.text}</p>
              <p className="text-body" style={{ marginTop: "0.5rem" }}>
                <Link href={n.href} className="inline-link">{n.linkText}</Link>
              </p>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  );
}
