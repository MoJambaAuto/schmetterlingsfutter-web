// Inhalte der Ratgeber-Seiten. Nach Änderungen: node _werkzeug/ratgeber-bauen.mjs
// Ideen: t = Titel, p = Satz, price = Budget-Wort (keine Euro-Beträge), q = Amazon-Suchbegriff (Partnerlink),
// max = Preisfilter des Amazon-Links in Cent (optional), app = Knopftext in die App,
// href/label = eigener Link, also = zweiter Link. In Texten ist einfaches HTML erlaubt.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
export const SITE = 'https://schmetterlingsfutter.de';
// Direktlink zur Produktseite (Keepa-Prüfung 19.12.2026, lieferbar); q bleibt als Rückfall
const dp = (asin) => 'https://www.amazon.de/dp/' + asin + '/ref=nosim?tag=schmetterlingsfutter-21';
const U25 = 'kleines Budget', M = 'mittleres Budget', O60 = 'größeres Budget';
// Partner-Links (Adcell/Awin) für /empfehlungen/ und /valentinstag-geschenke/ – Regeln dazu stehen beim Objekt „partner“.
const PARTNER = [
  { n: 'Jochen Schweizer Arena', t: 'Indoor-Fallschirmspringen, Surfen und Erlebnis-Gutscheine – in Taufkirchen bei München.', u: 'https://t.adcell.com/p/click?promoId=612128&slotId=121138&param0=https%3A%2F%2Fwww.jochen-schweizer-arena.de%2F' },
  // 20.12.2026 (Mo „Amazon-Link nehmen“): Blume Ideal hat bei ADCELL gekündigt – bis Blume Ideal, Fleurop oder Bloomy Days zusagt, Amazon-Suche (Kennung wie in der App).
  { n: 'Blumensträuße bei Amazon', t: 'Frische Sträuße und Rosen mit Lieferung nach Hause.', u: 'https://www.amazon.de/s?k=Blumenstrau%C3%9F+frisch+Lieferung&tag=schmetterlingsfutter-21' },
  { n: 'monDesire', t: 'Persönliche Poster, Acrylglasbilder und Deko mit euren Fotos.', u: 'https://t.adcell.com/p/click?promoId=367504&slotId=121138' },
  { n: 'Geschenkdiamant', t: 'Ein echter, zertifizierter Diamant mit eurer persönlichen Botschaft – handgefertigt in Pforzheim.', u: 'https://t.adcell.com/p/click?promoId=299432&slotId=121138&param0=https%3A%2F%2Fgeschenkdiamant.de%2F' },
  { n: 'MyHappyMoments', t: 'Aus euren Fotos werden KI-Kunstportraits auf Postern, Leinwänden, Tassen und Kissen – gefertigt in Deutschland.', u: 'https://www.awin1.com/cread.php?awinmid=27221&awinaffid=3152437&clickref=sf-web&ued=https%3A%2F%2Fmyhappymoments.de%2F' },
];
const pl = (n) => PARTNER.find((x) => x.n === n).u;

const geschenke = {
  slug: 'geschenkideen-freundin-freund', ic: '🎁', crumb: 'Geschenkideen für Freundin & Freund', date: '2026-11-13', month: 'November 2026',
  title: 'Geschenkideen für Freundin & Freund: 33 Ideen mit Herz | Schmetterlingsfutter',
  desc: 'Persönliche Geschenkideen für deine Freundin oder deinen Freund – von der Sternenkarte bis zum Erlebnis für zwei, nach Budget sortiert. Mit Tipps, wie du das Richtige findest.',
  h1: 'Geschenkideen für Freundin und Freund',
  lead: 'Das beste Geschenk sagt: <b>Ich höre dir zu.</b> Hier sind Ideen, die persönlich wirken – für sie, für ihn und für euch beide, nach Budget sortiert.',
  sections: [
    { id: 'persoenlich', ic: '💞', jump: 'Persönlich', h: 'Persönlich und mit Erinnerung', fact: "Der Zitronenfalter wird rund ein Jahr alt – so alt wie kaum ein anderer Schmetterling bei uns. Die meisten Falter leben nur wenige Wochen.", ideas: [
      { t: 'Sternenkarte von eurem Tag', price: M, p: 'Der Himmel genau so, wie er am Abend eures Kennenlernens oder eurer Hochzeit aussah – mit Datum und Ort.', q: 'Sternenkarte personalisiert', produkt: dp('B0DT9LBG5M') },
      { t: 'Schmuck mit Koordinaten', price: M, p: 'Kette oder Armband mit den Koordinaten eures ersten Treffens. Ein Geheimnis, das nur ihr zwei lesen könnt.', q: 'Armband Gravur Koordinaten', produkt: dp('B0D2F8PSX6') },
      { t: 'Fotoalbum eurer Geschichte', price: M, p: 'Vom ersten Date bis heute, mit kleinen Notizen zu jedem Bild. Wirkt am stärksten, wenn ihr schon länger zusammen seid.', q: 'Fotoalbum zum Selbstgestalten Paar', produkt: dp('B08DR1N2F5') },
      { t: 'Puzzle aus eurem Lieblingsfoto', price: M, p: 'Ein Abend Puzzeln zu zweit – und am Ende hängt euer Bild an der Wand.', q: 'Fotopuzzle personalisiert' },
      { t: 'Glas mit 52 Gründen', price: U25, p: 'Kleine Zettel in einem Glas: ein Grund pro Woche, warum du sie oder ihn liebst. Kostet wenig, wird lange aufgehoben.', q: 'Glas Gründe warum ich dich liebe' },
      { t: '3D-Handabdruck zu zweit', price: M, p: 'Ihr haltet euch an den Händen, formt sie ab und gießt sie aus. Am Ende stehen eure Hände als kleine Skulptur im Regal.', produkt: dp('B088FZRTCG') },
      { t: 'Liebesgedicht als Motiv', price: M, p: 'Klassische Liebesgedichte von Goethe, Rilke und anderen – gestaltet im Schmetterlingsfutter-Shop.', href: 'https://schmetterlingsfutter-poesie.myspreadshop.de', label: 'Zum Poesie-Shop' },
    ] },
    { id: 'fuer-sie', ic: '🌷', jump: 'Für sie', h: 'Ideen, die bei ihr oft gut ankommen', fact: "Schmetterlinge sehen ultraviolettes Licht. Viele Blüten tragen Muster, die nur im UV-Licht sichtbar sind – wie Landebahnen zum Nektar.", intro: 'Natürlich passt vieles davon genauso für ihn – du kennst deinen Schatz am besten.', ideas: [
      { t: 'Seidenkissenbezug', price: M, p: 'Fühlt sich luxuriös an und ist jeden Abend im Einsatz. Ein Geschenk, das sie täglich an dich erinnert.', q: 'Seidenkissenbezug Maulbeerseide', produkt: dp('B0B45SFRGG') },
      { t: 'Duftkerze mit Holzdocht', price: U25, p: 'Knistert leise wie ein Kaminfeuer. Wähle einen Duft, den sie wirklich mag – das zeigt, dass du aufpasst.', q: 'Duftkerze Holzdocht', produkt: dp('B07DJ31Q1C') },
      { t: 'Wellness-Abend für zu Hause', price: M, p: 'Badezusatz, Gesichtsmaske, Kuschelsocken – am besten mit dem Versprechen, dass du an dem Abend alles andere übernimmst.', q: 'Wellness Geschenkset Frauen', produkt: dp('B0HHN5815F') },
      { t: 'Rose, die monatelang hält', price: M, p: 'Eine haltbar gemachte Rose im Glas. Blüht nicht nach drei Tagen ab.', q: 'Infinity Rose im Glas', produkt: dp('B0D129W8B5') },
      { t: 'Kuscheldecke in XXL', price: M, p: 'Groß genug für zwei. Der Hintergedanke ist ausdrücklich erlaubt.', q: 'Kuscheldecke XXL flauschig', produkt: dp('B07DC4ZS8W') },
      { t: 'Sternenhimmel für das Schlafzimmer', price: M, p: 'Ein kleiner Projektor wirft Sterne und Nebel an die Decke. Licht aus, Sterne an, Gespräche bis spät.', produkt: dp('B0DCYV6CD2') },
      { t: 'Schöne Ausgabe ihres Lieblingsbuchs', price: U25, p: 'Eine Schmuckausgabe des Buchs, das sie immer wieder erwähnt – mit einer Widmung von dir auf der ersten Seite.', q: 'Schmuckausgabe Roman Klassiker' },
    ] },
    { id: 'fuer-ihn', ic: '🧭', jump: 'Für ihn', h: 'Ideen, die bei ihm oft gut ankommen', fact: "Die großen „Augen“ auf den Flügeln des Tagpfauenauges sind ein Bluff: Klappt der Falter sie plötzlich auf, erschrecken Vögel und lassen ihn in Ruhe.", ideas: [
      { t: 'Portemonnaie mit Gravur', price: M, p: 'Gutes Leder und eine kurze Gravur innen – das trägt er jeden Tag bei sich.', q: 'Geldbörse Herren Leder Gravur', produkt: dp('B0DTYWD3B7') },
      { t: 'Cocktail-Smoker-Set', price: M, p: 'Räucheraufsatz und Holzchips für Whisky und Cocktails. Plant einen gemeinsamen Abend daraus, dann ist es doppelt geschenkt.', q: 'Whiskey Smoker Set', produkt: dp('B0BJV68C17') },
      { t: 'Grillbesteck im Koffer', price: M, p: 'Für alle, die am Grill gern das Kommando übernehmen. Solides Edelstahl hält viele Sommer.', q: 'Grillbesteck Set Edelstahl Koffer' },
      { t: 'Holzuhr mit Gravur', price: O60, p: 'Leicht, natürlich und mit einer Botschaft auf der Rückseite, die nur er kennt.', q: 'Holzuhr Herren Gravur' },
      { t: 'Bartpflege-Set', price: U25, p: 'Öl, Balsam und Kamm in einer schönen Box – praktisch und trotzdem ein kleiner Luxus.', q: 'Bartpflege Set Geschenk', produkt: dp('B08GYDSD72') },
      { t: 'Wasserfester Lautsprecher', price: M, p: 'Für die Dusche, den Grillabend und den nächsten Ausflug zu zweit.', q: 'Bluetooth Lautsprecher wasserdicht', produkt: dp('B0GPPRPRM5') },
    ] },
    { id: 'erlebnisse', ic: '🎟️', jump: 'Erlebnisse', h: 'Gemeinsam erleben', fact: "Der Distelfalter fliegt jedes Jahr aus Afrika bis nach Europa und zurück – rund 12.000 Kilometer, verteilt auf mehrere Generationen. Kein Falter schafft die Strecke allein, nur gemeinsam.", intro: 'Erlebnisse bleiben oft länger in Erinnerung als Dinge – und ihr habt sie zusammen.', ideas: [
      { t: 'Erlebnisbox für zwei', price: M, p: 'Ihr sucht euch gemeinsam ein Erlebnis aus – von Wellness bis Kanutour. Gut, wenn du dich nicht festlegen willst.', q: 'Erlebnisgeschenk für zwei Box' },
      { t: 'Kochkurs zu zweit', price: O60, p: 'Zusammen schnippeln, probieren, lachen – und danach könnt ihr das Gericht zu Hause nachkochen.', q: 'Erlebnisgutschein Kochkurs für zwei' },
      { t: 'Wochenende zu zweit', price: O60, p: 'Zwei Nächte raus aus dem Alltag. Schon die Vorfreude ist ein Geschenk.', q: 'Hotelgutschein zwei Übernachtungen für zwei' },
      { t: 'Escape-Spiel für zu Hause', price: U25, p: 'Rätseln unter Zeitdruck zeigt, wie gut ihr als Team seid – ganz ohne Anfahrt.', q: 'Escape Room Spiel für zwei', produkt: dp('B09GR85FG9') },
      { t: 'Zwölf Dates in einer Box', price: U25, p: 'Ein Jahr lang jeden Monat ein vorbereitetes Date zum Aufreißen. Ihr müsst nur noch hingehen.', produkt: dp('B0DQM4JX9P') },
      { t: 'Ausflug nach euren Interessen', p: 'In der App findet ihr Erlebnis- und Ausflugsideen, die zu dem passen, was ihr beide mögt.', app: 'Ideen in der App' },
    ] },
    { id: 'kleines-budget', ic: '🪙', jump: 'Kleines Budget', h: 'Kleines Budget, große Wirkung', fact: "Schmetterlinge schmecken mit den Füßen. Landet ein Falter auf einer Blüte, weiß er sofort, ob sich das Naschen lohnt.", ideas: [
      { t: 'Fragekarten für Paare', price: U25, p: 'Für Abende ohne Handy – und für Antworten, mit denen ihr beide nicht gerechnet habt.', q: 'Fragekarten für Paare', produkt: dp('B0CYTH3Y2S'), also: { href: '/fragen-fuer-paare/', label: '80 Fragen gratis' } },
      { t: 'Pärchen-Tassen', price: U25, p: 'Zwei Tassen, die nur zusammen ein Bild ergeben. Der Kaffee am Morgen wird zum kleinen Ritual.', q: 'Pärchen Tassen Set', produkt: dp('B072MHM7JK') },
      { t: 'Collage-Bilderrahmen', price: U25, p: 'Druck eure zehn schönsten Handyfotos aus und gib ihnen endlich einen Platz an der Wand.', q: 'Bilderrahmen Collage mehrere Bilder', produkt: dp('B07BY4L1WG') },
      { t: 'LED-Kerzen mit Timer', price: U25, p: 'Flackern wie echte Kerzen, gehen abends von selbst an und sind nie vergessen ausgepustet.', q: 'LED Kerzen Timer', produkt: dp('B01J5EEEQW') },
      { t: 'Kopfkrauler', price: U25, p: 'Ein Holzgriff mit Drahtfingern, der sanft über den Kopf gleitet. Gänsehaut garantiert – und du darfst kraulen.', produkt: dp('B0BSTDDPGJ') },
      { t: 'Hoodie-Decke', price: U25, p: 'Pulli und Decke in einem. Für Sofaabende, an denen keiner mehr aufstehen will.', produkt: dp('B093PHTM2N') },
      { t: 'Gutscheine für Liebesdienste', p: 'Massage, Frühstück ans Bett, einmal Abwasch: Gutscheine gestaltest du in der App und schickst sie direkt aufs Handy deines Schatzes. Kostenlos.', app: 'In der App gestalten' },
    ] },
    { id: 'selbstgemacht', ic: '✍️', jump: 'Selbstgemacht', h: 'Kostet nichts, bedeutet viel', fact: "In der Puppe löst sich der Körper der Raupe weitgehend auf und wird ganz neu gebaut. Was am Ende schlüpft, braucht Zeit – wie alles Schöne.", steps: [
      '<b>Ein handgeschriebener Brief.</b> Was du an ihr oder ihm liebst, was du nie vergessen wirst. Wird oft jahrelang aufgehoben.',
      '<b>Eure Playlist.</b> Die Lieder eurer Geschichte, in der richtigen Reihenfolge – vom ersten Date bis heute.',
      '<b>Ein Tag nach ihrem oder seinem Plan.</b> Du sagst einen ganzen Tag lang zu allem Ja.',
      '<b>Das Lieblingsessen nachkochen.</b> Besonders schön: das Gericht von eurem ersten Date.',
      '<b>Eine Schnitzeljagd durch die Wohnung.</b> Kleine Hinweise führen zum Geschenk. In der App gibt es dafür sogar ein eigenes Spiel.',
    ] },
    { id: 'tipps', ic: '💡', h: 'So findest du das passende Geschenk', steps: [
      '<b>Hör das ganze Jahr zu.</b> Was nebenbei erwähnt wird, ist oft der beste Hinweis. Schreib es sofort auf – zum Beispiel bei den Wünschen in der App.',
      '<b>Schenk eher Zeit als Zeug.</b> Ein gemeinsamer Tag schlägt fast jedes Ding.',
      '<b>Mach es persönlich.</b> Ein Datum, ein Insider, ein Foto – das macht aus einem Geschenk <i>euer</i> Geschenk.',
      '<b>Die Karte zählt.</b> Ein paar ehrliche Zeilen sind oft das, was am längsten bleibt.',
    ] },
  ],
  app: { h: 'Nie wieder ratlos vor dem Geburtstag', p: 'In <b>Schmetterlingsfutter</b> sammelst du die Wünsche deines Schatzes, sobald sie fallen, und wirst rechtzeitig an Jahrestag und Geburtstag erinnert. Kostenlos – deine Einträge bleiben auf deinem Handy.', btn: 'App kostenlos öffnen' },
  faq: [
    ['Was schenke ich meiner Freundin, wenn sie schon alles hat?', 'Etwas, das man nicht im Laden findet: ein gemeinsames Erlebnis, eine Sternenkarte von eurem Tag oder einen Brief. Persönliches ist nie doppelt.'],
    ['Was schenke ich meinem Freund, wenn er sich nichts wünscht?', 'Zeit und Erlebnisse: ein Tasting-Abend, ein Ausflug zu etwas, das ihn interessiert, oder ein Tag nach seinem Plan. Achte darauf, was er nebenbei erwähnt.'],
    ['Wie viel sollte ein Geschenk für den Partner kosten?', 'Es gibt keine Regel. Wichtiger als der Preis ist, dass es zu ihm oder ihr passt. Sprecht euch bei großen Anlässen ruhig ab, damit sich niemand unwohl fühlt.'],
    ['Was schenkt man zum ersten Jahrestag?', 'Etwas mit eurer Geschichte: ein Fotoalbum vom ersten Jahr, die Sternenkarte vom Kennenlerntag oder ein Date am Ort eures ersten Treffens. Traditionell steht das erste Jahr für Papier – ein Brief passt also perfekt.'],
    ['Was schenke ich, wenn wir erst kurz zusammen sind?', 'Lieber klein und aufmerksam: ein Buch, über das ihr gesprochen habt, gute Schokolade oder ein gemeinsames Date. Teurer Schmuck kann am Anfang zu viel wirken.'],
  ],
};

const valentin = {
  slug: 'valentinstag-geschenke', ic: '🌹', crumb: 'Valentinstag-Geschenke', pub: '2026-11-13', date: '2026-12-23', month: 'Dezember 2026',
  title: 'Valentinstag 2027: Geschenke für Männer & Frauen, Sprüche | Schmetterlingsfutter',
  desc: 'Valentinstag ist am Sonntag, 14. Februar 2027. Geschenke für Männer und Frauen, Ideen zum Selbermachen, Sprüche für WhatsApp und Tipps für die Fernbeziehung.',
  h1: 'Valentinstag-Geschenke für sie, ihn und euch zwei',
  ogTitle: 'Valentinstag 2027: Geschenke, Sprüche und Ideen mit Herz',
  top: '<p class="count" id="count">Valentinstag: Sonntag, 14. Februar 2027</p>',
  lead: 'Am 14. Februar zählt nicht der Preis, sondern die Geste. Hier findest du Geschenke, Ideen zum Selbermachen und Sprüche zum Verschicken. <b>2027 fällt der Tag auf einen Sonntag:</b> Ihr habt Zeit füreinander, aber die meisten Läden sind zu.',
  sections: [
    { id: 'fuer-ihn', ic: '💙', jump: 'Für ihn', h: 'Valentinstag-Geschenke für Männer', fact: "Die Männchen des Kleinen Nachtpfauenauges können den Duft eines Weibchens noch aus mehreren Kilometern Entfernung wahrnehmen. Romantik auf Distanz.", ideas: [
      { t: 'Schlüsselanhänger mit eurem Foto', price: U25, p: 'Euer Lieblingsbild – er hat es jeden Tag in der Hand.', q: 'Schlüsselanhänger Gravur Mann', produkt: dp('B0DHPJS4W9') },
      { t: 'Lederarmband mit Botschaft', price: M, p: '„Ich liebe dich“ zum Tragen. Für alle, die es selten laut sagen.', q: 'Lederarmband Herren Gravur', produkt: dp('B0FGPVGDL7') },
      { t: 'Portemonnaie, personalisiert', price: M, p: 'Eine kurze Zeile von dir, jeden Tag in seiner Tasche.', q: 'Geldbörse Herren Leder Gravur', produkt: dp('B0DTYWD3B7') },
      { t: 'Massagepistole', price: M, p: 'Für verspannte Schultern nach Sport oder Schreibtischtag. Und du darfst sie auch mal benutzen.', q: 'Massagepistole', produkt: dp('B0B9N2NY9M') },
      { t: 'Cocktail-Smoker-Set', price: M, p: 'Rauchiger Whisky oder Cocktail wie in der Bar – an eurem eigenen Küchentisch.', q: 'Whiskey Smoker Set', produkt: dp('B0BJV68C17') },
      { t: 'Socken mit eurem Foto', price: U25, p: 'Albern? Genau deshalb wird er lachen.', q: 'Socken mit Foto bedrucken', produkt: dp('B0HJRZV62H') },
    ] },
    { id: 'fuer-sie', ic: '🌹', jump: 'Für sie', h: 'Valentinstag-Geschenke für Frauen', fact: "Schmetterlingsflügel sind mit winzigen Schuppen bedeckt, angeordnet wie Dachziegel. Daher kommt der Puder an den Fingern, wenn man einen Falter berührt – bitte nicht anfassen.", ideas: [
      { t: 'Rose, die monatelang hält', price: M, p: 'Der Klassiker zum Valentinstag – nur dass er nicht nach drei Tagen welkt.', q: 'Infinity Rose Valentinstag', produkt: dp('B0D129W8B5') },
      { t: 'Herzkette mit Gravur', price: M, p: 'Jeden Tag zu tragen. Am schönsten mit etwas, das nur ihr zwei versteht.', q: 'Kette Initialen Gravur', produkt: dp('B0FFGVKSDT') },
      { t: 'Badebomben im Geschenkset', price: U25, p: 'Bunte Badekugeln mit Duft. Wanne voll, Licht aus – und das Handy bleibt draußen.', q: 'Badebomben Geschenkset', produkt: dp('B09TRKPCT1') },
      { t: 'Parfum zum Entdecken', price: M, p: 'Statt einen Duft zu raten: ein Set mit vier kleinen Düften, aus dem sie ihren Liebling findet.', q: 'Parfum Probenset Damen', produkt: dp('B09232XNTX') },
      { t: 'Seidenkissenbezug', price: M, p: 'Fühlt sich nach Hotel an und ist jede Nacht im Einsatz, nicht nur am 14. Februar.', q: 'Seidenkissenbezug Maulbeerseide', produkt: dp('B0B45SFRGG') },
      { t: 'Briefpapier mit Umschlägen', price: U25, p: 'Und dann einen echten Liebesbrief schreiben. Der wird aufgehoben.', q: 'Briefpapier Set Siegelwachs', produkt: dp('B0GZP6YHQH') },
    ] },
    { id: 'zu-zweit', ic: '💞', jump: 'Für euch zwei', h: 'Für euch zwei', fact: "Schon im Februar kann an sonnigen Tagen ein Zitronenfalter fliegen: Er überwintert als fertiger Falter im Freien und übersteht dabei starken Frost.", ideas: [
      { t: 'Zwölf Dates in einer Box', price: U25, p: 'Der Valentinstag ist nur der Anfang: ein vorbereitetes Date für jeden Monat.', q: 'Date Box Paare', produkt: dp('B0DQM4JX9P') },
      { t: '3D-Handabdruck zu zweit', price: M, p: 'Eure Hände, zusammen abgeformt und ausgegossen. Hält länger als jede Rose.', produkt: dp('B088FZRTCG') },
      { t: 'Sternenhimmel für das Schlafzimmer', price: M, p: 'Ein kleiner Projektor wirft Sterne an die Decke. Licht aus, hinlegen, reden.', produkt: dp('B0DCYV6CD2') },
      { t: 'Schokoladen-Fondue', price: U25, p: 'Obst schneiden, Schokolade schmelzen, Licht dimmen. Fertig ist das Date.', q: 'Schokoladenfondue Set', produkt: dp('B009K1IGNS') },
      { t: 'Spiel für Paare', price: U25, p: '60 Mini-Spiele für einen Abend mit viel Gelächter.', q: 'Spiel für Paare', produkt: dp('B0HG4BK6RZ'), also: { href: 'https://app.schmetterlingsfutter.de/?zeig=spielen', label: 'Gratis: Spiele in der App' } },
      { t: 'Massageöl für zwei', price: U25, p: 'Das Geschenk ist eigentlich die Massage. Das Öl ist nur die Ausrede.', q: 'Massageöl Set Paare', produkt: dp('B0FLNVDL81') },
      { t: 'Date-Würfel', price: U25, p: 'Würfeln, was ihr heute unternehmt. Schluss mit „Was wollen wir machen?“.', produkt: dp('B0GRWP3XPX') },
      { t: 'Album für euer Jahr', price: U25, p: 'Ab dem 14. Februar füllt ihr es gemeinsam – ein Foto pro Woche.', q: 'Fotoalbum zum Einkleben Paar', produkt: dp('B00SL6I2WI') },
    ] },
    { id: 'persoenlich', ic: '🖼️', jump: 'Mit Foto & Erlebnis', h: 'Mit eurem Foto oder als Erlebnis', intro: 'Persönliches wird oft erst nach der Bestellung angefertigt. Plane dafür Zeit ein und schau vor dem Kauf auf die Lieferzeit.', ideas: [
      { t: 'Poster oder Acrylbild mit eurem Foto', p: 'Das Bild, das seit Monaten nur im Handy liegt, bekommt einen Platz an der Wand.', partner: pl('monDesire'), label: 'Zu monDesire' },
      { t: 'Euer Foto als Kunstportrait', p: 'Aus einem Foto wird ein KI-Kunstportrait, zum Beispiel als Poster.', partner: pl('MyHappyMoments'), label: 'Zu MyHappyMoments' },
      { t: 'Diamant mit Botschaft', p: 'Ein echter Diamant mit eurer persönlichen Nachricht. Etwas für die ganz große Geste.', partner: pl('Geschenkdiamant'), label: 'Zu Geschenkdiamant' },
      { t: 'Zusammen abheben', p: 'Indoor-Fallschirmspringen oder Surfen in Taufkirchen bei München. Gut für Paare, die lieber etwas erleben.', partner: pl('Jochen Schweizer Arena'), label: 'Zur Jochen Schweizer Arena' },
    ] },
    { id: 'selber-machen', ic: '✂️', jump: 'Selber machen', h: 'Valentinstag-Geschenke selber machen', intro: 'Kostet wenig und ist trotzdem das, was in der Schublade aufgehoben wird.', steps: [
      '<b>Glas mit 14 Gründen.</b> Schreib 14 Zettel: „Ich liebe an dir, dass …“. Je genauer, desto schöner. „Dass du mir immer den letzten Bissen lässt“ schlägt „dass du lieb bist“.',
      '<b>Wurststrauß.</b> Mini-Salamis, Käsewürfel und kleine Brezeln auf Holzspieße stecken, in Papier wickeln, Schleife drum. Der Blumenstrauß für alle, die lieber essen.',
      '<b>Öffne-mich-wenn-Briefe.</b> Fünf Umschläge: „… wenn du mich vermisst“, „… wenn du einen schlechten Tag hast“, „… wenn wir gestritten haben“, „… wenn du lachen willst“, „… an unserem Jahrestag“.',
      '<b>Eure Playlist mit Beipackzettel.</b> Zehn Lieder, zu jedem ein Satz, warum es zu euch gehört.',
      '<b>Schnitzeljagd durch die Wohnung.</b> Fünf Hinweise an fünf Orte mit Erinnerung, am Ende wartet das Frühstück. Für unterwegs gibt es die <a href="https://app.schmetterlingsfutter.de/?zeig=jagd">Schnitzeljagd in der App</a>.',
      '<b>Gutscheine für Liebesdienste.</b> Massage, Abwasch, ein Abend ohne Handy. Von Hand geschrieben oder mit den <a href="https://app.schmetterlingsfutter.de/?zeig=gutscheine">Liebes-Gutscheinen in der App</a>.',
    ], ideas: [
      { t: 'Buch zum Ausfüllen', price: U25, p: 'Für alle, denen der Anfang schwerfällt: Die Satzanfänge stehen schon da, du ergänzt den Rest.', q: 'Was ich an dir liebe Buch zum Ausfüllen', produkt: dp('3742323741') },
      { t: 'Gutscheinheft für Paare', price: U25, p: 'Zwölf kleine Versprechen. Einlösen ist Pflicht.', q: 'Gutscheinbuch für Paare', produkt: dp('B0DM9JWV7J') },
    ] },
    { id: 'sprueche', ic: '💌', jump: 'Sprüche', h: 'Valentinstag-Sprüche für WhatsApp', intro: 'Alle selbst geschrieben. Antippen, Kontakt auswählen, abschicken.', spr: [
      'Du bist mein Lieblingsgrund, nach Hause zu kommen.', 'Heute ist Valentinstag. Ich mag dich aber auch an Dienstagen.', 'Mit dir ist sogar Sonntag zu kurz.',
      'Ich würde dich wieder ansprechen. Jedes Mal.', 'Mein Herz hat nachgezählt: Du bist immer noch die Nummer eins.', 'Alles Liebe zum Valentinstag. Der Rest von mir gehört dir sowieso schon.',
      'Neben dir wird aus einem normalen Tag einer, den ich behalten will.', 'Danke, dass du bleibst, auch wenn ich morgens noch nicht spreche.',
    ] },
    { id: 'sprueche-lustig', ic: '😄', h: 'Lustige Sprüche zum Valentinstag', spr: [
      'Rosen sind rot, Veilchen sind blau, der Müll steht noch hier, das weißt du genau.', 'Ich liebe dich mehr als Pommes. Aber frag mich nicht, wenn ich Hunger habe.', 'Du bekommst heute mein Herz. Die Decke bleibt bei mir.',
      'Wir passen zusammen wie Socken aus dem Trockner: nicht ganz gleich, aber ein Paar.', 'Andere kriegen Blumen. Du kriegst mich. Umtausch ausgeschlossen.', 'Ich teile mit dir mein Leben und fast alle meine Snacks.',
    ] },
    { id: 'fernbeziehung', ic: '📮', jump: 'Fernbeziehung', h: 'Valentinstag in der Fernbeziehung', intro: 'Am Sonntag kommt in der Regel keine Post. Was am 14. Februar da sein soll, muss also spätestens am Samstag ankommen. Schreib „Erst am 14. öffnen“ drauf.', ideas: [
      { t: 'Zeitkapsel aufs Handy', p: 'Eine Botschaft, die sofort ankommt, sich aber erst später öffnet. Schickst du sie am <b>7. Februar</b>, kannst du als Öffnungszeit <b>Sonntag, 14. Februar, 19 Uhr</b> wählen. Kostenlos, ihr müsst nur vorher eure Handys verbinden.', app: 'Zeitkapsel in der App' },
      { t: 'Das Wenn-Buch', price: U25, p: 'Ein Buch zum Selbstgestalten für die Tage, an denen ihr euch nicht seht.', q: 'Briefe öffnen wenn Buch', produkt: dp('3968950232') },
      { t: 'Dasselbe kochen, zusammen essen', p: 'Gleiches Rezept, gleicher Einkaufszettel, Videoanruf an. Stoßt gemeinsam an. Danach eine Runde <a href="/fragen-fuer-paare/">Fragen für Paare</a>.' },
      { t: 'Zusammen spielen, getrennt sitzen', p: 'Mit verbundenen Handys spielt ihr in der App gegeneinander, egal wie weit ihr auseinander seid.', app: 'Spiele öffnen' },
      // 24.12.2026 (Mo 12:34 „ja wenn du das empfiehlst!“): Verweis auf die Themenreise der App (3.81.0), auch bei spiele und werWuerdeEher. Start am 8.2. = Tag 7 am 14.2. (js/themenreise.js: Tag 1 ist der Starttag). S-SF-PREMIUM-20261224
      { t: 'Sieben Tage „Nah trotz Ferne“', p: 'Eine Themenreise in der App: jeden Tag ein Impuls aus der Forschung, eine Frage an euch beide und eine kleine Übung. Startet am <b>Montag, 8. Februar</b>, dann fällt Tag 7 auf den Valentinstag. Kostenlos.', href: 'https://app.schmetterlingsfutter.de/?zeig=fernbeziehung', label: 'Themenreise öffnen' },
    ], spr: [
      'Zwischen uns liegen Kilometer. Zwischen unseren Gedanken keiner.', 'Heute stoße ich mit dem Bildschirm an. Bald wieder mit dir.',
    ] },
    { id: 'zu-hause', ic: '🕯️', jump: 'Abend zu Hause', h: 'Ein Abend zu Hause', fact: "Und die Schmetterlinge im Bauch? Das Kribbeln kommt von Stresshormonen wie Adrenalin, die bei Verliebtheit ausgeschüttet werden – der Körper ist in freudiger Alarmbereitschaft.", steps: [
      '<b>Handys weg, Kerzen an.</b> Eine Stunde ohne Bildschirm ist schon ein Geschenk.',
      '<b>Zusammen etwas Neues kochen.</b> Nicht einer für den anderen, sondern beide gemeinsam.',
      '<b>Eure Geschichte erzählen.</b> „Was war dein erster Eindruck von mir?“ – mehr davon bei den <a href="/fragen-fuer-paare/">Fragen für Paare</a>.',
      '<b>Eine Runde spielen.</b> Zum Beispiel „Zwei Wahrheiten, eine Lüge“ – mehr Ideen bei den <a href="/spiele-fuer-paare/">Spielen für Paare</a>. Wer verliert, schuldet einen kleinen Liebesdienst.',
      '<b>Drei Dinge aufschreiben</b>, die ihr am anderen liebt – und sie euch vorlesen.',
    ] },
    { id: 'last-minute', ic: '⏰', jump: 'Last Minute', h: 'Last Minute, aber von Herzen', ideas: [
      { t: 'Frühstück ans Bett', price: U25, p: 'Sonntag ist der perfekte Tag dafür. Ein Tablett mit Füßen rettet die Bettwäsche, Brötchen holen reicht als Vorbereitung.', q: 'Frühstückstablett Bett', produkt: dp('B00KYMJLJK') },
      { t: 'Liebesbotschaft aufs Handy', p: 'Ein liebevoller Spruch, ein gekritzeltes Herz oder ein Gedicht – in der App in Sekunden geschickt.', href: 'https://app.schmetterlingsfutter.de/?zeig=schicken', label: 'Botschaft schicken' },
      { t: 'Gutschein für einen Tag nach deinem Plan', p: 'Selbst geschrieben auf eine schöne Karte. Wird garantiert eingelöst.', href: 'https://app.schmetterlingsfutter.de/?zeig=gutscheine', label: 'Gutschein in der App' },
    ] },
    { id: 'plan', ic: '🗓️', jump: 'Zeitplan', h: 'Wann du was erledigst', steps: [
      '<b>Bis Ende Januar:</b> alles mit Gravur, Foto oder Namen bestellen.',
      '<b>Sonntag, 7. Februar:</b> Zeitkapsel verschicken, damit sie sich genau am Valentinstag öffnet. Tisch reservieren.',
      '<b>Bis Mittwoch, 10. Februar:</b> Päckchen in die Post geben. Bei Fernbeziehung ins Ausland deutlich früher.',
      '<b>Samstag, 13. Februar:</b> Einkaufen und Blumen holen. Am Sonntag haben die meisten Geschäfte zu.',
      '<b>Sonntag, 14. Februar:</b> Frühstück ans Bett. Der Rest ergibt sich.',
    ] },
  ],
  app: { h: 'Nie wieder den Valentinstag vergessen', p: '<b>Schmetterlingsfutter</b> erinnert dich an Valentinstag, Jahrestag und Geburtstage – und liefert Ideen für jeden Tag dazwischen. Kostenlos, ohne Abo, ohne Anmeldung.', btn: 'App kostenlos öffnen' },
  disclose: '* Werbung / Partnerlink: Kaufst du darüber ein, bekommen wir eine kleine Provision. Am Preis ändert sich für dich nichts. Als Amazon-Partner verdienen wir an qualifizierten Verkäufen. Die Links im Abschnitt „Mit eurem Foto oder als Erlebnis“ laufen über die Partnernetzwerke AdCell (firstlead GmbH) und Awin (AWIN AG); dabei setzt das Netzwerk beim Klick ein Cookie, um den Kauf zuzuordnen. Mehr dazu in der Datenschutzerklärung. Die Ideen wählen wir selbst aus. Budget-Angaben sind grobe Einordnungen, keine Preise.',
  faq: [
    ['Wann ist Valentinstag 2027?', 'Am Sonntag, 14. Februar 2027. Der Valentinstag ist jedes Jahr am 14. Februar.'],
    ['Ist der Valentinstag ein Feiertag?', 'Nein, in Deutschland ist er kein gesetzlicher Feiertag. 2027 haben trotzdem viele frei, weil er auf einen Sonntag fällt.'],
    ['Bekomme ich am Sonntag, 14. Februar 2027, noch Blumen?', 'Oft ja, aber nur für kurze Zeit. Ob und wie lange Blumenläden sonntags öffnen dürfen, regelt jedes Bundesland selbst. Ruf vorher an oder hol den Strauß am Samstag.'],
    ['Was schenkt man einem Mann zum Valentinstag?', 'Etwas, das er benutzt und das trotzdem von dir erzählt: ein Schlüsselanhänger mit eurem Foto, ein personalisiertes Portemonnaie oder ein gemeinsamer Abend nach seinem Plan. Der Wurststrauß geht auch.'],
    ['Muss man zum Valentinstag etwas schenken?', 'Nein. Viele Paare feiern lieber mit Zeit als mit Geschenken. Sprecht vorher kurz ab, was ihr euch vorstellt – dann ist niemand enttäuscht.'],
    ['Was schenke ich, wenn wir erst ein paar Wochen zusammen sind?', 'Etwas Kleines: gute Schokolade, eine Karte mit ehrlichen Zeilen oder ein gemeinsames Date. Große Geschenke haben Zeit.'],
    ['Woher kommt der Valentinstag?', 'Der 14. Februar war schon früh der Gedenktag des heiligen Valentin. Zum Tag der Liebenden wurde er wahrscheinlich durch den englischen Dichter Geoffrey Chaucer, der um 1382 Vögel am Valentinstag ihre Partner wählen ließ (<a href="https://www.lmu.de/de/newsroom/newsuebersicht/news/ueber-den-ursprung-des-valentinstags-ab679482.html" target="_blank" rel="noopener">LMU München</a>). In Deutschland wurde er erst nach dem Zweiten Weltkrieg bekannt.'],
    ['Was kann ich am Valentinstag mit wenig Geld machen?', 'Ein selbst gekochtes Essen, ein Spaziergang zu eurem Lieblingsort, ein handgeschriebener Brief oder ein Spieleabend. Das wirkt oft mehr als ein teures Geschenk.'],
  ],
  script: `(function(){var e=document.getElementById('count');if(!e)return;var n=new Date();var y=n.getFullYear();var v=new Date(y,1,14);if(n>new Date(y,1,15))v=new Date(y+1,1,14);var t=Math.ceil((v-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);
e.innerHTML=t<=0?'💘 Heute ist Valentinstag!':'Noch <span>'+t+'</span> '+(t===1?'Tag':'Tage')+' bis zum Valentinstag';})();`,
};

const QS = {
  kennenlernen: [
    'Was war dein erster Eindruck von mir – ehrlich?', 'Womit kann man dir einen ganz normalen Tag retten?', 'Welches Essen erinnert dich an deine Kindheit?',
    'Was machst du an einem freien Sonntag am liebsten?', 'Welcher Ort fühlt sich für dich nach Zuhause an?', 'Worüber könntest du stundenlang reden?',
    'Welches Lied hörst du heimlich in Dauerschleife?', 'Was war der beste Rat, den du je bekommen hast?', 'Bist du eher Frühaufsteher oder Nachteule?',
    'Welche kleine Sache bringt dich zuverlässig zum Lachen?', 'Wie hast du dir als Kind dein Erwachsenenleben vorgestellt?', 'Worauf bist du stolz, obwohl es kaum jemand weiß?',
  ],
  tief: [
    'Wann hast du dich zuletzt so richtig verstanden gefühlt?', 'Was hat dich mehr geprägt, als du anderen zeigst?', 'Wovor hast du Angst, worüber du selten sprichst?',
    'Was bedeutet Vertrauen für dich ganz konkret?', 'Woran merkst du, dass es dir nicht gut geht – und was hilft dir dann?', 'Welche Entscheidung würdest du heute anders treffen?',
    'Wofür bist du in deinem Leben am dankbarsten?', 'Was möchtest du an dir selbst noch lernen?', 'Wie zeigst du Liebe – und wie bekommst du sie am liebsten?',
    'Welcher Moment mit mir hat dich besonders berührt?', 'Was sollte ich über dich wissen, wonach ich noch nie gefragt habe?', 'Was gibt dir das Gefühl, sicher zu sein?',
  ],
  lustig: [
    'Welche Superkraft hättest du gern – aber nur eine ziemlich nutzlose?', 'Wenn wir eine Kochshow hätten: Wie hieße sie?', 'Welches Tier wäre ich – und warum?',
    'Was war dein peinlichster Moment in der Schule?', 'Welche Serie würdest du nie zugeben, gern zu schauen?', 'Wenn unser Leben ein Film wäre: Wer spielt uns?',
    'Welches Gericht könntest du ein Jahr lang jeden Tag essen?', 'Welche Regel würdest du einführen, wenn du einen Tag lang Kanzlerin oder Kanzler wärst?', 'Welche seltsame Angewohnheit kennst du von mir?',
    'Mit welcher berühmten Person würdest du gern einen Tag tauschen?', 'Wie würdest du als Wrestler heißen?', 'Welcher Gegenstand in unserer Wohnung hätte die meisten Geschichten zu erzählen?',
  ],
  lange: [
    'Welcher gemeinsame Moment fällt dir als Erstes ein, wenn du an uns denkst?', 'Was mache ich, das dir guttut – vielleicht ohne dass ich es merke?', 'Was hat sich an uns zum Guten verändert, seit wir zusammen sind?',
    'Was sollten wir wieder öfter machen?', 'Worauf freust du dich gerade am meisten?', 'Was beschäftigt dich zurzeit, worüber wir noch nicht gesprochen haben?',
    'Welches Hobby würdest du gern mit mir ausprobieren?', 'Welche unserer Gewohnheiten möchtest du nie aufgeben?', 'Wann warst du zuletzt richtig stolz auf mich?',
    'Wie sähe für dich ein perfekter gemeinsamer Tag aus?', 'Was wünschst du dir von mir, wenn du einen schlechten Tag hast?', 'Was haben wir zusammen geschafft, das allein schwer gewesen wäre?',
  ],
  zukunft: [
    'Wo siehst du uns in fünf Jahren?', 'Welche Reise wollen wir unbedingt zusammen machen?', 'Wie stellst du dir unser Zuhause in zehn Jahren vor?',
    'Was möchtest du einmal im Leben erleben?', 'Welche Tradition wollen wir zusammen anfangen?', 'Was ist dir bei Geld wichtig – sparen, genießen oder beides?',
    'Wie möchtest du alt werden?', 'Welche Rolle sollen Freunde und Familie in unserem Leben spielen?', 'Was nehmen wir uns für das nächste Jahr vor?',
    'Gibt es einen Traum, den du noch nie ausgesprochen hast?', 'Welches Haustier hätten wir, wenn alles möglich wäre?', 'Was soll man in 30 Jahren über uns erzählen?',
  ],
  eher: [
    'Wer von uns würde sich eher auf dem Weg zu einem neuen Ort verlaufen?', 'Wer von uns würde eher bei einem Liebesfilm weinen?', 'Wer von uns würde eher spontan einen Flug buchen?',
    'Wer von uns würde eher beim Brettspiel schummeln?', 'Wer von uns würde eher mit Fremden ins Gespräch kommen?', 'Wer von uns würde eher das letzte Stück Pizza essen?',
    'Wer von uns würde eher ein Haustier mitbringen, ohne zu fragen?', 'Wer von uns würde eher als Erstes einschlafen?', 'Wer von uns würde eher eine Quizshow gewinnen?',
    'Wer von uns würde eher einen Jahrestag vergessen?',
  ],
  // 10.12.2026: eigener Abschnitt für die Suche „Fragen an den Partner“ (Auftrag Mo, S-SF-SEO-KEYWORDS-20261210)
  partner: [
    'Was wolltest du mich schon immer mal fragen?', 'Wofür sollte ich mich öfter bei dir bedanken?', 'Was an mir hat dich am Anfang überrascht?',
    'In welchem Moment hast du gemerkt, dass du mich magst?', 'Was kann ich tun, damit du dich nach einem langen Tag wohlfühlst?', 'Worüber streiten wir, obwohl es uns eigentlich gar nicht wichtig ist?',
    'Welche Erinnerung an uns würdest du nie hergeben?', 'Was soll ich über deine Familie wissen, das du selten erzählst?', 'Was wünschst du dir für unser nächstes Jahr?',
    'Was liebst du an uns, das andere vielleicht gar nicht sehen?',
  ],
};
const ALLQ = Object.values(QS).flat();

const fragen = {
  slug: 'fragen-fuer-paare', ic: '💬', crumb: 'Fragen für Paare', date: '2026-12-10', month: 'Dezember 2026',
  title: 'Fragen für Paare: ' + ALLQ.length + ' Fragen an den Partner – tiefgründig und lustig | Schmetterlingsfutter',
  desc: ALLQ.length + ' Fragen für Paare und Fragen an den Partner: zum Kennenlernen, tiefgründig, lustig, über die Zukunft und „Wer würde eher“. Mit Zufallsfrage für heute Abend.',
  h1: 'Fragen für Paare',
  ogTitle: ALLQ.length + ' Fragen für Paare – und eine Zufallsfrage für heute Abend',
  lead: 'Ob frisch verliebt oder seit Jahren zusammen: Gute Fragen bringen euch ins Gespräch – und oft zu Antworten, mit denen keiner gerechnet hat.',
  top: `<div class="zufall" aria-live="polite"><p class="frage" id="frage">${ALLQ[0]}</p><div class="row"><button class="pill" id="next" type="button">Nächste Frage 🎲</button><a class="pill ghost" id="wa" href="https://wa.me/?text=" target="_blank" rel="noopener">Per WhatsApp fragen</a></div></div>`,
  sections: [
    { id: 'kennenlernen', ic: '🌱', jump: 'Kennenlernen', h: 'Fragen zum Kennenlernen', fact: "In Deutschland leben rund 3.700 Schmetterlingsarten – davon sind nur etwa 190 Tagfalter. Die meisten Falter fliegen nachts, und kaum jemand kennt sie. Bei Menschen lohnt sich das genaue Hinsehen auch.", intro: 'Leicht und neugierig – ideal für die ersten Dates.', qs: QS.kennenlernen },
    { id: 'an-den-partner', ic: '💌', jump: 'An den Partner', h: 'Fragen an den Partner', intro: 'Fragen, die du deinem Partner oder deiner Partnerin direkt stellen kannst – auch wenn ihr euch schon lange kennt.', qs: QS.partner },
    { id: 'tiefgruendig', ic: '🌙', jump: 'Tiefgründig', h: 'Tiefgründige Fragen', intro: 'Für ruhige Abende. Nehmt euch Zeit, und überspringen ist immer erlaubt.', qs: QS.tief },
    { id: 'lustig', ic: '😄', jump: 'Lustig', h: 'Lustige Fragen', qs: QS.lustig },
    { id: 'lange-zusammen', ic: '🗺️', jump: 'Lange zusammen', h: 'Für Paare, die schon lange zusammen sind', fact: "Manche Falter kehren über Generationen an dieselben Orte zurück. Der Admiral etwa zieht im Herbst nach Süden, seine Nachkommen kommen im Frühling wieder.", intro: 'Auch nach Jahren gibt es Neues zu entdecken.', qs: QS.lange },
    { id: 'zukunft', ic: '✨', jump: 'Zukunft', h: 'Fragen über eure Zukunft', qs: QS.zukunft },
    { id: 'wer-wuerde-eher', ic: '🎲', jump: 'Wer würde eher', h: 'Wer von uns würde eher …', intro: 'Beide zeigen gleichzeitig auf sich oder den anderen – und dann wird diskutiert. Mehr davon, auch fürs Schuhspiel zur Hochzeit: <a href="/wer-wuerde-eher/">Wer würde eher? Fragen für Paare</a>.', qs: QS.eher },
    { id: 'so-gehts', ic: '💡', h: 'So wird daraus ein schöner Abend', steps: [
      '<b>Handys weg</b> – oder nur eins, für die Zufallsfrage oben.', '<b>Abwechselnd fragen</b>, und beide antworten.',
      '<b>Nachfragen statt bewerten.</b> „Wie meinst du das?“ bringt mehr als jeder Kommentar.', '<b>Nichts erzwingen.</b> Wer eine Frage nicht beantworten mag, überspringt sie.',
    ] },
    { id: 'naechster-abend', ic: '🃏', jump: 'Für den nächsten Abend', h: 'Für den nächsten Abend', ideas: [
      { t: 'Fragekarten zum Anfassen', price: U25, p: 'Eine Box mit Karten für den Tisch – schön für Abende, an denen das Handy ganz wegbleiben soll.', q: 'Fragekarten für Paare', produkt: dp('B0CYTH3Y2S') },
      { t: 'Paar-Buch zum Ausfüllen', price: U25, p: 'Ihr beantwortet Fragen schriftlich und habt am Ende ein Buch über euch.', q: 'Buch zum Ausfüllen für Paare', produkt: dp('B0F43WWWLS') },
      { t: 'Spiele zu zweit', p: 'Zwei Wahrheiten und eine Lüge, Satz für Satz, Schmetterlinge fangen: In der App spielt ihr an einem Handy oder auf zwei. Kostenlos.', app: 'Jetzt spielen' },
    ] },
  ],
  app: { h: 'Wie gut kennst du deinen Schatz?', p: 'In <b>Schmetterlingsfutter</b> spielt ihr zu zweit, stellt euch Fragen und schickt euch kleine Botschaften. Wer verliert, schuldet einen kleinen Liebesdienst. Kostenlos.', btn: 'App kostenlos öffnen' },
  faq: [
    ['Welche Fragen kann ich meinem Partner stellen?', 'Am besten offene Fragen, auf die man nicht nur mit Ja oder Nein antworten kann: über Erinnerungen, Wünsche und kleine Dinge im Alltag. Oben findest du zehn Fragen an den Partner und viele mehr nach Themen sortiert.'],
    ['Welche Fragen eignen sich für das erste Date?', 'Leichte, offene Fragen: Hobbys, Lieblingsorte, Kindheitserinnerungen. Tiefe Fragen lieber erst, wenn ihr euch wohlfühlt.'],
    ['Was sind die 36 Fragen zum Verlieben?', 'Ein Fragenkatalog aus einer Studie des Psychologen Arthur Aron von 1997: Zwei Menschen stellen sich abwechselnd immer persönlichere Fragen und fühlen sich danach deutlich verbundener. Unsere Listen funktionieren nach demselben Prinzip – von leicht zu tief.'],
    ['Wie oft sollten Paare solche Gespräche führen?', 'Es gibt kein Muss. Manche Paare machen einen festen Abend pro Woche oder Monat daraus – schon eine Frage beim Abendessen wirkt.'],
    ['Was, wenn eine Frage unangenehm wird?', 'Dann einfach überspringen. Es geht nicht um richtige Antworten, sondern darum, sich besser zu verstehen. Später kann man immer noch darauf zurückkommen.'],
  ],
  script: `(function(){var Q=${JSON.stringify(ALLQ)};var f=document.getElementById('frage'),b=document.getElementById('next'),w=document.getElementById('wa'),i=0,last=-1;
function set(k){f.textContent=Q[k];w.href='https://wa.me/?text='+encodeURIComponent(Q[k]+' 🦋 Mehr Fragen: https://schmetterlingsfutter.de/fragen-fuer-paare/');}
function next(){var k;do{k=Math.floor(Math.random()*Q.length)}while(k===last&&Q.length>1);last=k;set(k);}
b.addEventListener('click',next);next();})();`,
};

// 23.12.2026: App-Seite für die Würfelwiese (eigene Android-App, seit Dezember 2026 im Play Store). Auftrag Mo: „mach Würfelwiese bekannt, trag überall ein wie die anderen Apps!“
const WIESE_PLAY = 'https://play.google.com/store/apps/details?id=de.mojamba.wuerfelwiese';
const WIESE_WEB = 'https://app.schmetterlingsfutter.de/wuerfelwiese/';
const wieseKnoepfe = `<p style="display:flex;flex-wrap:wrap;gap:10px;margin:18px 0"><a class="pill" href="${WIESE_PLAY}" target="_blank" rel="noopener">Kostenlos bei Google Play <span aria-hidden="true">→</span></a> <a class="pill ghost" href="${WIESE_WEB}">Im Browser spielen <span aria-hidden="true">→</span></a></p>`;
const wuerfel = {
  slug: 'wuerfelwiese', ic: '🎲', crumb: 'Würfelwiese', date: '2026-12-23', month: 'Dezember 2026',
  title: 'Würfelwiese: kostenloses Würfelspiel für zwei | Schmetterlingsfutter',
  desc: 'Würfelwiese ist das kostenlose Würfelspiel für zwei: fünf Würfel, dreizehn Zeilen, ein Handy. Für Android bei Google Play und direkt im Browser.',
  h1: 'Würfelwiese: das Würfelspiel für zwei',
  lead: 'Fünf Würfel, dreizehn Zeilen, ihr zwei. Würfelt abwechselnd an <b>einem Handy</b>, in der App oder direkt im Browser. Kostenlos und ohne Konto.',
  meta: 'Aus Handy-Zeit wird Zweisamkeit!',
  top: wieseKnoepfe,
  appLd: { '@type': 'MobileApplication', name: 'Würfelwiese: Würfeln zu zweit', operatingSystem: 'Android', applicationCategory: 'GameApplication', installUrl: WIESE_PLAY },
  sections: [
    { id: 'spielen', ic: '📱', jump: 'So spielt ihr', h: 'An einem Handy oder auf zwei', ideas: [
      { t: 'An einem Handy', p: 'Ihr würfelt abwechselnd und gebt das Handy weiter. In der Android-App geht das auch ohne Internet.' },
      { t: 'Auf zwei Handys', p: 'Öffnet die <a href="https://app.schmetterlingsfutter.de/wuerfelwiese/">Würfelwiese im Browser</a> und schickt eurem Schatz den Einladungs-Link. Es geht auch in der Paar-App Schmetterlingsfutter.', app: 'Schmetterlingsfutter öffnen' },
    ] },
    { id: 'regeln', ic: '📖', jump: 'Regeln', h: 'Die Regeln in einer Minute', steps: [
      '<b>Bis zu dreimal würfeln.</b> Tippe die Würfel an, die du behalten willst.',
      '<b>Eine freie Zeile wählen.</b> Die Punkte rechnet der Block für dich aus.',
      '<b>Passt nichts?</b> Dann eine Zeile streichen, sie zählt null Punkte.',
      '<b>Nach dreizehn Zeilen</b> gewinnt die höhere Summe.',
    ] },
    { id: 'punkte', ic: '✍️', jump: 'Punkte', h: 'Was bringt wie viele Punkte?', ideas: [
      { t: 'Einser bis Sechser', p: 'Die Summe dieser Augen. Ab 63 Punkten gibt es 35 Punkte Bonus.' },
      { t: 'Dreierpasch und Viererpasch', p: 'Drei oder vier gleiche Würfel, es zählen alle Augen.' },
      { t: 'Full House', p: 'Drei gleiche und zwei gleiche, 25 Punkte.' },
      { t: 'Kleine Straße', p: 'Vier in Folge, 30 Punkte.' },
      { t: 'Große Straße', p: 'Fünf in Folge, 40 Punkte.' },
      { t: 'Fünf Gleiche', p: '50 Punkte.' },
      { t: 'Chance', p: 'Passt immer, es zählen alle Augen.' },
    ] },
  ],
  app: { h: 'Noch mehr Spiele für euch zwei', p: 'Die Würfelwiese kommt aus <b>Schmetterlingsfutter</b>, der kostenlosen App für Paare: mit weiteren Spielen, Paarfragen und kleinen Liebesbotschaften.', btn: 'Schmetterlingsfutter öffnen' },
  faq: [
    ['Kostet die Würfelwiese etwas?', 'Nein. Die App ist kostenlos und braucht kein Konto.'],
    ['Gibt es die Würfelwiese fürs iPhone?', 'Als eigene App gibt es sie nur für Android. Auf dem iPhone spielt ihr sie <a href="' + WIESE_WEB + '">direkt im Browser</a>, ohne Installation.'],
    ['Kann man auf zwei Handys spielen?', 'Ja, <a href="https://app.schmetterlingsfutter.de/wuerfelwiese/">direkt im Browser</a>: Einer schickt den Einladungs-Link, der andere öffnet ihn. Es geht auch in der kostenlosen Paar-App <a href="https://app.schmetterlingsfutter.de/?zeig=wuerfel">Schmetterlingsfutter</a>.'],
    ['Welche Daten braucht die App?', 'Wenn ihr an einem Handy spielt, bleiben Namen und Spielstand auf dem Gerät. Einzelheiten zur Android-App stehen in der <a href="https://app.schmetterlingsfutter.de/datenschutz-wuerfelwiese.html">Datenschutzerklärung der Würfelwiese</a>.'],
  ],
  disclose: 'Auf dieser Seite gibt es keine Partnerlinks.',
};

// 10.12.2026: neue Seite für die Suche „Spiele für Paare“ (rund 2.900 Suchen/Monat laut OpenRush, Auftrag Mo, S-SF-SEO-KEYWORDS-20261210)
const spiele = {
  slug: 'spiele-fuer-paare', ic: '🎲', crumb: 'Spiele für Paare', date: '2026-12-10', month: 'Dezember 2026',
  title: 'Spiele für Paare: ohne Material, für zu Hause und aufs Handy | Schmetterlingsfutter',
  desc: 'Spiele für Paare: sofort spielbar ohne Material, mit Stift und Zettel, als kostenlose App fürs Handy und für Abende zu Hause. Auch für Fernbeziehungen.',
  h1: 'Spiele für Paare',
  ogTitle: 'Spiele für Paare – von „sofort, ohne alles“ bis Spieleabend',
  lead: 'Ein Spiel zu zweit macht aus einem normalen Abend etwas Besonderes. Hier findet ihr <b>Spiele für Paare</b>, die sofort gehen, ein paar mit Stift und Zettel, Spiele fürs Handy und Ideen für den nächsten Spieleabend.',
  sections: [
    { id: 'ohne-material', ic: '🙌', jump: 'Ohne Material', h: 'Spiele für Paare ohne Material', intro: 'Geht überall: auf dem Sofa, im Auto, beim Warten im Restaurant.', ideas: [
      { t: 'Wer von uns würde eher …', p: 'Einer liest eine Frage vor, beide zeigen gleichzeitig auf sich oder den anderen. Die Diskussion danach ist der eigentliche Spaß.', href: '/wer-wuerde-eher/', label: 'Alle Fragen dazu' },
      { t: 'Zwei Wahrheiten, eine Lüge', p: 'Erzählt abwechselnd drei Dinge über euch – eins davon ist erfunden. Wer die Lüge findet, bekommt einen Punkt.' },
      { t: 'Wie gut kennst du mich?', p: 'Abwechselnd Fragen über sich selbst stellen: Lieblingsessen, erstes Konzert, größte Angst. Für jede richtige Antwort gibt es einen Punkt.', href: '/fragen-fuer-paare/', label: 'Fragen für Paare' },
      { t: 'Satz für Satz', p: 'Ihr erzählt gemeinsam eine Geschichte, jeder sagt abwechselnd nur einen Satz. Meist endet sie ganz anders als gedacht.' },
      { t: 'Ich packe meinen Koffer – für unsere Traumreise', p: 'Das bekannte Merkspiel, aber jeder packt etwas ein, das ihr auf eurer Traumreise braucht. Nebenbei plant ihr den nächsten Urlaub.' },
      { t: 'Ja-Nein-Verbot', p: 'Einer stellt Fragen, der andere darf nicht mit Ja oder Nein antworten. Wer es doch sagt, ist dran.' },
    ] },
    { id: 'stift-und-zettel', ic: '✏️', jump: 'Stift und Zettel', h: 'Mit Stift und Zettel', ideas: [
      { t: 'Wer bin ich?', p: 'Jeder schreibt eine berühmte Person auf einen Zettel und klebt ihn dem anderen an die Stirn. Mit Ja-Nein-Fragen wird geraten.' },
      { t: 'Stadt, Land, Fluss für Paare', p: 'Statt Stadt und Fluss nehmt ihr eigene Spalten: Date-Idee, Kosename, Reiseziel, Lied für uns.' },
      { t: 'Malen und Raten', p: 'Einer zeichnet einen gemeinsamen Moment, der andere muss erraten, welcher es ist.' },
      { t: 'Wunschzettel tauschen', p: 'Jeder schreibt drei kleine Wünsche für die nächste Woche auf. Dann zieht ihr gegenseitig einen und erfüllt ihn.' },
    ] },
    { id: 'handy', ic: '📱', jump: 'Fürs Handy', h: 'Spiele für Paare auf dem Handy', intro: 'In <b>Schmetterlingsfutter</b>, der kostenlosen App für Paare, spielt ihr an einem Handy oder auf zwei gekoppelten Handys. Ohne Abo und ohne Anmeldung. Wer verliert, schuldet einen kleinen Liebesdienst.', ideas: [
      { t: 'Zwei Wahrheiten, eine Lüge', p: 'Das Spiel von oben, mit Punkten und Revanche.', app: 'Jetzt spielen' },
      { t: 'Satz für Satz', p: 'Gemeinsam eine Geschichte schreiben, an einem Handy oder auf zwei.', app: 'Jetzt spielen' },
      { t: 'Würfelwiese', p: 'Das Würfelspiel für zwei: fünf Würfel, dreizehn Zeilen. In der Paar-App und als eigene kostenlose Android-App.', href: '/wuerfelwiese/', label: 'Zur Würfelwiese' },
      { t: 'Wanderzug und Königsflug', p: 'Brettspiel-Duell und das älteste Brettspiel der Welt – im Schmetterlings-Kleid.', app: 'Jetzt spielen' },
      { t: 'Gleichklang', p: 'Ihr tippt getrennt an, worauf ihr Lust habt. Angezeigt wird nur, was ihr beide wollt.', app: 'Jetzt spielen' },
      { t: 'Schnitzeljagd', p: 'Einer versteckt eine Überraschung, der andere folgt den Hinweisen, die sich nach und nach öffnen.', app: 'Jetzt spielen' },
    ] },
    { id: 'zuhause', ic: '🏠', jump: 'Spieleabend', h: 'Für den Spieleabend zu Hause', ideas: [
      { t: 'Brettspiel für zwei', price: M, p: 'Viele Brettspiele sind eigens für zwei Personen gemacht und dauern nur eine halbe Stunde.', q: 'Brettspiel für 2 Personen', produkt: dp('B0CSPMT47X') },
      { t: 'Kartenspiel für Paare', price: U25, p: 'Mit Aufgaben und Fragen, die nur zu zweit Sinn ergeben.', q: 'Kartenspiel für Paare', produkt: dp('B0HG4BK6RZ') },
      { t: 'Escape-Spiel für zu Hause', price: U25, p: 'Rätseln unter Zeitdruck zeigt, wie gut ihr als Team seid – ganz ohne Anfahrt.', q: 'Escape Room Spiel für zwei', produkt: dp('B09GR85FG9') },
      { t: 'Koop-Spiele für die Konsole', price: M, p: 'Spiele, die man nur gemeinsam schafft. Für Paare, die lieber im Team als gegeneinander spielen.', q: 'Koop Spiele 2 Spieler' },
      { t: 'Fragekarten für den Tisch', price: U25, p: 'Für Abende, an denen das Handy ganz wegbleiben soll.', q: 'Fragekarten für Paare', produkt: dp('B0CYTH3Y2S') },
      { t: 'Date-Würfel', price: U25, p: 'Würfeln, was ihr heute unternehmt – vom Picknick bis zum Spieleabend.', produkt: dp('B0GRWP3XPX') },
    ] },
    { id: 'fernbeziehung', ic: '🌍', jump: 'Fernbeziehung', h: 'Spiele für Paare in der Fernbeziehung', steps: [
      '<b>Zwei gekoppelte Handys.</b> In der App spielt ihr gegeneinander, auch wenn ihr in verschiedenen Städten seid.',
      '<b>Frage des Tages.</b> Jeden Abend eine Frage per Nachricht – aus unseren <a href="/fragen-fuer-paare/">Fragen für Paare</a>.',
      '<b>Gleichzeitig denselben Film schauen</b> und danach drei Fragen dazu stellen. Wer besser aufgepasst hat, gewinnt.',
      '<b>Satz für Satz per Nachricht.</b> Eine Geschichte, die über Tage wächst.',
      // 24.12.2026: Verweis auf die Themenreise der App, siehe valentin
      '<b>Sieben Tage „Nah trotz Ferne“.</b> Die <a href="https://app.schmetterlingsfutter.de/?zeig=fernbeziehung" target="_blank" rel="noopener">Themenreise in der App</a> bringt jeden Tag einen Impuls aus der Forschung, eine Frage an euch beide und eine kleine Übung.',
    ], fact: 'Der Distelfalter fliegt jedes Jahr aus Afrika bis nach Europa und zurück – rund 12.000 Kilometer, verteilt auf mehrere Generationen. Kein Falter schafft die Strecke allein, nur gemeinsam.' },
  ],
  app: { h: 'Spiele zu zweit – kostenlos', p: 'In <b>Schmetterlingsfutter</b> spielt ihr an einem Handy oder auf zwei, schickt euch kleine Botschaften und vergesst keinen Jahrestag mehr. Ohne Abo, ohne Anmeldung.', btn: 'App kostenlos öffnen' },
  faq: [
    ['Welche Spiele kann man als Paar ohne Material spielen?', '„Wer von uns würde eher“, „Zwei Wahrheiten, eine Lüge“, „Wie gut kennst du mich?“ und „Satz für Satz“. Ihr braucht nichts außer euch beiden.'],
    ['Gibt es eine kostenlose App mit Spielen für Paare?', 'Ja, zum Beispiel <a href="/">Schmetterlingsfutter</a>. Die App läuft im Browser auf Android und iPhone und ist für Android auch im Google Play Store. Ohne Abo und ohne Anmeldung.'],
    ['Welche Spiele eignen sich für eine Fernbeziehung?', 'Spiele über zwei gekoppelte Handys, eine Frage des Tages per Nachricht oder eine Geschichte, die ihr Satz für Satz gemeinsam schreibt.'],
    ['Wie funktionieren die Links mit Sternchen?', 'Das sind Partnerlinks zu Amazon. Kaufst du darüber ein, bekommen wir eine kleine Provision. Für dich ändert sich nichts.'],
  ],
};

// 23.12.2026: neue Seite für „Wer würde eher Fragen“ mit Paar- und Hochzeitsabsicht (Auftrag Mo). Suchen/Monat laut OpenRush DE:
// wer würde eher fragen paare 170, … beziehung 110, … hochzeit 260, schuhspiel hochzeit fragen 390. Der große Begriff (6.600) meint meist Party und Trinkspiel.
// Die Fragen sind eigene und stehen bewusst NICHT im App-Spiel (js/kennen.js, WER): Wer weiterspielt, bekommt dort neue.
const WE = {
  alltag: [
    'den Einkaufszettel schreiben und ihn dann zu Hause liegen lassen', 'die leere Milchpackung zurück in den Kühlschrank stellen', 'die Spülmaschine noch einmal umräumen, weil es „so nicht geht“', 'beim Aufräumen alte Fotos finden und zwei Stunden hängen bleiben',
    'zehn Minuten vor der Abfahrt noch schnell duschen', 'jedes Paket sofort aufreißen', 'die Heizung heimlich höher drehen', 'beim Kochen jeden Topf benutzen, den ihr habt',
    'eine Nachricht im Kopf beantworten und sie nie abschicken', 'im Supermarkt mit drei Sachen mehr als geplant an der Kasse stehen', 'sonntags als Erstes wach sein', 'das Ladekabel vom anderen „ausleihen“',
    'die Gebrauchsanleitung wirklich lesen', 'bei der Parkplatzsuche die Ruhe bewahren', 'den Müll so lange stapeln, bis er von allein steht', 'den Handwerker anrufen, statt es selbst zu versuchen',
  ],
  lustig: [
    'jemandem zurückwinken, der gar nicht gemeint war', 'gegen eine Glastür laufen und sich bei ihr entschuldigen', 'dem Chef eine Nachricht schicken, die für den Schatz gedacht war', 'einen Witz erzählen und vor der Pointe selbst loslachen',
    'an einer Tür ziehen, auf der groß „Drücken“ steht', 'bei „Guten Appetit“ dem Kellner „Danke, ebenso“ antworten', 'den ganzen Tag mit dem Pullover auf links herumlaufen', 'im Zoo mehr Quatsch machen als die Affen',
    'eine Zombie-Apokalypse nur deshalb überleben, weil er oder sie verschlafen hat', 'sich beim Verstecken durch Kichern verraten', 'beim Karaoke das Mikrofon nicht mehr hergeben', 'einen Namen dreimal hören und trotzdem nachfragen müssen',
    'mit dem Staubsaugerroboter schimpfen', 'im Videoanruf minutenlang stumm geschaltet weiterreden', 'beim Bowling die Kugel nach hinten werfen', 'im Urlaub nach zwei Tagen mit falschem Akzent sprechen',
  ],
  beziehung: [
    'nach einem Streit den ersten Schritt machen', 'einen kleinen Zettel in die Jackentasche des anderen schmuggeln', 'das Datum vom ersten Kuss noch wissen', 'merken, dass der andere einen schlechten Tag hatte, bevor ein Wort fällt',
    'Suppe ans Bett bringen, wenn der andere krank ist', 'vor Freunden vom anderen schwärmen', 'das letzte Stück Kuchen freiwillig abgeben', 'ein ganzes Wochenende heimlich planen',
    'alte Nachrichten von euch noch einmal lesen', 'in der Schlange an der Kasse die Hand des anderen nehmen', 'beim Abschied am Bahnhof weinen', 'den Lieblingssatz des anderen übernehmen, ohne es zu merken',
    'einen neuen Kosenamen erfinden, der leider bleibt', 'nachgeben, obwohl er oder sie recht hat', 'zuerst „Ich vermisse dich“ schreiben', 'ein Foto von euch als Hintergrundbild einstellen',
  ],
  prickelnd: [
    'im Aufzug einen Kuss riskieren', 'mitten im Film das Interesse am Film verlieren', 'den anderen quer durch den Raum mit einem Blick nervös machen', 'zu einem Mitternachtsbad im See überreden',
    'eine Massage anbieten und nach zwei Minuten selbst eine wollen', 'beim ersten Date schon an den ersten Kuss gedacht haben', 'eine Nachricht schicken, bei der der andere rot wird', 'die Party früher verlassen wollen, um allein zu sein',
    'beim langsamen Lied zum Tanzen auffordern', 'sich für einen ganz normalen Dienstag schick machen', 'beim Gutenachtkuss „nur noch einen“ sagen', 'dem anderen beim Kochen von hinten die Arme um den Bauch legen',
  ],
  tief: [
    'für einen Traum in ein anderes Land ziehen', 'um Hilfe bitten, wenn es schwierig wird', 'eine große Entscheidung aus dem Bauch heraus treffen', 'einem Fremden den letzten Regenschirm schenken',
    'für die eigene Meinung aufstehen, auch wenn alle anderer Ansicht sind', 'einen sicheren Job für ein Herzensprojekt aufgeben', 'sich Sorgen machen und nichts davon sagen', 'nach Jahren noch einmal etwas ganz Neues lernen',
    'das Handy für eine Woche freiwillig weglegen', 'einem alten Freund nach langer Funkstille schreiben',
  ],
};
// Schuhspiel: ganze Fragen, weil sie laut vorgelesen werden. Nichts über frühere Beziehungen, Geld, Kinderwunsch oder Familienstreit – es hören alle Gäste zu.
const SCHUH = [
  'Wer hat den ersten Schritt gemacht?', 'Wer hat zuerst „Ich liebe dich“ gesagt?', 'Wer war beim ersten Date nervöser?', 'Wer wusste zuerst, dass es ernst ist?', 'Wer hat heute Morgen länger im Bad gebraucht?',
  'Wer hatte vor der Trauung mehr Lampenfieber?', 'Wer hat bei den Hochzeitsvorbereitungen öfter „Mach du mal“ gesagt?', 'Wer hätte die Ringe eher zu Hause vergessen?', 'Wer hat heute schon öfter geweint?', 'Wer hat das letzte Wort?',
  'Wer kocht besser?', 'Wer behauptet, besser zu kochen?', 'Wer fährt besser Auto?', 'Wer ist der schlimmere Beifahrer?', 'Wer findet zu Hause wirklich alles wieder?',
  'Wer braucht länger, um im Restaurant zu bestellen?', 'Wer schnarcht lauter?', 'Wer ist morgens besser gelaunt?', 'Wer kommt eher zu spät?', 'Wer lacht mehr über die eigenen Witze?',
  'Wer würde eher den ersten Hochzeitstag vergessen?', 'Wer würde eher ein verletztes Tier mit nach Hause bringen?', 'Wer würde in den Flitterwochen eher den Reisepass verlegen?', 'Wer würde eher eine Tanzstunde schwänzen?', 'Wer würde eher heimlich das letzte Stück Hochzeitstorte essen?',
  'Wer kann besser trösten?', 'Wer plant die schöneren Überraschungen?', 'Wer sagt öfter „Entschuldigung“?', 'Wer bringt den anderen öfter zum Lachen?', 'Wer hat heute das größere Glück gehabt?',
];
const WE_ALLE = Object.values(WE).flat().length + SCHUH.length;
const we = (k) => WE[k].map((x) => '… ' + x + '?');

const werWuerdeEher = {
  slug: 'wer-wuerde-eher', ic: '🙋', crumb: 'Wer würde eher? Fragen für Paare', date: '2026-12-23', month: 'Dezember 2026',
  title: 'Wer würde eher? ' + WE_ALLE + ' Fragen für Paare und Hochzeit | Schmetterlingsfutter',
  desc: WE_ALLE + ' „Wer würde eher“-Fragen für Paare: lustig, romantisch, prickelnd und tiefgründig. Dazu ' + SCHUH.length + ' Fragen fürs Schuhspiel auf der Hochzeit, zum Ausdrucken.',
  h1: 'Wer würde eher? Fragen für Paare',
  ogTitle: 'Wer würde eher? ' + WE_ALLE + ' Fragen für Paare und fürs Schuhspiel',
  lead: 'Lest eine Frage vor, zählt bis drei und zeigt <b>gleichzeitig</b> auf die Person, die gemeint ist. Seid ihr euch einig? Probiert es gleich hier aus: zehn Fragen, dann seht ihr euer Ergebnis.',
  top: `<div class="zufall" id="we"><p class="klein" id="we-n">Frage 1 von 10</p><p class="frage" id="we-f" aria-live="polite">Wer würde eher ${WE.alltag[0]}?</p><div class="row"><button class="pill" id="we-ja" type="button">Einig 💞</button><button class="pill" id="we-nein" type="button">Verschieden 😄</button><button class="pill ghost" id="we-neu" type="button">Andere Frage</button></div></div>`,
  sections: [
    { id: 'alltag', ic: '🏠', jump: 'Alltag', h: 'Wer würde eher … im Alltag', intro: 'Zum Warmwerden. Hier wisst ihr die Antwort meistens sofort.', qs: we('alltag') },
    { id: 'lustig', ic: '😄', jump: 'Lustig & peinlich', h: 'Lustige und peinliche „Wer würde eher“-Fragen', qs: we('lustig') },
    { id: 'beziehung', ic: '💞', jump: 'Beziehung', h: 'Wer würde eher: Fragen zur Beziehung', intro: 'Hier wird es romantisch. Erzählt euch ruhig, warum ihr so geantwortet habt.', qs: we('beziehung') },
    { id: 'prickelnd', ic: '🔥', jump: 'Prickelnd', h: 'Prickelnde Fragen für zwei', intro: 'Mit einem Augenzwinkern und ohne dass jemand rot werden muss. Na ja, fast.', qs: we('prickelnd') },
    { id: 'tiefgruendig', ic: '🌙', jump: 'Tiefgründig', h: 'Tiefgründige „Wer würde eher“-Fragen', intro: 'Weniger zum Lachen, mehr zum Reden. Mehr davon findet ihr bei den <a href="/fragen-fuer-paare/">Fragen für Paare</a>.', qs: we('tief') },
    { id: 'schuhspiel', ic: '👠', jump: 'Hochzeit & Schuhspiel', h: 'Schuhspiel zur Hochzeit: ' + SCHUH.length + ' Fragen ans Brautpaar', intro: 'Das Schuhspiel ist „Wer würde eher“ für die Hochzeitsfeier, manche sagen auch Übereinstimmungsspiel. Alle Fragen sind so gewählt, dass die Großeltern mithören können.', qs: SCHUH,
      html: '<div class="row we-druck"><button class="buy" id="we-druck" type="button">Schuhspiel-Fragen drucken 🖨️</button><a class="buy app" href="https://wa.me/?text=' + encodeURIComponent('Fragen fürs Schuhspiel 👠👞 https://schmetterlingsfutter.de/wer-wuerde-eher/#schuhspiel') + '" target="_blank" rel="noopener">An die Trauzeugen schicken →</a></div>' },
    { id: 'ablauf', ic: '💡', jump: 'So läuft das Schuhspiel', h: 'So läuft das Schuhspiel ab', steps: [
      '<b>Zwei Stühle, Rücken an Rücken.</b> Das Brautpaar setzt sich so, dass es sich nicht sehen kann.',
      '<b>Schuhe tauschen.</b> Beide ziehen die Schuhe aus und halten je einen eigenen und einen vom anderen in der Hand.',
      '<b>Eine Person liest vor,</b> zum Beispiel jemand von den Trauzeugen. Nach jeder Frage hebt das Paar gleichzeitig den Schuh der Person, die gemeint ist.',
      '<b>Kurz halten.</b> 15 bis 20 Fragen und rund zehn Minuten reichen, sonst werden die Gäste unruhig. Sucht euch also die besten aus der Liste aus.',
      '<b>Mit etwas Schönem aufhören.</b> Die letzten Fragen der Liste passen gut als Schluss.',
    ] },
    { id: 'naechster-abend', ic: '🎲', jump: 'Weiterspielen', h: 'Weiterspielen zu zweit', ideas: [
      { t: 'Heimlich tippen in der App', p: 'In Schmetterlingsfutter tippt ihr verdeckt, an einem Handy oder auf zwei. Danach seht ihr, wie einig ihr euch seid. Mit 100 anderen Fragen, kostenlos und ohne Konto.', href: 'https://app.schmetterlingsfutter.de/?zeig=wer', label: '„Wer würde eher“ spielen' },
      { t: 'Mehr Spiele für zwei', p: 'Ohne Material, mit Stift und Zettel oder auf dem Handy.', href: '/spiele-fuer-paare/', label: 'Spiele für Paare' },
      { t: 'Fragekarten für den Tisch', price: U25, p: 'Für Abende, an denen das Handy ganz wegbleiben soll.', q: 'Fragekarten für Paare', produkt: dp('B0CYTH3Y2S') },
      { t: 'Kartenspiel für Paare', price: U25, p: 'Mit Aufgaben und Fragen, die nur zu zweit Sinn ergeben.', q: 'Kartenspiel für Paare', produkt: dp('B0HG4BK6RZ') },
      // 24.12.2026: Verweis auf die Themenreise der App, siehe valentin
      { t: 'Für die Fernbeziehung: „Nah trotz Ferne“', p: 'Eine Themenreise in der App: sieben Tage lang jeden Tag ein Impuls aus der Forschung, eine Frage an euch beide und eine kleine Übung. Kostenlos.', href: 'https://app.schmetterlingsfutter.de/?zeig=fernbeziehung', label: 'Themenreise öffnen' },
    ] },
  ],
  app: { h: 'Wie einig seid ihr euch wirklich?', p: 'Beim Zeigen schielt man gern. In der App <b>Schmetterlingsfutter</b> tippt ihr heimlich und seht erst danach, was der andere denkt. Kostenlos, ohne Abo, ohne Konto.', btn: 'App kostenlos öffnen' },
  faq: [
    ['Wie spielt man „Wer würde eher“ zu zweit?', 'Eine Person liest die Frage vor, ihr zählt bis drei und zeigt gleichzeitig auf euch selbst oder auf den anderen. Zeigt ihr beide auf dieselbe Person, seid ihr euch einig. Wenn nicht, erzählt jeder, warum.'],
    ['Wie viele Fragen braucht man für das Schuhspiel?', '15 bis 20 Fragen reichen. Das dauert rund zehn Minuten, und die Gäste bleiben dabei. Legt zwei oder drei Fragen als Reserve bereit.'],
    ['Welche Fragen gehören nicht ins Schuhspiel?', 'Alles, was vor den Gästen wehtun kann: frühere Beziehungen, Geld, Kinderwunsch und Streit in der Familie. Fragt im Zweifel vorher bei jemandem nach, der das Paar gut kennt.'],
    ['Kann man „Wer würde eher“ auch in einer Fernbeziehung spielen?', 'Ja. Im Videoanruf haltet ihr einen Zettel mit „Ich“ oder „Du“ in die Kamera. In der App Schmetterlingsfutter geht es auch über zwei gekoppelte Handys.'],
    ['Wie funktionieren die Links mit Sternchen?', 'Das sind Partnerlinks zu Amazon. Kaufst du darüber ein, bekommen wir eine kleine Provision. Für dich ändert sich nichts.'],
  ],
  script: `(function(){var Q=${JSON.stringify(Object.values(WE).flat())};var $=function(i){return document.getElementById(i)},f=$('we-f'),n=$('we-n'),ja=$('we-ja'),nein=$('we-nein'),neu=$('we-neu'),r=[],z=0,e=0,ende=false;
function zieh(){if(!r.length){r=Q.slice();for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=r[i];r[i]=r[j];r[j]=t}}return r.pop()}
function zeig(){n.textContent='Frage '+(z+1)+' von 10';f.textContent='Wer würde eher '+zieh()+'?'}
function los(){z=0;e=0;ende=false;ja.hidden=nein.hidden=false;neu.textContent='Andere Frage';zeig()}
function antwort(x){if(ende)return;z++;if(x)e++;if(z<10)return zeig();ende=true;n.textContent='Euer Ergebnis';
f.textContent=e+' von 10 Mal einig. '+(e>7?'Ihr kennt euch richtig gut!':e>4?'Eine schöne Mischung.':'Da gibt es noch viel zu erzählen!');ja.hidden=nein.hidden=true;neu.textContent='Nochmal spielen';neu.focus()}
ja.addEventListener('click',function(){antwort(true)});nein.addEventListener('click',function(){antwort(false)});neu.addEventListener('click',function(){ende?los():zeig()});los();
var d=$('we-druck'),k=document.documentElement;d.addEventListener('click',function(){k.classList.add('nur-schuhspiel');window.print()});addEventListener('afterprint',function(){k.classList.remove('nur-schuhspiel')});})();`,
};

const C = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const ARTEN = [
  { id: 'kohlweissling', name: 'Kleiner Kohlweißling', lat: 'Pieris rapae', img: '/img/arten/kohlweissling.webp', w: 800, h: 800, by: 'Olaf Leillinger', lic: 'CC BY-SA 3.0', file: 'Pieris.rapae.6834.jpg',
    erk: 'Weiß, Vorderflügelspitzen grau, ein bis zwei dunkle Punkte.', flug: 'Etwa März bis Oktober, in mehreren Generationen.', futter: 'Kohl und andere Kreuzblütler, auch Kapuzinerkresse.',
    fakt: 'Einer der häufigsten Tagfalter in Gärten – und oft der erste, den Kinder „Schmetterling“ nennen.' },
  { id: 'zitronenfalter', name: 'Zitronenfalter', lat: 'Gonepteryx rhamni', img: '/img/arten/zitronenfalter.webp', w: 800, h: 669, by: 'Arieswings', lic: 'CC BY-SA 4.0', file: 'Zitronenfalter_auf_Sommerflieder.jpg',
    erk: 'Männchen leuchtend zitronengelb, Weibchen blass grünlich-weiß; Flügel mit kleiner Spitze und einem orangen Punkt.', flug: 'Ab Juli; nach dem Winter schon ab Februar oder März bis in den Frühsommer.', futter: 'Faulbaum und Kreuzdorn.',
    fakt: 'Sitzt fast immer mit zugeklappten Flügeln, überwintert ungeschützt im Freien und wird rund ein Jahr alt – so alt wie kaum ein anderer Falter bei uns.' },
  { id: 'blaeuling', name: 'Hauhechel-Bläuling', lat: 'Polyommatus icarus', img: '/img/arten/blaeuling.webp', w: 800, h: 1000, by: 'Ivar Leidus', lic: 'CC BY-SA 4.0', file: 'Polyommatus_icarus_(male)_-_Niitvälja.jpg',
    erk: 'Männchen oben himmelblau, Weibchen meist braun mit orangen Randflecken; Unterseite mit vielen kleinen Augenpunkten.', flug: 'Etwa Mai bis September.', futter: 'Hornklee, Hauhechel und andere Schmetterlingsblütler.',
    fakt: 'Die Raupen werden oft von Ameisen umsorgt: Sie geben eine süße Flüssigkeit ab, und die Ameisen halten dafür Feinde fern.' },
  { id: 'kleiner-fuchs', name: 'Kleiner Fuchs', lat: 'Aglais urticae', img: '/img/arten/kleiner-fuchs.webp', w: 800, h: 554, by: 'Böhringer Friedrich', lic: 'CC BY-SA 2.5', file: 'Kleiner_Fuchs,_Aglais_urticae.JPG',
    erk: 'Orange mit schwarzen und gelben Flecken am Vorderrand und einer Reihe blauer Randflecken.', flug: 'Vom zeitigen Frühjahr bis in den Herbst.', futter: 'Brennnessel.',
    fakt: 'Überwintert als fertiger Falter, gern in Schuppen, Kellern und auf Dachböden – darum gehört er zu den ersten Schmetterlingen im Jahr.' },
  { id: 'tagpfauenauge', name: 'Tagpfauenauge', lat: 'Aglais io', img: '/img/arten/tagpfauenauge.webp', w: 800, h: 533, by: 'Morbakka', lic: 'CC BY-SA 4.0', file: 'Tagpfauenauge_Aglais_io.jpg',
    erk: 'Rotbraun mit vier großen, bunt schillernden Augenflecken; Unterseite fast schwarz.', flug: 'Im Frühling nach der Überwinterung und wieder ab Juli.', futter: 'Brennnessel – die schwarzen, bedornten Raupen leben in Gruppen.',
    fakt: 'Zugeklappt sieht er aus wie ein welkes Blatt. Klappt er die Flügel plötzlich auf, erschrecken Vögel vor den „Augen“.' },
  { id: 'admiral', name: 'Admiral', lat: 'Vanessa atalanta', img: '/img/arten/admiral.webp', w: 800, h: 533, by: 'Christian Fischer', lic: 'CC BY-SA 4.0', file: 'VanessaAtalanta_Closeup.jpg',
    erk: 'Samtschwarz mit leuchtend roter Binde und weißen Flecken an den Flügelspitzen.', flug: 'Etwa Mai bis Oktober, im Spätsommer gern an Fallobst.', futter: 'Brennnessel.',
    fakt: 'Ein Wanderfalter: Viele kommen im Frühjahr aus dem Süden zu uns, ihre Nachkommen ziehen im Herbst zurück. In milden Wintern bleiben inzwischen auch einige hier.' },
  { id: 'schwalbenschwanz', name: 'Schwalbenschwanz', lat: 'Papilio machaon', img: '/img/arten/schwalbenschwanz.webp', w: 800, h: 532, by: 'hamon jp', lic: 'CC BY-SA 3.0', file: 'Papilio_Machaon_imago_01.jpeg',
    erk: 'Groß, gelb mit schwarzer Zeichnung, blauem Band, rotem Augenfleck und „Schwänzchen“ an den Hinterflügeln.', flug: 'Etwa April bis August, in ein bis zwei Generationen.', futter: 'Doldenblütler wie Wilde Möhre, Dill und Fenchel.',
    fakt: 'Einer der größten Tagfalter Deutschlands und besonders geschützt. Bei Gefahr streckt die Raupe eine orange, streng riechende „Nackengabel“ aus.' },
  { id: 'distelfalter', name: 'Distelfalter', lat: 'Vanessa cardui', img: '/img/arten/distelfalter.webp', w: 800, h: 535, by: 'Johannes Robalotoff', lic: 'CC BY-SA 3.0 de', file: 'Distelfalter-JR-A40-613-2009-05-24.jpg',
    erk: 'Orange-braun mit schwarzen Flecken; Vorderflügelspitzen schwarz mit weißen Punkten.', flug: 'Je nach Jahr ab Mai – in manchen Jahren in riesigen Mengen.', futter: 'Disteln, auch Brennnessel und Malven.',
    fakt: 'Wandert jedes Jahr aus Nordafrika bis weit in den Norden Europas und zurück – rund 12.000 Kilometer, verteilt auf mehrere Generationen.',
    extra: '<p class="note">Auf Fuerteventura entdeckt → <a href="/flugbuch/fuerteventura/">Papillons Flugbuch</a></p>' },
];

const arten = {
  slug: 'schmetterlingsarten', ic: '🦋', crumb: 'Schmetterlingsarten in Deutschland', date: '2026-11-13', month: 'November 2026',
  title: 'Schmetterlingsarten in Deutschland: 8 Falter erkennen – mit Bildern | Schmetterlingsfutter',
  desc: 'Die bekanntesten Schmetterlingsarten in Deutschland mit Bildern: Tagpfauenauge, Zitronenfalter, Admiral, Kleiner Fuchs und mehr – woran du sie erkennst, wann sie fliegen und was ihre Raupen fressen.',
  h1: 'Schmetterlingsarten in Deutschland',
  ogTitle: '8 Schmetterlinge, die du in Deutschland kennen solltest',
  lead: 'Acht Falter, die du im Garten, im Park und auf der Wiese triffst: woran du sie erkennst, wann sie fliegen und was ihre Raupen fressen. Alle acht flattern auch durch unsere Paar-App.',
  sections: [
    { id: 'wie-viele', ic: '🔢', jump: 'Wie viele?', h: 'Wie viele Schmetterlingsarten gibt es?', intro: 'Weltweit sind rund <b>180.000 Schmetterlingsarten</b> beschrieben. In Deutschland leben etwa <b>3.700</b> – die allermeisten davon sind Nachtfalter. Tagfalter gibt es bei uns nur rund <b>190 Arten</b>. Die acht hier gehören zu denen, die du am ehesten zu sehen bekommst.' },
    { id: 'die-acht', ic: '🦋', jump: 'Die 8 Falter', h: '8 Falter erkennen', arten: ARTEN },
    { id: 'garten', ic: '🌼', jump: 'Im Garten', h: 'So kommen Schmetterlinge in euren Garten', steps: [
      '<b>Eine Brennnessel-Ecke stehen lassen.</b> Tagpfauenauge, Kleiner Fuchs und Admiral legen dort ihre Eier ab.',
      '<b>Heimische Blüten pflanzen</b> wie Dost, Thymian, Natternkopf oder Flockenblume – sie liefern Nektar vom Frühling bis in den Herbst.',
      '<b>Im Herbst nicht alles abschneiden.</b> In hohlen Stängeln und im Laub überwintern Eier, Raupen und Puppen.',
      '<b>Auf Gift verzichten.</b> Was Blattläuse trifft, trifft auch Raupen.',
      '<b>Fallobst liegen lassen.</b> Admiral und Co. naschen im Spätsommer gern daran.',
    ], fact: 'Schmetterlinge schmecken mit den Füßen: Landet ein Falter auf einer Blüte, weiß er sofort, ob sich das Naschen lohnt.' },
    { id: 'entdecken', ic: '🔍', jump: 'Entdecken', h: 'Zum Entdecken zu zweit', ideas: [
      { t: 'Saatgut für eine Schmetterlingswiese', price: U25, p: 'Ein Quadratmeter reicht schon. Säen, warten, gemeinsam zählen, wer zu Besuch kommt.', q: 'Saatgut Schmetterlingswiese heimisch', produkt: dp('B0GQHRNHM4') },
      { t: 'Bestimmungsbuch für Schmetterlinge', price: U25, p: 'Für Spaziergänge, bei denen ihr endlich wisst, wer da vorbeiflattert.', q: 'Schmetterlinge bestimmen Buch', produkt: dp('3440173984') },
      { t: 'Falter fangen – nur virtuell', p: 'In der App sammelt ihr die acht Arten bei der Falterjagd draußen und auf der Heide, ganz ohne Kescher.', app: 'Falterjagd starten' },
    ] },
  ],
  app: { h: 'Alle acht Falter fliegen auch in der App', p: 'In <b>Schmetterlingsfutter</b> fangt ihr sie zu zweit, füllt euer Schmetterlingsbuch und füttert euren eigenen Falter mit kleinen Liebesgesten. Kostenlos.', btn: 'App kostenlos öffnen' },
  faq: [
    ['Wie viele Schmetterlingsarten gibt es in Deutschland?', 'Etwa 3.700 Arten, davon nur rund 190 Tagfalter. Der große Rest sind Nachtfalter, die tagsüber gut versteckt ruhen.'],
    ['Welche Schmetterlinge sieht man im Frühjahr zuerst?', 'Zitronenfalter, Kleiner Fuchs und Tagpfauenauge. Sie überwintern als fertige Falter und fliegen schon an den ersten warmen Tagen, oft im Februar oder März.'],
    ['Woran erkennt man Tagfalter und Nachtfalter?', 'Ein guter Hinweis sind die Fühler: Tagfalter haben dünne Fühler mit einer kleinen Keule am Ende. Bei Nachtfaltern sind sie oft fadenförmig oder gefiedert.'],
    ['Darf man Schmetterlinge fangen?', 'Viele Arten stehen unter Naturschutz, zum Beispiel der Schwalbenschwanz. Am besten nur anschauen und fotografieren – und nicht anfassen, denn die Flügelschuppen gehen leicht ab.'],
    ['Wie alt werden Schmetterlinge?', 'Die meisten Falter leben nur wenige Wochen. Arten, die als Falter überwintern, werden deutlich älter – der Zitronenfalter rund ein Jahr.'],
  ],
};

const bauch = {
  slug: 'schmetterlinge-im-bauch', ic: '💓', crumb: 'Schmetterlinge im Bauch', date: '2026-11-13', month: 'November 2026',
  title: 'Schmetterlinge im Bauch: Was dahintersteckt – und wie das Gefühl bleibt | Schmetterlingsfutter',
  desc: 'Was bedeutet „Schmetterlinge im Bauch“, was passiert dabei im Körper und wie lange hält das Gefühl? Mit Tipps, wie ihr es zurückholt, und Sprüchen zum Verschicken.',
  h1: 'Schmetterlinge im Bauch',
  ogTitle: 'Schmetterlinge im Bauch: Was dahintersteckt',
  lead: 'Das Kribbeln, wenn eine Nachricht kommt. Das Flattern, wenn der andere lacht. Was dabei im Körper passiert – und wie ihr die Schmetterlinge auch nach Jahren noch füttert.',
  sections: [
    { id: 'koerper', ic: '🧪', jump: 'Im Körper', h: 'Was im Körper passiert', steps: [
      '<b>Alarm, aber ein schöner.</b> Bei Verliebtheit schüttet der Körper Stresshormone wie Adrenalin aus. Das Herz schlägt schneller, die Hände werden feucht.',
      '<b>Der Bauch fährt kurz herunter.</b> In Aufregung wird die Verdauung gebremst und das Blut anders verteilt. Genau das spüren wir als Flattern und Kribbeln.',
      '<b>Das Gehirn feiert.</b> Das Belohnungssystem schüttet Dopamin aus – darum denken Verliebte ständig an den anderen.',
      '<b>Der Bauch fühlt mit.</b> Der Darm hat ein eigenes, dichtes Nervengeflecht und reagiert stark auf Gefühle. Daher kommt auch das „Bauchgefühl“.',
    ] },
    { id: 'herkunft', ic: '🗣️', jump: 'Bedeutung', h: 'Was die Redewendung bedeutet', intro: '„Schmetterlinge im Bauch haben“ heißt: verliebt sein, aufgeregt und voller Vorfreude. Das Bild passt gut – das Kribbeln fühlt sich an wie unzählige kleine Flügel. Im Englischen gibt es fast dieselbe Redewendung: <i>to have butterflies in your stomach</i>. Dort meint sie aber oft einfach Lampenfieber, zum Beispiel vor einer Prüfung.' },
    { id: 'wie-lange', ic: '⏳', jump: 'Wie lange?', h: 'Wie lange halten die Schmetterlinge?', intro: 'Die stürmische Verliebtheit dauert meist einige Monate bis etwa zwei Jahre – Fachleute schätzen das unterschiedlich. Danach wird aus Aufregung Vertrautheit. Das ist kein Verlust: Nähe, Berührung und gemeinsame Zeit setzen das Bindungshormon Oxytocin frei. Die Schmetterlinge fliegen dann ruhiger, aber sie bleiben – wenn man sie füttert.', fact: 'Auch echte Falter brauchen Zeit: In der Puppe löst sich der Körper der Raupe weitgehend auf und wird ganz neu gebaut.' },
    { id: 'fuettern', ic: '🦋', jump: 'Zurückholen', h: 'So füttert ihr eure Schmetterlinge', steps: [
      '<b>Gemeinsam Neues erleben.</b> Paare, die zusammen etwas Neues und Aufregendes machen, erleben ihre Beziehung danach besser – im Versuch reichten schon sieben Minuten (<a href="https://pubmed.ncbi.nlm.nih.gov/10707334/" target="_blank" rel="noopener">Aron und Kollegen, 2000</a>). Ein neues Restaurant, ein Ausflug, ein Kurs.',
      '<b>Kleine Überraschungen.</b> Ein Zettel in der Jackentasche, eine Nachricht mitten am Tag.',
      '<b>Bei guten Nachrichten mitfreuen.</b> Erzählt euer Schatz etwas Schönes, fragt nach und freut euch sichtbar mit. Solche begeisterten Reaktionen gehen mit mehr Nähe und Zufriedenheit in der Beziehung einher (<a href="https://pubmed.ncbi.nlm.nih.gov/15301629/" target="_blank" rel="noopener">Gable und Kollegen, 2004</a>).',
      '<b>Fragen stellen.</b> Auch nach Jahren gibt es Neues zu entdecken – unsere <a href="/fragen-fuer-paare/">80 Fragen für Paare</a> helfen dabei.',
      '<b>Berührung.</b> Umarmungen, Hand halten, Massage – das setzt Oxytocin frei.',
      '<b>Danke sagen.</b> Wer sich gesehen fühlt, verliebt sich immer wieder ein bisschen neu.',
      '<b>Zeit ohne Handy.</b> Eine Stunde am Abend nur für euch.',
    ] },
    { id: 'sprueche', ic: '💌', jump: 'Sprüche', h: 'Sprüche über Schmetterlinge im Bauch', spr: [
      'Seit du da bist, nehmen meine Schmetterlinge Flugstunden.', 'Du bist der Grund, warum in meinem Bauch immer Frühling ist.', 'Meine Schmetterlinge fliegen nur auf dich.',
      'Jedes Lächeln von dir ist Futter für meine Schmetterlinge.', 'Andere haben Hunger. Ich habe Schmetterlinge.', 'Jahre später – und die Schmetterlinge sind immer noch nicht ausgezogen.',
      'Wenn du mich ansiehst, hebt in meinem Bauch ein ganzer Schwarm ab.', 'Ich bin nicht nervös. Das sind nur die Schmetterlinge.',
    ] },
    { id: 'echte-falter', ic: '🌿', jump: 'Echte Falter', h: 'Und die echten Schmetterlinge?', intro: 'In Deutschland leben rund 3.700 Schmetterlingsarten. Woran du Tagpfauenauge, Zitronenfalter und Admiral erkennst, steht bei unseren <a href="/schmetterlingsarten/">Schmetterlingsarten mit Bildern</a>.', fact: 'Die Männchen des Kleinen Nachtpfauenauges können den Duft eines Weibchens noch aus mehreren Kilometern Entfernung wahrnehmen. Auch Falter wissen, wann es knistert.' },
    { id: 'verschenken', ic: '🎁', h: 'Schmetterlinge zum Verschenken', ideas: [
      { t: 'Kette mit Schmetterling', price: M, p: 'Ein kleiner Anhänger als Erinnerung an das Kribbeln vom Anfang.', q: 'Kette Schmetterling Silber' },
      { t: 'Eine Wiese für echte Falter', price: U25, p: 'Saatgut für eine Schmetterlingswiese – gemeinsam säen und zusehen, wer einzieht.', q: 'Saatgut Schmetterlingswiese heimisch', produkt: dp('B0GQHRNHM4') },
      { t: 'Liebesgedicht als Motiv', price: M, p: 'Goethe, Heine und Rilke, gestaltet im Schmetterlingsfutter-Shop.', href: 'https://schmetterlingsfutter-poesie.myspreadshop.de', label: 'Zum Poesie-Shop' },
    ] },
  ],
  app: { h: 'Futter für eure Schmetterlinge – jeden Tag', p: 'Genau dafür gibt es <b>Schmetterlingsfutter</b>: kleine Ideen, liebe Botschaften und Spiele zu zweit, damit das Kribbeln bleibt. Kostenlos.', btn: 'App kostenlos öffnen' },
  faq: [
    ['Was bedeutet „Schmetterlinge im Bauch“?', 'Die Redewendung beschreibt das Gefühl, frisch verliebt zu sein: aufgeregt, voller Vorfreude, mit einem Kribbeln im Bauch.'],
    ['Warum kribbelt es im Bauch, wenn man verliebt ist?', 'Der Körper schüttet Stresshormone wie Adrenalin aus. Die Verdauung wird kurz gebremst und das Blut anders verteilt – das spüren wir als Flattern.'],
    ['Wie heißt „Schmetterlinge im Bauch“ auf Englisch?', '„To have butterflies in your stomach“. Im Englischen meint man damit aber häufig auch Nervosität, etwa vor einem Auftritt.'],
    ['Kann man die Schmetterlinge zurückholen?', 'Ja, zumindest ein Stück weit: gemeinsame neue Erlebnisse, kleine Überraschungen, Berührung und echte Gespräche wecken das Kribbeln immer wieder.'],
    ['Sind Schmetterlinge im Bauch dasselbe wie Liebe?', 'Nicht ganz. Das Kribbeln gehört zur Verliebtheit am Anfang. Liebe ist das, was danach bleibt – ruhiger, tiefer und genauso schön.'],
  ],
};

// Wichtel-Seite (Amazon-Engine AE-01). Ideen aus der Startliste in amazon-engine/bauplan.yaml.
// max = Preisfilter des Links in Cent; die Seite nennt keine Produktpreise.
const TOP_WICHTELN = `<div class="budget"><p><b>Schnell-Suche bei Amazon:</b></p>
<a class="buy" href="https://www.amazon.de/s?k=wichtelgeschenk+lustig&amp;rh=p_36%3A-500&amp;tag=schmetterlingsfutter-21" target="_blank" rel="sponsored noopener">bis 5 Euro *</a>
<a class="buy" href="https://www.amazon.de/s?k=wichtelgeschenk+lustig&amp;rh=p_36%3A-1000&amp;tag=schmetterlingsfutter-21" target="_blank" rel="sponsored noopener">bis 10 Euro *</a>
<a class="buy" href="https://www.amazon.de/s?k=wichtelgeschenk+lustig&amp;rh=p_36%3A-1500&amp;tag=schmetterlingsfutter-21" target="_blank" rel="sponsored noopener">bis 15 Euro *</a>
<a class="buy" href="https://www.amazon.de/s?k=wichtelgeschenk+lustig&amp;rh=p_36%3A-2000&amp;tag=schmetterlingsfutter-21" target="_blank" rel="sponsored noopener">bis 20 Euro *</a>
</div>`;

// AE-14: Die genannten Geschenke stehen ohne Euro-Grenze. Einen Knopf bekommt ein Geschenk nur, wenn sein Fund
// im Feed einen Link trägt (Mo hat die Produktseite geprüft) – er führt auf die eigene Fund-Seite. Sonst bleibt
// eine Text-Karte ohne Knopf und ohne Link (Entscheidung 25.11.2026). Die vier Budget-Knöpfe oben bleiben Suchlinks.
const WICHTEL_LIEBLINGE = [
    { t: "Schneeballzange", p: "Formt Schneebälle wie vom Fließband. Kalte Finger gibt es nur noch beim Gegner.", fund: 'f-0010' },
    { t: "Sudoku-Toilettenpapier", p: "Rätsel auf jedem Blatt. Für Sitzungen, die länger dauern.", fund: 'f-0011' },
    { t: "Quietsche-Huhn", p: "Ein Gummihuhn, das beim Drücken empört schreit. Hebt jede Stimmung, außer die des Sitznachbarn.", fund: 'f-0012' },
    { t: "Teesieb als Faultier", p: "Das Faultier hängt am Tassenrand und lässt den Tee für sich arbeiten.", fund: 'f-0013' },
    { t: "Mini-Fingerhände", p: "Winzige Hände zum Aufstecken auf die Finger. Sinnlos und sofort im Einsatz.", fund: 'f-0015' },
    { t: "Bananenschneider", p: "Schneidet eine Banane mit einem Druck in gleiche Scheiben. Ein Werkzeug für ein Problem, das niemand hatte.", fund: 'f-0020' },
    { t: "Eiswürfelform als Gehirn", p: "Eiswürfel in Hirnform. Kühlt das Getränk und irritiert die Gäste.", fund: 'f-0027' },
    { t: "Handyhalter als Liegestuhl", p: "Das Telefon liegt im winzigen Strandstuhl. Urlaub für das Gerät, wenn schon nicht für den Besitzer.", fund: 'f-0028' },
    { t: "Notfall-Unterhose in der Dose", p: "Eine Unterhose, verpackt wie eine Konserve. Der Witz steht schon auf der Dose.", fund: 'f-0001' },
    { t: "Taco-Halter in Dinosaurier-Form", p: "Ein Dinosaurier, der zwei Tacos auf dem Rücken trägt. Hält das Essen aufrecht und die Laune auch.", fund: 'f-0004' },
    { t: "WC-Nachtlicht mit Bewegungsmelder", p: "Beleuchtet die Schüssel in bunten Farben, sobald sich nachts jemand nähert.", fund: 'f-0014' },
    { t: "Pizza-Socken im Karton", p: "Socken, gefaltet und verpackt wie eine Pizza im Lieferkarton.", fund: 'f-0017' },
    { t: "Kopfmassage-Spinne", p: "Drahtfinger, die über die Kopfhaut gleiten. Wer es einmal probiert, gibt sie nicht mehr her.", fund: 'f-0018' },
    { t: "Entscheidungskugel fürs Büro", p: "Frage stellen, anstoßen, Antwort ablesen. Trifft Entscheidungen so gut wie manche Besprechung.", fund: 'f-0021' },
    { t: "Türstopper als eingeklemmtes Männchen", p: "Eine kleine Figur stemmt sich mit aller Kraft gegen die Tür.", fund: 'f-0026' },
    { t: "Tasse mit Keksfach", p: "Unten im Becher ist ein Fach für Kekse. Kaffee oben, Vorrat unten.", fund: 'f-0029' },
    { t: "Toiletten-Golf", p: "Putting-Grün, Schläger und Bälle für das stille Örtchen. Golf dort, wo man ohnehin sitzt.", fund: 'f-0002' },
    { t: "Schreibtisch-Boxsack", p: "Kleiner Boxsack mit Saugnapf für den Schreibtisch. Für Tage mit zu vielen Besprechungen.", fund: 'f-0003' },
    { t: "Suppenkelle als Seeungeheuer", p: "Die Kelle steht im Topf und schaut heraus wie das Ungeheuer aus dem See.", fund: 'f-0005' },
    { t: "Eierschalen&shy;sollbruchstellen&shy;verursacher", p: "Eine Kugel fällt am Stab herunter und knackt das Frühstücksei sauber auf. Der Name ist das halbe Geschenk.", fund: 'f-0006' },
    { t: "Tisch-Staubsauger als Marienkäfer", p: "Ein Käfer, der Krümel vom Schreibtisch saugt. Nützlich und albern zugleich.", fund: 'f-0019' },
    { t: "Tisch-Bowling", p: "Bahn, Kegel und Kugel im Kleinformat. Passt zwischen Tastatur und Kaffeetasse.", fund: 'f-0025' },
];
const WICHTEL_SCHROTT = [
    { t: "Tortilla-Decke", p: "Runde Kuscheldecke, bedruckt wie ein Weizenfladen. Wer sich einrollt, ist die Füllung.", fund: 'f-0007' },
    { t: "Fisch-Badelatschen", p: "Badeschuhe in Form zweier Fische. Der Fuß steckt im Maul.", fund: 'f-0008' },
    { t: "Unnütze Maschine", p: "Ein Kasten mit Schalter. Legt man ihn um, kommt ein Finger heraus und schaltet wieder aus. Mehr kann sie nicht.", fund: 'f-0016' },
    { t: "Weihnachtspullover mit Lichtern", p: "Strick mit eingebauten Lämpchen. Je hässlicher, desto besser für die Weihnachtsfeier.", fund: 'f-0030' },
];
const PRODUKT_LINK = /^https:\/\/www\.amazon\.de\/dp\/[A-Z0-9]{10}\/ref=nosim\?tag=schmetterlingsfutter-21$/;
export const geprueftLink = (f) => (f && typeof f.link === 'string' && PRODUKT_LINK.test(f.link) ? f.link : null);
// AE-14 Nachtrag: Link aus der Liste aller geprüften Funde der Engine (feed/geprueft.json, abgelegt als
// _werkzeug/geprueft-daten.json). Mit gültiger Prüfung: „Anzeige“ + Knopf direkt zur Produktseite; gibt es schon
// eine Fund-Seite, verlinkt zusätzlich die Überschrift dorthin. Ohne gültige Prüfung: Text-Karte.
function wichtelIdee(x, daten, geprueft) {
  const g = geprueft.find((e) => e.id === x.fund);
  if (!geprueftLink(g)) return { t: x.t, p: x.p };
  const f = daten.find((e) => e.id === x.fund);
  return { t: f ? `<a href="/funde/${escF(f.slug)}/">${x.t}</a>` : x.t, p: x.p, produkt: geprueftLink(g) };
}
export function geprueftDatenLesen() {
  const pfad = join(dirname(fileURLToPath(import.meta.url)), 'geprueft-daten.json');
  try { const d = JSON.parse(readFileSync(pfad, 'utf8')); return Array.isArray(d) ? d : []; } catch { return []; }
}
export function wichtelSeite(daten, geprueft = []) {
  return {
  slug: 'wichtelgeschenke', ic: '🎅', crumb: 'Lustige Wichtelgeschenke', date: '2026-11-25', month: 'November 2026',
  title: 'Lustige Wichtelgeschenke bis 10, 15 und 20 Euro | Schmetterlingsfutter',
  desc: 'Lustige Wichtelgeschenke für Kollegen, Freunde und Familie: kuriose Ideen, eine Schnell-Suche bis 5, 10, 15 und 20 Euro und herrlich Nutzloses fürs Schrottwichteln.',
  h1: 'Lustige Wichtelgeschenke',
  lead: 'Wichteln soll Spaß machen, nicht stressen. Hier sind <b>kuriose Ideen</b>, über die am Tisch gelacht wird. Oben geht es direkt zur Suche nach Budget.',
  top: TOP_WICHTELN,
  sections: [
    { id: 'lieblingsfunde', ic: '🎁', jump: 'Lieblingsfunde', h: 'Papillons Lieblingsfunde zum Wichteln',
      intro: 'Ideen, die in fast jede Wichtelrunde passen. Wo ein Knopf steht, haben wir das Produkt einzeln angesehen. Was es kostet, siehst du bei Amazon.',
      ideas: WICHTEL_LIEBLINGE.map((x) => wichtelIdee(x, daten, geprueft)) },
    { id: 'schrott', ic: '🗑️', jump: 'Schrottwichteln', h: 'Schrottwichteln: herrlich nutzlos',
      intro: 'Hier gewinnt, was niemand braucht und trotzdem jeder haben will.', ideas: WICHTEL_SCHROTT.map((x) => wichtelIdee(x, daten, geprueft)) },
  ],
  app: geschenke.app,
  faq: [
    ['Was ist ein gutes Wichtelgeschenk?', 'Eines, über das die Runde lacht und das trotzdem jemand mitnehmen will. Lustig schlägt teuer.'],
    ['Wie viel gibt man beim Wichteln aus?', 'Das legt die Runde vorher fest. Wichtig ist nur, dass sich alle daran halten.'],
    ['Was ist Schrottwichteln?', 'Jeder verschenkt etwas herrlich Unnützes – je absurder, desto besser. Gekauft wird wenig, gelacht wird viel.'],
    ['Wie funktionieren die Links mit Sternchen?', 'Das sind Partnerlinks zu Amazon. Kaufst du darüber ein, bekommen wir eine kleine Provision. Für dich ändert sich nichts.'],
  ],
};
}


// Papillons Fund des Tages (Amazon-Engine, Paket AE-07). Die Liste wird beim Bau fest in die Seite geschrieben
// (aus _werkzeug/funde-daten.json, erzeugt von funde-bauen.mjs); je Fund gibt es eine eigene Seite /funde/<slug>/.
// Das Skript zeigt nur einen neueren Fund von heute an, falls der tägliche Bau noch nicht gelaufen ist.
const FEED = 'https://mojambaauto.github.io/amazon-engine/feed/funde.json';
export const KANAL = 'https://whatsapp.com/channel/0029Vb9gGpbId7nS5nRT380l';
// Mo 28.11.2026: „Alles sollte auf alles querverweisen und überall verlinkt sein.“ Instagram folgt, sobald das Profil steht.
export const TELEGRAM = 'https://t.me/papillonsfund';
// Musik vom Macher der App (Mo 02.12.2026: Spotify-Künstlerseite überall im Multiversum verlinken).
export const APPS = [
  { name: 'Würfelwiese', url: 'https://play.google.com/store/apps/details?id=de.mojamba.wuerfelwiese' },
  { name: 'DaloFuerte', url: 'https://dalofuerte.de/' },
  { name: 'Kassenbuch Kompakt', url: 'https://play.google.com/store/apps/details?id=de.mojamba.kassenbuch' },
  { name: 'Fahrtenbuch Kompakt', url: 'https://play.google.com/store/apps/details?id=de.mojamba.fahrtenbuch' },
];
export const MUSIK = { name: 'Mo The Machine', url: 'https://open.spotify.com/artist/18TROzXEy2jdsyHmMEInzo' };
export const SOZIAL = [
  { name: 'WhatsApp', url: KANAL },
  { name: 'Telegram', url: TELEGRAM },
  { name: 'TikTok', url: 'https://www.tiktok.com/@schmetterlingsfutter' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597109454624' },
  { name: 'YouTube', url: 'https://www.youtube.com/@schmetterlingsfutter' },
];
const kanalKnopf = `<p class="kanal"><a class="buy app" href="${KANAL}" target="_blank" rel="noopener">💬 WhatsApp-Kanal →</a> <a class="buy app" href="${TELEGRAM}" target="_blank" rel="noopener">✈️ Telegram-Kanal →</a></p>`;
const escF = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ttmmjjjj = (d) => `${d.slice(8, 10)}.${d.slice(5, 7)}.${d.slice(0, 4)}`;
function fundKarte(f, gross) {
  return `<li class="idea" id="${escF(f.slug)}"><h3><a href="/funde/${escF(f.slug)}/">${escF(gross ? f.text_h : f.titel)}</a></h3><span class="datum">${ttmmjjjj(f.datum)}</span><p>${escF(f.text_p)}</p>${geprueftLink(f) ? `<p class="anzeige">Anzeige</p><a class="buy" href="${escF(geprueftLink(f))}" target="_blank" rel="sponsored noopener">Bei Amazon ansehen *</a>` : '<p class="neu-pruefen">Diesen Fund prüfen wir gerade neu.</p>'}</li>`;
}
export function fundeDatenLesen() {
  const pfad = join(dirname(fileURLToPath(import.meta.url)), 'funde-daten.json');
  try { const d = JSON.parse(readFileSync(pfad, 'utf8')); return Array.isArray(d) ? d : []; } catch { return []; }
}
// daten: geprüfte Feed-Einträge, neueste zuerst
export function fundeSeite(daten, heute = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())) {
  /* Zweitprüfung 17.12.2026: wie die ChatGPT-App höchstens den Fund von heute zeigen – vorgeplante Funde erst an ihrem Tag */
  const liste = daten.filter((f) => f.datum <= heute).slice(0, 60);
  const neu = liste[0];
  return {
    slug: 'funde', ic: '🔍', crumb: 'Papillons Fund des Tages', date: neu ? neu.datum : '2026-11-25', month: 'November 2026',
    title: 'Papillons Fund des Tages – kuriose Geschenkideen | Schmetterlingsfutter',
    desc: 'Jeden Tag ein neuer kurioser Fund: lustige Geschenkideen fürs Wichteln, für den Geburtstag oder einfach zum Lachen. Alle bisherigen Funde auf einen Blick.',
    h1: 'Papillons Fund des Tages',
    lead: 'Jeden Tag stöbert Papillon einen <b>kuriosen Fund</b> auf. Gibt es wirklich, ist meistens albern und taugt fast immer als Geschenk.',
    sections: [
      { id: 'heute', ic: '✨', jump: 'Heute', h: 'Der Fund von heute',
        html: `<div id="fdt-heute" data-datum="${neu ? neu.datum : ''}">${neu ? `<ul class="ideas">${fundKarte(neu, true)}</ul>` : '<p>Der erste Fund kommt bald.</p>'}</div>${kanalKnopf}` },
      ...(liste.length > 1 ? [{ id: 'alle', ic: '🗂️', jump: 'Alle Funde', h: 'Alle bisherigen Funde', html: `<ul class="ideas" id="fdt-alle">${liste.slice(1).map((f) => fundKarte(f)).join('')}</ul>` }] : []),
    ],
    script: `(function(){var F='${FEED}';var h=document.getElementById('fdt-heute');if(!h)return;var d0=h.getAttribute('data-datum')||'';
function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var R=${PRODUKT_LINK};
function D(d){return d.slice(8,10)+'.'+d.slice(5,7)+'.'+d.slice(0,4)}
fetch(F,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(l){
var td=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());l=(l||[]).filter(function(x){return x&&x.datum<=td}).sort(function(x,y){return x.datum<y.datum?1:-1});var f=l[0];if(!f||!(f.datum>d0))return;
h.innerHTML='<ul class="ideas"><li class="idea"><h3>'+e(f.text_h)+'</h3><span class="datum">'+D(f.datum)+'</span><p>'+e(f.text_p)+'</p>'+(f.link&&R.test(f.link)?'<p class="anzeige">Anzeige</p><a class="buy" href="'+e(f.link)+'" target="_blank" rel="sponsored noopener">Bei Amazon ansehen *</a>':'<p class="neu-pruefen">Diesen Fund prüfen wir gerade neu.</p>')+'</li></ul>';
}).catch(function(){})})();`,
    app: geschenke.app,
    disclose: '* Partnerlink: Kaufst du darüber ein, bekommen wir eine kleine Provision. Am Preis ändert sich für dich nichts. Als Amazon-Partner verdienen wir an qualifizierten Verkäufen. Die Funde wählen wir selbst aus.',
    faq: [
      ['Was ist Papillons Fund des Tages?', 'Jeden Tag eine kuriose Geschenkidee, die wir selbst ausgesucht haben. Neue Funde erscheinen hier und in den Kanälen bei WhatsApp und Telegram.'],
      ['Wo bekomme ich den Fund jeden Tag?', 'Hier auf der Seite oder kostenlos aufs Handy: im <a href="https://whatsapp.com/channel/0029Vb9gGpbId7nS5nRT380l" target="_blank" rel="noopener">WhatsApp-Kanal</a> oder im <a href="https://t.me/papillonsfund" target="_blank" rel="noopener">Telegram-Kanal</a> „Papillons Fund des Tages“.'],
      ['Warum stehen keine Preise dabei?', 'Preise ändern sich ständig. Der Link zeigt dir die aktuelle Auswahl bei Amazon.'],
      ['Wie funktionieren die Links mit Sternchen?', 'Das sind Partnerlinks zu Amazon. Kaufst du darüber ein, bekommen wir eine kleine Provision. Für dich ändert sich nichts.'],
    ],
  };
}

// Partner-Empfehlungen (Mo 29.11.2026: „Adcell/Awin-Partner auf der Website einbauen“, Ja 19:05).
// Nur Partner ohne Altersbeschränkung und ohne Partnersuche (18+ und Partnerbörsen bleiben in der App hinter dem Schalter).
// Jeder Link: „Anzeige“ direkt davor, rel="sponsored noopener". Kennungen wie in der App (js/empfehlung.js).
const partner = {
  slug: 'empfehlungen', ic: '🎁', crumb: 'Empfehlungen: Partner für Erlebnisse & Geschenke', date: '2026-11-29', month: 'November 2026',
  title: 'Empfehlungen für Paare: Erlebnisse, Blumen & persönliche Geschenke | Schmetterlingsfutter',
  desc: 'Ausgesuchte Partner für schöne Momente zu zweit: Erlebnisse, Blumen und persönliche Geschenke. Alle Links sind als Werbung gekennzeichnet.',
  h1: 'Empfehlungen für schöne Momente zu zweit',
  lead: 'Hier sammeln wir <b>Partner, die zu Paaren passen</b>: Erlebnisse, Blumen und persönliche Geschenke. Alle Links unten sind <b>Werbung</b>.',
  sections: [
    { id: 'partner', ic: '🎁', jump: 'Partner', h: 'Ausgesuchte Partner', html: `<ul class="ideas">${PARTNER.map((x) => `<li class="idea"><h3>${x.n}</h3><p>${x.t}</p><p class="anzeige">Anzeige</p><a class="buy" href="${x.u.replace(/&/g, '&amp;')}" target="_blank" rel="sponsored noopener">Zu ${x.n} *</a></li>`).join('')}</ul>` },
  ],
  app: geschenke.app,
  disclose: '* Werbung / Partnerlink: Kaufst du darüber ein, bekommen wir eine kleine Provision. Am Preis ändert sich für dich nichts. Die Links laufen über die Partnernetzwerke AdCell (firstlead GmbH) und Awin (AWIN AG); dabei setzt das Netzwerk beim Klick ein Cookie, um den Kauf zuzuordnen. Mehr dazu in der Datenschutzerklärung. Die Partner wählen wir selbst aus.',
  faq: [
    ['Warum steht überall „Anzeige“?', 'Weil wir an einem Kauf über diese Links eine kleine Provision verdienen. So bleiben Website und App kostenlos.'],
    ['Zahle ich mehr, wenn ich über die Links kaufe?', 'Nein. Der Preis bleibt gleich.'],
    ['Wie wählt ihr die Partner aus?', 'Wir nehmen nur Partner, die zu Paaren passen, und prüfen die Angebote vor dem Eintragen.'],
  ],
};
const fundeDaten = fundeDatenLesen();
const funde = fundeSeite(fundeDaten);
const wichteln = wichtelSeite(fundeDaten, geprueftDatenLesen());

export const PAGES = [geschenke, valentin, fragen, spiele, werWuerdeEher, wuerfel, bauch, arten, wichteln, funde, partner];
