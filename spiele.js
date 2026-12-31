/* Symbole und Bausteine, die beide Modi nutzen */
{
const v = x => `<svg viewBox="0 0 60 60" aria-hidden="true">${x}</svg>`;
const I = '#150810', P = '#fff7ee', R = '#d8324a', Y = '#ffd23f';
window.SPIELE = {
  mix: {n: 'Bunt gemischt', c: '#ff5a45', i: v(`<rect x="7" y="16" width="27" height="36" rx="6" fill="${P}" transform="rotate(-12 20 34)"/><rect x="25" y="9" width="28" height="38" rx="6" fill="${Y}" transform="rotate(10 39 28)"/><path d="M36 21c1-5 10-4 9 1-1 4-5 4-5 8M39 36v1" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`)},
  nie: {n: 'Ich hab noch nie', c: '#fff7ee', i: v(`<path d="M18 16h24c0 15-3 23-12 23s-12-8-12-23z" fill="#f2b21d"/><path d="M19 5h22c3 21 1 33-11 34C18 38 16 26 19 5zM30 39v15M20 55h20" fill="none" stroke="${I}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`)},
  eod: {n: 'Entweder oder', c: '#c9b6ff', i: v(`<path d="M30 6v48" stroke="${I}" stroke-width="4.5" stroke-linecap="round"/><path d="M28 9H12l-8 8 8 8h16z" fill="${R}"/><path d="M32 28h16l8 8-8 8H32z" fill="${P}"/>`)},
  wer: {n: 'Wer am ehesten?', c: '#46e6d6', i: v(`<circle cx="13" cy="28" r="7" fill="${P}"/><path d="M2 52c0-9 4-14 11-14s11 5 11 14z" fill="${P}"/><circle cx="47" cy="28" r="7" fill="${P}"/><path d="M36 52c0-9 4-14 11-14s11 5 11 14z" fill="${P}"/><circle cx="30" cy="22" r="10" fill="${I}"/><path d="M14 54c0-13 6-20 16-20s16 7 16 20z" fill="${I}"/><path d="M23 9l-1-8 5 4 3-5 3 5 5-4-1 8z" fill="${R}"/>`)},
  imp: {n: 'Imposter', c: '#ff8a78', i: v(`<path d="M17 8h26l3 20H14z" fill="${I}"/><path d="M4 27h52v6H4z" fill="${I}"/><path d="M13 33h34c0 15-7 22-17 22S13 48 13 33z" fill="${P}"/><path d="M15 36h13v7H17zM32 36h13l-2 7H32z" fill="${I}"/><path d="M15 22h30" stroke="${R}" stroke-width="5"/>`)},
  bombe: {n: 'Tickende Bombe', c: '#ffd23f', i: v(`<circle cx="27" cy="36" r="19" fill="${I}"/><path d="M36 14l9 7-6 7-9-7z" fill="#4a1f38"/><path d="M41 17c3-8 9-8 12-5" fill="none" stroke="#4a1f38" stroke-width="3"/><path d="M53 4l2 5 5 1-4 4 1 5-5-3-4 3 1-5-4-4 5-1z" fill="#ff3b2b"/><path d="M15 32c1-6 5-9 9-10" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/>`)},
  wop: {n: 'Wahrheit oder Pflicht', c: '#ff9fbd', i: v(`<path d="M4 8h34v23H20l-9 8v-8H4z" fill="${P}"/><path d="M24 24h32v22h-6v8l-9-8H24z" fill="${R}"/><path d="M41 28l-6 9h5l-1 6 7-9h-5z" fill="${Y}"/><path d="M11 16h20M11 23h9" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`)},
  stirn: {n: 'Begriffe raten', c: '#9fe870', i: v(`<circle cx="30" cy="35" r="21" fill="${P}"/><path d="M8 11h44v17H8z" fill="${I}"/><path d="M13 16h34v7H13z" fill="${Y}"/><circle cx="22" cy="37" r="3" fill="${I}"/><circle cx="38" cy="37" r="3" fill="${I}"/><path d="M22 45c5 5 11 5 16 0" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/>`)}
};
/* Zündzeit der Bombe in ms: kleine Runden (2 bis 4) kurz, größere länger, ab 10 Leuten gleich */
window.ZUENDZEIT = leute => { const n = Math.min(10, Math.max(2, leute)), [min, plus] = n < 5 ? [4 + 2 * n, 6 + 2 * n] : [3 + 3 * n, 5 + 3 * n]; return (min + Math.random() * plus) * 1000; };
window.STUFEN = ['Familie', 'Party', 'Frech', 'Spicy'];
window.STUFENTEXT = ['Für alle am Tisch, auch Kinder.', 'Lustig und peinlich, für Erwachsene.', 'Flirten und Geheimnisse, nur für Erwachsene.', 'Ab 18! Es geht um Sex. Wer passen will, passt.'];
/* Bombe, Imposter und Begriffe raten kennen nur Normal und Spicy. „n“ heißt: Spicy wieder aus. */
window.STUFENWAHL = (spiel, lv) => ['bombe', 'imp', 'stirn'].includes(spiel)
  ? {knoepfe: [['n', 'Normal', lv < 3], [3, 'Spicy', lv === 3]], text: lv === 3 ? STUFENTEXT[3] : 'Für alle am Tisch, auch Kinder.'}
  : {knoepfe: STUFEN.map((l, i) => [i, l, i === lv]), text: STUFENTEXT[lv]};
window.FRAGE18 = {titel: 'Sind alle über 18?', text: 'Bei Spicy geht es offen um Sex. Spielt das nur, wenn alle am Tisch volljährig sind und Lust darauf haben. Niemand muss antworten oder mitmachen: Wer nicht will, trinkt einfach.'};
const s = x => `<svg viewBox="0 0 24 24" aria-hidden="true">${x}</svg>`;
window.ICON = {
  menu: s('<path d="M4 7h16M4 12h16M4 17h16"/>'), zu: s('<path d="M6 6l12 12M18 6L6 18"/>'), back: s('<path d="M15 5l-7 7 7 7"/>'),
  spiele: s('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  leute: s('<circle cx="10" cy="8" r="4"/><path d="M3 20c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6"/>'),
  punkte: s('<path d="M5 20v-7M12 20V5M19 20v-10"/>'), stop: s('<path d="M14 4H5v16h9M10 12h10M17 8l4 4-4 4"/>')
};
window.MODI = {
  viele: v(`<rect x="3" y="14" width="20" height="35" rx="4" fill="${I}" transform="rotate(-12 13 31)"/><rect x="37" y="14" width="20" height="35" rx="4" fill="${I}" transform="rotate(12 47 31)"/><rect x="19" y="8" width="22" height="41" rx="5" fill="${P}" stroke="${I}" stroke-width="3"/><path d="M27 43h6" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M30 17v14M23 24h14" stroke="${R}" stroke-width="4.5" stroke-linecap="round"/>`),
  eins: v(`<rect x="19" y="10" width="22" height="40" rx="5" fill="${P}" stroke="${I}" stroke-width="3"/><path d="M27 44h6" stroke="${I}" stroke-width="3" stroke-linecap="round"/><path d="M12 18C3 26 3 36 12 43M12 43l-1-8M12 43l-8-1M48 42c9-8 9-18 0-25M48 17l1 8M48 17l8 1" fill="none" stroke="${I}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`)
};
/* Feuerwerk für die Startseite */
const burst = (x, y, r, n, c) => { let o = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = i % 2 ? 1 : .72, w = i % 2 ? 5 : 3.5, q = f => [(x + Math.cos(a) * r * f * k).toFixed(1), (y + Math.sin(a) * r * f * k + f * f * r * .12).toFixed(1)], e = q(1.13); o += `<path d="M${q(.28).join(' ')}Q${q(.7).join(' ')} ${q(1).join(' ')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/><circle cx="${e[0]}" cy="${e[1]}" r="${w}" fill="${c}"/>`; } return o; };
window.HIMMEL = `<svg class="sky" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g opacity=".4">${burst(205, 70, 60, 16, '#d8324a')}</g>${burst(90, 130, 88, 20, '#ff5a45')}${burst(310, 165, 108, 24, '#ffd23f')}${burst(185, 285, 46, 14, '#46e6d6')}</svg>`;
}

// Miau, wenn die Bombe hochgeht: Stimme mit Tonbogen, dazu zwei wandernde Vokalfilter (i, a, u)
const MIAU = (ac, start = .3) => {
  try {
    const t = ac.currentTime + start, ende = t + 1.15;
    const bogen = (p, punkte) => { p.setValueAtTime(punkte[0][1], t); punkte.slice(1).forEach(([s, w]) => p.linearRampToValueAtTime(w, t + s)); };
    const o = ac.createOscillator(), laut = ac.createGain(), grenze = ac.createDynamicsCompressor();
    o.type = 'sawtooth';
    bogen(o.frequency, [[0, 480], [.22, 760], [.5, 700], [1.1, 390]]);
    const zittern = ac.createOscillator(), tiefe = ac.createGain();
    zittern.frequency.value = 7; tiefe.gain.value = 14;
    zittern.connect(tiefe).connect(o.frequency);
    bogen(laut.gain, [[0, .0001], [.08, .5], [.35, 1], [.7, .8], [1.12, .0001]]);
    [[[[0, 480], [.18, 520], [.42, 1050], [.7, 950], [1.1, 420]], 5, 1.5], [[[0, 2500], [.18, 2400], [.42, 1650], [.7, 1400], [1.1, 800]], 7, 1]].forEach(([weg, q, v]) => {
      const f = ac.createBiquadFilter(), g = ac.createGain();
      f.type = 'bandpass'; f.Q.value = q; g.gain.value = v;
      bogen(f.frequency, weg);
      o.connect(f).connect(g).connect(laut);
    });
    laut.connect(grenze).connect(ac.destination);
    o.start(t); zittern.start(t); o.stop(ende); zittern.stop(ende);
  } catch {}
};
