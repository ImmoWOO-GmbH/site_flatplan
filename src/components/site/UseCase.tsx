import type { ReactNode } from "react";
import Link from "next/link";
import { AppShot } from "./AppShot";

/** Alltagsfall: Überschrift, Anlass und Ablauf, darunter die Ansicht aus der Anwendung. */
export function UseCase({
  title,
  children,
  href,
  linkText,
  shot,
  alt,
}: {
  title: string;
  children: ReactNode;
  href: string;
  linkText: string;
  shot: string;
  alt: string;
}) {
  return (
    <article style={{ maxWidth: "56rem" }}>
      <h3 className="type-card" style={{ marginTop: 0 }}>
        {title}
      </h3>
      <div className="stack text-body" style={{ marginTop: "0.75rem", lineHeight: 1.7 }}>
        {children}
        <p>
          <Link href={href} className="inline-link">
            {linkText}
          </Link>
        </p>
      </div>
      <div style={{ marginTop: "1.25rem" }}>
        <AppShot name={shot} alt={alt} sizes="(min-width:1024px) 56rem, 100vw" />
      </div>
    </article>
  );
}
