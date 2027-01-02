import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import Link from "next/link";
import { Faq } from "@/components/site/Faq";
import { StageHero } from "@/components/site/StageHero";
import { UseCase } from "@/components/site/UseCase";
import { ButtonLink, IconCard, PanelHead, Section, SplitImage, CheckList, StepRail } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { PraxisLinks } from "@/components/site/PraxisLinks";
import { IconCalendar, IconExpose, IconLeads, IconStar } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Leads mit Wohnungsnummer für Bauträger",
  description:
    "Anfragen mit Wohnungsnummer, passende Nachrücker je Wohnung, QR-Code am Bauzaun, Suchagent und UTM-Auswertung ohne Cookie-Banner.",
  path: "/funktionen/lead-generierung",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Leads", path: "/funktionen/lead-generierung" },
]);

const faqs: FaqItem[] = [
  {
    q: "Was unterscheidet diese Leads von Portal-Anfragen?",
    a: "Eine Anfrage aus dem Wohnungsfinder nennt die Wohnung, die der Interessent offen hatte, seine Merkliste und den Kanal, über den er kam. Ihr Vertrieb muss nicht erst klären, um welches Objekt es geht.",
  },
  {
    q: "Kaufen wir bei flatplan Leads ein?",
    a: "Nein. flatplan verkauft keine Kontakte. Die Anfragen stammen von Interessenten, die Ihr Projekt selbst aufgerufen haben, über Ihre Website, den Bauzaun oder Ihre Kampagnen.",
  },
  {
    q: "Wie funktioniert der QR-Code je Wohnung?",
    a: "Für jedes Projekt und jede Wohnung gibt es einen eigenen Code, druckfähig als SVG. Wer ihn scannt, landet direkt bei der Einheit im Finder. Ein UTM-Parameter hält fest, über welches Medium der Kontakt kam.",
  },
  {
    q: "Was passiert, wenn die Wunschwohnung vergeben ist?",
    a: "Interessenten können einen Suchagenten mit ihren Kriterien anlegen. Wird eine passende Wohnung frei oder ändert sich ein Preis, bekommen sie eine Nachricht.",
  },
  {
    q: "Brauchen wir für die Auswertung einen Cookie-Banner?",
    a: "Die Messung im Finder kommt ohne Cookies und ohne IP-Speicherung aus. Ob Ihre Website insgesamt einen Banner braucht, hängt von den übrigen eingesetzten Diensten ab. Das ist keine Rechtsberatung, im Zweifel klären Sie es mit Ihrem Datenschutzbeauftragten.",
  },
  {
    q: "Wen können wir ansprechen, wenn eine Wohnung wieder frei wird?",
    a: "In der Wohnung sehen Sie offene Anfragen, die diese Wohnung nennen, und Personen, deren Fragebogen zu Budget und Zimmerzahl passt. Die Liste zeigt, wo eine Werbe-Einwilligung fehlt, und verschickt nichts.",
  },
  {
    q: "Welche Felder muss ein Interessent ausfüllen?",
    a: "Die Pflichtfelder legen Sie fest. Für das Exposé ist eine bestätigte E-Mail-Adresse nötig, der Versand folgt nach Double-Opt-in.",
  },
  {
    q: "Landen die Anfragen in unserem CRM?",
    a: "Wenn Sie möchten. Alle Anfragen stehen im Dashboard. Optional übergeben wir sie an onOffice, Propstack oder Flowfact, oder per Webhook an eigene Systeme.",
  },
];

const blocks = [
  {
    icon: <IconStar size={20} />,
    title: "Merkliste vor der Anfrage",
    text: "Interessenten sammeln Favoriten mit vollem Status. Die Merkliste kommt mit der Anfrage, Sie sehen, welche Wohnungen verglichen werden.",
  },
  {
    icon: <IconExpose size={20} />,
    title: "Exposé gegen bestätigte E-Mail",
    text: "Das Exposé geht erst nach Double-Opt-in raus, mit sauber dokumentierter Einwilligung. Wer das PDF möchte, wird ein erreichbarer Kontakt.",
  },
  {
    icon: <IconLeads size={20} />,
    title: "Suchagent und Preis-Alarm",
    text: "Wird eine passende Wohnung frei oder ändert sich der Preis, bekommt der Interessent eine Nachricht. Aus „leider vergeben“ wird eine Warteliste.",
  },
  {
    icon: <IconCalendar size={20} />,
    title: "Board und Termine",
    text: "Anfragen als neu, in Arbeit oder erledigt. Besichtigungstermine mit Kapazität und Kalenderdatei, direkt aus der Wohnungsansicht buchbar.",
  },
];

export default function AnfragenPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <StageHero
        id="anfragen-title"
        crumbs={t.visible}
        eyebrow="Leads für Bauträger"
        title="Leads für Bauträger, die wissen, welche Wohnung gemeint ist."
        lead={
          <p>
            Wer anfragt, hatte eine bestimmte Wohnung offen, und genau diese steht im Datensatz. Ihr Vertrieb ruft zurück und weiß, worüber er spricht.
          </p>
        }
        actions={<ButtonLink href="/demo">Demo anfragen</ButtonLink>}
        scene="/images/bauzaun-qr-scan.webp"
        sceneAlt="Person scannt mit dem Smartphone einen QR-Code am Bauzaun eines Neubaus"
        cards={[
          { title: "WE 2.03 angefragt", text: "3 Zimmer, 84,3 m², Status frei (Beispiel).", icon: <IconLeads size={28} /> },
          { title: "E-Mail bestätigt", text: "Exposé nach Double-Opt-in versendet.", icon: <IconExpose size={28} /> },
          { title: "Termin gebucht", text: "Besichtigung mit Kalenderdatei.", icon: <IconCalendar size={28} /> },
        ]}
      />

      <Section labelledBy="bausteine-title">
        <PanelHead
          id="bausteine-title"
          eyebrow="Bausteine"
          title="Weniger Rückfragen, bessere Gespräche."
          aside={<p>Alle Anfragen landen im Dashboard. Nutzen Sie onOffice, Propstack oder Flowfact, übergeben wir sie dorthin.</p>}
        />
        <div className="panel-body grid grid-4">
          {blocks.map((b) => (
            <IconCard key={b.title} {...b} />
          ))}
        </div>
      </Section>


      <Section tone="page" labelledBy="warum-title">
        <div className="split">
          <div>
            <h2 id="warum-title" className="type-section">
              Warum die Wohnungsnummer den Lead besser macht.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Ein Kontaktformular auf der Projektseite liefert Name und E-Mail. Was der Interessent sucht, erfahren Sie erst im Rückruf.
            </p>
          </div>
          <div className="stack text-body">
            <p>
              Im Wohnungsfinder fragt der Interessent aus der Wohnung heraus an, die er gerade ansieht. Wohnungsnummer, Fläche, Preis und Status gehen mit. Dazu kommt
              die Merkliste: Sie sehen, ob jemand zwischen zwei Dreizimmerwohnungen schwankt oder Erdgeschoss und Dachgeschoss vergleicht.
            </p>
            <p>
              Das erste Gespräch beginnt damit beim konkreten Objekt. Ihr Vertrieb kann priorisieren, wer eine freie Wohnung angefragt hat und wer eine bereits
              reservierte, weil der{" "}
              <Link href="/funktionen/live-status" className="inline-link">
                Reservierungsstatus
              </Link>{" "}
              je Wohnung gepflegt ist. Mehr dazu im Artikel{" "}
              <Link href="/blog/lead-qualitaet-verdoppeln" className="inline-link">
                Lead-Qualität im Neubau verbessern
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section id="nachruecker" labelledBy="nachruecker-title">
        <h2 id="nachruecker-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Eine Reservierung platzt. Die Nachrückliste ist schon da.
        </h2>
        <UseCase
          title="Die Bank des Käufers sagt ab, WE03 soll schnell wieder weg."
          href="/funktionen/fragebogen-und-berichte"
          linkText="So kommt der Fragebogen zum Interessenten"
          shot="interessenten"
          alt="Interessentenliste zur Wohnung WE03 eines Beispielprojekts: eine Anfrage zu dieser Wohnung, zwei passende Personen laut Fragebogen, eine davon ohne Werbe-Einwilligung"
        >
          <p>
            In der Wohnung öffnet „Interessenten“ zwei Listen: offene Anfragen, die genau diese Wohnung nennen, und Personen, deren Fragebogen zu Budget und
            Zimmerzahl passt. Liegt der Preis bis zu 5 % über dem Budget, steht „knapp“ daneben.
          </p>
          <p>
            Erledigte und unbestätigte Anfragen bleiben draußen, ebenso Personen, die der Werbung widersprochen haben. Fehlt eine Werbe-Einwilligung, steht das an
            der Zeile. flatplan verschickt von sich aus nichts, ob Sie jemanden anschreiben dürfen, entscheiden Sie. Die Ansicht zeigt Beispieldaten.
          </p>
        </UseCase>
      </Section>

      <Section tone="page" labelledBy="beispiel-title">
        <div className="split center">
          <div>
            <p className="eyebrow">Beispiel</p>
            <h2 id="beispiel-title" className="type-section">
              So sieht eine Anfrage aus. Ein Beispiel.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Wohnung, Kontaktdaten, Merkliste und Kanal in einem Datensatz. Kein Abgleich mit Excel, kein Nachfragen, welches Objekt gemeint war. Die Werte rechts
              sind Beispieldaten.
            </p>
          </div>
          <article className="card reveal" style={{ padding: "1.5rem" }} aria-label="Beispiel einer Anfrage">
            <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}>
              <p className="type-card">Anfrage zu WE 2.03</p>
              <span className="chip" data-status="frei">
                frei
              </span>
            </div>
            <dl className="glossary" style={{ marginTop: "1rem" }}>
              <div>
                <dt style={{ fontSize: "0.85rem" }}>Wohnung</dt>
                <dd>3 Zimmer · 84,3 m² · 2. OG · 689.000 €</dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.85rem" }}>Merkliste</dt>
                <dd>WE 2.03, WE 3.01, WE 4.02</dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.85rem" }}>Kanal</dt>
                <dd>QR-Code Bauzaun Nord</dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.85rem" }}>Status</dt>
                <dd>E-Mail bestätigt · Exposé versendet · neu</dd>
              </div>
            </dl>
            <p className="small text-body" style={{ marginTop: "0.75rem" }}>
              Beispieldaten
            </p>
          </article>
        </div>
      </Section>


      <Section labelledBy="qr-title">
        <PanelHead
          id="qr-title"
          title="QR-Code je Wohnung und ein klares UTM-Schema."
          aside={
            <p>
              Ein Code je Projekt und je Wohnung, druckfähig als SVG. Jeder Code trägt UTM-Parameter, damit an der Anfrage steht, woher sie kam.
            </p>
          }
        />
        <div className="panel-body">
          <StepRail
            steps={[
              { title: "Code erzeugen", text: "Im Dashboard für das Projekt oder eine einzelne Wohnung, als SVG in jeder Größe." },
              { title: "Kanal benennen", text: "Quelle, Medium und Kampagne, zum Beispiel bauzaun, print und vertriebsstart." },
              { title: "Drucken und platzieren", text: "Bauschild, Flyer, Anzeige, Newsletter oder das Fenster einer Musterwohnung." },
              { title: "Auswerten", text: "Aufrufe, geöffnete Wohnungen und Anfragen je Kanal im Dashboard." },
            ]}
          />
          <p className="text-body" style={{ marginTop: "1.5rem" }}>
            Beispiel: Ein Code am Bauzaun Nord führt auf WE 2.03 und trägt utm_source=bauzaun-nord, utm_medium=qr und utm_campaign=vertriebsstart. Eine Anfrage über
            diesen Code zeigt im Dashboard genau diesen Kanal. Ausführlich erklärt in{" "}
            <Link href="/blog/neubau-kampagnen-utm-tracking" className="inline-link">
              UTM-Tracking für Neubau-Kampagnen
            </Link>{" "}
            und{" "}
            <Link href="/blog/digitaler-bauzaun-qr-marketing" className="inline-link">
              Digitaler Bauzaun mit QR-Codes
            </Link>
            .
          </p>
        </div>
      </Section>

      <SplitImage
        id="suchagent-title"
        title="Suchagent: aus „vergeben“ wird ein Nachrücker."
        image="/images/neubau-loggien.webp"
        imageAlt="Loggien eines Neubaus im Abendlicht"
        reverse
      >
        <p>
          Gerade beliebte Wohnungstypen sind früh reserviert. Statt den Interessenten zu verlieren, legt er einen Suchagenten an: Zimmer, Fläche, Preisrahmen. Wird eine
          passende Wohnung frei, etwa nach einer geplatzten Reservierung, oder ändert sich ein Preis, bekommt er eine Nachricht.
        </p>
        <p>
          Der Suchagent informiert Interessenten selbst, die Liste oben hilft Ihrem Team beim Anruf. Wie Sie beides nutzen, steht in{" "}
          <Link href="/blog/suchagent-neubau-nachruecker" className="inline-link">
            Suchagent im Neubau
          </Link>
          .
        </p>
      </SplitImage>

      <Section tone="page" labelledBy="messung-title">
        <div className="split">
          <div>
            <h2 id="messung-title" className="type-section">
              Messung ohne Cookie-Banner im Finder.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Die Auswertung im Wohnungsfinder arbeitet ohne Cookies und ohne Speicherung von IP-Adressen. Gezählt werden Aufrufe, geöffnete Wohnungen und Anfragen
              je Kanal.
            </p>
          </div>
          <div className="stack text-body">
            <p>
              Damit fällt für die Messung im Finder kein Einwilligungsbanner an, und Sie sehen auch die Besucher, die einen Banner ablehnen würden. Ob Ihre Website
              insgesamt einen Banner braucht, hängt von den übrigen Diensten dort ab, etwa eingebundenen Karten oder Werbepixeln. Das ist keine Rechtsberatung.
            </p>
            <p>
              Hintergründe zu Datenschutz im Immobilienmarketing liefern die Artikel{" "}
              <Link href="/blog/cookie-banner-vermeiden-messung" className="inline-link">
                Messung ohne Cookie-Banner
              </Link>{" "}
              und{" "}
              <Link href="/blog/dsgvo-immobilienmarketing" className="inline-link">
                DSGVO im Immobilienmarketing
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <SplitImage
        id="crm-title"
        eyebrow="CRM optional"
        title="Das Dashboard reicht. Ihr CRM ist willkommen."
        image="/images/verkaufsgespraech-tablet.webp"
        imageAlt="Zwei Personen besprechen eine Wohnung am Tablet"
        objectPosition="60% center"
      >
        <p>Viele Teams arbeiten direkt im Dashboard. Wer bereits ein CRM nutzt, bekommt die Anfragen dort mit allen Angaben hinein.</p>
        <p>Für den direkten Weg steht an der Wohnung der Ansprechpartner von Wohnung oder Haus, mit den Knöpfen „Anrufen“ und „E-Mail“.</p>
        <CheckList items={["onOffice, Propstack, Flowfact", "Webhook für eigene Systeme", "Pflichtfelder nach Ihrer Vorgabe"]} />
        <p>
          <Link href="/funktionen/integrationen" className="inline-link">
            Mehr zur CRM-Anbindung
          </Link>
        </p>
      </SplitImage>

      <Section tone="page" labelledBy="faq-title">
        <div className="split split-4-8">
          <div>
            <h2 id="faq-title" className="type-section">
              Fragen zu Leads im Neubau.
            </h2>
            <p className="text-body" style={{ marginTop: "1rem" }}>
              Wie Exposé-Anfragen entstehen, zeigt der{" "}
              <Link href="/funktionen/pdf-expose" className="inline-link">
                Exposé-Generator
              </Link>
              .
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </Section>

      <PraxisLinks page="/funktionen/lead-generierung" />

      <PassendDazu path="/funktionen/lead-generierung" />
      <CtaSection />
    </main>
  );
}
