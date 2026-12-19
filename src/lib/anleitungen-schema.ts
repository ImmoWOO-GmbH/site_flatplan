import { ogImage, site } from "@/lib/site";

/** Gemeinsame Felder der Schema.org-Objekte für Anleitungen: Organisation als Autor, Herausgeber per @id, og-Bild. */
export function anleitungBase(updated: string, published: string) {
  return {
    inLanguage: "de-DE",
    image: `${site.url}${ogImage.url}`,
    datePublished: published,
    dateModified: updated,
    author: { "@type": "Organization", name: site.company.legalName, url: site.url },
    publisher: { "@id": `${site.url}/#organization` },
  };
}
