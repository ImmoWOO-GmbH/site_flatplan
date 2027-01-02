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
import { MabvRechner } from "@/components/site/MabvRechner";
import { BAUSTEINE } from "@/lib/mabv";

const path = "/mabv-ratenplan-rechner";

export const metadata: Metadata = pageMetadata({
  title: "MaBV-Ratenplan-Rechner: Raten nach § 3 MaBV berechnen",
  description:
    "Kaufpreis eingeben, Bautenstände zu bis zu sieben Raten bündeln: Der Rechner zeigt jede Rate nach § 3 Abs. 2 MaBV in Euro und Prozent, auch als CSV. Kostenlos, ohne Anmeldung.",
  path,
});

const t = trail([
  { name: "Rechner und Vorlagen", path: "/werkzeuge" },
  { name: "MaBV-Ratenplan-Rechner", path },
]);

const faq: FaqItem[] = [
  { q: "Wie viele Raten erlaubt die MaBV?", a: "Bis zu sieben Teilbeträge. Sie werden aus 13 Sätzen zusammengesetzt, die § 3 Abs. 2 MaBV je Bautenstand nennt. Welche Bautenstände zu einer Rate gebündelt werden, legt der Bauträgervertrag fest." },
  { q: "Wie hoch ist die erste Rate nach MaBV?", a: "30 Prozent der Vertragssumme nach Beginn der Erdarbeiten, wenn Eigentum an einem Grundstück übertragen wird. Bei einem Erbbaurecht sind es 20 Prozent. Alle weiteren Sätze beziehen sich auf die restliche Vertragssumme." },
  { q: "Warum ergeben 40 Prozent für den Rohbau nur 28 Prozent des Kaufpreises?", a: "Weil die 40 Prozent von der restlichen Vertragssumme gerechnet werden. Nach der ersten Rate von 30 Prozent bleiben 70 Prozent, und 40 Prozent davon sind 28 Prozent der Vertragssumme." },
  { q: "Was gilt, wenn eine Leistung nicht anfällt?", a: "Dann wird ihr Satz anteilig auf die übrigen Raten verteilt (§ 3 Abs. 2 Satz 3 MaBV). Der Rechner verteilt im Verhältnis der übrigen Sätze. Wie Ihr Vertrag verteilt, steht in der notariellen Urkunde." },
  { q: "Ist die Sicherheit von 5 Prozent schon berücksichtigt?", a: "Nein. Nach § 650m Abs. 2 BGB ist Verbrauchern bei der ersten Abschlagszahlung eine Sicherheit von 5 Prozent der Gesamtvergütung zu leisten, auf Verlangen des Unternehmers als Einbehalt. Der Rechner zeigt die Raten ohne diesen Einbehalt." },
  { q: "Darf der Vertrag höhere Raten vorsehen?", a: "Die Pflichten aus der MaBV lassen sich vertraglich weder ausschließen noch beschränken (§ 12 MaBV). Der Bauträger darf Zahlungen also nicht früher oder höher annehmen, als § 3 es zulässt, es sei denn, er leistet Sicherheit nach § 7 MaBV." },
  { q: "Werden meine Eingaben gespeichert?", a: "Nein. Gerechnet wird im Browser, es wird nichts übertragen." },
];

const z = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 1 });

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
            name: "MaBV-Ratenplan-Rechner",
            url: `https://flatplan.de${path}`,
            applicationCategory: "BusinessApplication",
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
        title="MaBV-Ratenplan berechnen."
        lead="Der Rechner teilt die Vertragssumme nach § 3 Abs. 2 MaBV auf: 30 Prozent nach Beginn der Erdarbeiten, der Rest nach Bautenstand, gebündelt zu höchstens sieben Raten."
      />

      <Section tone="soft" labelledBy="rechner-title">
        <h2 id="rechner-title" className="type-section" style={{ marginBottom: "1.5rem" }}>
          Ihr Ratenplan.
        </h2>
        <MabvRechner />
      </Section>

      <Section labelledBy="saetze-title">
        <h2 id="saetze-title" className="type-section">
          Die 13 Sätze nach § 3 Abs. 2 MaBV.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>
            Die Verordnung kennt keine sieben festen Raten, sondern 13 Bausteine. Der erste bezieht sich auf die Vertragssumme, alle anderen auf die restliche Vertragssumme. Die
            rechte Spalte rechnet das auf den ganzen Kaufpreis um, für den Fall, dass Eigentum an einem Grundstück übertragen wird.
          </p>
        </div>
        <div className="pb-table tool-table" style={{ maxWidth: "52rem" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Bautenstand</th>
                <th scope="col">Satz laut Verordnung</th>
                <th scope="col">Anteil am Kaufpreis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Beginn der Erdarbeiten</td>
                <td className="num">30 % der Vertragssumme</td>
                <td className="num">30 %</td>
              </tr>
              {BAUSTEINE.map((b) => (
                <tr key={b.key}>
                  <td>{b.label}</td>
                  <td className="num">{b.satz} % des Rests</td>
                  <td className="num">{z(b.satz * 0.7)} %</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="kauf-stand">Quelle: § 3 Abs. 2 MaBV, gelesen am 29.12.2026 auf gesetze-im-internet.de. Bei Erbbaurechten beträgt der erste Satz 20 Prozent.</p>
      </Section>

      <Section tone="page" labelledBy="vorher-title">
        <h2 id="vorher-title" className="type-section">
          Bevor die erste Rate fällig werden darf.
        </h2>
        <div className="stack text-body" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          <p>Der Ratenplan greift erst, wenn die Voraussetzungen aus § 3 Abs. 1 MaBV vorliegen. Verkürzt sind das vier Punkte:</p>
          <CheckList
            items={[
              "Der Vertrag ist rechtswirksam, die nötigen Genehmigungen liegen vor und der Notar hat das schriftlich bestätigt.",
              "Für den Käufer ist eine Vormerkung im Grundbuch eingetragen; bei Wohnungseigentum ist die Teilung im Grundbuch vollzogen.",
              "Die Freistellung von Grundpfandrechten, die der Käufer nicht übernimmt, ist gesichert, auch falls das Bauvorhaben nicht vollendet wird.",
              "Die Baugenehmigung ist erteilt oder es darf nach den baurechtlichen Vorschriften mit dem Bau begonnen werden.",
            ]}
          />
          <p>
            Statt dieser Sicherungen kann der Bauträger Sicherheit nach § 7 MaBV leisten, in der Praxis eine Bürgschaft. Der Rechner zeigt Beträge, keine Fälligkeiten: Wann ein
            Bautenstand erreicht ist und wie er nachgewiesen wird, regelt der Bauträgervertrag. Er ersetzt keine Rechtsberatung.
          </p>
          <p>
            Weiterlesen:{" "}
            <Link href="/blog/mabv-ratenplan-erklaert" className="inline-link">MaBV-Ratenplan erklärt</Link>,{" "}
            <Link href="/blog/bautraegerfinanzierung-grundlagen" className="inline-link">Bauträgerfinanzierung</Link>,{" "}
            <Link href="/vorverkaufsquote-rechner" className="inline-link">Vorverkaufsquote berechnen</Link>,{" "}
            <Link href="/werkzeuge" className="inline-link">alle Rechner und Vorlagen</Link>.
          </p>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <h2 id="faq-title" className="type-section" style={{ marginBottom: "2rem" }}>
          Fragen zum Ratenplan nach MaBV.
        </h2>
        <Faq items={faq} />
      </Section>

      <PassendDazu path="/mabv-ratenplan-rechner" />
      <CtaSection />
    </main>
  );
}
