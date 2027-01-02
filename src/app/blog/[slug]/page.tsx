import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { formatDate, getAllPosts, getPost, postImage, PRAXIS, toSummary } from "@/lib/posts";
import { pageMetadata, site } from "@/lib/site";
import { faqSchema } from "@/lib/faq";
import { BlockView, Inline, tocOf } from "@/components/blog/PostBody";
import { PostCard } from "@/components/BlogIndex";
import { ButtonLink, CheckIcon, Crumbs, PanelHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import UnterlagenTeaser from "@/components/site/UnterlagenTeaser";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";

export const revalidate = 300;
export const dynamicParams = true;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const src = postImage(post);
  const image = src ? { url: src, alt: post.imageAlt } : undefined;
  const meta = pageMetadata({ title: post.seoTitle ?? post.title, description: post.description, path: `/blog/${post.slug}`, image });
  return {
    ...meta,
    keywords: [post.keyword, ...(post.keywords ?? [])],
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const related = [
    ...(post.related ?? []).map((s) => all.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p)),
    ...all.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...all.filter((p) => p.slug !== post.slug),
  ]
    .filter((p, i, arr) => p.slug !== post.slug && arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 3);
  const toc = tocOf(post.sections);
  const img = postImage(post);
  const mid = Math.ceil(post.sections.length / 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${site.url}${img || "/images/og-flatplan.jpg"}`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "de-DE",
    keywords: [post.keyword, ...(post.keywords ?? [])].join(", "),
    author: { "@type": "Organization", name: site.company.legalName, url: site.url },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <main>
      <JsonLd
        data={[
          articleSchema,
          breadcrumbs([
            { name: "Start", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          ...(post.faq?.length ? [faqSchema(post.faq)] : []),
        ]}
      />

      <header className="post-hero">
        <div className="container">
          <Crumbs items={[{ name: "Start", href: "/" }, { name: "Blog", href: "/blog" }, { name: post.category }]} />
          <div className="post-hero-grid">
            <div>
              <p className="post-kicker">
                <Link href={`/blog?kategorie=${encodeURIComponent(post.category)}`} className="post-cat">
                  {post.category}
                </Link>
                <span>{post.readingMinutes} Min. Lesezeit</span>
              </p>
              <h1 className="type-hero-md">{post.title}</h1>
              {post.category === PRAXIS ? (
                <p className="note-box praxis-note">
                  <strong>Praxisbeispiel – so könnte es ablaufen.</strong> Figuren und Projekt sind erfunden.
                </p>
              ) : null}
              <p className="type-lead">
                <Inline text={post.intro.split("\n\n")[0]} />
              </p>
              <p className="post-dates">
                Veröffentlicht am <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.updated && post.updated !== post.date ? (
                  <>
                    {" "}
                    · aktualisiert am <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </>
                ) : null}
              </p>
            </div>
            {img ? (
              <div className="post-hero-img">
                <Image src={img} alt={post.imageAlt} fill priority sizes="(min-width:1024px) 40rem, 100vw" />
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <div className="post-layout container">
        <article className="post-main">
          {post.takeaways?.length ? (
            <aside className="post-takeaways" aria-label="Das Wichtigste in Kürze">
              <p className="pb-callout-title">Das Wichtigste in Kürze</p>
              <ul>
                {post.takeaways.map((t, i) => (
                  <li key={i}>
                    <CheckIcon />
                    <span>
                      <Inline text={t} />
                    </span>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}

          <div className="post-body">
            {post.intro
              .split("\n\n")
              .slice(1)
              .map((p, i) => (
                <p key={i}>
                  <Inline text={p} />
                </p>
              ))}
            {post.sections.map((b, i) => (
              <div key={i}>
                <BlockView block={b} />
                {i === mid - 1 ? (
                  <aside className="post-inline-cta">
                    <div>
                      <p className="pb-callout-title">Wohnungsfinder in Aktion sehen</p>
                      <p>Grundriss, Preis und Live-Status direkt auf der Fassade. In 30 Minuten an einem laufenden Projekt gezeigt.</p>
                    </div>
                    <ButtonLink href="/demo">Demo anfragen</ButtonLink>
                  </aside>
                ) : null}
              </div>
            ))}
          </div>

          {post.faq?.length ? (
            <section className="post-faq" aria-labelledby="post-faq-title">
              <h2 id="post-faq-title">Häufige Fragen</h2>
              <Faq items={post.faq} />
            </section>
          ) : null}
          <div style={{ marginTop: "2.5rem" }}>
            <UnterlagenTeaser />
          </div>
        </article>

        <aside className="post-aside">
          <div className="post-aside-sticky">
            {toc.length ? (
              <nav aria-label="Inhaltsverzeichnis" className="post-toc">
                <p className="pb-callout-title">Inhalt</p>
                <ol>
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`}>{t.text}</a>
                    </li>
                  ))}
                  {post.faq?.length ? (
                    <li>
                      <a href="#post-faq-title">Häufige Fragen</a>
                    </li>
                  ) : null}
                </ol>
              </nav>
            ) : null}
            <div className="post-aside-cta">
              <p className="type-card">{post.cta?.title ?? "Ihr Projekt mit Wohnungsfinder"}</p>
              <p>{post.cta?.text ?? "Käufer wählen die Wohnung direkt auf der Fassade. Anfragen kommen mit Wohnungsnummer."}</p>
              <ButtonLink href="/demo" className="btn-block">
                Demo anfragen
              </ButtonLink>
            </div>
          </div>
        </aside>
      </div>

      {related.length ? (
        <Section tone="page" labelledBy="related-title">
          <PanelHead
            id="related-title"
            eyebrow="Weiterlesen"
            title="Passende Artikel"
            aside={
              <ButtonLink href="/blog" variant="text">
                Alle Artikel
              </ButtonLink>
            }
          />
          <div className="panel-body grid grid-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={toSummary(p)} />
            ))}
          </div>
        </Section>
      ) : null}

      <PassendDazu path={`/blog/${post.slug}`} ohne={related.map((p) => `/blog/${p.slug}`)} />
      <CtaSection title={post.cta?.title} text={post.cta?.text} />
    </main>
  );
}
