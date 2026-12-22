import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { FeatureDetail } from "@/components/site/FeatureDetail";
import { IconChart, IconExpose, IconKey, IconLeads, IconShield, IconQr } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Fragebogen, Vorab-Link und Wochenbericht im Wohnungsfinder",
  description:
    "Fragebogen per Link an Interessenten, passwortgeschützter Vorab-Link für Entwürfe und automatischer Wochen- und Monatsbericht per Mail.",
  path: "/funktionen/fragebogen-und-berichte",
});

export default function Page() {
  return (
    <FeatureDetail
      path="/funktionen/fragebogen-und-berichte"
      crumbName="Fragebogen und Berichte"
      eyebrow="Fragebogen und Berichte"
      title="Fragebogen, Vorab-Link und Bericht per Link und Mail."
      lead="Aus einer Anfrage wird mit einem Link ein kurzer Fragebogen. Ein Entwurf geht als Vorab-Link ohne Konto an Freigeber. Und wer das Projekt betreut, bekommt den Stand der Woche per Mail."
      utm="fragebogen-berichte"
      scene="/images/expose-preisliste.webp"
      sceneAlt="Exposé und Preisliste auf einem Tisch"
      heroCards={[
        { title: "Fragebogen", text: "Per Link an die Anfrage.", icon: <IconLeads size={28} /> },
        { title: "Vorab-Link", text: "Entwurf ohne Konto teilen.", icon: <IconKey size={28} /> },
        { title: "Bericht", text: "Wochen- und Monatsbericht.", icon: <IconChart size={28} /> },
      ]}
      mainTitle="Drei Links und Berichte im Dashboard."
      mainAside="Alle drei entstehen mit wenigen Klicks im Dashboard und brauchen auf der Empfängerseite kein Konto."
      cards={[
        { icon: <IconLeads size={20} />, title: "Fragebogen an Interessenten", text: "An einer Anfrage erzeugen Sie einen Link für einen kurzen Fragebogen: Budget, Finanzierung, Einzug, Haushalt und Zimmerzahl. Er gilt 14 Tage und lässt sich widerrufen." },
        { icon: <IconChart size={20} />, title: "Antworten an der Anfrage", text: "Die Antworten stehen an der Anfrage. Sie zeigen passende Wohnungen zur Anfrage und passende Interessenten zur Wohnung." },
        { icon: <IconKey size={20} />, title: "Vorab-Link für Entwürfe", text: "Ein noch unveröffentlichtes Projekt teilen Sie mit einem Link, ohne dass die Empfänger ein Konto brauchen. Optional mit Passwort und Ablaufdatum." },
        { icon: <IconShield size={20} />, title: "Zugriff nachvollziehen", text: "Ein Zugriffslog zeigt Zeitpunkt und Ergebnis jedes Aufrufs. Der Link ist für Suchmaschinen gesperrt und lässt sich widerrufen." },
        { icon: <IconExpose size={20} />, title: "Wochenbericht per Mail", text: "Die wichtigsten Zahlen der letzten sieben Tage, auf Wunsch mit Vorverkaufsquote, an alle Bearbeiter oder eine eigene Empfängerliste." },
        { icon: <IconQr size={20} />, title: "Monatsbericht und Abmeldung", text: "Zusätzlich lässt sich ein Monatsbericht einschalten. Jede Mail enthält einen Link, mit dem sich der Empfänger vom Bericht abmeldet." },
      ]}
      limits={[
        "Der Fragebogen ist kurz und freiwillig. Er ersetzt kein Beratungsgespräch.",
        "Fragebogen-Links laufen ab, ein neuer Link ersetzt den alten.",
        "Wochen- und Monatsbericht sind je Projekt abschaltbar und standardmäßig aus. Wer den Bericht nicht möchte, meldet sich per Link ab.",
      ]}
      limitsTitle="Gut zu wissen."
      faqTitle="Fragebogen und Berichte: häufige Fragen."
      faq={[
        { q: "Was fragt der Fragebogen ab?", a: "Budget, Finanzierung, gewünschten Einzug, Haushaltsgröße, Zimmerzahl und eine Anmerkung. Der Link gilt 14 Tage." },
        { q: "Brauchen Interessenten ein Konto?", a: "Nein. Der Fragebogen öffnet sich über den Link, ohne Anmeldung." },
        { q: "Wofür ist der Vorab-Link?", a: "Um ein noch nicht veröffentlichtes Projekt an Freigeber zu schicken, etwa an den Bauherrn. Er lässt sich mit Passwort und Ablaufdatum schützen und ist für Suchmaschinen gesperrt." },
        { q: "Wer erhält den Wochenbericht?", a: "Standardmäßig alle, die das Projekt bearbeiten dürfen, oder eine eigene Empfängerliste. Jede Mail enthält einen Abmelde-Link." },
        { q: "Ist der Bericht automatisch eingeschaltet?", a: "Nein. Wochen- und Monatsbericht schalten Sie je Projekt ein." },
      ]}
      related={[
        { href: "/funktionen/lead-generierung#nachruecker", label: "Nachrückliste je Wohnung" },
        { href: "/funktionen/vertriebsstand", label: "Vertriebsstand" },
        { href: "/funktionen/pdf-expose", label: "Exposé und Preisliste" },
        { href: "/funktionen/ab-tests", label: "A/B-Tests" },
        { href: "/features", label: "Alle Funktionen" },
      ]}
      ctaTitle="Fragebogen und Berichte in der Demo ansehen."
    />
  );
}
