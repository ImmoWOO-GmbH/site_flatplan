# Cloud-Bericht: Website-Runde Dezember 2026

Zweig `claude/website-runde` von `origin/main` (993d769). Kein Push auf `main`,
kein Pull Request. `flatplan3` nur gelesen (lokale Kopie für Bildschirmfotos).
Bestandsaufnahme: [docs/WEBSITE-RUNDE-2026-12.md](docs/WEBSITE-RUNDE-2026-12.md).

**Vor dem Zusammenführen:** `flatplan3` `claude/feature3` muss live sein.

## Geänderte Seiten

| Seite | Was | Grund |
| --- | --- | --- |
| `/` | Neuer Abschnitt „Drei Fragen, die Ihr Vertrieb jede Woche hat“ mit drei Ansichten und zwei Karten. Entfallen: Funktionsliste, PDF/Portal-Vergleich, Projekttypen, „Ohne Musterwohnung“, alte App-Ansichten. FAQ von 12 auf 11 Fragen, Beschreibung neu | Vertriebsnutzen fehlte, vieles stand doppelt. Höhe bei 375 px 24.134 → 21.032 px |
| `/funktionen/vertriebsstand` | **neu** | stärkste neue Funktion ohne eigene Seite |
| `/funktionen/lead-generierung` | Abschnitt `#nachruecker`, Ansprechpartner, FAQ, Beschreibung | Nachrückliste fehlte |
| `/funktionen/living-configurator` | Abschnitt `#ohne-3d`, Titel, Beschreibung, FAQ | Seite sagte, ein 3D-Modell sei nötig; das stimmt nicht mehr |
| `/branchen/bautraeger` | Quote, Bank, Reporting auf den Vertriebsstand umgestellt | verwies nur auf den CSV-Export der Preisliste |
| `/features` | Sprungmarken, drei Karten, Kachel „Vertriebsstand“ statt „A/B-Tests“ (bleibt im Menü und in der Sprungliste) | neue Funktionen |
| `/faq` | vier Fragen | Quote, Nachrücken, Ausstattung, Energieausweis |
| `/funktionen/live-status`, `/funktionen/fragebogen-und-berichte`, `/funktionen/pdf-expose` | kleine Ergänzungen und Verweise | Zusammenhang |
| `/neuigkeiten` | zwei Meldungen (22.12.2026) | |
| Menü, Sitemap, Bilder-Sitemap, `llms.txt`, strukturierte Daten, Vorschaubild | nachgezogen | |

Alle bisherigen Adressen bleiben. Preise, Preisseite, AGB, Impressum,
Datenschutzerklärung sind unverändert. Kein neuer Dienst, keine fremden Bilder.

## Beleg je beschriebener Funktion (flatplan3)

| Funktion | Datei | Stand |
| --- | --- | --- |
| Vertriebsstand: Quote, Ziel, Häuser, 12 Monate | `src/app/(app)/project/vertriebsstand/page.tsx`, `src/lib/sales-status.ts` | `main` |
| CSV und „Als PDF speichern“ | `src/app/api/projects/[id]/vertriebsstand.csv/route.ts`, Seite oben | `main` |
| Abschlussdaten | `src/app/(app)/project/units/[id]/abschluss/page.tsx`, `docs/VERTRIEBSSTAND.md` | `main` |
| Vertriebsstand im Wochenbericht | `src/lib/sales-report.ts`, `src/lib/weekly-report.ts` | `main` |
| Passende Interessenten | `src/app/(app)/project/units/[id]/interessenten/page.tsx`, `src/lib/unit-interest.ts` | `main` |
| Ausstattungswahl ohne 3D | `src/app/(app)/project/konfigurator/actions.ts`, `src/app/(viewer)/viewer/[project]/konfigurator/[unit]/configurator-client.tsx` | `main` |

### Aus `claude/feature3`

| Funktion | Datei | Wo auf der Website |
| --- | --- | --- |
| Energieangaben mit Art, Ausstellungsdatum, Primärenergie | `src/lib/energy.ts`, `src/app/(viewer)/viewer/[project]/energy-section.tsx` | Startseite, Exposé, Fragen |
| Ansprechpartner mit „Anrufen“ und „E-Mail“ | `src/lib/viewer-contact.ts`, `.../contact-card.tsx` | Startseite, Anfragen |
| Veröffentlichen aus der Launch-Checkliste | `src/app/(app)/project/publish-card.tsx`, `src/lib/approval.ts`, `src/lib/permissions.ts` | Startseite, Funktionen |

## Weggelassen

- Hilfe-Seite `/hilfe` in der Verwaltung: kein Kaufgrund.
- Gerenderte Sonnenstände und neue Bedienung am Telefon: hängt am gelieferten
  Material bzw. ist kein eigener Verkaufsgrund.
- „Preis auf Anfrage“ in API und Preisliste, OpenImmo-Reihenfolge: Fehlerbehebungen.
- Ob Vertriebsstand und Nachrückliste **im Preis enthalten** sind, steht nirgends.
  Im Code sind sie ohne Zusatzschalter für jedes Projekt da. Der Configurator wird
  wie bisher „optionale Erweiterung“ genannt.

## Prüfausgaben

`node_modules/.bin/tsc --noEmit`:

```
tsc exit 0
```

`pnpm lint` (die Warnung steht auch auf unverändertem `main`):

```
/home/user/site_flatplan/src/app/funktionen/matterport-rundgang/page.tsx
  4:46  warning  'IconKey' is defined but never used  @typescript-eslint/no-unused-vars

✖ 1 problem (0 errors, 1 warning)

lint exit 0
```

`pnpm build`:

```
build exit 0
✓ Compiled successfully in 4.4s
✓ Generating static pages using 3 workers (129/129) in 2.6s
```

Tests: Das Website-Repo hat keine.

Links und Anker über alle Sitemap-Seiten:

```
Seiten 117 Links 1027 fehlerhaft 0
```

axe-core (WCAG 2 A/AA), 11 geänderte Seiten bei 375 und 1440 px: 22 × „ohne
Befund“, Seitenbreite gleich Fensterbreite. Unterwegs behoben: ein toter Link auf
einen erst 2027 erscheinenden Beitrag und die nicht per Tastatur erreichbare
Beispiel-Preisliste auf der Startseite.

Tastatur, neuer Abschnitt der Startseite: vier Ziele erreichbar, je mit
`outline solid 2px`.

Vorher/nachher bei 375 und 1440 px im Browser angesehen.

## Nicht geprüft

- Echte Telefone, Screenreader, andere Browser als Chromium.
- Links nach außen und das eingebettete Demo-Projekt.
- Strukturierte Daten nicht in einem Prüfdienst.
- `src/data/sitemap-images.json` habe ich von Hand ergänzt. Nach dem Ausliefern
  einmal `scripts/build-sitemap-images.py` laufen lassen.
- Die Tests der Anwendung habe ich nicht ausgeführt.

## Risiken

- Geht die Website vor `feature3` live, werden drei Funktionen beschrieben, die es
  noch nicht gibt.
- Die Bildschirmfotos veralten, wenn sich die Oberfläche ändert.
- Die neuen Ansichten sind am Desktop verkleinert; Zahlen und Überschriften sind
  lesbar, Kleintext nur mit Mühe.
- **Fehler in der Anwendung** (nicht geändert): Am Telefon (390 px) liegen auf
  `/project/vertriebsstand` die Knöpfe „CSV“ und „Als PDF speichern“ über der
  Überschrift. Die Website zeigt die Ansicht deshalb ab den Kennzahlen.

## Offene Entscheidungen

1. Gehören Vertriebsstand und Nachrückliste zur Lizenz? Wenn ja, lohnt ein Satz
   auf der Preisseite.
2. `/bautraeger-vertriebssoftware-vergleich` (Stand 18.12.) nennt den
   Vertriebsstand noch nicht. Ich habe an Vergleichen nichts geändert.
3. Die Nachrückliste berührt Werbe-Einwilligungen. Die Website sagt nur, was die
   Anwendung zeigt. Soll das jemand rechtlich ansehen?
