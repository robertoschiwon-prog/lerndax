/* BioDax (Biologie) – Erklär-Animationen Klasse 5
 *
 * Die Bild-Modi (karte, reihe, faecher, bild) und die Anmeldung der Themen stehen seit lerndax-v103 gemeinsam für alle
 * Wissensfächer in plattform/erklaer.js. Hier die Farben von BioDax und die Modi, die es nur in Biologie gibt (seit v130):
 *   waerme    Zauneidechse im Tageslauf: morgens in der Sonne, mittags im Schatten, im Winter in der Erdhöhle (Farbe = Körpertemperatur)
 *   schlucken Ringelnatter von oben: zwei Unterkieferhälften mit dehnbarem Band „laufen“ abwechselnd über die Beute
 *   gleiten    Schlange von der Seite: Rippen nach vorn, Bauchschuppe stellt sich auf, Körper rückt vor
 */
(function () {
  const D = window.BioDax;
  const { el, lerp } = LernDaxErklaer(D, { sand: '#e3f1dc', braun: '#2f7d32' });
  const KALT = [125, 143, 168], GUT = [111, 154, 58], HEISS = [192, 57, 43];
  const farbe = (a, b, t) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;

  Object.assign(D.bild, {
    // ---------------------------------------------------------------- Eidechse und Wärme
    async waerme(api, x) {
      const sv = api.svg;
      const himmel = el('rect', { x: 0, y: 0, width: 360, height: 170, fill: '#f6e7cf' }, sv);
      const sonne = el('circle', { cx: 40, cy: 140, r: 16, fill: '#f6b04a' }, sv);
      el('rect', { x: 0, y: 170, width: 360, height: 70, fill: '#b99b72' }, sv);
      el('path', { d: 'M0 170 H360', stroke: '#8a7050', 'stroke-width': 2 }, sv);
      const schnee = el('g', { opacity: 0 }, sv);
      el('rect', { x: 0, y: 166, width: 360, height: 6, fill: '#fff' }, schnee);
      [[30, 30], [90, 60], [150, 24], [210, 50], [270, 20], [60, 110], [240, 100], [300, 70]].forEach(([a, b]) => el('circle', { cx: a, cy: b, r: 3, fill: '#fff' }, schnee));
      // Erdhöhle
      el('ellipse', { cx: 80, cy: 210, rx: 38, ry: 15, fill: '#6b5440' }, sv);
      el('text', { x: 80, y: 232, 'text-anchor': 'middle', class: 'ex-s', text: 'Erdhöhle', style: 'font-size:10px;fill:#fff' }, sv);
      // Stein: Platte auf zwei kleinen Steinen, darunter Schatten
      el('path', { d: 'M150 170 L156 150 L170 150 L172 170 Z M226 170 L228 150 L244 150 L250 170 Z', fill: '#8d877c' }, sv);
      el('rect', { x: 166, y: 150, width: 66, height: 20, fill: 'rgba(0,0,0,.32)' }, sv);
      const stein = el('path', { d: 'M138 150 C146 124 236 118 258 134 C266 140 262 150 254 150 Z', fill: '#a59d90', stroke: 'rgba(0,0,0,.3)', 'stroke-width': 1.5 }, sv);
      // Thermometer der Luft
      el('rect', { x: 322, y: 34, width: 12, height: 120, rx: 6, fill: '#fff', stroke: '#555', 'stroke-width': 1.2 }, sv);
      el('circle', { cx: 328, cy: 160, r: 9, fill: '#d33' }, sv);
      const saeule = el('rect', { x: 325, y: 150, width: 6, height: 10, fill: '#d33' }, sv);
      const grad = el('text', { x: 328, y: 26, 'text-anchor': 'middle', class: 'ex-b', text: '', style: 'font-size:12px' }, sv);
      el('text', { x: 328, y: 186, 'text-anchor': 'middle', class: 'ex-s', text: 'Luft', style: 'font-size:10px;fill:#fff' }, sv);
      // Eidechse (Blick nach rechts)
      const ech = el('g', {}, sv);
      const koerper = el('path', { d: 'M-34 2 C-20 0 -10 -4 0 -5 C10 -6 18 -5 24 -2 C28 -1 30 1 28 3 C22 5 12 5 0 4 C-12 4 -22 4 -34 2 Z', fill: farbe(KALT, KALT, 0) }, ech);
      el('path', { d: 'M-6 3 l-5 6 M6 3 l5 6 M-6 -3 l-5 -5 M6 -3 l5 -5', stroke: '#3b4a2a', 'stroke-width': 2, 'stroke-linecap': 'round' }, ech);
      el('circle', { cx: 22, cy: -1, r: 1.4, fill: '#111' }, ech);
      const ORT = { unten: [199, 163], oben: [196, 123], hoehle: [82, 210] };
      let pos = ORT.unten.slice(), col = KALT, luft = 15;
      const setz = (p) => ech.setAttribute('transform', `translate(${p[0]},${p[1]})`);
      setz(pos);
      const thermo = async (ziel) => { const a = luft; await api.tw(700, (t) => { const v = lerp(a, ziel, t), h = Math.max(4, (v + 10) / 50 * 116); saeule.setAttribute('y', 156 - h); saeule.setAttribute('height', h); grad.textContent = `${Math.round(v)} °C`; }); luft = ziel; };
      const geh = async (ziel, ms) => { const a = pos.slice(); await api.tw(ms || 1200, (t) => setz([lerp(a[0], ziel[0], t), lerp(a[1], ziel[1], t) - Math.sin(t * Math.PI) * (ziel === ORT.hoehle ? 0 : 6)])); pos = ziel.slice(); };
      const farbeZu = async (ziel, ms) => { const a = col; await api.tw(ms || 900, (t) => koerper.setAttribute('fill', farbe(a, ziel, t))); col = ziel; };
      const legende = el('text', { x: 10, y: 20, class: 'ex-s', text: 'Eidechse: blau = zu kalt, grün = gut, rot = zu heiß', style: 'font-size:10px;fill:#4a4458' }, sv);
      void legende;
      // Morgen
      await thermo(15);
      api.say('Morgens ist es kühl. Die Eidechse ist wechselwarm: Sie ist so kalt wie ihr Versteck, steif und langsam.');
      await api.wait(2600);
      await geh(ORT.oben, 1400);
      api.say('Sie klettert oben auf den Stein in die Sonne und wärmt sich auf.');
      await farbeZu(GUT, 1600);
      await api.wait(1800);
      // Mittag
      await Promise.all([api.tw(1200, (t) => { sonne.setAttribute('cx', lerp(40, 180, t)); sonne.setAttribute('cy', lerp(140, 56, t)); himmel.setAttribute('fill', farbe([246, 231, 207], [207, 232, 251], t)); }), thermo(36)]);
      api.say('Mittags brennt die Sonne. Der Stein wird glühend heiß, die Eidechse droht zu überhitzen.');
      await Promise.all([api.tw(900, (t) => stein.setAttribute('fill', farbe([165, 157, 144], [201, 122, 90], t))), farbeZu(HEISS, 1200)]);
      await api.wait(1600);
      await geh(ORT.unten, 1300);
      api.say('Sie kriecht in den Schatten unter den Stein. Dort ist es kühler.');
      await farbeZu(GUT, 1300);
      await api.wait(1800);
      // Winter
      await Promise.all([api.tw(1200, (t) => { sonne.setAttribute('opacity', 1 - t); himmel.setAttribute('fill', farbe([207, 232, 251], [223, 230, 238], t)); stein.setAttribute('fill', farbe([201, 122, 90], [165, 157, 144], t)); schnee.setAttribute('opacity', t); }), thermo(-4)]);
      api.say('Im Winter ist es viel zu kalt. Selbst wärmen kann sich die Eidechse nicht.');
      await api.wait(1800);
      await geh(ORT.hoehle, 1600);
      await farbeZu(KALT, 1200);
      api.say('Sie verkriecht sich in einer frostsicheren Erdhöhle und bleibt dort in Kältestarre bis zum Frühjahr.');
      await api.wait(2600);
      api.say(x.merk || 'Wechselwarm: Die Eidechse sucht sich immer den Platz, an dem sie nicht zu kalt und nicht zu heiß ist.');
    },

    // ---------------------------------------------------------------- Ringelnatter verschlingt Beute (von oben)
    async schlucken(api, x) {
      const sv = api.svg;
      el('rect', { x: 0, y: 0, width: 360, height: 240, fill: '#eef4e2' }, sv);
      el('text', { x: 180, y: 22, 'text-anchor': 'middle', class: 'ex-s', text: 'Der Unterkiefer einer Schlange, von oben gesehen', style: 'font-size:11px;fill:#4a4458' }, sv);
      // Schädel hinten
      el('path', { d: 'M250 104 C280 96 318 102 330 120 C318 138 280 144 250 136 Z', fill: '#f3ead6', stroke: '#8a7a5c', 'stroke-width': 1.5 }, sv);
      el('text', { x: 292, y: 124, 'text-anchor': 'middle', class: 'ex-s', text: 'Schädel', style: 'font-size:10px;fill:#8a7a5c' }, sv);
      // Beute
      const beute = el('g', {}, sv);
      el('ellipse', { cx: 0, cy: 0, rx: 24, ry: 21, fill: '#6aa84f', stroke: 'rgba(0,0,0,.3)', 'stroke-width': 1.2 }, beute);
      el('circle', { cx: -16, cy: -9, r: 4, fill: '#f2c14e' }, beute); el('circle', { cx: -16, cy: 9, r: 4, fill: '#f2c14e' }, beute);
      el('text', { x: 2, y: 4, 'text-anchor': 'middle', class: 'ex-s', text: 'Frosch', style: 'font-size:9px;fill:#fff' }, beute);
      // zwei Unterkieferhälften mit Zähnen nach hinten
      const haelfte = (oben) => {
        const g = el('g', {}, sv), s = oben ? 1 : -1;
        el('path', { d: `M0 0 L120 ${s * 4}`, stroke: '#8a7a5c', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
        el('path', { d: `M0 0 L120 ${s * 4}`, stroke: '#f3ead6', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
        for (let k = 8; k < 116; k += 11) el('path', { d: `M${k} ${s * 3} l9 ${s * 5} l-2 ${-s * 6} Z`, fill: '#fffaf0', stroke: '#8a7a5c', 'stroke-width': .8 }, g);
        return g;
      };
      const H = [haelfte(true), haelfte(false)];
      const band = el('path', { d: '', stroke: '#c2410c', 'stroke-width': 2, fill: 'none' }, sv);
      const st = { b: 120, off: [0, 0], spread: 18 };
      const draw = () => {
        const x0 = 150, y1 = 120 - st.spread, y2 = 120 + st.spread;
        H[0].setAttribute('transform', `translate(${x0 + st.off[0]},${y1})`);
        H[1].setAttribute('transform', `translate(${x0 + st.off[1]},${y2})`);
        const ax = x0 + st.off[0], bx = x0 + st.off[1], n = 6;
        let d = `M${ax} ${y1}`;
        for (let i = 1; i < n; i++) d += ` L${lerp(ax, bx, i / n) + (i % 2 ? -5 : 5)} ${lerp(y1, y2, i / n)}`;
        band.setAttribute('d', d + ` L${bx} ${y2}`);
        beute.setAttribute('transform', `translate(${st.b},120)`);
      };
      draw();
      const lab = el('text', { x: 112, y: 84, 'text-anchor': 'middle', class: 'ex-s', text: 'dehnbares Band', style: 'font-size:10px;fill:#c2410c' }, sv);
      api.say('Die beiden Hälften des Unterkiefers sind vorn nicht fest verwachsen. Nur ein dehnbares Band hält sie zusammen.');
      await api.wait(2800);
      api.say('Der Kieferstiel und das Band lassen das Maul sehr weit aufgehen.');
      await api.tw(900, (t) => { st.spread = lerp(18, 30, t); draw(); });
      lab.setAttribute('opacity', 0);
      await api.wait(900);
      let b = 120;
      for (let k = 0; k < 8; k++) {
        const h = k % 2;
        if (k === 0) api.say('Eine Hälfte schiebt sich vor und hakt sich mit den nach hinten gerichteten Zähnen fest …');
        if (k === 1) api.say('… dann zieht sie zurück und nimmt die Beute ein Stück mit.');
        if (k === 3) api.say('Links vor, zurück. Rechts vor, zurück. So „läuft“ die Schlange über ihre Beute.');
        await api.tw(k < 2 ? 600 : 320, (t) => { st.off[h] = lerp(0, -22, t); draw(); });
        const a = b; b += 18;
        await api.tw(k < 2 ? 700 : 360, (t) => { st.off[h] = lerp(-22, 0, t); st.b = lerp(a, b, t); draw(); });
      }
      await api.tw(900, (t) => { st.b = lerp(b, 300, t); beute.setAttribute('opacity', 1 - t); st.spread = lerp(30, 18, t); draw(); });
      api.say('Die Beute wird unzerkaut verschlungen.');
      await api.wait(1800);
      api.say(x.merk || 'Die Unterkieferhälften schieben sich abwechselnd vor und zurück. So wird die Beute unzerkaut verschlungen.');
    },

    // ---------------------------------------------------------------- Schlange gleitet (von der Seite)
    async gleiten(api, x) {
      const sv = api.svg;
      el('rect', { x: 0, y: 0, width: 360, height: 240, fill: '#eef4e2' }, sv);
      el('rect', { x: 0, y: 196, width: 360, height: 44, fill: '#cfb98f' }, sv);
      el('text', { x: 180, y: 22, 'text-anchor': 'middle', class: 'ex-s', text: 'Ein Stück Schlange von der Seite, Kopf rechts', style: 'font-size:11px;fill:#4a4458' }, sv);
      const g = el('g', {}, sv);
      el('rect', { x: 20, y: 120, width: 300, height: 66, rx: 30, fill: '#8d9a8f', stroke: 'rgba(0,0,0,.3)', 'stroke-width': 1.5 }, g);
      el('path', { d: 'M32 126 H310', stroke: '#e4e0c8', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
      el('text', { x: 170, y: 116, 'text-anchor': 'middle', class: 'ex-s', text: 'Wirbelsäule', style: 'font-size:10px;fill:#4a4458' }, g);
      const N = 10, X = (i) => 46 + i * 27, rippen = [], schuppen = [];
      for (let i = 0; i < N; i++) {
        rippen.push(el('path', { d: `M${X(i)} 128 Q${X(i) - 6} 156 ${X(i)} 182`, stroke: '#f3ead6', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, g));
        schuppen.push(el('rect', { x: X(i) - 12, y: 186, width: 24, height: 7, rx: 2, fill: '#c9c3a8', stroke: 'rgba(0,0,0,.35)', 'stroke-width': 1 }, g));
      }
      const anker = el('circle', { cx: 0, cy: 197, r: 5, fill: '#c2410c', opacity: 0 }, g);
      let dx = 0;
      const schritt = async (i, langsam) => {
        const r = rippen[i], s = schuppen[i], xi = X(i);
        r.setAttribute('stroke', '#1f55d6');
        if (langsam) api.say('Rippenmuskeln ziehen ein Rippenpaar nach vorn.');
        await api.tw(langsam ? 900 : 260, (t) => r.setAttribute('d', `M${xi} 128 Q${xi - 6 + 10 * t} 156 ${xi + 9 * t} 182`));
        if (langsam) await api.wait(900);
        if (langsam) api.say('Die breite Bauchschuppe an dieser Stelle stellt sich auf und hält sich am Boden fest.');
        anker.setAttribute('cx', xi + 9);
        await api.tw(langsam ? 800 : 240, (t) => { s.setAttribute('transform', `rotate(${-22 * t} ${xi + 12} 193)`); anker.setAttribute('opacity', t); });
        if (langsam) await api.wait(900);
        if (langsam) api.say('Der Körper davor wird nach vorn geschoben.');
        const a = dx; dx += 3;
        await api.tw(langsam ? 900 : 260, (t) => g.setAttribute('transform', `translate(${lerp(a, dx, t)},0)`));
        await api.tw(langsam ? 500 : 180, (t) => { r.setAttribute('d', `M${xi} 128 Q${xi + 4 - 10 * t} 156 ${xi + 9 - 9 * t} 182`); s.setAttribute('transform', `rotate(${-22 * (1 - t)} ${xi + 12} 193)`); anker.setAttribute('opacity', 1 - t); });
        r.setAttribute('stroke', '#f3ead6');
        if (langsam) await api.wait(600);
      };
      await api.wait(900);
      await schritt(N - 2, true);
      api.say('So geht es Abschnitt für Abschnitt weiter: Die Schlange gleitet.');
      for (let k = 0; k < 2; k++) for (let i = N - 1; i >= 0; i -= 2) await schritt(i, false);
      await api.wait(800);
      api.say(x.merk || 'Rippen nach vorn, Bauchschuppen auf, festhalten, Körper vorschieben: So gleitet die Schlange.');
    },

    // ---------------------------------------------------------------- Wie ein Fossil entsteht
    async fossil(api, x) {
      const sv = api.svg;
      el('rect', { x: 0, y: 0, width: 360, height: 240, fill: '#dcecf7' }, sv);
      const welt = el('g', {}, sv);
      el('rect', { x: 0, y: 150, width: 360, height: 120, fill: '#c9b48a' }, welt);
      const wasser = el('path', { d: 'M0 150 H120 L150 200 H0 Z', fill: '#7fb6dc' }, welt);
      const skel = el('g', { transform: 'translate(200,142)' }, welt);
      const knochen = [];
      [['M0 0 L60 -2', 4], ['M60 -2 l14 -6', 4], ['M8 0 l-6 10 M20 0 l-2 12 M40 -1 l2 12 M52 -1 l6 10', 3]].forEach(([d, w]) => knochen.push(el('path', { d, stroke: '#fbf6e8', 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round' }, skel)));
      for (let k = 10; k < 56; k += 7) knochen.push(el('path', { d: `M${k} 0 q-2 -8 -6 -10`, stroke: '#fbf6e8', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, skel));
      const fleisch = el('ellipse', { cx: 34, cy: -4, rx: 40, ry: 12, fill: '#8a6a50', opacity: .85 }, skel);
      api.say('Ein Saurier stirbt am Ufer eines Gewässers.');
      await api.wait(2200);
      const schichten = [];
      const farben = ['#e2cf9e', '#cdb07a', '#d9c38c', '#bfa06a', '#e0caa0'];
      api.say('Sand und Schlick bedecken den Körper schnell. So können ihn keine anderen Tiere fressen.');
      for (let i = 0; i < 2; i++) { const r = el('rect', { x: 120, y: 150, width: 240, height: 0, fill: farben[i], opacity: .95 }, welt); schichten.push(r); const y0 = 150 - i * 14; await api.tw(700, (t) => { r.setAttribute('y', y0 - 14 * t); r.setAttribute('height', 14 * t); }); }
      api.say('Die Weichteile zersetzen sich. Nur das Skelett bleibt übrig.');
      skel.parentNode.appendChild(skel);
      await api.tw(1100, (t) => fleisch.setAttribute('opacity', 0.85 * (1 - t)));
      schichten.forEach((r) => r.parentNode.appendChild(r));
      await api.wait(900);
      api.say('Viele Millionen Jahre lang kommen immer mehr Schichten dazu. Die Knochen werden langsam zu Gestein.');
      for (let i = 2; i < 5; i++) { const r = el('rect', { x: 0, y: 150 - i * 14, width: 360, height: 0, fill: farben[i], opacity: .95 }, welt); schichten.push(r); const y0 = 150 - i * 14; await api.tw(600, (t) => { r.setAttribute('y', y0 - 14 * t); r.setAttribute('height', 14 * t); }); }
      skel.parentNode.appendChild(skel); skel.setAttribute('opacity', .35);
      await api.tw(1200, (t) => knochen.forEach((k) => k.setAttribute('stroke', farbe([251, 246, 232], [120, 110, 100], t))));
      await api.wait(1000);
      api.say('Die Erdkruste hebt sich. Regen und Wind tragen die oberen Schichten ab.');
      await api.tw(1200, (t) => welt.setAttribute('transform', `translate(0,${-20 * t})`));
      for (let i = 4; i >= 1; i--) { const r = schichten[i]; await api.tw(500, (t) => r.setAttribute('opacity', 0.95 * (1 - t))); }
      skel.setAttribute('opacity', 1);
      api.say('Das versteinerte Skelett wird freigelegt: ein Fossil.');
      const ring = el('circle', { cx: 240, cy: 120, r: 0, fill: 'none', stroke: '#1f55d6', 'stroke-width': 3 }, sv);
      await api.tw(700, (t) => ring.setAttribute('r', 58 * t));
      await api.wait(1800);
      api.say(x.merk || 'Schnell bedeckt, Weichteile zersetzt, Knochen werden Gestein, Schichten abgetragen: So entsteht ein Fossil.');
    },

    // ---------------------------------------------------------------- Erdgeschichte als ein Tag
    async zeitalter(api, x) {
      const sv = api.svg, X0 = 20, X1 = 340, Y = 70;
      const X = (mio) => X0 + (1 - mio / 5000) * (X1 - X0);   // 5000 Millionen Jahre = 24 Stunden
      el('text', { x: 180, y: 22, 'text-anchor': 'middle', class: 'ex-b', text: 'Die ganze Erdgeschichte als ein Tag', style: 'font-size:13px' }, sv);
      el('text', { x: X0, y: Y - 18, class: 'ex-s', text: '0 Uhr: die Erde entsteht', style: 'font-size:9.5px;fill:#4a4458' }, sv);
      el('text', { x: X1, y: Y - 18, 'text-anchor': 'end', class: 'ex-s', text: '24 Uhr: heute', style: 'font-size:9.5px;fill:#4a4458' }, sv);
      const seg = (a, b, f, y, h) => el('rect', { x: X(a), y, width: Math.max(1, X(b) - X(a)), height: h, fill: f }, sv);
      api.say('Stell dir die ganzen fünf Milliarden Jahre als einen einzigen Tag vor.');
      const bahn = el('rect', { x: X0, y: Y - 8, width: 0, height: 16, fill: '#d9d2c3', rx: 3 }, sv);
      await api.tw(1400, (t) => bahn.setAttribute('width', (X1 - X0) * t));
      await api.wait(800);
      seg(5000, 4500, '#a9a4b8', Y - 8, 16);
      api.say('Erdurzeit: Die Erde entsteht. Erst um 2:24 Uhr, in der Erdfrühzeit, gibt es einfache Lebewesen.');
      await api.wait(1200);
      seg(4500, 550, '#c9d6e8', Y - 8, 16);
      await api.wait(2000);
      api.say('Das Erdaltertum beginnt erst um 21:22 Uhr! Fast der ganze Tag ist vorbei.');
      seg(550, 245, '#9ec3e6', Y - 8, 16); seg(245, 65, '#8bc48a', Y - 8, 16); seg(65, 0, '#f2c14e', Y - 8, 16);
      await api.wait(2400);
      // Lupe auf die letzten drei Stunden
      const Z0 = 20, Z1 = 340, ZY = 150, Zx = (mio) => Z0 + (1 - mio / 625) * (Z1 - Z0);   // 21 Uhr = vor 625 Millionen Jahren
      const lupe = el('path', { d: `M${X(625)} ${Y + 8} L${Z0} ${ZY - 10} M${X1} ${Y + 8} L${Z1} ${ZY - 10}`, stroke: '#9a94a8', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, sv);
      void lupe;
      api.say('Wir schauen uns die letzten drei Stunden ganz genau an.');
      const zs = (a, b, f, name) => { el('rect', { x: Zx(a), y: ZY - 10, width: Zx(b) - Zx(a), height: 20, fill: f }, sv); el('text', { x: (Zx(a) + Zx(b)) / 2, y: ZY + 4, 'text-anchor': 'middle', class: 'ex-s', text: name, style: 'font-size:9.5px' }, sv); };
      await api.wait(1200);
      zs(625, 550, '#c9d6e8', 'Frühzeit'); zs(550, 245, '#9ec3e6', 'Erdaltertum'); zs(245, 65, '#8bc48a', 'Erdmittelalter'); zs(65, 0, '#f2c14e', 'Neuzeit');
      el('text', { x: Z0, y: ZY - 16, class: 'ex-s', text: '21 Uhr', style: 'font-size:9px;fill:#4a4458' }, sv);
      await api.wait(1400);
      const marke = async (mio, txt, uhr, zeile, anker) => {
        const xx = Zx(mio), yy = zeile < 0 ? ZY - 15 : ZY + 22 + zeile * 22;
        el('path', { d: zeile < 0 ? `M${xx} ${ZY - 10} V${yy + 3}` : `M${xx} ${ZY + 10} V${yy - 9}`, stroke: '#1f55d6', 'stroke-width': 1.5 }, sv);
        const tx = anker === 'end' ? Math.min(xx + 10, 346) : anker === 'start' ? xx - 10 : Math.min(Math.max(xx, 56), 304);
        const t = el('text', { x: tx, y: yy, 'text-anchor': anker || 'middle', class: 'ex-s', text: `${txt} (${uhr})`, style: 'font-size:10px;fill:#1f55d6', opacity: 0 }, sv);
        await api.tw(400, (k) => t.setAttribute('opacity', k));
      };
      await marke(500, 'erste Fische', '21:36', 0); api.say('Vor etwa 500 Millionen Jahren: die ersten Fische.'); await api.wait(1500);
      await marke(300, 'erste Lurche', '22:34', 1, 'end'); api.say('Vor etwa 300 Millionen Jahren: die ersten Lurche.'); await api.wait(1500);
      await marke(250, 'erste Kriechtiere', '22:48', 2, 'start'); api.say('Vor etwa 250 Millionen Jahren: die ersten Kriechtiere. Im Erdmittelalter (Trias, Jura, Kreide) ist ihre Blütezeit.'); await api.wait(2400);
      await marke(65, 'Saurier sterben aus', '23:41', -1, 'end'); api.say('Vor etwa 65 Millionen Jahren endet die Kreidezeit. Die meisten Kriechtiere sterben aus. Es beginnt die Erdneuzeit.'); await api.wait(2400);
      api.say('Und der Mensch? Er kommt erst wenige Sekunden vor Mitternacht dazu.');
      await api.wait(2400);
      api.say(x.merk || 'Erdurzeit → Erdfrühzeit → Erdaltertum → Erdmittelalter → Erdneuzeit.');
    },
  });
  D.erklaereThemen();
})();
