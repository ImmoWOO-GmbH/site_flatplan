/**
 * Interne Verweise fair verteilen: Jede Seite bekommt mindestens `ein` eingehende Links von den
 * inhaltlich nächsten Seiten, der Rest der Plätze geht an die besten Treffer. Ergebnis je Seite: bis zu `aus` Ziele.
 */
export type Ziel = { href: string; title: string; text?: string; thema?: string };

export function verteile<T extends { href: string }>(seiten: T[], naehe: (a: T, b: T) => number, ein = 3, aus = 6) {
  const ziele = new Map<string, T[]>(seiten.map((s) => [s.href, []]));
  for (let runde = 0; runde < ein; runde++)
    for (const ziel of seiten) {
      let beste: T | undefined;
      let wert = -Infinity;
      for (const quelle of seiten) {
        const liste = ziele.get(quelle.href)!;
        if (quelle === ziel || liste.length >= aus || liste.includes(ziel)) continue;
        const n = naehe(quelle, ziel);
        if (n > wert) [beste, wert] = [quelle, n];
      }
      if (beste) ziele.get(beste.href)!.push(ziel);
    }
  for (const quelle of seiten) {
    const liste = ziele.get(quelle.href)!;
    const rest = seiten.filter((z) => z !== quelle && !liste.includes(z)).sort((a, b) => naehe(quelle, b) - naehe(quelle, a));
    liste.push(...rest.slice(0, aus - liste.length));
    liste.sort((a, b) => naehe(quelle, b) - naehe(quelle, a));
  }
  return ziele;
}

const STOPP = new Set("der die das und für von mit ihr ihre eine einer einen ein ist was wie bei aus nach dem des oder nicht sie wer wann beim vor auf zum zur den darf sich".split(" "));
const worte = (s: string) => new Set((s.toLowerCase().match(/[a-zäöüß0-9]{3,}/g) ?? []).filter((w) => !STOPP.has(w)).map((w) => w.slice(0, 7)));

/** Ähnlichkeit nach gemeinsamen, seltenen Wörtern; gleiches Thema zählt zusätzlich. */
export function textNaehe(seiten: Ziel[]) {
  const titel = new Map(seiten.map((s) => [s.href, worte(s.title + " " + s.href.replace(/[-/]/g, " "))]));
  const alles = new Map(seiten.map((s) => [s.href, worte(s.title + " " + s.href.replace(/[-/]/g, " ") + " " + (s.text ?? ""))]));
  const zahl = new Map<string, number>();
  for (const w of alles.values()) for (const x of w) zahl.set(x, (zahl.get(x) ?? 0) + 1);
  const speicher = new Map<string, number>();
  return (a: Ziel, b: Ziel) => {
    const key = a.href < b.href ? a.href + "|" + b.href : b.href + "|" + a.href;
    let n = speicher.get(key);
    if (n === undefined) {
      n = a.thema && a.thema === b.thema ? 3 : 0;
      for (const w of alles.get(a.href)!)
        if (alles.get(b.href)!.has(w)) n += Math.log(seiten.length / zahl.get(w)!) * (titel.get(a.href)!.has(w) && titel.get(b.href)!.has(w) ? 2 : 0.7);
      speicher.set(key, n);
    }
    return n;
  };
}
