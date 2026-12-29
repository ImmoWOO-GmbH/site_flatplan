import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";
import { ANLEITUNGEN } from "@/content/anleitungen";
import imageMap from "@/data/sitemap-images.json";

// Bilder-Sitemap: Seite -> Bilder, die im HTML stehen (scripts/build-sitemap-images.py).
const images = imageMap as Record<string, string[]>;
const imagesFor = (path: string) => (images[path || "/"] ? { images: images[path || "/"] } : {});

export const revalidate = 300;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/features", priority: 0.9, changeFrequency: "monthly" },
    { path: "/funktionen/3d-grundrisse", priority: 0.9, changeFrequency: "monthly" },
    { path: "/funktionen/lead-generierung", priority: 0.9, changeFrequency: "monthly" },
    { path: "/funktionen/vertriebsstand", priority: 0.8, changeFrequency: "monthly" },
    { path: "/funktionen/pdf-expose", priority: 0.8, changeFrequency: "monthly" },
    { path: "/funktionen/integrationen", priority: 0.8, changeFrequency: "monthly" },
    { path: "/funktionen/live-status", priority: 0.8, changeFrequency: "monthly" },
    { path: "/funktionen/sonnenstand", priority: 0.8, changeFrequency: "monthly" },
    { path: "/funktionen/living-configurator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/funktionen/matterport-rundgang", priority: 0.7, changeFrequency: "monthly" },
    { path: "/funktionen/ki-zugriff-mcp", priority: 0.7, changeFrequency: "monthly" },
    { path: "/funktionen/ab-tests", priority: 0.7, changeFrequency: "monthly" },
    { path: "/funktionen/anmeldung-passkey", priority: 0.7, changeFrequency: "monthly" },
    { path: "/funktionen/fragebogen-und-berichte", priority: 0.7, changeFrequency: "monthly" },
    { path: "/flatplan-vs-beyonity", priority: 0.7, changeFrequency: "monthly" },
    { path: "/branchen/bautraeger", priority: 0.9, changeFrequency: "monthly" },
    { path: "/branchen/immobilienmakler", priority: 0.9, changeFrequency: "monthly" },
    { path: "/branchen/projektentwicklung", priority: 0.9, changeFrequency: "monthly" },
    { path: "/use-cases/neubauvertrieb", priority: 0.8, changeFrequency: "monthly" },
    { path: "/use-cases/virtuelle-besichtigung", priority: 0.8, changeFrequency: "monthly" },
    { path: "/preise", priority: 0.8, changeFrequency: "monthly" },
    { path: "/ablauf", priority: 0.8, changeFrequency: "monthly" },
    { path: "/wohnungsfinder-auswaehlen", priority: 0.7, changeFrequency: "monthly" },
    { path: "/wohnungsfinder-fuer-bautraeger", priority: 0.9, changeFrequency: "monthly" },
    { path: "/vertriebssoftware-bautraeger", priority: 0.9, changeFrequency: "monthly" },
    { path: "/bautraeger-vertriebssoftware-vergleich", priority: 0.8, changeFrequency: "monthly" },
    { path: "/interaktiver-wohnungsfinder", priority: 0.8, changeFrequency: "monthly" },
    { path: "/verfuegbarkeitsliste-neubau-online", priority: 0.9, changeFrequency: "monthly" },
    { path: "/vorverkaufsquote-rechner", priority: 0.8, changeFrequency: "monthly" },
    { path: "/werkzeuge", priority: 0.8, changeFrequency: "monthly" },
    { path: "/mabv-ratenplan-rechner", priority: 0.8, changeFrequency: "monthly" },
    { path: "/openimmo-xml-pruefen", priority: 0.8, changeFrequency: "monthly" },
    { path: "/sonnenstunden-rechner", priority: 0.8, changeFrequency: "monthly" },
    { path: "/vorlagen/preisliste-neubau", priority: 0.8, changeFrequency: "monthly" },
    { path: "/vorlagen/baubeschreibung-muster", priority: 0.8, changeFrequency: "monthly" },
    { path: "/wohnungsfinder-eigenbau-oder-anbieter", priority: 0.9, changeFrequency: "monthly" },
    { path: "/integrationen/onoffice", priority: 0.7, changeFrequency: "monthly" },
    { path: "/integrationen/propstack", priority: 0.7, changeFrequency: "monthly" },
    { path: "/integrationen/flowfact", priority: 0.7, changeFrequency: "monthly" },
    { path: "/integrationen/openimmo", priority: 0.7, changeFrequency: "monthly" },
    { path: "/referenzen", priority: 0.8, changeFrequency: "monthly" },
    { path: "/vorteile", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/anleitungen", priority: 0.6, changeFrequency: "monthly" },
    ...ANLEITUNGEN.map((a) => ({ path: `/anleitungen/${a.slug}`, priority: 0.6, changeFrequency: "monthly" as const })),
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/neuigkeiten", priority: 0.6, changeFrequency: "weekly" },
    { path: "/wissen/glossar", priority: 0.6, changeFrequency: "monthly" },
    { path: "/sicherheit", priority: 0.5, changeFrequency: "monthly" },
    { path: "/ueber-uns", priority: 0.5, changeFrequency: "monthly" },
    { path: "/demo-unterlagen", priority: 0.7, changeFrequency: "monthly" },
    { path: "/demo", priority: 0.9, changeFrequency: "monthly" },
    { path: "/kontakt", priority: 0.8, changeFrequency: "monthly" },
  ];

  const posts = getAllPosts();
  const newest = posts.map((p) => p.updated ?? p.date).sort().at(-1);

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route.path}`,
      ...imagesFor(route.path),
      ...(route.path === "/blog" && newest ? { lastModified: new Date(`${newest}T12:00:00Z`) } : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      ...imagesFor(`/blog/${post.slug}`),
      lastModified: new Date(`${post.updated ?? post.date}T12:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
