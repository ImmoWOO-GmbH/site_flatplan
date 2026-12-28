"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SRC = "https://leaddq.de/tracker.js";
const SITE_ID = "cmy6p25ww000q12zsx9059ger";

let gemeldet: string | null = null;

/**
 * Erkennung von Unternehmen mit LeadDQ (eigener Dienst, ohne Cookies), nur in Produktion und nur auf öffentlichen Seiten.
 * Das Skript meldet beim Laden genau einen Aufruf (Pfad ohne Parameter). Den ersten löst das Element unten aus,
 * bei jedem weiteren Seitenwechsel ohne Neuladen wird es noch einmal eingefügt.
 */
export function LeadDq() {
  const pfad = usePathname();
  const aktiv = process.env.NODE_ENV === "production";
  useEffect(() => {
    if (!aktiv || gemeldet === pfad) return;
    const erster = gemeldet === null;
    gemeldet = pfad;
    if (erster) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = SRC;
    s.dataset.siteId = SITE_ID;
    s.onload = () => s.remove();
    document.head.append(s);
  }, [aktiv, pfad]);
  return aktiv ? <script async src={SRC} data-site-id={SITE_ID} /> : null;
}
