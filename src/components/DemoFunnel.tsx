"use client";
import Link from "next/link";
import { track } from "@/lib/track";
import { getEntry } from "@/components/EntryTracker";
import { useEffect, useRef, useState } from "react";
import { IconCheck, IconLoader } from "@/components/icons";
import { channels, crms, currentSheets, dateProblem, documents, durations, features, dayLabel, forms, roles, stages, timeSlots, todayBerlin, wishDays } from "@/lib/demo";

type Slot = { datum: string; zeit: string };
type State = {
  rolle: string;
  firma: string;
  projektname: string;
  ort: string;
  einheiten: string;
  stand: string;
  vertriebsstart: string;
  vermarktung: string;
  aktuell: string[];
  unterlagen: string[];
  funktionen: string[];
  crm: string;
  herausforderung: string;
  termine: Slot[];
  dauer: string;
  kanal: string;
  name: string;
  email: string;
  telefon: string;
  nachricht: string;
  einwilligung: boolean;
};

const empty: State = {
  rolle: "", firma: "", projektname: "", ort: "", einheiten: "", stand: "", vertriebsstart: "", vermarktung: "",
  aktuell: [], unterlagen: [], funktionen: [], crm: "", herausforderung: "",
  termine: [{ datum: "", zeit: "" }, { datum: "", zeit: "" }],
  dauer: "30", kanal: "Videocall", name: "", email: "", telefon: "", nachricht: "", einwilligung: false,
};

const stepNames = ["Wer sind Sie", "Projekt", "Terminwunsch", "Kontakt"];

export default function DemoFunnel() {
  const [step, setStep] = useState(0);
  const [v, setV] = useState<State>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [today, setToday] = useState("");
  const [second, setSecond] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const hp = useRef<HTMLInputElement>(null);

  const mounted = useRef(false);
  useEffect(() => {
    setToday(todayBerlin());
    // Vorbelegung aus dem Tarif-Finder, nur gültige Werte
    const q = new URLSearchParams(window.location.search);
    const rolle = q.get("rolle") ?? "";
    const einheiten = q.get("einheiten") ?? "";
    const check = (q.get("check") ?? "").slice(0, 200);
    const aktuell = q.get("aktuell") ?? "";
    setV((s) => ({
      ...s,
      nachricht: check ? `Bedarfs-Check: ${check}` : s.nachricht,
      aktuell: (currentSheets as readonly string[]).includes(aktuell) ? [aktuell] : s.aktuell,
      rolle: (roles as readonly string[]).includes(rolle) ? rolle : s.rolle,
      einheiten: /^\d{1,5}$/.test(einheiten) ? einheiten : s.einheiten,
    }));
  }, []);
  useEffect(() => {
    if (mounted.current) heading.current?.focus();
    mounted.current = true;
  }, [step, status]);

  const set = <K extends keyof State>(k: K, val: State[K]) => setV((s) => ({ ...s, [k]: val }));
  const toggle = (k: "aktuell" | "unterlagen" | "funktionen", item: string) =>
    set(k, v[k].includes(item) ? v[k].filter((x) => x !== item) : [...v[k], item]);
  const setSlot = (i: number, patch: Partial<Slot>) => set("termine", v.termine.map((s, j) => (j === i ? { ...s, ...patch } : s)));

  function validate(s: number): Record<string, string> {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!v.rolle) e.rolle = "Bitte wählen Sie Ihre Rolle.";
      if (!v.firma.trim()) e.firma = "Bitte geben Sie Ihre Firma an.";
    }
    if (s === 1 && v.einheiten && !/^\d{1,5}$/.test(v.einheiten.trim())) e.einheiten = "Bitte eine ganze Zahl angeben.";
    if (s === 2) {
      const filled = v.termine.map((t, i) => ({ t, i })).filter(({ t }) => t.datum);
      if (filled.length === 0) e.termin0 = "Bitte wählen Sie mindestens einen Wunschtermin.";
      for (const { t, i } of filled) {
        if (!t.zeit) e[`termin${i}`] = "Bitte eine Uhrzeit wählen.";
        const p = dateProblem(t.datum, today || todayBerlin());
        if (p) e[`termin${i}`] = p;
      }
    }
    if (s === 3) {
      if (!v.name.trim()) e.name = "Bitte geben Sie Ihren Namen an.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
      if (!v.einwilligung) e.einwilligung = "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.";
    }
    return e;
  }

  function goto(n: number) {
    setErrors({});
    setStep(n);
    window.scrollTo({ top: document.getElementById("demo-funnel")?.offsetTop ? (document.getElementById("demo-funnel")!.offsetTop - 80) : 0, behavior: "smooth" });
  }

  async function submit() {
    setStatus("sending");
    setServerError("");
    const utm: Record<string, string> = {};
    new URLSearchParams(window.location.search).forEach((val, key) => {
      if (/^utm_[a-z_]{1,20}$/.test(key)) utm[key] = val.slice(0, 100);
    });
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rolle: v.rolle,
          firma: v.firma,
          projekt: {
            projektname: v.projektname, ort: v.ort, einheiten: v.einheiten, stand: v.stand, vertriebsstart: v.vertriebsstart,
            vermarktung: v.vermarktung, aktuell: v.aktuell, unterlagen: v.unterlagen, funktionen: v.funktionen, crm: v.crm,
            herausforderung: v.herausforderung,
          },
          termine: v.termine.filter((t) => t.datum),
          dauer: v.dauer, kanal: v.kanal, name: v.name, email: v.email, telefon: v.telefon, nachricht: v.nachricht,
          einwilligung: v.einwilligung, utm, ...getEntry(), website: hp.current?.value ?? "",
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Der Versand ist fehlgeschlagen.");
      }
      track("Demo angefragt", { kanal: v.kanal });
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Der Versand ist fehlgeschlagen.");
    }
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (status === "sending") return;
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => (document.querySelector("[aria-invalid='true']") as HTMLElement | null)?.focus());
      return;
    }
    if (step < 3) goto(step + 1);
    else submit();
  }

  if (status === "sent") {
    return (
      <div className="card form-card form-success" role="status" id="demo-funnel">
        <span className="icon-dot" aria-hidden="true">
          <IconCheck size={20} />
        </span>
        <h2 className="type-card" tabIndex={-1} ref={heading}>
          Danke, Ihr Terminwunsch ist angekommen.
        </h2>
        <p>
          Das ist noch keine Terminbestätigung. Wir prüfen Ihre Wunschtermine und bestätigen den Termin persönlich per E-Mail oder Telefon.
        </p>
        <Link href="/" className="btn btn-secondary btn-sm">
          Zur Startseite
        </Link>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <p className="field-error" id={`err-${k}`}>{errors[k]}</p> : null);
  const inv = (k: string) => ({ "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? `err-${k}` : undefined });

  const choice = (name: string, options: readonly string[], value: string, onChange: (x: string) => void) => (
    <div className="choice-row">
      {options.map((o) => (
        <label key={o} className="choice">
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );
  const multi = (k: "aktuell" | "unterlagen" | "funktionen", options: readonly string[]) => (
    <div className="choice-row">
      {options.map((o) => (
        <label key={o} className="choice">
          <input type="checkbox" checked={v[k].includes(o)} onChange={() => toggle(k, o)} />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="card form-card funnel" id="demo-funnel" noValidate>
      <nav aria-label="Fortschritt">
        <ol className="funnel-steps">
          {stepNames.map((n, i) => (
            <li key={n} aria-current={i === step ? "step" : undefined} data-state={i < step ? "done" : i === step ? "current" : "todo"}>
              <span className="funnel-dot" aria-hidden="true">{i < step ? <IconCheck size={14} /> : i + 1}</span>
              <span className="funnel-label">{n}</span>
            </li>
          ))}
        </ol>
      </nav>
      <div className="funnel-bar" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-label={`Schritt ${step + 1} von 4`}>
        <span style={{ width: `${((step + 1) / 4) * 100}%` }} />
      </div>
      <p className="small text-body" style={{ marginTop: "0.75rem" }}>Schritt {step + 1} von 4</p>

      {step === 0 ? (
        <section aria-labelledby="funnel-h">
          <h2 id="funnel-h" className="type-card" tabIndex={-1} ref={heading}>Wer sind Sie?</h2>
          <fieldset className="field" style={{ border: 0, padding: 0, margin: "1.25rem 0 0" }}>
            <legend>Ihre Rolle *</legend>
            {choice("rolle", roles, v.rolle, (x) => set("rolle", x))}
            {err("rolle")}
          </fieldset>
          <div className="field" style={{ marginTop: "1.25rem" }}>
            <label htmlFor="f-firma">Firma *</label>
            <input id="f-firma" type="text" autoComplete="organization" value={v.firma} onChange={(e) => set("firma", e.target.value)} {...inv("firma")} />
            {err("firma")}
          </div>
        </section>
      ) : null}

      {step === 1 ? (
        <section aria-labelledby="funnel-h">
          <h2 id="funnel-h" className="type-card" tabIndex={-1} ref={heading}>Ihr Projekt</h2>
          <p className="small text-body" style={{ marginTop: "0.4rem" }}>Alle Angaben sind freiwillig. Sie helfen uns, die Demo auf Ihr Vorhaben zuzuschneiden. Sie können den Schritt überspringen.</p>
          <div className="form-grid" style={{ marginTop: "1.25rem" }}>
            <div className="field">
              <label htmlFor="f-pn">Projektname</label>
              <input id="f-pn" type="text" value={v.projektname} onChange={(e) => set("projektname", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="f-ort">Ort / PLZ</label>
              <input id="f-ort" type="text" autoComplete="postal-code" value={v.ort} onChange={(e) => set("ort", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="f-we">Anzahl Wohneinheiten</label>
              <input id="f-we" type="text" inputMode="numeric" value={v.einheiten} onChange={(e) => set("einheiten", e.target.value)} {...inv("einheiten")} />
              {err("einheiten")}
            </div>
            <div className="field">
              <label htmlFor="f-vs">Geplanter Vertriebsstart</label>
              <input id="f-vs" type="month" value={v.vertriebsstart} onChange={(e) => set("vertriebsstart", e.target.value)} />
            </div>
            <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>Stand des Projekts</legend>
              {choice("stand", stages, v.stand, (x) => set("stand", x))}
            </fieldset>
            <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>Vermarktungsform</legend>
              {choice("vermarktung", forms, v.vermarktung, (x) => set("vermarktung", x))}
            </fieldset>
            <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>Aktuell genutzte Preisliste oder Exposé</legend>
              {multi("aktuell", currentSheets)}
            </fieldset>
            <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>Vorhandene Unterlagen</legend>
              {multi("unterlagen", documents)}
            </fieldset>
            <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>Gewünschte Funktionen</legend>
              {multi("funktionen", features)}
            </fieldset>
            <div className="field">
              <label htmlFor="f-crm">Vorhandenes CRM oder Software</label>
              <select id="f-crm" value={v.crm} onChange={(e) => set("crm", e.target.value)}>
                <option value="">Keine Angabe</option>
                {crms.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="f-hc">Größte Herausforderung im Vertrieb</label>
              <textarea id="f-hc" rows={3} value={v.herausforderung} onChange={(e) => set("herausforderung", e.target.value)} />
            </div>
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section aria-labelledby="funnel-h">
          <h2 id="funnel-h" className="type-card" tabIndex={-1} ref={heading}>Ihr Terminwunsch</h2>
          <p className="small text-body" style={{ marginTop: "0.4rem" }}>
            Wählen Sie Tag und Uhrzeit aus den nächsten zehn Werktagen, auf Wunsch mit einem Alternativtermin. Zeiten in Europe/Berlin. Das ist ein Terminwunsch, wir bestätigen den Termin persönlich.
          </p>
          <div className="slots">
            {v.termine.slice(0, second ? 2 : 1).map((t, i) => (
              <div key={i} style={{ display: "grid", gap: "1rem" }}>
                <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }} {...inv(`termin${i}`)}>
                  <legend>{i === 0 ? "Tag wählen *" : "Alternativer Tag"}</legend>
                  <div className="choice-row">
                    {(today ? wishDays(today) : []).map((d) => (
                      <label key={d} className="choice">
                        <input type="radio" name={`tag${i}`} value={d} checked={t.datum === d} onChange={() => setSlot(i, { datum: d })} />
                        <span>{dayLabel(d)}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
                  <legend>{i === 0 ? "Uhrzeit wählen *" : "Alternative Uhrzeit"}</legend>
                  <div className="choice-row">
                    {timeSlots.map((z) => (
                      <label key={z} className="choice">
                        <input type="radio" name={`zeit${i}`} value={z} checked={t.zeit === z} onChange={() => setSlot(i, { zeit: z })} />
                        <span>{z}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {err(`termin${i}`)}
              </div>
            ))}
            {!second ? (
              <p><button type="button" className="btn btn-text" onClick={() => setSecond(true)}>Alternativtermin ergänzen</button></p>
            ) : null}
          </div>
          <div className="form-grid" style={{ marginTop: "1.25rem" }}>
            <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>Dauer</legend>
              {choice("dauer", durations, v.dauer, (x) => set("dauer", x))}
              <p className="small text-body" style={{ marginTop: "0.4rem" }}>in Minuten</p>
            </fieldset>
            <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>Kanal</legend>
              {choice("kanal", channels, v.kanal, (x) => set("kanal", x))}
            </fieldset>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section aria-labelledby="funnel-h">
          <h2 id="funnel-h" className="type-card" tabIndex={-1} ref={heading}>Wie erreichen wir Sie?</h2>
          <div className="form-grid" style={{ marginTop: "1.25rem" }}>
            <div className="field">
              <label htmlFor="f-name">Name *</label>
              <input id="f-name" type="text" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} {...inv("name")} />
              {err("name")}
            </div>
            <div className="field">
              <label htmlFor="f-mail">E-Mail *</label>
              <input id="f-mail" type="email" autoComplete="email" placeholder="name@firma.de" value={v.email} onChange={(e) => set("email", e.target.value)} {...inv("email")} />
              {err("email")}
            </div>
            <div className="field full">
              <label htmlFor="f-tel">Telefon (optional)</label>
              <input id="f-tel" type="tel" autoComplete="tel" value={v.telefon} onChange={(e) => set("telefon", e.target.value)} />
            </div>
            <div className="field full">
              <label htmlFor="f-msg">Nachricht (optional)</label>
              <textarea id="f-msg" rows={4} value={v.nachricht} onChange={(e) => set("nachricht", e.target.value)} />
            </div>
            <div className="field full">
              <label className="consent">
                <input type="checkbox" checked={v.einwilligung} onChange={(e) => set("einwilligung", e.target.checked)} {...inv("einwilligung")} />
                <span>
                  Ich willige in die Verarbeitung meiner Angaben zur Bearbeitung meiner Demo-Anfrage ein. Details in der{" "}
                  <Link href="/datenschutz" className="inline-link" target="_blank">Datenschutzerklärung</Link>. *
                </span>
              </label>
              {err("einwilligung")}
            </div>
          </div>
          <input ref={hp} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
        </section>
      ) : null}

      <div aria-live="polite" role="status">
        {Object.keys(errors).length ? <p className="sr-only">Bitte prüfen Sie Ihre Angaben: {Object.values(errors).join(" ")}</p> : null}
      </div>
      {status === "error" ? <p role="alert" className="form-error">{serverError}</p> : null}

      <div className="funnel-nav">
        {step > 0 ? (
          <button type="button" className="btn btn-secondary" onClick={() => goto(step - 1)} disabled={status === "sending"}>
            <span aria-hidden="true">←</span> Zurück
          </button>
        ) : <span />}
        <div className="funnel-nav-right">
          {step === 1 ? (
            <button type="button" className="btn btn-text" onClick={() => goto(2)}>Überspringen</button>
          ) : null}
          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? (
              <><IconLoader size={18} /> Wird gesendet …</>
            ) : step === 3 ? (
              <>Terminwunsch senden <span aria-hidden="true" className="arrow-nudge">→</span></>
            ) : (
              <>Weiter <span aria-hidden="true" className="arrow-nudge">→</span></>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
