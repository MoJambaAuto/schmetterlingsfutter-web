// Baut /nutzungsbedingungen/ (für die Einreichung im ChatGPT-Verzeichnis nötig, 30.11.2026) und
// /chatgpt/demo/ (Video-Rundgang für die Prüfer von OpenAI). Beide noindex.
// Aufruf (im Repo-Ordner): node _werkzeug/nutzung-bauen.mjs
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, PAGES } from './ratgeber-inhalte.mjs';
import { APP, rahmen } from './rahmen.mjs';
import { ROOT } from './ratgeber-bauen.mjs';

const STAND = '30. November 2026';

export function nutzungSeite() {
  const main = `<h1>Nutzungsbedingungen</h1>
<p class="lead">Für die App Schmetterlingsfutter, die Website schmetterlingsfutter.de und Schmetterlingsfutter in ChatGPT. Stand: ${STAND}</p>
<h2>1. Anbieter</h2>
<p>MoJamba – Stefan Wilhelm Münch, Pelzstr. 30, 53347 Alfter, E-Mail: <a href="mailto:info@mojamba.de">info@mojamba.de</a>.</p>
<h2>2. Was Schmetterlingsfutter ist</h2>
<p>Schmetterlingsfutter ist ein kostenloses Angebot für Paare: Fragen, Spiele, Botschaften und Ideen für zwei. Es gibt kein Abo und keine Anmeldung. Die Inhalte dienen der Unterhaltung und dem Gespräch zu zweit. Sie ersetzen keine Paarberatung, Therapie oder ärztliche Hilfe.</p>
<h2>3. Verfügbarkeit</h2>
<p>Wir bemühen uns, dass alles zuverlässig funktioniert. Einen Anspruch auf ständige Verfügbarkeit oder auf bestimmte Funktionen gibt es nicht. Wir können Funktionen ändern, ergänzen oder einstellen.</p>
<h2>4. Eigene Beiträge</h2>
<p>Wo du selbst etwas öffentlich machst (zum Beispiel auf der „Bühne“ der App), bist du dafür verantwortlich. Erlaubt ist nur, was nicht gegen Gesetze oder Rechte anderer verstößt und niemanden beleidigt. Wir dürfen solche Beiträge entfernen. Botschaften an deinen Schatz sind Ende-zu-Ende verschlüsselt; wir können sie nicht lesen.</p>
<h2>5. Werbelinks</h2>
<p>Manche Links sind Werbung: Sie führen, etwa beim „Fund des Tages“, als Partnerlinks zu Händlern (zum Beispiel Amazon). Kaufst du darüber etwas, erhalten wir eine Provision; für dich ändert sich der Preis nicht. Der Kauf kommt nur zwischen dir und dem Händler zustande.</p>
<h2>6. Schmetterlingsfutter in ChatGPT</h2>
<p>In ChatGPT liefert Schmetterlingsfutter die Paarfrage des Tages, eine Spielidee für zwei und den Fund des Tages. Es liest nur öffentliche Inhalte, sendet keine Nachrichten und kauft nichts. Für ChatGPT selbst gelten zusätzlich die Bedingungen von OpenAI. Die Antworten formuliert ChatGPT; für deren Wortlaut sind wir nicht verantwortlich.</p>
<h2>7. Haftung</h2>
<p>Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder Gesundheit. Bei leicht fahrlässiger Verletzung einer wesentlichen Pflicht, auf deren Erfüllung du vertrauen darfst, haften wir nur für den vorhersehbaren, typischen Schaden. Im Übrigen ist die Haftung bei leichter Fahrlässigkeit ausgeschlossen. Die Haftung nach dem Produkthaftungsgesetz bleibt unberührt.</p>
<h2>8. Datenschutz</h2>
<p>Wie wir mit Daten umgehen, steht in der <a href="${APP}privacy.html">Datenschutzerklärung</a>.</p>
<h2>9. Schluss</h2>
<p>Es gilt deutsches Recht. Zwingende Verbraucherschutzvorschriften deines Wohnsitzlandes bleiben unberührt.</p>`;
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Nutzungsbedingungen', url: `${SITE}/nutzungsbedingungen/` };
  return rahmen({ title: 'Nutzungsbedingungen | Schmetterlingsfutter', desc: 'Nutzungsbedingungen für die App Schmetterlingsfutter, die Website und Schmetterlingsfutter in ChatGPT.',
    url: `${SITE}/nutzungsbedingungen/`, ogTitle: 'Nutzungsbedingungen', ld, main, pages: PAGES, robots: 'noindex,follow' });
}

export function demoSeite(hatVideo) {
  const video = hatVideo
    ? `<video controls playsinline preload="metadata" style="width:100%;max-width:900px;border-radius:16px" src="/chatgpt/demo/demo.mp4"></video>`
    : `<p>Das Video folgt in Kürze.</p>`;
  const main = `<h1>Schmetterlingsfutter in ChatGPT – Demo</h1>
<p class="lead">Video walkthrough for the ChatGPT plugin review: couple question of the day, game idea for two, find of the day.</p>
${video}
<p>MCP server: <code>https://schmetterlingsfutter-relay.mojamba-automation.workers.dev/mcp</code> · read-only, no authentication.</p>
<p><a href="/nutzungsbedingungen/">Nutzungsbedingungen</a> · <a href="${APP}privacy.html">Datenschutz</a></p>`;
  return rahmen({ title: 'Schmetterlingsfutter in ChatGPT – Demo', desc: 'Video walkthrough of the Schmetterlingsfutter ChatGPT plugin.',
    url: `${SITE}/chatgpt/demo/`, ogTitle: 'Schmetterlingsfutter in ChatGPT – Demo', ld: { '@context': 'https://schema.org', '@type': 'WebPage', url: `${SITE}/chatgpt/demo/` }, main, pages: PAGES, robots: 'noindex,nofollow' });
}

const n = join(ROOT, 'nutzungsbedingungen'); mkdirSync(n, { recursive: true });
writeFileSync(join(n, 'index.html'), nutzungSeite());
const d = join(ROOT, 'chatgpt', 'demo'); mkdirSync(d, { recursive: true });
writeFileSync(join(d, 'index.html'), demoSeite(existsSync(join(d, 'demo.mp4'))));
console.log('gebaut: nutzungsbedingungen/index.html, chatgpt/demo/index.html');
