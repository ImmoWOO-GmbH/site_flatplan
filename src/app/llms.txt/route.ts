import { getAllPosts } from "@/lib/posts";
import { navGroups } from "@/lib/nav";
import { site } from "@/lib/site";

export const revalidate = 300;

/** Experimentelle Übersicht für KI-Assistenten (llmstxt.org). Kein Rankingfaktor. */
export function GET() {
  const c = site.company;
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
    `- [Preise](${site.url}/preise)`,
    `- [Ablauf und Unterlagen](${site.url}/ablauf)`,
    `- [Wohnungsfinder auswählen](${site.url}/wohnungsfinder-auswaehlen)`,
    `- [Referenzen](${site.url}/referenzen)`,
    `- [Demo-Termin](${site.url}/demo)`,
    `- [Kontakt](${site.url}/kontakt)`,
    "",
    "## Ratgeber",
    "",
    ...getAllPosts().map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
