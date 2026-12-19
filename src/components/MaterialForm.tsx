"use client";
import Link from "next/link";
import { getEntry } from "@/components/EntryTracker";
import { useState } from "react";
import { IconLoader } from "@/components/icons";
import { site } from "@/lib/site";

export default function MaterialForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/unterlagen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data.entries()),
          einwilligung: data.get("einwilligung") === "on",
          seite: window.location.pathname,
          ...getEntry(),
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Der Versand ist fehlgeschlagen.");
      }
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Der Versand ist fehlgeschlagen.");
    }
  }

  if (status === "sent") {
    return (
      <div className="card form-card form-success" role="status">
        <h2 className="type-card">Die Unterlagen sind unterwegs.</h2>
        <p>Falls nach wenigen Minuten nichts ankommt, schauen Sie bitte im Spam-Ordner nach.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        <a className="btn btn-primary" href={site.demoUrl} target="_blank" rel="noopener noreferrer">
          Demo-Projekt öffnen
        </a>
        <Link className="btn btn-secondary" href="/demo">
          Demo-Termin anfragen
        </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card form-card">
      <h2 className="type-card" style={{ fontSize: "1.3rem", marginBottom: "1.5rem" }}>
        Unterlagen per E-Mail erhalten
      </h2>
      <div className="form-grid">
        <div className="field full">
          <label htmlFor="mat-email">E-Mail *</label>
          <input id="mat-email" name="email" type="email" required autoComplete="email" placeholder="name@firma.de" />
        </div>
        <div className="field">
          <label htmlFor="mat-name">Name</label>
          <input id="mat-name" name="name" type="text" autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="mat-firma">Unternehmen</label>
          <input id="mat-firma" name="firma" type="text" autoComplete="organization" />
        </div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
      <label className="small text-body" style={{ display: "flex", gap: "0.7rem", marginTop: "1.25rem", alignItems: "flex-start" }}>
        <input type="checkbox" name="einwilligung" required style={{ width: "1.15rem", height: "1.15rem", marginTop: "0.2rem", flexShrink: 0, accentColor: "var(--brand)" }} />
        <span>
          Ich willige ein, dass meine Angaben verarbeitet werden, um mir die Unterlagen zu senden und Rückfragen dazu zu bearbeiten. Details in der{" "}
          <Link href="/datenschutz" className="inline-link">
            Datenschutzerklärung
          </Link>
          . *
        </span>
      </label>
      {status === "error" ? (
        <p role="alert" className="form-error">
          {errorMsg}
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary btn-block" disabled={status === "sending"} style={{ marginTop: "1.5rem" }}>
        {status === "sending" ? (
          <>
            <IconLoader size={18} /> Wird gesendet …
          </>
        ) : (
          "Unterlagen anfordern"
        )}
      </button>
    </form>
  );
}
