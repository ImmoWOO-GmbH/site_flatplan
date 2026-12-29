import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema } from "@/lib/faq";
import { getIntegration, integrationNotice, integrations } from "@/lib/integrations";
import { ButtonLink, CheckList, PageHead, PanelHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";

export const dynamicParams = false;

export function generateStaticParams() {
  return integrations.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const i = getIntegration(slug);
  if (!i) return {};
  return pageMetadata({ title: i.title, description: i.description, path: `/integrationen/${i.slug}` });
}

export default async function IntegrationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = getIntegration(slug);
  if (!i) notFound();
  const t = trail([
    { name: "Integrationen", path: "/funktionen/integrationen" },
    { name: i.name, path: `/integrationen/${i.slug}` },
  ]);
  const others = integrations.filter((o) => o.slug !== i.slug);

  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(i.faq)]} />
      <PageHead crumbs={t.visible} title={i.h1} lead={i.lead}>
        <ButtonLink href="/demo">Demo anfragen</ButtonLink>
      </PageHead>

      <Section labelledBy="belegt-title" tight>
        <h2 id="belegt-title" className="type-section">
          Was {i.name} öffentlich dazu sagt.
        </h2>
        <ul className="stack text-body" style={{ marginTop: "1.25rem" }}>
          {i.facts.map((f) => (
            <li key={f.text}>
              {f.text}{" "}
              <a href={f.source.url} className="inline-link" rel="noopener noreferrer" target="_blank">
                Quelle: {f.source.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="page" labelledBy="ablauf-title">
        <h2 id="ablauf-title" className="type-section">
          So läuft es mit dem Wohnungsfinder.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <CheckList items={i.flow} />
          <p>
            <strong>Stand:</strong> {i.status}
          </p>
          <p className="small">{integrationNotice}</p>
        </div>
      </Section>

      {i.felder ? (
        <Section labelledBy="felder-title">
          <h2 id="felder-title" className="type-section">
            Was im Export steht und was nicht.
          </h2>
          <div className="pb-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Angabe</th>
                  <th scope="col">Im Export</th>
                </tr>
              </thead>
              <tbody>
                {i.felder.map((f) => (
                  <tr key={f.angabe}>
                    <td>{f.angabe}</td>
                    <td>{f.imExport}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-body" style={{ marginTop: "1.5rem" }}>
            Wie die Datei aussieht, zeigt das{" "}
            <Link href="/blog/openimmo-schnittstelle-erklaert" className="inline-link">
              Beispiel einer OpenImmo-XML für ein Neubauprojekt, mit Format und Aufbau erklärt
            </Link>
            . Eine vorhandene Datei testen Sie mit dem Werkzeug{" "}
            <Link href="/openimmo-xml-pruefen" className="inline-link">
              OpenImmo-XML prüfen
            </Link>
            .
          </p>
        </Section>
      ) : null}

      <Section labelledBy="faq-title" tone={i.felder ? "page" : undefined}>
        <PanelHead id="faq-title" title={`Fragen zu ${i.name}.`} />
        <div className="panel-body">
          <Faq items={i.faq} />
        </div>
        <p className="text-body" style={{ marginTop: "1.5rem" }}>
          Die Schritte im Dashboard:{" "}
          <Link
            href={i.slug === "openimmo" ? "/anleitungen/openimmo-export-erstellen" : "/anleitungen/crm-anbindung-einrichten"}
            className="inline-link"
          >
            {i.slug === "openimmo" ? "OpenImmo-Export erstellen" : "CRM-Anbindung einrichten"}
          </Link>
          .
        </p>
        <p className="text-body" style={{ marginTop: "1rem" }}>
          Weitere Schnittstellen:{" "}
          {others.map((o, n) => (
            <span key={o.slug}>
              {n > 0 ? ", " : ""}
              <Link href={`/integrationen/${o.slug}`} className="inline-link">
                {o.name}
              </Link>
            </span>
          ))}
          . Überblick unter{" "}
          <Link href="/funktionen/integrationen" className="inline-link">
            Dashboard und CRM
          </Link>
          , Kosten unter{" "}
          <Link href="/preise" className="inline-link">
            Preise
          </Link>
          .
        </p>
      </Section>

      <CtaSection />
    </main>
  );
}
