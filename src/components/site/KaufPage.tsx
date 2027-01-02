import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { ButtonLink, CheckList, IconCard, PageHead, PanelHead, Section, StepRail } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { BedarfsCheck } from "@/components/site/BedarfsCheck";

export type KaufPageProps = {
  name: string;
  path: string;
  title: string;
  lead: string;
  offerTitle: string;
  offer: { title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  checkTitle: string;
  checks: string[];
  links: { href: string; label: string }[];
  faq: FaqItem[];
  /** Kürze-Box: 2-3 Sätze aus belegten Angaben dieser Seite */
  summary: string;
  /** Quellen: Seiten oder Normen, auf die sich die Angaben stützen */
  sources: { href: string; label: string }[];
};

export function KaufPage(p: KaufPageProps) {
  const t = trail([{ name: p.name, path: p.path }]);
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(p.faq)]} />
      <PageHead crumbs={t.visible} title={p.title} lead={p.lead}>
        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <ButtonLink href="/demo">Demo anfragen</ButtonLink>
          <ButtonLink href="/preise" variant="secondary">
            Tarife ansehen
          </ButtonLink>
        </div>
      </PageHead>

      <Section tone="soft" labelledBy="kurz-title">
        <div className="kurz-box">
          <h2 id="kurz-title">Kurz gesagt</h2>
          <p>{p.summary}</p>
          <p className="kauf-stand">Stand: 18.12.2026 · Redaktion flatplan.de</p>
        </div>
        <nav className="kauf-toc" aria-label="Inhaltsverzeichnis" style={{ marginTop: "1.25rem" }}>
          <strong>Auf dieser Seite</strong>
          <ul>
            <li><a href="#angebot-title">{p.offerTitle.replace(/\.$/, "")}</a></li>
            <li><a href="#ablauf-title">{p.stepsTitle.replace(/\.$/, "")}</a></li>
            <li><a href="#check-title">{p.checkTitle.replace(/\.$/, "")}</a></li>
            <li><a href="#bedarf-title">Bedarfs-Check</a></li>
            <li><a href="#faq-title">Häufige Fragen</a></li>
            <li><a href="#quellen-title">Quellen</a></li>
          </ul>
        </nav>
      </Section>

      <Section labelledBy="angebot-title">
        <PanelHead id="angebot-title" title={p.offerTitle} />
        <div className="panel-body grid grid-3">
          {p.offer.map((o) => (
            <IconCard key={o.title} icon={<span aria-hidden="true">✓</span>} title={o.title} text={o.text} />
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="ablauf-title">
        <PanelHead id="ablauf-title" title={p.stepsTitle} />
        <div className="panel-body" style={{ marginTop: "2rem" }}>
          <StepRail steps={p.steps} />
        </div>
      </Section>

      <Section labelledBy="check-title">
        <h2 id="check-title" className="type-section">
          {p.checkTitle}
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <CheckList items={p.checks} />
          <p>
            Mehr dazu:{" "}
            {p.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 ? ", " : ""}
                <Link href={l.href} className="inline-link">
                  {l.label}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </Section>

      <Section tone="soft" labelledBy="bedarf-title">
        <h2 id="bedarf-title" className="type-section">
          Bedarfs-Check: in drei Fragen zum Terminwunsch.
        </h2>
        <div style={{ marginTop: "1.25rem" }}>
          <BedarfsCheck />
        </div>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <PanelHead id="faq-title" title="Häufige Fragen." />
        <div className="panel-body">
          <Faq items={p.faq} />
        </div>
      </Section>

      <Section labelledBy="quellen-title">
        <h2 id="quellen-title" className="type-section">
          Quellen.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <p>
            Die Angaben dieser Seite stützen sich auf unsere eigenen Seiten:{" "}
            {p.sources.map((l, i) => (
              <span key={l.href}>
                {i > 0 ? ", " : ""}
                <Link href={l.href} className="inline-link">
                  {l.label}
                </Link>
              </span>
            ))}
            . Stand 18.12.2026.
          </p>
        </div>
      </Section>

      <PassendDazu path={p.path} />
      <CtaSection />
    </main>
  );
}
