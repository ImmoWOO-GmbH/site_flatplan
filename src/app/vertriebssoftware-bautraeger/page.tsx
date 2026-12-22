import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { KaufPage } from "@/components/site/KaufPage";

export const metadata: Metadata = pageMetadata({
  title: "Vertriebssoftware für Bauträger: Status, Anfragen, Export",
  description:
    "Vertriebssoftware für den Neubau: Status je Wohnung, Anfragen mit Wohnungsnummer, CRM-Anbindung und OpenImmo-Export. Ablauf, Leistungen und Demo anfragen.",
  path: "/vertriebssoftware-bautraeger",
});

export default function Page() {
  return (
    <KaufPage
      name="Vertriebssoftware für Bauträger"
      path="/vertriebssoftware-bautraeger"
      title="Vertriebssoftware für Bauträger: ein Status, alle Kanäle."
      lead="flatplan.de bündelt den Neubauvertrieb in einem Wohnungsfinder: Wohnungen auf der Fassade, Status und Preise im Dashboard, Anfragen mit Wohnungsnummer. Einmal pflegen, überall aktuell."
      offerTitle="Was Sie bekommen."
      offer={[
        { title: "Status und Preise einmal pflegen", text: "Frei, reserviert, verkauft gilt sofort für Fassade, Etagenplan, Exposé und QR-Seite. Rollen regeln, wer ändern darf." },
        { title: "Anfragen mit Wohnungsnummer", text: "Jede Anfrage nennt die gewählte Wohnung und landet im Board des Dashboards, ohne eigenes CRM." },
        { title: "CRM und Export", text: "Anbindung an onOffice, Propstack und Flowfact, OpenImmo-Export sowie Preisliste als CSV oder Excel aus denselben Daten." },
        { title: "Modelle und Bilder inklusive", text: "3D-Modell, Fassadenrenderings und fehlende Grundrisse erstellt die Immowoo Group im Setup." },
        { title: "Auswertung ohne Cookie-Banner", text: "Aufrufe, geöffnete Wohnungen und Anfragen je Kanal, ohne IP-Speicherung." },
        { title: "Hosting in Deutschland", text: "Betrieb und Updates gehören zur Lizenz, Einbindung per iframe oder eigene Domain je Projekt." },
      ]}
      stepsTitle="Vom Erstgespräch zum laufenden Vertrieb."
      steps={[
        { title: "Demo", text: "Sie sehen Finder und Dashboard an einem Demoprojekt." },
        { title: "Unterlagen sichten", text: "Pläne, CAD, Fotos und Wohnungsliste. Danach erhalten Sie ein konkretes Angebot." },
        { title: "Modell und Bilder", text: "3D-Modell, Renderings und Grundrisse." },
        { title: "Finder einrichten", text: "Wohnungen, Texte, Exposé-Gate, Domain oder Einbettung." },
        { title: "Vertriebsstart", text: "Ihr Team pflegt Status und Preise, wir Hosting und Updates." },
      ]}
      checkTitle="Woran Sie gute Vertriebssoftware erkennen."
      checks={[
        "Der Status ist nach einer Änderung sofort überall aktuell.",
        "Anfragen nennen die Wohnungsnummer.",
        "Das Dashboard ist Teil der Demo, nicht nur die Ansicht für Interessenten.",
        "Alle Kostenposten stehen schriftlich im Angebot.",
      ]}
      links={[
        { href: "/wohnungsfinder-auswaehlen", label: "Wohnungsfinder auswählen" },
        { href: "/bautraeger-vertriebssoftware-vergleich", label: "Vertriebssoftware im Vergleich" },
        { href: "/interaktiver-wohnungsfinder", label: "Interaktiver Wohnungsfinder" },
        { href: "/branchen/bautraeger", label: "Für Bauträger" },
        { href: "/use-cases/neubauvertrieb", label: "Neubau-Vorverkauf" },
        { href: "/funktionen/integrationen", label: "Integrationen" },
        { href: "/ablauf", label: "Ablauf und Unterlagen" },
      ]}
      summary="flatplan.de bündelt den Neubauvertrieb in einem Wohnungsfinder: Status und Preise einmal im Dashboard pflegen, Anfragen mit Wohnungsnummer erhalten, Export per OpenImmo sowie CSV oder Excel. Es gibt ein einmaliges Setup und eine monatliche Lizenz nach Wohneinheiten, ab 6.500 € für ein Projekt mit 10 Wohnungen, individuell kalkuliert."
      sources={[{ href: "/preise", label: "Preise" }, { href: "/funktionen/integrationen", label: "Integrationen" }, { href: "/ablauf", label: "Ablauf und Unterlagen" }]}
      faq={[
        { q: "Was kostet die Vertriebssoftware?", a: "Es gibt ein einmaliges Setup und eine monatliche Lizenz nach Wohneinheiten, Häusern und Ansichten. Ab 6.500 € für ein Projekt mit 10 Wohnungen, der genaue Preis ist individuell und steht nach Demo und Sichtung Ihrer Unterlagen fest. Details unter Preise." },
        { q: "Brauchen wir zusätzlich ein CRM?", a: "Nein. Anfragen landen im Dashboard. Nutzen Sie onOffice, Propstack oder Flowfact, binden wir es optional an." },
        { q: "Wer pflegt Status und Preise?", a: "Ihr Team im Dashboard. Über Rollen legen Sie fest, wer was ändern darf." },
        { q: "Können wir die Preisliste exportieren?", a: "Ja, als CSV oder Excel aus denselben Daten wie der Finder. Dazu gibt es einen OpenImmo-Export." },
        { q: "Können wir den Finder auf unserer Projektseite einbinden?", a: "Ja, per iframe oder unter einer eigenen Domain je Projekt." },
      ]}
    />
  );
}
