export type Neuigkeit = { datum: string; titel: string; text: string; href: string; linkText: string };

// Neueste zuerst. Nur Dinge, die auf der Seite bereits nutzbar sind.
export const NEUIGKEITEN: Neuigkeit[] = [
  {
    datum: "2026-12-30",
    titel: "Neue Rechner und Vorlagen für den Neubauvertrieb",
    text: "MaBV-Ratenplan-Rechner, Prüfer für OpenImmo-Dateien, Sonnenstunden-Rechner für Balkon und Fenster, dazu die Preisliste als Excel-Vorlage und ein Muster für die Baubeschreibung. Alles ohne Anmeldung.",
    href: "/werkzeuge",
    linkText: "Rechner und Vorlagen ansehen",
  },
  {
    datum: "2026-12-28",
    titel: "Rechner für die Vorverkaufsquote",
    text: "Quote nach Volumen und Wohnungen, fehlender Betrag bis zur Vorgabe der Bank und Zahl der nötigen Verkäufe, mit Rechenweg und ohne Anmeldung.",
    href: "/vorverkaufsquote-rechner",
    linkText: "Quote berechnen",
  },
  {
    datum: "2026-12-28",
    titel: "Bemusterung: Frist und Stand je Wohnung",
    text: "Das Dashboard zeigt für jede Wohnung mit Ausstattungswahl die Frist und ob die Auswahl festgelegt ist. Eine Frist lässt sich auch für ein ganzes Haus setzen.",
    href: "/funktionen/living-configurator#bemusterung",
    linkText: "Bemusterung ansehen",
  },
  {
    datum: "2026-12-22",
    titel: "Vertriebsstand mit Vorverkaufsquote und Nachrückliste",
    text: "Das Dashboard zeigt Verkaufsvolumen und Vorverkaufsquote eines Projekts, zum Drucken oder als CSV. Je Wohnung listet es passende Interessenten aus Anfragen und Fragebogen.",
    href: "/funktionen/vertriebsstand",
    linkText: "Vertriebsstand ansehen",
  },
  {
    datum: "2026-12-22",
    titel: "Ausstattungswahl auch ohne 3D-Modell",
    text: "Der Living Configurator führt Interessenten jetzt wahlweise Raum für Raum durch die Ausstattung, mit Mehrpreisen und Anfrage.",
    href: "/funktionen/living-configurator#ohne-3d",
    linkText: "Ausstattungswahl ansehen",
  },
  {
    datum: "2026-12-19",
    titel: "Kurzanleitungen zum Wohnungsfinder",
    text: "Sechs Anleitungen führen durch die Einbindung auf der Website, die Pflege von Wohnungen und Verfügbarkeit, Grundrisse und Bilder, die CRM-Anbindung, den OpenImmo-Export sowie Webhook und API.",
    href: "/anleitungen",
    linkText: "Anleitungen ansehen",
  },
  {
    datum: "2026-12-19",
    titel: "Neue Seite: Sicherheit und Datenschutz bei flatplan",
    text: "Hosting, Verschlüsselung, Zugriff mit Passkey und Rollen, Sicherung und Datenschutz auf einer Seite, jeweils mit Stand.",
    href: "/sicherheit",
    linkText: "Zur Sicherheitsseite",
  },
  {
    datum: "2026-12-14",
    titel: "Demo-Unterlagen zum Wohnungsfinder als PDF",
    text: "Neu per E-Mail: ein Selbsttest am Demo-Projekt, eine Checkliste der Unterlagen für den Start, eine Vorlage für die Wohnungsliste (zusätzlich als CSV für Excel) und zehn Prüffragen, mit denen Sie Anbieter nebeneinander vergleichen.",
    href: "/demo-unterlagen",
    linkText: "Demo-Unterlagen anfordern",
  },
  {
    datum: "2026-12-14",
    titel: "Neue Funktionsseite: Live-Status frei, reserviert, verkauft",
    text: "Der Status jeder Wohnung wird einmal im Dashboard gesetzt und erscheint auf Fassade, Etagenplan, Preisliste, Exposé und QR-Zielseite. Rollen regeln, wer reservieren, verkaufen oder Preise ändern darf; Änderungen stehen im Protokoll.",
    href: "/funktionen/live-status",
    linkText: "Live-Status ansehen",
  },
];
