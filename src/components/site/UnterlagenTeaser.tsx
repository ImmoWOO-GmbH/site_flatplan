import { ButtonLink } from "./blocks";

/** Hinweis auf die Demo-Unterlagen für Besucher, die noch keine Demo wollen. */
export default function UnterlagenTeaser() {
  return (
    <aside className="unterlagen-teaser" aria-label="Demo-Unterlagen">
      <div>
        <p className="type-card">Noch in der Vorbereitung?</p>
        <p className="text-body">Checkliste und Wohnungslisten-Vorlage für Ihr Neubauprojekt, als PDF und CSV per E-Mail.</p>
      </div>
      <ButtonLink href="/demo-unterlagen" variant="secondary">
        Unterlagen anfordern
      </ButtonLink>
    </aside>
  );
}
