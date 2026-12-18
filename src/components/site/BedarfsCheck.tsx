"use client";
import Link from "next/link";
import { useState } from "react";
import { roles, currentSheets } from "@/lib/demo";

const FRAGEN = [
  { key: "rolle", frage: "Wer vermarktet?", optionen: roles as readonly string[] },
  { key: "groesse", frage: "Wie groß ist das Projekt?", optionen: ["Bis 10 Wohneinheiten", "11 bis 50 Wohneinheiten", "Mehr als 50 Wohneinheiten", "Noch offen"] },
  { key: "aktuell", frage: "Womit führen Sie die Wohnungsliste bisher?", optionen: currentSheets as readonly string[] },
] as const;

export function BedarfsCheck() {
  const [a, setA] = useState<Record<string, string>>({});
  const fertig = FRAGEN.every((f) => a[f.key]);
  const q = new URLSearchParams();
  if (a.rolle) q.set("rolle", a.rolle);
  if (a.aktuell) q.set("aktuell", a.aktuell);
  if (fertig) q.set("check", `${a.rolle}, ${a.groesse}, Liste bisher: ${a.aktuell}`);
  return (
    <div className="bedarfs-check">
      {FRAGEN.map((f) => (
        <fieldset key={f.key}>
          <legend>{f.frage}</legend>
          <div className="bedarfs-opts">
            {f.optionen.map((o) => (
              <label key={o} className={a[f.key] === o ? "on" : ""}>
                <input type="radio" name={"check-" + f.key} value={o} checked={a[f.key] === o} onChange={() => setA((p) => ({ ...p, [f.key]: o }))} />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div>
        <Link href={`/demo?${q.toString()}#termin`} className="btn btn-primary">
          {fertig ? "Terminwunsch mit diesen Angaben" : "Direkt zum Terminwunsch"}
        </Link>
      </div>
    </div>
  );
}
