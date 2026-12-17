/* BioDax – Klasse 5, Kriechtiere genauer (Buch S. 68–77): Zauneidechse (Skelett, Haut, Organe, Wärme) und
 * Schlangen (Fortbewegung, Fressen, Gift, Glattnatter). Angelegt am 17.12.2026 für die Bio-Arbeit am 18.12.2026.
 * Texte selbst geschrieben, Begriffe und Zahlen aus dem Schulbuch (LINDER Biologie 5 Sachsen, S. 68–77).
 * Bilder selbst gezeichnet (keine Buchbilder). Wird nach klasse5-2.js und vor klasse5-3.js geladen.
 * Eigene Lösungs-Animationen (Modi in erklaerungen/klasse5.js): waerme (Eidechse am heißen Tag), schlucken, gleiten.
 */
(function () {
  const D = window.BioDax, U = D.util, G = D.gen;
  const { baue, shuffle, nurText } = U;
  const { S, bg, nr, marken, LAND, TINTE } = D.zeichnen;
  const KNOCHEN = '#f3ead6', KL = '#8a7a5c';

  // ===================================================== Bilder
  // Skelett der Zauneidechse von oben: 1 Schädel, 2 Wirbelsäule, 3 Rippen, 4 Schultergürtel, 5 Beckengürtel, 6 Oberschenkelknochen, 7 Sollbruchstelle
  const SKELETT_TEILE = ['Schädel', 'Wirbelsäule', 'Rippen', 'Schultergürtel', 'Beckengürtel', 'Oberschenkelknochen', 'Sollbruchstelle'];
  function echseSkelett() {
    const kn = (d, w) => `<path d="${d}" stroke="${KL}" stroke-width="${w + 1.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${KNOCHEN}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const zehen = (x, y, s) => [-34, -14, 4, 22, 40].map((a) => { const r = (a - 90 * s) * Math.PI / 180; return kn(`M${x} ${y} l${(Math.cos(r) * 8).toFixed(1)} ${(Math.sin(r) * 8).toFixed(1)}`, 1.3); }).join('');
    let rippen = '';
    for (let x = 116; x <= 156; x += 6) rippen += kn(`M${x} 59 Q${x - 2} 51 ${x - 6} 47`, 1.6) + kn(`M${x} 65 Q${x - 2} 73 ${x - 6} 77`, 1.6);
    // Wirbel: kurze Querstriche
    let wirbel = '';
    for (let x = 18; x <= 184; x += 5) { const w = x < 100 ? 2.5 + (x - 18) * 0.03 : 5; wirbel += `<path d="M${x} ${62 - w / 2 - 0.5} v${w + 1}" stroke="${KL}" stroke-width=".7"/>`; }
    return S('0 0 220 124', bg('#eef1f6', 220, 124)
      + kn('M14 63 C40 64 70 63 100 62', 3) + kn('M100 62 C130 62 160 62 186 62', 5) + wirbel
      + rippen
      // Schultergürtel und Beckengürtel
      + kn('M160 46 Q168 62 160 78', 4.2) + kn('M101 47 Q94 62 101 77', 4.6)
      // Vorderbeine
      + kn('M161 47 L170 33 L163 21', 2.4) + zehen(163, 21, 1) + kn('M161 77 L170 91 L163 103', 2.4) + zehen(163, 103, -1)
      // Hinterbeine: Oberschenkelknochen, Schienbein und Wadenbein, Fuß
      + kn('M100 48 L88 33', 3) + kn('M88 33 L97 21', 1.6) + kn('M89.5 34.5 L99 23', 1.4) + zehen(98, 20, 1)
      + kn('M100 76 L88 91', 3) + kn('M88 91 L97 103', 1.6) + kn('M89.5 89.5 L99 101', 1.4) + zehen(98, 104, -1)
      // Schädel mit Augenhöhle
      + `<path d="M185 55 C194 50 208 52 215 61 C209 70 195 73 185 69 Z" fill="${KNOCHEN}" stroke="${KL}" stroke-width="1.4"/><ellipse cx="199" cy="57" rx="4.5" ry="3" fill="#eef1f6" stroke="${KL}" stroke-width="1"/><ellipse cx="199" cy="67" rx="4.5" ry="3" fill="#eef1f6" stroke="${KL}" stroke-width="1"/>`
      // Sollbruchstelle (rot gestrichelt)
      + `<path d="M80 55 V71" stroke="#e8432e" stroke-width="1.6" stroke-dasharray="2.5 2"/>`
      + marken([[204, 20, 202, 55], [130, 106, 132, 62], [140, 22, 141, 50], [188, 106, 162, 74], [114, 22, 100, 52], [68, 22, 93, 39], [58, 104, 80, 69]]), 'Skelett der Zauneidechse');
  }
  // Haut der Zauneidechse im Schnitt: 1 Hornschuppe, 2 Oberhaut, 3 Unterhaut
  const HAUT_TEILE = ['Hornschuppe', 'Oberhaut', 'Unterhaut'];
  function echseHaut() {
    let sch = '';
    for (let x = -6; x < 200; x += 24) sch += `<path d="M${x} 52 C${x + 6} 36 ${x + 22} 32 ${x + 32} 40 L${x + 30} 52 Z" fill="#8fa35a" stroke="#4f5f2c" stroke-width="1.2"/>`;
    let zellen = '';
    for (let x = 6; x < 200; x += 14) zellen += `<ellipse cx="${x}" cy="${62 + (x % 28 ? 2 : -1)}" rx="5" ry="3" fill="none" stroke="rgba(120,80,60,.35)" stroke-width=".8"/>`;
    let unter = '';
    [[20, 90], [52, 84], [84, 94], [116, 86], [148, 92], [176, 85]].forEach(([x, y]) => { unter += `<circle cx="${x}" cy="${y}" r="5" fill="#fff4cc" stroke="rgba(150,120,60,.4)" stroke-width=".8"/>`; });
    return S('0 0 200 120', bg('#eaf3fb') + `<rect x="0" y="52" width="200" height="20" fill="#f1c9b4"/>${zellen}<rect x="0" y="72" width="200" height="40" fill="#f8e3d0"/>${unter}<path d="M0 72 H200" stroke="rgba(120,80,60,.45)" stroke-width="1"/>`
      + `<path d="M150 112 C150 100 160 92 158 80 M166 112 C166 102 172 94 170 84" stroke="#c0392b" stroke-width="1.6" fill="none"/>`
      + sch + marken([[58, 14, 52, 42], [116, 14, 108, 62], [178, 18, 186, 96]]), 'Haut der Zauneidechse im Schnitt');
  }
  // Innere Organe der Zauneidechse (schematisch, von der Seite)
  const ORGAN_TEILE = ['Gehirn', 'Rückenmark', 'Lunge', 'Magen', 'Geschlechtsorgan', 'Niere', 'Vorkammer', 'Herzkammer', 'Leber', 'Darm', 'Harnblase', 'Kloake'];
  function echseOrgane() {
    const koerper = 'M72 58 C96 44 166 42 196 48 C208 44 228 48 236 57 C230 65 214 69 202 68 C192 84 150 95 112 94 C94 94 80 90 74 86 C52 88 26 89 4 88 C26 82 52 72 72 58 Z';
    return S('0 0 240 132', bg('#f3f6ee', 240, 132)
      + `<path d="M194 86 L202 104 M98 90 L88 106" stroke="#b7c58f" stroke-width="7" stroke-linecap="round"/>`
      + `<path d="${koerper}" fill="#dfe8c6" stroke="#7a8f4a" stroke-width="1.4"/>`
      + `<path d="M212 55 C190 51 150 48 112 52 C92 55 72 66 30 82" stroke="#e8c43a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      + `<ellipse cx="220" cy="55" rx="7" ry="5" fill="#f2d24e" stroke="#b08d1e" stroke-width=".8"/>`
      + `<ellipse cx="166" cy="61" rx="15" ry="6.5" fill="#f4b3b8" stroke="#c0606a" stroke-width=".9"/><path d="M156 56 v10 M162 55 v12 M168 55 v12 M174 56 v10" stroke="#c0606a" stroke-width=".7"/>`
      + `<ellipse cx="132" cy="65" rx="13" ry="5.5" fill="#cfd98a" stroke="#7f8a3a" stroke-width=".9" transform="rotate(-8 132 65)"/>`
      + `<ellipse cx="117" cy="60" rx="4.5" ry="3.2" fill="#f39c3d" stroke="#a8601a" stroke-width=".8"/>`
      + `<ellipse cx="103" cy="58" rx="7" ry="3.6" fill="#7b2d3b"/>`
      + `<circle cx="187" cy="74" r="4.3" fill="#8e44ad"/><circle cx="178" cy="81" r="6" fill="#c0392b"/>`
      + `<ellipse cx="154" cy="78" rx="12" ry="6" fill="#8b4a2b"/>`
      + `<path d="M120 71 C112 80 106 70 100 78 C96 84 90 80 85 84" stroke="#e9a35a" stroke-width="4" fill="none" stroke-linecap="round"/>`
      + `<ellipse cx="95" cy="86" rx="5.5" ry="4" fill="#fbe7a1" stroke="#b39a3c" stroke-width=".8"/>`
      + `<ellipse cx="80" cy="88" rx="3" ry="1.8" fill="#3b2f24"/>`
      + marken([[224, 14, 220, 52], [196, 14, 196, 53], [166, 14, 166, 57], [138, 14, 132, 63], [112, 14, 117, 58], [86, 14, 102, 56], [224, 118, 188, 76], [200, 120, 179, 85], [160, 120, 154, 82], [132, 120, 112, 76], [106, 120, 95, 88], [78, 120, 80, 89]]), 'Innere Organe der Zauneidechse');
  }
  // Schädel einer Giftschlange (Kreuzotter): 1 Augenhöhle, 2 Oberkiefer, 3 Giftzahn, 4 Kieferstiel, 5 Unterkiefer
  const SCHAEDEL_TEILE = ['Augenhöhle', 'Oberkiefer', 'Giftzahn', 'Kieferstiel', 'Unterkiefer'];
  function schlangenSchaedel() {
    const kn = (d, w) => `<path d="${d}" stroke="${KL}" stroke-width="${w + 1.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${KNOCHEN}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    let zaehne = '';
    for (let x = 70; x <= 146; x += 7) zaehne += `<path d="M${x} ${92 - (x - 70) * 0.08} l-3 -5 l5 2Z" fill="${KNOCHEN}" stroke="${KL}" stroke-width=".7"/>`;
    let gaumen = '';
    for (let x = 96; x <= 136; x += 6) gaumen += `<path d="M${x} 61 l-2 5 l4 -1Z" fill="${KNOCHEN}" stroke="${KL}" stroke-width=".6"/>`;
    return S('0 0 200 120', bg('#eef1f6')
      + `<path d="M60 34 C70 22 120 20 150 30 C160 34 164 42 160 50 C150 56 120 58 92 58 C74 58 62 50 60 34 Z" fill="${KNOCHEN}" stroke="${KL}" stroke-width="1.4"/>`
      + `<circle cx="132" cy="40" r="9" fill="#eef1f6" stroke="${KL}" stroke-width="1.2"/>`
      + kn('M92 60 L140 60', 3) + gaumen
      + kn('M62 40 L46 84', 4)
      + kn('M46 84 C80 96 120 94 154 86', 4) + zaehne
      + `<path d="M156 52 L168 54 L166 62 L156 60 Z" fill="${KNOCHEN}" stroke="${KL}" stroke-width="1.2"/>`
      + `<path d="M168 60 C172 72 166 84 152 90 C158 80 160 70 158 61 Z" fill="#fffaf0" stroke="#5a4a30" stroke-width="1.4"/>`
      + marken([[112, 12, 130, 36], [186, 40, 166, 56], [186, 96, 163, 78], [24, 50, 54, 62], [100, 112, 100, 93]]), 'Schädel einer Kreuzotter');
  }
  // Köpfe von der Seite: Ringelnatter, Kreuzotter, Glattnatter
  function kopf(art) {
    const k = { ringelnatter: '#6f7b7a', kreuzotter: '#a8957a', glattnatter: '#9a8470' }[art], RAND = 'rgba(0,0,0,.35)';
    const form = art === 'kreuzotter'
      ? 'M10 78 C40 76 70 74 92 70 C104 56 130 46 156 48 C178 50 192 60 194 70 C190 82 172 90 150 90 C126 92 104 88 92 84 C70 86 40 90 10 92 Z'
      : 'M10 76 C50 72 90 64 120 58 C146 52 176 54 190 64 C194 70 190 78 180 82 C160 90 130 90 110 86 C80 86 44 90 10 92 Z';
    let muster = '';
    if (art === 'ringelnatter') muster = `<path d="M98 62 C108 70 108 80 98 86 C92 78 92 70 98 62 Z" fill="#f2d24e" stroke="rgba(0,0,0,.3)" stroke-width=".8"/><path d="M86 64 C94 72 94 80 86 88" stroke="#1b1b1b" stroke-width="6" fill="none"/>`
      + `<path d="M120 60 L120 70 M136 56 L138 68 M152 56 L154 68 M168 58 L170 70 M120 70 L176 70" stroke="rgba(0,0,0,.35)" stroke-width="1"/>`;
    if (art === 'kreuzotter') {
      for (let x = 108; x < 186; x += 7) for (let y = 54; y < 86; y += 6) if ((x - 150) ** 2 / 1900 + (y - 70) ** 2 / 300 < 1) muster += `<circle cx="${x + (y % 12 ? 3 : 0)}" cy="${y}" r="2.6" fill="none" stroke="rgba(0,0,0,.22)" stroke-width=".7"/>`;
      muster += `<path d="M150 62 C130 64 110 70 96 76" stroke="#3b2f24" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 78 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6" stroke="#3b2f24" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
    }
    if (art === 'glattnatter') muster = `<path d="M166 66 C158 72 150 76 140 79" stroke="#4a3426" stroke-width="3.5" fill="none" stroke-linecap="round"/>` + [[40, 80], [60, 76], [80, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#5a4030"/>`).join('');
    const ax = art === 'kreuzotter' ? 160 : 168, ay = art === 'kreuzotter' ? 62 : 64;
    const augeK = art === 'kreuzotter' ? `<circle cx="${ax}" cy="${ay}" r="6.5" fill="#c0392b" stroke="rgba(0,0,0,.5)" stroke-width="1"/><ellipse cx="${ax}" cy="${ay}" rx="1.4" ry="5.2" fill="#111"/>`
      : `<circle cx="${ax}" cy="${ay}" r="6.5" fill="${art === 'glattnatter' ? '#c79a4a' : '#2b2b2b'}" stroke="rgba(0,0,0,.5)" stroke-width="1"/><circle cx="${ax}" cy="${ay}" r="3.4" fill="#000"/><circle cx="${ax - 1.5}" cy="${ay - 1.5}" r="1" fill="#fff"/>`;
    const name = { ringelnatter: 'Kopf einer Ringelnatter', kreuzotter: 'Kopf einer Kreuzotter', glattnatter: 'Kopf einer Glattnatter' }[art];
    return S('0 0 200 120', bg('#eef4e2') + `<path d="M0 100 H200 V120 H0Z" fill="#cfe0ae"/><path d="${form}" fill="${k}" stroke="${RAND}" stroke-width="1.3"/>` + muster + augeK
      + `<path d="M${art === 'kreuzotter' ? 192 : 188} 74 C176 80 160 82 140 80" stroke="${TINTE}" stroke-width="1.3" fill="none"/>`, name);
  }
  // Szenen für „Wo ist die Eidechse?“: 0 kühler Morgen, 1 heißer Mittag, 2 Winter
  const SZENEN = [
    { name: 'Kühler Morgen im Mai', luft: 15, f: 'Ein kühler Morgen im Mai. Die Sonne ist gerade aufgegangen, die Luft hat 15 °C.', a: 'oben auf dem Stein in der Sonne', w: 'Sie ist wechselwarm und noch kalt und steif. In der Sonne wärmt sie sich auf. Erst dann kann sie flink laufen und jagen.' },
    { name: 'Heißer Mittag im Juli', luft: 36, f: 'Ein heißer Mittag im Juli. Die Luft hat 36 °C, der Stein in der prallen Sonne ist glühend heiß.', a: 'im Schatten unter dem Stein', w: 'In der prallen Sonne würde sie zu heiß werden. Im Schatten unter dem Stein ist es kühler.' },
    { name: 'Frostiger Tag im Dezember', luft: -4, f: 'Ein frostiger Tag im Dezember. Die Luft hat −4 °C.', a: 'tief in einer frostsicheren Erdhöhle', w: 'Im Herbst verkriecht sie sich in eine Erdhöhle und bleibt dort in Kältestarre bis zum Frühjahr.' },
  ];
  const WO = SZENEN.map((s) => s.a).concat(['im Wasser eines Teiches']);
  function szene(i) {
    const s = SZENEN[i];
    const himmel = i === 2 ? '#dfe6ee' : i === 1 ? '#cfe8fb' : '#f6e7cf';
    const sonne = i === 2 ? '' : i === 1 ? `<circle cx="100" cy="16" r="10" fill="#f6c431"/>` : `<circle cx="18" cy="46" r="10" fill="#f6b04a"/>`;
    const schnee = i === 2 ? [[20, 20], [60, 34], [110, 14], [150, 30], [40, 54], [130, 48], [176, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('') + '<path d="M0 70 H200 V74 H0Z" fill="#fff"/>' : '';
    const stein = i === 1 ? '#c97a5a' : '#a59d90';
    const h = Math.max(0, Math.min(1, (s.luft + 10) / 50));
    return S('0 0 200 120', bg(himmel) + sonne + schnee
      + `<path d="M0 72 H200 V120 H0Z" fill="#b99b72"/><path d="M0 72 H200" stroke="#8a7050" stroke-width="1.5"/>`
      + `<ellipse cx="60" cy="102" rx="16" ry="7" fill="#7a6248"/>`
      + `<path d="M76 74 L84 64 L124 64 L132 74 Z" fill="#8d877c"/><path d="M70 64 C74 50 118 46 134 54 C140 58 138 64 132 64 Z" fill="${stein}" stroke="rgba(0,0,0,.3)" stroke-width="1"/>`
      + `<path d="M84 64 H124 V72 H84Z" fill="rgba(0,0,0,.35)"/>`
      + `<rect x="168" y="22" width="8" height="46" rx="4" fill="#fff" stroke="#555" stroke-width="1"/><circle cx="172" cy="72" r="6" fill="#d33"/><rect x="170" y="${66 - 42 * h}" width="4" height="${42 * h + 4}" fill="#d33"/>`
      + `<text x="158" y="16" style="font:800 10px Nunito,sans-serif;fill:${TINTE}">${s.luft < 0 ? '−' + -s.luft : s.luft} °C</text>`, s.name);
  }
  Object.assign(D.bilder, { echseSkelett, echseHaut, echseOrgane, schlangenSchaedel, kopfRingelnatter: () => kopf('ringelnatter'), kopfKreuzotter: () => kopf('kreuzotter'), kopfGlattnatter: () => kopf('glattnatter'), waerme0: () => szene(0), waerme1: () => szene(1), waerme2: () => szene(2) });
  Object.assign(D.zeichnungen, { echseSkelett, echseHaut, echseOrgane, schlangenSchaedel });
  Object.assign(D.teile, { echseSkelett: SKELETT_TEILE, echseHaut: HAUT_TEILE, echseOrgane: ORGAN_TEILE, schlangenSchaedel: SCHAEDEL_TEILE });

  // ===================================================== Thema: Die Zauneidechse genau (S. 68–71)
  const H_ZAUN = 'Zauneidechse: Beine seitlich am Körper, Hornschuppen, Sollbruchstelle im Schwanz, gekammerte Lunge, wechselwarm.';
  const SKEL = { svg: 'echseSkelett', teile: SKELETT_TEILE, h: 'Von vorn nach hinten: Schädel, Schultergürtel, Rippen, Beckengürtel, Schwanz. Die Wirbelsäule läuft durch den ganzen Körper.',
    was: { 'Schädel': 'Er schützt das Gehirn.', 'Wirbelsäule': 'Sie ist die Achse des Skeletts. Die Zauneidechse ist ein Wirbeltier.', 'Rippen': 'Sie schützen Herz und Lunge.', 'Schultergürtel': 'Hier sitzen die Vorderbeine.', 'Beckengürtel': 'Hier sitzen die Hinterbeine.', 'Oberschenkelknochen': 'Er ragt zur Seite: Die Beine stehen seitlich am Rumpf.', 'Sollbruchstelle': 'Hier reißt der Schwanz ab, wenn ein Feind ihn packt.' } };
  const HAUT = { svg: 'echseHaut', teile: HAUT_TEILE, h: 'Von außen nach innen: Hornschuppen, Oberhaut, Unterhaut.',
    was: { 'Hornschuppe': 'Sie schützt vor Austrocknung und Verletzungen.', 'Oberhaut': 'Sie bildet die Hornschuppen.', 'Unterhaut': 'Sie liegt innen, hier laufen Blutgefäße.' } };
  const ORG = { svg: 'echseOrgane', teile: ORGAN_TEILE, h: 'Vorn im Kopf das Gehirn, am Rücken das Rückenmark. In der Brust Lunge und Herz, dahinter Leber, Magen und Darm. Ganz hinten Niere, Harnblase und Kloake.',
    was: { 'Gehirn': 'Es liegt im Schädel.', 'Rückenmark': 'Es läuft geschützt in der Wirbelsäule.', 'Lunge': 'Sie ist innen stark gekammert.', 'Magen': 'Hier kommt die unzerkaute Beute an.', 'Geschlechtsorgan': 'Hier entstehen Eizellen oder Spermienzellen.', 'Niere': 'Sie reinigt das Blut und bildet Harn.', 'Vorkammer': 'Ein Teil des Herzens. Hier strömt das Blut ins Herz.', 'Herzkammer': 'Ein Teil des Herzens. Sie pumpt das Blut in den Körper.', 'Leber': 'Ein großes Organ, das bei der Verdauung hilft.', 'Darm': 'Hier wird die Nahrung verdaut.', 'Harnblase': 'Hier sammelt sich der Harn.', 'Kloake': 'Gemeinsamer Ausgang für Kot, Harn und Eier.' } };
  function wo() {
    const i = U.R(0, 2), s = SZENEN[i], ch = shuffle(WO);
    return { prompt: `${s.f}<br>Wo findest du die Zauneidechse jetzt am ehesten?`, figure: D.bilder['waerme' + i](), choices: ch, correct: ch.indexOf(s.a), hint: 'Die Eidechse ist wechselwarm: Sie ist so warm wie ihr Platz. Sie sucht sich einen Platz, der nicht zu kalt und nicht zu heiß ist.',
      solution: `<b>${s.a}</b><br>${s.w}`,
      ex: { mode: 'waerme', nach: true, art: 'wo', szene: i, merk: `${s.name}: <b>${s.a}</b>. ${s.w}` } };
  }
  G.ktZaun = baue('b5-kt-zaun', {
    h: H_ZAUN,
    S: { kats: ['Fortbewegung', 'Schutz', 'Nahrung', 'Atmung und Blut'], f: (x) => `Wobei hilft das der Zauneidechse? <b>${x}</b>`, h: 'Überlege, was das Körperteil tut: laufen, schützen, Beute fangen oder Sauerstoff aufnehmen.',
      items: [['seitlich am Rumpf sitzende Beine', 0], ['spitze Krallen an den Zehen', 0, 'Damit klettert sie an Steinwänden.'], ['nach hinten drehbare Hinterfüße', 0, 'Damit klettert sie an Steinwänden.'], ['sehr beweglicher Rumpf', 0, 'Er biegt sich beim schlängelnden Kriechen.'],
        ['Hornschuppen', 1, 'Sie schützen vor Austrocknung und Verletzungen.'], ['Sollbruchstelle im Schwanz', 1, 'Der abgeworfene Schwanz zappelt und lenkt den Feind ab.'], ['braune Tarnfärbung', 1], ['schnelle Flucht ins Versteck', 1],
        ['spitze Zähne zum Festhalten', 2], ['gespaltene Zunge', 2, 'Sie nimmt Geruchsstoffe aus der Luft auf.'], ['Riechorgan im Gaumen', 2], ['leistungsfähige Augen', 2],
        ['stark gekammerte Lunge', 3, 'Die große Oberfläche nimmt viel Sauerstoff auf.'], ['Herz mit fast vollständiger Scheidewand', 3, 'Sauerstoffreiches und sauerstoffarmes Blut mischen sich kaum.']] },
    O: [
      { t: 'Ein Jahr im Leben der Zauneidechse: Bringe die Abschnitte in die richtige Reihenfolge.', items: ['Im zeitigen Frühjahr verteidigen die Männchen ihre Reviere und paaren sich.', 'Das Weibchen legt sechs bis zwölf Eier in ein warmes, feuchtes Erdversteck.', 'Nach etwa zwei Monaten schlüpfen die jungen Eidechsen.', 'Im Herbst verkriechen sich die Eidechsen in frostsichere Erdhöhlen.', 'Im nächsten Frühjahr sind die Jungen geschlechtsreif.'], n: 4, w: 'Paarung im Frühjahr, Eier im Sommer, Schlüpfen nach zwei Monaten, Winter in der Erdhöhle.' },
      { t: 'Häutung: Bringe die Schritte in die richtige Reihenfolge.', items: ['Die Eidechse wächst, die Schuppenhaut aber nicht.', 'Unter der alten Haut bildet sich eine neue, dehnbare Haut.', 'Die alte Haut löst sich in Fetzen ab.', 'Die neue Haut ist nun außen.'], w: 'Die Schuppenhaut wächst nicht mit, darum muss sie regelmäßig erneuert werden.' },
    ],
    F: [
      { f: 'Wie sitzen die Beine der Zauneidechse am Körper?', a: 'seitlich am Rumpf: Der Bauch berührt oft den Boden.', x: ['senkrecht unter dem Körper wie beim Hund', 'nur hinten, vorn hat sie keine', 'weit oben am Rücken'], w: 'So kann sie den Körper nur wenig vom Boden heben.', svg: 'echseSkelett' },
      { f: 'Welche Beine setzt die Zauneidechse beim Laufen <b>gleichzeitig</b> nach vorn?', a: 'das linke Vorderbein und das rechte Hinterbein', x: ['beide Vorderbeine', 'beide Hinterbeine', 'alle vier Beine'], w: 'Danach kommen die beiden anderen Beine. Dabei biegt sich der Rumpf stark hin und her.' },
      { f: 'Wie heißt die Fortbewegung, die typisch für Kriechtiere ist?', a: 'schlängelndes Kriechen', x: ['Hüpfen', 'Rudern', 'Gleitflug'], w: 'Die seitlich stehenden Beine und der stark gebogene Rumpf machen sie aus.' },
      { f: 'Was hilft der Zauneidechse beim Klettern an Steinwänden?', a: 'spitze Krallen und nach hinten drehbare Hinterfüße', x: ['Haftscheiben wie beim Laubfrosch', 'Saugnäpfe am Bauch', 'klebriger Schleim'], w: 'Haftscheiben hat der Laubfrosch, ein Lurch.' },
      { f: 'Wo liegt die <b>Sollbruchstelle</b> der Zauneidechse?', a: 'in der Wirbelsäule an der Schwanzwurzel', x: ['im Hals', 'in den Vorderbeinen', 'im Schädel'], w: 'Dort ist die Wirbelsäule schwächer gebaut. Packt ein Feind den Schwanz, reißt er hier ab.', svg: 'echseSkelett' },
      { f: 'Was ersetzt im nachgewachsenen Schwanz die Wirbelsäule?', a: 'ein kurzer Knorpelstab', x: ['neue Wirbel', 'ein Hornstab', 'gar nichts, der Schwanz ist hohl'], w: 'Der Schwanz wird nur zum Teil wieder ergänzt.' },
      { f: 'Was macht der abgerissene Schwanz?', a: 'Er zappelt noch kurz und lenkt den Feind ab.', x: ['Er wächst zu einer neuen Eidechse.', 'Er spritzt Gift.', 'Er rollt sich zusammen und stirbt sofort.'], w: 'Währenddessen kann die Eidechse fliehen.' },
      { f: 'Warum muss sich die Zauneidechse <b>häuten</b>?', a: 'Die Schuppenhaut wächst nicht mit.', x: ['Die Haut wird schmutzig.', 'Sie will ihre Farbe wechseln.', 'Nur so kann sie trinken.'], w: 'Unter der alten Haut bildet sich zuerst eine neue. Dann löst sich die alte in Teilen ab.' },
      { f: 'Wovor schützt die Schuppenhaut die Zauneidechse?', a: 'vor Austrocknung und vor Verletzungen', x: ['vor Kälte im Winter', 'vor Lärm', 'vor dem Ertrinken'], w: 'Darum lebt sie gut bei heißer, trockener Luft: Sie ist ein Trockenlufttier.', svg: 'echseHaut' },
      { f: 'Was kann die Zauneidechse mit ihren spitzen Zähnen?', a: 'Beute festhalten, aber nicht zerkleinern', x: ['Beute zerkauen', 'Gift einspritzen', 'Blätter abbeißen'], w: 'Sie zerquetscht die Beute mit dem Kiefer und schluckt sie unzerkaut.' },
      { f: 'Wohin bringt die gespaltene Zunge die Geruchsstoffe?', a: 'zum Riechorgan im Gaumen', x: ['in die Nase', 'in den Magen', 'zu den Ohren'], w: 'Beim Jagen helfen ihr der Geruchssinn und die guten Augen.' },
      { f: 'Die Lunge der Zauneidechse ist innen stärker gekammert als die Lunge der Lurche. Was bringt das?', a: 'Die innere Oberfläche wird größer: Sie nimmt mehr Sauerstoff auf.', x: ['Die Lunge wird leichter.', 'Sie kann unter Wasser atmen.', 'Sie kann lauter rufen.'], w: 'Eine Hautatmung wie beim Frosch hat sie nicht. Durch die Hornschuppen geht kein Sauerstoff.', svg: 'echseOrgane' },
      { f: 'Was ist am <b>Herz</b> der Zauneidechse besonders?', a: 'Eine Scheidewand trennt es fast ganz: sauerstoffreiches und sauerstoffarmes Blut mischen sich kaum.', x: ['Es hat gar keine Kammern.', 'Es liegt im Schwanz.', 'Es schlägt nur im Sommer.'], w: 'Der Blutkreislauf ist weiter entwickelt als bei den Lurchen.' },
      { f: 'Was tun Zauneidechsen-Männchen zur Paarungszeit im Frühjahr?', a: 'Sie verteidigen ihr Revier und locken Weibchen an.', x: ['Sie bauen ein Nest.', 'Sie wandern zum Laichgewässer.', 'Sie bewachen die Eier.'], w: 'Im Frühjahr sind die Männchen grün gefärbt, später werden sie braun wie die Weibchen.' },
      { f: 'Wie viele Eier legt ein Zauneidechsen-Weibchen ungefähr?', a: 'sechs bis zwölf', x: ['genau eins', 'mehrere Tausend wie ein Frosch', 'etwa hundert'], w: 'Sie sind weiß und haben eine pergamentartige Hülle, keine harte Kalkschale.' },
      { f: 'Wer kümmert sich um das Gelege der Zauneidechse?', a: 'niemand: Allein die Wärme der Umgebung lässt die Eier sich entwickeln.', x: ['die Mutter, sie brütet', 'der Vater', 'beide Eltern abwechselnd'], w: 'Das Weibchen sucht nur einen guten Platz aus. Das ist Brutfürsorge.' },
      { f: 'Wie lang sind junge Zauneidechsen beim Schlüpfen?', a: 'etwa fünf Zentimeter', x: ['etwa fünf Millimeter', 'etwa 50 Zentimeter', 'so lang wie die Eltern'], w: 'Sie schlüpfen nach etwa zwei Monaten und sind sofort selbstständig.' },
      { f: 'Welche Farbe haben Zauneidechsen-Männchen im Frühjahr?', a: 'grün', x: ['blau', 'rot', 'schwarz'], w: 'Später im Jahr nehmen sie die braune Tarnfärbung der Weibchen an.', svg: 'zauneidechse' },
      { f: 'Wie lang ist eine Zauneidechse <b>ohne</b> Schwanz ungefähr?', a: 'etwa 9 Zentimeter', x: ['etwa 1 Zentimeter', 'etwa 50 Zentimeter', 'etwa 1 Meter'], w: 'Der Schwanz kann noch einmal bis zu 14 Zentimeter lang werden.' },
      { f: 'Warum sonnt sich eine Zauneidechse am Morgen?', a: 'Sie ist wechselwarm und muss sich aufwärmen, bevor sie aktiv sein kann.', x: ['Sie will braun werden.', 'Sie trocknet ihre Haut.', 'Sie schläft dort am liebsten.'], w: 'Ihre Körpertemperatur kann sie nicht selbst regeln. Sie richtet sich nach der Umgebung.', ex: 'waerme' },
      { f: 'An einem heißen Sommertag wechselt die Eidechse mehrmals ihren Platz. Warum?', a: 'So hält sie ihren Körper nicht zu kalt und nicht zu heiß.', x: ['Sie sucht ihre Eier.', 'Sie hat sich verlaufen.', 'Sie will andere Eidechsen ärgern.'], w: 'Ist es ihr zu heiß, geht sie in den Schatten. Ist es ihr zu kalt, geht sie in die Sonne.', ex: 'waerme' },
      { f: 'Welche Eidechse ist braun, schlank und klettert gern an Mauern und Felsen?', a: 'die Mauereidechse', x: ['die Smaragdeidechse', 'die Blindschleiche', 'der Komodowaran'], w: 'Ihr Name sagt, wo man sie findet.' },
      { f: 'Welche heimische Eidechse ist leuchtend grün und mit bis zu 50 Zentimetern die größte?', a: 'die Östliche Smaragdeidechse', x: ['die Zauneidechse', 'die Mauereidechse', 'die Waldeidechse'], w: 'Zur Paarungszeit färbt sich die Kehle der Männchen blau. In Sachsen ist sie vom Aussterben bedroht.' },
    ],
    T: [
      { f: 'Packt ein Feind den Schwanz, reißt er an der ___ ab.', a: 'Sollbruchstelle', w: 'Dort ist die Wirbelsäule schwächer gebaut.' },
      { f: 'Die Eier der Zauneidechse haben eine ___ Hülle.', a: ['pergamentartige', 'pergamentartig', 'ledrige', 'weiche'], w: 'Keine harte Kalkschale wie beim Hühnerei.' },
      { f: 'Weil sich ihre Körpertemperatur nach der Umgebung richtet, ist die Eidechse ___.', a: 'wechselwarm', w: 'Wie Lurche und Fische.' },
      { f: 'Die typische Fortbewegung der Kriechtiere heißt schlängelndes ___.', a: 'Kriechen', w: 'Beine seitlich, Rumpf stark gebogen.' },
      { f: 'Mit Kot und Harn verlassen bei der Eidechse auch die Eier den Körper durch die ___.', a: 'Kloake', w: 'Die Kloake ist ein gemeinsamer Ausgang.' },
    ],
    A: { w: ['Die Zauneidechse schluckt ihre Beute unzerkaut.', 'Die Lunge der Eidechse ist stärker gekammert als die des Frosches.', 'Die Eier der Zauneidechse haben eine pergamentartige Hülle.', 'Junge Zauneidechsen sind nach dem Schlüpfen sofort selbstständig.'],
      f: ['Die Zauneidechse zerkaut ihre Beute mit Backenzähnen.', 'Die Eier der Zauneidechse haben eine harte Kalkschale.', 'Die Zauneidechse brütet ihre Eier selbst aus.', 'Die Zauneidechse kann ihre Körpertemperatur selbst regeln.'] },
    extra: {
      skelett: () => U.beschriften('skelett', SKEL, H_ZAUN),
      haut: () => U.beschriften('haut', HAUT, H_ZAUN),
      organe: () => U.beschriften('organe', ORG, H_ZAUN),
      wo,
    },
  }, { frage: 40, tippen: 10, ordnen: 8, sortieren: 12, passtNicht: 5, aussage: 8, skelett: 10, haut: 5, organe: 14, wo: 12 });

  // ===================================================== Thema: Schlangen genau (S. 72–75)
  const H_SCHL = 'Ringelnatter: gelbe Flecken, verschlingt Frösche und Fische lebend. Kreuzotter: Zickzackband, Giftzähne, lebend gebärend. Glattnatter: erstickt Beute durch Umschlingen.';
  const SCHAED = { svg: 'schlangenSchaedel', teile: SCHAEDEL_TEILE, h: 'Oben die Augenhöhle, vorn der kurze Oberkiefer mit dem großen Zahn, hinten der Kieferstiel, unten der lange Unterkiefer.',
    was: { 'Augenhöhle': 'Hier sitzt das Auge.', 'Oberkiefer': 'Er ist kurz und kann sich drehen: So klappt der Giftzahn nach vorn.', 'Giftzahn': 'Durch ihn fließt das Gift aus der Giftdrüse in die Bisswunde.', 'Kieferstiel': 'Dieser zusätzliche Knochen lässt das Maul besonders weit aufgehen.', 'Unterkiefer': 'Seine zwei Hälften sind vorn nur durch ein dehnbares Band verbunden.' } };
  G.ktSchlangeGenau = baue('b5-kt-schlange-genau', {
    h: H_SCHL,
    E: { f: 'Welche Schlange ist das? Achte auf Auge, Kopf und Zeichnung.', arten: [['kopfRingelnatter', 'Ringelnatter', 'Runde Pupille, gelbe Halbmond-Flecken am Hinterkopf, große Schilde auf dem Kopf.'], ['kopfKreuzotter', 'Kreuzotter', 'Senkrechte Schlitzpupille, viele kleine Schuppen auf dem Kopf, dunkles Band hinter dem Auge, Zickzackband.'], ['kopfGlattnatter', 'Glattnatter', 'Dunkler Streifen vom Auge bis zum Mundwinkel.']] },
    S: { kats: ['Ringelnatter', 'Kreuzotter', 'Glattnatter'], f: (x) => `Ringelnatter, Kreuzotter oder Glattnatter? <b>${x}</b>`, h: H_SCHL,
      items: [['gelbe Halbmond-Flecken am Hinterkopf', 0], ['häufigste Schlange in Deutschland', 0], ['wird über einen Meter lang', 0], ['jagt Frösche und Fische am Gewässer', 0], ['legt Eier in Komposthaufen', 0],
        ['Giftzähne im Oberkiefer', 1], ['dunkles Zickzackband auf dem Rücken', 1], ['beißt kurz zu und lässt die Beute los', 1], ['senkrechte Schlitzpupille', 1], ['lauert unbeweglich auf Mäuse', 1],
        ['erstickt Beute durch Umschlingen', 2], ['dunkler Streifen vom Auge zum Mundwinkel', 2], ['wird bis zu 80 Zentimeter lang', 2], ['grau-braun mit dunkelbraunen Flecken', 2]] },
    O: [
      { t: 'Wie frisst die Ringelnatter einen Frosch? Bringe die Schritte in die richtige Reihenfolge.', items: ['Beim Züngeln nimmt sie den Geruch des Frosches auf.', 'Sie nähert sich langsam und stößt plötzlich zu.', 'Die nach hinten gerichteten Zähne halten den Frosch fest.', 'Die Unterkieferhälften schieben sich abwechselnd vor und zurück.', 'Sie verschlingt den Frosch unzerkaut.'], w: 'Riechen, zustoßen, festhalten, abwechselnd vorschieben, verschlingen.', ex: { mode: 'schlucken', nach: true, merk: 'So frisst die Ringelnatter: riechen, zustoßen, festhalten, die Unterkieferhälften abwechselnd vorschieben, unzerkaut verschlingen.' } },
      { t: 'Wie gleitet die Ringelnatter vorwärts? Bringe die Schritte in die richtige Reihenfolge.', items: ['Rippenmuskeln ziehen ein Rippenpaar nach vorn.', 'Die breiten Bauchschuppen an dieser Stelle stellen sich auf.', 'Die aufgestellten Schuppen halten sich am Boden fest.', 'Der Körperabschnitt davor wird nach vorn geschoben.', 'Das wiederholt sich Abschnitt für Abschnitt.'], w: 'Rippen vor, Schuppen auf, festhalten, vorschieben, wiederholen.', ex: { mode: 'gleiten', nach: true, merk: 'So gleitet die Ringelnatter: Rippen vor, Bauchschuppen auf, festhalten, Körper vorschieben, Abschnitt für Abschnitt.' } },
      { t: 'Wie jagt die Kreuzotter? Bringe die Schritte in die richtige Reihenfolge.', items: ['Sie lauert unbeweglich auf eine Maus.', 'Sie stößt blitzschnell vor, die Giftzähne klappen nach vorn.', 'Sie beißt kurz zu und lässt die Maus gleich wieder los.', 'Das Gift tötet die Maus.', 'Sie spürt die tote Maus mit dem Geruchssinn auf und verschlingt sie.'], w: 'Lauern, zubeißen, loslassen, warten, aufspüren, verschlingen.' },
    ],
    F: [
      { f: 'Wie lang kann eine Ringelnatter werden?', a: 'über einen Meter', x: ['etwa 10 Zentimeter', 'etwa 30 Zentimeter', 'über fünf Meter'], w: 'Sie ist die häufigste heimische Schlange.', svg: 'ringelnatter' },
      { f: 'Was trägt fast jeder Wirbel einer Schlange?', a: 'ein Paar frei beweglicher Rippen', x: ['ein Bein', 'einen Giftzahn', 'eine Flosse'], w: 'Nur der kurze Hals und der Schwanz haben keine Rippen.' },
      { f: 'Wie bewegt sich die Ringelnatter im Wasser fort?', a: 'Sie schlängelt sich in Windungen hin und her.', x: ['Sie paddelt mit kleinen Beinen.', 'Sie läuft über den Grund.', 'Sie stößt Wasser aus wie ein Tintenfisch.'], w: 'Ihre lange, sehr bewegliche Wirbelsäule erlaubt enge Windungen.' },
      { f: 'Wie kann die Ringelnatter gleiten, fast ohne sich zur Seite zu biegen?', a: 'Rippen werden nach vorn gezogen, die Bauchschuppen stellen sich auf und halten sich fest.', x: ['Sie rollt auf ihren Schuppen wie auf Rädern.', 'Sie stößt sich nur mit dem Schwanz ab.', 'Sie springt in kleinen Sprüngen.'], w: 'Die Rippen sind über Rippenmuskeln mit der Bauchdecke verbunden.' },
      { f: 'Welche Beute jagt die Ringelnatter vor allem?', a: 'Frösche und Fische', x: ['Mäuse und Vögel', 'Gras und Beeren', 'Schnecken und Regenwürmer'], w: 'Sie jagt meist am Ufer eines Gewässers.' },
      { f: 'Wann kann die Ringelnatter ein Beutetier <b>sehen</b>?', a: 'nur, wenn es sich bewegt', x: ['immer, auch im Dunkeln', 'nie, sie ist blind', 'nur unter Wasser'], w: 'Darum ist der Geruchssinn für die Jagd viel wichtiger.' },
      { f: 'Warum bewegt die Ringelnatter beim Züngeln den Kopf hin und her?', a: 'So findet sie heraus, aus welcher Richtung ein Geruch kommt.', x: ['So verscheucht sie Fliegen.', 'So droht sie Feinden.', 'So trocknet sie die Zunge.'], w: 'Die gespaltene Zunge bringt die Geruchsstoffe zum Riechorgan im Gaumen.' },
      { f: 'In welche Richtung zeigen die Zähne der Ringelnatter?', a: 'nach hinten, zum Schlund', x: ['nach vorn', 'zur Seite', 'nach oben'], w: 'So kann die Beute nur in eine Richtung rutschen: hinein.' },
      { f: 'Wie kann eine Schlange eine Beute schlucken, die dicker ist als ihr Kopf?', a: 'Die Unterkieferhälften sind vorn nur locker verbunden, und der Kieferstiel lässt das Maul weit aufgehen.', x: ['Sie zerbeißt die Beute vorher in Stücke.', 'Sie saugt die Beute aus.', 'Ihr Kopf wächst beim Fressen.'], w: 'Das dehnbare Band zwischen den Unterkieferhälften gibt nach.', svg: 'schlangenSchaedel' },
      { f: 'Wie heißt der zusätzliche Knochen im Kiefergelenk, der das Maul weit öffnet?', a: 'Kieferstiel', x: ['Schienbein', 'Brustbein', 'Giftzahn'], w: 'Ihn haben Schlangen, wir nicht.', svg: 'schlangenSchaedel' },
      { f: 'Woran stirbt die Beute der Ringelnatter?', a: 'Sie erstickt beim Verschlucken oder wird von den Verdauungssäften getötet.', x: ['an einem Giftbiss', 'durch Erwürgen', 'durch einen Schlag mit dem Schwanz'], w: 'Die Ringelnatter ist ungiftig.' },
      { f: 'Wie viele Eier legt eine Ringelnatter höchstens?', a: 'bis zu 30', x: ['genau eins', 'bis zu 3', 'mehrere Tausend'], w: 'Sie legt sie an warm-feuchte Orte wie Komposthaufen oder Schilf. Im Frühherbst schlüpfen bleistiftgroße Junge.' },
      { f: 'Mit wie vielen Jahren wird eine Ringelnatter geschlechtsreif?', a: 'mit drei bis vier Jahren', x: ['nach einem Monat', 'mit zwanzig Jahren', 'gleich nach dem Schlüpfen'], w: 'Die Paarung ist im Frühjahr.' },
      { f: 'Wo lebt die Kreuzotter in Deutschland vor allem?', a: 'in Heidelandschaften und auf sonnigen Geröllhalden in den Mittelgebirgen', x: ['in Teichen und Flüssen', 'mitten in Großstädten', 'im Meer'], w: 'Sie braucht sonnige Plätze und Verstecke.', svg: 'kreuzotter' },
      { f: 'Wie unterscheidet sich die Kreuzotter im Körperbau von der Ringelnatter?', a: 'Sie ist kürzer und gedrungener, der Kopf ist deutlich vom Rumpf abgesetzt.', x: ['Sie ist länger und schlanker.', 'Sie hat vier kurze Beine.', 'Sie ist genauso gebaut, nur grün.'], w: 'Typisch ist das dunkle Zickzackband. Es gibt aber auch einfarbige Tiere.' },
      { f: 'Was passiert mit den Giftzähnen der Kreuzotter, wenn sie das Maul öffnet?', a: 'Sie klappen nach vorn und stellen sich auf.', x: ['Sie fallen aus.', 'Sie werden kürzer.', 'Nichts, sie liegen immer flach.'], w: 'Beim Biss fließt Gift aus den Giftdrüsen im Oberkiefer in die Wunde.', svg: 'schlangenSchaedel' },
      { f: 'Woher kommt das Gift der Kreuzotter?', a: 'aus Giftdrüsen im Oberkiefer', x: ['aus dem Magen', 'aus der Zunge', 'aus der Schwanzspitze'], w: 'Es fließt durch die Giftzähne in die Bisswunde.' },
      { f: 'Warum lässt die Kreuzotter die Maus nach dem Biss gleich wieder los?', a: 'Das Gift wirkt von allein, sie spürt die tote Maus später mit dem Geruchssinn auf.', x: ['Die Maus schmeckt ihr nicht.', 'Sie hat Angst vor der Maus.', 'Sie will die Maus zähmen.'], w: 'So kann die Maus sie nicht verletzen.' },
      { f: 'Wie gefährlich ist der Biss der Kreuzotter?', a: 'Für kleine Tiere meist tödlich, für Menschen kaum gefährlich.', x: ['Für Menschen immer tödlich.', 'Für alle völlig harmlos.', 'Nur für Fische gefährlich.'], w: 'Trotzdem gilt: Abstand halten, nach einem Biss ruhig bleiben und zum Arzt.' },
      { f: 'Wie kommen junge Kreuzottern zur Welt?', a: 'Sie schlüpfen schon im Körper der Mutter aus den Eiern und werden lebend geboren.', x: ['Sie schlüpfen im Komposthaufen.', 'Als Larven im Wasser.', 'Aus Eiern mit harter Kalkschale im Nest.'], w: 'Kreuzottern sind lebend gebärend. Die fünf bis fünfzehn Jungen kommen im September zur Welt.' },
      { f: 'Wie tötet die <b>Glattnatter</b> größere Beutetiere?', a: 'Sie umschlingt sie und erstickt sie.', x: ['mit einem Giftbiss', 'Sie ertränkt sie.', 'gar nicht, sie frisst Pflanzen'], w: 'Erst danach frisst sie die Beute.', svg: 'kopfGlattnatter' },
      { f: 'Woran erkennst du die Glattnatter?', a: 'an einem dunklen Streifen vom Auge bis zum Mundwinkel', x: ['an gelben Halbmond-Flecken', 'am dunklen Zickzackband', 'an einer roten Kehle'], w: 'Sie ist grau-braun mit dunkelbraunen Flecken, bis zu 80 Zentimeter lang und lebt an Waldrändern und auf Lichtungen. Sie ist eher selten.' },
      { f: 'Welche Pupille hat die Kreuzotter?', a: 'senkrecht und schlitzförmig', x: ['rund', 'waagerecht', 'herzförmig'], w: 'Die Ringelnatter hat eine runde Pupille.', svg: 'kopfKreuzotter' },
      { f: 'Womit ist der Kopf der Ringelnatter oben bedeckt?', a: 'mit wenigen großen Schildern', x: ['mit vielen winzigen Schuppen', 'mit Federn', 'mit weicher, nackter Haut'], w: 'Bei der Kreuzotter sind es vor allem viele kleine Schuppen.' },
      { f: 'Welche Zähne hat die Kreuzotter, die Ringelnatter aber nicht?', a: 'Giftzähne', x: ['Gaumenzähne', 'Zähne im Unterkiefer', 'nach hinten gerichtete Zähne'], w: 'Die Ringelnatter ist ungiftig.' },
    ],
    T: [
      { f: 'Der zusätzliche Knochen im Kiefergelenk der Schlange heißt ___.', a: 'Kieferstiel', w: 'Er lässt das Maul besonders weit aufgehen.' },
      { f: 'Die Jungen der Kreuzotter schlüpfen im Körper der Mutter. Sie ist ___ gebärend.', a: 'lebend', w: 'Die Jungen kommen im September zur Welt.' },
      { f: 'Die beiden Hälften des Unterkiefers sind vorn nur durch ein ___ Band verbunden.', a: ['elastisches', 'dehnbares', 'elastisch', 'dehnbar'], w: 'So geht das Maul sehr weit auf.' },
      { f: 'Die Glattnatter tötet größere Beute durch ___.', a: ['Umschlingen', 'Erwürgen', 'Ersticken'], w: 'Sie hat kein Gift.' },
      { f: 'Die Kreuzotter trägt ihre Giftzähne im ___.', a: 'Oberkiefer', w: 'Dort liegen auch die Giftdrüsen.' },
    ],
    A: { w: ['Die Ringelnatter ist die häufigste heimische Schlange.', 'Die Kreuzotter lässt ihre Beute nach dem Biss los.', 'Schlangen verschlingen ihre Beute unzerkaut.', 'Die Glattnatter erstickt ihre Beute durch Umschlingen.'],
      f: ['Die Ringelnatter tötet ihre Beute mit Gift.', 'Schlangen zerkauen ihre Beute.', 'Die Kreuzotter legt ihre Eier in Komposthaufen.', 'Die Ringelnatter sieht auch Beute gut, die sich nicht bewegt.'] },
    extra: { schaedel: () => U.beschriften('schaedel', SCHAED, H_SCHL) },
  }, { frage: 46, tippen: 10, ordnen: 14, sortieren: 16, passtNicht: 6, aussage: 8, erkennen: 10, schaedel: 8 });

  // Wärme-Fragen: statt Merkzettel die Animation „Eidechse am heißen Tag“ (mit Knopf nach der Aufgabe)
  const fr = D.arten['b5-kt-zaun'].frage;
  D.arten['b5-kt-zaun'].frage = () => {
    const t = fr(), e = (D.banken['b5-kt-zaun'].F || []).find((x) => nurText(x.f) === t.ex.q);
    if (e && e.ex === 'waerme') t.ex = { mode: 'waerme', nach: true, art: 'frage', szene: -1, merk: t.ex.merk };
    return t;
  };

  // ===================================================== Kriechtiere benötigen Schutz (S. 76–77): mehr aus dem Buch
  const BS = D.banken['b5-kt-schutz'];
  if (BS) {
    BS.F.push(
      { f: 'Wie viele Kriechtierarten sind in Deutschland heimisch?', a: 'dreizehn', x: ['drei', 'etwa hundert', 'über tausend'], w: 'Nur wenige davon sind noch häufig, zum Beispiel Zauneidechse, Mauereidechse, Blindschleiche und Ringelnatter.' },
      { f: 'Wer ist der größte Feind der heimischen Kriechtiere?', a: 'der Mensch', x: ['der Storch', 'der Mäusebussard', 'der Igel'], w: 'Natürliche Feinde wie Greifvögel und Störche sind nicht der Hauptgrund für den Rückgang. Der Mensch zerstört ihre Lebensräume.' },
      { f: 'Welche Rolle spielen Eidechsen in der Nahrungskette?', a: 'Sie fressen Insekten, Spinnen und Würmer und sind selbst Nahrung für Greifvögel und Störche.', x: ['Sie fressen Pflanzen und werden von niemandem gefressen.', 'Sie fressen nur Greifvögel.', 'Sie spielen keine Rolle.'], w: 'Kriechtiere sind wichtige Glieder in Nahrungsketten.' },
      { f: 'Welcher Ort ist ein typisches Rückzugsgebiet für Kriechtiere?', a: 'ein alter Steinbruch', x: ['ein großer Parkplatz', 'ein frisch gemähter Rasen', 'ein Hallenbad'], w: 'Auch Hochmoore, Heideflächen, Bahndämme, Mauerreste und Feldhecken bieten viele Verstecke.' },
      { f: 'Wodurch gehen Lebensräume von Kriechtieren verloren?', a: 'Hecken werden entfernt, Wohngebiete gebaut und Flächen für die Landwirtschaft genutzt.', x: ['durch zu viele Steinhaufen', 'durch neue Hecken', 'durch Naturschutzgebiete'], w: 'Dann fehlen Sonnenplätze, Verstecke und Orte für die Eier.' },
      { f: 'Warum verschwinden Mauereidechsen an manchen Felswänden?', a: 'Dort wird Klettersport betrieben, die Tiere werden gestört.', x: ['Die Felsen werden zu warm.', 'Dort gibt es zu viele Insekten.', 'Sie ziehen freiwillig in die Stadt.'], w: 'Auch Freizeit in der Natur kann Tiere stören.' },
      { f: 'Warum wird die Ringelnatter seltener?', a: 'Feuchtgebiete werden trockengelegt, um Ackerland zu gewinnen.', x: ['Sie wird von Kreuzottern gefressen.', 'Es gibt zu viele Frösche.', 'Sie verträgt keine Sonne.'], w: 'Ohne Gewässer fehlen ihr Frösche und Fische.' },
      { f: 'Warum ist die Europäische Sumpfschildkröte so selten geworden?', a: 'Früher wurde sie gejagt und gegessen.', x: ['Sie verträgt kein Wasser.', 'Sie wird von Ringelnattern gefressen.', 'Sie legt keine Eier mehr.'], w: 'Sie lebt in ruhigen, klaren Seen mit dichtem Uferbewuchs.' },
      { f: 'Welche Eidechse ist in Sachsen vom Aussterben bedroht?', a: 'die Östliche Smaragdeidechse', x: ['die Zauneidechse', 'die Blindschleiche', 'der Komodowaran'], w: 'Sie wird bis zu 50 Zentimeter lang und ist leuchtend grün. Die Männchen haben zur Paarungszeit eine blaue Kehle.' },
      { f: 'Warum sind alte Steinmauern so wichtig für Kriechtiere?', a: 'Sie dienen als Ort für die Eiablage und als Versteck.', x: ['Dort gibt es Wasser zum Schwimmen.', 'Dort ist es immer dunkel und kalt.', 'Dort wachsen Früchte.'], w: 'Darum sollen alte Trockenmauern erhalten bleiben.' },
      { f: 'Warum schaden Insektenvernichtungsmittel den Kriechtieren doppelt?', a: 'Sie vernichten die Nahrung und die Giftstoffe schädigen die Tiere selbst.', x: ['Sie machen die Steine zu heiß.', 'Sie lassen Hecken wachsen.', 'Sie schaden gar nicht.'], w: 'Eidechsen fressen vor allem Insekten und Spinnen.' },
    );
    BS.S.items.push(['Hochmoor trockenlegen', 1, 'Viele Kriechtiere verlieren so ihren Lebensraum.'], ['Klettern an Felsen mit Mauereidechsen', 1, 'Die Tiere werden gestört und verschwinden.'], ['Steinhaufen aufschichten', 0]);
  }

  // ===================================================== Wahlbereich: Reptilien vergangener Zeiten (S. 78–81)
  const H_SAUR = 'Erdzeitalter: Erdurzeit, Erdfrühzeit, Erdaltertum, Erdmittelalter (Trias, Jura, Kreide), Erdneuzeit. Das Erdmittelalter war die Blütezeit der Reptilien.';
  const ZEIT = { kats: ['Erdaltertum', 'Erdmittelalter', 'Erdneuzeit'], f: (x) => `In welchem Erdzeitalter lebten sie zuerst? <b>${x}</b>`, h: 'Erdaltertum: erste Fische, Lurche, Kriechtiere. Erdmittelalter: Saurier, erste Säuger, Urvogel. Erdneuzeit: Mammut, Urpferdchen, Mensch.',
    items: [['Trilobiten', 0], ['Quastenflosser', 0], ['die ersten Fische', 0, 'Vor etwa 500 Millionen Jahren.'], ['die ersten Lurche', 0, 'Vor etwa 300 Millionen Jahren.'],
      ['Brachiosaurus', 1], ['Tyrannosaurus', 1], ['Urvogel', 1], ['die ersten Säugetiere', 1, 'Sie lebten schon zur Zeit der Saurier.'], ['Ichthyosaurier', 1],
      ['Mammut', 2], ['Urpferdchen', 2], ['der Mensch', 2]] };
  const SAURIER = { kats: ['Pflanzenfresser an Land', 'Raubsaurier', 'im Meer', 'in der Luft'], f: (x) => `Wohin gehört dieser Saurier? <b>${x}</b>`, h: 'Die meisten Dinosaurier fraßen Pflanzen. Raubsaurier jagten. Fischsaurier lebten im Meer, Flugsaurier in der Luft.',
    items: [['Brachiosaurus', 0, 'Ein Riese, der täglich etwa eine halbe Tonne Pflanzen fraß.'], ['Triceratops', 0, 'Er lebte in Herden.'], ['Stegosaurus', 0, 'Mit spitzen Fortsätzen am Schwanzende wehrte er sich.'],
      ['Tyrannosaurus', 1, '14 Meter lang, Zähne bis 18 Zentimeter.'], ['Allosaurus', 1], ['Velociraptor', 1, 'Er lief auf den Hinterbeinen, ähnlich wie heutige Vögel.'],
      ['Ichthyosaurier (Fischsaurier)', 2, 'Er sah aus wie ein Delfin, war aber ein Kriechtier.'], ['Plesiosaurus', 2], ['Flugsaurier', 3, 'Nahe Verwandte der Dinosaurier.']] };
  G.ktSaurier = baue('b5-kt-saurier', {
    h: H_SAUR,
    S: SAURIER,
    O: [
      { t: 'Wie entsteht ein Fossil? Bringe die Schritte in die richtige Reihenfolge.', items: ['Ein Tier stirbt am Ufer eines Gewässers.', 'Sand und Schlick bedecken den Körper schnell.', 'Die Weichteile zersetzen sich.', 'Unter immer dickeren Schichten werden die Knochen zu Gestein.', 'Die Erdkruste hebt sich, Regen und Wind tragen die Schichten ab.', 'Das versteinerte Skelett wird freigelegt.'], w: 'Schnell bedeckt, langsam versteinert, spät freigelegt.', ex: { mode: 'fossil', nach: true, merk: 'So entsteht ein Fossil: schnell bedeckt, Weichteile zersetzt, Knochen werden Gestein, Schichten abgetragen, Fossil freigelegt.' } },
      { t: 'Bringe die Erdzeitalter in die richtige Reihenfolge. Beginne mit dem ältesten.', items: ['Erdurzeit', 'Erdfrühzeit', 'Erdaltertum', 'Erdmittelalter', 'Erdneuzeit'], w: 'Urzeit, Frühzeit, Altertum, Mittelalter, Neuzeit: wie in der Geschichte von alt zu neu.', ex: { mode: 'zeitalter', nach: true, merk: 'Erdurzeit → Erdfrühzeit → Erdaltertum → Erdmittelalter → Erdneuzeit. Die Erdneuzeit dauert bis heute.' } },
      { t: 'Das Erdmittelalter hat drei Abschnitte. Beginne mit dem ältesten.', items: ['Trias', 'Jura', 'Kreide'], w: 'Sie sind nach Gesteinsarten benannt, die in dieser Zeit entstanden.', ex: { mode: 'zeitalter', nach: true, merk: 'Trias → Jura → Kreide. Mit der Kreidezeit endete vor etwa 65 Millionen Jahren die Zeit der Saurier.' } },
      { t: 'Welche Wirbeltiere gab es zuerst? Beginne mit den ältesten.', items: ['Fische (vor etwa 500 Millionen Jahren)', 'Lurche (vor etwa 300 Millionen Jahren)', 'Kriechtiere (vor etwa 250 Millionen Jahren)'], w: 'Die Kriechtiere eroberten als erste Wirbeltiere endgültig das Land.', ex: { mode: 'zeitalter', nach: true, merk: 'Fische vor etwa 500, Lurche vor etwa 300, Kriechtiere vor etwa 250 Millionen Jahren.' } },
    ],
    F: [
      { f: 'Was sind <b>Fossilien</b>?', a: 'Überreste von Tieren und Pflanzen aus vorgeschichtlicher Zeit', x: ['Tiere, die heute noch leben', 'besonders seltene Steine ohne Lebensspuren', 'Werkzeuge der Steinzeit'], w: 'Fossilien zeigen, wie Lebewesen früher ausgesehen haben.' },
      { f: 'Warum bleibt ein totes Tier nur selten als Fossil erhalten?', a: 'Meist wird es schnell von anderen Tieren gefressen oder zersetzt.', x: ['Weil Knochen sich in Luft auflösen.', 'Weil Tiere früher keine Knochen hatten.', 'Weil Fossilien nur im Eis entstehen.'], w: 'Nur wenn Sand und Schlick den Körper schnell bedecken, kann er versteinern.', ex: 'fossil' },
      { f: 'Wie kommt ein Fossil, das tief im Gestein lag, wieder an die Oberfläche?', a: 'Die Erdkruste hebt sich, Regen und Wind tragen die Schichten darüber ab.', x: ['Das Tier gräbt sich selbst heraus.', 'Es schwimmt im Grundwasser nach oben.', 'Es wird von Vögeln ausgegraben.'], w: 'Das dauert sehr lange.', ex: 'fossil' },
      { f: 'Wann ist die Erde ungefähr entstanden?', a: 'vor etwa fünf Milliarden Jahren', x: ['vor etwa 5000 Jahren', 'vor etwa fünf Millionen Jahren', 'vor etwa 500 Jahren'], w: 'Diese Zeit heißt Erdurzeit.', ex: 'zeitalter' },
      { f: 'In welchem Erdzeitalter traten die ersten einfachen Lebewesen auf?', a: 'in der Erdfrühzeit', x: ['in der Erdneuzeit', 'im Erdmittelalter', 'in der Kreidezeit'], w: 'Die Erdfrühzeit begann vor etwa 4,5 Milliarden Jahren.', ex: 'zeitalter' },
      { f: 'Vor wie vielen Jahren entwickelten sich die ersten Kriechtiere?', a: 'vor etwa 250 Millionen Jahren', x: ['vor etwa 250 Jahren', 'vor etwa 2500 Jahren', 'vor etwa 25 Milliarden Jahren'], w: 'Fische gab es schon vor etwa 500, Lurche vor etwa 300 Millionen Jahren.', ex: 'zeitalter' },
      { f: 'Welche Wirbeltiere eroberten als <b>erste endgültig</b> das Land?', a: 'die Kriechtiere', x: ['die Fische', 'die Lurche', 'die Säugetiere'], w: 'Lurche brauchen für ihre Eier noch das Wasser. Kriechtiere legen Eier mit Schale an Land.' },
      { f: 'Welches Erdzeitalter war die <b>Blütezeit der Reptilien</b>?', a: 'das Erdmittelalter', x: ['das Erdaltertum', 'die Erdneuzeit', 'die Erdurzeit'], w: 'Es dauerte etwa 190 Millionen Jahre und hat drei Abschnitte: Trias, Jura und Kreide.', ex: 'zeitalter' },
      { f: 'Wonach sind Trias, Jura und Kreide benannt?', a: 'nach Gesteinsarten, die in dieser Zeit entstanden', x: ['nach berühmten Forschern', 'nach Sauriern', 'nach Ländern'], w: 'Kreide ist zum Beispiel ein weißes Gestein.' },
      { f: 'Was geschah am Ende der Kreidezeit vor etwa 65 Millionen Jahren?', a: 'Die meisten Kriechtiere starben schlagartig aus.', x: ['Die ersten Fische entstanden.', 'Die Erde entstand.', 'Die Dinosaurier wurden größer.'], w: 'Danach begann die Erdneuzeit mit vielen neuen Vogel- und Säugetierarten.', ex: 'zeitalter' },
      { f: 'In welchem Erdzeitalter leben wir heute?', a: 'in der Erdneuzeit', x: ['im Erdmittelalter', 'im Erdaltertum', 'in der Kreidezeit'], w: 'In ihr entstanden vor allem neue Vogel- und Säugetierarten, auch der Mensch.', ex: 'zeitalter' },
      { f: 'Wie nennt man die Weiterentwicklung aller Lebewesen im Lauf der Erdgeschichte?', a: 'Evolution', x: ['Metamorphose', 'Häutung', 'Brutpflege'], w: 'Alles Leben auf der Erde hat wohl einen gemeinsamen Ursprung.' },
      { f: 'Wovon ernährten sich die <b>meisten</b> Dinosaurier?', a: 'von Pflanzen', x: ['von Fleisch', 'von Fischen', 'von Insekten'], w: 'Zu den Pflanzenfressern gehörten viele Riesen. Ein Brachiosaurus brauchte täglich etwa eine halbe Tonne Nahrung.' },
      { f: 'Warum konnten Dinosaurier auch in trockenen Gebieten leben?', a: 'Ihre Haut war gut gegen Wasserverlust geschützt.', x: ['Sie tranken nie.', 'Sie hatten Kiemen.', 'Sie lebten nur nachts.'], w: 'Wie bei den heutigen Kriechtieren.' },
      { f: 'Wie lang war der Raubsaurier <b>Tyrannosaurus</b> ungefähr?', a: 'etwa 14 Meter', x: ['etwa 1,4 Meter', 'etwa 140 Meter', 'etwa 40 Zentimeter'], w: 'Er wog etwa sieben Tonnen, sein Kopf war 1,5 Meter lang, die Zähne bis zu 18 Zentimeter.' },
      { f: 'Woher weiß man, dass viele Pflanzen fressende Dinosaurier in <b>Herden</b> lebten?', a: 'aus versteinerten Fußspuren', x: ['aus alten Fotos', 'aus Erzählungen der Steinzeitmenschen', 'aus ihren Liedern'], w: 'Viele Spuren nebeneinander zeigen: Sie zogen gemeinsam. Große Raubsaurier waren wohl Einzelgänger.' },
      { f: 'Wie schützten sich manche Dinosaurier vor Feinden?', a: 'mit Knochenplatten unter der Haut und mit Stacheln', x: ['mit Federn, die Gift enthielten', 'mit einer Schleimschicht', 'gar nicht'], w: 'Ähnlich wie die heutigen Krokodile. Stegosaurus hatte spitze Fortsätze am Schwanz.' },
      { f: 'Wie pflanzten sich Dinosaurier fort?', a: 'Sie legten Eier, manche bewachten das Gelege und betreuten die Jungen.', x: ['Sie bekamen lebende Junge und säugten sie.', 'Sie laichten im Wasser.', 'Sie teilten sich.'], w: 'Das Betreuen der Jungen nennt man Brutpflege.' },
      { f: 'Der Ichthyosaurier sah aus wie ein Delfin. Was war er?', a: 'ein Kriechtier', x: ['ein Säugetier', 'ein Fisch', 'ein Lurch'], w: 'Delfine sind Säugetiere aus der Gruppe der Wale. Gleiche Lebensweise im Meer führte zu ähnlicher Körperform.' },
      { f: 'Wie heißt die Wissenschaft, die Lebewesen vergangener Zeiten und ihre Spuren erforscht?', a: 'Paläontologie', x: ['Astronomie', 'Geografie', 'Ökologie'], w: 'Paläontologen legen Fossilien frei und setzen sie wie ein Puzzle zusammen.' },
      { f: 'Wie lief der Velociraptor?', a: 'nur auf den Hinterbeinen, ähnlich wie heutige Vögel', x: ['auf allen vieren wie ein Krokodil', 'gar nicht, er schwamm', 'er flog nur'], w: 'Seine Vorderbeine waren verhältnismäßig klein.' },
    ],
    T: [
      { f: 'Überreste von Lebewesen aus vorgeschichtlicher Zeit heißen ___.', a: ['Fossilien', 'Fossil', 'Versteinerungen'], w: 'Sie zeigen, wie Lebewesen früher aussahen.' },
      { f: 'Die Blütezeit der Reptilien war das ___.', a: 'Erdmittelalter', w: 'Mit Trias, Jura und Kreide.' },
      { f: 'Die Wissenschaft von den Fossilien heißt ___.', a: 'Paläontologie', w: 'Paläontologen präparieren Fossilien.' },
      { f: 'Die Weiterentwicklung aller Lebewesen heißt ___.', a: 'Evolution', w: 'Sie dauert bis heute an.' },
    ],
    A: { w: ['Die meisten Dinosaurier waren Pflanzenfresser.', 'Ichthyosaurier waren Kriechtiere.', 'Dinosaurier legten Eier.', 'Das Erdmittelalter war die Blütezeit der Reptilien.'],
      f: ['Ichthyosaurier waren Säugetiere.', 'Dinosaurier und Menschen lebten zur gleichen Zeit.', 'Die Erdneuzeit ist das älteste Erdzeitalter.', 'Fossilien entstehen innerhalb weniger Tage.'] },
    extra: { zeitSort: () => U.sortiere('sortieren', ZEIT) },
  }, { frage: 46, ordnen: 18, tippen: 8, sortieren: 10, passtNicht: 4, aussage: 8, zeitSort: 10 });
  // Fragen mit ex: 'fossil' oder 'zeitalter' bekommen die Animation statt des Merkzettels
  const frS = D.arten['b5-kt-saurier'].frage;
  D.arten['b5-kt-saurier'].frage = () => {
    const t = frS(), e = (D.banken['b5-kt-saurier'].F || []).find((x) => nurText(x.f) === t.ex.q);
    if (e && e.ex) t.ex = { mode: e.ex, nach: true, art: 'frage', merk: t.ex.merk };
    return t;
  };

  // ===================================================== Alles auf einen Blick (S. 82) und Teste dich (S. 83)
  const BV = D.banken['b5-kt-vielfalt'];
  if (BV) BV.F.push(
    { f: 'Wie viele Kriechtierarten gibt es ungefähr auf der Welt?', a: 'über 10.000', x: ['etwa 13', 'etwa 100', 'über eine Million'], w: 'In Deutschland sind davon nur dreizehn heimisch.' },
    { f: 'Was haben <b>alle</b> Kriechtiere gemeinsam?', a: 'Wirbelsäule, Lungenatmung, Eier mit Schale, wechselwarm', x: ['Federn und Schnabel', 'Kiemen und Flossen', 'Fell und lebende Junge'], w: 'Darin unterscheiden sie sich von Lurchen, Vögeln und Säugetieren.' },
    { f: 'Welche Kriechtiere häuten sich?', a: 'nur die Schuppenkriechtiere: Echsen und Schlangen', x: ['alle Kriechtiere, auch Schildkröten', 'nur die Krokodile', 'gar keine'], w: 'Ihre Hornschuppen liegen dachziegelartig übereinander.' },
    { f: 'Woraus besteht der Panzer der Schildkröten?', a: 'aus Hornplatten', x: ['aus Federn', 'aus Schleim', 'aus Kalkschale wie ein Ei'], w: 'Krokodile haben Hornplatten, die zusätzlich durch Knochenplatten verstärkt sind.' },
    { f: 'Welches ist das <b>größte</b> heute lebende Kriechtier?', a: 'das Salzwasserkrokodil', x: ['der Komodowaran', 'die Riesenschildkröte', 'die Ringelnatter'], w: 'Es wird bis zu 6,3 Meter lang.' },
    { f: 'Wie groß ist das <b>kleinste</b> Kriechtier der Welt, ein Chamäleon aus Madagaskar?', a: 'so lang wie eine 2-Cent-Münze', x: ['so lang wie ein Lineal', 'so groß wie eine Katze', 'so groß wie ein Fußball'], w: 'Kriechtiere sind in der Größe sehr verschieden.' },
    { f: 'Woran sind Krokodile an das Leben im Wasser angepasst?', a: 'an einem kräftigen Ruderschwanz', x: ['an Kiemen', 'an Schwimmhäuten zwischen den Fingern wie Frösche', 'an Federn'], w: 'Meeresschildkröten haben dafür Gliedmaßen, die zu Flossen umgebildet sind.' },
  );
  const BF = D.banken['b5-kt-fortpfl'];
  if (BF) BF.F.push(
    { f: 'Wo bilden Kriechtier-Männchen die Spermienzellen?', a: 'in den Hoden', x: ['in den Eierstöcken', 'in der Lunge', 'im Magen'], w: 'Die Weibchen bilden in den Eierstöcken die Eizellen.' },
    { f: 'Was passiert bei Kriechtieren direkt nach der Begattung?', a: 'Die Eizellen werden im Körper des Weibchens befruchtet.', x: ['Das Weibchen laicht ins Wasser.', 'Das Männchen besamt den Laich.', 'Es schlüpfen sofort Junge.'], w: 'Das ist die innere Befruchtung.' },
  );
  const BM = D.banken['b5-kt-merkmale'];
  if (BM) BM.F.push(
    { f: 'Teste dich: Zwei Lungen im Vergleich. Die eine ist ein einfacher Sack mit wenigen Falten, die andere ist innen stark gekammert. Welche gehört zum Kriechtier?', a: 'die stark gekammerte', x: ['die einfache mit wenigen Falten', 'beide gleich', 'Kriechtiere haben keine Lunge'], w: 'Kriechtiere atmen nur mit der Lunge, keine Hautatmung: Die Lunge braucht eine große Oberfläche. Lurche atmen zusätzlich durch die Haut.' },
    { f: 'Nenne ein Argument, warum Kriechtiere in Deutschland unter Naturschutz stehen.', a: 'Sie sind selten geworden, weil ihre Lebensräume zerstört werden.', x: ['Sie sind gefährlich für Menschen.', 'Es gibt zu viele von ihnen.', 'Sie fressen die Ernte.'], w: 'Weitere Gründe: wichtig in Nahrungsketten, viele Arten bedroht, Lebensräume verschwinden, Gifte schaden ihnen.' },
  );

  // Fürs Knobeln
  D.kriechtiereKnobel = {
    'b5-kt-zaun': [['Wie heißt die Stelle, an der der Schwanz der Eidechse abreißt?', ['Sollbruchstelle'], 'Dort ist die Wirbelsäule schwächer gebaut.'], ['Wie heißt der gemeinsame Ausgang für Kot, Harn und Eier?', ['Kloake'], 'Ihn haben Kriechtiere, Lurche und Vögel.'], ['Was ersetzt im nachgewachsenen Schwanz die Wirbel?', ['Knorpelstab', 'Knorpel', 'ein Knorpelstab'], 'Der Schwanz wächst nur zum Teil nach.']],
    'b5-kt-saurier': [['Wie heißt die Blütezeit der Reptilien?', ['Erdmittelalter', 'das Erdmittelalter'], 'Mit Trias, Jura und Kreide.'], ['Wie heißt der Fischsaurier, der wie ein Delfin aussah?', ['Ichthyosaurier', 'Ichthyosaurus', 'Fischsaurier'], 'Er war ein Kriechtier.'], ['Wie heißt der letzte Abschnitt des Erdmittelalters?', ['Kreide', 'Kreidezeit'], 'Er endete vor etwa 65 Millionen Jahren.']],
    'b5-kt-schlange-genau': [['Wie heißt der Knochen, der das Maul der Schlange besonders weit öffnet?', ['Kieferstiel'], 'Er sitzt im Kiefergelenk.'], ['Welche heimische Schlange erstickt ihre Beute durch Umschlingen?', ['Glattnatter', 'die Glattnatter', 'Schlingnatter'], 'Erkennbar am Streifen vom Auge zum Mundwinkel.'], ['Wie heißt eine Schlange, deren Junge im Mutterleib schlüpfen? (… gebärend)', ['lebend', 'lebend gebärend', 'lebendgebärend'], 'So ist es bei der Kreuzotter.']],
  };
})();
