"use client";
import { useState } from "react";
import { BAUSTEINE, MABV_BEISPIEL, berechneMabv } from "@/lib/mabv";
import { leseZahl } from "@/lib/vorverkaufsquote";

const euro = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
const prozent = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + " %";

export function MabvRechner() {
  const [summe, setSumme] = useState(MABV_BEISPIEL.summe.toLocaleString("de-DE"));
  const [erbbau, setErbbau] = useState(false);
  const [entfaellt, setEntfaellt] = useState<string[]>([]);
  const [zuordnung, setZuordnung] = useState(MABV_BEISPIEL.zuordnung);

  const wert = leseZahl(summe);
  const fehler =
    wert === null ? "Bitte nur Zahlen eingeben, zum Beispiel 450.000." : wert <= 0 ? "Geben Sie die Vertragssumme an." : entfaellt.length === BAUSTEINE.length ? "Mindestens eine Leistung muss anfallen." : null;
  const e = fehler ? null : berechneMabv({ summe: wert!, erbbau, entfaellt, zuordnung });

  function csv() {
    if (!e) return;
    const zeilen = [
      ["Rate", "Bautenstand", "Anteil an der Vertragssumme in Prozent", "Betrag in Euro", "Summe bis hier in Euro"],
      ...e.raten.map((r) => [String(r.nr), r.teile.join(" + "), r.anteil.toFixed(2).replace(".", ","), r.betrag.toFixed(2).replace(".", ","), r.kumuliert.toFixed(2).replace(".", ",")]),
    ];
    const text = "\ufeff" + zeilen.map((z) => z.map((c) => `"${c}"`).join(";")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
    a.download = "mabv-ratenplan.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="card form-card">
      <div className="form-grid">
        <div className="field">
          <label htmlFor="mabv-summe">Vertragssumme in Euro</label>
          <input id="mabv-summe" type="text" inputMode="decimal" autoComplete="off" value={summe} aria-invalid={wert === null || undefined} onChange={(ev) => setSumme(ev.target.value)} />
          <p className="form-note">Kaufpreis laut Bauträgervertrag</p>
        </div>
        <div className="field">
          <label htmlFor="mabv-art">Was wird übertragen?</label>
          <select id="mabv-art" value={erbbau ? "erbbau" : "eigentum"} onChange={(ev) => setErbbau(ev.target.value === "erbbau")}>
            <option value="eigentum">Eigentum am Grundstück (30 Prozent nach Beginn der Erdarbeiten)</option>
            <option value="erbbau">Erbbaurecht (20 Prozent nach Beginn der Erdarbeiten)</option>
          </select>
        </div>
      </div>

      <fieldset className="tool-set">
        <legend>Bautenstände den Raten zuordnen</legend>
        <p className="form-note">
          Die Vorbelegung ist eine übliche Aufteilung auf sieben Raten. Fällt eine Leistung im Bauvorhaben nicht an, nehmen Sie den Haken heraus: Ihr Satz wird auf die übrigen
          verteilt.
        </p>
        <ul className="tool-rows">
          {BAUSTEINE.map((b) => {
            const aus = entfaellt.includes(b.key);
            return (
              <li key={b.key}>
                <label className="tool-check">
                  <input type="checkbox" checked={!aus} onChange={() => setEntfaellt((alt) => (aus ? alt.filter((k) => k !== b.key) : [...alt, b.key]))} />
                  <span>
                    {b.label} <small>({b.satz} Prozent der restlichen Summe)</small>
                  </span>
                </label>
                <label className="tool-rate">
                  <span className="sr-only">Rate für {b.kurz}</span>
                  <select value={zuordnung[b.key]} disabled={aus} onChange={(ev) => setZuordnung((alt) => ({ ...alt, [b.key]: Number(ev.target.value) }))}>
                    {[2, 3, 4, 5, 6, 7].map((n) => (
                      <option key={n} value={n}>
                        Rate {n}
                      </option>
                    ))}
                  </select>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <div aria-live="polite" className="vq-ergebnis">
        {e ? (
          <>
            <p className="vq-quote">
              <strong>{e.raten.length} Raten</strong> für {euro(wert!)}
            </p>
            <div className="pb-table tool-table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Rate</th>
                    <th scope="col">Fällig nach</th>
                    <th scope="col">Anteil</th>
                    <th scope="col">Betrag</th>
                    <th scope="col">Summe bis hier</th>
                  </tr>
                </thead>
                <tbody>
                  {e.raten.map((r) => (
                    <tr key={r.nr}>
                      <th scope="row">{r.nr}</th>
                      <td>{r.teile.join(" + ")}</td>
                      <td className="num">{prozent(r.anteil)}</td>
                      <td className="num">{euro(r.betrag)}</td>
                      <td className="num">{euro(r.kumuliert)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ marginTop: "1.25rem" }}>
              <button type="button" className="btn btn-secondary" onClick={csv}>
                Ratenplan als CSV laden
              </button>
            </p>
          </>
        ) : (
          <p className="form-error" role="alert">
            {fehler}
          </p>
        )}
      </div>
    </div>
  );
}
