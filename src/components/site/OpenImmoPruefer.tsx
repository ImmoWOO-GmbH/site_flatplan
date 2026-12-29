"use client";
import { useState } from "react";
import { pruefeOpenImmo, type Pruefung } from "@/lib/openimmo-check";

const BEISPIEL = "/downloads/openimmo-beispiel-neubau.xml";
const zahl = (v: string, einheit: string) => (v && !Number.isNaN(Number(v)) ? `${Number(v).toLocaleString("de-DE")} ${einheit}` : v || "–");

export function OpenImmoPruefer() {
  const [xml, setXml] = useState("");
  const [name, setName] = useState("");
  const [e, setE] = useState<Pruefung | null>(null);
  const [meldung, setMeldung] = useState("");

  function pruefe(inhalt: string) {
    setMeldung("");
    if (!inhalt.trim()) {
      setE(null);
      setMeldung("Fügen Sie den Inhalt einer OpenImmo-Datei ein oder wählen Sie eine Datei.");
      return;
    }
    setE(pruefeOpenImmo(new DOMParser().parseFromString(inhalt.replace(/^\ufeff/, ""), "application/xml")));
  }

  async function datei(file: File | undefined) {
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) {
      setMeldung("Die Datei ist größer als 20 MB. Prüfen Sie einen Ausschnitt mit wenigen Objekten.");
      return;
    }
    if (/\.zip$/i.test(file.name)) {
      setMeldung("Das ist ein ZIP-Archiv. Entpacken Sie es und wählen Sie die XML-Datei darin.");
      return;
    }
    const inhalt = await file.text();
    setName(file.name);
    setXml(inhalt);
    pruefe(inhalt);
  }

  async function beispiel() {
    const inhalt = await (await fetch(BEISPIEL)).text();
    setName("openimmo-beispiel-neubau.xml");
    setXml(inhalt);
    pruefe(inhalt);
  }

  const fehler = e?.befunde.filter((b) => b.art === "fehler") ?? [];
  const hinweise = e?.befunde.filter((b) => b.art === "hinweis") ?? [];

  return (
    <div className="card form-card">
      <div className="field">
        <label htmlFor="oi-datei">OpenImmo-Datei (.xml)</label>
        <input id="oi-datei" type="file" accept=".xml,text/xml,application/xml" onChange={(ev) => datei(ev.target.files?.[0])} />
        <p className="form-note">Die Datei bleibt in Ihrem Browser. Es wird nichts hochgeladen oder gespeichert.</p>
      </div>
      <div className="field" style={{ marginTop: "1rem" }}>
        <label htmlFor="oi-xml">Oder Inhalt einfügen{name ? ` (${name})` : ""}</label>
        <textarea id="oi-xml" rows={9} spellCheck={false} className="tool-code" value={xml} onChange={(ev) => setXml(ev.target.value)} placeholder={'<?xml version="1.0" encoding="UTF-8"?>\n<openimmo>…'} />
      </div>
      <p className="tool-actions">
        <button type="button" className="btn btn-primary" onClick={() => pruefe(xml)}>
          Datei prüfen
        </button>
        <button type="button" className="btn btn-secondary" onClick={beispiel}>
          Beispieldatei laden
        </button>
      </p>

      <div aria-live="polite" className="vq-ergebnis">
        {meldung ? (
          <p className="form-error" role="alert">
            {meldung}
          </p>
        ) : null}
        {e ? (
          <>
            <p className="vq-quote">
              <strong>{fehler.length === 0 ? "Keine Fehler gefunden" : `${fehler.length} Fehler`}</strong>
              {e.objekte.length} {e.objekte.length === 1 ? "Objekt" : "Objekte"}
              {e.version ? `, OpenImmo-Version ${e.version}` : ""}, {hinweise.length} {hinweise.length === 1 ? "Hinweis" : "Hinweise"}
            </p>
            {e.objekte.length ? (
              <div className="pb-table tool-table">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Objekt</th>
                      <th scope="col">Titel</th>
                      <th scope="col">Art</th>
                      <th scope="col">Preis</th>
                      <th scope="col">Wohnfläche</th>
                      <th scope="col">Zimmer</th>
                      <th scope="col">Status</th>
                      <th scope="col">Fehler</th>
                      <th scope="col">Hinweise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {e.objekte.slice(0, 200).map((o, i) => (
                      <tr key={i}>
                        <th scope="row">{o.nr}</th>
                        <td>{o.titel || "–"}</td>
                        <td>{o.vermarktung || "–"}</td>
                        <td className="num">{zahl(o.preis, "€")}</td>
                        <td className="num">{zahl(o.flaeche, "m²")}</td>
                        <td className="num">{o.zimmer || "–"}</td>
                        <td>{o.status}</td>
                        <td className="num">{o.fehler}</td>
                        <td className="num">{o.hinweise}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {e.objekte.length > 200 ? <p className="form-note">Die Tabelle zeigt die ersten 200 Objekte. Geprüft wurden alle.</p> : null}
            {fehler.length ? (
              <>
                <h3 className="type-card" style={{ marginTop: "1.75rem" }}>
                  Fehler
                </h3>
                <ul className="tool-befunde">
                  {fehler.slice(0, 300).map((b, i) => (
                    <li key={i}>
                      <strong>{b.wo}:</strong> {b.text}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {hinweise.length ? (
              <>
                <h3 className="type-card" style={{ marginTop: "1.75rem" }}>
                  Hinweise
                </h3>
                <ul className="tool-befunde">
                  {hinweise.slice(0, 300).map((b, i) => (
                    <li key={i}>
                      <strong>{b.wo}:</strong> {b.text}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
}
