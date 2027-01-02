import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { AppShot, AppShotGrid } from "@/components/site/AppShot";
import { StageHero } from "@/components/site/StageHero";
import { UseCase } from "@/components/site/UseCase";
import { ButtonLink, CheckList, IconCard, PanelHead, Section, SplitImage, StepRail } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { IconExpose, IconFacade, IconLeads, IconKey, IconCode, IconBuilding } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Living Configurator: Ausstattung online wählen, mit oder ohne 3D",
  description:
    "Interessenten wählen die Ausstattung im 3D-Modell oder Raum für Raum ohne Modell, sehen die Mehrpreise und senden die Auswahl als Anfrage.",
  path: "/funktionen/living-configurator",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Living Configurator", path: "/funktionen/living-configurator" },
]);

const faq: FaqItem[] = [
  { q: "Was ist der Living Configurator?", a: "Eine optionale Erweiterung des Wohnungsfinders. Interessenten stellen die Wohnung im 3D-Modell selbst zusammen, sehen jeden Aufpreis und die Gesamtsumme und senden die Konfiguration als Anfrage an Ihren Vertrieb." },
  { q: "Was brauche ich dafür?", a: "Für die 3D-Variante ein vorbereitetes 3D-Modell der Wohnung im GLB-Format. Ohne Modell genügen Ihre Optionen mit Mehrpreisen, die Interessenten dann Raum für Raum wählen. Austauschbare Möbel und Varianten müssen im Modell als eigene Objekte vorliegen. Das Modell lädt Ihr Team im Dashboard hoch, Varianten und Preise legen Sie ohne Programmierung an." },
  { q: "Sind die Preise verbindlich?", a: "Nein. Die Zusammenstellung ist unverbindlich. Der Configurator rechnet Wohnungspreis plus Aufpreise, aber keine Steuern, Rabatte oder Vertragsbedingungen. Den Preis prüft der Server bei jeder Anfrage neu aus Ihren Projektdaten." },
  { q: "Gibt es Tag- und Nachtansichten?", a: "Nein. Die Beleuchtung im Configurator ist eine neutrale Studiobeleuchtung. Wohnungsfinder und Sonnenstand-Simulation zeigen den Lichteinfall an anderer Stelle." },
  { q: "Ändert sich etwas für Wohnungen ohne Configurator?", a: "Nein. Der Configurator wird pro Projekt eingeschaltet und Wohnungen einzeln zugeordnet. Alle anderen Wohnungen sehen aus wie zuvor." },
  { q: "Gibt es ein Kundenkonto mit gespeicherten Konfigurationen?", a: "Nein. Jede Konfiguration hat einen eigenen Link, den Interessenten kopieren, teilen und später wieder öffnen können." },
];

export default function LivingConfiguratorPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="lc-title"
        crumbs={t.visible}
        eyebrow="Living Configurator"
        title="Die Wohnung selbst ausstatten, mit oder ohne 3D-Modell."
        lead={
          <p>
            Bodenbelag, Türen, Fliesen oder Möbel: Interessenten probieren aus, sehen sofort den Mehrpreis und senden die fertige Auswahl an Ihren Vertrieb. Im 3D-Modell oder Raum für Raum.
          </p>
        }
        actions={
          <>
            <ButtonLink href="/demo?utm_source=website&utm_medium=funktion&utm_campaign=living-configurator">Demo anfragen</ButtonLink>
            <ButtonLink href="/features" variant="secondary">Alle Funktionen</ButtonLink>
          </>
        }
        scene="/images/neubau-wohnen.webp"
        sceneAlt="Wohnbereich einer Neubauwohnung"
        cards={[
          { title: "Auswählen", text: "Optionen als Karten mit Bild und Preis.", icon: <IconFacade size={28} /> },
          { title: "Preis im Blick", text: "Gesamtsumme live, Server prüft nach.", icon: <IconExpose size={28} /> },
          { title: "Anfragen", text: "Mit allen Positionen an den Vertrieb.", icon: <IconLeads size={28} /> },
        ]}
      />

      <Section id="ohne-3d" labelledBy="ohne3d-title">
        <h2 id="ohne3d-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Ohne 3D-Modell: Raum für Raum durch die Bemusterung.
        </h2>
        <UseCase
          title="Die Bemusterungsliste liegt als PDF vor, und jede Rückfrage landet bei Ihnen."
          href="/blog/sonderwuensche-neubau"
          linkText="Ratgeber: Sonderwünsche im Neubau"
          shot="ausstattungswahl"
          alt="Ausstattungswahl ohne 3D für eine Wohnung eines Beispielprojekts: Schritte Wohnen/Essen, Bad und Zusammenfassung, Bodenbelag und Innentüren mit Mehrpreisen"
        >
          <p>
            Ihr Team legt Kategorien, Optionen, Bilder, Räume und Mehrpreise im Dashboard an. Interessenten gehen Raum für Raum durch, sehen die Summe und am Ende
            eine Zusammenfassung, die sie als Anfrage senden. Ein Hinweistext und das Datum „Auswahl bis“ stehen auf Wunsch darüber.
          </p>
          <p>Die Auswahl ist unverbindlich. Die Ansicht zeigt Beispieldaten.</p>
        </UseCase>
      </Section>

      <Section id="bemusterung" labelledBy="bemusterung-title">
        <h2 id="bemusterung-title" className="type-section">
          Welche Wohnung ist noch nicht bemustert?
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <p>Die Seite „Bemusterung“ im Dashboard listet alle Wohnungen mit Ausstattungswahl, mit Frist und Stand.</p>
          <CheckList
            items={[
              "Eigene Frist je Wohnung oder eine Frist für alle offenen Wohnungen eines Hauses",
              "Ohne eigene Frist gilt das Datum, das im Configurator hinterlegt ist",
              "Interessenten sehen die Frist ihrer Wohnung in der Auswahl ohne 3D",
              "„Festgelegt am“ trägt Ihr Team ein, sobald die Auswahl abgestimmt ist",
            ]}
          />
          <p>Es gehen keine Erinnerungen per E-Mail raus, und nach Ablauf der Frist wird die Auswahl nicht gesperrt.</p>
        </div>
      </Section>

      <Section tone="page" labelledBy="interessent-title">
        <PanelHead id="interessent-title" title="Im 3D-Modell: was Interessenten tun können." aside={<p>Im Browser, ohne App und ohne Plug-in, auf Smartphone, Tablet und Desktop.</p>} />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconBuilding size={20} />} title="Wohnung in 3D erleben" text="Drehen, zoomen und verschieben mit Maus, Touch oder Tastatur. Vorbereitete Perspektiven wie Blick Wohnbereich, sofern das Modell sie mitbringt." />
          <IconCard icon={<IconFacade size={20} />} title="Ausstattung wählen" text="Möbelvarianten, Ausbauvarianten wie Küchenzeile oder Kücheninsel, Bodenbeläge, Wandfarben, möbliert oder unmöbliert. Das Modell zeigt jede Wahl sofort." />
          <IconCard icon={<IconExpose size={20} />} title="Preis im Blick" text="Wohnungspreis, jede gewählte Option und Gesamtsumme live. Enthaltenes ist als inklusive gekennzeichnet, bei Preis auf Anfrage erscheint keine erfundene Summe." />
          <IconCard icon={<IconCode size={20} />} title="Merken und teilen" text="Jede Konfiguration hat einen eigenen Link, zum Kopieren, Weitergeben an Familie oder Partner und späteren Öffnen." />
          <IconCard icon={<IconLeads size={20} />} title="Konfiguration anfragen" text="Kurzes Formular, die gewählten Optionen und die Preisübersicht gehen automatisch mit." />
          <IconCard icon={<IconKey size={20} />} title="Robust" text="Ohne 3D-Grafik funktionieren Auswahl, Preise und Anfrage trotzdem. Bei schwacher Grafikleistung schaltet die Darstellung auf eine einfachere Ansicht." />
        </div>
      </Section>

      <Section labelledBy="ansichten-title">
        <h2 id="ansichten-title" className="type-section">Der Configurator im Beispielprojekt.</h2>
        <p className="type-lead" style={{ marginTop: "1.25rem", maxWidth: "56rem" }}>
          Die Ansichten zeigen ein Beispielprojekt mit Demodaten.
        </p>
        <div style={{ marginTop: "2rem" }}>
          <AppShotGrid>
            <AppShot name="configurator-standard" alt="Living Configurator in der Standardausstattung: 3D-Musterwohnung, rechts Optionskarten für Sofa, Küche und Bodenbelag mit Aufpreisen" />
            <AppShot name="configurator-konfiguriert" alt="Konfigurierte Wohnung mit Ecksofa, Eiche dunkel und Wandfarbe Salbei, der Gesamtpreis hat sich angepasst" />
            <AppShot name="configurator-perspektive-wohnbereich" alt="Vorbereitete Kameraperspektive Blick Küche mit Kücheninsel im 3D-Modell" />
            <AppShot name="configurator-anfrage" alt="Preisübersicht mit allen gewählten Optionen und Anfrageformular mit Demo-Eingaben" />
          </AppShotGrid>
        </div>
      </Section>

      <Section tone="page" labelledBy="ablauf-title">
        <PanelHead id="ablauf-title" title="Vom 3D-Modell bis zur Anfrage." />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail
            steps={[
              { title: "Modell hochladen", text: "GLB bis 80 MB, Prüfung beim Upload mit verständlichen Fehlermeldungen." },
              { title: "Varianten anlegen", text: "Objekt im Baum wählen, Gruppe per Schnellstart anlegen, Bezeichnung und Aufpreis eintragen." },
              { title: "Freigeben", text: "Wohnungen zuordnen, Modell veröffentlichen, Configurator im Projekt einschalten." },
              { title: "Konfigurieren", text: "Interessent wählt, teilt den Link oder fragt an." },
              { title: "Bearbeiten", text: "Anfrage mit Konfigurationstabelle in der gewohnten Anfrageverwaltung." },
            ]}
          />
        </div>
      </Section>

      <SplitImage
        id="team-title"
        title="Einrichtung ohne Programmierung."
        image="/images/dashboard-vertrieb-laptop.webp"
        imageAlt="Laptop mit Dashboard auf einem Schreibtisch"
        reverse
      >
        <p>Ihr Team richtet Varianten im gewohnten Dashboard ein. JSON oder Dateinamen muss niemand von Hand bearbeiten.</p>
        <CheckList
          items={[
            "Modellstruktur als durchsuchbarer Baum, Klick im Modell wählt das Objekt",
            "Objekt-Gruppen (z. B. Sofa grau, beige, Ecksofa) und Material-Gruppen mit Farbe oder Farbtextur",
            "Je Option Bezeichnung, Aufpreis, Beschreibung, Verfügbarkeit, Vorschaubild und Standard",
            "Vorschau im Modell und Änderungsübersicht vor dem Speichern",
            "Rechte: Bearbeiter richten ein, nur Verwalter schalten den Configurator für Besucher ein",
          ]}
        />
      </SplitImage>

      <section className="section tone-page" aria-label="Einrichtung im Dashboard">
        <div className="container">
        <AppShotGrid>
          <AppShot name="einrichtung-uebersicht" alt="Dashboard: Einrichtung des Living Configurators mit Projektschalter, Modell-Upload und Modellliste" />
          <AppShot name="einrichtung-modell" alt="Dashboard: Modell-Editor mit Strukturbaum, 3D-Vorschau und Objektgruppen" />
        </AppShotGrid>
        </div>
      </section>

      <Section labelledBy="vertrieb-title">
        <PanelHead id="vertrieb-title" title="Was Ihr Vertrieb davon hat." />
        <div className="panel-body grid grid-3">
          <IconCard icon={<IconLeads size={20} />} title="Vorqualifizierte Anfragen" text="Die Anfrage nennt Wünsche und einen nachvollziehbaren Preis. Sonderwünsche werden früh sichtbar." />
          <IconCard icon={<IconExpose size={20} />} title="Konfiguration als Tabelle" text="Jede Option mit Einzelpreis, Wohnungspreis, Optionssumme und Gesamtsumme, dazu eine lesbare Zusammenfassung im Verlauf." />
          <IconCard icon={<IconCode size={20} />} title="Gewohnter Weg" text="Zuweisung, Benachrichtigungen, Bestätigungsmail, Double-Opt-in und CRM- oder Webhook-Weitergabe wie im Projekt eingestellt." />
        </div>
      </Section>

      <Section tone="page" labelledBy="grenzen-title">
        <h2 id="grenzen-title" className="type-section">Was der Configurator nicht kann.</h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem" }}>
          <CheckList
            items={[
              "Er braucht ein vorbereitetes GLB-Modell, in dem Möbel und Varianten eigene Objekte sind.",
              "Austauschbar sind Farbe und Farbtextur eines Materials. Oberflächenstruktur, Rauheit und Metallanteil bleiben die des Originalmodells.",
              "Keine Tag- und Nachtstimmungen, die Beleuchtung ist neutral.",
              "Perspektiven gibt es nur, wenn das Modell Kameras mitbringt, sonst die freie Ansicht.",
              "Keine Steuern, Rabatte oder Vertragsbedingungen im Preis, die Zusammenstellung ist unverbindlich.",
              "Eine Wohnung nutzt ein Modell, ein Modell kann mehreren Wohnungen zugeordnet werden.",
            ]}
          />
          <p>
            Mehr dazu: <Link href="/funktionen/3d-grundrisse" className="inline-link">3D-Grundrisse</Link>,{" "}
            <Link href="/funktionen/lead-generierung" className="inline-link">Anfragen</Link>,{" "}
            <Link href="/funktionen/sonnenstand" className="inline-link">Sonnenstand</Link>,{" "}
            <Link href="/flatplan-vs-beyonity" className="inline-link">flatplan und beyonity im Vergleich</Link>.
          </p>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <h2 id="faq-title" className="type-section" style={{ marginBottom: "2rem" }}>Living Configurator: häufige Fragen.</h2>
        <Faq items={faq} />
      </Section>

      <PassendDazu path="/funktionen/living-configurator" />
      <CtaSection title="Den Configurator an Ihrem Projekt ansehen." />
    </main>
  );
}
