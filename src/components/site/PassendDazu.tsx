import Link from "next/link";
import { passendZu } from "@/lib/passend";
import { Section } from "./blocks";

/** Verwandte Ratgeber, Funktionen und Werkzeuge (siehe lib/passend), darunter der Weg zu Preis und Anbieter. */
export function PassendDazu({ path, ohne }: { path: string; ohne?: string[] }) {
  const ziele = passendZu(path, ohne);
  const blog = path.startsWith("/blog/");
  return (
    <Section tight labelledBy="passend-title">
      {ziele.length ? (
        <>
          <h2 id="passend-title" className="type-section">
            Passend dazu
          </h2>
          <div className="tool-grid" style={{ marginTop: "1.5rem" }}>
            {ziele.map((z) => (
              <Link key={z.href} href={z.href} className="card tool-card">
                <h3 className="type-card" style={{ margin: 0 }}>
                  {z.title}
                </h3>
                <p>{z.text}</p>
              </Link>
            ))}
          </div>
        </>
      ) : null}
      <p className="text-body" style={{ marginTop: "1.5rem" }}>
        Was ein Wohnungsfinder für Ihr Projekt kostet, steht unter{" "}
        <Link href="/preise" className="inline-link">
          Preise
        </Link>
        {blog ? (
          "."
        ) : (
          <>
            . Mehr über den Anbieter:{" "}
            <Link href="/ueber-uns" className="inline-link">
              Über uns
            </Link>
            ,{" "}
            <Link href="/neuigkeiten" className="inline-link">
              Neuigkeiten
            </Link>
            ,{" "}
            <Link href="/kontakt" className="inline-link">
              Kontakt
            </Link>
            .
          </>
        )}
      </p>
    </Section>
  );
}
