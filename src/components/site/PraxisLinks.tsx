import Link from "next/link";
import { getAllPosts, PRAXIS } from "@/lib/posts";
import { Section } from "./blocks";

/** Verweise auf veröffentlichte Praxisbeispiele zu einer Produktseite. Ohne Treffer wird nichts gerendert. */
export function PraxisLinks({ page }: { page: string }) {
  const posts = getAllPosts().filter((p) => p.category === PRAXIS && p.pages?.includes(page));
  if (!posts.length) return null;
  return (
    <Section tight labelledBy="praxis-title">
      <h2 id="praxis-title" className="type-section">
        Praxisbeispiele
      </h2>
      <ul className="point-list">
        {posts.map((p) => (
          <li key={p.slug}>
            <div>
              <h3>
                <Link href={`/blog/${p.slug}`} className="inline-link">
                  {p.title}
                </Link>
              </h3>
              <p>Praxisbeispiel: so könnte es ablaufen.</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
