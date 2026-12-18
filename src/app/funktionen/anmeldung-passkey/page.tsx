import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { FeatureDetail } from "@/components/site/FeatureDetail";
import { IconKey, IconShield, IconChart, IconLeads, IconCode, IconBuilding } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Anmeldung mit Passkey und zweitem Faktor im Wohnungsfinder",
  description:
    "Passkey statt Passwort, Zwei-Faktor-Anmeldung, Rollen, Anmelde-Protokoll und Änderungsprotokoll: wie das Dashboard des Wohnungsfinders den Zugang absichert.",
  path: "/funktionen/anmeldung-passkey",
});

export default function Page() {
  return (
    <FeatureDetail
      path="/funktionen/anmeldung-passkey"
      crumbName="Anmeldung und Passkey"
      eyebrow="Anmeldung und Sicherheit"
      title="Anmeldung mit Passkey und zweitem Faktor."
      lead="Preise, Status und Anfragen liegen im Dashboard. Wer dort arbeitet, meldet sich mit Passkey oder Passwort an, auf Wunsch mit zweitem Faktor. Rollen regeln, wer was ändern darf, und alles bleibt nachvollziehbar."
      utm="anmeldung-passkey"
      scene="/images/vertriebsteam-buero.webp"
      sceneAlt="Vertriebsteam im Büro"
      heroCards={[
        { title: "Passkey", text: "Anmelden mit dem Gerät.", icon: <IconKey size={28} /> },
        { title: "Zweiter Faktor", text: "Zusätzlich zum Passwort.", icon: <IconShield size={28} /> },
        { title: "Protokoll", text: "Anmeldungen und Änderungen.", icon: <IconChart size={28} /> },
      ]}
      mainTitle="Was den Zugang absichert."
      mainAside="Der Finder selbst ist für Interessenten offen. Abgesichert wird der Bereich, in dem Ihr Team arbeitet."
      cards={[
        { icon: <IconKey size={20} />, title: "Passkey statt Passwort", text: "Nutzer hinterlegen im Konto ein oder mehrere Geräte als Passkey und melden sich damit an. Auf dem Server liegt nur der öffentliche Schlüssel, kein Geheimnis." },
        { icon: <IconCode size={20} />, title: "Geräte verwalten", text: "Im Konto lassen sich Passkeys hinzufügen und wieder entfernen. Zu jedem Gerät stehen Name, Anlegedatum und letzte Nutzung." },
        { icon: <IconShield size={20} />, title: "Zwei-Faktor-Anmeldung", text: "Zusätzlich zum Passwort lässt sich ein zweiter Faktor aktivieren, als Einmalcode per Authenticator-App." },
        { icon: <IconBuilding size={20} />, title: "Rollen je Projekt", text: "Betrachter, Bearbeiter, Verwalter und Admin sehen und ändern unterschiedlich viel. Jede Person sieht nur ihre Projekte." },
        { icon: <IconChart size={20} />, title: "Anmelde-Protokoll", text: "Jeder Anmeldeversuch wird mit Ausgang, Zeit und Browser festgehalten, auch fehlgeschlagene." },
        { icon: <IconLeads size={20} />, title: "Änderungsprotokoll", text: "Jede Änderung an Wohnungen, Preisen und Einstellungen steht im Protokoll, auch wenn sie über MCP kam." },
      ]}
      limits={[
        "Passkeys setzen ein Gerät oder einen Browser mit Passkey-Unterstützung voraus. Das Passwort bleibt als Anmeldeweg bestehen.",
        "Der zweite Faktor ist ein Einmalcode aus einer Authenticator-App.",
        "Interessenten brauchen für den Finder kein Konto. Ihre Anfrage geht ohne Anmeldung an Ihr Team.",
      ]}
      limitsTitle="Gut zu wissen."
      faqTitle="Anmeldung und Passkey: häufige Fragen."
      faq={[
        { q: "Was ist ein Passkey?", a: "Ein Anmeldeverfahren ohne Passwort. Das Gerät beweist per Schlüsselpaar, dass es Ihr Gerät ist, etwa mit Fingerabdruck oder Gerätesperre. Auf dem Server liegt nur der öffentliche Schlüssel." },
        { q: "Muss ich meinen Passwort-Zugang aufgeben?", a: "Nein. Passkey ist ein zusätzlicher Weg im Konto. Wer ihn nicht nutzen will, meldet sich weiter mit Passwort an, auf Wunsch mit zweitem Faktor." },
        { q: "Wie ist der Zugang zusätzlich geschützt?", a: "Durch Rollen je Projekt, ein Anmelde-Protokoll und ein Änderungsprotokoll. Jede Person sieht nur die ihr zugewiesenen Projekte." },
        { q: "Wo liegen die Daten?", a: "Auf Servern in Deutschland, mit täglicher Sicherung." },
      ]}
      related={[
        { href: "/funktionen/ki-zugriff-mcp", label: "MCP-Zugriff" },
        { href: "/funktionen/integrationen", label: "Integrationen" },
        { href: "/faq", label: "Häufige Fragen" },
        { href: "/features", label: "Alle Funktionen" },
      ]}
      ctaTitle="Das Dashboard in der Demo ansehen."
    />
  );
}
