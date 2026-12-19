import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { createInquiryTask } from "@/lib/clickup";
import { site } from "@/lib/site";

export const runtime = "nodejs";

// Rate-Limit je IP und je Empfänger (im Speicher), damit niemand fremde Postfächer füllt.
const hits = new Map<string, number[]>();
function limited(key: string, max: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim().slice(0, max) : "");
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") return fail("Ungültige Anfrage.", 400);
  if (data.website) return NextResponse.json({ ok: true }); // Honeypot

  const email = clean(data.email);
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return fail("Bitte eine gültige E-Mail-Adresse angeben.", 400);
  if (data.einwilligung !== true) return fail("Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.", 400);

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unbekannt";
  if (limited(`ip:${ip}`, 5) || limited(`to:${email.toLowerCase()}`, 2)) {
    return fail("Zu viele Anfragen. Bitte versuchen Sie es in einigen Minuten erneut.", 429);
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_TO, LEAD_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Unterlagen: SMTP-Konfiguration unvollständig.");
    return fail("Der Versand ist derzeit nicht möglich. Bitte schreiben Sie uns direkt per E-Mail.", 500);
  }

  const name = clean(data.name, 120);
  const firma = clean(data.firma, 120);
  const dir = path.join(process.cwd(), "assets", "demo-unterlagen");
  const c = site.company;
  // Name und Firma stehen bewusst nicht in der Mail: Das Formular darf keine fremden Texte verschicken.
  const text = [
    "Guten Tag,",
    "",
    "im Anhang finden Sie die Demo-Unterlagen zum Wohnungsfinder als PDF und die Vorlage für Ihre Wohnungsliste (CSV).",
    "",
    `Demo-Projekt ansehen: ${site.demoUrl}`,
    `Demo am eigenen Vorhaben anfragen: ${site.url}/demo`,
    "",
    "Freundliche Grüße",
    "Ihr flatplan.de-Team",
    "",
    "Diese E-Mail wurde versendet, weil die Unterlagen auf flatplan.de für diese Adresse angefordert wurden.",
    `Datenschutzerklärung: ${site.url}/datenschutz`,
    `${c.legalName}, ${c.street}, ${c.zip} ${c.city}`,
  ].join("\n");

  try {
    const port = Number(SMTP_PORT ?? 587);
    const transporter = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
    await transporter.sendMail({
      from: LEAD_FROM ?? SMTP_USER,
      to: email,
      replyTo: c.email,
      subject: "Ihre Flatplan-Demo-Unterlagen",
      text,
      attachments: [
        { filename: "flatplan-demo-unterlagen.pdf", content: await readFile(path.join(dir, "flatplan-demo-unterlagen.pdf")), contentType: "application/pdf" },
        { filename: "wohnungsliste-vorlage.csv", content: await readFile(path.join(dir, "wohnungsliste-vorlage.csv")), contentType: "text/csv; charset=utf-8" },
      ],
    });
    // Interne Benachrichtigung; Fehler dürfen die Zustellung an die Person nicht rückgängig machen.
    if (LEAD_TO) {
      await transporter
        .sendMail({
          from: process.env.NOTIFY_FROM || "flatplan.de Anfrage <info@birkmann.io>",
          to: LEAD_TO,
          replyTo: email,
          subject: "flatplan.de: Demo-Unterlagen angefordert",
          text: [`E-Mail: ${email}`, name && `Name: ${name}`, firma && `Unternehmen: ${firma}`].filter(Boolean).join("\n"),
        })
        .catch(() => console.error("Unterlagen: interne Benachrichtigung fehlgeschlagen."));
    }
  } catch (err) {
    console.error("Unterlagen: Mailversand fehlgeschlagen.", err instanceof Error ? err.name : "Fehler");
    return fail("Der Versand ist fehlgeschlagen. Bitte versuchen Sie es später erneut.", 502);
  }

  await createInquiryTask({
    brand: "Flatplan",
    domain: "flatplan.de",
    formName: "Demo-Unterlagen",
    pageUrl: (clean(data.einstieg, 200).startsWith("/") ? `https://flatplan.de${clean(data.einstieg, 200)}` : "") || clean(data.seite, 500) || request.headers.get("referer") || undefined,
    source: [clean(data.button, 60) && `Button „${clean(data.button, 60)}“`, clean(data.seite, 200) && `Formular auf ${clean(data.seite, 200).split(/[?#]/)[0]}`].filter(Boolean).join(", ") || undefined,
    titleOverride: `Demo-Unterlagen: ${firma || name || email}`,
    name: name || undefined,
    email,
    company: firma || undefined,
  });

  return NextResponse.json({ ok: true });
}
