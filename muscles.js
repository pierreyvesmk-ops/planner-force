/* Les muscles que l'on peut toucher sur le corps 3D. Le numéro d'un muscle est sa place dans cette liste, à partir de 1 : il est écrit dans muscles.bin, ne pas changer l'ordre.
   [nom, groupe (voir MU dans donnees.js), région, 1 s'il est profond et montré par transparence]. Formes : BodyParts3D. */
const MUSCLES = [
  ["Grand pectoral, faisceau claviculaire", 0, "Poitrine", 0],
  ["Grand pectoral, faisceau sternal", 0, "Poitrine", 0],
  ["Grand pectoral, faisceau abdominal", 0, "Poitrine", 0],
  ["Petit pectoral", 0, "Poitrine", 1],
  ["Dentelé antérieur", 0, "Poitrine", 1],
  ["Trapèze supérieur", 1, "Dos", 0],
  ["Trapèze moyen", 1, "Dos", 0],
  ["Trapèze inférieur", 1, "Dos", 0],
  ["Grand dorsal", 1, "Dos", 0],
  ["Grand rond", 1, "Dos", 1],
  ["Rhomboïdes", 1, "Dos", 1],
  ["Élévateur de la scapula", 1, "Cou", 1],
  ["Érecteurs du rachis", 1, "Dos", 1],
  ["Multifides", 1, "Dos", 1],
  ["Carré des lombes", 1, "Dos", 1],
  ["Deltoïde antérieur", 2, "Épaule", 0],
  ["Deltoïde moyen", 2, "Épaule", 0],
  ["Deltoïde postérieur", 2, "Épaule", 0],
  ["Supra-épineux", 2, "Épaule", 1],
  ["Infra-épineux", 2, "Épaule", 1],
  ["Petit rond", 2, "Épaule", 1],
  ["Subscapulaire", 2, "Épaule", 1],
  ["Biceps, chef long", 3, "Bras", 0],
  ["Biceps, chef court", 3, "Bras", 0],
  ["Brachial", 3, "Bras", 1],
  ["Coraco-brachial", 3, "Bras", 1],
  ["Triceps, chef long", 3, "Bras", 0],
  ["Triceps, chef latéral", 3, "Bras", 0],
  ["Triceps, chef médial", 3, "Bras", 1],
  ["Anconé", 3, "Bras", 0],
  ["Brachio-radial", 3, "Avant-bras et main", 0],
  ["Rond pronateur", 3, "Avant-bras et main", 1],
  ["Carré pronateur", 3, "Avant-bras et main", 1],
  ["Supinateur", 3, "Avant-bras et main", 1],
  ["Fléchisseur radial du carpe", 3, "Avant-bras et main", 1],
  ["Long palmaire", 3, "Avant-bras et main", 1],
  ["Fléchisseur ulnaire du carpe", 3, "Avant-bras et main", 1],
  ["Fléchisseurs des doigts", 3, "Avant-bras et main", 1],
  ["Extenseurs radiaux du carpe", 3, "Avant-bras et main", 1],
  ["Extenseur ulnaire du carpe", 3, "Avant-bras et main", 1],
  ["Extenseurs des doigts", 3, "Avant-bras et main", 1],
  ["Muscles de la main", 3, "Avant-bras et main", 0],
  ["Droit de l’abdomen", 4, "Tronc", 0],
  ["Oblique externe", 4, "Tronc", 0],
  ["Oblique interne", 4, "Tronc", 1],
  ["Transverse", 4, "Tronc", 1],
  ["Droit fémoral", 5, "Cuisse, avant", 0],
  ["Vaste latéral", 5, "Cuisse, avant", 0],
  ["Vaste médial", 5, "Cuisse, avant", 0],
  ["Vaste intermédiaire", 5, "Cuisse, avant", 1],
  ["Sartorius", 5, "Cuisse, avant", 0],
  ["Ilio-psoas", 5, "Cuisse, avant", 1],
  ["Biceps fémoral, chef long", 6, "Cuisse, arrière", 0],
  ["Biceps fémoral, chef court", 6, "Cuisse, arrière", 1],
  ["Semi-tendineux", 6, "Cuisse, arrière", 0],
  ["Semi-membraneux", 6, "Cuisse, arrière", 1],
  ["Grand fessier", 7, "Fessiers et hanche", 0],
  ["Moyen fessier", 7, "Fessiers et hanche", 1],
  ["Petit fessier", 7, "Fessiers et hanche", 1],
  ["Tenseur du fascia lata", 7, "Fessiers et hanche", 0],
  ["Rotateurs profonds de hanche", 7, "Fessiers et hanche", 1],
  ["Long adducteur", 8, "Adducteurs", 0],
  ["Court adducteur", 8, "Adducteurs", 1],
  ["Grand adducteur", 8, "Adducteurs", 1],
  ["Gracile", 8, "Adducteurs", 1],
  ["Pectiné", 8, "Adducteurs", 1],
  ["Gastrocnémien médial", 9, "Jambe", 0],
  ["Gastrocnémien latéral", 9, "Jambe", 0],
  ["Soléaire", 9, "Jambe", 1],
  ["Tibial antérieur", 9, "Jambe", 0],
  ["Tibial postérieur", 9, "Jambe", 1],
  ["Fibulaires", 9, "Jambe", 0],
  ["Extenseurs des orteils", 9, "Jambe", 0],
  ["Fléchisseurs des orteils", 9, "Jambe", 1],
  ["Poplité et plantaire", 9, "Jambe", 1],
  ["Sterno-cléido-mastoïdien", 1, "Cou", 1],
  ["Splénius", 1, "Cou", 1]
];
/* Quels muscles un exercice fait travailler ? On part du texte « muscles » de sa fiche : le premier cité est principal, les suivants aident. */
const musclesDe = (() => {
  const N = {}; MUSCLES.forEach((m, i) => N[m[0]] = i + 1); const P = s => plat(s).replace(/[^a-z]+/g, ' ').trim(), id = s => { const v = N[s]; if (!v) throw Error('muscle inconnu : ' + s); return v; }, L = (...a) => a.map(id), plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const QUAD = L('Droit fémoral', 'Vaste latéral', 'Vaste médial', 'Vaste intermédiaire'), TRI = L('Triceps, chef long', 'Triceps, chef latéral', 'Triceps, chef médial', 'Anconé'), BIC = L('Biceps, chef long', 'Biceps, chef court'), ADD = L('Long adducteur', 'Court adducteur', 'Grand adducteur', 'Gracile', 'Pectiné'), MOL = L('Gastrocnémien médial', 'Gastrocnémien latéral', 'Soléaire'), ISC = L('Biceps fémoral, chef long', 'Semi-tendineux', 'Semi-membraneux'), FL = L('Fléchisseur radial du carpe', 'Long palmaire', 'Fléchisseur ulnaire du carpe', 'Fléchisseurs des doigts'), EX = L('Extenseurs radiaux du carpe', 'Extenseur ulnaire du carpe', 'Extenseurs des doigts'), PRO = L('Rond pronateur', 'Carré pronateur'), COIFFE = L('Supra-épineux', 'Infra-épineux', 'Petit rond', 'Subscapulaire'), ROT = L('Rotateurs profonds de hanche'), ABD = L('Moyen fessier', 'Petit fessier'), DEL = L('Deltoïde antérieur', 'Deltoïde moyen', 'Deltoïde postérieur'), ERE = L('Érecteurs du rachis', 'Multifides');
  /* un morceau de texte : chaque famille donne ses faisceaux précis, sinon tous */
  const R = [
    [/pectora/, t => /clavi|haut|sup/.test(t) ? L('Grand pectoral, faisceau claviculaire') : /inf|sternal/.test(t) ? L('Grand pectoral, faisceau sternal', 'Grand pectoral, faisceau abdominal') : L('Grand pectoral, faisceau claviculaire', 'Grand pectoral, faisceau sternal', 'Grand pectoral, faisceau abdominal')],
    [/dentele/, () => L('Dentelé antérieur')], [/grand dorsal/, () => L('Grand dorsal')], [/grand rond/, () => L('Grand rond')], [/rhombo/, () => L('Rhomboïdes')], [/elevateur de la scap/, () => L('Élévateur de la scapula')],
    [/trapeze/, t => { const r = []; if (/sup/.test(t)) r.push(id('Trapèze supérieur')); if (/moyen/.test(t)) r.push(id('Trapèze moyen')); if (/inf/.test(t)) r.push(id('Trapèze inférieur')); return r.length ? r : L('Trapèze supérieur', 'Trapèze moyen', 'Trapèze inférieur'); }],
    [/erecteur|^dos$|chaine posterieure/, t => /chaine/.test(t) ? [...L('Grand fessier'), ...ISC, ...ERE] : ERE],
    [/deltoide/, t => /ant/.test(t) ? L('Deltoïde antérieur') : /post/.test(t) ? L('Deltoïde postérieur') : /moyen/.test(t) ? L('Deltoïde moyen') : DEL],
    [/supra/, () => L('Supra-épineux')], [/infra/, () => L('Infra-épineux')], [/petit rond|teres minor/, () => L('Petit rond')], [/subscap/, () => L('Subscapulaire')], [/^coiffe$/, () => COIFFE],
    [/biceps(?! fem)/, t => /chef long/.test(t) ? L('Biceps, chef long') : BIC], [/brachialis|^brachial$/, () => L('Brachial')], [/brachio ?radial/, () => L('Brachio-radial')], [/triceps/, t => /long/.test(t) ? L('Triceps, chef long') : TRI], [/ancone/, () => L('Anconé')],
    [/pronateur|supinateur/, () => [...PRO, ...L('Supinateur'), ...BIC]], [/flechisseurs? (du poignet|des doigts|long du pouce)/, () => FL], [/extenseurs du carpe/, () => EX], [/avant bras/, t => /pronat|flechisseurs/.test(t) ? [] : [...FL, ...EX, ...L('Brachio-radial')]], [/interosseux|lumbric/, () => L('Muscles de la main')],
    [/grand droit/, () => L('Droit de l’abdomen')], [/oblique/, () => L('Oblique externe', 'Oblique interne')], [/transverse/, () => L('Transverse')], [/gainage|tronc/, t => /lateral|rotation/.test(t) ? L('Oblique externe', 'Oblique interne', 'Transverse', 'Carré des lombes') : L('Droit de l’abdomen', 'Oblique externe', 'Oblique interne', 'Transverse')],
    [/quadriceps|^vastes$|droit femoral/, t => /quadriceps/.test(t) && !/^quadriceps (vaste|droit)/.test(t) ? QUAD : /vaste medial/.test(t) ? [...L('Vaste médial'), ...QUAD] : /vastes/.test(t) ? L('Vaste latéral', 'Vaste médial', 'Vaste intermédiaire') : L('Droit fémoral')],
    [/ischio/, () => ISC], [/semi tend/, () => L('Semi-tendineux')], [/grand fess/, () => L('Grand fessier')], [/moyen fess|petit fess|abducteurs/, () => ABD], [/tfl/, () => L('Tenseur du fascia lata')], [/rotateurs/, () => ROT], [/psoas/, () => L('Ilio-psoas')],
    [/adducteur/, t => /^grand/.test(t) ? L('Grand adducteur') : /longs/.test(t) ? L('Long adducteur') : ADD],
    [/mollet|achille/, () => MOL], [/gastroc/, () => L('Gastrocnémien médial', 'Gastrocnémien latéral')], [/soleaire/, () => L('Soléaire')], [/tibial anterieur/, () => L('Tibial antérieur')], [/fibulaire/, () => L('Fibulaires')],
    [/flechisseurs du cou/, () => L('Sterno-cléido-mastoïdien')], [/extenseurs du cou/, () => L('Splénius', 'Trapèze supérieur', 'Élévateur de la scapula')], [/muscles du cou/, () => L('Sterno-cléido-mastoïdien', 'Splénius', 'Élévateur de la scapula')]
  ];
  /* ce que la fiche ne dit pas, d'après le nom de l'exercice : muscles qui aident */
  const PLUS = [
    [/curl (?!nord)|traction|tirage|rowing/, n => /poignet|ischio|jambe|leg|inverse du genou/.test(n) ? [] : L('Brachial', 'Brachio-radial')],
    [/souleve de terre|traction|suspension|rowing|fermier|valise|pince|haussement|tirage mi/, () => L('Fléchisseurs des doigts')], [/pince|suspension|fermier/, () => L('Muscles de la main')],
    [/dips|pompes/, () => L('Petit pectoral')], [/pompes|developpe (militaire|epaules|arnold)|landmine/, () => L('Dentelé antérieur')], [/ecarte|vis a vis|pec deck|elevation frontale/, () => L('Coraco-brachial')],
    [/elevation des talons|mollets|pogo/, () => L('Tibial postérieur', 'Fibulaires', 'Fléchisseurs des orteils')], [/tibialis/, () => L('Extenseurs des orteils')], [/planche laterale|marche valise|flexion laterale/, () => L('Carré des lombes')],
    [/releve|flexion de hanche|genoux? .*(poitrine|haut)|mountain/, n => /hanche|genou|jambe|mountain/.test(n) ? L('Ilio-psoas', 'Sartorius') : []], [/fente|squat bulgare|fendu|step|unipodal|unilat/, n => /rowing|developpe|press|curl|tirage|extension (tri|lomb)|halter|mollet|talon/.test(n) ? [] : ABD]
  ];
  const GENOU = /curl (nord|ischio|jambe|leg)|leg curl|nordique|glute ham|ghd|slider|glissement ischio|flexion de jambe|razor/;
  const memo = new Map();
  return e => { const k = e[0] + '|' + e[5]; let r = memo.get(k); if (r) return r; const n = P(e[0]), M = String(e[5] || '').replace(/\(([^)]*)\)/g, (_, t) => ' ' + t.replace(/[,+]/g, ' ') + ' ').split(/[,;+]| et /).map(P).filter(Boolean), p = new Set(), s = new Set();
    M.forEach((t, i) => { let suite = t; if (/^(moyen|inferieur)$/.test(t)) suite = 'trapeze ' + t; R.forEach(([q, f]) => { if (q.test(suite)) f(suite).forEach((v, j) => (i ? s : p).add(v)); }); });
    PLUS.forEach(([q, f]) => { if (q.test(n)) f(n).forEach(v => s.add(v)); });
    if ([...p, ...s].includes(ISC[0]) && GENOU.test(n)) (p.has(ISC[0]) ? p : s).add(id('Biceps fémoral, chef court'));
    if (!p.size) MUSCLES.forEach((m, i) => { if (m[1] === e[1][0]) p.add(i + 1); });
    p.forEach(v => s.delete(v)); r = { p, s }; memo.set(k, r); return r; };
})();
