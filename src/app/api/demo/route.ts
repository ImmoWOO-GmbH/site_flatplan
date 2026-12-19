import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { createInquiryTask } from "@/lib/clickup";
import { sendConfirmation } from "@/lib/confirmation";
import { channels, dateProblem, durations, formatDate, slotParts, timeSlots } from "@/lib/demo";

export const runtime = "nodejs";

type Slot = { datum?: string; zeit?: string };
type DemoPayload = {
  rolle?: string;
  firma?: string;
  projekt?: { [key: string]: string | string[] | undefined };
  termine?: Slot[];
  dauer?: string;
  kanal?: string;
  name?: string;
  email?: string;
  telefon?: string;
  nachricht?: string;
  einwilligung?: boolean;
  utm?: Record<string, string>;
  einstieg?: string;
  button?: string;
  seite?: string;
  website?: string; // Honeypot
};

// Einfaches Rate-Limit je IP (im Speicher): 5 Anfragen in 10 Minuten.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const esc = (v: string) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const list = (v: unknown) => (Array.isArray(v) ? v.map((x) => clean(x, 80)).filter(Boolean).join(", ") : clean(v, 200));

export async function POST(request: Request) {
  let data: DemoPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  if (data.website) return NextResponse.json({ ok: true });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unbekannt";
  if (limited(ip)) {
    return NextResponse.json({ error: "Zu viele Anfragen. Bitte versuchen Sie es in einigen Minuten erneut." }, { status: 429 });
  }

  const name = clean(data.name, 200);
  const email = clean(data.email, 200);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Bitte Name und eine gültige E-Mail-Adresse angeben." }, { status: 400 });
  }
  if (data.einwilligung !== true) {
    return NextResponse.json({ error: "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu." }, { status: 400 });
  }

  const slots: string[] = [];
  for (const s of (Array.isArray(data.termine) ? data.termine : []).slice(0, 2)) {
    const d = clean(s?.datum, 10);
    if (!d) continue;
    const part = clean(s?.zeit, 20);
    if (dateProblem(d) || !(timeSlots.includes(part) || (slotParts as readonly string[]).includes(part))) {
      return NextResponse.json({ error: "Ein Wunschtermin ist ungültig. Bitte prüfen Sie Datum und Zeitfenster." }, { status: 400 });
    }
    slots.push(timeSlots.includes(part) ? `${formatDate(d)} ${part} Uhr` : `${formatDate(d)} ${part}`);
  }
  if (slots.length === 0) {
    return NextResponse.json({ error: "Bitte mindestens einen Wunschtermin angeben." }, { status: 400 });
  }
  const dauer = clean(data.dauer, 4);
  const kanal = clean(data.kanal, 30);
  if (!(durations as readonly string[]).includes(dauer) || !(channels as readonly string[]).includes(kanal)) {
    return NextResponse.json({ error: "Bitte Dauer und Kanal wählen." }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !LEAD_TO) {
    console.error("Demo-Funnel: SMTP-Konfiguration unvollständig.");
    return NextResponse.json({ error: "Der Versand ist derzeit nicht möglich. Bitte schreiben Sie uns direkt per E-Mail." }, { status: 500 });
  }

  const p = data.projekt ?? {};
  const utm = Object.entries(data.utm ?? {})
    .filter(([k]) => /^utm_[a-z_]{1,20}$/.test(k))
    .map(([k, v]) => `${k}=${clean(v, 100)}`)
    .join(", ");
  const firma = clean(data.firma, 200);

  const einstiegRaw = clean(data.einstieg, 200);
  const einstieg = einstiegRaw.startsWith("/") ? einstiegRaw.split(/[?#]/)[0] : "";
  const button = clean(data.button, 60).replace(/[\u0000-\u001f]+/g, " ");

  const sections: { title: string; rows: [string, string][] }[] = [
    { title: "Wer", rows: [["Rolle", clean(data.rolle, 60)], ["Firma", firma]] },
    {
      title: "Projektdaten",
      rows: [
        ["Projektname", clean(p.projektname, 200)],
        ["Ort / PLZ", clean(p.ort, 200)],
        ["Wohneinheiten", clean(p.einheiten, 40)],
        ["Stand", clean(p.stand, 40)],
        ["Geplanter Vertriebsstart", clean(p.vertriebsstart, 40)],
        ["Vermarktungsform", clean(p.vermarktung, 40)],
        ["Aktuelle Preisliste/Exposé", list(p.aktuell)],
        ["Vorhandene Unterlagen", list(p.unterlagen)],
        ["Gewünschte Funktionen", list(p.funktionen)],
        ["CRM/Software", clean(p.crm, 100)],
        ["Größte Herausforderung", clean(p.herausforderung, 2000)],
      ],
    },
    { title: "Terminwunsch (Europe/Berlin)", rows: [...slots.map((s, i): [string, string] => [`Wunsch ${i + 1}`, s]), ["Dauer", `${dauer} Minuten`], ["Kanal", kanal]] },
    { title: "Kontakt", rows: [["Name", name], ["E-Mail", email], ["Telefon", clean(data.telefon, 60)], ["Nachricht", clean(data.nachricht, 3000)], ["Einwilligung", "ja (Datenschutz)"]] },
    { title: "Quelle", rows: [["Seite", "/demo (Schritt-Funnel)"], ["Einstiegsseite", einstieg], ["Button", button], ["UTM", utm]] },
  ];
  const shown = sections.map((s) => ({ ...s, rows: s.rows.filter(([, v]) => v) })).filter((s) => s.rows.length);

  const text = shown.map((s) => `${s.title}\n${s.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`).join("\n\n");
  const html = `<h2>Neue Demo-Anfrage über flatplan.de</h2>${shown
    .map(
      (s) =>
        `<h3>${esc(s.title)}</h3><table cellpadding="6" style="border-collapse:collapse">${s.rows
          .map(([k, v]) => `<tr><td style="font-weight:bold;border:1px solid #ddd">${esc(k)}</td><td style="border:1px solid #ddd">${esc(v)}</td></tr>`)
          .join("")}</table>`
    )
    .join("")}`;

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: Number(SMTP_PORT ?? 587) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: process.env.NOTIFY_FROM || "flatplan.de Anfrage <info@birkmann.io>",
      to: LEAD_TO,
      replyTo: email,
      subject: `flatplan.de Demo-Anfrage: ${firma || name}`,
      text,
      html,
    });
  } catch (err) {
    console.error("Demo-Funnel: Mailversand fehlgeschlagen.", err instanceof Error ? err.name : "Fehler");
    return NextResponse.json({ error: "Der Versand ist fehlgeschlagen. Bitte versuchen Sie es später erneut." }, { status: 502 });
  }

  // ClickUp: Fehler stören den Mailversand nie (Helper fängt alles ab).
  const fields: Record<string, string> = {};
  for (const s of shown) {
    if (s.title === "Quelle" || s.title === "Kontakt") continue;
    for (const [k, v] of s.rows) fields[s.title === "Terminwunsch (Europe/Berlin)" ? `Termin: ${k}` : k] = v;
  }
  if (utm) fields["UTM"] = utm;
  await createInquiryTask({
    brand: "Flatplan",
    domain: "flatplan.de",
    formName: "Demo-Funnel (Seite /demo, Schritt-Funnel)",
    pageUrl: einstieg ? `https://flatplan.de${einstieg}` : "https://flatplan.de/demo",
    source: [button && `Button „${button}“`, utm].filter(Boolean).join(", ") || undefined,
    name,
    email,
    phone: clean(data.telefon, 60),
    company: firma,
    titleOverride: `Demo-Anfrage: ${firma || name}`,
    message: clean(data.nachricht, 3000),
    fields,
  }).catch(() => undefined);

  await sendConfirmation({
    kind: "demo",
    name,
    email,
    rows: [
      ["Firma", firma],
      ["Projekt", clean(p.projektname, 200)],
      ["Ort / PLZ", clean(p.ort, 200)],
      ["Dauer", `${dauer} Minuten`],
      ["Kanal", kanal],
      ["Telefon", clean(data.telefon, 60)],
      ["Nachricht", clean(data.nachricht, 3000)],
    ],
    slots,
  });

  return NextResponse.json({ ok: true });
}
