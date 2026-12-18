export type Neuigkeit = { datum: string; titel: string; text: string; href: string; linkText: string };

// Neueste zuerst. Nur Dinge, die auf der Seite bereits nutzbar sind.
export const NEUIGKEITEN: Neuigkeit[] = [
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
