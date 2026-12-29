export type NavItem = { href: string; label: string; desc?: string };
export type NavGroup = {
  label: string;
  items: NavItem[];
  aside: { title: string; text: string; links: NavItem[] };
};

export const produktNav: NavGroup = {
  label: "Produkt",
  items: [
    { href: "/funktionen/3d-grundrisse", label: "Wohnungsfinder", desc: "Fassade, Etage, Grundriss und Sonnenstand" },
    { href: "/use-cases/virtuelle-besichtigung", label: "360°-Rundgang", desc: "Die Wohnung begehen, bevor sie gebaut ist" },
    { href: "/funktionen/sonnenstand", label: "Sonnenstand", desc: "Licht und Schatten je Wohnung simulieren" },
    { href: "/funktionen/live-status", label: "Live-Status", desc: "Frei, reserviert, verkauft" },
    { href: "/funktionen/living-configurator", label: "Living Configurator", desc: "Ausstattung wählen, mit oder ohne 3D" },
    { href: "/funktionen/matterport-rundgang", label: "Matterport-Rundgang", desc: "3D-Rundgang je Wohnung einbinden" },
    { href: "/funktionen/lead-generierung", label: "Anfragen", desc: "Wohnungsnummer, Nachrücker, Suchagent" },
    { href: "/funktionen/vertriebsstand", label: "Vertriebsstand", desc: "Vorverkaufsquote für Bank und Leitung" },
    { href: "/funktionen/pdf-expose", label: "Exposé, Preisliste, QR", desc: "Aus denselben Live-Daten erzeugt" },
    { href: "/funktionen/integrationen", label: "Dashboard und CRM", desc: "Pflege, Auswertung, Schnittstellen" },
    { href: "/funktionen/ki-zugriff-mcp", label: "MCP-Zugriff", desc: "Aus Claude und ChatGPT bedienen" },
  ],
  aside: {
    title: "Ein Finder je Bauvorhaben",
    text: "Modelle, Renderings und Software aus einer Hand. Live, sobald Pläne und Wohnungsliste vorliegen.",
    links: [
      { href: "/features", label: "Alle Funktionen im Überblick" },
      { href: "/funktionen/ab-tests", label: "A/B-Tests für den Einstiegstext" },
      { href: "/funktionen/anmeldung-passkey", label: "Anmeldung mit Passkey" },
      { href: "/funktionen/fragebogen-und-berichte", label: "Fragebogen, Vorab-Link, Bericht" },
      { href: "/wohnungsfinder-fuer-bautraeger", label: "Wohnungsfinder für Bauträger" },
      { href: "/ablauf", label: "So kommt Ihr Projekt in den Finder" },
      { href: "/use-cases/neubauvertrieb", label: "Neubau-Vorverkauf" },
      { href: "/preise", label: "Wie sich der Preis bildet" },
    ],
  },
};

export const zielgruppenNav: NavGroup = {
  label: "Für wen",
  items: [
    { href: "/branchen/bautraeger", label: "Bauträger", desc: "Vorverkaufsquote, bevor der Rohbau steht" },
    { href: "/branchen/projektentwicklung", label: "Projektentwicklung", desc: "Quartiere, Häuser und Bauabschnitte" },
    { href: "/branchen/immobilienmakler", label: "Makler", desc: "Neubaumandate mit eigener Projektansicht" },
    { href: "/vorteile", label: "Vertriebsteams", desc: "Was sich im Alltag ändert" },
  ],
  aside: {
    title: "Bereits im Einsatz",
    text: "Bauträger, Sparkassen-Vertrieb und Makler arbeiten mit dem Wohnungsfinder.",
    links: [{ href: "/referenzen", label: "Referenzen ansehen" }],
  },
};

export const wissenNav: NavGroup = {
  label: "Wissen",
  items: [
    { href: "/blog", label: "Blog", desc: "Praxisartikel zum Neubauvertrieb" },
    { href: "/neuigkeiten", label: "Neuigkeiten", desc: "Neue Funktionen und Unterlagen" },
    { href: "/faq", label: "Häufige Fragen", desc: "Technik, Ablauf, Datenschutz" },
    { href: "/anleitungen", label: "Anleitungen", desc: "Einbinden, pflegen, anbinden" },
    { href: "/wohnungsfinder-auswaehlen", label: "Finder auswählen", desc: "Kriterien und Checkliste" },
    { href: "/werkzeuge", label: "Rechner und Vorlagen", desc: "MaBV-Raten, OpenImmo, Preisliste, Sonne" },
    { href: "/vorverkaufsquote-rechner", label: "Vorverkaufsquote-Rechner", desc: "Quote, Fehlbetrag, nötige Verkäufe" },
    { href: "/wissen/glossar", label: "Glossar", desc: "Begriffe von WE bis OpenImmo" },
    { href: "/ueber-uns", label: "Über uns", desc: "Immowoo Group GmbH, Grünwald" },
  ],
  aside: {
    title: "Fragen zu Ihrem Projekt?",
    text: "In der Demo klären wir Material, Zeitplan und Schnittstellen direkt an Ihrem Vorhaben.",
    links: [{ href: "/demo", label: "Demo anfragen" }],
  },
};

export const navGroups = [produktNav, zielgruppenNav, wissenNav];
export const directNav: NavItem[] = [
  { href: "/ablauf", label: "Ablauf" },
  { href: "/preise", label: "Preise" },
  { href: "/referenzen", label: "Referenzen" },
];
