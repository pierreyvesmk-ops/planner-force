/* Contenu du planner : muscles, objectifs, séances, sports, cycles.
   Les repères d'entraînement viennent du cours « Évaluation et optimisation du renforcement musculaire » (EORM). */

/* L'ordre des muscles est celui du corps 3D (corps.js) : ne pas le changer. */
const MU = ['Pectoraux', 'Dos', 'Épaules', 'Bras', 'Tronc', 'Quadriceps', 'Ischios', 'Fessiers', 'Adducteurs', 'Mollets'];

/* Valeurs de départ de chaque objectif, toutes modifiables exercice par exercice.
   s : séries, r : répétitions, h : secondes de tenue par répétition, pc : % 1RM, rep : repos en secondes, ri : répétitions en réserve,
   tp : tempo descente-bas-montée-haut (X = le plus vite possible). Le tempo de l'hypertrophie vient du cours, les autres sont des propositions. */
const OBJECTIFS = {
  hyp:  { n: 'Hypertrophie', s: 4, r: 10, pc: 70, rep: 150, tp: '3-1-X-1', ri: 2, rep1: ['60–80 % 1RM', '6–15 reps', 'repos 2–3 min'], cue: 'Amplitude complète, et finir à 0–3 répétitions de l’échec (RIR 0–3).' },
  fmax: { n: 'Force max', s: 4, r: 4, pc: 85, rep: 240, tp: '2-0-X-1', rep1: ['≥ 85 % 1RM', '3–6 × 1–5 reps', 'repos 3–5 min'], cue: 'Technique stable : la barre est lente, l’intention reste rapide.' },
  exp:  { n: 'Puissance', s: 4, r: 5, pc: 45, rep: 150, tp: '1-0-X-0', rep1: ['30–60 % 1RM', '3–5 × 3–6 reps', 'repos 2–3 min'], cue: 'Intention maximale. Arrêter la série si la vitesse chute.' },
  rea:  { n: 'Réactivité', s: 4, r: 8, rep: 90, rep1: ['poids de corps', '3–5 × 5–10 contacts', 'repos 1–2 min'], cue: 'Contact au sol < 250 ms, « sol brûlant ». Intensité en hausse, volume en baisse.' },
  iso:  { n: 'PIMA', s: 3, r: 4, h: 3, rep: 120, rep1: ['80–100 %', '2–4 × 2–5 reps de 1,5–3 s', 'repos 1–3 min'], cue: 'Pousser contre un objet inamovible. Cible : force et pic de force.' },
  rfd:  { n: 'PIMA balistique', s: 3, r: 5, h: 1, rep: 120, rep1: ['100 %', '3–4 × 4–6 reps de 0,5–2 s', 'repos 1–3 min'], cue: '« Le plus vite possible », pas « le plus fort ». Cible : RFD.' },
  hima: { n: 'HIMA', s: 4, r: 3, h: 6, rep: 120, rep1: ['65–80 %', '2–5 × 1–4 reps de 4–8 s', 'repos 1–3 min'], cue: 'Tenir la charge sans céder. Cible : antalgie et tendon.' },
  prev: { n: 'Prévention', s: 3, r: 8, rep: 90, tp: '4-0-2-0', rep1: ['contrôle avant la charge', '3 × 8 reps', 'repos 1–2 min'], cue: 'Descente lente et contrôlée. À ajuster selon l’athlète.' }
};

/* Exercices qui se tiennent : secondes proposées à la place des répétitions */
const TENUES = { 'Planche': 30, 'Planche latérale': 30, 'Planche de Copenhague': 20, 'Hollow hold': 20, 'Chaise murale isométrique': 45, 'Fente tenue': 30, 'Suspension à la barre': 30, 'Pince disque': 30, 'Marche du fermier': 30, 'Marche valise': 30, 'Squat espagnol iso': 45, 'Pont ischios jambes longues': 20, 'Adducteur squeeze': 10, 'Stir the pot': 20, 'Cou iso 4 directions': 10, 'Mountain climbers': 30, 'Saut à la corde': 30, 'Poussée de traîneau': 20, 'Traîneau en marche arrière': 30 };

/* Matériel des exercices du guide et du cours. Les autres sont au poids du corps. */
const MATERIEL = {
  'Barre': ['Squat', 'Squat barre devant', 'Squat au-dessus de la tête', 'Squat Zercher', 'Soulevé de terre', 'Soulevé de terre roumain', 'Soulevé de terre jambes tendues', 'Soulevé de terre sumo', 'Good morning', 'Hip thrust', 'Développé couché', 'Développé incliné barre', 'Développé décliné', 'Développé militaire', 'Rowing barre', 'Rowing barre T', 'Curl biceps barre', 'Barre au front', 'Développé prise serrée', "Haussements d'épaules barre", 'Rowing vertical', 'Tirage mi-cuisse iso', 'Squat iso'],
  'Haltères': ['Squat gobelet', 'Squat fendu', 'Squat fendu bulgare', 'Fente avant', 'Fente arrière', 'Fente latérale', 'Montée sur step', 'Fentes alternées marchées', 'Soulevé de terre unipodal', 'Développé couché haltères', 'Écarté couché haltères', 'Développé épaules assis haltères', 'Élévation latérale haltères', 'Élévation frontale haltères', 'Développé Arnold', 'Rowing haltère unilatéral', 'Curl biceps haltères', 'Curl marteau', 'Curl haltères incliné', 'Extension triceps au-dessus de la tête', 'Curl de poignet', 'Extension de poignet'],
  'Kettlebell': ['Marche du fermier'],
  'Machine': ['Presse à jambes', 'Extension de jambe machine', 'Squat hack', 'Curl ischio-jambiers assis', 'Curl ischio-jambiers debout', 'Élévation des talons', 'Mollets iso'],
  'Poulie': ['Tirage câble entre les jambes', 'Tirage vertical poulie haute', 'Tirage poulie bras tendus', 'Tirage horizontal poulie basse', 'Face pull', 'Extension triceps poulie haute'],
  'Élastique': ['Pas latéraux avec élastique', 'Monster walk', 'Rotation externe épaule', 'Rotation interne épaule'],
  'Autre': ['Pince disque', 'Glissement adducteur', 'Fente glissée']
};

/* Filtres de la page Exercices : [nom, groupe du corps 3D, mots cherchés dans les muscles ou la famille (facultatif)] */
const FILTRES = [['Pectoraux', 0], ['Dos', 1], ['Épaules', 2], ['Bras', 3], ['Biceps', 3, 'biceps|brachio|(^|, )brachial'], ['Triceps', 3, 'triceps'], ['Avant-bras', 3, 'avant-bras|poignet|carpe'], ['Tronc', 4], ['Quadriceps', 5], ['Ischios', 6], ['Fessiers', 7], ['Adducteurs', 8], ['Mollets', 9], ['Haltérophilie', null, 'halterophilie'], ['Pliométrie', null, 'pliometrie'], ['Isométrie', null, '^isometrie']];

/* Exercices cités dans le cours mais absents du guide des 90. Même format que exercices.js. */
const EXTRAS = [
  ['Tirage mi-cuisse iso', [6, 1, 5], 'Isométrie', 'IMTP', 'Barre fixe à mi-cuisse, pousser fort dans le sol', 'Chaîne postérieure, quadriceps, dos', 'Sert aussi de test de force max et de RFD'],
  ['Squat iso', [5, 7], 'Isométrie', 'PIMA Squat', 'Pousser contre une barre fixe, à un angle choisi selon le geste sportif', 'Quadriceps, Grand fessier', 'Gain de force à ± 20° de l’angle travaillé'],
  ['Ischios iso 90°/30°', [6], 'Isométrie', 'Hamstring iso', 'Talon contre un appui fixe, genou fléchi à 90° puis à 30°', 'Ischio-jambiers', 'Travailler les deux angles'],
  ['Mollets iso', [9], 'Isométrie', 'Calf iso', 'Pousser sur l’avant-pied contre une charge fixe ou la tenir', 'Gastrocnémiens, Soléaire', 'En HIMA : intérêt antalgique sur le tendon'],
  ['Pogos', [9], 'Pliométrie / puissance explosive', 'Pogo jump', 'Petits rebonds pieds joints, chevilles toniques', 'Mollets, tendon d’Achille', '« Reste le moins longtemps au sol » : raideur. « Rebondis haut » : impulsion'],
  ['Planche', [4], 'Tronc', 'Plank', 'Appui avant-bras et pieds, corps aligné', 'Gainage antérieur', '']
];

const SPORTS = {
  Football:   { q: 'réactivité et RFD', z: 'ischios, cheville', prev: ['Curl nordique', 'Planche de Copenhague', 'Soulevé de terre unipodal', 'Élévation des talons'] },
  Rugby:      { q: 'force max dynamique et isométrie', z: 'épaule, genou, lombaires', prev: ["Haussements d'épaules barre", 'Rotation externe épaule', 'Curl nordique', 'Descente de step'] },
  Basketball: { q: 'réactivité (RSI) et puissance', z: 'genou, cheville', prev: ['Descente de step', 'Élévation des talons', 'Curl nordique', 'Soulevé de terre unipodal'] },
  Handball:   { q: 'puissance et réactivité', z: 'épaule, genou, cheville', prev: ['Rotation externe épaule', 'Face pull', 'Y-T-W en décubitus ventral', 'Descente de step'] }
};

/* Séances toutes prêtes. ob : objectif de départ, x : exercices */
const PLANS = {
  'Poussée':      { ob: 'hyp', x: ['Développé couché', 'Développé militaire', 'Pompes', 'Extension triceps poulie haute'] },
  'Tirage':       { ob: 'hyp', x: ['Rowing barre', 'Tirage vertical poulie haute', 'Face pull', 'Curl biceps barre'] },
  'Jambes':       { ob: 'hyp', x: ['Squat', 'Soulevé de terre roumain', 'Hip thrust', 'Élévation des talons'] },
  'Corps entier': { ob: 'hyp', x: ['Squat', 'Développé couché', 'Rowing barre', 'Planche'] },
  'Isométrie':    { ob: 'iso', x: ['Tirage mi-cuisse iso', 'Squat iso', 'Ischios iso 90°/30°', 'Mollets iso'] },
  'Pliométrie':   { ob: 'rea', x: ['Pogos', 'Saut sur box', 'Bond latéral', 'Drop jump'] },
  'Prévention':   { ob: 'prev', x: null /* selon le sport */ }
};

/* Planification du cours : l'isométrie relie les blocs */
const BLOCS = [['hyp', 'Hypertrophie'], ['iso', 'PIMA'], ['fmax', 'Force max'], ['rfd', 'PIMA balistique'], ['exp', 'Puissance']];

/* Raccourcis de la page 1RM */
const LIFTS = ['Squat', 'Développé couché', 'Soulevé de terre', 'Hip thrust', 'Développé militaire', 'Rowing barre'];

const DEF = { sport: 'Football', son: 1, ecran: 1 };
const TEMPOS = ['3-1-X-1', '2-0-X-1', '4-0-1-0', '5-0-1-0', '3-3-X-0', '1-0-X-0'];
