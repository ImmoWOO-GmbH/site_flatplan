import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { KaufPage } from "@/components/site/KaufPage";

export const metadata: Metadata = pageMetadata({
  title: "Verfügbarkeitsliste Neubau online statt Excel und PDF",
  description:
    "Wohnungsliste und Preisliste für den Neubau online: Status frei, reserviert, verkauft live, mit Export als CSV oder Excel. Ablauf und Demo anfragen.",
  path: "/verfuegbarkeitsliste-neubau-online",
});

export default function Page() {
  return (
    <KaufPage
      name="Verfügbarkeitsliste online"
      path="/verfuegbarkeitsliste-neubau-online"
      title="Verfügbarkeitsliste für den Neubau online statt Excel und PDF."
      lead="Die PDF-Preisliste ist ein Stand von gestern. Im Wohnungsfinder pflegen Sie den Status einmal, und Interessenten, Büro und Partner sehen denselben Stand."
      offerTitle="Was die Online-Liste leistet."
      offer={[
        { title: "Status frei, reserviert, verkauft", text: "Gilt gleichzeitig für Fassade, Etagenplan, Exposé und QR-Seite." },
        { title: "Preisliste bei Bedarf", text: "Als CSV oder Excel exportieren Sie sie aus denselben Daten, falls ein Partner sie braucht." },
        { title: "Änderungsprotokoll", text: "Rollen im Dashboard und ein Protokoll zeigen, wer einen Status gesetzt hat." },
        { title: "Keine Doppelvergabe", text: "Nur ein Status je Wohnung statt mehrerer Listen bei Bauträger, Büro und Partnern." },
        { title: "Exposé mit aktuellem Stand", text: "Das Exposé je Wohnung zeigt Preis und Status von heute und geht erst nach Double-Opt-in raus." },
        { title: "Nachrücker", text: "Suchagent und Preis-Alarm informieren, wenn eine vergebene Wohnung wieder frei wird." },
      ]}
      stepsTitle="So kommt die Liste online."
      steps={[
        { title: "Wohnungsliste übergeben", text: "Flächen, Zimmer, Preise und Status aus Ihrer Excel." },
        { title: "Grafik und Grundrisse", text: "Modell, Fassadenrendering und Grundrisse aus Ihren Plänen." },
        { title: "Finder einrichten", text: "Wohnungen auf der Fassade, Etagen und Texte." },
        { title: "Freischalten", text: "Auf Ihrer Projektseite per iframe oder unter eigener Domain." },
        { title: "Laufender Betrieb", text: "Ihr Team ändert Status und Preise im Dashboard." },
      ]}
      checkTitle="Wann sich der Umstieg lohnt."
      checks={[
        "Mehrere Listen laufen parallel und stimmen nicht überein.",
        "Interessenten fragen nach bereits vergebenen Wohnungen.",
        "Vertriebspartner brauchen Zugriff auf den aktuellen Stand.",
        "Anfragen sollen die Wohnungsnummer enthalten.",
      ]}
      links={[
        { href: "/blog/pdf-preisliste-ersetzen", label: "PDF-Preisliste ersetzen" },
        { href: "/vorlagen/preisliste-neubau", label: "Preisliste Neubau als Excel-Vorlage" },
        { href: "/funktionen/live-status", label: "Live-Status" },
        { href: "/use-cases/neubauvertrieb", label: "Neubau-Vorverkauf" },
        { href: "/vertriebssoftware-bautraeger", label: "Vertriebssoftware für Bauträger" },
      ]}
      summary="Statt einer PDF- oder Excel-Liste pflegen Sie Status frei, reserviert und verkauft einmal im Dashboard, und Fassade, Etagenplan, Exposé und QR-Seite zeigen sofort denselben Stand. Eine Preisliste als CSV oder Excel exportieren Sie bei Bedarf aus denselben Daten."
      sources={[{ href: "/preise", label: "Preise" }, { href: "/funktionen/live-status", label: "Live-Status" }, { href: "/blog/pdf-preisliste-ersetzen", label: "PDF-Preisliste ersetzen" }]}
      faq={[
        { q: "Ersetzt der Finder die Excel-Liste ganz?", a: "Der Status wird im Dashboard gepflegt. Eine Preisliste als CSV oder Excel exportieren Sie bei Bedarf aus denselben Daten." },
        { q: "Wer darf den Status ändern?", a: "Das legen Sie über Rollen im Dashboard fest. Jede Änderung wird protokolliert." },
        { q: "Was kostet es?", a: "Setup einmalig, Lizenz monatlich nach Wohneinheiten, Häusern und Ansichten. Ab 6.500 € für ein Projekt mit 10 Wohnungen, der genaue Preis ist individuell, siehe Preise." },
        { q: "Ersetzt der Status eine Reservierungsvereinbarung?", a: "Nein. Der Status zeigt die Reservierung an. Die Vereinbarung schließen Sie wie bisher, die Gestaltung klären Sie mit Rechtsberatung oder Notar." },
      ]}
    />
  );
}
