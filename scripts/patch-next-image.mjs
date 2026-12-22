// Behebt hängende Bilder in Next.js vor 16.4.0: Bricht ein Besucher den Abruf eines noch nicht
// zwischengespeicherten Bildes ab, endet der interne Abruf nie und die Bild-URL bleibt für alle
// Besucher bis zum Neustart ohne Antwort. Ab Next 16.4.0 ist das behoben, dann dieses Skript entfernen.
import fs from 'node:fs';
import { createRequire } from 'node:module';

try {
  const file = createRequire(import.meta.url).resolve('next/dist/server/image-optimizer.js');
  const src = fs.readFileSync(file, 'utf8');
  const needle = /(const mocked = \(0, _mockrequest\.createRequestResponseMocks\)\(\{[^}]*socket: _req\.socket[^}]*\}\);)(?!\s*mocked\.res\.socket = null)/;
  if (needle.test(src)) {
    // Neu anlegen statt überschreiben: pnpm verlinkt Dateien hart mit dem gemeinsamen Paketspeicher.
    fs.writeFileSync(`${file}.neu`, src.replace(needle, '$1\n        mocked.res.socket = null;'));
    fs.renameSync(`${file}.neu`, file);
    console.log('next/image: Korrektur für abgebrochene Abrufe eingespielt.');
  } else {
    console.log('next/image: Korrektur nicht nötig oder bereits vorhanden.');
  }
} catch (e) {
  console.error('next/image: Korrektur nicht möglich:', e instanceof Error ? e.message : e);
}
