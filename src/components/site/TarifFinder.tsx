"use client";
import { useState } from "react";
import { ButtonLink } from "./blocks";

/** Ordnet Projektgröße einem der drei Tarife zu und übergibt die Angaben an den Demo-Funnel. */
export default function TarifFinder() {
  const [einheiten, setEinheiten] = useState("");
  const [mandate, setMandate] = useState(false);
  const n = Number(einheiten);
  const tarif = mandate ? "Mandate" : n > 30 ? "Quartier" : n > 0 ? "Haus" : "";
  const q = new URLSearchParams();
  if (n > 0) q.set("einheiten", String(n));
  if (mandate) q.set("rolle", "Makler im Neubauvertrieb");
  return (
    <div className="card form-card tarif-finder">
      <h2 className="type-card">Welcher Tarif passt zu Ihrem Projekt?</h2>
      <div className="field">
        <label htmlFor="tf-we">Anzahl Wohneinheiten</label>
        <input id="tf-we" type="text" inputMode="numeric" autoComplete="off" placeholder="z. B. 24" value={einheiten} onChange={(e) => setEinheiten(e.target.value.replace(/\D/g, "").slice(0, 5))} />
      </div>
      <label className="tarif-check">
        <input type="checkbox" checked={mandate} onChange={(e) => setMandate(e.target.checked)} />
        Ich bin Makler und vermarkte mehrere Neubauprojekte
      </label>
      <p aria-live="polite" className="tarif-ergebnis">
        {tarif ? (
          <>
            Passender Tarif: <strong>{tarif}</strong>
          </>
        ) : (
          "Geben Sie die Zahl der Wohnungen ein."
        )}
      </p>
      <ButtonLink href={q.size ? `/demo?${q}` : "/demo"}>Mit diesen Angaben Demo anfragen</ButtonLink>
    </div>
  );
}
