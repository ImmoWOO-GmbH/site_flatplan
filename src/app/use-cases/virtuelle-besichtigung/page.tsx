import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, PointList, Section, SplitImage } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { PraxisLinks } from "@/components/site/PraxisLinks";
import { IconBuilding, IconCalendar, IconClock, IconGlobe, IconHelp, IconOrbit, IconPlan, IconSun } from "@/components/icons";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Virtuelle Besichtigung im Neubau vor Baubeginn",
  description:
    "Wohnung besichtigen, bevor gebaut ist: 360°-Rundgang, 3D-Grundriss und Sonnenstand je Einheit, verknüpft mit Preis und Status.",
  path: "/use-cases/virtuelle-besichtigung",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "360°-Rundgang", path: "/use-cases/virtuelle-besichtigung" },
]);

const cards = [
  {
    icon: <IconBuilding size={20} />,
    title: "Aus Modell oder Fotografie",
    text: "Im Neubau aus unserem 3D-Modell, in derselben Qualität wie die Fassadenrenderings. Im Bestand aus Fotografie vor Ort.",
  },
  {
    icon: <IconOrbit size={20} />,
    title: "Verbundene Räume",
    text: "Wohnen, Küche, Bad, Loggia sind verbunden, der Weg zurück zur Etage oder zur Wohnung ist eingebaut.",
  },
  {
    icon: <IconGlobe size={20} />,
    title: "Ohne App, ohne Plugin",
    text: "Der Rundgang läuft überall, wo der Finder läuft, auch auf dem Tablet im Verkaufsbüro.",
  },
];

const compare = [
  {
    icon: <IconClock size={18} />,
    title: "Ab dem ersten Vertriebstag",
    text: "Eine Musterwohnung gibt es frühestens, wenn ein Teil des Gebäudes steht. Der Rundgang entsteht aus dem 3D-Modell und ist da, sobald die Pläne fertig sind.",
  },
  {
    icon: <IconPlan size={18} />,
    title: "Jede Wohnung, nicht eine",
    text: "Die Musterwohnung zeigt einen Grundriss. Im Finder hängen Grundriss und Panoramen an jeder Wohnungsnummer, für die Rundgänge erstellt wurden.",
  },
  {
    icon: <IconGlobe size={18} />,
    title: "Ohne Anreise",
    text: "Interessenten besichtigen im Browser, wann sie wollen, auch Kapitalanleger, die nicht vor Ort wohnen. Termine vor Ort bleiben für die Ernsthaften.",
  },
];

const faq: FaqItem[] = [
  {
    q: "Kann man eine Neubauwohnung ohne Besichtigung kaufen?",
    a: "Im Vorverkauf ist das üblich, weil die Wohnung noch nicht gebaut ist. Grundlage sind Pläne, Baubeschreibung und Kaufvertrag. Rundgang und 3D-Grundriss helfen, sich die Räume vorzustellen, ersetzen aber nicht die Prüfung der Vertragsunterlagen.",
  },
  {
    q: "Ist der Rundgang verbindlich?",
    a: "Nein. Der Rundgang ist eine Visualisierung, keine Baubeschreibung und keine Zusage zu Ausstattung, Materialien oder Möblierung. Maßgeblich sind Baubeschreibung und Kaufvertrag.",
  },
  {
    q: "Woraus entsteht der Rundgang im Neubau?",
    a: "Aus dem 3D-Modell, das die Immowoo Group aus Ihren Plänen erstellt. Im Bestand sind Panoramen aus Fotografie vor Ort möglich.",
  },
  {
    q: "Braucht der Interessent eine App?",
    a: "Nein. Der Rundgang läuft im Browser auf Smartphone, Tablet und Rechner, eingebettet in den Wohnungsfinder.",
  },
  {
    q: "Ersetzt der Rundgang die Musterwohnung ganz?",
    a: "Solange es keine Musterwohnung gibt, ist der Rundgang die Besichtigung. Ob Sie später eine bauen, ist Ihre Entscheidung. Der Rundgang ergänzt sie dann für alle, die nicht vor Ort sind.",
  },
  {
    q: "Was passiert, wenn sich die Planung ändert?",
    a: "Betroffene Renderings und Panoramen werden neu erstellt. Das berechnen wir gesondert, Software und Betrieb sind in der Lizenz enthalten.",
  },
  {
    q: "Können Interessenten sehen, wie viel Sonne die Wohnung bekommt?",
    a: "Ja, mit der Sonnenstand-Simulation. Sie zeigt den Verlauf von Licht und Schatten auf dem Modell nach Tages- und Jahreszeit.",
  },
];

export default function RundgangPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faq)]} />
      <StageHero
        id="rundgang-title"
        crumbs={t.visible}
        eyebrow="360°-Rundgang"
        title="Virtuelle Besichtigung im Neubau: ansehen, bevor gebaut ist."
        lead={
          <p>
            Wer auf der Fassade eine Wohnung wählt, geht weiter in die Räume. Die Panoramen hängen an der Wohnungsnummer und sind kein Video, das irgendwo im Netz liegt.
          </p>
        }
        actions={<ButtonLink href="/demo">Demo anfragen</ButtonLink>}
        scene="/images/rundgang-tablet-wohnung.webp"
        sceneAlt="Tablet mit 360°-Rundgang durch eine Neubauwohnung"
        cards={[
          { title: "Fassade", text: "Wohnung wählen.", icon: <IconBuilding size={28} /> },
          { title: "Rundgang", text: "Raum für Raum umsehen.", icon: <IconOrbit size={28} /> },
          { title: "Termin", text: "Besichtigung direkt buchen.", icon: <IconCalendar size={28} /> },
        ]}
      />

      <Section labelledBy="panorama-title">
        <PanelHead
          id="panorama-title"
          eyebrow="360-Grad-Rundgang"
          title="Raum für Raum, dieselbe Wohnungsnummer."
          aside={<p>Solange es keine Musterwohnung gibt, ist der Rundgang die Besichtigung. Danach ergänzt er sie.</p>}
        />
        <div className="panel-body grid grid-3">
          {cards.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="muster-title">
        <div className="split">
          <div>
            <p className="eyebrow">Musterwohnung-Alternative</p>
            <h2 id="muster-title" className="type-section">
              Besichtigen ohne Musterwohnung.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Eine Musterwohnung muss gebaut, eingerichtet, betreut und irgendwann verkauft werden. Sie kommt spät und zeigt nur einen Grundriss.
            </p>
            <p className="text-body" style={{ marginTop: "1rem", lineHeight: 1.7 }}>
              Die virtuelle Besichtigung zeigt dagegen von Anfang an jede Wohnung, für die ein Rundgang erstellt wurde. Den Vergleich mit Kosten und Zeitpunkt lesen Sie unter{" "}
              <Link href="/blog/virtuelle-musterwohnung" className="inline-link">
                Virtuelle Musterwohnung oder gebaute
              </Link>
              , den Ablauf unter{" "}
              <Link href="/blog/virtueller-rundgang-neubau" className="inline-link">
                Virtueller Rundgang vor Fertigstellung
              </Link>
              . Die Wege für fertige und geplante Wohnungen Schritt für Schritt:{" "}
              <Link href="/blog/virtuelle-wohnungsbesichtigung-erstellen" className="inline-link">
                Virtuelle Wohnungsbesichtigung erstellen
              </Link>
              .
            </p>
          </div>
          <PointList items={compare} />
        </div>
      </Section>

      <SplitImage
        id="grundriss-title"
        eyebrow="3D-Grundriss"
        title="Erst der Überblick, dann der Raum."
        image="/images/neubau-wohnen.webp"
        imageAlt="Heller Wohnraum mit bodentiefen Fenstern zur Loggia"
      >
        <p>
          Der Rundgang wirkt am besten zusammen mit dem Grundriss. Interessenten sehen zuerst, wie die Räume zueinander liegen, und gehen dann hinein. So bleibt die
          Orientierung erhalten, auch bei größeren Wohnungen.
        </p>
        <CheckList items={["3D-Grundriss je Wohnung", "Panoramen je Raum, verbunden", "Zurück zu Etage und Fassade mit einem Klick"]} />
        <p>
          Mehr zu den Grundrissen unter{" "}
          <Link href="/funktionen/3d-grundrisse" className="inline-link">
            3D-Grundrisse
          </Link>
          .
        </p>
      </SplitImage>

      <SplitImage
        id="sonne-title"
        tone="page"
        eyebrow="Sonnenstand"
        title="Wie viel Licht fällt auf die Loggia?"
        image="/images/sonnenstand-loggia.webp"
        imageAlt="Loggia eines Neubaus im Licht der Nachmittagssonne"
        reverse
      >
        <p>
          Eine Frage, die kein Grundriss beantwortet: Wann scheint die Sonne auf Balkon und Wohnzimmer? Die Sonnenstand-Simulation zeigt Licht und Schatten auf dem Modell nach
          Tages- und Jahreszeit.
        </p>
        <p>
          Details unter{" "}
          <Link href="/funktionen/sonnenstand" className="inline-link">
            Sonnenstand-Simulation
          </Link>{" "}
          und im Artikel{" "}
          <Link href="/blog/sonnenstand-simulation-wohnung" className="inline-link">
            Sonnenstand und Schattenwurf
          </Link>
          .
        </p>
      </SplitImage>

      <Section labelledBy="grenzen-title">
        <PanelHead id="grenzen-title" eyebrow="Grenzen" title="Was eine Visualisierung nicht ist." />
        <div className="panel-body grid grid-3">
          <IconCard
            icon={<IconHelp size={20} />}
            title="Keine Baubeschreibung"
            text="Rundgang und Renderings zeigen eine mögliche Gestaltung. Welche Ausstattung geschuldet ist, steht in Baubeschreibung und Kaufvertrag."
          />
          <IconCard
            icon={<IconPlan size={20} />}
            title="Keine Zusage zur Möblierung"
            text="Möbel, Deko und Bepflanzung dienen der Vorstellung. Ein Hinweis in den Texten des Finders macht das für Interessenten klar."
          />
          <IconCard icon={<IconSun size={20} />} title="Simulation, kein Gutachten">
            <p>
              Der Sonnenstand zeigt den Verlauf auf dem Modell. Wie Sie Unterlagen verständlich machen, steht unter{" "}
              <Link href="/blog/baubeschreibung-verstaendlich" className="inline-link">
                Baubeschreibung verständlich machen
              </Link>
              .
            </p>
          </IconCard>
        </div>
      </Section>

      <SplitImage
        id="termine-title"
        tone="page"
        eyebrow="Termine"
        title="Vom Rundgang zur echten Besichtigung."
        image="/images/neubau-kueche.webp"
        imageAlt="Neubauküche mit Zugang zur Loggia"
        reverse
      >
        <p>Interessenten buchen Termine direkt in der Wohnungsansicht. Sie legen Kapazitäten fest, die Bestätigung kommt mit Kalenderdatei.</p>
        <CheckList items={["Weniger Telefonate zur Terminabstimmung", "Kalenderdatei für Interessenten", "Termine im Dashboard je Wohnung"]} />
        <p>
          Mehr zur Organisation im Artikel{" "}
          <Link href="/blog/besichtigung-digital-organisieren" className="inline-link">
            Besichtigungen digital organisieren
          </Link>
          .
        </p>
      </SplitImage>

      <Section labelledBy="faq-title">
        <PanelHead
          id="faq-title"
          eyebrow="Häufige Fragen"
          title="Fragen zur virtuellen Besichtigung."
          aside={
            <ButtonLink href="/use-cases/neubauvertrieb" variant="text">
              Ablauf im Vorverkauf
            </ButtonLink>
          }
        />
        <div className="panel-body">
          <Faq items={faq} />
        </div>
      </Section>

      <PraxisLinks page="/use-cases/virtuelle-besichtigung" />

      <PassendDazu path="/use-cases/virtuelle-besichtigung" />
      <CtaSection />
    </main>
  );
}
