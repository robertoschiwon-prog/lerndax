/* LernDax – Trainings für einzelne Klassenarbeiten
 *
 * Jede Arbeit ist ein Eintrag. Daraus macht das Fach eine eigene Trainingsseite:
 *   <fach>/?t=<id>     z. B. mathe/?t=mathe-2026-11-24
 * Die Seite ist in der allgemeinen App NICHT verlinkt. Man erreicht sie nur über den Link
 * (z. B. aus dem Familienkalender). Sie funktioniert auch ohne Anmeldung; dann bleibt der
 * Fortschritt nur auf diesem Gerät.
 *
 * Bitte KEINE Namen von Schule, Lehrkraft oder Kind eintragen: Die Seite ist für jeden
 * erreichbar, der den Link kennt.
 *
 * Felder:
 *   fach:    Fach-ID aus plattform/faecher.js, z. B. 'mathe' (später auch 'deutsch', 'englisch' …)
 *   titel:   kurze Überschrift
 *   datum:   'JJJJ-MM-TT' (Tag der Arbeit)
 *   gruppen: [{ titel, buch?, themen: [Themen-IDs aus dem Fach] }]
 *   buch:    optionale Hinweise zum Schulbuch [{ text, seiten }]
 */
window.LERNDAX_TRAININGS = {
  'mathe-2026-11-24': {
    fach: 'mathe',
    titel: 'Mathe-Arbeit',
    datum: '2026-11-24',
    gruppen: [
      { titel: 'Vorrangregeln und Rechengesetze', buch: 'S. 21–29', themen: ['k5-vorrang', 'k5-gesetze', 'k5-vorteil'] },
      { titel: 'Potenzen', buch: 'S. 30–31', themen: ['k5-potenz'] },
      { titel: 'Teilbarkeit und Primzahlen', buch: 'S. 33–37', themen: ['k5-teilbar', 'k5-prim'] },
      { titel: 'Schriftliches Dividieren', buch: 'S. 40', themen: ['k5-division'] },
      // Seit 15.11.2026 (Abgleich mit dem Buch): Was „Querbeet“ (S. 45–47) und Rückblick/Test (S. 52–53) zusätzlich abfragen
      { titel: 'Große Zahlen und Runden', buch: 'S. 45, 52–53', themen: ['k5-zahlen', 'k5-runden'] },
      { titel: 'Fachbegriffe und Zahlenmauern', buch: 'S. 47, 52–53', themen: ['k5-fachbegriffe'] },
      { titel: 'Überschlagen und schriftlich rechnen', buch: 'S. 44, 53', themen: ['k5-ueberschlag', 'k5-schriftlich'] },
      { titel: 'Querbeet: Sachaufgaben', buch: 'S. 45–47, 53', themen: ['k5-text', 'k5-sach'] },
    ],
    buch: [
      { text: 'Querbeet-Aufgaben zu allen Themen', seiten: 'S. 45–47' },
      { text: 'Rückblick mit Übungstests', seiten: 'S. 52/53' },
      { text: 'Lösungen zum Kontrollieren', seiten: 'S. 228–232' },
    ],
  },
  // Bio-Arbeit: Buch S. 69–83 (Eidechsen, Schlangen, Schutz, Reptilien vergangener Zeiten, Alles auf einen Blick, Teste dich), angelegt 17.12.2026
  'bio-2026-12-18': {
    fach: 'bio',
    titel: 'Bio-Arbeit: Kriechtiere',
    datum: '2026-12-18',
    gruppen: [
      { titel: 'Heimische Eidechsen', buch: 'S. 68–71', themen: ['b5-kt-eidechse', 'b5-kt-zaun'] },
      { titel: 'Fortpflanzung', buch: 'S. 70, 82', themen: ['b5-kt-fortpfl'] },
      { titel: 'Heimische Schlangen', buch: 'S. 72–75', themen: ['b5-kt-schlange', 'b5-kt-schlange-genau'] },
      { titel: 'Kriechtiere benötigen Schutz', buch: 'S. 76–77', themen: ['b5-kt-schutz'] },
      { titel: 'Reptilien vergangener Zeiten', buch: 'S. 78–81', themen: ['b5-kt-saurier'] },
      { titel: 'Alles auf einen Blick: Vielfalt und Merkmale', buch: 'S. 82–83', themen: ['b5-kt-vielfalt', 'b5-kt-merkmale'] },
    ],
    buch: [
      { text: 'Material: Organe der Zauneidechse, Verhalten an einem heißen Tag', seiten: 'S. 71' },
      { text: 'Material: Köpfe von Ringelnatter und Kreuzotter', seiten: 'S. 75' },
      { text: 'Material: Europäische Sumpfschildkröte', seiten: 'S. 77' },
      { text: 'Alles auf einen Blick und Teste dich', seiten: 'S. 82–83' },
    ],
  },
};
