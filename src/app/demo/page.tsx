import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import DemoFunnel from "@/components/DemoFunnel";
import { pageMetadata, site } from "@/lib/site";
import { StageHero } from "@/components/site/StageHero";
import { CheckList, ExternalButton, Section } from "@/components/site/blocks";
import { IconPhone } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Demo-Termin wünschen: Wohnungsfinder live erleben",
  description:
    "Terminwunsch für eine Live-Demo des Wohnungsfinders in vier kurzen Schritten. Wir bestätigen persönlich. Oder das Demo-Projekt direkt ausprobieren.",
  path: "/demo",
});

const seen = [
  "Wohnung direkt auf der Fassade anklicken",
  "Status frei, reserviert oder verkauft im Finder",
  "Anfrage mit Wohnungsnummer",
  "Exposé, Preisliste und QR-Code aus einem Datenstand",
  "Dashboard, CRM-Anbindung und Schnittstellen",
];

const prep = [
  "Anzahl der Wohneinheiten und Stand des Projekts",
  "vorhandene Unterlagen wie Grundrisse, Renderings, Aufteilungsplan",
  "eingesetztes CRM, falls vorhanden",
];

export default function Demo() {
  return (
    <main>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebPage", name: "Demo-Termin wünschen | flatplan.de", url: `${site.url}/demo` },
          breadcrumbs([
            { name: "Start", path: "/" },
            { name: "Demo", path: "/demo" },
          ]),
        ]}
      />
      <StageHero
        id="demo-title"
        crumbs={[{ name: "Start", href: "/" }, { name: "Demo" }]}
        eyebrow="Demo"
        title="Wohnungsfinder live erleben."
        lead={<p>Nennen Sie uns Ihre Wunschtermine und, wenn Sie mögen, ein paar Eckdaten zum Projekt. Oder probieren Sie das Demo-Projekt gleich selbst aus.</p>}
        actions={
          <>
            <a href="#termin" className="btn btn-primary">
              Termin wünschen <span aria-hidden="true" className="arrow-nudge">→</span>
            </a>
            <ExternalButton href={site.demoUrl}>Demo-Projekt öffnen</ExternalButton>
          </>
        }
        scene="/images/verkaufsgespraech-tablet.webp"
        sceneAlt="Zwei Personen betrachten im Verkaufsbüro die Fassade eines Neubaus auf einem Tablet"
        scenePosition="60% center"
      />

      <Section id="termin" labelledBy="demo-termin-title">
        <h2 id="demo-termin-title" className="type-section">
          Terminwunsch in vier Schritten.
        </h2>
        <p style={{ marginTop: "1rem", maxWidth: "46rem" }}>
          Das Formular ist ein Terminwunsch, keine Buchung. Wir prüfen Ihre Vorschläge und bestätigen den Termin persönlich. Welche Unterlagen später helfen, steht unter{" "}
          <Link href="/ablauf" className="inline-link">Ablauf und Unterlagen</Link>.
        </p>
        <div className="split" style={{ marginTop: "2.5rem", alignItems: "start" }}>
          <DemoFunnel />
          <div>
            <Image src="/images/demo-projekt-screenshot.webp" alt="Demo-Projekt Hafentürme im Wohnungsfinder mit farbig markiertem Wohnungsstatus" width={1600} height={1000} sizes="(min-width: 1024px) 50vw, 100vw" style={{ width: "100%", height: "auto", borderRadius: 12, marginBottom: "2rem" }} />
            <h3 className="type-card">Was Sie in der Demo sehen</h3>
            <CheckList items={seen} className="" />
            <h3 className="type-card" style={{ marginTop: "2rem" }}>Was uns vorab hilft</h3>
            <CheckList items={prep} />
            <p className="small text-body" style={{ marginTop: "1.5rem" }}>
              Alle Angaben zum Projekt sind freiwillig. Wir setzen für dieses Formular keine Cookies. Kampagnen-Parameter aus dem Link (utm_*) werden mit der Anfrage übertragen.
            </p>
            <p style={{ marginTop: "1.5rem" }}>
              <a href={site.company.phoneHref} className="btn btn-secondary">
                <IconPhone size={18} className="text-brand" /> {site.company.phone}
              </a>
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
