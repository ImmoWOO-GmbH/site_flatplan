import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, PointList, Section, SplitImage } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { PraxisLinks } from "@/components/site/PraxisLinks";
import { IconAward, IconCrm, IconFacade, IconGlobe, IconKey, IconLayers, IconLeads, IconPalette, IconShield } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Neubauprojekte als Makler digital vermarkten",
  description:
    "Für Makler im Neubau: ein Wohnungsfinder je Projekt, Status für alle Partner gleich, Anfragen direkt ins CRM. Kein Doppelreservieren mehr.",
  path: "/branchen/immobilienmakler",
});

const t = trail([{ name: "Makler", path: "/branchen/immobilienmakler" }]);

const points = [
  {
    icon: <IconPalette size={18} />,
    title: "Ein Projekt, ein Finder",
    text: "In der Marke des Bauträgers oder Ihres Büros, auf Wunsch mit eigener Domain je Projekt. Der Finder zeigt, dass Sie Neubau können.",
  },
  {
    icon: <IconLeads size={18} />,
    title: "Die Wohnung in jeder Anfrage",
    text: "Merkliste, Exposé-Gate und Board im Dashboard. onOffice, Propstack oder Flowfact binden wir an, wenn Ihr Büro eines nutzt.",
  },
  {
    icon: <IconGlobe size={18} />,
    title: "Dieselbe Ansicht überall",
    text: "Am Besprechungstisch, am Bauzaun und auf dem Smartphone des Käufers. Kein Medienbruch zwischen Pitch, Vermarktung und Besichtigung.",
  },
];

const partners = [
  {
    icon: <IconLayers size={20} />,
    title: "Ein Status für alle",
    text: "Bauträger, Ihr Büro und weitere Vertriebspartner arbeiten im selben Datenstand. Reserviert ein Partner, sehen alle anderen und die Käufer das sofort.",
  },
  {
    icon: <IconKey size={20} />,
    title: "Rollen je Partner",
    text: "Jeder Partner sieht und ändert nur, was zu ihm gehört. Wer reservieren darf und wer nur lesen, legen Sie im Dashboard fest.",
  },
  {
    icon: <IconShield size={20} />,
    title: "Nachvollziehbar",
    text: "Jede Statusänderung steht im Änderungsprotokoll mit Zeitpunkt und Nutzer. Bei Rückfragen zur Vergabe ist klar, wer wann was gesetzt hat.",
  },
];

const faq: FaqItem[] = [
  {
    q: "Ist flatplan eine Maklersoftware?",
    a: "flatplan ersetzt kein Makler-CRM. Es ist der Wohnungsfinder für Neubauprojekte: Fassade, Etagen, Grundrisse, Live-Status, Anfragen und Exposé. Ihr CRM bleibt, die Anbindung an onOffice, Propstack oder Flowfact ist optional.",
  },
  {
    q: "Wie vermeiden wir Doppelreservierungen mit mehreren Partnern?",
    a: "Alle Partner arbeiten im selben Datenstand. Eine Reservierung ist sofort für alle und auf der Fassade sichtbar, und das Änderungsprotokoll zeigt, wer sie gesetzt hat.",
  },
  {
    q: "Welche Daten gehen ins CRM?",
    a: "Anfragen mit Kontaktdaten, Wohnungsnummer und Merkliste. Für eigene Systeme gibt es zusätzlich Webhook und eine lesende REST-API.",
  },
  {
    q: "Kann der Finder in der Marke des Bauträgers erscheinen?",
    a: "Ja. Der Finder erscheint in Ihrer Marke oder der des Bauträgers, eingebettet per iframe in die Projektwebsite oder unter einer eigenen Domain.",
  },
  {
    q: "Können wir den Finder im Pitch zeigen?",
    a: "Ja, die Live-Demo zeigt einen laufenden Finder an einem echten Projekt. Für ein konkretes Mandat erstellt die Immowoo Group 3D-Modell und Renderings aus den Plänen.",
  },
  {
    q: "Was passiert nach dem Abverkauf?",
    a: "Der Vertrag läuft so lange wie das Projekt. Ist die letzte Einheit verkauft, archivieren wir den Finder oder er bleibt als Dokumentation bestehen.",
  },
  {
    q: "Gibt es einen Tarif für mehrere Projekte?",
    a: "Ja, den Tarif Mandate: ein Finder je Mandat, Rollen über alle Projekte und eine lesende API für Ihre Systeme. Das Angebot erstellen wir nach der Demo.",
  },
];

export default function MaklerPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="makler-title"
        crumbs={t.visible}
        eyebrow="Für Makler"
        title="Neubauprojekte als Makler vermarkten, mit einem Status für alle."
        lead={
          <p>
            Bauträger vergleichen, wer den Vorverkauf führen kann. Sie bringen den Wohnungsfinder mit: eine fertige Projektansicht, in der jede Wohnung ihren Status hat, für
            Sie, den Bauträger und jeden weiteren Vertriebspartner.
          </p>
        }
        actions={<ButtonLink href="/demo">Demo anfragen</ButtonLink>}
        scene="/images/makler-praesentation.webp"
        sceneAlt="Makler präsentiert einem Bauträger ein Neubauprojekt am Bildschirm"
        scenePosition="60% center"
        cards={[
          { title: "Im Pitch zeigen", text: "Statt Konzept auf Papier.", icon: <IconAward size={28} /> },
          { title: "Ihre Marke", text: "Oder die des Bauträgers.", icon: <IconPalette size={28} /> },
          { title: "Anfragen mit WE", text: "Direkt im Dashboard.", icon: <IconFacade size={28} /> },
        ]}
      />

      <Section labelledBy="vorteil-title">
        <div className="split">
          <div>
            <p className="eyebrow">Im Mandat</p>
            <h2 id="vorteil-title" className="type-section">
              Vom Pitch bis zur letzten Wohnung mit demselben Werkzeug.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Für Büros mit mehreren Neubauprojekten gibt es den Tarif Mandate: ein Finder je Mandat, Rollen über alle Projekte und eine lesende API für Ihre Systeme.
            </p>
            <div className="actions">
              <ButtonLink href="/preise" variant="text">
                Tarife ansehen
              </ButtonLink>
            </div>
          </div>
          <PointList items={points} />
        </div>
      </Section>

      <Section tone="page" labelledBy="partner-title">
        <PanelHead
          id="partner-title"
          eyebrow="Mehrere Vertriebspartner"
          title="Mehrere Partner, eine Wahrheit über jede Wohnung."
          aside={
            <p>
              Wie Bauträger und Makler die Zusammenarbeit regeln, beschreibt der Artikel{" "}
              <Link href="/blog/makler-neubauvertrieb-zusammenarbeit" className="inline-link">
                Bauträger und Makler im Neubauvertrieb
              </Link>
              .
            </p>
          }
        />
        <div className="panel-body grid grid-3">
          {partners.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <SplitImage
        id="doppel-title"
        eyebrow="Doppelreservierungen"
        title="Keine Wohnung zweimal vergeben."
        image="/images/vertriebsteam-buero.webp"
        imageAlt="Vertriebsteam im Büro bespricht den Stand eines Neubauprojekts"
      >
        <p>
          Doppelreservierungen entstehen, wenn mehrere Listen parallel gepflegt werden: eine Excel beim Bauträger, eine im Maklerbüro, eine PDF-Preisliste beim Partner. Bis
          alle denselben Stand haben, hat ein zweiter Interessent schon eine Zusage bekommen.
        </p>
        <p>
          Im Wohnungsfinder gibt es nur einen Status je Wohnung. Wer reserviert, ändert ihn für alle gleichzeitig, auch auf der Fassade, im Exposé und auf der QR-Seite am
          Bauzaun. Wer leer ausgeht, trägt sich in den Suchagenten ein und erfährt, wenn die Wohnung wieder frei wird.
        </p>
        <CheckList items={["Ein Status für Bauträger, Büro und Partner", "Änderungsprotokoll je Wohnung", "Suchagent und Preis-Alarm für Nachrücker"]} />
        <p>
          Mehr zum Ablauf im Artikel{" "}
          <Link href="/blog/reservierung-neubauwohnung-ablauf" className="inline-link">
            Reservierung im Neubau
          </Link>
          .
        </p>
      </SplitImage>

      <Section tone="page" labelledBy="crm-title">
        <div className="split">
          <div>
            <p className="eyebrow">CRM-Übergabe</p>
            <h2 id="crm-title" className="type-section">
              Anfragen landen dort, wo Ihr Büro arbeitet.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Eine Maklersoftware für den Neubau muss nicht alles selbst können. Sie muss die Anfrage mit der richtigen Wohnung an Ihr CRM übergeben.
            </p>
          </div>
          <PointList
            items={[
              {
                icon: <IconCrm size={18} />,
                title: "onOffice, Propstack, Flowfact",
                text: (
                  <>
                    Anfragen mit Wohnungsnummer und Merkliste gehen optional direkt in Ihr CRM. Was übertragen wird, steht unter{" "}
                    <Link href="/funktionen/integrationen" className="inline-link">
                      Integrationen
                    </Link>
                    .
                  </>
                ),
              },
              {
                icon: <IconLeads size={18} />,
                title: "Saubere Kontakte",
                text: (
                  <>
                    Das Exposé geht erst nach Double-Opt-in raus. So kommen bestätigte Adressen ins CRM. Mehr dazu unter{" "}
                    <Link href="/funktionen/pdf-expose" className="inline-link">
                      PDF-Exposé
                    </Link>
                    .
                  </>
                ),
              },
              {
                icon: <IconLayers size={18} />,
                title: "Portale per OpenImmo",
                text: (
                  <>
                    Einheiten exportieren Sie per OpenImmo an Portale, aus denselben Daten wie der Finder. Hintergrund im Artikel{" "}
                    <Link href="/blog/openimmo-schnittstelle-erklaert" className="inline-link">
                      OpenImmo-Schnittstelle erklärt
                    </Link>
                    .
                  </>
                ),
              },
            ]}
          />
        </div>
      </Section>

      <SplitImage
        id="praxis-title"
        eyebrow="Aus der Praxis"
        title="Wie ein Maklerbüro damit Mandate gewinnt."
        image="/images/neubau-fassade-sued.webp"
        imageAlt="Fassade eines Neubaus mit Loggien"
        objectPosition="center 30%"
        reverse
      >
        <p>Auf der Referenzseite beschreiben wir, wie ein Münchner Maklerbüro den Finder Bauträgern vorlegt und welche Rolle er bei neuen Exklusivmandaten spielte.</p>
        <CheckList items={["Projektansicht als Teil der Präsentation", "Anfragen mit Merkliste im Dashboard"]} />
        <p>
          <ButtonLink href="/referenzen#hm" variant="text">
            Zur Referenz
          </ButtonLink>
        </p>
      </SplitImage>

      <Section tone="page" labelledBy="faq-title">
        <PanelHead
          id="faq-title"
          eyebrow="Häufige Fragen"
          title="Fragen von Maklerbüros."
          aside={
            <p>
              Für die Vermarktung insgesamt:{" "}
              <Link href="/blog/neubau-vermarkten-leitfaden" className="inline-link">
                Leitfaden Neubau vermarkten
              </Link>
              . Weitere Leistungen für Makler, von Fotografie bis Vermietung, bündelt{" "}
              <a href="https://fotoestate.de/leistungen-fuer-makler?utm_source=flatplan&utm_medium=referral&utm_campaign=makler-buendel" className="inline-link">
                FotoEstate auf einer Seite
              </a>
              .
            </p>
          }
        />
        <div className="panel-body">
          <Faq items={faq} />
        </div>
      </Section>

      <PraxisLinks page="/branchen/immobilienmakler" />

      <PassendDazu path="/branchen/immobilienmakler" />
      <CtaSection />
    </main>
  );
}
