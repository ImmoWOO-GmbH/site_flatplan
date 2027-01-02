import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { CheckList, PageHead, Section } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { PassendDazu } from "@/components/site/PassendDazu";
import { SonnenRechner } from "@/components/site/SonnenRechner";
import { RICHTUNGEN, besonnung, dauer } from "@/lib/sonne";

const path = "/sonnenstunden-rechner";
const JAHR = 2027;

export const metadata: Metadata = pageMetadata({
  title: "Sonnenstunden berechnen: Rechner für Balkon und Fenster",
  description:
    "Ort, Ausrichtung und Datum wählen: Der Rechner zeigt, von wann bis wann die Sonne auf Balkon oder Fenster scheint, für jeden Monat des Jahres. Kostenlos, ohne Anmeldung.",
  path,
});

const t = trail([
  { name: "Rechner und Vorlagen", path: "/werkzeuge" },
  { name: "Sonnenstunden-Rechner", path },
]);

const faq: FaqItem[] = [
  { q: "Wie berechnet man die Sonnenstunden auf einem Balkon?", a: "Aus dem Sonnenstand über den Tag: Die Sonne trifft eine Fassade, solange sie über dem Horizont steht und weniger als 90 Grad seitlich von der Richtung abweicht, in die die Fassade zeigt. Der Rechner prüft das für jede Minute des Tages und summiert." },
  { q: "Welche Ausrichtung hat die meiste Sonne?", a: "Im Winter und zur Tagundnachtgleiche die Südseite. Im Hochsommer liegen Südost und Südwest knapp vor der Südseite, weil die Sonne weit im Nordosten aufgeht und im Nordwesten untergeht; auch Ost- und Westseiten kommen dann auf rund acht Stunden. Die Tabelle auf dieser Seite zeigt die Werte für Frankfurt am Main." },
  { q: "Bekommt ein Nordbalkon Sonne?", a: "Im Sommerhalbjahr ja, früh am Morgen und spät am Abend, weil die Sonne dann nördlich von Ost und West steht. Von der Tagundnachtgleiche im Herbst bis zu der im Frühjahr bleibt eine reine Nordseite ohne direkte Sonne." },
  { q: "Was bedeutet der verbaute Horizont?", a: "Der Winkel, unter dem Nachbarhäuser, Bäume oder ein Hang den Himmel verdecken. Steht die Sonne tiefer, kommt sie nicht an. Der Rechner nimmt den Winkel pauschal für alle Richtungen an. Eine genaue Aussage je Wohnung braucht ein 3D-Modell der Umgebung." },
  { q: "Wie genau ist das Ergebnis?", a: "Der Sonnenstand ist auf Bruchteile eines Grads genau, die Zeiten auf etwa eine Minute. Nicht berücksichtigt sind Wetter, die Brüstung, der Balkon darüber, Seitenwände einer Loggia und die tatsächliche Nachbarbebauung." },
  { q: "Welche Zeit zeigt der Rechner?", a: "Die Uhrzeit in Deutschland, Österreich und der Schweiz, im Sommer also Sommerzeit." },
  { q: "Gibt es eine Norm für die Besonnung von Wohnungen?", a: "Die DIN EN 17037 (Tageslicht in Gebäuden) empfiehlt eine Mindestbesonnung für mindestens einen Wohnraum je Wohnung und stuft die Dauer in gering (1,5 Stunden), mittel (3 Stunden) und hoch (4 Stunden) ein. Den Nachweis führt ein Fachplaner mit Simulation, nicht dieser Rechner." },
];

const ORT = { name: "Frankfurt am Main", lat: 50.11, lon: 8.682 };
const STICHTAGE: [string, number, number][] = [
  ["21. Dezember", 12, 21],
  ["20. März", 3, 20],
  ["21. Juni", 6, 21],
];

export default function Page() {
  return (
    <main>
      <JsonLd
        data={[
          t.schema,
          faqSchema(faq),
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Sonnenstunden-Rechner für Balkon und Fenster",
            url: `https://flatplan.de${path}`,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Browser",
            inLanguage: "de",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
            publisher: { "@type": "Organization", name: "flatplan", url: "https://flatplan.de" },
          },
        ]}
      />
      <PageHead
        crumbs={t.visible}
        title="Sonnenstunden für Balkon und Fenster berechnen."
        lead="Wann scheint die Sonne auf den Balkon, und wie lange? Ort, Ausrichtung und Datum genügen. Das Ergebnis gilt für freie Sicht; ein verbauter Horizont lässt sich als Winkel angeben."
      />

      <Section tone="soft" labelledBy="rechner-title">
        <h2 id="rechner-title" className="type-section" style={{ marginBottom: "1.5rem" }}>
          Ihre Angaben.
        </h2>
        <SonnenRechner jahr={JAHR} />
      </Section>

      <Section labelledBy="tabelle-title">
        <h2 id="tabelle-title" className="type-section">
          Direkte Sonne nach Ausrichtung.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>
            Die Tabelle zeigt, wie lange die Sonne an drei Tagen des Jahres {JAHR} höchstens auf eine Fassade in {ORT.name} scheint: bei freier Sicht und wolkenlosem Himmel. Im
            Norden Deutschlands sind die Sommertage länger und die Wintertage kürzer, im Süden ist es umgekehrt.
          </p>
        </div>
        <div className="pb-table tool-table" style={{ maxWidth: "46rem" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Ausrichtung</th>
                {STICHTAGE.map(([name]) => (
                  <th scope="col" key={name}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RICHTUNGEN.map((r) => (
                <tr key={r.grad}>
                  <th scope="row">{r.name}</th>
                  {STICHTAGE.map(([name, m, d]) => (
                    <td className="num" key={name}>
                      {dauer(besonnung(JAHR, m, d, ORT.lat, ORT.lon, r.grad, 0).minuten)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="kauf-stand">Eigene Berechnung aus dem Sonnenstand (Näherungsformeln des Astronomical Almanac), Minutenraster, ohne Verschattung.</p>
      </Section>

      <Section tone="page" labelledBy="grenzen-title">
        <h2 id="grenzen-title" className="type-section">
          Was die Rechnung nicht weiß.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <CheckList
            items={[
              "Nachbarhäuser und Bäume: Der Horizontwinkel gilt pauschal für alle Richtungen, nicht für einzelne Gebäude.",
              "Die eigene Architektur: Balkon darüber, Brüstung, Seitenwände einer Loggia und Rücksprünge der Fassade.",
              "Das Stockwerk: Im vierten Obergeschoss ist der Horizont freier als im Erdgeschoss.",
              "Das Wetter: Gerechnet wird der mögliche Sonnenschein, nicht der tatsächliche.",
            ]}
          />
          <p>
            Für eine Kaufentscheidung im Neubau reicht das als erste Einordnung. Was Käufer dazu fragen und wie Bauträger es beantworten, steht im Beitrag zur{" "}
            <Link href="/blog/sonnenstand-simulation-wohnung" className="inline-link">Besonnung von Neubauwohnungen</Link>. Weitere Werkzeuge:{" "}
            <Link href="/werkzeuge" className="inline-link">Rechner und Vorlagen</Link>.
          </p>
        </div>
      </Section>

      <Section labelledBy="modell-title">
        <h2 id="modell-title" className="type-section" style={{ marginBottom: "1.25rem" }}>
          Mit Gebäudemodell: Schatten je Wohnung.
        </h2>
        <div className="stack text-body" style={{ maxWidth: "46rem" }}>
          <p>
            Im Wohnungsfinder von flatplan stellen Interessenten Tageszeit und Jahreszeit am Modell des Bauvorhabens ein und sehen Licht und Schatten auf Fassade, Balkonen und
            Nachbarhäusern. Das beantwortet, was dieser Rechner offen lässt: die Verschattung der einzelnen Wohnung.
          </p>
          <p>
            <Link href="/funktionen/sonnenstand" className="inline-link">Sonnenstand-Simulation für Neubauprojekte ansehen</Link>
          </p>
        </div>
      </Section>

      <Section tone="page" labelledBy="faq-title">
        <h2 id="faq-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Fragen zu Sonnenstunden und Ausrichtung.
        </h2>
        <Faq items={faq} />
      </Section>

      <PassendDazu path="/sonnenstunden-rechner" />
      <CtaSection />
    </main>
  );
}
