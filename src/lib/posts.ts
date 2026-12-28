import fs from "node:fs";
import path from "node:path";

/**
 * Blog-Speicher. Artikel liegen als JSON in zwei Orten:
 *  1. im Repo unter content/blog/posts (Grundbestand, wird mitgebaut)
 *  2. im persistenten Ordner BLOG_DIR (Server-Volume), Unterordner posts/ und images/
 * Gleiche Slugs im Volume überschreiben den Repo-Stand. Neue Dateien im Volume
 * erscheinen ohne neuen Build (Seiten revalidieren regelmäßig).
 */

export type Block =
  | { type: "text"; heading?: string; body: string }
  | { type: "list"; heading?: string; intro?: string; items: string[]; ordered?: boolean }
  | { type: "checklist"; heading?: string; items: string[] }
  | { type: "steps"; heading?: string; intro?: string; items: { title: string; text: string }[] }
  | { type: "table"; heading?: string; intro?: string; columns: string[]; rows: string[][] }
  | { type: "callout"; tone?: "info" | "tip" | "warning"; title: string; body: string }
  | { type: "code"; heading?: string; intro?: string; label: string; code: string }
  | { type: "image"; src: string; alt: string }
  | { type: "cards"; heading?: string; items: { title: string; text: string }[] }
  | { type: "compare"; heading?: string; left: { title: string; items: string[] }; right: { title: string; items: string[] } };

export type Post = {
  slug: string;
  title: string;
  /** SEO-Titel, falls abweichend (max. 60 Zeichen) */
  seoTitle?: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  keyword: string;
  keywords?: string[];
  image: string;
  imageAlt: string;
  intro: string;
  takeaways?: string[];
  sections: Block[];
  faq?: { q: string; a: string }[];
  related?: string[];
  cta?: { title: string; text: string };
  readingMinutes?: number;
  draft?: boolean;
  /** Produktseiten, die auf diesen Beitrag verlinken (nur Praxisbeispiele). */
  pages?: string[];
};

/** Rubrik der erfundenen Anwendungsgeschichten. */
export const PRAXIS = "Praxisbeispiele";

const REPO_DIR = path.join(process.cwd(), "content", "blog");
const VOLUME_DIR = process.env.BLOG_DIR || "";

function readDir(dir: string): Post[] {
  const postsDir = path.join(dir, "posts");
  if (!dir || !fs.existsSync(postsDir)) return [];
  const out: Post[] = [];
  for (const file of fs.readdirSync(postsDir)) {
    if (!file.endsWith(".json")) continue;
    try {
      const post = JSON.parse(fs.readFileSync(path.join(postsDir, file), "utf8")) as Post;
      if (post.slug && post.title && !post.draft) out.push(post);
    } catch (err) {
      console.error(`Blog: ${file} konnte nicht gelesen werden`, err);
    }
  }
  return out;
}

function wordCount(p: Post): number {
  const text = [
    p.intro,
    ...(p.takeaways ?? []),
    ...p.sections.map((s) => JSON.stringify(s)),
    ...(p.faq ?? []).map((f) => f.q + " " + f.a),
  ].join(" ");
  return text.split(/\s+/).length;
}

/** Heutiges Datum in Berlin (JJJJ-MM-TT). Beiträge mit späterem Datum sind noch nicht öffentlich. */
function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin" }).format(new Date());
}

export function getAllPosts(): Post[] {
  const map = new Map<string, Post>();
  for (const p of readDir(REPO_DIR)) map.set(p.slug, p);
  for (const p of readDir(VOLUME_DIR)) map.set(p.slug, p);
  const now = today();
  return [...map.values()]
    .filter((p) => p.date <= now)
    .map((p) => ({ ...p, readingMinutes: p.readingMinutes ?? Math.max(3, Math.round(wordCount(p) / 200)) }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getCategories(): string[] {
  return [...new Set(getAllPosts().map((p) => p.category))].sort();
}

/** Bilddatei aus Volume oder Repo auflösen (nur einfache Dateinamen). */
export function resolveImage(name: string): string | undefined {
  if (!/^[a-z0-9][a-z0-9._-]*\.(webp|jpg|jpeg|png|avif)$/i.test(name)) return undefined;
  for (const dir of [VOLUME_DIR, REPO_DIR]) {
    if (!dir) continue;
    const file = path.join(dir, "images", name);
    if (fs.existsSync(file)) return file;
  }
  return undefined;
}

/** Öffentliche URL eines Artikelbilds. Absolute Pfade (/images/…) bleiben unverändert. */
export function imageUrl(src: string): string {
  return src.startsWith("/") ? src : `/blog-media/${src}`;
}

/** Bild-URL nur, wenn die Datei schon da ist. Neue Beiträge erscheinen auch ohne Bild. */
export function postImage(p: Post): string | undefined {
  if (!p.image) return undefined;
  const found = p.image.startsWith("/") ? fs.existsSync(path.join(process.cwd(), "public", p.image)) : resolveImage(p.image);
  return found ? imageUrl(p.image) : undefined;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
}

/** Für Karten und Listen: serialisierbare Kurzform mit fertiger Bild-URL. */
export function toSummary(p: Post) {
  return {
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    dateLabel: formatDate(p.date),
    category: p.category === PRAXIS ? "Praxisbeispiel" : p.category,
    filter: p.category,
    image: postImage(p),
    imageAlt: p.imageAlt,
    readingMinutes: p.readingMinutes,
  };
}
