"use client";
import { useState } from "react";
import { BEISPIEL, berechne, leseZahl, pruefe, type VorverkaufEingabe } from "@/lib/vorverkaufsquote";
import { ButtonLink } from "./blocks";

const felder: { key: keyof VorverkaufEingabe; label: string; hinweis?: string }[] = [
  { key: "einheiten", label: "Wohnungen gesamt" },
  { key: "volumen", label: "Verkaufsvolumen gesamt in Euro", hinweis: "Summe aller Kaufpreise" },
  { key: "verkauft", label: "Davon verkauft (beurkundet)" },
  { key: "verkauftVolumen", label: "Verkauftes Volumen in Euro", hinweis: "Summe der beurkundeten Kaufpreise" },
  { key: "reserviert", label: "Davon reserviert" },
  { key: "zielProzent", label: "Ziel laut Kreditvertrag in Prozent", hinweis: "Bezogen auf das Volumen" },
  { key: "tempo", label: "Beurkundungen pro Monat", hinweis: "Optional, für die Dauer bis zum Ziel" },
];

const euro = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const prozent = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " %";
const start = Object.fromEntries(felder.map((f) => [f.key, BEISPIEL[f.key].toLocaleString("de-DE")])) as Record<keyof VorverkaufEingabe, string>;

export function VorverkaufRechner() {
  const [text, setText] = useState(start);
  const werte = felder.map((f) => [f.key, leseZahl(text[f.key])] as const);
  const unlesbar = new Set(werte.filter(([, v]) => v === null).map(([k]) => k));
  const eingabe = Object.fromEntries(werte.map(([k, v]) => [k, v ?? 0])) as VorverkaufEingabe;
  const fehler = unlesbar.size ? "Bitte nur Zahlen eingeben, zum Beispiel 12.000.000 oder 37,5." : pruefe(eingabe);
  const e = fehler ? null : berechne(eingabe);

  return (
    <div className="card form-card">
      <div className="form-grid">
        {felder.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={`vq-${f.key}`}>{f.label}</label>
            <input
              id={`vq-${f.key}`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={text[f.key]}
              aria-invalid={unlesbar.has(f.key) || undefined}
              aria-describedby={f.hinweis ? `vq-${f.key}-h` : undefined}
              onChange={(ev) => setText((alt) => ({ ...alt, [f.key]: ev.target.value }))}
            />
            {f.hinweis ? (
              <p className="form-note" id={`vq-${f.key}-h`}>
                {f.hinweis}
              </p>
            ) : null}
          </div>
        ))}
      </div>
      <div aria-live="polite" className="vq-ergebnis">
        {e ? (
          <>
            <p className="vq-quote">
              <strong>{prozent(e.quoteVolumen)}</strong> Vorverkaufsquote nach Volumen
            </p>
            <div className="vq-balken" aria-hidden="true">
              <span className="vq-res" style={{ width: `${Math.min(100, e.quoteMitReservierungen)}%` }} />
              <span className="vq-verk" style={{ width: `${Math.min(100, e.quoteVolumen)}%` }} />
              <i style={{ left: `${eingabe.zielProzent}%` }} />
            </div>
            <dl className="vq-liste">
              <div>
                <dt>Quote nach Wohnungen</dt>
                <dd>{prozent(e.quoteEinheiten)}</dd>
              </div>
              <div>
                <dt>Zielvolumen</dt>
                <dd>{euro(e.zielVolumen)}</dd>
              </div>
              <div>
                <dt>Bis zum Ziel fehlen</dt>
                <dd>{e.fehlbetrag > 0 ? euro(e.fehlbetrag) : "nichts, Ziel erreicht"}</dd>
              </div>
              {e.fehlbetrag > 0 && e.fehlendeVerkaeufe != null && e.preisOffen ? (
                <div>
                  <dt>Weitere Verkäufe bei durchschnittlich {euro(e.preisOffen)}</dt>
                  <dd>{e.fehlendeVerkaeufe}</dd>
                </div>
              ) : null}
              {eingabe.reserviert > 0 ? (
                <div>
                  <dt>Quote, wenn alle Reservierungen beurkundet werden</dt>
                  <dd>{prozent(e.quoteMitReservierungen)}</dd>
                </div>
              ) : null}
              {e.monate ? (
                <div>
                  <dt>Dauer bis zum Ziel bei gleichem Tempo</dt>
                  <dd>
                    rund {Math.ceil(e.monate - 1e-9)} {Math.ceil(e.monate - 1e-9) === 1 ? "Monat" : "Monate"}
                  </dd>
                </div>
              ) : null}
            </dl>
          </>
        ) : (
          <p className="field-error">{fehler}</p>
        )}
      </div>
      <p className="form-note">Zum Start stehen Beispielwerte in den Feldern. Ihre Eingaben bleiben im Browser und werden nicht übertragen.</p>
      <div style={{ marginTop: "1.25rem" }}>
        <ButtonLink href={eingabe.einheiten > 0 && !fehler ? `/demo?einheiten=${eingabe.einheiten}` : "/demo"}>Vertriebsstand in der Demo zeigen lassen</ButtonLink>
      </div>
    </div>
  );
}
