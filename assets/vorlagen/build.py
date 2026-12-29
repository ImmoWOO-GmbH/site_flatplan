"""Baut die frei ladbaren Vorlagen nach public/downloads (openpyxl, python-docx nötig).

Aufruf: python3 assets/vorlagen/build.py
Alle Wohnungen, Preise und Namen in den Vorlagen sind erfundene Beispiele.
"""
from pathlib import Path

from docx import Document
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parents[2] / "public" / "downloads"
BRAND = "0B6B70"
QUELLE = "Vorlage von flatplan.de, frei verwendbar. Stand 30.12.2026."


def preisliste():
    wb = Workbook()
    ws = wb.active
    ws.title = "Preisliste"
    kopf = ["Whg.-Nr.", "Haus", "Geschoss", "Zimmer", "Wohnfläche m²", "Balkon/Terrasse m²", "Ausrichtung", "Kaufpreis €", "€ je m²", "Stellplatz €", "Status", "Reserviert bis", "Bemerkung"]
    ws.append(["Preisliste Beispielprojekt Am Park (erfundene Beispieldaten, bitte überschreiben)"])
    ws.append(["Stand:", "30.12.2026", "", "Status wählen: frei, reserviert, verkauft. Die Auswertung steht im Blatt Vertriebsstand."])
    ws.append([])
    ws.append(kopf)
    daten = [
        ("0.01", "A", "EG", 2, 54.2, 12.0, "Süd", 329000, 25000, "verkauft"),
        ("0.02", "A", "EG", 3, 76.8, 18.5, "West", 452000, 25000, "frei"),
        ("1.01", "A", "1. OG", 2, 55.1, 6.4, "Süd", 342000, 25000, "verkauft"),
        ("1.02", "A", "1. OG", 3, 78.4, 8.2, "West", 489000, 25000, "reserviert"),
        ("1.03", "A", "1. OG", 4, 96.1, 9.0, "Südwest", 612000, 25000, "frei"),
        ("2.01", "A", "2. OG", 2, 55.1, 6.4, "Süd", 349000, 25000, "frei"),
        ("2.02", "A", "2. OG", 3, 78.4, 8.2, "West", 498000, 25000, "verkauft"),
        ("2.03", "A", "2. OG", 4, 96.1, 9.0, "Südwest", 624000, 25000, "frei"),
        ("3.01", "A", "DG", 4, 121.7, 32.0, "Süd", 935000, 25000, "reserviert"),
        ("0.01", "B", "EG", 3, 74.9, 16.0, "Ost", 438000, 25000, "frei"),
        ("1.01", "B", "1. OG", 3, 75.6, 7.8, "Ost", 459000, 25000, "frei"),
        ("2.01", "B", "2. OG", 3, 75.6, 7.8, "Ost", 468000, 25000, "verkauft"),
    ]
    start = 5
    ende = 204  # Formeln und Statusauswahl reichen für 200 Wohnungen
    for i, d in enumerate(daten):
        z = start + i
        ws.append([d[0], d[1], d[2], d[3], d[4], d[5], d[6], d[7], None, d[8], d[9], None, None])
    for z in range(start, ende + 1):
        ws.cell(z, 9, f'=IF(AND(E{z}>0,H{z}>0),ROUND(H{z}/E{z},0),"")')
        for sp in (8, 9, 10):
            ws.cell(z, sp).number_format = '#,##0 "€"'
        for sp in (5, 6):
            ws.cell(z, sp).number_format = "0.0"
        ws.cell(z, 12).number_format = "DD.MM.YYYY"
    ws["A1"].font = Font(bold=True, size=14, color=BRAND)
    for c in ws[4]:
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = PatternFill("solid", fgColor=BRAND)
        c.alignment = Alignment(wrap_text=True, vertical="center")
    for i, b in enumerate([10, 8, 10, 8, 13, 14, 12, 14, 10, 12, 12, 13, 30], 1):
        ws.column_dimensions[get_column_letter(i)].width = b
    ws.row_dimensions[4].height = 32
    ws.freeze_panes = "A5"
    ws.auto_filter.ref = f"A4:M{ende}"
    dv = DataValidation(type="list", formula1='"frei,reserviert,verkauft"', allow_blank=True, showErrorMessage=True, errorTitle="Status", error="Bitte frei, reserviert oder verkauft wählen.")
    ws.add_data_validation(dv)
    dv.add(f"K{start}:K{ende}")
    bereich = f"A{start}:M{ende}"
    ws.conditional_formatting.add(bereich, FormulaRule(formula=[f'$K{start}="verkauft"'], fill=PatternFill("solid", bgColor="F6D5CF"), stopIfTrue=True))
    ws.conditional_formatting.add(bereich, FormulaRule(formula=[f'$K{start}="reserviert"'], fill=PatternFill("solid", bgColor="FBEBC2"), stopIfTrue=True))
    ws.conditional_formatting.add(bereich, FormulaRule(formula=[f'$K{start}="frei"'], fill=PatternFill("solid", bgColor="DDF0E4")))
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_title_rows = "4:4"

    vs = wb.create_sheet("Vertriebsstand")
    K, H, A = f"Preisliste!$K${start}:$K${ende}", f"Preisliste!$H${start}:$H${ende}", f"Preisliste!$A${start}:$A${ende}"
    vs.append(["Vertriebsstand (rechnet aus dem Blatt Preisliste)"])
    vs.append([])
    vs.append(["Status", "Wohnungen", "Volumen €", "Anteil Wohnungen", "Anteil Volumen"])
    for i, s in enumerate(["frei", "reserviert", "verkauft"]):
        z = 4 + i
        vs.append([s, f'=COUNTIF({K},"{s}")', f'=SUMIF({K},"{s}",{H})', f'=IF($B$7>0,B{z}/$B$7,0)', f'=IF($C$7>0,C{z}/$C$7,0)'])
    vs.append(["Summe", "=SUM(B4:B6)", "=SUM(C4:C6)", "=SUM(D4:D6)", "=SUM(E4:E6)"])
    vs.append([])
    vs.append(["Vorverkaufsquote nach Volumen (nur verkauft)", None, "=E6"])
    vs.append(["Vorverkaufsquote nach Wohnungen (nur verkauft)", None, "=D6"])
    vs.append(["Quote, falls alle Reservierungen beurkundet werden", None, "=E5+E6"])
    vs.append(["Ziel laut Kreditvertrag (bitte eintragen)", None, 0.5])
    vs.append(["Bis zum Ziel fehlendes Volumen €", None, "=MAX(0,C12*C7-C6)"])
    vs.append(["Wohnungen ohne Status", None, f'=COUNTA({A})-B7'])
    vs.append([])
    vs.append(["Reservierungen zählen bei Banken in der Regel nicht als Verkauf. Maßgeblich sind Bezugsgröße und Stichtag im Kreditvertrag."])
    vs["A1"].font = Font(bold=True, size=14, color=BRAND)
    for c in vs[3]:
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = PatternFill("solid", fgColor=BRAND)
    for c in vs[7]:
        c.font = Font(bold=True)
    for z in range(4, 8):
        vs.cell(z, 3).number_format = '#,##0 "€"'
        vs.cell(z, 4).number_format = "0.0%"
        vs.cell(z, 5).number_format = "0.0%"
    for z in (9, 10, 11, 12):
        vs.cell(z, 3).number_format = "0.0%"
    vs.cell(13, 3).number_format = '#,##0 "€"'
    vs.column_dimensions["A"].width = 50
    for sp in "BCDE":
        vs.column_dimensions[sp].width = 18

    hi = wb.create_sheet("Hinweise")
    for zeile in [
        "So nutzen Sie die Vorlage",
        "1. Beispielzeilen im Blatt Preisliste überschreiben oder löschen. Die Formeln reichen bis Zeile 204 (200 Wohnungen).",
        "2. Status je Wohnung aus der Liste wählen: frei, reserviert, verkauft. Die Zeile färbt sich von selbst.",
        "3. Der Preis je m² rechnet aus Kaufpreis und Wohnfläche. Stellplätze stehen getrennt, damit der Wohnungspreis vergleichbar bleibt.",
        "4. Das Blatt Vertriebsstand zählt Wohnungen und Volumen je Status und rechnet die Vorverkaufsquote.",
        "5. Für Interessenten: Spalten Reserviert bis und Bemerkung ausblenden, dann als PDF drucken (Querformat ist eingestellt).",
        "",
        "Vor der Weitergabe prüfen",
        "Stand und Datum in Zeile 2 aktualisieren. Eine veraltete Liste führt zu Anfragen auf verkaufte Wohnungen.",
        "Wohnflächen so angeben, wie sie im Kaufvertrag stehen, und die Berechnungsgrundlage nennen (zum Beispiel Wohnflächenverordnung).",
        "Preise mit und ohne Stellplatz klar trennen.",
        "",
        "Diese Tabelle ersetzt keine Rechts- oder Finanzierungsberatung.",
        QUELLE + " Als Live-Liste im Netz: https://flatplan.de/verfuegbarkeitsliste-neubau-online",
    ]:
        hi.append([zeile])
    hi["A1"].font = Font(bold=True, size=14, color=BRAND)
    hi["A8"].font = Font(bold=True)
    hi.column_dimensions["A"].width = 120
    wb.properties.title = "Preisliste Neubau Vorlage"
    wb.properties.creator = "flatplan.de"
    wb.save(OUT / "preisliste-neubau-vorlage.xlsx")


def dokument(titel: str) -> Document:
    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(11)
    d.core_properties.title = titel
    d.core_properties.author = "flatplan.de"
    h = d.add_heading(titel, 0)
    for r in h.runs:
        r.font.color.rgb = RGBColor(0x0B, 0x6B, 0x70)
    return d


def hinweis(d: Document, text: str):
    p = d.add_paragraph()
    r = p.add_run(text)
    r.italic = True
    r.font.color.rgb = RGBColor(0x5A, 0x66, 0x66)


def abschnitt(d: Document, titel: str, erklaerung: str, punkte: list[str]):
    d.add_heading(titel, 1)
    hinweis(d, erklaerung)
    for p in punkte:
        d.add_paragraph(p, style="List Bullet")


def baubeschreibung():
    d = dokument("Baubeschreibung")
    d.add_paragraph("Bauvorhaben: [Projektname, Straße, PLZ Ort]")
    d.add_paragraph("Bauträger: [Firma, Anschrift]")
    d.add_paragraph("Stand: [Datum], Version [Nr.]")
    hinweis(
        d,
        "So nutzen Sie das Muster: Die neun Abschnitte folgen den Mindestangaben nach Art. 249 § 2 Abs. 1 EGBGB, Abschnitt 10 dem Absatz 2 (Fertigstellung). "
        "Eckige Klammern ersetzen, kursive Erläuterungen löschen. Was im Vorhaben nicht vorkommt, ausdrücklich so benennen statt weglassen. "
        "Unklare oder unvollständige Angaben gehen nach § 650k Abs. 2 BGB im Zweifel zu Lasten des Unternehmers. Das Muster ersetzt keine Rechtsberatung; "
        "die fertige Baubeschreibung wird Teil der notariellen Urkunde und sollte vorher rechtlich geprüft werden.",
    )
    abschnitt(d, "1. Allgemeine Beschreibung des Gebäudes", "Nr. 1: allgemeine Beschreibung des herzustellenden Gebäudes, gegebenenfalls Haustyp und Bauweise.", [
        "Art des Gebäudes: [Mehrfamilienhaus mit … Wohnungen, … Vollgeschosse, Tiefgarage mit … Stellplätzen]",
        "Bauweise: [Massivbau, Stahlbeton / Mauerwerk / Holzbau]",
        "Lage auf dem Grundstück, Erschließung, Zugänge: […]",
        "Gegenstand des Vertrags: [Wohnung Nr. …, Sondernutzungsrechte, Kellerraum, Stellplatz]",
    ])
    abschnitt(d, "2. Art und Umfang der Leistungen", "Nr. 2: Art und Umfang der angebotenen Leistungen, gegebenenfalls Planung und Bauleitung, Arbeiten am Grundstück, Baustelleneinrichtung, Ausbaustufe.", [
        "Planung und Bauleitung: [enthaltene Leistungen]",
        "Arbeiten am Grundstück: [Erdarbeiten, Entwässerung, Hausanschlüsse]",
        "Baustelleneinrichtung: […]",
        "Ausbaustufe: [schlüsselfertig / bezugsfertig; nicht enthaltene Leistungen einzeln nennen, zum Beispiel Küche, Malerarbeiten]",
        "Sonderwünsche: [Verfahren, Fristen, Mehr- und Minderkosten]",
    ])
    abschnitt(d, "3. Gebäudedaten und Pläne", "Nr. 3: Gebäudedaten, Pläne mit Raum- und Flächenangaben sowie Ansichten, Grundrisse und Schnitte.", [
        "Wohnfläche: [… m², berechnet nach …]",
        "Raumliste mit Flächen: [Anlage …]",
        "Grundrisse, Ansichten, Schnitte: [Anlagen … mit Planstand und Datum]",
        "Lichte Raumhöhen: [… m]",
    ])
    abschnitt(d, "4. Energie-, Brandschutz- und Schallschutzstandard, Bauphysik", "Nr. 4: gegebenenfalls Angaben zum Energie-, zum Brandschutz- und zum Schallschutzstandard sowie zur Bauphysik.", [
        "Energiestandard: [zum Beispiel Effizienzhaus …, Endenergiebedarf laut Berechnung vom …]",
        "Schallschutz: [vereinbartes Niveau mit Norm und Ausgabe, zum Beispiel DIN 4109-5 oder erhöhter Schallschutz nach …]",
        "Brandschutz: [Brandschutzkonzept vom …, Rauchwarnmelder]",
        "Wärmeschutz, Feuchteschutz, Lüftungskonzept: […]",
    ])
    abschnitt(d, "5. Baukonstruktion der wesentlichen Gewerke", "Nr. 5: Angaben zur Beschreibung der Baukonstruktionen aller wesentlichen Gewerke.", [
        "Gründung und Bodenplatte: […]",
        "Keller / Tiefgarage (Abdichtung, Nutzungsklasse): […]",
        "Außenwände, Innenwände, Wohnungstrennwände: [Material, Stärke]",
        "Decken und Treppen: […]",
        "Dach (Konstruktion, Dämmung, Eindeckung, Entwässerung): […]",
        "Fassade: [Wärmedämmverbundsystem / Klinker / …]",
        "Fenster und Außentüren: [Material, Verglasung, Sonnenschutz, Einbruchhemmung]",
        "Balkone, Loggien, Terrassen: [Konstruktion, Belag, Geländer]",
    ])
    abschnitt(d, "6. Innenausbau", "Nr. 6: gegebenenfalls Beschreibung des Innenausbaus.", [
        "Estrich und Bodenbeläge je Raum: [Material, Hersteller oder Preisklasse, Verlegeart]",
        "Wand- und Deckenoberflächen: [Putz, Qualitätsstufe, Anstrich]",
        "Fliesen: [Räume, Format, Höhe, Materialpreis je m²]",
        "Innentüren und Wohnungseingangstür: […]",
    ])
    abschnitt(d, "7. Gebäudetechnische Anlagen", "Nr. 7: gegebenenfalls Beschreibung der gebäudetechnischen Anlagen.", [
        "Heizung und Warmwasser: [Wärmeerzeuger, Verteilung, Regelung]",
        "Lüftung: […]",
        "Aufzug: [Hersteller oder Typ, Haltestellen]",
        "Photovoltaik, Ladeinfrastruktur: […]",
    ])
    abschnitt(d, "8. Qualitätsmerkmale", "Nr. 8: Angaben zu Qualitätsmerkmalen, denen das Gebäude genügen muss.", [
        "Angewandte Normen und Regelwerke mit Ausgabe: […]",
        "Barrierefreiheit: [barrierefrei nach … / nicht barrierefrei]",
        "Nachweise und Prüfungen: [zum Beispiel Luftdichtheitsmessung, Schallmessung]",
        "Marken- und Fabrikatsangaben: [verbindlich / „oder gleichwertig“ mit Maßstab der Gleichwertigkeit]",
    ])
    abschnitt(d, "9. Sanitär, Elektro, Informationstechnik, Außenanlagen", "Nr. 9: gegebenenfalls Beschreibung der Sanitärobjekte, der Armaturen, der Elektroanlage, der Installationen, der Informationstechnologie und der Außenanlagen.", [
        "Sanitärobjekte und Armaturen je Bad: [Stückzahl, Serie, Farbe]",
        "Elektroanlage: [Zahl der Steckdosen, Schalter und Auslässe je Raum; Zählerschrank; Schalterprogramm]",
        "Informationstechnik: [Glasfaser / Koax, Datendosen je Raum, Türsprechanlage]",
        "Außenanlagen: [Wege, Bepflanzung, Spielplatz, Müllplatz, Fahrradstellplätze, Einfriedung]",
    ])
    abschnitt(d, "10. Fertigstellung", "Art. 249 § 2 Abs. 2 EGBGB: verbindliche Angaben zum Zeitpunkt der Fertigstellung. Steht der Baubeginn noch nicht fest, ist die Dauer der Baumaßnahme anzugeben.", [
        "Fertigstellung bis: [Datum]",
        "oder Dauer der Baumaßnahme: [… Monate ab Baubeginn]",
    ])
    d.add_paragraph()
    hinweis(d, QUELLE + " Rechtsstand der zitierten Vorschriften: gelesen am 29.12.2026 auf gesetze-im-internet.de. https://flatplan.de/vorlagen/baubeschreibung-muster")
    d.save(OUT / "baubeschreibung-muster.docx")


def expose():
    d = dokument("Exposé Wohnung [Nr.]")
    hinweis(d, "Vorlage für das Exposé einer einzelnen Neubauwohnung in sieben Teilen. Eckige Klammern ersetzen, kursive Erläuterungen löschen, Bilder und Pläne an den markierten Stellen einfügen.")
    teile = [
        ("1. Titelseite mit Kernfakten", "Wer nur diese Seite liest, soll wissen, worum es geht.", ["[Projektname], Wohnung [Nr.]", "[…] Zimmer, [… m²] Wohnfläche, [Geschoss], Ausrichtung [Süd/West]", "Kaufpreis: [… €], Stellplatz: [… €]", "[Rendering einfügen]"]),
        ("2. Grundriss", "Großformatig, mit Maßen, Nordpfeil und Flächen je Raum.", ["[Grundriss einfügen, Planstand vom …]", "Flächenaufstellung: [Raum, m²]", "Wohnfläche gesamt: [… m², berechnet nach …]"]),
        ("3. Lage im Gebäude", "Fassadenansicht mit markierter Wohnung und Etagenplan.", ["[Ansicht mit Markierung einfügen]", "[Etagenplan einfügen]"]),
        ("4. Projekt und Umfeld", "Kurzer, in allen Exposés gleicher Block.", ["Lage und Anbindung: […]", "Architektur und Energiekonzept: […]", "Infrastruktur: [Schule, Einkauf, Nahverkehr mit Entfernung]"]),
        ("5. Ausstattung", "Die wichtigsten Punkte der Baubeschreibung in Alltagssprache. Maßgeblich bleibt die Baubeschreibung.", ["Böden: […]", "Bad: […]", "Heizung und Lüftung: […]", "Balkon / Terrasse: […]", "Verweis: vollständige Baubeschreibung vom […]"]),
        ("6. Preis, Nebenkosten, Zeitplan", "Preise getrennt nach Wohnung und Stellplatz.", ["Kaufpreis Wohnung: [… €]", "Stellplatz: [… €]", "Kaufnebenkosten (Grunderwerbsteuer [… %], Notar und Grundbuch): [Beispielrechnung]", "Zahlung in Raten nach Baufortschritt (§ 3 MaBV): [Ratenplan]", "Voraussichtliche Fertigstellung: […]"]),
        ("7. Nächster Schritt", "Ein klarer Weg zur Anfrage.", ["Ansprechperson: [Name, Telefon, E-Mail]", "Termin oder Reservierungsanfrage: [Link]", "Energieausweis: [Art, Kennwert in kWh/(m²·a), wesentlicher Energieträger, Baujahr, Effizienzklasse; liegt noch keiner vor: Hinweis darauf]", "Stand der Angaben: [Datum]. Änderungen vorbehalten; maßgeblich sind Kaufvertrag und Baubeschreibung."]),
    ]
    for titel, erkl, punkte in teile:
        abschnitt(d, titel, erkl, punkte)
    d.add_paragraph()
    hinweis(d, QUELLE + " https://flatplan.de/blog/expose-neubau-erstellen")
    d.save(OUT / "expose-neubau-vorlage.docx")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    preisliste()
    baubeschreibung()
    expose()
    print("ok", sorted(p.name for p in OUT.iterdir()))
