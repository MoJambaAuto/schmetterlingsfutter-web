// Baut /nutzungsbedingungen/ (für die Einreichung im ChatGPT-Verzeichnis nötig, 30.11.2026),
// /chatgpt/demo/ (Video-Rundgang für die Prüfer von OpenAI), beide noindex, und
// /claude/ (Anleitung für den Claude-Konnektor, Doku-Adresse fürs Claude-Verzeichnis, 18.12.2026).
// Aufruf (im Repo-Ordner): node _werkzeug/nutzung-bauen.mjs
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, PAGES } from './ratgeber-inhalte.mjs';
import { APP, rahmen } from './rahmen.mjs';
import { ROOT } from './ratgeber-bauen.mjs';

const STAND = '19. Dezember 2026';
const MCP_CLAUDE = 'https://schmetterlingsfutter-relay.mojamba-automation.workers.dev/mcp?quelle=claude';

export function nutzungSeite() {
  const main = `<h1>Nutzungsbedingungen</h1>
<p class="lead">Für die App Schmetterlingsfutter, die Website schmetterlingsfutter.de und Schmetterlingsfutter in ChatGPT und Claude. Stand: ${STAND}</p>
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
<h2>6. Schmetterlingsfutter in ChatGPT und Claude</h2>
<p>In ChatGPT und in Claude liefert Schmetterlingsfutter die Paarfrage des Tages, eine Spielidee für zwei und den Fund des Tages. Es liest nur öffentliche Inhalte, sendet keine Nachrichten, ändert nichts und kauft nichts. Zusätzlich gelten für ChatGPT die Bedingungen von OpenAI und für Claude die Bedingungen von Anthropic. Die Antworten formuliert der jeweilige KI-Assistent selbst; wir liefern nur die Inhalte und haben auf seine Formulierung keinen Einfluss. Für unsere Inhalte haften wir nach Nr. 7.</p>
<h2>7. Haftung</h2>
<p>Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder Gesundheit. Bei leicht fahrlässiger Verletzung einer wesentlichen Pflicht, auf deren Erfüllung du vertrauen darfst, haften wir nur für den vorhersehbaren, typischen Schaden. Im Übrigen ist die Haftung bei leichter Fahrlässigkeit ausgeschlossen. Die Haftung nach dem Produkthaftungsgesetz bleibt unberührt.</p>
<h2>8. Datenschutz</h2>
<p>Wie wir mit Daten umgehen, steht in der <a href="${APP}privacy.html">Datenschutzerklärung</a>.</p>
<h2>9. Schluss</h2>
<p>Es gilt deutsches Recht. Zwingende Verbraucherschutzvorschriften deines Wohnsitzlandes bleiben unberührt.</p>`;
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Nutzungsbedingungen', url: `${SITE}/nutzungsbedingungen/` };
  return rahmen({ title: 'Nutzungsbedingungen | Schmetterlingsfutter', desc: 'Nutzungsbedingungen für die App Schmetterlingsfutter, die Website und Schmetterlingsfutter in ChatGPT und Claude.',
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

export function claudeSeite() {
  const main = `<h1>Schmetterlingsfutter in Claude</h1>
<p class="lead">Die Paarfrage des Tages, eine Spielidee für zwei und Papillons Fund des Tages – direkt in Claude. Nur lesen, ohne Schmetterlingsfutter-Konto.</p>
<section>
<h2>So fügst du es hinzu</h2>
<ol class="steps">
<li><span>Öffne in Claude <b>Customize › Connectors</b> und wähle <b>Add custom connector</b> (in manchen Ansichten über <b>Add</b> oder „+“).</span></li>
<li><span>Trag diese Adresse ein:<br><code style="word-break:break-all">${MCP_CLAUDE}</code><br>Fragt Claude nach der Anmeldung (bei manchen Konten erst nach <b>Continue</b>), wähle <b>No sign-in</b>. Die OAuth-Felder bleiben leer. Dann klick auf <b>Add</b> und, falls angezeigt, auf <b>Connect</b>.</span></li>
<li><span>Frag Claude, zum Beispiel: „Was ist heute die Paarfrage von Schmetterlingsfutter?“</span></li>
</ol>
<p class="note" style="margin-top:12px">Im kostenlosen Tarif kannst du einen eigenen Konnektor hinzufügen. In Team- und Enterprise-Tarifen fügt ihn ein Owner unter <b>Organization settings › Connectors</b> hinzu (<b>Add › Custom</b>, Typ <b>Web</b>); danach verbindet sich jede Person unter <b>Customize › Connectors</b> selbst. Im Chat schaltest du Konnektoren über <b>+ › Connectors</b> ein und aus.</p>
</section>
<section>
<h2>Was es kann</h2>
<ul class="ideas">
<li class="idea"><h3>Paarfrage des Tages</h3><p>Jeden Tag eine neue Frage für ein Gespräch zu zweit, für beide gleich.</p></li>
<li class="idea"><h3>Spielidee für zwei</h3><p>Ein Spiel aus der App, an einem Handy oder mit zwei gekoppelten Handys. Auf Wunsch ein zufälliges.</p></li>
<li class="idea"><h3>Papillons Fund des Tages</h3><p>Ein kurioses Geschenk mit kurzer Beschreibung und Link zur Fund-Seite. Dort steht ein Amazon-Partnerlink, also Werbung: Kaufst du darüber, erhalten wir eine Provision; der Preis ändert sich für dich nicht.</p></li>
</ul>
<p>Alle drei lesen nur öffentliche Inhalte. Sie senden keine Nachrichten, ändern nichts und kaufen nichts. Die Inhalte sind auf Deutsch.</p>
</section>
<section>
<h2>Datenschutz und Hilfe</h2>
<p>Du brauchst kein Schmetterlingsfutter-Konto. Die Werkzeuge bekommen die gewünschte Funktion und bei der Spielidee auf Wunsch die Angabe „zufällig“; deinen Chat und Daten aus deiner App fragen sie nicht ab. Technische Abrufdaten wie die IP-Adresse des abrufenden Rechners protokolliert Cloudflare für höchstens 7 Tage. Die Einzelheiten stehen in der <a href="${APP}privacy.html#claude">Datenschutzerklärung</a>; es gelten die <a href="/nutzungsbedingungen/">Nutzungsbedingungen</a>.</p>
<p>Klappt etwas nicht? Schreib an <a href="mailto:info@mojamba.de">info@mojamba.de</a>. Meldet Claude „Inhalt gerade nicht abrufbar“, versuch es etwas später noch einmal.</p>
</section>
<section lang="en">
<h2>In English</h2>
<p>The Schmetterlingsfutter connector gives Claude three read-only tools from the German couples app Schmetterlingsfutter: the couple question of the day (<code>paarfrage_heute</code>), a game idea for two (<code>spielidee</code>, optional <code>zufall: true</code> for a random game) and Papillon’s find of the day (<code>fund_des_tages</code>, a quirky gift idea linking to our find page, where an Amazon affiliate link is labelled as advertising). Content is in German.</p>
<p>To connect, open <b>Customize › Connectors</b> in Claude, choose <b>Add custom connector</b> (in some views via <b>Add</b> or “+”) and enter the URL above; if you are asked about authentication (in some accounts after <b>Continue</b>), select <b>No sign-in</b>. Then click <b>Add</b> and, if shown, <b>Connect</b>. On Team and Enterprise plans, an Owner adds it under <b>Organization settings › Connectors</b> (<b>Add › Custom</b>, type <b>Web</b>). No Schmetterlingsfutter account is required. The tools use the requested function and an optional random-game setting. They do not request chat history or access private app data. Technical request data is processed as described in our <a href="${APP}privacy.html#claude">privacy policy</a> (section „Schmetterlingsfutter in Claude“). Support: <a href="mailto:info@mojamba.de">info@mojamba.de</a>.</p>
</section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Schmetterlingsfutter in Claude', url: `${SITE}/claude/` };
  return rahmen({ title: 'Schmetterlingsfutter in Claude | Paarfrage, Spielidee, Fund des Tages', desc: 'So nutzt du Schmetterlingsfutter in Claude: Paarfrage des Tages, Spielidee für zwei und Papillons Fund des Tages. Nur lesen, ohne Schmetterlingsfutter-Konto.',
    url: `${SITE}/claude/`, ogTitle: 'Schmetterlingsfutter in Claude', ld, main, pages: PAGES, robots: 'index,follow' });
}

const n = join(ROOT, 'nutzungsbedingungen'); mkdirSync(n, { recursive: true });
writeFileSync(join(n, 'index.html'), nutzungSeite());
const d = join(ROOT, 'chatgpt', 'demo'); mkdirSync(d, { recursive: true });
writeFileSync(join(d, 'index.html'), demoSeite(existsSync(join(d, 'demo.mp4'))));
const c = join(ROOT, 'claude'); mkdirSync(c, { recursive: true });
writeFileSync(join(c, 'index.html'), claudeSeite());
console.log('gebaut: nutzungsbedingungen/index.html, chatgpt/demo/index.html, claude/index.html');
