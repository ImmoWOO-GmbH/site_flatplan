import type { Metadata } from "next";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import TerminWidget from "@/components/site/TerminWidget";
import LeadForm from "@/components/LeadForm";
import { StageHero } from "@/components/site/StageHero";
import { Section, StepRail } from "@/components/site/blocks";
import { IconCalendar, IconMail, IconPhone, IconPin } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Kontakt: Demo des Wohnungsfinders anfragen",
  description:
    "Demo des Wohnungsfinders anfragen: etwa 30 Minuten per Video oder in Grünwald. Per Telefon, E-Mail oder Formular, Antwort meist am nächsten Werktag.",
  path: "/kontakt",
});

const steps = [
  { title: "Anfrage", text: "Formular, E-Mail oder Anruf. Ein paar Eckdaten zum Projekt genügen." },
  { title: "Demo", text: "Etwa 30 Minuten per Video oder in Grünwald, am laufenden Finder." },
  { title: "Angebot", text: "Nach Einheiten und Ansichten, mit klarem Setup- und Lizenzanteil." },
];

export default function Kontakt() {
  return (
    <main>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "ContactPage", name: "Kontakt | flatplan.de", url: `${site.url}/kontakt` },
          breadcrumbs([
            { name: "Start", path: "/" },
            { name: "Kontakt", path: "/kontakt" },
          ]),
        ]}
      />
      <StageHero
        id="kontakt-title"
        crumbs={[{ name: "Start", href: "/" }, { name: "Kontakt" }]}
        eyebrow="Kontakt"
        title="Sehen Sie den Finder an einem laufenden Projekt."
        lead={
          <p>
            Etwa dreißig Minuten, per Video oder bei uns in Grünwald. Wir zeigen den Wohnungsfinder am Bildschirm, besprechen Ihr Vorhaben und sagen ehrlich, ob er
            dazu passt.
          </p>
        }
        actions={
          <>
            <a href="#formular" className="btn btn-primary">
              Zum Formular <span aria-hidden="true" className="arrow-nudge">→</span>
            </a>
            <a href={site.company.phoneHref} className="btn btn-secondary">
              <IconPhone size={18} className="text-brand" /> {site.company.phone}
            </a>
            <a href="/demo" className="btn btn-secondary">
              Demo-Termin wählen
            </a>
          </>
        }
        scene="/images/verkaufsgespraech-tablet.webp"
        sceneAlt="Zwei Personen betrachten im Verkaufsbüro die Fassade eines Neubaus auf einem Tablet"
        scenePosition="60% center"
      />

      <Section id="formular" labelledBy="kontaktwege-title">
        <div className="split">
          <div>
            <p className="eyebrow">Kontaktwege</p>
            <h2 id="kontaktwege-title" className="type-section">
              Schreiben Sie uns, wie es Ihnen passt.
            </h2>
            <ul className="contact-list" style={{ marginTop: "2rem" }}>
              <li>
                <span className="icon-dot" aria-hidden="true">
                  <IconPhone size={18} />
                </span>
                <span>
                  <strong>Telefon</strong>
                  <a href={site.company.phoneHref}>{site.company.phone}</a>
                </span>
              </li>
              <li>
                <span className="icon-dot" aria-hidden="true">
                  <IconMail size={18} />
                </span>
                <span>
                  <strong>E-Mail</strong>
                  <a href={`mailto:${site.company.email}`}>{site.company.email}</a>
                </span>
              </li>
              <li>
                <span className="icon-dot" aria-hidden="true">
                  <IconPin size={18} />
                </span>
                <span>
                  <strong>Adresse</strong>
                  <span className="v">
                    {site.company.legalName}
                    <br />
                    {site.company.street}, {site.company.zip} {site.company.city}
                  </span>
                </span>
              </li>
              <li>
                <span className="icon-dot" aria-hidden="true">
                  <IconCalendar size={18} />
                </span>
                <span>
                  <strong>Antwortzeit</strong>
                  <span className="v">in der Regel innerhalb eines Werktags</span>
                </span>
              </li>
            </ul>
            <p style={{ marginTop: "1.5rem" }}>Support-Zeiten: täglich 8 bis 20 Uhr. Antwort durch das Team von flatplan.</p>
          </div>
          <LeadForm />
        </div>
      </Section>

      <TerminWidget />

      <Section tone="page" labelledBy="ablauf-kontakt-title">
        <h2 id="ablauf-kontakt-title" className="type-section">
          So geht es nach Ihrer Anfrage weiter.
        </h2>
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail steps={steps} />
        </div>
      </Section>
    </main>
  );
}
