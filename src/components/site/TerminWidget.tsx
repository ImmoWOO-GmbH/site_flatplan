import Link from "next/link";
import Script from "next/script";
import { Section } from "@/components/site/blocks";
import { TERMIN_HREF, TERMIN_WIDGET_SRC } from "@/lib/termin";

/** Eingebettetes Termin-Widget (immowoo-group.de). Setzt keine Cookies. */
export default function TerminWidget() {
  return (
    <Section tone="soft" id="termin-buchen" labelledBy="termin-title">
      <h2 id="termin-title" className="type-section">
        Termin buchen
      </h2>
      <p className="text-body" style={{ marginTop: "1rem", maxWidth: "40rem" }}>
        Wählen Sie einen freien Termin für die Demo des Wohnungsfinders. Sie sehen ihn am laufenden Projekt.
      </p>
      <div id="termin" className="termin-widget" />
      <noscript>
        <a href={TERMIN_HREF} className="link-underline">
          Termin buchen
        </a>
      </noscript>
      <p className="termin-note">
        Ihre Angaben werden an die Immowoo Group GmbH übermittelt, die die Terminbuchung als Verantwortliche abwickelt. Mehr dazu in der{" "}
        <Link href="/datenschutz" className="link-underline">
          Datenschutzerklärung
        </Link>
        .
      </p>
      <Script src={TERMIN_WIDGET_SRC} strategy="lazyOnload" data-quelle="flatplan" data-target="#termin" data-lang="de" data-theme="light" />
    </Section>
  );
}
