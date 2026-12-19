// Gemeinsame Daten und Regeln des Demo-Funnels (Client und Server).

export const roles = ["Bauträger", "Projektentwickler", "Makler im Neubauvertrieb", "Sonstiges"] as const;
export const stages = ["Planung", "Bau", "Vertriebsstart", "Im Verkauf"] as const;
export const forms = ["Eigener Vertrieb", "Makler", "Beides"] as const;
export const currentSheets = ["PDF", "Portal", "Website", "Noch keine"] as const;
export const documents = ["Grundrisse", "Renderings", "Aufteilungsplan", "Preisliste"] as const;
export const features = ["Wohnungsfinder", "3D-Grundrisse", "Sonnenstand", "Lead-Formular", "PDF-Exposé", "Schnittstelle"] as const;
export const crms = ["onOffice", "Propstack", "Flowfact", "Anderes", "Keines"] as const;
export const slotParts = ["Vormittag", "Nachmittag"] as const;
/** Uhrzeit-Vorschläge 09:00 bis 16:30 in 30-Minuten-Schritten. */
export const timeSlots: string[] = [];
for (let m = 9 * 60; m < 17 * 60; m += 30) timeSlots.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
export const durations = ["30", "60"] as const;
export const channels = ["Videocall", "Telefon", "Vor Ort"] as const;

/** Heutiges Datum (YYYY-MM-DD) in Europe/Berlin. */
export function todayBerlin(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(now);
}

function easter(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

/** Gesetzliche Feiertage in Bayern (Sitz Grünwald). */
export function holidays(year: number): Set<string> {
  const e = easter(year);
  const fixed = [`${year}-01-01`, `${year}-01-06`, `${year}-05-01`, `${year}-08-15`, `${year}-10-03`, `${year}-11-01`, `${year}-12-25`, `${year}-12-26`];
  const moving = [-2, 1, 39, 50, 60].map((n) => iso(addDays(e, n)));
  return new Set([...fixed, ...moving]);
}

/** Gibt eine Fehlermeldung zurück, wenn das Datum kein zulässiger Wunschtag ist. */
export function dateProblem(value: string, today: string = todayBerlin()): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Bitte ein gültiges Datum wählen.";
  const d = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || iso(d) !== value) return "Bitte ein gültiges Datum wählen.";
  if (value <= today) return "Bitte einen Tag in der Zukunft wählen.";
  const dow = d.getUTCDay();
  if (dow === 0 || dow === 6) return "Bitte einen Werktag (Montag bis Freitag) wählen.";
  if (holidays(d.getUTCFullYear()).has(value)) return "An diesem Tag ist ein Feiertag. Bitte einen anderen Tag wählen.";
  return null;
}

export function formatDate(value: string): string {
  const [y, m, d] = value.split("-");
  return `${d}.${m}.${y}`;
}

/** Die nächsten 10 Werktage ab morgen (ohne bayerische Feiertage) als YYYY-MM-DD. */
export function wishDays(today: string = todayBerlin(), count = 10): string[] {
  const out: string[] = [];
  let d = new Date(`${today}T00:00:00Z`);
  while (out.length < count) {
    d = addDays(d, 1);
    const v = iso(d);
    if (!dateProblem(v, today)) out.push(v);
  }
  return out;
}

export function dayLabel(value: string): string {
  return new Intl.DateTimeFormat("de-DE", { weekday: "short", day: "numeric", month: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
