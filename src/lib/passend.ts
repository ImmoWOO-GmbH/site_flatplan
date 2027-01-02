import { ANLEITUNGEN } from "@/content/anleitungen";
import { getAllPosts } from "@/lib/posts";
import { textNaehe, verteile, type Ziel } from "./verteilung";

/** Produktseiten, Werkzeuge und Vergleiche. Jede davon zeigt selbst den Block "Passend dazu". */
const SEITEN: [href: string, title: string, text: string, thema: string][] = [
  ["/funktionen/3d-grundrisse", "3D-Grundrisse je Wohnung", "Grundriss visualisieren und mit Fläche, Status und Preis verknüpfen.", "Visualisierung"],
  ["/funktionen/lead-generierung", "Anfragen mit Wohnungsnummer", "Leads im Neubauvertrieb mit Exposé-Gate und Double-Opt-in.", "Marketing"],
  ["/funktionen/vertriebsstand", "Vertriebsstand und Vorverkaufsquote", "Stand je Haus und Quote für Bank und Projektleitung.", "Finanzierung"],
  ["/funktionen/pdf-expose", "PDF-Exposé je Wohnung", "Wohnungsexposé aus den aktuellen Projektdaten.", "Marketing"],
  ["/funktionen/integrationen", "Dashboard und CRM-Anbindung", "onOffice, Propstack, Flowfact und OpenImmo-Export.", "Technik"],
  ["/funktionen/live-status", "Live-Status je Wohnung", "Frei, reserviert, verkauft: ein Stand für Vertrieb und Käufer.", "Vertrieb"],
  ["/funktionen/sonnenstand", "Sonnenstand am Gebäude", "Besonnung von Balkon und Terrasse im Wohnungsfinder zeigen.", "Visualisierung"],
  ["/funktionen/living-configurator", "Living Configurator", "Ausstattung und Böden vor der Bemusterung ansehen.", "Visualisierung"],
  ["/funktionen/matterport-rundgang", "Matterport-Rundgang einbinden", "360°-Rundgang der Musterwohnung direkt am Grundriss.", "Visualisierung"],
  ["/funktionen/ki-zugriff-mcp", "KI-Zugriff über MCP", "Projektdaten mit KI-Assistenten abfragen und pflegen.", "Technik"],
  ["/funktionen/ab-tests", "A/B-Test für den Einstiegstext", "Zwei Projekttexte vergleichen, gezählt wird die Anfrage.", "Marketing"],
  ["/funktionen/anmeldung-passkey", "Anmeldung mit Passkey", "Sicherer Zugang zum Dashboard ohne Passwort.", "Technik"],
  ["/funktionen/fragebogen-und-berichte", "Fragebogen und Berichte", "Interessenten qualifizieren und regelmäßige Auswertung erhalten.", "Vertrieb"],
  ["/flatplan-vs-beyonity", "flatplan.de und beyonity im Vergleich", "Zwei Anbieter für digitale Neubauvermarktung gegenübergestellt.", "Vertrieb"],
  ["/bautraeger-vertriebssoftware-vergleich", "Vertriebssoftware für Bauträger im Vergleich", "Welche Software-Art zu welchem Projekt passt.", "Vertrieb"],
  ["/wohnungsfinder-eigenbau-oder-anbieter", "Wohnungsfinder: Eigenbau oder Anbieter?", "Aufwand, Pflege und Risiken im Vergleich.", "Technik"],
  ["/wohnungsfinder-auswaehlen", "Wohnungsfinder auswählen", "Checkliste mit Kriterien und Fragen an Anbieter.", "Vertrieb"],
  ["/wohnungsfinder-fuer-bautraeger", "Wohnungsfinder für Bauträger", "Wohnungen auf der Fassade wählen, Verkauf vor Baubeginn.", "Vorverkauf"],
  ["/vertriebssoftware-bautraeger", "Vertriebssoftware für Bauträger", "Einheiten, Status und Anfragen an einer Stelle.", "Vertrieb"],
  ["/interaktiver-wohnungsfinder", "Interaktiver Wohnungsfinder", "Fassade, Etage, Grundriss und Anfrage in einer Ansicht.", "Visualisierung"],
  ["/verfuegbarkeitsliste-neubau-online", "Verfügbarkeitsliste online", "Freie Wohnungen und Preise aktuell auf der Projektseite.", "Vertrieb"],
  ["/branchen/bautraeger", "flatplan.de für Bauträger", "Neubauwohnungen zeigen und verkaufen, bevor gebaut ist.", "Vorverkauf"],
  ["/branchen/immobilienmakler", "Neubauprojekte als Makler vermarkten", "Ein Finder für Pitch, Website und Beratung.", "Vertrieb"],
  ["/branchen/projektentwicklung", "Software für Projektentwickler", "Mehrere Häuser und Bauabschnitte mit Nachfrage je Wohnungstyp.", "Vorverkauf"],
  ["/use-cases/neubauvertrieb", "Neubauvertrieb mit Wohnungsfinder", "Vom ersten Rendering bis zur letzten Wohnung.", "Vertrieb"],
  ["/use-cases/virtuelle-besichtigung", "Virtuelle Besichtigung im Neubau", "Wohnungen zeigen, die es noch nicht gibt.", "Visualisierung"],
  ["/vorverkaufsquote-rechner", "Vorverkaufsquote-Rechner", "Quote nach Volumen und Wohnungen für die Bank.", "Finanzierung"],
  ["/mabv-ratenplan-rechner", "MaBV-Ratenplan-Rechner", "Abschlagszahlungen nach Baufortschritt berechnen.", "Recht"],
  ["/openimmo-xml-pruefen", "OpenImmo-XML prüfen", "Datei im Browser auf fehlende Angaben und Formate prüfen.", "Technik"],
  ["/sonnenstunden-rechner", "Sonnenstunden-Rechner", "Sonne auf Balkon oder Fenster nach Ort und Ausrichtung.", "Visualisierung"],
  ["/vorlagen/preisliste-neubau", "Preisliste Neubau: Excel-Vorlage", "Preise, Status und Vorverkaufsquote in einer Tabelle.", "Vertrieb"],
  ["/vorlagen/baubeschreibung-muster", "Baubeschreibung: Muster in Word", "Gegliedert nach den gesetzlichen Mindestangaben.", "Recht"],
  ["/wissen/glossar", "Glossar Neubauvertrieb", "Begriffe von Aufteilungsplan bis Vorverkaufsquote.", "Recht"],
  ["/sicherheit", "Sicherheit und Datenschutz", "Hosting in Deutschland, Rollen und Protokoll.", "Technik"],
  ["/vorteile", "Vorteile im Überblick", "Live-Status, saubere Kontakte und Hosting in Deutschland.", "Marketing"],
  ["/referenzen", "Beispiele und Referenzen", "Wohnungsfinder an echten Neubauprojekten ansehen.", "Erfolgsgeschichte"],
  ["/ablauf", "Ablauf bis zum fertigen Wohnungsfinder", "Welche Unterlagen nötig sind und wie das Projekt entsteht.", "Vorverkauf"],
];

const inhalte = (): Ziel[] => [
  ...SEITEN.map(([href, title, text, thema]) => ({ href, title, text, thema })),
  ...ANLEITUNGEN.map((a) => ({ href: `/anleitungen/${a.slug}`, title: a.title, text: a.description, thema: "Technik" })),
  ...getAllPosts().map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.description, thema: p.category })),
];

let stand: { key: string; ziele: Map<string, Ziel[]> } | undefined;
/** Verwandte Seiten, fair verteilt. Geplante Beiträge erst ab ihrem Datum. `ohne`: schon verlinkte Ziele. */
export function passendZu(href: string, ohne: string[] = []) {
  const seiten = inhalte();
  const key = seiten.map((s) => s.href).join();
  if (stand?.key !== key) stand = { key, ziele: verteile(seiten, textNaehe(seiten)) };
  return (stand.ziele.get(href) ?? []).filter((z) => !ohne.includes(z.href));
}
