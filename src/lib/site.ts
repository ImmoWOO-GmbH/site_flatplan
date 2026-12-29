import type { Metadata } from "next";

export const site = {
  name: "flatplan.de",
  url: "https://flatplan.de",
  title: "flatplan.de | Wohnungsfinder für den Vorverkauf",
  description:
    "Wohnungsfinder für Bauträger und Makler im Vorverkauf. Wohnungen in der Fassade wählen, Status frei, reserviert oder verkauft, 3D-Grundriss und 360°. Anfragen mit Wohnungsnummer. Modelle und Renderings von Immowoo. Dashboard inklusive.",
  company: {
    brand: "Immowoo",
    legalName: "Immowoo Group GmbH",
    street: "Nördliche Münchner Str. 9 c",
    zip: "82031",
    city: "Grünwald",
    phone: "+49 89 248820190",
    phoneHref: "tel:+4989248820190",
    email: "info@flatplan.de",
  },
  demoUrl: "https://app2.flatplan.de/viewer/demo-hafentuerme",
  demos: [
    {
      slug: "hafentuerme",
      name: "Hafentürme",
      kind: "2 Wohntürme · Kauf",
      text: "Zwei Wohntürme am Hafenbecken. Rundumblick bei Tag und Nacht, Wohnung auf der Fassade wählen, Etagenpläne mit Penthouses.",
      url: "https://app2.flatplan.de/viewer/demo-hafentuerme",
      poster: "/images/demo-hafentuerme.webp",
      posterAlt: "3D-Ansicht zweier geschwungener Wohntürme am Wasser im Wohnungsfinder",
    },
    {
      slug: "wiesengrund",
      name: "Wiesengrund",
      kind: "Stadtquartier · Miete",
      text: "Ein ganzes Quartier mit vielen Mehrfamilienhäusern. Freie und geförderte Mietwohnungen filtern, Haus auswählen, Grundriss öffnen.",
      url: "https://app2.flatplan.de/viewer/demo-wiesengrund",
      poster: "/images/demo-wiesengrund.webp",
      posterAlt: "3D-Ansicht eines Wohnquartiers mit vielen Mehrfamilienhäusern im Wohnungsfinder",
    },
  ],
} as const;

export const ogImage = {
  url: "/images/og-flatplan.jpg",
  width: 1200,
  height: 630,
  alt: "3D-Ansicht eines Wohnprojekts im flatplan.de Wohnungsfinder",
};

/** Eigenes Vorschaubild je Leistungs-/Produktseite: das Kopfbild der Seite selbst (Originaldatei, mind. 1200 px breit). */
export const pageOgImages: Record<string, { url: string; width: number; height: number; alt: string }> = {
  "/features": { url: "/images/finder-3d-fassade.webp", width: 1800, height: 1253, alt: "Wohnungsfinder mit 3D-Ansicht eines Wohnprojekts" },
  "/funktionen/3d-grundrisse": { url: "/images/grundriss-plaene-tisch.webp", width: 1600, height: 1067, alt: "Ausgedruckte Grundrisspläne eines Neubaus auf einem Besprechungstisch" },
  "/funktionen/lead-generierung": { url: "/images/bauzaun-qr-scan.webp", width: 1600, height: 1067, alt: "Person scannt mit dem Smartphone einen QR-Code am Bauzaun eines Neubaus" },
  "/funktionen/pdf-expose": { url: "/images/expose-preisliste.webp", width: 1600, height: 1067, alt: "Gedrucktes Exposé und Preisliste einer Neubauwohnung auf einem Schreibtisch" },
  "/funktionen/vertriebsstand": { url: "/images/bank-finanzierung-gespraech.webp", width: 1600, height: 1067, alt: "Gespräch zur Projektfinanzierung mit Unterlagen auf dem Tisch" },
  "/vorverkaufsquote-rechner": { url: "/images/bank-finanzierung-gespraech.webp", width: 1600, height: 1067, alt: "Gespräch zur Projektfinanzierung mit Unterlagen auf dem Tisch" },
  "/mabv-ratenplan-rechner": { url: "/images/bank-finanzierung-gespraech.webp", width: 1600, height: 1067, alt: "Gespräch zur Projektfinanzierung mit Unterlagen auf dem Tisch" },
  "/sonnenstunden-rechner": { url: "/images/sonnenstand-loggia.webp", width: 1600, height: 1067, alt: "Sonnige Loggia eines Neubaus mit langen Schatten am Abend" },
  "/vorlagen/preisliste-neubau": { url: "/images/expose-preisliste.webp", width: 1600, height: 1067, alt: "Gedrucktes Exposé und Preisliste einer Neubauwohnung auf einem Schreibtisch" },
  "/funktionen/integrationen": { url: "/images/vertriebsteam-buero.webp", width: 1600, height: 1067, alt: "Vertriebsteam bespricht im Büro Anfragen zu einem Neubauprojekt am Bildschirm" },
  "/funktionen/live-status": { url: "/images/finder-3d-fassade.webp", width: 1800, height: 1253, alt: "Fassade eines Neubaus mit farbig markiertem Wohnungsstatus im Wohnungsfinder" },
  "/funktionen/sonnenstand": { url: "/images/sonnenstand-loggia.webp", width: 1600, height: 1067, alt: "Sonnige Loggia eines Neubaus mit langen Schatten am Abend" },
  "/funktionen/living-configurator": { url: "/images/neubau-wohnen.webp", width: 1600, height: 1067, alt: "Wohnbereich einer Neubauwohnung" },
  "/funktionen/matterport-rundgang": { url: "/images/rundgang-tablet-wohnung.webp", width: 1600, height: 1067, alt: "Tablet mit dem Rundgang durch eine Wohnung" },
  "/funktionen/ki-zugriff-mcp": { url: "/images/dashboard-vertrieb-laptop.webp", width: 1600, height: 1067, alt: "Laptop mit Dashboard auf einem Schreibtisch" },
  "/funktionen/ab-tests": { url: "/images/dashboard-vertrieb-laptop.webp", width: 1600, height: 1067, alt: "Laptop mit Dashboard auf einem Schreibtisch" },
  "/funktionen/anmeldung-passkey": { url: "/images/vertriebsteam-buero.webp", width: 1600, height: 1067, alt: "Vertriebsteam im Büro" },
  "/funktionen/fragebogen-und-berichte": { url: "/images/expose-preisliste.webp", width: 1600, height: 1067, alt: "Exposé und Preisliste auf einem Tisch" },
  "/branchen/bautraeger": { url: "/images/dashboard-vertrieb-laptop.webp", width: 1600, height: 1067, alt: "Laptop mit Vertriebsdashboard und Wohnungsstatus eines Neubauprojekts" },
  "/branchen/immobilienmakler": { url: "/images/makler-praesentation.webp", width: 1600, height: 1067, alt: "Makler präsentiert einem Bauträger ein Neubauprojekt am Bildschirm" },
  "/branchen/projektentwicklung": { url: "/images/quartier-luftbild.webp", width: 1600, height: 1067, alt: "Luftbild eines Wohnquartiers mit mehreren Neubauten" },
  "/use-cases/neubauvertrieb": { url: "/images/bauzaun-qr-scan.webp", width: 1600, height: 1067, alt: "Passantin scannt einen QR-Code am Bauzaun eines Neubauprojekts" },
  "/use-cases/virtuelle-besichtigung": { url: "/images/rundgang-tablet-wohnung.webp", width: 1600, height: 1067, alt: "Tablet mit 360°-Rundgang durch eine Neubauwohnung" },
  "/wohnungsfinder-fuer-bautraeger": { url: "/images/wohnungsfinder-fuer-bautraeger-hero.webp", width: 1600, height: 900, alt: "Zwei Wohntürme im Wohnungsfinder, Einheiten farbig nach Status markiert" },
  "/referenzen": { url: "/images/demo-hafentuerme.webp", width: 1600, height: 900, alt: "3D-Ansicht zweier geschwungener Wohntürme am Wasser im Wohnungsfinder" },
};

/** Einheitliche Page-Metadata mit Canonical & Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
  image = pageOgImages[path] ?? ogImage,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width?: number; height?: number; alt: string };
}): Metadata {
  const url = `${site.url}${path}`;
  // Marken-Suffix nur anhängen, solange der Titel in rund 60 Zeichen passt.
  const fits = title.length + " | flatplan.de".length <= 60;
  return {
    title: fits ? title : { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "de_DE",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
