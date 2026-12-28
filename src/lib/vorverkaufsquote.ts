/** Rechenkern des Vorverkaufsquote-Rechners. Verkauft zählt, Reservierungen werden getrennt ausgewiesen (wie im Vertriebsstand). */
export type VorverkaufEingabe = {
  einheiten: number;
  verkauft: number;
  reserviert: number;
  volumen: number;
  verkauftVolumen: number;
  zielProzent: number;
  /** Beurkundungen pro Monat, 0 = keine Angabe */
  tempo: number;
};

export type VorverkaufErgebnis = {
  quoteVolumen: number;
  quoteEinheiten: number;
  zielVolumen: number;
  fehlbetrag: number;
  /** Mittlerer Preis der noch nicht verkauften Wohnungen, null wenn alle verkauft sind */
  preisOffen: number | null;
  /** Anzahl Verkäufe bis zum Ziel, null wenn das Ziel mit den offenen Wohnungen nicht erreichbar ist */
  fehlendeVerkaeufe: number | null;
  quoteMitReservierungen: number;
  monate: number | null;
};

/** Zahl in deutscher Schreibweise lesen: „12.000.000“, „4,5“, „12 000 000 €“. Unlesbares ergibt null. */
export function leseZahl(text: string): number | null {
  const t = text.replace(/[\s\u00a0€%]/g, "");
  if (t === "") return 0;
  if (!/^(\d+|\d{1,3}(\.\d{3})+)(,\d+)?$/.test(t)) return null;
  return Number(t.replace(/\./g, "").replace(",", "."));
}

/** Nennt den ersten Widerspruch in den Angaben oder null. */
export function pruefe(e: VorverkaufEingabe): string | null {
  if (!Number.isInteger(e.einheiten) || !Number.isInteger(e.verkauft) || !Number.isInteger(e.reserviert)) return "Wohnungen bitte als ganze Zahl angeben.";
  if (e.einheiten <= 0 || e.volumen <= 0) return "Geben Sie die Zahl der Wohnungen und das gesamte Verkaufsvolumen an.";
  if (e.verkauft + e.reserviert > e.einheiten) return "Verkaufte und reservierte Wohnungen ergeben zusammen mehr als alle Wohnungen.";
  if (e.verkauftVolumen > e.volumen) return "Das verkaufte Volumen ist größer als das gesamte Volumen.";
  if (e.verkauft === 0 && e.verkauftVolumen > 0) return "Es ist Volumen verkauft, aber keine Wohnung. Bitte die Zahl der verkauften Wohnungen ergänzen.";
  if (e.verkauft === e.einheiten && e.verkauftVolumen < e.volumen) return "Alle Wohnungen sind verkauft, das verkaufte Volumen liegt aber unter dem gesamten Volumen.";
  if (e.zielProzent <= 0 || e.zielProzent > 100) return "Das Ziel muss zwischen 0 und 100 Prozent liegen.";
  return null;
}

export function berechne(e: VorverkaufEingabe): VorverkaufErgebnis {
  const offeneEinheiten = e.einheiten - e.verkauft;
  const preisOffen = offeneEinheiten > 0 ? (e.volumen - e.verkauftVolumen) / offeneEinheiten : null;
  const zielVolumen = (e.volumen * e.zielProzent) / 100;
  const fehlbetrag = Math.max(0, zielVolumen - e.verkauftVolumen);
  // Kleine Toleranz, damit Rundungsreste keinen zusätzlichen Verkauf erzeugen.
  const fehlendeVerkaeufe = fehlbetrag === 0 ? 0 : preisOffen ? Math.ceil(fehlbetrag / preisOffen - 1e-9) : null;
  return {
    quoteVolumen: (e.verkauftVolumen / e.volumen) * 100,
    quoteEinheiten: (e.verkauft / e.einheiten) * 100,
    zielVolumen,
    fehlbetrag,
    preisOffen,
    fehlendeVerkaeufe,
    quoteMitReservierungen: ((e.verkauftVolumen + e.reserviert * (preisOffen ?? 0)) / e.volumen) * 100,
    monate: fehlendeVerkaeufe != null && e.tempo > 0 ? fehlendeVerkaeufe / e.tempo : null,
  };
}

/** Beispielwerte zum Start, kein reales Projekt und keine Vorgabe einer Bank. */
export const BEISPIEL: VorverkaufEingabe = {
  einheiten: 24,
  verkauft: 8,
  reserviert: 3,
  volumen: 12_000_000,
  verkauftVolumen: 3_920_000,
  zielProzent: 50,
  tempo: 2,
};
