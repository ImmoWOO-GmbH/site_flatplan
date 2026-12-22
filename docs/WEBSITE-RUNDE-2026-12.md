# Website-Runde Dezember 2026: Bestandsaufnahme

Stand 22.12.2026. Website: `origin/main` (993d769). Anwendung (nur gelesen):
`flatplan3`, `origin/main` (308528a) und `origin/claude/feature3` (561fe8c).

`feature3` geht laut Auftrag vor der Website live. Seine Funktionen sind unten
getrennt geführt.

## Funktionen seit Dezember 2026

SS = Startseite, FS = Funktionsseiten, P = Preise, F = Fragen, M = Menü.
„fehlt“ heißt: vor dieser Runde nirgends beschrieben.

### Bereits auf `main` der Anwendung

| Funktion | Beleg in flatplan3 | SS | FS | P | F | M | Runde |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Vertriebsstand mit Vorverkaufsquote, Ziel, CSV, Druck | `src/app/(app)/project/vertriebsstand/page.tsx`, `src/lib/sales-status.ts` | fehlt | nur angedeutet (Live-Status, Bauträger: „Quote im Dashboard“) | fehlt | fehlt | fehlt | neue Seite, Startseite, Menü, Fragen |
| Abschlussdaten je Wohnung | `src/app/(app)/project/units/[id]/abschluss/page.tsx` | fehlt | fehlt | fehlt | fehlt | fehlt | Seite Vertriebsstand |
| Vertriebsstand im Wochenbericht | `src/lib/sales-report.ts`, `src/lib/weekly-report.ts` | fehlt | Wochenbericht ohne Quote | fehlt | fehlt | fehlt | Vertriebsstand, Berichte |
| Passende Interessenten je Wohnung | `src/app/(app)/project/units/[id]/interessenten/page.tsx`, `src/lib/unit-interest.ts` | fehlt | fehlt | fehlt | fehlt | fehlt | Startseite, Anfragen, Fragen |
| Ausstattungswahl ohne 3D-Modell (Auswahlschein), 4.12. | `src/app/(app)/project/konfigurator/actions.ts`, `.../konfigurator/[unit]/configurator-client.tsx` | nur 3D-Variante | nur 3D-Variante („braucht GLB“, jetzt falsch) | fehlt | fehlt | fehlt | Startseite, Living Configurator, Fragen, Menü |
| Besucheransicht am Telefon: Bedienblatt, Etagenzeile, Ziehen zum Drehen (1.12.) | `src/app/(viewer)/viewer/[project]/` | allgemein „jedes Gerät“ | allgemein | – | ja | – | unverändert, kein eigener Verkaufsgrund |
| Gerenderte Sonnenstände („8 Uhr“) über den Regler (1.12.) | `src/app/(viewer)/viewer/[project]/sun-overlay.tsx` | Sonnenstand allgemein | Sonnenstand allgemein | – | ja | ja | unverändert, hängt von gelieferten Renderings ab |
| OpenImmo-Export nach 1.2.7 | `src/lib/openimmo-export.ts` | ja | ja | – | ja | – | schon am 22.12. auf der Website berichtigt |
| Preis auf Anfrage ohne Betrag in API, Preisliste, Preisalarm | Commit `7e2a641` | – | – | – | – | – | Fehlerbehebung, nicht beworben |

### Aus `claude/feature3`

| Funktion | Beleg | vorher | Runde |
| --- | --- | --- | --- |
| Energieangaben mit Art, Ausstellungsdatum, Jahres-Primärenergie | `src/lib/energy.ts`, `src/app/(viewer)/viewer/[project]/unit-detail.tsx` | nur „Energiedaten“ | Startseite, Exposé-Seite, Fragen |
| Ansprechpartner von Wohnung oder Haus mit „Anrufen“ und „E-Mail“ | `src/lib/viewer-contact.ts`, `.../contact-card.tsx` | fehlt | Startseite, Anfragen |
| Veröffentlichen aus der Launch-Checkliste (Admin oder Verwalter) | `src/app/(app)/project/publish-card.tsx`, `src/lib/permissions.ts` (`project.publish`) | fehlt | Startseite, Funktionen |
| Hilfe-Seite `/hilfe` in der Verwaltung | `src/app/(app)/hilfe` | fehlt | weggelassen, kein Kaufgrund |

## Startseite und wichtigste Seiten vor der Runde

Angesehen bei 375 und 1440 px. Kein seitliches Scrollen, je eine `h1`.

- Die Startseite ist bei 375 px 24.134 px hoch (1440 px: 14.327 px).
- Dopplungen: vier Funktionskarten **und** eine Funktionsliste; „Problem“,
  „Datenstand“ und „PDF/Portal-Vergleich“ sagen dreimal dasselbe;
  „Projekttypen“ und „Für wen“ überschneiden sich; „Ohne Musterwohnung“
  wiederholt die Rundgang-Karte.
- Für den Vertrieb zeigt die Startseite Anfragen mit Wohnungsnummer, aber
  nichts zu Quote, Nachrücken oder Veröffentlichen.

## Die stärksten neuen Funktionen

1. Vertriebsstand mit Vorverkaufsquote (Anlass: Termin mit der Bank).
2. Passende Interessenten je Wohnung (Anlass: eine Reservierung platzt).
3. Ausstattungswahl ohne 3D-Modell (Anlass: Bemusterung nach Auswahlschein).
4. Ansprechpartner und Energieangaben in der Besucheransicht (`feature3`).
5. Veröffentlichen aus der Launch-Checkliste (`feature3`).

## Ansichten der Anwendung

`public/images/app/{vertriebsstand,interessenten,ausstattungswahl}-*.webp` sind
Bildschirmfotos der Anwendung (`feature3`), lokal aus einer Kopie gestartet, mit
erfundenen Beispieldaten („Beispielprojekt Sonnenhöfe“, `example.org`,
Telefon `+49 000 000000`). Die Telefonansicht des Vertriebsstands beginnt bei
den Kennzahlen, siehe Bericht (Fehler im Seitenkopf der Anwendung).
