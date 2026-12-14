# Erzeugt PDF und CSV neu: python3 -I assets/demo-unterlagen/build.py
import base64, pathlib
repo=pathlib.Path(__file__).resolve().parents[2]; out=repo/'assets/demo-unterlagen'
def b64(p): return base64.b64encode((repo/p).read_bytes()).decode()
def table(head, rows, cls='', widths=None):
    cols=''.join(f'<col style="width:{w}%">' for w in widths) if widths else ''
    return f'<table class="{cls}">{cols}<thead><tr>'+''.join(f'<th>{h}</th>' for h in head)+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</tbody></table>'
box='<span class="box"></span>'
demo='https://app2.flatplan.de/viewer/demo-hafentuerme'
selftest=['Eine Wohnung direkt auf der Fassade anklicken','Ein Geschoss wählen und den Etagenplan ansehen','Nach Zimmern, Fläche, Preis und Verfügbarkeit filtern','Bei einer Wohnung Grundriss, Fläche und Status prüfen','Zwei Wohnungen auf die Merkliste setzen und vergleichen','Den 360-Grad-Rundgang öffnen','Tages- und Jahreszeit für den Sonnenstand ändern','Alles noch einmal auf dem Smartphone bedienen']
docs=[('Grundrisse und Schnitte','PDF oder CAD, Werkplanung oder Vertriebsgrundrisse'),('Ansichten des Gebäudes','mit Angaben zu Materialien und Farben'),('Wohnungsliste','Nummer, Wohnfläche, Zimmer, Geschoss, Status, ggf. Preis'),('Lageplan und Adresse','des Bauvorhabens'),('Renderings oder Visualisierungen','nur falls schon vorhanden'),('Logo und Farben','falls der Finder in Ihr Erscheinungsbild passen soll'),('Ansprechperson','für Rückfragen und Freigabe')]
steps=[('Anfrage','Demo-Termin: Wohnungsfinder an einem laufenden Projekt ansehen, Vorhaben besprechen.'),('Unterlagen sichten','Sie schicken Pläne und Wohnungsliste. Danach ist klar, was verwertbar ist und was fehlt.'),('Modell und Bilder','3D-Modell, Renderings, Grundrisse je Wohnung und Rundumblick entstehen. Passendes Material wird verwendet.'),('Projekt einrichten','Häuser, Etagen, Wohnungen und Ansichten werden als Entwurf angelegt, noch nicht öffentlich.'),('Prüfung','Sie prüfen Wohnungsnummern, Flächen und die Zuordnung auf der Fassade.'),('Veröffentlichung','Nach Ihrer Freigabe geht der Finder live, in Ihrer Projektseite oder unter eigener Domain.'),('Pflege','Sie pflegen Status, Preise und Anfragen im Dashboard. Hosting und Updates sind Teil der Lizenz.')]
crit=[('Live-Status','Erscheinen frei, reserviert und verkauft sofort, nachdem der Vertrieb den Status ändert?'),('Anfragen','Nennt jede Anfrage die gewählte Wohnung?'),('Pflege','Wer ändert Status und Preise, und wie viele Schritte braucht das?'),('Rollen','Gibt es getrennte Zugänge, und wird protokolliert, wer was geändert hat?'),('Schnittstellen','Welche CRM lassen sich anbinden, gibt es OpenImmo-Export, in welche Richtung fließen die Daten?'),('Hosting und Messung','Wo liegen die Daten, und braucht die Messung ein Cookie-Banner?'),('Mobil','Lässt sich der Finder auf dem Smartphone vollständig bedienen?'),('Bildmaterial','Wer liefert Rendering, 3D-Modell und Grundrisse, und wer hält die Nutzungsrechte?'),('Gesamtkosten','Was fällt über die ganze Vermarktung an, inklusive Hosting, Änderungen und Verlängerung?'),('Projektende','Was passiert danach mit Daten und Finder?')]
css='''
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=block');
@page{size:A4;margin:18mm 17mm 20mm;@bottom-left{content:"flatplan.de";font:600 8pt Manrope;color:#0b6b70}@bottom-right{content:counter(page);font:8pt Manrope;color:#4a5759}}
@page cover{margin:0;@bottom-left{content:none}@bottom-right{content:none}}
*{box-sizing:border-box;margin:0;padding:0}
body{font:10pt/1.55 Manrope,sans-serif;color:#4a5759;-webkit-print-color-adjust:exact}
h1,h2,h3,strong{color:#0f1a1c}
h1{font-size:32pt;line-height:1.08;font-weight:800;letter-spacing:-.035em}
h2{font-size:20pt;line-height:1.15;font-weight:800;letter-spacing:-.025em;margin-bottom:3mm}
h3{font-size:11.5pt;margin:7mm 0 2mm}
p{margin-bottom:3mm;max-width:155mm}
a{color:#08555a}
section{break-before:page}
.cover{page:cover;break-before:auto;height:296.5mm;display:flex;flex-direction:column;background:#0b6b70;color:#d9eeec}
.cover .t{padding:24mm 17mm 14mm}.cover h1{color:#fff;margin:14mm 0 6mm;max-width:160mm}.cover p{font-size:12.5pt;max-width:140mm}
.cover .brand{font-size:16pt;font-weight:800;color:#fff}
.cover img{flex:1;min-height:0;width:100%;object-fit:cover}
table{width:100%;border-collapse:collapse;table-layout:fixed;margin:3mm 0;font-size:9pt}
th{text-align:left;color:#0f1a1c;border-bottom:1.5pt solid #0b6b70;padding:2mm 2mm;font-weight:700}
td{border-bottom:.6pt solid #cfd8d7;padding:2.3mm 2mm;vertical-align:top;overflow-wrap:break-word}
tr{break-inside:avoid}
.fill td{height:9.2mm}
.box{display:inline-block;width:3.6mm;height:3.6mm;border:1pt solid #0b6b70;border-radius:.7mm;vertical-align:middle}
ul{list-style:none}li{margin-bottom:2mm;padding-left:5mm;position:relative}li::before{content:"";position:absolute;left:0;top:.62em;width:2mm;height:.6mm;background:#0b6b70}
.note{background:#e9f2f1;border-radius:2mm;padding:4mm 5mm;margin-top:5mm}.note p:last-child{margin:0}
'''
html=f'''<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Flatplan Demo-Unterlagen</title><style>{css}</style></head><body>
<div class="cover"><div class="t"><div class="brand">flatplan.de</div><h1>Demo-Unterlagen: Wohnungsfinder statt PDF-Preisliste</h1><p>Zum Ausprobieren, Vorbereiten und Vergleichen. Mit Selbsttest, Unterlagen-Checkliste, Wohnungslisten-Vorlage und zehn Fragen an jeden Anbieter.</p></div><img src="data:image/webp;base64,{b64('public/images/demo-hafentuerme.webp')}" alt="Wohnprojekt im Wohnungsfinder"></div>
<section><h2>In zehn Minuten selbst testen</h2><p>Das Demo-Projekt Hafentürme läuft ohne Anmeldung im Browser: <a href="{demo}">{demo}</a></p>
{table(['','Ausprobieren','Ihre Notiz'],[[box,s,''] for s in selftest],'fill',[7,58,35])}
<h3>Was zusätzlich im Finder steckt</h3><ul>
<li>Anfragen nennen die Wohnungsnummer, die Merkliste und den Kanal.</li>
<li>Exposé je Wohnung aus den aktuellen Daten, Versand nach Double-Opt-in. Preisliste als CSV oder Excel.</li>
<li>QR-Code je Projekt und je Wohnung für Bauzaun und Print.</li>
<li>Suchagent für Interessenten, wenn die passende Wohnung vergeben ist.</li>
<li>Dashboard mit Rollen und Auswertung ohne Cookies. Optional onOffice, Propstack oder Flowfact, dazu Webhook und OpenImmo-Export.</li></ul></section>
<section><h2>Das sollten Sie zusammentragen</h2><p>Es muss nicht alles vollständig sein. Nach der ersten Sichtung steht fest, was verwertbar ist.</p>
{table(['','Unterlage','Wer liefert','Bis wann'],[[box,f'<strong>{a}</strong><br>{b}','',''] for a,b in docs],'fill',[7,53,22,18])}
<h3>Vor dem Termin klären</h3>
{table(['Frage','Ihre Antwort'],[[q,''] for q in ['Wie viele Wohneinheiten, Häuser und Bauabschnitte?','Wann beginnen Vorverkauf und Bau?','Wird die Preisliste heute in PDF oder Excel gepflegt?','Welches CRM ist im Einsatz, falls eines?','Sollen Preise offen, als Aktion oder auf Anfrage erscheinen?','Wer ändert später Status und Preise?','Einbettung in die Projektseite oder eigene Domain?']],'fill',[55,45])}</section>
<section><h2>Vorlage für Ihre Wohnungsliste</h2><p>Eine saubere Liste spart die meisten Rückfragen. Verwenden Sie dieselben Wohnungsnummern wie im Aufteilungsplan und je Wohnung genau einen Status: frei, reserviert oder verkauft. Die Vorlage liegt der Mail auch als CSV-Datei für Excel bei.</p>
{table(['WE-Nr.','Haus','Geschoss','Zimmer','Wohnfläche m²','Balkon / Terrasse m²','Preis EUR','Status'],[['']*8 for _ in range(16)],'fill',[11,10,12,10,14,16,15,12])}</section>
<section><h2>Vom Plan zum laufenden Finder</h2><p>Die Dauer hängt von Einheiten, Ansichten und vorhandenem Material ab. Der Zeitplan wird nach der Sichtung festgelegt.</p>
{table(['Schritt','Was passiert'],[[f'<strong>{a}</strong>',b] for a,b in steps],'',[26,74])}
<h3>Woraus sich die Kosten zusammensetzen</h3><p>Aus einem einmaligen Setup (3D-Modell, Renderings, Grundrisse, Einrichtung) und einer monatlichen Lizenz für Hosting, Betrieb und Updates. Die Lizenz richtet sich nach Wohneinheiten, Häusern und Ansichten, nicht nach Besuchern oder Anfragen. Neu zu zeichnendes Material, etwa nach einer Umplanung, wird gesondert berechnet. Ein konkretes Angebot folgt nach Demo und Sichtung.</p></section>
<section><h2>Zehn Fragen an jeden Anbieter</h2><p>Stellen Sie allen dieselben Fragen, auch uns. So werden Angebote vergleichbar.</p>
{table(['Kriterium','Prüffrage','Anbieter A','Anbieter B'],[[f'<strong>{a}</strong>',b,'',''] for a,b in crit],'fill',[19,47,17,17])}
<div class="note"><h3 style="margin-top:0">Nächster Schritt</h3><p>Demo am eigenen Vorhaben anfragen: <a href="https://flatplan.de/demo">flatplan.de/demo</a><br>Immowoo Group GmbH, Nördliche Münchner Str. 9 c, 82031 Grünwald<br>+49 931 30194458, info@flatplan.de</p></div></section>
</body></html>'''
import subprocess, tempfile
tmp=pathlib.Path(tempfile.mkdtemp())/'u.html'; tmp.write_text(html)
subprocess.run(['google-chrome','--headless=new','--no-pdf-header-footer','--virtual-time-budget=10000',f'--print-to-pdf={out}/flatplan-demo-unterlagen.pdf',str(tmp)],check=True)
(out/'wohnungsliste-vorlage.csv').write_text('﻿WE-Nr.;Haus;Geschoss;Zimmer;Wohnfläche m²;Balkon/Terrasse m²;Preis EUR;Status (frei/reserviert/verkauft)\r\n',encoding='utf-8')
