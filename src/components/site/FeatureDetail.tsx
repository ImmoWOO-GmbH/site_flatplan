import type { ReactNode } from "react";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { softwareSchema } from "@/lib/software-schema";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero, type StageCard } from "./StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, Section, SplitImage, StepRail } from "./blocks";
import { Faq } from "./Faq";
import { CtaSection } from "./CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

export type FeatureCard = { icon: ReactNode; title: string; text: string };

export type FeatureDetailProps = {
  path: string;
  crumbName: string;
  eyebrow: string;
  title: string;
  lead: string;
  utm: string;
  scene: string;
  sceneAlt: string;
  heroCards: StageCard[];
  /** Alltagsfall mit Ansicht, direkt unter dem Kopf (optional). */
  intro?: ReactNode;
  /** Hauptabschnitt: Karten mit Funktionen. */
  mainTitle: string;
  mainAside?: string;
  cards: FeatureCard[];
  /** Ablauf in Schritten (optional). */
  stepsTitle?: string;
  steps?: { title: string; text: string }[];
  /** Zweiter Abschnitt mit Bild und Liste. */
  split?: { title: string; image: string; imageAlt: string; text: string; items: string[]; reverse?: boolean };
  limitsTitle?: string;
  limits: string[];
  faq: FaqItem[];
  faqTitle: string;
  related: { href: string; label: string }[];
  ctaTitle: string;
};

/** Gemeinsames Gerüst der Funktionsseiten: Hero, Funktionen, Ablauf, Grenzen, FAQ, Demo. */
export function FeatureDetail(p: FeatureDetailProps) {
  const t = trail([
    { name: "Funktionen", path: "/features" },
    { name: p.crumbName, path: p.path },
  ]);
  return (
    <main>
      <JsonLd data={[t.schema, softwareSchema(p.path), faqSchema(p.faq)]} />
      <StageHero
        id="fd-title"
        crumbs={t.visible}
        eyebrow={p.eyebrow}
        title={p.title}
        lead={<p>{p.lead}</p>}
        actions={
          <>
            <ButtonLink href={`/demo?utm_source=website&utm_medium=funktion&utm_campaign=${p.utm}`}>Demo anfragen</ButtonLink>
            <ButtonLink href="/features" variant="secondary">
              Alle Funktionen
            </ButtonLink>
          </>
        }
        scene={p.scene}
        sceneAlt={p.sceneAlt}
        cards={p.heroCards}
      />

      {p.intro}

      <Section tone={p.intro ? "page" : undefined} labelledBy="fd-main-title">
        <PanelHead id="fd-main-title" title={p.mainTitle} aside={p.mainAside ? <p>{p.mainAside}</p> : undefined} />
        <div className="panel-body grid grid-3">
          {p.cards.map((c) => (
            <IconCard key={c.title} icon={c.icon} title={c.title} text={c.text} />
          ))}
        </div>
      </Section>

      {p.steps ? (
        <Section tone="page" labelledBy="fd-steps-title">
          <PanelHead id="fd-steps-title" title={p.stepsTitle ?? "So läuft es ab."} />
          <div className="panel-body" style={{ marginTop: "3rem" }}>
            <StepRail steps={p.steps} />
          </div>
        </Section>
      ) : null}

      {p.split ? (
        <SplitImage id="fd-split-title" title={p.split.title} image={p.split.image} imageAlt={p.split.imageAlt} reverse={p.split.reverse}>
          <p>{p.split.text}</p>
          <CheckList items={p.split.items} />
        </SplitImage>
      ) : null}

      <Section tone="page" labelledBy="fd-limits-title">
        <h2 id="fd-limits-title" className="type-section">
          {p.limitsTitle ?? "Was Sie wissen sollten."}
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <CheckList items={p.limits} />
          <p>
            Mehr dazu:{" "}
            {p.related.map((r, i) => (
              <span key={r.href}>
                {i ? ", " : ""}
                <Link href={r.href} className="inline-link">
                  {r.label}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </Section>

      <Section labelledBy="fd-faq-title">
        <h2 id="fd-faq-title" className="type-section" style={{ marginBottom: "2rem" }}>
          {p.faqTitle}
        </h2>
        <Faq items={p.faq} />
      </Section>

      <PassendDazu path={p.path} ohne={p.related.map((r) => r.href)} />
      <CtaSection title={p.ctaTitle} />
    </main>
  );
}
