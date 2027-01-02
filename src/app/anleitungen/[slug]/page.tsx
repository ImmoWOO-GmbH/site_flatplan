import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { anleitungBase } from "@/lib/anleitungen-schema";
import { ANLEITUNGEN, deDate, getAnleitung } from "@/content/anleitungen";
import { PageHead, Section } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

export const dynamicParams = false;

export function generateStaticParams() {
  return ANLEITUNGEN.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getAnleitung(slug);
  if (!a) return {};
  const meta = pageMetadata({ title: a.title, description: a.description, path: `/anleitungen/${a.slug}` });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: a.published, modifiedTime: a.updated },
  };
}

export default async function AnleitungPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getAnleitung(slug);
  if (!a) notFound();
  const t = trail([
    { name: "Anleitungen", path: "/anleitungen" },
    { name: a.title, path: `/anleitungen/${a.slug}` },
  ]);
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: a.title,
    description: a.description,
    mainEntityOfPage: `${site.url}/anleitungen/${a.slug}`,
    ...anleitungBase(a.updated, a.published),
  };

  return (
    <main>
      <JsonLd data={[schema, t.schema]} />
      <PageHead crumbs={t.visible} title={a.title} lead={a.lead}>
        <p className="text-body" style={{ marginTop: "1rem" }}>
          Zuletzt aktualisiert: <time dateTime={a.updated}>{deDate(a.updated)}</time>
        </p>
      </PageHead>

      <Section labelledBy="voraus-title">
        <div style={{ maxWidth: "46rem" }} className="prose">
          <h2 id="voraus-title" className="type-section">Was Sie brauchen</h2>
          <ul>
            {a.voraussetzungen.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="page" labelledBy="schritte-title">
        <div style={{ maxWidth: "46rem" }} className="prose">
          <h2 id="schritte-title" className="type-section">Vorgehen</h2>
          <ol>
            {a.steps.map((s) => (
              <li key={s.title}>
                <strong>{s.title}.</strong> {s.text}
                {s.code ? (
                  <pre style={{ overflowX: "auto", marginTop: "0.75rem", padding: "0.75rem", background: "#f4f6f8", borderRadius: "8px", fontSize: "0.85rem" }}>
                    <code>{s.code}</code>
                  </pre>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section labelledBy="hinweise-title">
        <div style={{ maxWidth: "46rem" }} className="prose">
          <h2 id="hinweise-title" className="type-section">Gut zu wissen</h2>
          <ul>
            {a.hinweise.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <h2 className="type-section" style={{ marginTop: "2.5rem" }}>Weiterführend</h2>
          <ul>
            {a.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="inline-link">{r.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/anleitungen" className="inline-link">Alle Anleitungen</Link>
            </li>
          </ul>
        </div>
      </Section>

      <PassendDazu path={`/anleitungen/${a.slug}`} ohne={a.related.map((r) => r.href)} />
      <CtaSection title="Offene Fragen zu Ihrem Projekt?" text="In der Demo klären wir Einbindung, Datenpflege und Schnittstellen direkt an Ihrem Vorhaben." />
    </main>
  );
}
