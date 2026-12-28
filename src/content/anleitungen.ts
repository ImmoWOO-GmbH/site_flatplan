/**
 * Kurzanleitungen zu Einbindung und Pflege des Wohnungsfinders.
 * Quelle: Dashboard und Quellcode des Produkts (Stand 19.12.2026) sowie die Funktions- und Integrationsseiten dieser Website.
 * Beim Ändern einer Anleitung `updated` auf das Datum der Änderung setzen (ISO, JJJJ-MM-TT); sonst nicht anfassen.
 */
export type Anleitung = {
  slug: string;
  title: string;
  /** Kurzbeschreibung für Übersicht und Meta-Description. */
  description: string;
  lead: string;
  /** Was vorher da sein muss. */
  voraussetzungen: string[];
  steps: { title: string; text: string; code?: string }[];
  /** Hinweise zu Grenzen, ohne Zusagen. */
  hinweise: string[];
  related: { href: string; label: string }[];
  published: string;
  updated: string;
};

export const ANLEITUNGEN: Anleitung[] = [
  {
    slug: "wohnungsfinder-einbinden",
    title: "Wohnungsfinder in die Website einbinden",
    description:
      "iframe, eigene Domain, Kampagnen-Link und das Verfügbarkeits-Widget: So bringen Sie den Wohnungsfinder und die Zahl der freien Wohnungen auf Ihre Projektseite.",
    lead: "Der Finder läuft im Browser und lässt sich in eine bestehende Seite einbetten oder unter einer eigenen Domain betreiben. Beide Wege zeigen denselben Datenstand.",
    voraussetzungen: [
      "Ein eingerichteter Wohnungsfinder für Ihr Projekt und der Zugang zum Dashboard",
      "Zugriff auf den Quelltext der Seite, auf der der Finder erscheinen soll (oder Ihre Webagentur)",
    ],
    steps: [
      {
        title: "Adresse des Finders klären",
        text: "Jedes Projekt hat einen eigenen Finder mit eigener Adresse, aufgebaut wie die der Demo: https://app2.flatplan.de/viewer/demo-hafentuerme. Liegt Ihnen die Adresse Ihres Projekts noch nicht vor, fragen Sie sie bei uns an.",
      },
      {
        title: "Variante wählen",
        text: "Entweder betten Sie den Finder per iframe in eine vorhandene Seite ein, oder Sie nutzen eine eigene Domain beziehungsweise Subdomain wie wohnungen.ihr-projekt.de. Der Finder ist für die Einbettung freigegeben.",
      },
      {
        title: "iframe einfügen",
        text: "Setzen Sie auf der gewünschten Seite einen iframe mit der Finder-Adresse ein. Höhe und Breite passen Sie an Ihr Seitenlayout an, die Beispielwerte sind nur ein Ausgangspunkt.",
        code: '<iframe src="https://app2.flatplan.de/viewer/IHR-PROJEKT" width="100%" height="800" style="border:0" loading="lazy" title="Wohnungsfinder"></iframe>',
      },
      {
        title: "Oder: eigene Domain hinterlegen",
        text: "Tragen Sie im Dashboard unter Grunddaten im Bereich Veröffentlichung das Feld „Eigene Domain“ ein, zum Beispiel wohnpark-mitte.de. Lassen Sie die Domain per DNS auf den Server des Finders zeigen. Dann öffnet sie direkt die Projektansicht, ohne „/viewer/…“ in der Adresse. Welchen DNS-Eintrag Ihr Domainanbieter dafür anlegen muss, stimmen wir mit Ihnen ab.",
      },
      {
        title: "Links und QR-Codes mit Kampagnen-Werten anlegen",
        text: "Unter Kampagnen-Links legen Sie Kurzlinks mit Klickzähler an. Die UTM-Werte erscheinen in der Quellen-Statistik, zu jedem Link gibt es den QR-Code als SVG und PNG, etwa für Bauzaun oder Flyer. Ein Link kann auf eine bestimmte Wohnung zielen.",
      },
      {
        title: "Optional: Verfügbarkeits-Widget einbetten",
        text: "Unter Kampagnen-Links finden Sie ganz unten den Abschnitt „Verfügbarkeits-Widget einbetten“. Das Widget zeigt nur zwei Zahlen, „X von Y frei“, ohne Preise und Namen. Mit „Snippet kopieren“ erhalten Sie den fertigen iframe mit der richtigen Adresse. Fügen Sie ihn auf Ihrer Seite ein. Das Widget erscheint nur für aktive Projekte, ausgeblendete und gelöschte Wohnungen zählen nicht mit.",
        code: '<iframe src="https://IHR-FINDER/widget/verfuegbarkeit/IHR-PROJEKT" width="220" height="90" style="border:0" loading="lazy" title="Verfügbarkeit"></iframe>',
      },
      {
        title: "Auf dem Smartphone prüfen",
        text: "Öffnen Sie die Seite auf Smartphone und Desktop und prüfen Sie Ansicht, Filter, Grundriss und Anfrageformular. Viele Interessenten kommen mobil, etwa über den QR-Code am Bauzaun.",
      },
    ],
    hinweise: [
      "Die Platzhalter IHR-PROJEKT und IHR-FINDER ersetzen Sie durch die Adresse Ihres Projekts. Den fertigen Widget-Code liefert das Dashboard, Sie müssen ihn nicht von Hand zusammensetzen.",
      "Hinweise zu Datenschutzerklärung und Einwilligungen auf Ihrer Website sind nicht Teil dieser Anleitung und keine Rechtsberatung.",
    ],
    related: [
      { href: "/blog/wohnungsfinder-einbinden-website", label: "Ratgeber: iframe, Subdomain oder Link im Vergleich" },
      { href: "/funktionen/live-status", label: "Live-Status: frei, reserviert, verkauft" },
      { href: "/faq", label: "Häufige Fragen" },
    ],
    published: "2026-12-19",
    updated: "2026-12-19",
  },
  {
    slug: "wohnungen-und-verfuegbarkeit-pflegen",
    title: "Wohnungen, Preise und Verfügbarkeit pflegen",
    description:
      "Status und Preise einzeln oder gesammelt ändern und Wohnungslisten per CSV importieren: So halten Sie den Stand im Wohnungsfinder aktuell.",
    lead: "Status und Preise pflegen Sie einmal im Dashboard. Fassade, Etagenplan, Preisliste, Exposé und QR-Seite zeigen danach denselben Stand.",
    voraussetzungen: [
      "Zugang zum Dashboard mit einer Rolle, die Status und Preise ändern darf",
      "Für den Import: eine Wohnungsliste als CSV- oder Excel-Datei",
    ],
    steps: [
      {
        title: "Wohnungsliste öffnen",
        text: "Wählen Sie im Dashboard den Menüpunkt Wohnungen. Die Liste zeigt jede Wohnung mit Status und Preis, dazu einen Filter und die Verteilung der Status als Balken.",
      },
      {
        title: "Status einer Wohnung ändern",
        text: "Öffnen Sie die Wohnung und wählen Sie beim Status einen der Werte Frei, Demnächst, Reserviert, Verkauft oder Vermietet. Optional tragen Sie einen Kommentar zum Statuswechsel ein. Ist im Projekt „Statuswechsel nur mit Kommentar“ aktiviert (Grunddaten, Veröffentlichung), ist der Kommentar Pflicht und landet im Verlauf. Speichern Sie die Änderung.",
      },
      {
        title: "Preis direkt in der Liste ändern",
        text: "Der Preis lässt sich in der Wohnungsliste direkt bearbeiten, ohne die Wohnung zu öffnen.",
      },
      {
        title: "Mehrere Wohnungen auf einmal ändern",
        text: "Markieren Sie Wohnungen in der Liste. In der Leiste für die Sammelbearbeitung setzen Sie den Status für alle markierten Wohnungen, optional mit dem Datum der Statusänderung. Für Preise gibt es eine prozentuale Änderung, etwa +3 oder −5, mit wählbarer Rundung und einer Vorschau mit altem und neuem Preis.",
      },
      {
        title: "Wohnungen per CSV importieren oder aktualisieren",
        text: "Öffnen Sie den CSV-Import in der Wohnungsliste. Bekannte Spalten sind Name, Haus, Etage, Typ, Status, Wohnfläche, Preis, Nebenkosten, Ausrichtung, Verfügbar ab und Etiketten. Abweichende Spaltennamen ordnen Sie zu, die Zuordnung lässt sich als Vorlage speichern. Der Import läuft in zwei Schritten: erst die Vorschau mit Fehlerbericht je Zeile, dann das Übernehmen. Zeilen mit Fehlern werden übersprungen, vor der Bestätigung wird nichts geschrieben. Im Modus „anlegen und aktualisieren“ ändert der Import vorhandene Wohnungen, die Sie über den Namen zuordnen.",
      },
      {
        title: "Ergebnis kontrollieren",
        text: "Prüfen Sie im Finder, ob die Wohnung den neuen Status zeigt. Wer wann was geändert hat, steht im Änderungsprotokoll. Die Preisliste lässt sich als CSV exportieren, mit dem Stand des Tages.",
      },
    ],
    hinweise: [
      "Interessenten buchen nicht selbst. Die Reservierung vereinbart Ihr Vertrieb mit ihnen und setzt danach den Status.",
      "Wird eine Reservierung abgesagt, setzen Sie die Wohnung wieder auf Frei. Interessenten mit passendem Suchagenten werden benachrichtigt.",
    ],
    related: [
      { href: "/funktionen/live-status", label: "Live-Status: frei, reserviert, verkauft" },
      { href: "/funktionen/pdf-expose", label: "Exposé, Preisliste und QR aus denselben Daten" },
      { href: "/anleitungen/grundrisse-und-bilder-pflegen", label: "Grundrisse und Bilder pflegen" },
    ],
    published: "2026-12-19",
    updated: "2026-12-19",
  },
  {
    slug: "grundrisse-und-bilder-pflegen",
    title: "Grundrisse und Bilder einer Wohnung pflegen",
    description:
      "Bilder und Grundrisse zu einer Wohnung hochladen, als Grundriss kennzeichnen und mit Alt-Text versehen: So erscheinen sie im Wohnungsfinder.",
    lead: "Zu jeder Wohnung laden Sie Bilder hoch. Als Grundriss gekennzeichnete Bilder erscheinen im Finder unter den Grundrissen statt im Bilderkarussell.",
    voraussetzungen: [
      "Grundrisse und Bilder als JPEG-, PNG-, WebP- oder AVIF-Datei",
      "Zugang zum Dashboard",
    ],
    steps: [
      {
        title: "Wohnung öffnen",
        text: "Öffnen Sie im Dashboard unter Wohnungen die gewünschte Wohnung. Die Bilder verwalten Sie dort im Bereich der Wohnungsbilder.",
      },
      {
        title: "Dateien hochladen",
        text: "Wählen Sie eine oder mehrere Dateien aus. Mehrere Dateien werden nacheinander hochgeladen, ein Fortschritt wird angezeigt. Aus dem Original erzeugt das System im Hintergrund eine Desktop- und eine Mobil-Variante, bis dahin gilt das Bild als nicht optimiert.",
      },
      {
        title: "Als Grundriss kennzeichnen",
        text: "Setzen Sie bei einem Bild das Häkchen „Grundriss“. Optional ergänzen Sie eine Beschriftung, etwa „mit Trennwand“, wenn es mehrere Varianten gibt.",
      },
      {
        title: "Renderings und Ausstattung angeben",
        text: "Bei Bildern, die keine Grundrisse sind, markieren Sie ein Rendering mit dem Häkchen „Rendering“. Es erhält dann den Hinweis „Visualisierung“. Zusätzlich lässt sich angeben, ob die Darstellung möbliert oder leer ist.",
      },
      {
        title: "Alt-Text eintragen",
        text: "Tragen Sie für jedes Bild einen Alt-Text ein. Er dient Screenreadern und Suchmaschinen. Fehlt er bei einem Bild, weist das Dashboard darauf hin.",
      },
      {
        title: "Änderungen speichern und prüfen",
        text: "Speichern Sie die Angaben zum Bild und öffnen Sie die Wohnung im Finder. Dort sollte der Grundriss im Bereich der Grundrisse stehen.",
      },
    ],
    hinweise: [
      "Fehlt Material wie Pläne oder Renderings, erstellt oder bereitet die Immowoo Group es auf. Sprechen Sie uns dazu an.",
    ],
    related: [
      { href: "/funktionen/3d-grundrisse", label: "3D-Grundrisse im Wohnungsfinder" },
      { href: "/anleitungen/wohnungen-und-verfuegbarkeit-pflegen", label: "Wohnungen, Preise und Verfügbarkeit pflegen" },
      { href: "/ablauf", label: "Ablauf mit Unterlagen" },
    ],
    published: "2026-12-19",
    updated: "2026-12-19",
  },
  {
    slug: "crm-anbindung-einrichten",
    title: "CRM-Anbindung einrichten: onOffice, Propstack, Flowfact",
    description:
      "Anfragen aus dem Wohnungsfinder ins CRM übertragen: Verbindung im Dashboard anlegen, testen und die Übertragung ein- oder ausschalten.",
    lead: "Die Anbindung ist optional. Wer in onOffice, Propstack oder Flowfact arbeitet, kann neue Anfragen dorthin übertragen lassen.",
    voraussetzungen: [
      "Zugangsdaten Ihres CRM: bei onOffice Token und Secret, bei Propstack ein API-Schlüssel, bei Flowfact ein Token",
      "Zugang zum Dashboard",
    ],
    steps: [
      {
        title: "API-Zugang im CRM bereitstellen",
        text: "Die Zugangsdaten stellt Ihr CRM bereit. Bei onOffice setzt der API-Zugriff laut onOffice einen API-Benutzer voraus, bei Propstack legen Sie den API-Schlüssel in Ihrem Propstack an. Wo Sie sie erzeugen, regelt der jeweilige Anbieter.",
      },
      {
        title: "Integrationen öffnen",
        text: "Wählen Sie im Dashboard den Menüpunkt Integrationen. Oben sehen Sie den Verbindungsstatus der Dienste, darunter das Formular für eine neue Verbindung.",
      },
      {
        title: "Verbindung anlegen",
        text: "Wählen Sie den Anbieter, vergeben Sie einen Namen und tragen Sie die Zugangsdaten ein. Sie werden verschlüsselt gespeichert. Wollen Sie neue Anfragen sofort ins CRM übertragen, setzen Sie das Häkchen „Neue Anfragen ins CRM übertragen“. Mit „Testen & speichern“ wird die Verbindung beim Anlegen geprüft.",
      },
      {
        title: "Verbindung testen",
        text: "In der Liste der Verbindungen prüft „Testen“ die Verbindung erneut. Das Ergebnis erscheint direkt darunter.",
      },
      {
        title: "Übertragung steuern und kontrollieren",
        text: "Der Schalter „Übertragung: an/aus“ steuert, ob neue Anfragen ins CRM gehen. Bei jeder übertragenen Anfrage legt das System dort einen Kontakt an. Die letzten Übertragungen mit Ergebnis stehen unter der Verbindung, Fehler landen im Protokoll, die Anfrage bleibt im Dashboard erhalten. „Trennen“ löscht die Verbindung.",
      },
    ],
    hinweise: [
      "Welche Angaben in welchen Feldern Ihres CRM landen, stimmen wir bei der Einrichtung mit Ihnen ab.",
      "flatplan ist kein zertifizierter Partner der genannten Hersteller. Für andere Systeme gibt es den Webhook und die lesende REST-API.",
    ],
    related: [
      { href: "/integrationen/onoffice", label: "onOffice" },
      { href: "/integrationen/propstack", label: "Propstack" },
      { href: "/integrationen/flowfact", label: "Flowfact" },
      { href: "/anleitungen/webhook-und-api-nutzen", label: "Webhook und API-Schlüssel nutzen" },
    ],
    published: "2026-12-19",
    updated: "2026-12-19",
  },
  {
    slug: "openimmo-export-erstellen",
    title: "OpenImmo-Export für Portale erstellen",
    description:
      "Export-Paket im Dashboard erzeugen, Vorprüfung lesen und den OpenImmo-Feed mit API-Schlüssel abrufen: Wohnungsdaten für Portale und Software.",
    lead: "Aus denselben Daten wie im Finder entsteht ein OpenImmo-Paket. Eine Vorprüfung zeigt vorab, welche Wohnungen enthalten sind.",
    voraussetzungen: [
      "Gepflegte Wohnungen im Dashboard (siehe Anleitung zur Pflege)",
      "Ein Zielsystem oder Portal, das OpenImmo annimmt",
    ],
    steps: [
      {
        title: "Portal-Export öffnen",
        text: "Öffnen Sie im Dashboard den Bereich Portal-Export.",
      },
      {
        title: "Vorprüfung lesen",
        text: "Die Vorprüfung nennt, wie viele Wohnungen exportiert würden. Wohnungen, denen Pflichtangaben zur Energie nach § 87 GEG (für ab dem 1. Januar 2027 ausgestellte Ausweise § 87 GModG) fehlen, bleiben aus dem Export draußen. Die Liste zeigt je Wohnung, was fehlt. Ergänzen Sie die Angaben an der Wohnung und rufen Sie die Seite neu auf.",
      },
      {
        title: "Export-Paket erstellen",
        text: "Mit „Export-Paket erstellen“ entsteht das OpenImmo-Paket. Im Verlauf steht jeder Export mit Zeitpunkt, Zahl der exportierten und ausgeschlossenen Wohnungen und einem Download als ZIP. Aufgeklappt zeigt der Eintrag die Zuordnung je Wohnung mit Portal-ID und Status.",
      },
      {
        title: "Datei beim Portal einreichen",
        text: "Wie ein Portal die Datei annimmt, bestimmt das Portal. Klären Sie das Verfahren mit dem jeweiligen Anbieter.",
      },
      {
        title: "Alternativ: Feed per API-Schlüssel abrufen",
        text: "Wer den Feed automatisch abholen lässt, legt unter API-Zugriff einen Schlüssel mit dem Recht „OpenImmo-Export“ an. Der Feed liegt dann unter /api/projects/<Projekt-ID>/openimmo.xml, der Token wird angehängt. Unter Integrationen zeigt eine Teilprüfung der Pflichtelemente, ob die Struktur in Ordnung ist. Das ist kein offizielles XSD.",
      },
    ],
    hinweise: [
      "Wir behaupten keine Zertifizierung des Exports. Welche Version und welche Felder Ihr Zielsystem erwartet, klären wir vorab mit Ihnen.",
      "Der Export läuft über das Dashboard. Anfragen aus Portalen lassen sich per Weiterleitungsmail importieren, wenn Sie einen Mail-Weiterleitungsdienst oder Webhook davor schalten. Einen eigenen Mailempfang gibt es nicht.",
    ],
    related: [
      { href: "/integrationen/openimmo", label: "OpenImmo-XML-Export" },
      { href: "/blog/openimmo-schnittstelle-erklaert", label: "OpenImmo-Schnittstelle mit XML-Beispiel" },
      { href: "/wissen/glossar", label: "Glossar" },
    ],
    published: "2026-12-19",
    updated: "2026-12-19",
  },
  {
    slug: "webhook-und-api-nutzen",
    title: "Webhook und API-Schlüssel nutzen",
    description:
      "Neue Anfragen per Webhook an eigene Systeme senden, Signatur prüfen und Wohnungsdaten mit einem API-Schlüssel lesend abrufen.",
    lead: "Für Systeme ohne fertige CRM-Anbindung gibt es einen Webhook für Anfragen und eine lesende API für Wohnungsdaten.",
    voraussetzungen: [
      "Ein Empfänger, der JSON per POST annimmt, etwa Zapier, Make, Slack oder ein eigener Server",
      "Zugang zum Dashboard",
    ],
    steps: [
      {
        title: "Webhook-Adresse hinterlegen",
        text: "Tragen Sie im Dashboard unter Grunddaten im Bereich Veröffentlichung die Adresse bei „Webhook bei neuer Anfrage“ ein. Neue Anfragen werden als JSON an diese Adresse gemeldet. Für Slack-Adressen steht der Text im Feld „text“.",
      },
      {
        title: "Webhook testen",
        text: "Mit „Webhook testen“ senden Sie eine Testzustellung an die Adresse.",
      },
      {
        title: "Zustellungen kontrollieren",
        text: "Unter API-Zugriff steht das Webhook-Protokoll mit den letzten Zustellungen: Zeitpunkt, Ereignis (Anfrage oder Statuswechsel) und Ergebnis.",
      },
      {
        title: "Signatur prüfen",
        text: "Jede Zustellung trägt die Kopfzeilen X-Flatplan-Timestamp, X-Flatplan-Delivery und X-Flatplan-Signature (HMAC-SHA256). Unter API-Zugriff zeigen Sie das Geheimnis an oder erzeugen ein neues, das alte wird dann ungültig. Das Dashboard enthält dort ein Beispiel in Node.js. Lehnen Sie alte Zeitstempel und bereits gesehene Zustell-IDs ab.",
      },
      {
        title: "API-Schlüssel anlegen",
        text: "Legen Sie unter API-Zugriff einen Schlüssel an und wählen Sie die Rechte, zum Beispiel „Wohnungen lesen“. Den Klartext zeigt das Dashboard nur einmal beim Anlegen, danach nur noch den Anfang. Ein Schlüssel gilt für ein Projekt. Widerrufen sperrt ihn sofort.",
      },
      {
        title: "Wohnungen abrufen",
        text: "Rufen Sie /api/v1/units auf, mit der Kopfzeile Authorization: Bearer und Ihrem Schlüssel. Es gibt außerdem /api/v2/units mit Paginierung über limit und offset.",
        code: "GET /api/v2/units?limit=50&offset=0\nAuthorization: Bearer IHR-SCHLUESSEL",
      },
    ],
    hinweise: [
      "Die API ist lesend. Daten schreiben lässt sich darüber nicht.",
      "Behandeln Sie Schlüssel und Webhook-Geheimnis wie Passwörter und geben Sie sie nicht weiter.",
    ],
    related: [
      { href: "/funktionen/integrationen", label: "Dashboard, CRM und OpenImmo" },
      { href: "/anleitungen/crm-anbindung-einrichten", label: "CRM-Anbindung einrichten" },
      { href: "/funktionen/ki-zugriff-mcp", label: "MCP-Zugriff" },
    ],
    published: "2026-12-19",
    updated: "2026-12-19",
  },
];

export const getAnleitung = (slug: string) => ANLEITUNGEN.find((a) => a.slug === slug);

/** TT.MM.JJJJ aus ISO-Datum. */
export const deDate = (iso: string) => iso.split("-").reverse().join(".");

export const newestUpdate = () => ANLEITUNGEN.map((a) => a.updated).sort().at(-1) ?? "2026-12-19";
