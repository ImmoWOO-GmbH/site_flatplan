import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { FeatureDetail } from "@/components/site/FeatureDetail";
import { IconChart, IconExpose, IconKey, IconLeads, IconShield, IconFacade } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "A/B-Test für den Einstiegstext im Wohnungsfinder",
  description:
    "Zwei Einstiegstexte gegeneinander testen: zufällige Zuteilung ohne Cookie, Erfolg ist eine Anfrage, ein Gewinner erst bei ausreichender Stichprobe.",
  path: "/funktionen/ab-tests",
});

export default function Page() {
  return (
    <FeatureDetail
      path="/funktionen/ab-tests"
      crumbName="A/B-Tests"
      eyebrow="A/B-Tests"
      title="Den Einstiegstext des Wohnungsfinders testen."
      lead="Variante A ist die Projektbeschreibung, Variante B ein zweiter Text. Jeder Besuch sieht zufällig einen von beiden. Erfolg ist eine Anfrage. Welcher Text mehr davon bringt, sehen Sie im Dashboard."
      utm="ab-tests"
      scene="/images/dashboard-vertrieb-laptop.webp"
      sceneAlt="Laptop mit Dashboard auf einem Schreibtisch"
      heroCards={[
        { title: "Zwei Texte", text: "Projektbeschreibung gegen Variante B.", icon: <IconFacade size={28} /> },
        { title: "Ohne Cookie", text: "Zuteilung nur für die Sitzung.", icon: <IconShield size={28} /> },
        { title: "Anfrage zählt", text: "Gewinner erst bei genug Besuchen.", icon: <IconChart size={28} /> },
      ]}
      mainTitle="So funktioniert der Test."
      mainAside="Der Test misst, was für den Vertrieb zählt: Anfragen, nicht nur Klicks."
      cards={[
        { icon: <IconFacade size={20} />, title: "Variante B anlegen", text: "Im Dashboard unter Links tragen Sie Name und Text der Variante B ein. Variante A bleibt die Projektbeschreibung." },
        { icon: <IconKey size={20} />, title: "Zufällige Zuteilung", text: "Jeder Besuch wird zufällig einer Variante zugeteilt, je zur Hälfte. Die Zuteilung gilt für die Sitzung, es wird kein Cookie gesetzt." },
        { icon: <IconLeads size={20} />, title: "Erfolg ist die Anfrage", text: "Gezählt werden Besuche je Variante und die daraus entstandenen Anfragen. Daraus ergibt sich die Anfragequote." },
        { icon: <IconChart size={20} />, title: "Zwischenstand", text: "Der Zwischenstand steht jederzeit im Dashboard, laufend oder beendet." },
        { icon: <IconShield size={20} />, title: "Gewinner erst bei Stichprobe", text: "Eine Variante gilt erst dann als Gewinner, wenn beide die Mindestzahl an Besuchen erreicht haben und der Unterschied statistisch deutlich ist (rund 95 %)." },
        { icon: <IconExpose size={20} />, title: "Mindestbesuche einstellbar", text: "Die Mindestzahl an Besuchen je Variante legen Sie selbst fest, Vorgabe sind 100." },
      ]}
      limits={[
        "Getestet wird der Einstiegstext. Ein Test von Titelbildern ist noch nicht möglich.",
        "Es läuft ein Test gleichzeitig. Ein neuer Test beendet den laufenden.",
        "Ohne genug Besuche nennt der Test keinen Gewinner. Bei wenigen Besuchen im Vorverkauf kann das dauern.",
        "Die Zuteilung funktioniert ohne Cookie und bleibt nur für die Sitzung bestehen.",
      ]}
      limitsTitle="Grenzen des Tests."
      faqTitle="A/B-Test: häufige Fragen."
      faq={[
        { q: "Was wird getestet?", a: "Der Einstiegstext im Wohnungsfinder. Variante A ist die Projektbeschreibung, Variante B ein zweiter Text, den Sie im Dashboard eintragen." },
        { q: "Braucht der Test einen Cookie-Banner?", a: "Die Zuteilung läuft ohne Cookie und gilt nur für die Sitzung. Ob auf Ihrer Website insgesamt ein Banner nötig ist, hängt von den übrigen Diensten dort ab. Das ist keine Rechtsberatung." },
        { q: "Woran misst der Test den Erfolg?", a: "An Anfragen. Verglichen wird, wie viele Besuche je Variante zu einer Anfrage führten." },
        { q: "Wann steht ein Gewinner fest?", a: "Erst wenn beide Varianten die Mindestzahl an Besuchen erreicht haben und der Unterschied deutlich genug ist. Vorher zeigt das Dashboard nur den Zwischenstand." },
        { q: "Kann ich auch Bilder testen?", a: "Noch nicht. Der Test bezieht sich auf den Einstiegstext." },
      ]}
      related={[
        { href: "/funktionen/lead-generierung", label: "Anfragen und Leads" },
        { href: "/blog/cookie-banner-vermeiden-messung", label: "Messung ohne Cookie-Banner" },
        { href: "/blog/lead-qualitaet-verdoppeln", label: "Lead-Qualität" },
        { href: "/features", label: "Alle Funktionen" },
      ]}
      ctaTitle="Den Dashboard-Bereich für A/B-Tests ansehen."
    />
  );
}
