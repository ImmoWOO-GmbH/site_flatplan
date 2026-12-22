# Cloud-Bericht: Übernahme 2027

Stand 22.12.2026, Branch `claude/uebernahme-2027`, ausgehend von `origin/main`. Kein Pull Request, main unverändert.

## Übernommene Commits (Cherry-Pick)

- `7ee24dd` Blog: neun Beiträge für Januar und Februar 2027
- `7c8620e` Blog: zwölf Beiträge für März und April 2027
- `507dfeb` Blog: Formulierung im Beitrag zur Gewährleistung korrigiert

Zusammen 21 neue Beiträge.

## Ausgelassene Commits (Ausbauten ohne Datumsfilter)

- `f0d34b0` Ausbau /blog/wohnungsfinder-anbieter-vergleich, ab 19.01.2027
- `89d91cc` Ausbau /blog/3d-grundriss-erstellen, ab 28.01.2027
- `18adb3f` Ausbau /blog/wohnungsfinder-einbinden-website, ab 11.02.2027
- `0a1d0ae` Ausbau /blog/expose-neubau-erstellen, ab 25.02.2027
- `6f180b9` Ausbau /blog/neubau-vertriebskennzahlen, ab 09.03.2027
- `23d5c8a` Ausbau /blog/bautraegerfinanzierung-grundlagen, ab 25.03.2027
- `88c441b` Ausbau /blog/immobilienportale-neubau-projektinsertion, ab 30.03.2027
- `178c97c` Ausbau /blog/neubau-restvermarktung, ab 27.04.2027

## Datumsfilter

`getAllPosts()` in `src/lib/posts.ts` blendet `date > heute (Europe/Berlin)` aus; alle Listen und `getPost()` laufen darüber. Die betroffenen Seiten haben `revalidate = 300`, `/blog/[slug]` zusätzlich `dynamicParams = true`. Keine Codeänderung nötig. RSS und eine serverseitige Suche gibt es nicht; die Filterliste auf `/blog` bekommt nur veröffentlichte Beiträge.

Geprüft am lokalen Produktions-Build (`/blog`, `/blog/[slug]`, Startseite, Sitemap, llms.txt, ähnliche Beiträge und Praxislinks):

- Heutige Uhr: alle 38 künftig datierten Beiträge (inklusive der schon auf main liegenden) liefern 404 und stehen auf keiner über Sitemap und Übersichten erreichbaren Seite.
- Serveruhr auf den 03.05.2027 gestellt, derselbe Build ohne neues Deployment: alle 38 liefern 200 und erscheinen in Sitemap, llms.txt und Übersichten; keine kaputten Bilder.
- Im Betrieb erscheint ein Beitrag bis zu 5 Minuten (plus ein Seitenaufruf) nach Tagesbeginn.

## Geänderte Titel und Beschreibungen

**/bautraeger-vertriebssoftware-vergleich**, Beschreibung
- alt (182): Sachlicher Vergleich: Vertriebs- und Reservierungssoftware (z. B. Vesturium) und 3D-Wohnungsfinder mit Live-Status (flatplan). Funktionen mit Quelle und Stand, Hinweis zur Ergänzung.
- neu (153): Vertriebssoftware für Bauträger im Vergleich: Vesturium mit digitaler Reservierung, flatplan als 3D-Wohnungsfinder mit Live-Status. Mit Quelle und Stand.

**/blog/bericht-riem-48-wohnungen-vorverkaufsquote**, Beschreibung
- alt (163): Ein Quartier in München-Riem, das nur als Zeichnung existierte, und die Bankquote nach drei Wochen: was Zinn Architektur mit dem Wohnungsfinder anders gemacht hat.
- neu (139): Ein Quartier in München-Riem, das nur als Zeichnung existierte, und die Bankquote nach drei Wochen: was mit dem Wohnungsfinder anders lief.

**/flatplan-vs-beyonity**, Titel
- alt (72): flatplan und beyonity im Vergleich: Wohnungsfinder, Configurator, Preise
- neu (57): flatplan und beyonity im Vergleich: Funktionen und Preise

**/funktionen/fragebogen-und-berichte**, Beschreibung
- alt (172): Fragebogen per Link an Interessenten, passwortgeschützter Vorab-Link für Entwürfe und automatischer Wochen- und Monatsbericht per Mail: die Links und Berichte im Dashboard.
- neu (135): Fragebogen per Link an Interessenten, passwortgeschützter Vorab-Link für Entwürfe und automatischer Wochen- und Monatsbericht per Mail.

**/funktionen/ki-zugriff-mcp**, Beschreibung
- alt (187): Der Wohnungsfinder als MCP-Server: Projekte, Wohnungen und Anfragen aus Claude oder ChatGPT lesen und bearbeiten, mit Anmeldung, Rollen, Protokoll und Bestätigung vor kritischen Aktionen.
- neu (142): Der Wohnungsfinder als MCP-Server: Wohnungen und Anfragen aus Claude oder ChatGPT lesen und bearbeiten, mit Rollen, Protokoll und Bestätigung.

**/funktionen/live-status**, Beschreibung
- alt (162): Reservierungsstatus für Neubauprojekte einmal pflegen: Fassade, Etagenplan, Preisliste, Exposé und QR-Seite zeigen denselben Stand. Statt Excel und PDF-Versionen.
- neu (143): Reservierungsstatus im Neubau einmal pflegen: Fassade, Etagenplan, Preisliste, Exposé und QR-Seite zeigen denselben Stand. Statt Excel und PDF.

**/funktionen/living-configurator**, Beschreibung
- alt (166): Interessenten wählen Möbel, Boden, Wandfarbe und Küche im 3D-Modell der Wohnung, sehen jeden Aufpreis sofort und senden die Konfiguration als Anfrage an den Vertrieb.
- neu (143): Interessenten wählen Möbel, Boden, Wandfarbe und Küche im 3D-Modell der Wohnung, sehen jeden Aufpreis und senden die Konfiguration als Anfrage.

**/funktionen/matterport-rundgang**, Beschreibung
- alt (171): Ein Matterport-Rundgang je Wohnung: Link oder Modell-ID eintragen, der Wohnung zuordnen, im Finder erscheint der Knopf 3D-Rundgang. Mit Deep-Link auf die einzelne Wohnung.
- neu (139): Matterport-Rundgang je Wohnung: Link oder Modell-ID eintragen, zuordnen, und im Finder erscheint der Knopf 3D-Rundgang, auch als Deep-Link.

**/interaktiver-wohnungsfinder**, Titel
- alt (69): Interaktiver Wohnungsfinder für Bauträger: 3D-Fassade mit Live-Status
- neu (57): Interaktiver Wohnungsfinder für Bauträger mit Live-Status

**/interaktiver-wohnungsfinder**, Beschreibung
- alt (165): Interaktiver Wohnungsfinder für den Neubau: Wohnungen auf der 3D-Fassade anklicken, Grundriss, Fläche, Preis und Status sehen, anfragen. Funktionen, Ablauf und Demo.
- neu (143): Wohnungsfinder für den Neubau: auf der 3D-Fassade klicken, Grundriss, Fläche, Preis und Status sehen und anfragen. Funktionen, Ablauf und Demo.

Nachmessung über 154 indexierbare Seiten (Stand 03.05.2027, ohne Rechtstexte): keine Beschreibung unter 110 oder über 160, kein Titel unter 30 oder über 65 Zeichen, keine doppelten Titel oder Beschreibungen. Die Längen enthalten den Zusatz, den die Seite selbst an den Titel hängt.

## IndexNow

Schlüssel: d732ccb596576418e4deef1c1e7eb7fc (war bereits vorhanden, nichts geändert). Die Datei wird vom lokalen Produktionsserver mit 200 und passendem Inhalt ausgeliefert. An IndexNow wurde nichts gemeldet.

## Prüfungen

- `tsc --noEmit`: ohne Fehler
- `pnpm lint`: 0 Fehler, 1 Warnung (ungenutzter Import `IconKey` in `funktionen/matterport-rundgang/page.tsx`, Zeile nicht von diesem Lauf)
- `pnpm build`: erfolgreich, 128 statische Seiten
- Inhalts-, SEO- oder E2E-Tests: in diesem Repo nicht vorhanden

## Offen

- Für 24 künftige Beiträge fehlt die Bilddatei (die 21 neuen und `openimmo-2-0-xml-1-2-7e-export`, `tag-der-offenen-tuer-neubau`, `erstvermietung-neubau-planen`). Sie erscheinen ohne Bild, nicht mit kaputtem Bild.
- `src/data/sitemap-images.json` enthält die neuen Beiträge nicht. Nach dem Erscheinen bei Bedarf mit `scripts/build-sitemap-images.py` neu erzeugen.
- Live-Seiten wurden nicht geprüft; alle Prüfungen liefen lokal.
