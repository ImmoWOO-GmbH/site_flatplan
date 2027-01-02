import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, PointList, Section, SplitImage, StepRail } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { PraxisLinks } from "@/components/site/PraxisLinks";
import { IconBuilding, IconCalendar, IconChart, IconClock, IconExpose, IconKey, IconLayers, IconLeads, IconQr } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Neubau-Vorverkauf digital: Software für den Vertrieb",
  description:
    "Vorverkauf ohne PDF-Preisliste: Status einmal pflegen, überall live. Warteliste, Reservierung, Exposé und Auswertung in einem Ablauf.",
  path: "/use-cases/neubauvertrieb",
});

const t = trail([{ name: "Neubau-Vorverkauf", path: "/use-cases/neubauvertrieb" }]);

const steps = [
  { title: "Unterlagen sichten", text: "Pläne, CAD, Fotos, Wohnungsliste. Nach der ersten Sichtung sagen wir, was verwertbar ist." },
  { title: "Modell und Bilder", text: "3D-Modell, Renderings, fehlende Grundrisse, 360°-Panoramen." },
  { title: "Finder einrichten", text: "Wohnungen auf der Fassade, Etagen, Texte, Exposé-Gate, Domain." },
  { title: "Vertriebsstart", text: "Projektseite, Portale, Bauzaun-QR. Optional mit Warteliste vorab." },
  { title: "Laufender Betrieb", text: "Sie pflegen Status und Preise, wir Hosting und Updates." },
];

const phases = [
  {
    icon: <IconClock size={20} />,
    title: "Warteliste",
    text: "Vor dem Vertriebsstart sammelt die Projektseite mit Countdown Kontakte per Double-Opt-in. Interessenten merken sich schon Wohnungen.",
    href: "/blog/warteliste-launch-strategie",
    link: "Warteliste und Launch-Strategie",
  },
  {
    icon: <IconQr size={20} />,
    title: "Launch",
    text: "Am Starttag geht die Nachricht an die bestätigte Liste. Bauzaun, Anzeigen und Portale führen per QR-Code und UTM direkt zur Wohnung.",
    href: "/blog/digitaler-bauzaun-qr-marketing",
    link: "Bauzaun-Marketing mit QR-Code",
  },
  {
    icon: <IconKey size={20} />,
    title: "Reservierung",
    text: "Der Vertrieb setzt den Status im Dashboard. Fassade, Exposé und QR-Seite zeigen die Reservierung sofort, das Protokoll hält fest, wer sie gesetzt hat.",
    href: "/blog/reservierung-neubauwohnung-ablauf",
    link: "Reservierung im Neubau",
  },
  {
    icon: <IconExpose size={20} />,
    title: "Notar",
    text: "Bis zum Beurkundungstermin bleibt die Wohnung reserviert. Nach dem Kaufvertrag wechselt sie auf verkauft, und der Stand für die Bank stimmt.",
    href: "/blog/bautraegervertrag-ablauf-notar",
    link: "Vom Interessenten zum Notartermin",
  },
  {
    icon: <IconLeads size={20} />,
    title: "Restvermarktung",
    text: "Für die letzten Einheiten arbeiten Suchagent und Preis-Alarm: Wer eine vergebene Wohnung wollte, erfährt, wenn sie wieder frei wird.",
    href: "/blog/neubau-restvermarktung",
    link: "Restvermarktung im Neubau",
  },
];

const sales = [
  {
    icon: <IconClock size={18} />,
    title: "Warteliste, wenn der Start später liegt",
    text: "Countdown und Double-Opt-in auf der Projektseite. Am Starttag geht die Nachricht an eine bestätigte Liste.",
  },
  {
    icon: <IconQr size={18} />,
    title: "Alle Kanäle führen zur Wohnung",
    text: "Bauzaun, Anzeige, Newsletter, Portal: Der Klick landet in derselben Wohnung, der Kanal steht an der Anfrage.",
  },
  {
    icon: <IconLeads size={18} />,
    title: "Anfragen mit Bezug",
    text: "Merkliste, Exposé-Gate und Board im Dashboard. Jede Anfrage trägt die Wohnungsnummer.",
  },
  {
    icon: <IconChart size={18} />,
    title: "Auswertung ohne Cookie",
    text: "Aufrufe, geöffnete Wohnungen und Anfragen je Kanal. Als Wochenbericht, ohne Banner und ohne IP-Speicherung.",
  },
];

const faq: FaqItem[] = [
  {
    q: "Wie verkaufe ich Wohnungen vor Baubeginn?",
    a: "Käufer brauchen eine konkrete Vorstellung der Wohnung: Lage im Haus, Grundriss, Preis, Verfügbarkeit. Der Wohnungsfinder zeigt das aus 3D-Modell und Plänen, bevor gebaut wird. Dazu kommen Warteliste, Bauzaun-QR und Anfragen mit Wohnungsnummer.",
  },
  {
    q: "Was ist der Unterschied zur PDF-Preisliste?",
    a: "Die PDF ist ein Stand von gestern. Im Finder pflegen Sie den Status einmal im Dashboard, und Fassade, Exposé und QR-Seite zeigen ihn sofort. Eine Preisliste als CSV oder Excel exportieren Sie bei Bedarf aus denselben Daten.",
  },
  {
    q: "Ersetzt der Finder eine Reservierungsvereinbarung?",
    a: "Nein. Der Status im Finder zeigt, dass eine Wohnung reserviert ist. Die Vereinbarung selbst schließen Sie wie bisher. Das ist keine Rechtsberatung, die Gestaltung klären Sie mit Ihrer Rechtsberatung oder dem Notar.",
  },
  {
    q: "Brauchen wir ein CRM?",
    a: "Nein. Anfragen landen im Board des Dashboards. Nutzen Sie onOffice, Propstack oder Flowfact, binden wir es optional an.",
  },
  {
    q: "Wie lange dauert die Einrichtung?",
    a: "Das hängt von der Zahl der Einheiten und Ansichten und vom vorhandenen Material ab. Den Zeitplan legen wir nach der Sichtung Ihrer Unterlagen fest.",
  },
  {
    q: "Können wir den Finder in unsere Website einbinden?",
    a: "Ja, per iframe in die bestehende Projektwebsite oder unter einer eigenen Domain je Projekt.",
  },
  {
    q: "Wie erfahren wir, welcher Kanal wirkt?",
    a: "Über UTM-Parameter und QR-Codes je Projekt und Wohnung. Die Auswertung zeigt Aufrufe und Anfragen je Kanal, ohne Cookie-Banner und ohne IP-Speicherung.",
  },
];

export default function AblaufPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="ablauf-title"
        crumbs={t.visible}
        eyebrow="Neubau-Vorverkauf"
        title="Software für den Neubau-Vorverkauf, von der Warteliste bis zum Notar."
        lead={
          <p>
            Digitaler Neubauvertrieb heißt: Status einmal pflegen, überall live. Sie liefern Pläne und Wohnungsliste, wir erstellen Modell und Renderings und richten den Finder
            für Ihr Bauvorhaben ein, auf Ihrer Website oder unter eigener Domain.
          </p>
        }
        actions={<ButtonLink href="/demo">Projekt besprechen</ButtonLink>}
        scene="/images/bauzaun-qr-scan.webp"
        sceneAlt="Passantin scannt einen QR-Code am Bauzaun eines Neubauprojekts"
        scenePosition="center 35%"
        cards={[
          { title: "Warteliste", text: "Kontakte vor dem Start.", icon: <IconClock size={28} /> },
          { title: "Live-Status", text: "Einmal pflegen, überall sichtbar.", icon: <IconLayers size={28} /> },
          { title: "Anfragen", text: "Mit Wohnungsnummer.", icon: <IconLeads size={28} /> },
        ]}
      />

      <Section labelledBy="phasen-title">
        <PanelHead
          id="phasen-title"
          eyebrow="Phasen des Vorverkaufs"
          title="Vorverkauf von Wohnungen digital, Phase für Phase."
          aside={
            <p>
              Den Gesamtüberblick gibt der{" "}
              <Link href="/blog/neubau-vermarkten-leitfaden" className="inline-link">
                Leitfaden Neubau vermarkten
              </Link>
              .
            </p>
          }
        />
        <div className="panel-body grid grid-3">
          {phases.map((p) => (
            <IconCard key={p.title} icon={p.icon} title={p.title} text={p.text}>
              <p style={{ marginTop: "0.75rem" }}>
                <Link href={p.href} className="inline-link">
                  {p.link}
                </Link>
              </p>
            </IconCard>
          ))}
        </div>
      </Section>

      <SplitImage
        id="status-title"
        tone="page"
        eyebrow="Reservierungsmanagement"
        title="Ein Status je Wohnung statt vieler Listen."
        image="/images/expose-preisliste.webp"
        imageAlt="Ausgedruckte Preisliste und Exposé eines Neubauprojekts auf dem Schreibtisch"
        reverse
      >
        <p>
          Im klassischen Vorverkauf gibt es den Stand mehrfach: in der Excel des Vertriebs, in der PDF-Preisliste, beim Makler, auf dem Portal. Jede Reservierung muss an all
          diesen Stellen nachgezogen werden, und dazwischen entstehen Fehler.
        </p>
        <p>
          Im Wohnungsfinder gibt es den Status einmal. Frei, reserviert, verkauft gilt gleichzeitig für Fassade, Etagenplan, Exposé, QR-Seite und Export. Wer ihn ändern darf,
          regeln Rollen im Dashboard.
        </p>
        <CheckList items={["Status frei, reserviert, verkauft", "Rollen und Änderungsprotokoll", "Preisliste als CSV/Excel, OpenImmo-Export"]} />
        <p>
          Warum die PDF ausgedient hat:{" "}
          <Link href="/blog/pdf-preisliste-ersetzen" className="inline-link">
            PDF-Preisliste ersetzen
          </Link>
          .
        </p>
      </SplitImage>

      <Section labelledBy="schritte-title">
        <PanelHead
          id="schritte-title"
          eyebrow="Einführung"
          title="Fünf Schritte bis zum laufenden Finder."
          aside={<p>Wie lange es dauert, hängt von der Zahl der Einheiten und Ansichten und vom vorhandenen Material ab. Den Zeitplan legen wir nach der Sichtung fest.</p>}
        />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail steps={steps} />
        </div>
      </Section>

      <Section tone="page" labelledBy="vertrieb-title">
        <div className="split">
          <div>
            <p className="eyebrow">Nach dem Start</p>
            <h2 id="vertrieb-title" className="type-section">
              Was im laufenden Vertrieb passiert.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Der Finder wird zum Mittelpunkt der Vermarktung. Alle Wege führen zur konkreten Wohnung, alle Anfragen ins Dashboard.
            </p>
            <p className="text-body" style={{ marginTop: "1rem", lineHeight: 1.7 }}>
              Wie Sie Kampagnen messen, steht im Artikel{" "}
              <Link href="/blog/neubau-kampagnen-utm-tracking" className="inline-link">
                UTM-Tracking für Neubau-Kampagnen
              </Link>
              . Software im Überblick: <Link href="/vertriebssoftware-bautraeger" className="inline-link">Vertriebssoftware für Bauträger</Link>, <Link href="/verfuegbarkeitsliste-neubau-online" className="inline-link">Verfügbarkeitsliste online</Link>. Mehr zu Anfragen mit Wohnungsnummer unter{" "}
              <Link href="/funktionen/lead-generierung" className="inline-link">
                Lead-Generierung
              </Link>
              .
            </p>
          </div>
          <PointList items={sales} />
        </div>
      </Section>

      <Section labelledBy="termine-title">
        <PanelHead id="termine-title" eyebrow="Beratung" title="Vom Klick zum Gespräch." />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconExpose size={20} />} title="Exposé nach Double-Opt-in">
            <p>
              Das Exposé je Wohnung zeigt Preis und Status von heute. Es geht erst nach Bestätigung der Adresse raus. Mehr unter{" "}
              <Link href="/funktionen/pdf-expose" className="inline-link">
                PDF-Exposé
              </Link>
              .
            </p>
          </IconCard>
          <IconCard icon={<IconCalendar size={20} />} title="Besichtigungstermine">
            <p>
              Interessenten buchen Termine direkt in der Wohnungsansicht und erhalten eine Kalenderdatei. Ohne Musterwohnung hilft der{" "}
              <Link href="/use-cases/virtuelle-besichtigung" className="inline-link">
                virtuelle Rundgang
              </Link>
              .
            </p>
          </IconCard>
          <IconCard
            icon={<IconBuilding size={20} />}
            title="Im Verkaufsbüro"
            text="Derselbe Finder läuft auf dem Bildschirm im Verkaufsbüro, auf dem Tablet im Gespräch und auf dem Smartphone des Käufers."
          />
        </div>
      </Section>

      <SplitImage
        id="material-title"
        tone="page"
        eyebrow="Material"
        title="Keine Renderings vorhanden? Kein Problem."
        image="/images/neubau-loggien.webp"
        imageAlt="Detail einer Neubaufassade mit Loggien"
        reverse
      >
        <p>
          Die Immowoo Group erstellt 3D-Modelle und Renderings selbst. Vorhandene Bilder und Pläne bereiten wir auf, damit Fassade, Etagen und Grundrisse zueinander passen.
        </p>
        <CheckList items={["Fassadenrenderings in Desktop- und Mobilvariante", "Grundrisse in einheitlichem Strichbild", "360°-Panoramen aus dem Modell"]} />
      </SplitImage>

      <Section labelledBy="faq-title">
        <PanelHead
          id="faq-title"
          eyebrow="Häufige Fragen"
          title="Fragen zum digitalen Vorverkauf."
          aside={
            <ButtonLink href="/features" variant="text">
              Alle Funktionen
            </ButtonLink>
          }
        />
        <div className="panel-body">
          <Faq items={faq} />
        </div>
      </Section>

      <PraxisLinks page="/use-cases/neubauvertrieb" />

      <PassendDazu path="/use-cases/neubauvertrieb" />
      <CtaSection />
    </main>
  );
}
