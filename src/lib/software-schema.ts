import { site } from "@/lib/site";

/** Funktionsumfang laut Funktionsseite (/features). Keine Preise, keine Bewertungen. */
export const featureList = [
  "Wohnung auf der Fassade wählen",
  "Etagenplan und Grundriss",
  "3D-Grundriss und 360°-Rundgang",
  "Sonnenstand-Simulation",
  "Filter und Merkliste",
  "Live-Status frei, reserviert, verkauft",
  "Anfragen mit Wohnungsnummer",
  "Vertriebsstand mit Vorverkaufsquote als Druck und CSV",
  "Passende Interessenten je Wohnung",
  "Exposé und Preisliste aus einer Datenbasis",
  "Suchagent und Preis-Alarm",
  "QR-Codes und UTM-Parameter",
  "Dashboard und Statistik",
  "Schnittstellen und CRM-Anbindung",
  "Living Configurator: Ausstattung im 3D-Modell oder Raum für Raum wählen",
  "Matterport-3D-Rundgang je Wohnung",
  "Fragebogen per Link, Vorab-Link und Wochenbericht",
  "A/B-Test des Einstiegstexts",
  "Anmeldung mit Passkey und zweitem Faktor",
  "MCP-Zugriff aus Claude und ChatGPT",
];

/** SoftwareApplication-JSON-LD, einheitlich für Startseite, Funktionen und Landingpage. */
export function softwareSchema(path = "", description?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${site.url}/#software`,
    name: "flatplan.de Wohnungsfinder",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Interaktiver Wohnungsfinder für den Neubau-Vorverkauf",
    operatingSystem: "Web",
    inLanguage: "de-DE",
    url: `${site.url}${path}`,
    description:
      description ??
      "Wohnungsfinder für den Vorverkauf: Fassade mit Live-Status, 3D-Grundrisse, 360°-Rundgänge, Anfragen mit Wohnungsnummer. Dashboard für Pflege und Auswertung, CRM-Anbindung optional.",
    featureList,
    areaServed: ["DE", "AT", "CH"],
    audience: { "@type": "BusinessAudience", name: "Bauträger, Projektentwickler und Immobilienmakler" },
    potentialAction: { "@type": "ViewAction", name: "Demo-Projekt ansehen", target: site.demoUrl },
    publisher: { "@id": `${site.url}/#organization` },
    provider: { "@id": `${site.url}/#organization` },
  };
}
