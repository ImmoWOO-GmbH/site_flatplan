// ClickUp-Anbindung: legt zu jeder Formularanfrage eine Aufgabe in der Liste "Anfragen" an.
// Fehler duerfen den Mailversand nie beeinflussen; es wird nichts Personenbezogenes geloggt.

export type InquiryInput = {
  brand: string;
  domain: string;
  formName: string;
  pageUrl?: string;
  // Button/Formularquelle (z. B. quelle=hero, utm_*), nur unkritische Kennungen, keine Personendaten
  source?: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  subject?: string;
  message?: string;
  titleOverride?: string;
  fields?: Record<string, unknown>;
};

// Seite ohne Query/Fragment (keine Personendaten in URLs); Pfade und Freitext bleiben unveraendert.
export function cleanPage(v?: string): string | undefined {
  const t = v?.trim();
  if (!t) return undefined;
  return t.split(/[?#]/)[0].slice(0, 300) || undefined;
}

// Erlaubte Quell-Parameter aus einer URL (Referer/Query): nur diese Schluessel, nie Personendaten.
export function sourceFromUrl(v?: string | null): string | undefined {
  if (!v) return undefined;
  try {
    const sp = new URL(v, "https://x.invalid").searchParams;
    const out: string[] = [];
    for (const k of ["quelle", "cta", "utm_source", "utm_medium", "utm_campaign"]) {
      const x = sp.get(k)?.replace(/[^\p{L}\p{N}_.:\/ -]/gu, "").slice(0, 60);
      if (x) out.push(`${k}=${x}`);
    }
    return out.join(", ") || undefined;
  } catch {
    return undefined;
  }
}

// Rate-Limit (429): im Hintergrund erneut versuchen, damit keine Anfrage in ClickUp fehlt.
function retryLater(url: string, init: RequestInit): void {
  void (async () => {
    for (const seconds of [30, 60, 120]) {
      await new Promise((r) => setTimeout(r, seconds * 1000));
      const res = await fetch(url, { ...init, signal: AbortSignal.timeout(10000) }).catch(() => null);
      if (res?.ok) return;
      if (res && res.status !== 429) break;
    }
    console.error("ClickUp: Aufgabe auch nach Wiederholung nicht angelegt.");
  })();
}

export async function createInquiryTask(input: InquiryInput): Promise<void> {
  const token = process.env.CLICKUP_TOKEN;
  if (!token) return;
  try {
    const listId = process.env.CLICKUP_INQUIRY_LIST_ID || "1500530000183121";
    const lines: string[] = [];
    if (input.message?.trim()) lines.push("## Nachricht", "", input.message.trim(), "");
    lines.push("## Formularfelder", "");
    const all: Record<string, unknown> = {
      Name: input.name,
      Firma: input.company,
      "E-Mail": input.email,
      Telefon: input.phone,
      ...(input.fields ?? {}),
    };
    for (const [k, v] of Object.entries(all)) {
      if (v === undefined || v === null || String(v).trim() === "") continue;
      lines.push(`- **${k}:** ${String(v).trim()}`);
    }
    lines.push(
      "",
      "## Quelle",
      "",
      `- **Marke:** ${input.brand}`,
      `- **Domain:** ${input.domain}`,
      `- **Seite:** ${cleanPage(input.pageUrl) || "unbekannt"}`,
      `- **Button/Quelle:** ${input.source?.trim().slice(0, 200) || "unbekannt"}`,
      `- **Formular:** ${input.formName}`,
      `- **Zeitpunkt:** ${new Date().toISOString()}`
    );

    const title = (input.titleOverride?.trim() || input.name?.trim() || input.subject?.trim() || "Neue Anfrage").slice(0, 200);
    const url = `https://api.clickup.com/api/v2/list/${listId}/task`;
    const init = {
      method: "POST",
      headers: { Authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({
        name: `[${input.brand}] ${title}`,
        markdown_description: lines.join("\n"),
        // Standard-Aufgabentyp: benutzerdefinierter Typ der Liste hat das Plan-Limit erreicht (ITEM_246)
        custom_item_id: 0,
        tags: [input.brand.toLowerCase()],
      }),
    };
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(5000) });
    if (res.status === 429) retryLater(url, init);
    let taskId: string | undefined;
    if (!res.ok) console.error(`ClickUp: Aufgabe nicht angelegt (HTTP ${res.status}).`);
    else taskId = ((await res.json().catch(() => null)) as { id?: string } | null)?.id;
    await sendToCrm(input, taskId);
  } catch (err) {
    console.error("ClickUp: Anlegen fehlgeschlagen.", err instanceof Error ? err.name : "Fehler");
    await sendToCrm(input);
  }
}

// Lead-CRM (fotoestate-mini-crm): zusaetzlich nach Mail und ClickUp, nie blockierend, Fehler nur loggen.
async function sendToCrm(input: InquiryInput, taskId?: string): Promise<void> {
  const key = process.env.CRM_INGEST_KEY;
  const base = process.env.CRM_INGEST_URL;
  if (!key || !base) return;
  try {
    const email = input.email?.trim();
    const validEmail = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
    const phone = input.phone?.trim() || undefined;
    if (!validEmail && !phone) return;
    const pageUrl = input.pageUrl && /^https?:\/\//.test(input.pageUrl) ? input.pageUrl : undefined;
    const res = await fetch(`${base.replace(/\/$/, "")}/api/v1/ingest/lead`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        brand: input.brand.toLowerCase(),
        externalId: taskId || crypto.randomUUID(),
        name: input.name?.trim() || undefined,
        email: validEmail,
        phone,
        organization: input.company?.trim() || undefined,
        message: input.message?.trim() || input.subject?.trim() || undefined,
        pageUrl,
        form: input.formName,
        source: "website-formular",
        receivedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error(`CRM: Anfrage nicht uebergeben (HTTP ${res.status}).`);
  } catch (err) {
    console.error("CRM: Uebergabe fehlgeschlagen.", err instanceof Error ? err.name : "Fehler");
  }
}
