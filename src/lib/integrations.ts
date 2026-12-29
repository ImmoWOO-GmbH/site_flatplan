import type { FaqItem } from "@/lib/faq";

export type Integration = {
  slug: "onoffice" | "propstack" | "flowfact" | "openimmo";
  name: string;
  kind: "crm" | "standard";
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Belegte Aussagen über das Fremdsystem, jeweils mit Quelle. */
  facts: { text: string; source: { label: string; url: string } }[];
  /** Was flatplan tut, formuliert ohne Zusage über Zertifizierung oder Partnerschaft. */
  flow: string[];
  /** Angaben im Export, belegt durch den Code von flatplan3. */
  felder?: { angabe: string; imExport: string }[];
  status: string;
  faq: FaqItem[];
};

export const integrationNotice =
  "flatplan ist kein zertifizierter Partner und kein Marktplatz-Anbieter der genannten Hersteller. Die Anbindung richten wir projektbezogen ein. Produkt- und Markennamen gehören ihren Inhabern.";

export const integrations: Integration[] = [
  {
    slug: "onoffice",
    name: "onOffice",
    kind: "crm",
    title: "Wohnungsfinder mit onOffice verbinden",
    description:
      "Anfragen aus dem Wohnungsfinder in onOffice übernehmen: Was die onOffice-API bietet, wie wir die Anbindung einrichten und was vorab zu klären ist.",
    h1: "Wohnungsfinder und onOffice: Anfragen dort, wo Ihr Vertrieb arbeitet.",
    lead: "Nutzt Ihr Vertrieb onOffice, richten wir auf Wunsch die Übergabe der Anfragen aus dem Wohnungsfinder ein. Die Anbindung ist optional und wird je Projekt abgestimmt.",
    facts: [
      {
        text: "onOffice stellt eine API zum Lesen und Schreiben von Daten wie Adressen, Immobilien, Aufgaben und Kalender bereit, dokumentiert öffentlich in der API-Dokumentation.",
        source: { label: "onOffice API-Dokumentation", url: "https://apidoc.onoffice.de/" },
      },
      {
        text: "Der Zugriff setzt einen API-Benutzer in onOffice enterprise voraus. Die Produktseite verweist auf Anfrage und eine siebentägige Testmöglichkeit; Kosten nennt sie nicht.",
        source: { label: "onOffice: API", url: "https://onoffice.com/en/real-estate-software/api" },
      },
    ],
    flow: [
      "Anfrage im Wohnungsfinder mit Wohnungsnummer, Kontaktdaten und Nachricht",
      "Übergabe an Ihr onOffice, soweit Ihr Zugang es erlaubt",
      "Abstimmung, welche Angaben in welchen Feldern landen, bei der Einrichtung",
    ],
    status: "Einrichtung auf Anfrage, je Projekt abgestimmt. Zeitplan und Aufwand klären wir in der Demo.",
    faq: [
      { q: "Ist die onOffice-Anbindung Pflicht?", a: "Nein. Das Dashboard des Wohnungsfinders deckt Anfragen und Auswertung ab. Die Anbindung lohnt sich, wenn Ihr Vertrieb ohnehin in onOffice arbeitet." },
      { q: "Brauche ich dafür etwas von onOffice?", a: "Laut onOffice braucht der API-Zugriff einen API-Benutzer in onOffice enterprise. Welche Freischaltungen in Ihrem Vertrag nötig sind, klären Sie mit onOffice. Wir stimmen die Einrichtung mit Ihnen ab." },
      { q: "Sind Sie onOffice-Partner?", a: "Nein, wir behaupten keine Partnerschaft oder Zertifizierung. Wir binden an die öffentlich dokumentierte Schnittstelle an." },
    ],
  },
  {
    slug: "propstack",
    name: "Propstack",
    kind: "crm",
    title: "Wohnungsfinder mit Propstack verbinden",
    description:
      "Anfragen aus dem Wohnungsfinder an Propstack übergeben: Wie Propstack Anfragen von Websites entgegennimmt und wie wir die Anbindung einrichten.",
    h1: "Wohnungsfinder und Propstack: Anfragen ohne Abtippen im CRM.",
    lead: "Arbeitet Ihr Team mit Propstack, richten wir auf Wunsch die Übergabe der Anfragen aus dem Wohnungsfinder ein. Optional, je Projekt abgestimmt.",
    facts: [
      {
        text: "Propstack dokumentiert eine öffentliche API; Zugriff erfolgt mit einem API-Schlüssel, der unter Verwaltung, API-Schlüssel angelegt wird.",
        source: { label: "Propstack API-Dokumentation", url: "https://docs.propstack.de" },
      },
      {
        text: "Anfragen von Websites lassen sich laut Propstack per API übergeben: Kontakt anlegen und eine Notiz mit der Kontaktquelle erzeugen, was eine Portalanfrage-Automatisierung auslöst.",
        source: { label: "Propstack API-Dokumentation", url: "https://docs.propstack.de" },
      },
    ],
    flow: [
      "Anfrage im Wohnungsfinder mit Wohnungsnummer, Kontaktdaten und Nachricht",
      "Übergabe an Ihr Propstack nach dem von Propstack beschriebenen Weg",
      "Abstimmung von Kontaktquelle und Feldern bei der Einrichtung",
    ],
    status: "Einrichtung auf Anfrage, je Projekt abgestimmt. Den API-Schlüssel legen Sie in Ihrem Propstack an.",
    faq: [
      { q: "Ist die Propstack-Anbindung Pflicht?", a: "Nein. Sie ist optional und sinnvoll, wenn Ihr Vertrieb in Propstack arbeitet." },
      { q: "Was brauchen Sie von uns?", a: "Einen API-Schlüssel aus Ihrem Propstack und Angaben, wie Anfragen dort zugeordnet werden sollen. Den Rest stimmen wir bei der Einrichtung ab." },
      { q: "Sind Sie Propstack-Partner?", a: "Nein, wir behaupten keine Partnerschaft oder Zertifizierung." },
    ],
  },
  {
    slug: "flowfact",
    name: "Flowfact",
    kind: "crm",
    title: "Wohnungsfinder mit Flowfact verbinden",
    description:
      "Anfragen aus dem Wohnungsfinder in Flowfact übernehmen: Was Flowfact öffentlich zu seiner API sagt und wie wir die Anbindung auf Anfrage einrichten.",
    h1: "Wohnungsfinder und Flowfact: ein Bestand statt zwei Kontaktlisten.",
    lead: "Nutzt Ihr Vertrieb Flowfact, klären wir in der Demo, wie Anfragen aus dem Wohnungsfinder dorthin gelangen. Die Anbindung ist optional und wird je Projekt geprüft.",
    facts: [
      {
        text: "Flowfact nennt auf seiner Website ein Entwicklerportal und eine API; die Dokumentation liegt unter developers.flowfact.com. Zugangsbedingungen nennt die Seite nicht.",
        source: { label: "Flowfact Entwicklerportal", url: "https://flowfact.de/entwicklerportal/" },
      },
    ],
    flow: [
      "Anfrage im Wohnungsfinder mit Wohnungsnummer, Kontaktdaten und Nachricht",
      "Prüfung des Zugangs und der Übergabe gemeinsam mit Ihnen",
      "Alternativ Webhook oder E-Mail-Weiterleitung, falls ein direkter Weg nicht passt",
    ],
    status: "Einrichtung auf Anfrage nach Prüfung Ihres Zugangs. Wir sagen vorab, was in Ihrem Fall geht.",
    faq: [
      { q: "Ist die Flowfact-Anbindung Pflicht?", a: "Nein. Das Dashboard deckt Anfragen ab. Die Anbindung ist optional." },
      { q: "Was ist, wenn der API-Zugang fehlt?", a: "Dann prüfen wir gemeinsam Alternativen wie den Webhook. Zugangsdaten für die Flowfact-API klären Sie mit Flowfact." },
      { q: "Sind Sie Flowfact-Partner?", a: "Nein, wir behaupten keine Partnerschaft oder Zertifizierung." },
    ],
  },
  {
    slug: "openimmo",
    name: "OpenImmo",
    kind: "standard",
    title: "OpenImmo-Schnittstelle: Export aus dem Wohnungsfinder",
    description:
      "OpenImmo-Schnittstelle im Wohnungsfinder: Wohnungsdaten einmal pflegen und als OpenImmo-XML ausgeben. Vorprüfung, Feed mit API-Schlüssel, Felder, Grenzen.",
    h1: "OpenImmo-Schnittstelle: Export aus dem Wohnungsfinder.",
    lead: "Über die OpenImmo-Schnittstelle gibt der Wohnungsfinder dieselben Wohnungsdaten als OpenImmo-XML aus, die auch auf der Fassade stehen. Sie pflegen die Einheiten einmal im Dashboard.",
    facts: [
      {
        text: "OpenImmo ist ein Standard für den Datenaustausch in der Immobilienwirtschaft zwischen Maklersoftware und Internetportalen. Gepflegt wird er vom OpenImmo e.V.",
        source: { label: "OpenImmo e.V.", url: "https://www.openimmo.de" },
      },
      {
        text: "Die XML-Version ist weit verbreitet, aktuell ist 1.2.7e vom November 2026. Der Nachfolger OpenImmo 2.0 mit JSON und REST-API liegt laut Verein seit Mitte November 2026 in der endgültigen Beschreibung vor.",
        source: { label: "OpenImmo e.V.", url: "https://www.openimmo.de" },
      },
    ],
    flow: [
      "Einheiten, Preise und Status einmal im Dashboard pflegen",
      "Vorprüfung lesen: Sie nennt je Wohnung, welche Pflichtangaben fehlen",
      "Export-Paket als ZIP herunterladen oder den Feed mit einem API-Schlüssel abrufen lassen",
      "Welche Portale oder Systeme die Datei annehmen, klären Sie mit dem jeweiligen Anbieter",
    ],
    felder: [
      { angabe: "Adresse und Etage", imExport: "Ja, mit der Angabe, ob die Adresse gezeigt werden darf" },
      { angabe: "Kaufpreis oder Kaltmiete", imExport: "Ja. „Preis auf Anfrage“ bleibt ohne Betrag" },
      { angabe: "Wohnfläche und Zimmerzahl", imExport: "Ja" },
      { angabe: "Status", imExport: "Ja, als offen, reserviert oder verkauft" },
      { angabe: "Energieausweis", imExport: "Ja. Wohnungen ohne Pflichtangaben bleiben aus dem Feed" },
      { angabe: "Ansprechpartner", imExport: "Ja, von der Wohnung oder vom Haus" },
      { angabe: "Titel und Beschreibung", imExport: "Ja" },
      { angabe: "Bilder, Grundrisse und Dokumente", imExport: "Nein, laden Sie diese beim Portal hoch" },
      { angabe: "360°-Rundgang und 3D-Ansicht", imExport: "Nein" },
      { angabe: "Ausstattungsmerkmale als eigene Felder", imExport: "Nein, nur im Beschreibungstext" },
      { angabe: "Käuferprovision", imExport: "Nein" },
    ],
    status: "Export verfügbar. Welche Version und welche Felder Ihr Zielsystem erwartet, stimmen wir vorab ab.",
    faq: [
      { q: "Was ist die OpenImmo-Schnittstelle?", a: "Der Weg, auf dem eine Software Immobiliendaten im OpenImmo-Format an Portale oder andere Programme übergibt, als XML-Datei mit festgelegten Feldern. Bei flatplan ist das ein Export: als ZIP zum Herunterladen oder als Feed, den das Zielsystem mit einem API-Schlüssel abruft." },
      { q: "Was ist OpenImmo-XML?", a: "OpenImmo ist ein Standard für den Datenaustausch zwischen Maklersoftware und Portalen, gepflegt vom OpenImmo e.V. Die XML-Version ist weit verbreitet. Der Wohnungsfinder gibt seine Wohnungsdaten in diesem Format aus." },
      { q: "Wohin kann ich den Export senden?", a: "An Portale und Software, die OpenImmo annehmen. Ob und wie ein bestimmtes Portal Dateien akzeptiert, bestimmt das Portal." },
      { q: "Ist der Export zertifiziert?", a: "Wir behaupten keine Zertifizierung. Wir geben die Daten im OpenImmo-Format aus und stimmen Version und Felder mit Ihnen ab." },
      { q: "Welche Wohnungen stehen im Export?", a: "Nur die, die auch Besucher im Wohnungsfinder sehen. Ist das Projekt nicht öffentlich, liefert der Feed eine Fehlermeldung statt einer leeren Datei, damit ein Portal keine Inserate löscht." },
      { q: "Was ist mit OpenImmo 2.0?", a: "Die Beschreibung der REST-API ist laut OpenImmo e.V. seit Mitte November 2026 endgültig, Hersteller setzen sie nach und nach um. Unser Export erzeugt heute eine XML-Datei." },
    ],
  },
];

export function getIntegration(slug: string) {
  return integrations.find((i) => i.slug === slug);
}
