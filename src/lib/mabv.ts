/**
 * Rechenkern des MaBV-Ratenplan-Rechners. Sätze nach § 3 Abs. 2 MaBV
 * (gelesen am 29.12.2026 auf gesetze-im-internet.de): erster Baustein von der
 * Vertragssumme, alle weiteren von der restlichen Vertragssumme.
 */
export type Baustein = { key: string; label: string; kurz: string; satz: number; rate: number };

/** Bausteine nach § 3 Abs. 2 Satz 2 Nr. 2 MaBV, Satz in Prozent der restlichen Vertragssumme. `rate` ist eine übliche Beispielgruppierung. */
export const BAUSTEINE: Baustein[] = [
  { key: "rohbau", label: "Rohbaufertigstellung, einschließlich Zimmererarbeiten", kurz: "Rohbau", satz: 40, rate: 2 },
  { key: "dach", label: "Herstellung der Dachflächen und Dachrinnen", kurz: "Dach", satz: 8, rate: 3 },
  { key: "heizung", label: "Rohinstallation der Heizungsanlagen", kurz: "Heizung roh", satz: 3, rate: 4 },
  { key: "sanitaer", label: "Rohinstallation der Sanitäranlagen", kurz: "Sanitär roh", satz: 3, rate: 4 },
  { key: "elektro", label: "Rohinstallation der Elektroanlagen", kurz: "Elektro roh", satz: 3, rate: 4 },
  { key: "fenster", label: "Fenstereinbau, einschließlich der Verglasung", kurz: "Fenster", satz: 10, rate: 3 },
  { key: "innenputz", label: "Innenputz, ausgenommen Beiputzarbeiten", kurz: "Innenputz", satz: 6, rate: 4 },
  { key: "estrich", label: "Estrich", kurz: "Estrich", satz: 3, rate: 5 },
  { key: "fliesen", label: "Fliesenarbeiten im Sanitärbereich", kurz: "Fliesen", satz: 4, rate: 5 },
  { key: "bezug", label: "Bezugsfertigkeit, Zug um Zug gegen Besitzübergabe", kurz: "Bezugsfertigkeit", satz: 12, rate: 6 },
  { key: "fassade", label: "Fassadenarbeiten", kurz: "Fassade", satz: 3, rate: 7 },
  { key: "fertig", label: "Vollständige Fertigstellung", kurz: "Fertigstellung", satz: 5, rate: 7 },
];

export const ERSTER = { key: "erdarbeiten", label: "Beginn der Erdarbeiten", kurz: "Erdarbeiten" };

export type MabvEingabe = {
  summe: number;
  /** true: Erbbaurecht (20 Prozent), false: Eigentum am Grundstück (30 Prozent) */
  erbbau: boolean;
  /** Schlüssel der Leistungen, die im Bauvorhaben nicht anfallen */
  entfaellt: string[];
  /** Rate (2 bis 7) je Baustein; der erste Baustein ist immer Rate 1 */
  zuordnung: Record<string, number>;
};

export type MabvZeile = { key: string; label: string; kurz: string; rate: number; anteil: number; betrag: number };
export type MabvRate = { nr: number; teile: string[]; anteil: number; betrag: number; kumuliert: number };

const cent = (n: number) => Math.round(n * 100) / 100;

export function berechneMabv(e: MabvEingabe): { zeilen: MabvZeile[]; raten: MabvRate[] } {
  const erster = e.erbbau ? 20 : 30;
  const aktiv = BAUSTEINE.filter((b) => !e.entfaellt.includes(b.key));
  const basis = aktiv.reduce((s, b) => s + b.satz, 0);
  const rest = 100 - erster;
  const zeilen: MabvZeile[] = [
    { ...ERSTER, rate: 1, anteil: erster, betrag: 0 },
    // Entfallende Sätze werden im Verhältnis der übrigen Sätze verteilt (§ 3 Abs. 2 Satz 3 MaBV).
    ...aktiv.map((b) => ({ key: b.key, label: b.label, kurz: b.kurz, rate: e.zuordnung[b.key] ?? b.rate, anteil: basis ? (rest * b.satz) / basis : 0, betrag: 0 })),
  ];
  // Auf Cent runden, der Rest landet im letzten Baustein, damit die Summe stimmt.
  let vergeben = 0;
  zeilen.forEach((z, i) => {
    z.betrag = i === zeilen.length - 1 ? cent(e.summe - vergeben) : cent((e.summe * z.anteil) / 100);
    vergeben = cent(vergeben + z.betrag);
  });
  const nummern = [...new Set(zeilen.map((z) => z.rate))].sort((a, b) => a - b);
  let kum = 0;
  const raten = nummern.map((nr, i) => {
    const teile = zeilen.filter((z) => z.rate === nr);
    const betrag = cent(teile.reduce((s, z) => s + z.betrag, 0));
    kum = cent(kum + betrag);
    return { nr: i + 1, teile: teile.map((z) => z.kurz), anteil: teile.reduce((s, z) => s + z.anteil, 0), betrag, kumuliert: kum };
  });
  return { zeilen, raten };
}

export const MABV_BEISPIEL: MabvEingabe = {
  summe: 450000,
  erbbau: false,
  entfaellt: [],
  zuordnung: Object.fromEntries(BAUSTEINE.map((b) => [b.key, b.rate])),
};
