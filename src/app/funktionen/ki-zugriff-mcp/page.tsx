import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { FeatureDetail } from "@/components/site/FeatureDetail";
import { IconChart, IconCode, IconKey, IconLeads, IconShield, IconExpose } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "MCP-Zugriff: flatplan aus Claude und ChatGPT bedienen",
  description:
    "Der Wohnungsfinder als MCP-Server: Projekte, Wohnungen und Anfragen aus Claude oder ChatGPT lesen und bearbeiten, mit Anmeldung, Rollen, Protokoll und Bestätigung vor kritischen Aktionen.",
  path: "/funktionen/ki-zugriff-mcp",
});

export default function Page() {
  return (
    <FeatureDetail
      path="/funktionen/ki-zugriff-mcp"
      crumbName="MCP-Zugriff"
      eyebrow="MCP-Zugriff"
      title="flatplan aus Claude und ChatGPT bedienen."
      lead="Der Wohnungsfinder ist ein Remote-MCP-Server. Ihr Team verbindet Claude oder ChatGPT mit dem eigenen Konto und liest oder pflegt Projekte, Wohnungen und Anfragen im Gespräch. Es gelten dieselben Rollen und dieselbe Protokollierung wie im Dashboard."
      utm="mcp-zugriff"
      scene="/images/dashboard-vertrieb-laptop.webp"
      sceneAlt="Laptop mit Dashboard auf einem Schreibtisch"
      heroCards={[
        { title: "Lesen", text: "Wohnungen, Anfragen, Statistik.", icon: <IconChart size={28} /> },
        { title: "Pflegen", text: "Status, Preise, Notizen, Aufgaben.", icon: <IconLeads size={28} /> },
        { title: "Abgesichert", text: "Anmeldung, Rollen, Bestätigung.", icon: <IconShield size={28} /> },
      ]}
      mainTitle="Was über MCP möglich ist."
      mainAside="Der Server läuft in derselben Anwendung wie das Dashboard. Es gibt keine Parallelwelt mit eigenen Daten."
      cards={[
        { icon: <IconChart size={20} />, title: "Lesen und auswerten", text: "Wohnungen, Anfragen, Termine, Aufgaben, Statistik, Preisliste als CSV und Änderungsprotokoll sind abfragbar." },
        { icon: <IconLeads size={20} />, title: "Wohnungen und Anfragen pflegen", text: "Status und Preise ändern, Wohnungen anlegen oder archivieren, Anfragen bearbeiten, Notizen und Aufgaben anlegen." },
        { icon: <IconCode size={20} />, title: "Struktur und 3D-Bereiche", text: "Häuser, Etagen, Bereiche, Ansichten, Frames, Grundrisse und Polygone lassen sich anlegen und bearbeiten." },
        { icon: <IconExpose size={20} />, title: "Projektpaket importieren", text: "Ein Projekt kann als Paket hochgeladen und importiert werden. Der Import läuft als Job, dessen Fortschritt abfragbar ist." },
        { icon: <IconKey size={20} />, title: "Anmeldung mit Ihrem Konto", text: "Verbunden wird per OAuth 2.1 mit PKCE. Jede Person meldet sich mit dem eigenen Konto an und stimmt zu. Verbindungen lassen sich im Konto widerrufen." },
        { icon: <IconShield size={20} />, title: "Rollen und Protokoll", text: "Ein Zugriff ist nie weitergehender als die Rolle im Projekt. Das Änderungsprotokoll vermerkt, dass die Änderung über MCP von einem bestimmten Client kam." },
      ]}
      stepsTitle="Verbinden in drei Schritten."
      steps={[
        { title: "Connector hinzufügen", text: "In Claude oder ChatGPT den MCP-Endpunkt Ihrer flatplan-Installation als Connector eintragen." },
        { title: "Anmelden und zustimmen", text: "Mit dem eigenen flatplan-Konto anmelden und den Zugriff bestätigen." },
        { title: "Projekt wählen", text: "Jede Sitzung beginnt ohne Projekt. Erst nach der Auswahl arbeiten die Werkzeuge in genau diesem Projekt." },
      ]}
      split={{
        title: "Sicherheit eingebaut.",
        image: "/images/vertriebsteam-buero.webp",
        imageAlt: "Vertriebsteam im Büro",
        text: "KI-Zugriff soll Arbeit abnehmen und nichts im Verborgenen ändern. Deshalb gelten feste Regeln.",
        items: [
          "Kritische Aktionen wie Löschen, Massenpreisänderung oder Veröffentlichen laufen zweistufig: erst Zusammenfassung und Code, dann Ausführung",
          "Ist im Projekt die Vier-Augen-Freigabe aktiv, entsteht statt der Ausführung eine Freigabeanfrage",
          "Lesender und schreibender Zugriff sind getrennte Berechtigungen",
          "Aufrufe sind begrenzt, schreibende noch enger",
          "Mails an Interessenten verschickt der MCP-Server nicht",
        ],
      }}
      limits={[
        "Zugriff haben nur Nutzer mit Konto und Rolle im jeweiligen Projekt.",
        "Ein neues Projekt anlegen kann nur die Plattformrolle Admin.",
        "Der MCP-Server versendet keine Mails an Interessenten.",
        "Was ein Assistent daraus macht, bleibt Ihre Verantwortung. Kritische Änderungen bestätigen Sie ausdrücklich.",
      ]}
      faqTitle="MCP-Zugriff: häufige Fragen."
      faq={[
        { q: "Was ist MCP?", a: "Das Model Context Protocol ist ein offener Standard, über den KI-Assistenten wie Claude oder ChatGPT Werkzeuge und Daten einer Anwendung nutzen. flatplan stellt dafür einen MCP-Server bereit." },
        { q: "Welche Assistenten funktionieren?", a: "Gedacht ist der Zugriff für Claude und ChatGPT über einen eigenen Connector. Verbunden wird per OAuth mit dem Konto der jeweiligen Person." },
        { q: "Kann der Assistent mehr als ich selbst?", a: "Nein. Der Zugriff folgt Ihrer Rolle im Projekt und kann sie nur einschränken, nie erweitern." },
        { q: "Kann der Assistent etwas Unwiderrufliches tun?", a: "Löschen, Massenpreisänderungen und Veröffentlichen verlangen eine zweite Bestätigung mit Code. Reversible Änderungen wie Bearbeiten, Papierkorb und Statuswechsel laufen direkt und stehen im Änderungsprotokoll." },
        { q: "Werden Mails an Interessenten verschickt?", a: "Nein. Mails an Interessenten bietet der MCP-Server bewusst nicht an." },
        { q: "Wie hängt das mit KI im Vertrieb zusammen?", a: "Nüchterne Einordnung, Chancen und Grenzen stehen im Beitrag zu KI im Immobilienvertrieb." },
      ]}
      related={[
        { href: "/blog/ki-immobilienvertrieb-mcp", label: "KI im Immobilienvertrieb und MCP" },
        { href: "/funktionen/anmeldung-passkey", label: "Anmeldung und Sicherheit" },
        { href: "/funktionen/integrationen", label: "Integrationen" },
        { href: "/features", label: "Alle Funktionen" },
      ]}
      ctaTitle="MCP-Zugriff an Ihrem Projekt ansehen."
    />
  );
}
