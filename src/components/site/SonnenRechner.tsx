"use client";
import { useState } from "react";
import { ORTE, RICHTUNGEN, besonnung, dauer, uhr } from "@/lib/sonne";

const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const TAGE = [
  { label: "21. Juni", wert: "06-21" },
  { label: "20. März", wert: "03-20" },
  { label: "21. Dezember", wert: "12-21" },
];
const grad = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 1 }) + "°";
const zeitraum = (f: [number, number][]) => (f.length ? f.map(([a, b]) => `${uhr(a)} bis ${uhr(b)}`).join(", ") : "keine direkte Sonne");

export function SonnenRechner({ jahr }: { jahr: number }) {
  const [ort, setOrt] = useState("München");
  const [lat, setLat] = useState("48,137");
  const [lon, setLon] = useState("11,575");
  const [richtung, setRichtung] = useState(180);
  const [datum, setDatum] = useState(`${jahr}-06-21`);
  const [horizont, setHorizont] = useState("0");

  const eigene = ort === "eigene";
  const gewaehlt = ORTE.find((o) => o.name === ort);
  const breite = eigene ? Number(lat.replace(",", ".")) : gewaehlt!.lat;
  const laenge = eigene ? Number(lon.replace(",", ".")) : gewaehlt!.lon;
  const hz = Number(horizont.replace(",", "."));
  const [j, m, t] = datum.split("-").map(Number);
  const fehler =
    !Number.isFinite(breite) || !Number.isFinite(laenge) || Math.abs(breite) > 66 || Math.abs(laenge) > 180
      ? "Bitte Breite (bis 66 Grad) und Länge in Grad angeben, zum Beispiel 48,137 und 11,575."
      : !Number.isFinite(hz) || hz < 0 || hz > 60
        ? "Der Horizontwinkel muss zwischen 0 und 60 Grad liegen."
        : !j || !m || !t
          ? "Bitte ein Datum wählen."
          : null;
  const e = fehler ? null : besonnung(j, m, t, breite, laenge, richtung, hz);
  const jahrgang = fehler ? [] : MONATE.map((name, i) => ({ name, tag: besonnung(j, i + 1, 21, breite, laenge, richtung, hz) }));
  const name = RICHTUNGEN.find((r) => r.grad === richtung)?.name ?? "";

  return (
    <div className="card form-card">
      <div className="form-grid">
        <div className="field">
          <label htmlFor="so-ort">Ort</label>
          <select id="so-ort" value={ort} onChange={(ev) => setOrt(ev.target.value)}>
            {ORTE.map((o) => (
              <option key={o.name}>{o.name}</option>
            ))}
            <option value="eigene">Eigene Koordinaten</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="so-richtung">Ausrichtung von Balkon oder Fenster</label>
          <select id="so-richtung" value={richtung} onChange={(ev) => setRichtung(Number(ev.target.value))}>
            {RICHTUNGEN.map((r) => (
              <option key={r.grad} value={r.grad}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
        {eigene ? (
          <>
            <div className="field">
              <label htmlFor="so-lat">Geografische Breite in Grad</label>
              <input id="so-lat" type="text" inputMode="decimal" value={lat} onChange={(ev) => setLat(ev.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="so-lon">Geografische Länge in Grad</label>
              <input id="so-lon" type="text" inputMode="decimal" value={lon} onChange={(ev) => setLon(ev.target.value)} />
            </div>
          </>
        ) : null}
        <div className="field">
          <label htmlFor="so-datum">Datum</label>
          <input id="so-datum" type="date" value={datum} onChange={(ev) => setDatum(ev.target.value)} />
          <p className="tool-chips">
            {TAGE.map((d) => (
              <button key={d.wert} type="button" onClick={() => setDatum(`${j || jahr}-${d.wert}`)}>
                {d.label}
              </button>
            ))}
          </p>
        </div>
        <div className="field">
          <label htmlFor="so-hz">Verbauter Horizont in Grad</label>
          <input id="so-hz" type="text" inputMode="decimal" value={horizont} aria-describedby="so-hz-h" onChange={(ev) => setHorizont(ev.target.value)} />
          <p className="form-note" id="so-hz-h">
            0 bei freier Sicht. Ein gleich hohes Haus in 20 Metern Abstand verdeckt aus dem Erdgeschoss etwa 30 Grad.
          </p>
        </div>
      </div>

      <div aria-live="polite" className="vq-ergebnis">
        {e ? (
          <>
            <p className="vq-quote">
              <strong>{dauer(e.minuten)}</strong> direkte Sonne auf der Seite {name} am {t}. {MONATE[m - 1]}
            </p>
            <div className="so-tag" role="img" aria-label={`Tagesverlauf: Sonne auf der Fassade ${zeitraum(e.fenster)}`}>
              {e.aufgang !== null && e.untergang !== null ? <span className="so-hell" style={{ left: `${(e.aufgang / 1440) * 100}%`, width: `${((e.untergang - e.aufgang) / 1440) * 100}%` }} /> : null}
              {e.fenster.map(([a, b]) => (
                <span key={a} className="so-sonne" style={{ left: `${(a / 1440) * 100}%`, width: `${((b - a) / 1440) * 100}%` }} />
              ))}
            </div>
            <p className="so-achse" aria-hidden="true">
              <span>0 Uhr</span>
              <span>6</span>
              <span>12</span>
              <span>18</span>
              <span>24</span>
            </p>
            <dl className="vq-liste">
              <div>
                <dt>Sonne auf der Fassade</dt>
                <dd>{zeitraum(e.fenster)}</dd>
              </div>
              <div>
                <dt>Sonnenaufgang und Sonnenuntergang</dt>
                <dd>{e.aufgang !== null && e.untergang !== null ? `${uhr(e.aufgang)} und ${uhr(e.untergang)}` : "Sonne geht nicht auf"}</dd>
              </div>
              <div>
                <dt>Höchster Sonnenstand</dt>
                <dd>
                  {grad(e.mittagshoehe)} um {uhr(e.mittag)}
                </dd>
              </div>
            </dl>
            <div className="pb-table tool-table">
              <table>
                <caption className="sr-only">Besonnung der Seite {name} am 21. jedes Monats</caption>
                <thead>
                  <tr>
                    <th scope="col">21. des Monats</th>
                    <th scope="col">Direkte Sonne</th>
                    <th scope="col">Zeitraum</th>
                    <th scope="col">Höchster Stand</th>
                  </tr>
                </thead>
                <tbody>
                  {jahrgang.map((z) => (
                    <tr key={z.name}>
                      <th scope="row">{z.name}</th>
                      <td className="num">{dauer(z.tag.minuten)}</td>
                      <td>{zeitraum(z.tag.fenster)}</td>
                      <td className="num">{grad(z.tag.mittagshoehe)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
