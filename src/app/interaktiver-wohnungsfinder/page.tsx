import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { KaufPage } from "@/components/site/KaufPage";

export const metadata: Metadata = pageMetadata({
  title: "Interaktiver Wohnungsfinder für Bauträger mit Live-Status",
  description:
    "Wohnungsfinder für den Neubau: auf der 3D-Fassade klicken, Grundriss, Fläche, Preis und Status sehen und anfragen. Funktionen, Ablauf und Demo.",
  path: "/interaktiver-wohnungsfinder",
});

export default function Page() {
  return (
    <KaufPage
      name="Interaktiver Wohnungsfinder"
      path="/interaktiver-wohnungsfinder"
      title="Interaktiver Wohnungsfinder: Wohnung anklicken statt Liste lesen."
      lead="Interessenten wählen die Wohnung direkt auf der 3D-Fassade und sehen Grundriss, Fläche, Preis und Status. Anfragen nennen die Wohnungsnummer."
      offerTitle="Was der Finder zeigt."
      offer={[
        { title: "Anklickbare 3D-Fassade", text: "Jede Wohnung ist auf der Fassade wählbar, mit Grundriss, Fläche, Preis und Status." },
        { title: "Live-Status", text: "Frei, reserviert, verkauft gilt sofort für Fassade, Etagenplan, Exposé und QR-Seite." },
        { title: "360°-Rundgang und Sonnenstand", text: "Rundgang aus dem 3D-Modell, Sonnenstand je Wohnung." },
        { title: "Exposé und Suchagent", text: "Exposé je Wohnung nach Double-Opt-in, Suchagent für passende Wohnungen." },
        { title: "Anfrage mit Wohnungsnummer", text: "Anfragen landen im Dashboard, optional in onOffice, Propstack oder Flowfact." },
        { title: "Einbindung", text: "Per iframe oder eigene Domain, Hosting in Deutschland, ohne Cookie-Banner." },
      ]}
      stepsTitle="Vom Erstgespräch zum Finder."
      steps={[
        { title: "Demo", text: "Finder und Dashboard am Beispielprojekt." },
        { title: "Unterlagen sichten", text: "Pläne, Fotos und Wohnungsliste, danach Angebot." },
        { title: "Modell und Bilder", text: "3D-Modell, Renderings und Grundrisse." },
        { title: "Einrichten", text: "Wohnungen, Texte, Domain oder Einbettung." },
        { title: "Start", text: "Ihr Team pflegt Status und Preise." },
      ]}
      checkTitle="Woran Sie einen guten Wohnungsfinder erkennen."
      checks={[
        "Die Wohnung ist direkt auf der Fassade wählbar.",
        "Status und Preise sind nach einer Änderung überall gleich.",
        "Die Anfrage nennt die Wohnungsnummer.",
        "Kosten stehen schriftlich im Angebot.",
      ]}
      links={[
        { href: "/bautraeger-vertriebssoftware-vergleich", label: "Vertriebssoftware im Vergleich" },
        { href: "/wohnungsfinder-fuer-bautraeger", label: "Vertrieb ohne PDF-Preisliste" },
        { href: "/wohnungsfinder-auswaehlen", label: "Wohnungsfinder auswählen" },
        { href: "/funktionen/3d-grundrisse", label: "3D-Grundrisse" },
        { href: "/funktionen/live-status", label: "Live-Status" },
        { href: "/vertriebssoftware-bautraeger", label: "Vertriebssoftware für Bauträger" },
      ]}
      summary="Ein interaktiver Wohnungsfinder zeigt Wohnungen auf der 3D-Fassade mit Grundriss, Fläche, Preis und Live-Status. flatplan.de ergänzt Rundgang, Sonnenstand, Exposé und Anfrage mit Wohnungsnummer. Es gibt ein einmaliges Setup und eine monatliche Lizenz nach Einheiten, ab 6.500 € für ein Projekt mit 10 Wohnungen, individuell kalkuliert."
      sources={[{ href: "/features", label: "Funktionen" }, { href: "/preise", label: "Preise" }, { href: "/funktionen/live-status", label: "Live-Status" }]}
      faq={[
        { q: "Was ist ein interaktiver Wohnungsfinder?", a: "Eine Webansicht des Projekts, in der Interessenten Wohnungen auf der Fassade anklicken und Grundriss, Fläche, Preis und Status sehen." },
        { q: "Ist das ein Reservierungssystem?", a: "Nein. Interessenten fragen an, Ihr Vertrieb setzt den Status im Dashboard. Einen Vergleich mit Vertriebssoftware finden Sie auf der Vergleichsseite." },
        { q: "Was kostet der Finder?", a: "Einmaliges Setup und monatliche Lizenz nach Einheiten und Ansichten. Ab 6.500 € für ein Projekt mit 10 Wohnungen, der genaue Preis ist individuell. Details unter Preise." },
        { q: "Lässt er sich auf unserer Projektseite einbinden?", a: "Ja, per iframe oder unter einer eigenen Domain je Projekt." },
      ]}
    />
  );
}
