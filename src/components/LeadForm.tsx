"use client";
import Link from "next/link";
import { getEntry } from "@/components/EntryTracker";
import { useState } from "react";
import { IconCheck, IconLoader } from "@/components/icons";
import { track } from "@/lib/track";

export default function LeadForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const payload = { ...Object.fromEntries(new FormData(form).entries()), ...getEntry(), seite: window.location.pathname };

    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Der Versand ist fehlgeschlagen.");
      }
      track("Kontakt gesendet");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Der Versand ist fehlgeschlagen.");
    }
  }

  if (status === "sent") {
    return (
      <div className="card form-card form-success" role="status">
        <span className="icon-dot" aria-hidden="true">
          <IconCheck size={20} />
        </span>
        <h3 className="type-card">Danke, Ihre Anfrage ist angekommen.</h3>
        <p>Wir melden uns in der Regel innerhalb eines Werktags, meist mit einem Terminvorschlag für die Demo.</p>
        <button className="btn btn-secondary btn-sm" onClick={() => setStatus("idle")}>
          Weitere Nachricht schreiben
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card form-card" noValidate={false}>
      <h2 className="type-card" style={{ fontSize: "1.3rem" }}>
        Nachricht senden
      </h2>
      <p className="small text-body" style={{ marginTop: "0.4rem", marginBottom: "1.5rem" }}>
        Pflichtfelder sind mit * markiert.
      </p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="lead-name">Name *</label>
          <input id="lead-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="lead-firma">Firma</label>
          <input id="lead-firma" name="firma" type="text" autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="lead-email">E-Mail *</label>
          <input id="lead-email" name="email" type="email" required autoComplete="email" placeholder="name@firma.de" />
        </div>
        <div className="field">
          <label htmlFor="lead-telefon">Telefon</label>
          <input id="lead-telefon" name="telefon" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="lead-projekt">Projekt</label>
          <input id="lead-projekt" name="projekt" type="text" placeholder="z. B. Wohnquartier, 3 Häuser" />
        </div>
        <div className="field">
          <label htmlFor="lead-einheiten">Wohneinheiten</label>
          <select id="lead-einheiten" name="einheiten" defaultValue="">
            <option value="" disabled>
              Bitte wählen
            </option>
            <option value="bis 10">bis 10</option>
            <option value="11–30">11–30</option>
            <option value="31–100">31–100</option>
            <option value="über 100">über 100</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="lead-nachricht">Nachricht</label>
          <textarea
            id="lead-nachricht"
            name="nachricht"
            rows={5}
            placeholder="Lage, Zahl der Wohnungen, geplanter Vertriebsstart. Gibt es schon Renderings und Grundrisse?"
          />
        </div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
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
          <>
            Anfrage senden <span aria-hidden="true" className="arrow-nudge">→</span>
          </>
        )}
      </button>
      <p className="form-note">
        Mit dem Senden willigen Sie in die Verarbeitung Ihrer Angaben zur Bearbeitung der Anfrage ein. Details in der{" "}
        <Link href="/datenschutz" className="inline-link">
          Datenschutzerklärung
        </Link>
        .
      </p>
    </form>
  );
}
