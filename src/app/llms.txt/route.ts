import { getAllPosts, PRAXIS, type Post } from "@/lib/posts";
import { navGroups } from "@/lib/nav";
import { site } from "@/lib/site";

export const revalidate = 300;

/** Experimentelle Übersicht für KI-Assistenten (llmstxt.org). Kein Rankingfaktor. */
export function GET() {
  const c = site.company;
  const posts = getAllPosts();
  const stories = posts.filter((p) => p.category === PRAXIS);
  const entry = (p: Post) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`;
  const lines = [
    "# flatplan.de",
    "",
    `> ${site.description}`,
    "",
    `Anbieter: ${c.legalName}, ${c.street}, ${c.zip} ${c.city}. Kontakt: ${c.email}, ${c.phone}.`,
    "",
    ...navGroups.flatMap((g) => [`## ${g.label}`, "", ...g.items.map((i) => `- [${i.label}](${site.url}${i.href}): ${i.desc ?? ""}`), ""]),
    "## Angebot",
    "",
    `- [Vorverkaufsquote-Rechner](${site.url}/vorverkaufsquote-rechner): Quote nach Volumen und Wohnungen, Fehlbetrag bis zum Ziel und nötige Verkäufe`,
    `- [MaBV-Ratenplan-Rechner](${site.url}/mabv-ratenplan-rechner): Raten nach § 3 Abs. 2 MaBV in Euro und Prozent, bis zu sieben Teilbeträge, CSV`,
    `- [OpenImmo-XML prüfen](${site.url}/openimmo-xml-pruefen): Plausibilitätsprüfung einer OpenImmo-Datei im Browser, mit Beispieldatei für ein Neubauprojekt`,
    `- [Sonnenstunden-Rechner](${site.url}/sonnenstunden-rechner): direkte Sonne auf Balkon oder Fenster nach Ort, Ausrichtung und Datum`,
    `- [Preisliste Neubau, Excel-Vorlage](${site.url}/vorlagen/preisliste-neubau): Preis- und Verfügbarkeitsliste mit Auswertung der Vorverkaufsquote`,
    `- [Baubeschreibung, Muster als Word-Vorlage](${site.url}/vorlagen/baubeschreibung-muster): gegliedert nach Art. 249 § 2 EGBGB`,
    `- [Alle Rechner und Vorlagen](${site.url}/werkzeuge)`,
    `- [Preise](${site.url}/preise): individuell, ab 6.500 € für ein Projekt mit 10 Wohnungen`,
    `- [Ablauf und Unterlagen](${site.url}/ablauf)`,
    `- [Wohnungsfinder auswählen](${site.url}/wohnungsfinder-auswaehlen)`,
    `- [Vertriebssoftware für Bauträger](${site.url}/vertriebssoftware-bautraeger)`,
    `- [Vertriebssoftware im Vergleich](${site.url}/bautraeger-vertriebssoftware-vergleich)`,
    `- [Interaktiver Wohnungsfinder](${site.url}/interaktiver-wohnungsfinder)`,
    `- [Verfügbarkeitsliste Neubau online](${site.url}/verfuegbarkeitsliste-neubau-online)`,
    `- [Eigenbau oder Anbieter](${site.url}/wohnungsfinder-eigenbau-oder-anbieter)`,
    `- [Referenzen](${site.url}/referenzen)`,
    `- [Demo-Termin](${site.url}/demo)`,
    `- [Kontakt](${site.url}/kontakt)`,
    "",
    "## Ratgeber",
    "",
    ...posts.filter((p) => p.category !== PRAXIS).map(entry),
    "",
    ...(stories.length ? ["## Praxisbeispiele", "", ...stories.map(entry), ""] : []),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
