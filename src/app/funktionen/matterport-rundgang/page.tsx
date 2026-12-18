import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { FeatureDetail } from "@/components/site/FeatureDetail";
import { IconBuilding, IconCode, IconFacade, IconKey, IconLeads, IconShield } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Matterport-3D-Rundgang je Wohnung im Wohnungsfinder",
  description:
    "Ein Matterport-Rundgang je Wohnung: Link oder Modell-ID eintragen, der Wohnung zuordnen, im Finder erscheint der Knopf 3D-Rundgang. Mit Deep-Link auf die einzelne Wohnung.",
  path: "/funktionen/matterport-rundgang",
});

export default function Page() {
  return (
    <FeatureDetail
      path="/funktionen/matterport-rundgang"
      crumbName="Matterport-Rundgang"
      eyebrow="Matterport-Rundgang"
      title="Der Matterport-3D-Rundgang an jeder Wohnung."
      lead="Liegt für eine Wohnung ein Matterport-Rundgang vor, hängen Sie ihn im Dashboard an die Einheit. Im Wohnungsfinder öffnet ihn ein Knopf, direkt an der Wohnung."
      utm="matterport-rundgang"
      scene="/images/rundgang-tablet-wohnung.webp"
      sceneAlt="Tablet mit dem Rundgang durch eine Wohnung"
      heroCards={[
        { title: "Je Wohnung", text: "Ein Rundgang pro Einheit.", icon: <IconBuilding size={28} /> },
        { title: "Ein Knopf", text: "3D-Rundgang im Finder.", icon: <IconFacade size={28} /> },
        { title: "Direkter Link", text: "Auf die einzelne Wohnung.", icon: <IconCode size={28} /> },
      ]}
      mainTitle="Was die Anbindung leistet."
      mainAside="Der Rundgang bleibt bei Matterport, der Finder zeigt ihn an der richtigen Wohnung."
      cards={[
        { icon: <IconCode size={20} />, title: "Link oder Modell-ID", text: "Im Dashboard unter Externe Ressourcen legen Sie den Typ Matterport 3D-Rundgang an. Sie fügen den Link oder die elfstellige Modell-ID ein." },
        { icon: <IconFacade size={20} />, title: "Optionen und Vorschau", text: "Im selben Dialog stellen Sie Optionen wie Start-Standpunkt, Play-Knopf und Titel ein und sehen die Vorschau, bevor Sie speichern." },
        { icon: <IconBuilding size={20} />, title: "Zuordnung je Wohnung", text: "In der Wohnungsbearbeitung wählen Sie den Rundgang der Einheit aus. Wohnungen ohne Rundgang zeigen keinen Knopf." },
        { icon: <IconLeads size={20} />, title: "Knopf im Finder", text: "Interessenten öffnen den Rundgang mit dem Knopf 3D-Rundgang, ohne die Wohnung im Finder zu verlassen." },
        { icon: <IconCode size={20} />, title: "Link auf die Wohnung", text: "Ein Deep-Link öffnet die Wohnung und ihren Rundgang direkt, zum Beispiel in einer Mail oder auf einem QR-Code." },
        { icon: <IconShield size={20} />, title: "Erst nach Einwilligung", text: "Der Matterport-Inhalt wird erst geladen, nachdem der Besucher eingewilligt hat." },
      ]}
      stepsTitle="Vom Rundgang zur Wohnung."
      steps={[
        { title: "Rundgang bei Matterport", text: "Der Rundgang liegt in Ihrem Matterport-Konto vor." },
        { title: "Ressource anlegen", text: "Link oder Modell-ID im Dashboard eintragen, Optionen setzen, Vorschau prüfen." },
        { title: "Wohnung zuordnen", text: "In der Wohnungsbearbeitung den Rundgang der Einheit wählen." },
        { title: "Domain freigeben", text: "Bei Matterport die Domain des Finders freigeben, sonst bleibt der Rundgang leer." },
        { title: "Im Finder ansehen", text: "Der Knopf 3D-Rundgang erscheint an der Wohnung." },
      ]}
      split={{
        title: "Neben Fassade, Grundriss und 360°.",
        image: "/images/grundriss-plaene-tisch.webp",
        imageAlt: "Grundrisspläne auf einem Tisch",
        text: "Der Matterport-Rundgang ergänzt, was der Finder ohnehin zeigt. Alle Ebenen greifen auf dieselben Wohnungsdaten zu.",
        items: [
          "Fassade und Etagenplan zeigen, wo die Wohnung liegt",
          "Grundriss und 3D-Grundriss zeigen den Zuschnitt",
          "Der Matterport-Rundgang zeigt die Wohnung zum Durchgehen",
        ],
        reverse: true,
      }}
      limits={[
        "Den Matterport-Rundgang selbst erstellen Sie bei Matterport. Der Finder bettet ihn ein und zeigt ihn nicht ohne Ihren Rundgang an.",
        "Die Domain des Finders muss bei Matterport freigegeben sein. Ohne Freigabe bleibt der Rundgang leer.",
        "Pro Wohnung gibt es einen Rundgang.",
        "Rundgänge aus dem 3D-Modell oder aus Fotografie ohne Matterport laufen als eigene 360°-Rundgänge im Finder.",
      ]}
      faqTitle="Matterport-Rundgang: häufige Fragen."
      faq={[
        { q: "Erstellt flatplan den Matterport-Rundgang?", a: "Nein. Den Rundgang erstellen Sie bei Matterport. flatplan bindet ihn ein und ordnet ihn der Wohnung zu. Wenn Sie keinen Matterport-Rundgang haben, zeigt der Finder die 360°-Rundgänge aus dem 3D-Modell oder aus Fotografie." },
        { q: "Was brauche ich für die Einbindung?", a: "Den Link zum Rundgang oder seine Modell-ID und die Freigabe der Finder-Domain in Ihrem Matterport-Konto. Mehr braucht es im Dashboard nicht." },
        { q: "Wie öffnet ein Interessent den Rundgang?", a: "Über den Knopf 3D-Rundgang an der Wohnung im Finder. Der Rundgang lädt, nachdem der Besucher eingewilligt hat." },
        { q: "Kann ich direkt auf den Rundgang einer Wohnung verlinken?", a: "Ja. Ein Deep-Link öffnet die Wohnung samt Rundgang, etwa für Mail, Anzeige oder QR-Code." },
        { q: "Kann jede Wohnung einen eigenen Rundgang haben?", a: "Ja, je Wohnung wird ein Rundgang zugeordnet. Wohnungen ohne Rundgang zeigen den Knopf nicht." },
      ]}
      related={[
        { href: "/funktionen/3d-grundrisse", label: "3D-Grundrisse und Rundgänge" },
        { href: "/use-cases/virtuelle-besichtigung", label: "Virtuelle Besichtigung" },
        { href: "/funktionen/living-configurator", label: "Living Configurator" },
        { href: "/features", label: "Alle Funktionen" },
      ]}
      ctaTitle="Den Rundgang an Ihrer Wohnung ansehen."
    />
  );
}
