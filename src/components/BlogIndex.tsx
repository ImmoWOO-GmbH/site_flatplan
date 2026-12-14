"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  category: string;
  /** Rubrik für den Filter, falls die Anzeige abweicht. */
  filter?: string;
  image?: string;
  imageAlt: string;
  readingMinutes?: number;
};

export default function BlogIndex({ posts, categories }: { posts: PostSummary[]; categories: string[] }) {
  const [cat, setCat] = useState("Alle");
  const [q, setQ] = useState("");

  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("kategorie");
    // Kategorie aus der URL erst nach der Hydration übernehmen (statische Seite, kein Mismatch).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (k && categories.includes(k)) setCat(k);
  }, [categories]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter(
      (p) => (cat === "Alle" || (p.filter ?? p.category) === cat) && (!needle || (p.title + " " + p.description + " " + p.category).toLowerCase().includes(needle)),
    );
  }, [posts, cat, q]);
  const [lead, ...rest] = list;

  return (
    <>
      <div className="blog-toolbar">
        <div className="filter-row" role="group" aria-label="Nach Kategorie filtern">
          {["Alle", ...categories].map((c) => (
            <button key={c} type="button" className="filter-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c}
              <span className="filter-count">{c === "Alle" ? posts.length : posts.filter((p) => (p.filter ?? p.category) === c).length}</span>
            </button>
          ))}
        </div>
        <label className="blog-search">
          <span className="sr-only">Artikel durchsuchen</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6" />
            <path d="m15 15 5 5" />
          </svg>
          <input type="search" placeholder="Artikel durchsuchen" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      <p className="sr-only" aria-live="polite">
        {list.length} Artikel gefunden
      </p>

      {lead ? (
        <Link href={`/blog/${lead.slug}`} className="post-featured" style={{ marginTop: "2rem" }}>
          {lead.image ? (
            <div className="media">
              <Image src={lead.image} alt={lead.imageAlt} fill sizes="(min-width:1024px) 55vw, 100vw" priority />
            </div>
          ) : null}
          <div className="body">
            <p className="post-meta">
              {lead.category} · {lead.dateLabel} · {lead.readingMinutes} Min.
            </p>
            <h2>{lead.title}</h2>
            <p>{lead.description}</p>
            <span className="go">
              Artikel lesen <span aria-hidden="true" className="arrow-nudge">→</span>
            </span>
          </div>
        </Link>
      ) : (
        <p className="note-box" style={{ marginTop: "2rem" }}>
          Keine Artikel gefunden. Versuchen Sie einen anderen Suchbegriff.
        </p>
      )}

      <div className="grid grid-3" style={{ marginTop: "1.25rem" }}>
        {rest.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}

export function PostCard({ post }: { post: Pick<PostSummary, "slug" | "title" | "description" | "category" | "image" | "imageAlt" | "readingMinutes"> & { dateLabel?: string } }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card post-card">
      {post.image ? (
        <div className="media">
          <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width:1024px) 24rem, (min-width:640px) 45vw, 100vw" />
        </div>
      ) : null}
      <div className="body">
        <p className="post-meta">
          {post.category}
          {post.readingMinutes ? ` · ${post.readingMinutes} Min.` : ""}
        </p>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
      </div>
    </Link>
  );
}
