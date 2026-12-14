"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const OHNE = ["/demo", "/kontakt", "/demo-unterlagen"];

/** Feste Kontaktleiste auf dem Telefon, sichtbar nach dem ersten Scrollen. */
export default function MobileBar() {
  const path = usePathname();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const on = () => setShown(window.scrollY > 500);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);
  if (OHNE.includes(path)) return null;
  return (
    <div className={`mobile-bar${shown ? " is-shown" : ""}`} role="region" aria-label="Schnellkontakt" inert={!shown}>
      <a href={site.company.phoneHref} className="btn btn-secondary btn-sm">
        Anrufen
      </a>
      <a href={site.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
        Live-Demo
      </a>
      <Link href="/demo" className="btn btn-primary btn-sm">
        Demo anfragen
      </Link>
    </div>
  );
}
