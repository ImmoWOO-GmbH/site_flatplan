"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Merkt sich pro Sitzung nur lokal (sessionStorage): letzte Inhaltsseite (Pfad) und den zuletzt angeklickten
// Anfrage-Button (Text, max. 60 Zeichen). Wird nur beim Absenden eines Formulars mitgesendet. Kein Tracker.
const FORM_PATHS = ["/demo", "/kontakt", "/demo-unterlagen"];
const isForm = (p: string) => FORM_PATHS.some((f) => p === f || p.startsWith(f + "/"));

export function EntryTracker() {
  const path = usePathname();
  useEffect(() => {
    try { if (!isForm(path)) sessionStorage.setItem("fp_entry_page", path); } catch { /* ignorieren */ }
  }, [path]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      let p = "";
      try { p = new URL(a.href, location.href).pathname; } catch { return; }
      if (!isForm(p)) return;
      const label = (a.textContent || a.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().slice(0, 60);
      try { sessionStorage.setItem("fp_entry_button", label); } catch { /* ignorieren */ }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}

/** Einstiegsseite und Button fuer den Formular-Payload (nur Pfad/Text, keine Personendaten). */
export function getEntry(): { einstieg?: string; button?: string } {
  try {
    return {
      einstieg: sessionStorage.getItem("fp_entry_page") || undefined,
      button: sessionStorage.getItem("fp_entry_button") || undefined,
    };
  } catch { return {}; }
}
