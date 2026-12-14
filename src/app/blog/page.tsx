import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { getAllPosts, getCategories, postImage, PRAXIS, toSummary } from "@/lib/posts";
import { pageMetadata, site } from "@/lib/site";
import { StageHero } from "@/components/site/StageHero";
import { CtaSection } from "@/components/site/CtaSection";
import BlogIndex from "@/components/BlogIndex";

export const metadata: Metadata = pageMetadata({
  title: "Blog Neubauvertrieb: Ratgeber für Bauträger",
  description:
    "Ratgeber zum Neubau-Vorverkauf: Vorverkaufsquote, Reservierung, MaBV, Bauzaun-Marketing, CRM, OpenImmo und Datenschutz für Bauträger und Makler.",
  path: "/blog",
});

export const revalidate = 300;

export default function Blog() {
  const blogPosts = getAllPosts();
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "flatplan.de Blog",
    url: `${site.url}/blog`,
    inLanguage: "de-DE",
    publisher: { "@id": `${site.url}/#organization` },
    blogPost: blogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${site.url}/blog/${p.slug}`,
      datePublished: p.date,
      ...(postImage(p) ? { image: `${site.url}${postImage(p)}` } : {}),
    })),
  };

  return (
    <main>
      <JsonLd data={[blogSchema, breadcrumbs([{ name: "Start", path: "/" }, { name: "Blog", path: "/blog" }])]} />
      <StageHero
        id="blog-title"
        crumbs={[{ name: "Start", href: "/" }, { name: "Blog" }]}
        eyebrow="Blog Neubauvertrieb"
        title="Ratgeber für den Neubau-Vorverkauf."
        lead={
          <p>
            {blogPosts.filter((p) => p.category !== PRAXIS).length} Fachartikel für Bauträger, Projektentwickler und Makler: Vorverkaufsquote, Reservierung, MaBV, Marketing am Bauzaun, Visualisierung,
            Schnittstellen und Datenschutz. Praxisnah und ohne Werbesprech.
          </p>
        }
        scene="/images/vertriebsteam-buero.webp"
        sceneAlt="Vertriebsteam im Büro mit Renderings und Grundrissen auf den Bildschirmen"
        cards={[
          { title: "Vorverkauf und Vertrieb", text: "Quote, Warteliste, Reservierung, Restvermarktung." },
          { title: "Recht und Finanzierung", text: "MaBV, Bauträgervertrag, DSGVO, Bankgespräch." },
          { title: "Marketing und Technik", text: "Bauzaun-QR, UTM, CRM, OpenImmo, Visualisierung." },
        ]}
      />

      <section className="section" style={{ borderTop: 0, paddingTop: "2.5rem" }}>
        <div className="container">
          <BlogIndex posts={blogPosts.map(toSummary)} categories={getCategories()} />
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <p className="text-body">
            Neubauprojekt in Vorbereitung? Die{" "}
            <Link href="/demo-unterlagen" className="inline-link">
              Demo-Unterlagen mit Checkliste und Wohnungslisten-Vorlage
            </Link>{" "}
            kommen als PDF per E-Mail.
          </p>
        </div>
      </section>

      <CtaSection
        title="Lieber direkt am eigenen Projekt sehen?"
        text="In der Demo zeigen wir den Wohnungsfinder an einem laufenden Projekt und beantworten Ihre Fragen zu Material, Ablauf und Schnittstellen."
      />
    </main>
  );
}
