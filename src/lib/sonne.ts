/**
 * Sonnenstand und Besonnung einer Fassade, rein geometrisch (ohne Wetter und ohne
 * Nachbarbebauung, außer einem pauschalen Horizontwinkel). Sonnenposition nach den
 * Näherungsformeln des Astronomical Almanac (Genauigkeit etwa 0,01 Grad), gerechnet
 * im Minutenraster für die Zeitzone Europe/Berlin.
 */
const RAD = Math.PI / 180;

export const ORTE: { name: string; lat: number; lon: number }[] = [
  { name: "Berlin", lat: 52.52, lon: 13.405 },
  { name: "Hamburg", lat: 53.551, lon: 9.994 },
  { name: "München", lat: 48.137, lon: 11.575 },
  { name: "Köln", lat: 50.938, lon: 6.96 },
  { name: "Frankfurt am Main", lat: 50.11, lon: 8.682 },
  { name: "Stuttgart", lat: 48.776, lon: 9.183 },
  { name: "Düsseldorf", lat: 51.227, lon: 6.773 },
  { name: "Leipzig", lat: 51.34, lon: 12.375 },
  { name: "Dresden", lat: 51.051, lon: 13.738 },
  { name: "Hannover", lat: 52.375, lon: 9.732 },
  { name: "Nürnberg", lat: 49.452, lon: 11.077 },
  { name: "Bremen", lat: 53.079, lon: 8.802 },
  { name: "Kiel", lat: 54.323, lon: 10.123 },
  { name: "Rostock", lat: 54.092, lon: 12.099 },
  { name: "Erfurt", lat: 50.978, lon: 11.029 },
  { name: "Saarbrücken", lat: 49.24, lon: 6.997 },
  { name: "Freiburg im Breisgau", lat: 47.999, lon: 7.842 },
  { name: "Wien", lat: 48.208, lon: 16.373 },
  { name: "Zürich", lat: 47.377, lon: 8.54 },
];

export const RICHTUNGEN: { name: string; grad: number }[] = [
  { name: "Nord", grad: 0 },
  { name: "Nordost", grad: 45 },
  { name: "Ost", grad: 90 },
  { name: "Südost", grad: 135 },
  { name: "Süd", grad: 180 },
  { name: "Südwest", grad: 225 },
  { name: "West", grad: 270 },
  { name: "Nordwest", grad: 315 },
];

/** Höhe und Azimut (von Nord über Ost) der Sonne in Grad für einen Zeitpunkt (ms seit 1970, UTC). */
export function sonnenstand(ms: number, lat: number, lon: number): { hoehe: number; azimut: number } {
  const d = ms / 86400000 + 2440587.5 - 2451545.0;
  const g = (357.528 + 0.9856003 * d) * RAD;
  const lambda = (280.46 + 0.9856474 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const eps = (23.439 - 0.0000004 * d) * RAD;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
  const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const gmst = (18.697374558 + 24.06570982441908 * d) * 15 * RAD;
  const h = gmst + lon * RAD - ra;
  const phi = lat * RAD;
  const hoehe = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(h));
  const az = Math.atan2(-Math.sin(h), Math.tan(dec) * Math.cos(phi) - Math.sin(phi) * Math.cos(h));
  return { hoehe: hoehe / RAD, azimut: ((az / RAD) % 360 + 360) % 360 };
}

/** Abstand der Ortszeit Europe/Berlin zu UTC in Minuten am Mittag des Tages. */
export function berlinOffset(jahr: number, monat: number, tag: number): number {
  const mittag = Date.UTC(jahr, monat - 1, tag, 12);
  const teile = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(mittag);
  const std = Number(teile.find((t) => t.type === "hour")?.value ?? 13);
  const min = Number(teile.find((t) => t.type === "minute")?.value ?? 0);
  return (std - 12) * 60 + min;
}

export type Tag = {
  /** Minuten seit Mitternacht (Ortszeit), null in Polarnacht bzw. wenn die Sonne nicht aufgeht */
  aufgang: number | null;
  untergang: number | null;
  /** Höchste Sonnenhöhe des Tages in Grad und ihre Uhrzeit */
  mittagshoehe: number;
  mittag: number;
  /** Zeiträume mit direkter Sonne auf der Fassade, in Minuten seit Mitternacht */
  fenster: [number, number][];
  /** Summe der Fassadenbesonnung in Minuten */
  minuten: number;
  /** Minuten, in denen die Sonne über dem Horizontwinkel steht */
  tagMinuten: number;
};

export function besonnung(jahr: number, monat: number, tag: number, lat: number, lon: number, fassade: number, horizont: number): Tag {
  const start = Date.UTC(jahr, monat - 1, tag) - berlinOffset(jahr, monat, tag) * 60000;
  let aufgang: number | null = null;
  let untergang: number | null = null;
  let mittagshoehe = -90;
  let mittag = 0;
  let tagMinuten = 0;
  const fenster: [number, number][] = [];
  let offen: number | null = null;
  const grenze = Math.max(0, horizont);
  for (let m = 0; m < 1440; m++) {
    const s = sonnenstand(start + m * 60000, lat, lon);
    if (s.hoehe > -0.833) {
      if (aufgang === null) aufgang = m;
      untergang = m + 1;
    }
    if (s.hoehe > mittagshoehe) {
      mittagshoehe = s.hoehe;
      mittag = m;
    }
    const ueber = s.hoehe > grenze;
    if (ueber) tagMinuten++;
    const diff = Math.abs(((s.azimut - fassade + 540) % 360) - 180);
    const trifft = ueber && diff < 90;
    if (trifft && offen === null) offen = m;
    if (!trifft && offen !== null) {
      fenster.push([offen, m]);
      offen = null;
    }
  }
  if (offen !== null) fenster.push([offen, 1440]);
  return { aufgang, untergang, mittagshoehe, mittag, fenster, minuten: fenster.reduce((s, [a, b]) => s + b - a, 0), tagMinuten };
}

export const uhr = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
export const dauer = (m: number) => `${Math.floor(m / 60)} Std. ${String(m % 60).padStart(2, "0")} Min.`;
