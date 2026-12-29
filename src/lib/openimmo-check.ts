/**
 * Plausibilitätsprüfung einer OpenImmo-Datei im Browser. Keine Prüfung gegen das
 * offizielle Schema (das XSD gibt der OpenImmo e.V. nur an Lizenznehmer und es darf
 * nicht weitergegeben werden), sondern die Regeln, die auch der flatplan-Export
 * vor der Übergabe an Portal oder CRM anwendet, ergänzt um Formatprüfungen.
 */
export type Befund = { art: "fehler" | "hinweis"; wo: string; text: string };
export type ObjektZeile = { nr: string; titel: string; vermarktung: string; preis: string; flaeche: string; zimmer: string; status: string; fehler: number; hinweise: number };
export type Pruefung = { wohlgeformt: boolean; version: string; objekte: ObjektZeile[]; befunde: Befund[] };

const kind = (el: Element | null | undefined, name: string) => (el ? Array.from(el.children).find((c) => c.tagName === name) ?? null : null);
const text = (el: Element | null | undefined, name: string) => kind(el, name)?.textContent?.trim() ?? "";
const wahr = (v: string | null | undefined) => v === "true" || v === "1";
const ZAHL = /^-?\d+(\.\d+)?$/;
const DATUM = /^\d{4}-\d{2}-\d{2}(T[\d:.+Z-]+)?$/;

export function pruefeOpenImmo(doc: Document): Pruefung {
  const befunde: Befund[] = [];
  const f = (wo: string, t: string) => befunde.push({ art: "fehler", wo, text: t });
  const h = (wo: string, t: string) => befunde.push({ art: "hinweis", wo, text: t });

  const kaputt = doc.getElementsByTagName("parsererror")[0];
  if (kaputt) {
    f("Datei", `Die Datei ist kein wohlgeformtes XML: ${(kaputt.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 240)}`);
    return { wohlgeformt: false, version: "", objekte: [], befunde };
  }
  const root = doc.documentElement;
  if (root.tagName !== "openimmo") {
    f("Datei", `Das Wurzelelement heißt <${root.tagName}>, erwartet wird <openimmo>. Rückmeldungen eines Portals (<openimmo_feedback>) prüft dieses Werkzeug nicht.`);
    return { wohlgeformt: true, version: "", objekte: [], befunde };
  }

  const ue = kind(root, "uebertragung");
  let version = "";
  if (!ue) f("Kopf", "<uebertragung> fehlt. Das Element nennt Art, Umfang und Version der Lieferung.");
  else {
    version = ue.getAttribute("version") ?? "";
    for (const a of ["art", "umfang", "version"]) if (!ue.getAttribute(a)) f("Kopf", `<uebertragung>: Attribut ${a} fehlt.`);
    const art = ue.getAttribute("art");
    if (art && !["ONLINE", "OFFLINE"].includes(art)) f("Kopf", `<uebertragung art="${art}">: erlaubt sind ONLINE und OFFLINE.`);
    const umfang = ue.getAttribute("umfang");
    if (umfang && !["VOLL", "TEIL"].includes(umfang)) f("Kopf", `<uebertragung umfang="${umfang}">: erlaubt sind VOLL und TEIL.`);
    const modus = ue.getAttribute("modus");
    if (modus && !["NEW", "CHANGE", "DELETE"].includes(modus)) f("Kopf", `<uebertragung modus="${modus}">: erlaubt sind NEW, CHANGE und DELETE.`);
    for (const a of ["sendersoftware", "senderversion"]) if (!ue.getAttribute(a)) h("Kopf", `<uebertragung>: ${a} fehlt. Empfänger nutzen die Angabe, um Lieferungen einer Software zuzuordnen.`);
  }

  const anbieter = Array.from(root.children).filter((c) => c.tagName === "anbieter");
  if (!anbieter.length) f("Kopf", "<anbieter> fehlt. Ohne Anbieter kann der Empfänger die Objekte keinem Konto zuordnen.");
  const objekte: ObjektZeile[] = [];
  const nummern = new Map<string, number>();

  anbieter.forEach((an, ai) => {
    const wo = anbieter.length > 1 ? `Anbieter ${ai + 1}` : "Anbieter";
    if (!text(an, "openimmo_anid")) f(wo, "<openimmo_anid> fehlt oder ist leer. Die Anbieterkennung vergibt in der Regel der Empfänger (Portal, CRM).");
    if (!text(an, "firma")) h(wo, "<firma> fehlt.");
    const immos = Array.from(an.children).filter((c) => c.tagName === "immobilie");
    if (!immos.length) f(wo, "Keine <immobilie> enthalten.");

    immos.forEach((im) => {
      const techn = kind(im, "verwaltung_techn");
      const nr = text(techn, "objektnr_extern") || text(techn, "objektnr_intern") || `Objekt ${objekte.length + 1}`;
      const start = befunde.length;
      const kat = kind(im, "objektkategorie");
      const geo = kind(im, "geo");
      const preise = kind(im, "preise");
      const flaechen = kind(im, "flaechen");
      const frei = kind(im, "freitexte");
      const vobj = kind(im, "verwaltung_objekt");

      if (!kat) f(nr, "<objektkategorie> fehlt (Nutzungsart, Vermarktungsart, Objektart).");
      const nutz = kind(kat, "nutzungsart");
      const verm = kind(kat, "vermarktungsart");
      if (kat && !nutz) f(nr, "<nutzungsart> fehlt.");
      else if (nutz && !Array.from(nutz.attributes).some((a) => wahr(a.value))) f(nr, "<nutzungsart>: kein Attribut steht auf true (zum Beispiel WOHNEN).");
      const kauf = wahr(verm?.getAttribute("KAUF"));
      const miete = wahr(verm?.getAttribute("MIETE_PACHT"));
      if (kat && !verm) f(nr, "<vermarktungsart> fehlt.");
      else if (verm && !Array.from(verm.attributes).some((a) => wahr(a.value))) f(nr, "<vermarktungsart>: weder KAUF noch MIETE_PACHT (oder ERBPACHT, LEASING) steht auf true.");
      if (kat && !kind(kat, "objektart")?.children.length) f(nr, "<objektart> fehlt oder ist leer (zum Beispiel <wohnung wohnungtyp=\"ETAGE\"/>).");

      if (!geo) f(nr, "<geo> fehlt (PLZ, Ort, Straße).");
      else {
        const plz = text(geo, "plz");
        if (!plz) f(nr, "<plz> fehlt.");
        else if (!/^\d{4,5}$/.test(plz)) h(nr, `<plz> „${plz}“ hat nicht vier oder fünf Ziffern.`);
        if (!text(geo, "ort")) f(nr, "<ort> fehlt.");
        if (!text(geo, "strasse")) h(nr, "<strasse> fehlt. Portale brauchen sie für die Karte, auch wenn sie nicht angezeigt wird.");
      }

      if (!kind(im, "kontaktperson")) h(nr, "<kontaktperson> fehlt. Ohne Ansprechperson können Portale Anfragen nicht zuordnen; viele lehnen das Objekt ab.");
      else if (!text(kind(im, "kontaktperson"), "name")) h(nr, "<kontaktperson>: <name> fehlt.");

      const preisFeld = kauf ? "kaufpreis" : miete ? "kaltmiete" : "";
      const preis = text(preise, "kaufpreis") || text(preise, "kaltmiete") || text(preise, "nettokaltmiete");
      if (!preise) f(nr, "<preise> fehlt.");
      else {
        if (kauf && !text(preise, "kaufpreis")) f(nr, "Vermarktungsart KAUF, aber <kaufpreis> fehlt.");
        if (miete && !text(preise, "kaltmiete") && !text(preise, "nettokaltmiete")) f(nr, "Vermarktungsart MIETE_PACHT, aber <kaltmiete> bzw. <nettokaltmiete> fehlt.");
        for (const p of Array.from(preise.children)) {
          const v = p.textContent?.trim() ?? "";
          if (["kaufpreis", "kaltmiete", "nettokaltmiete", "warmmiete", "nebenkosten", "hausgeld"].includes(p.tagName) && v && !ZAHL.test(v))
            f(nr, `<${p.tagName}> „${v}“ ist keine Zahl mit Punkt als Dezimaltrennzeichen (ohne Tausenderpunkt, ohne Währungszeichen).`);
        }
        if (!kind(preise, "waehrung")?.getAttribute("iso_waehrung")) h(nr, "<waehrung iso_waehrung=\"EUR\"/> fehlt.");
      }

      const wfl = text(flaechen, "wohnflaeche");
      if (!flaechen) f(nr, "<flaechen> fehlt.");
      else {
        if (!wfl && wahr(nutz?.getAttribute("WOHNEN"))) f(nr, "<wohnflaeche> fehlt.");
        for (const p of Array.from(flaechen.children)) {
          const v = p.textContent?.trim() ?? "";
          if (v && !ZAHL.test(v)) f(nr, `<${p.tagName}> „${v}“ ist keine Zahl mit Punkt als Dezimaltrennzeichen.`);
        }
        if (!text(flaechen, "anzahl_zimmer") && wahr(nutz?.getAttribute("WOHNEN"))) h(nr, "<anzahl_zimmer> fehlt.");
      }

      if (!frei || !text(frei, "objekttitel")) f(nr, "<objekttitel> in <freitexte> fehlt.");
      else if (text(frei, "objekttitel").length > 100) h(nr, "<objekttitel> ist länger als 100 Zeichen. Portale kürzen lange Titel.");
      if (frei && !text(frei, "objektbeschreibung")) h(nr, "<objektbeschreibung> fehlt.");

      if (!techn) f(nr, "<verwaltung_techn> fehlt (Objektnummern, Aktion, Stand).");
      else {
        if (!text(techn, "objektnr_extern")) f(nr, "<objektnr_extern> fehlt. Über diese Nummer erkennt der Empfänger das Objekt bei der nächsten Lieferung wieder.");
        if (!text(techn, "openimmo_obid")) h(nr, "<openimmo_obid> fehlt.");
        const aktion = kind(techn, "aktion")?.getAttribute("aktionart");
        if (aktion && !["CHANGE", "DELETE", "ARCHIVE", "REFERENCE"].includes(aktion)) f(nr, `<aktion aktionart="${aktion}">: nicht bekannt.`);
        const stand = text(techn, "stand_vom");
        if (stand && !DATUM.test(stand)) f(nr, `<stand_vom> „${stand}“ ist kein Datum der Form JJJJ-MM-TT.`);
      }
      const ab = text(vobj, "verfuegbar_ab");
      if (/^\d{1,2}\.\d{1,2}\.\d{2,4}$/.test(ab)) h(nr, `<verfuegbar_ab> „${ab}“: besser als Datum JJJJ-MM-TT in <abdatum> liefern.`);

      // Pflichtangaben in Immobilienanzeigen nach § 87 GEG, sobald ein Energieausweis vorliegt.
      const ep = kind(kind(im, "zustand_angaben"), "energiepass");
      if (!ep) h(nr, "<energiepass> fehlt. Liegt ein Energieausweis vor, gehören die Pflichtangaben in die Anzeige (§ 87 GEG).");
      else {
        const fehlt: string[] = [];
        if (!text(ep, "epart")) fehlt.push("Art des Ausweises (epart)");
        if (!text(ep, "endenergiebedarf") && !text(ep, "energieverbrauchkennwert")) fehlt.push("Kennwert (endenergiebedarf oder energieverbrauchkennwert)");
        if (!text(ep, "primaerenergietraeger")) fehlt.push("wesentlicher Energieträger (primaerenergietraeger)");
        if (!text(ep, "wertklasse")) fehlt.push("Effizienzklasse (wertklasse)");
        if (!text(ep, "baujahr") && !text(kind(im, "zustand_angaben"), "baujahr")) fehlt.push("Baujahr");
        if (fehlt.length) h(nr, `<energiepass> unvollständig: ${fehlt.join(", ")}.`);
      }

      const anhaenge = Array.from(kind(im, "anhaenge")?.children ?? []).filter((c) => c.tagName === "anhang");
      for (const a of anhaenge) if (!kind(kind(a, "daten"), "pfad")?.textContent?.trim()) f(nr, "<anhang> ohne <daten><pfad>: das Bild kann nicht geladen werden.");
      if (!anhaenge.length) h(nr, "Keine Bilder (<anhaenge>) enthalten.");

      nummern.set(nr, (nummern.get(nr) ?? 0) + 1);
      const neu = befunde.slice(start);
      objekte.push({
        nr,
        titel: text(frei, "objekttitel"),
        vermarktung: kauf ? "Kauf" : miete ? "Miete" : "",
        preis: preisFeld ? text(preise, preisFeld) || preis : preis,
        flaeche: wfl,
        zimmer: text(flaechen, "anzahl_zimmer"),
        status: wahr(text(vobj, "verkauft")) ? "verkauft" : wahr(text(vobj, "reserviert")) ? "reserviert" : "frei",
        fehler: neu.filter((b) => b.art === "fehler").length,
        hinweise: neu.filter((b) => b.art === "hinweis").length,
      });
    });
  });
  for (const [nr, n] of nummern) if (n > 1) f(nr, `Die Objektnummer kommt ${n}-mal vor. Der Empfänger überschreibt dann ein Objekt mit dem anderen.`);
  return { wohlgeformt: true, version, objekte, befunde };
}
