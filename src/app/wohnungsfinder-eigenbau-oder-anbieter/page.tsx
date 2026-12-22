import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { KaufPage } from "@/components/site/KaufPage";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder: Eigenbau oder Anbieter beauftragen?",
  description:
    "Wohnungsfinder selbst entwickeln oder beauftragen: Aufwand, Pflege, Bildmaterial und Kosten im Vergleich. Mit Checkliste und Demo-Anfrage.",
  path: "/wohnungsfinder-eigenbau-oder-anbieter",
});

export default function Page() {
  return (
    <KaufPage
      name="Eigenbau oder Anbieter"
      path="/wohnungsfinder-eigenbau-oder-anbieter"
      title="Wohnungsfinder selbst bauen oder beauftragen?"
      lead="Ein Finder besteht aus Bildmaterial, Software und Pflege. Wer alles selbst übernimmt, trägt den Aufwand für jeden Teil. flatplan.de liefert alle drei als Paket aus einer Hand."
      offerTitle="Was bei flatplan.de dazugehört."
      offer={[
        { title: "Bildmaterial", text: "3D-Modell, Fassadenrenderings und fehlende Grundrisse erstellt die Immowoo Group." },
        { title: "Finder und Dashboard", text: "Wohnungen auf der Fassade, Status, Preise, Rollen und Anfragen mit Wohnungsnummer." },
        { title: "Betrieb", text: "Hosting in Deutschland, Updates und Messung ohne Cookie-Banner gehören zur Lizenz." },
        { title: "Schnittstellen", text: "onOffice, Propstack, Flowfact und OpenImmo-Export." },
        { title: "Exposé und Termine", text: "Exposé je Wohnung nach Double-Opt-in, Besichtigungstermine in der Wohnungsansicht." },
        { title: "Klare Kostenstruktur", text: "Setup einmalig, Lizenz nach Wohneinheiten. Besucher und Anfragen ändern den Preis nicht." },
      ]}
      stepsTitle="So läuft die Beauftragung."
      steps={[
        { title: "Demo", text: "Finder und Dashboard am Demoprojekt." },
        { title: "Sichtung", text: "Ihre Unterlagen und das vorhandene Material." },
        { title: "Angebot", text: "Konkretes Angebot mit allen Kostenposten." },
        { title: "Umsetzung", text: "Modell, Bilder, Einrichtung." },
        { title: "Start", text: "Ihr Team pflegt, wir betreiben." },
      ]}
      checkTitle="Fragen vor der Entscheidung."
      checks={[
        "Wer erstellt Modell, Renderings und Grundrisse und wer hält die Nutzungsrechte?",
        "Wer pflegt Status und Preise, und in wie vielen Schritten?",
        "Welche CRM-Anbindung und welcher Export sind nötig?",
        "Was fällt über die gesamte Vermarktungsdauer an, inklusive Hosting und Änderungen?",
        "Was passiert nach der Vermarktung mit Daten und Finder?",
      ]}
      links={[
        { href: "/wohnungsfinder-auswaehlen", label: "Kriterien-Checkliste" },
        { href: "/blog/wohnungsfinder-anbieter-vergleich", label: "Anbieter im Vergleich" },
        { href: "/preise", label: "Preise" },
        { href: "/vertriebssoftware-bautraeger", label: "Vertriebssoftware für Bauträger" },
      ]}
      summary="Ein Wohnungsfinder besteht aus Bildmaterial, Software und Pflege; wer ihn selbst baut, trägt den Aufwand für alle drei Teile. flatplan.de liefert sie als Paket aus einer Hand, mit einmaligem Setup und monatlicher Lizenz nach Wohneinheiten. Rechnen Sie bei jedem Weg alle Kostenposten über die gesamte Vermarktungsdauer."
      sources={[{ href: "/preise", label: "Preise" }, { href: "/wohnungsfinder-auswaehlen", label: "Kriterien-Checkliste" }, { href: "/blog/wohnungsfinder-anbieter-vergleich", label: "Anbieter im Vergleich" }]}
      faq={[
        { q: "Lohnt sich ein Eigenbau?", a: "Das hängt von Ihrem Entwicklungs- und Pflegeaufwand ab. Neben der Software brauchen Sie Modell, Renderings, Grundrisse, Hosting und laufende Updates. Rechnen Sie alle Posten über die gesamte Vermarktungsdauer." },
        { q: "Was kostet die Beauftragung?", a: "Einmaliges Setup plus monatliche Lizenz nach Wohneinheiten, Häusern und Ansichten. Ab 6.500 € für ein Projekt mit 10 Wohnungen, der genaue Preis ist individuell, siehe Preise." },
        { q: "Können wir vorhandenes Material nutzen?", a: "Ja. Vorhandenes Material bereiten wir auf, das gehört zum Setup." },
        { q: "Wie vergleiche ich mehrere Angebote?", a: "Mit demselben Kriterienkatalog und gleichen Kostenposten, siehe Checkliste zur Auswahl." },
      ]}
    />
  );
}
