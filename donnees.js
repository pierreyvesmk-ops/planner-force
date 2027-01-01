/* Contenu du planner : muscles, objectifs, séances, sports, cycles, aliments.
   Les repères d'entraînement viennent du cours « Évaluation et optimisation du renforcement musculaire » (EORM). */

/* L'ordre des muscles est celui du corps 3D (corps.js) : ne pas le changer. */
const MU = ['Pectoraux', 'Dos', 'Épaules', 'Bras', 'Tronc', 'Quadriceps', 'Ischios', 'Fessiers', 'Adducteurs', 'Mollets'];

/* s : séries, r : répétitions, u : unité, rep : repos en secondes, pc : % 1RM proposé (la première valeur du repère « fort » ou le milieu) */
const OBJECTIFS = {
  hyp:  { n: 'Hypertrophie', s: 4, r: 10, u: 'reps', rep: 150, pc: 70, rep1: ['60–80 % 1RM', '6–15 reps', 'repos 2–3 min', 'tempo 3-1-X-1'], cue: 'Amplitude complète, et finir à 0–3 répétitions de l’échec (RIR 0–3).' },
  fmax: { n: 'Force max', s: 4, r: 4, u: 'reps', rep: 240, pc: 85, rep1: ['≥ 85 % 1RM', '3–6 × 1–5 reps', 'repos 3–5 min'], cue: 'Technique stable : la barre est lente, l’intention reste rapide.' },
  exp:  { n: 'Puissance', s: 4, r: 5, u: 'reps', rep: 150, pc: 45, rep1: ['30–60 % 1RM', '3–5 × 3–6 reps', 'repos 2–3 min'], cue: 'Intention maximale. Arrêter la série si la vitesse chute.' },
  rea:  { n: 'Réactivité', s: 4, r: 8, u: 'contacts', rep: 90, rep1: ['poids de corps', '3–5 × 5–10 contacts', 'repos 1–2 min'], cue: 'Contact au sol < 250 ms, « sol brûlant ». Intensité en hausse, volume en baisse.' },
  iso:  { n: 'PIMA', s: 3, r: 4, u: '× 3 s', rep: 120, rep1: ['80–100 %', '2–4 × 2–5 reps de 1,5–3 s', 'repos 1–3 min'], cue: 'Pousser contre un objet inamovible. Cible : force et pic de force.' },
  rfd:  { n: 'PIMA balistique', s: 3, r: 5, u: '× 1 s', rep: 120, rep1: ['100 %', '3–4 × 4–6 reps de 0,5–2 s', 'repos 1–3 min'], cue: '« Le plus vite possible », pas « le plus fort ». Cible : RFD.' },
  hima: { n: 'HIMA', s: 4, r: 3, u: '× 6 s', rep: 120, rep1: ['65–80 %', '2–5 × 1–4 reps de 4–8 s', 'repos 1–3 min'], cue: 'Tenir la charge sans céder. Cible : antalgie et tendon.' },
  prev: { n: 'Prévention', s: 3, r: 8, u: 'reps', rep: 90, rep1: ['contrôle avant la charge', '3 × 8 reps', 'repos 1–2 min'], cue: 'Descente lente et contrôlée. À ajuster selon l’athlète.' }
};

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

/* ob : objectifs possibles, x : exercices */
const PLANS = {
  'Poussée':      { ob: ['hyp', 'fmax', 'exp'], x: ['Développé couché', 'Développé militaire', 'Pompes', 'Extension triceps poulie haute'] },
  'Tirage':       { ob: ['hyp', 'fmax', 'exp'], x: ['Rowing barre', 'Tirage vertical poulie haute', 'Face pull', 'Curl biceps barre'] },
  'Jambes':       { ob: ['hyp', 'fmax', 'exp'], x: ['Squat', 'Soulevé de terre roumain', 'Hip thrust', 'Élévation des talons'] },
  'Corps entier': { ob: ['hyp', 'fmax', 'exp'], x: ['Squat', 'Développé couché', 'Rowing barre', 'Planche'] },
  'Isométrie':    { ob: ['iso', 'rfd', 'hima'], x: ['Tirage mi-cuisse iso', 'Squat iso', 'Ischios iso 90°/30°', 'Mollets iso'] },
  'Pliométrie':   { ob: ['rea'], x: ['Pogos', 'Saut sur box', 'Bond latéral', 'Drop jump'] },
  'Prévention':   { ob: ['prev'], x: null /* selon le sport */ }
};

/* Planification du cours : l'isométrie relie les blocs */
const BLOCS = [['hyp', 'Hypertrophie'], ['iso', 'PIMA'], ['fmax', 'Force max'], ['rfd', 'PIMA balistique'], ['exp', 'Puissance']];

/* Barre olympique : ces noms sont aussi ceux des exercices, pour proposer la charge en séance */
const LIFTS = ['Squat', 'Développé couché', 'Soulevé de terre', 'Hip thrust', 'Développé militaire', 'Rowing barre'];

const DEF = { w: 8, p: 125, v: 5, c: 4, s: 8, kg: 70, sport: 'Football', son: 1 };
const GOALS = [['w', 'Eau', 'verres de 25 cl par jour', 1, 4, 20], ['p', 'Protéines', 'g par jour', 5, 40, 300], ['v', 'Fruits et légumes', 'portions par jour', 1, 2, 10], ['c', 'Féculents', 'portions par jour', 1, 1, 12], ['s', 'Sommeil', 'heures par nuit', .5, 6, 10]];

const MEALS = ['Petit déj.', 'Déjeuner', 'Dîner', 'Collation'], CATS = ['Protéines', 'Féculents', 'Fruits, légumes', 'Lipides'];
/* nom, portion, protéines, glucides, lipides, part de l'assiette. Valeurs moyennes (tables USDA et FDA). */
const FOODS = [
  ['Blanc de poulet', '100 g cuit', 31, 0, 3.6, 0], ['Œufs', '2 gros', 12.6, .7, 9.5, 0], ['Steak haché 5 %', '100 g cuit', 26, 0, 6.5, 0], ['Saumon', '85 g cuit', 24, 0, 10, 0], ['Thon', '85 g cuit', 26, 0, 1.5, 0], ['Yaourt grec 0 %', '170 g', 17.3, 6.1, .7, 0], ['Tofu ferme', '100 g', 17.3, 2.8, 8.7, 0], ['Whey', '1 dose', 24, 3, 1.5, 0],
  ['Riz blanc', '160 g cuit', 4.3, 44.5, .4, 1], ['Pâtes', '200 g cuites', 11.6, 61.7, 1.9, 1], ['Flocons d’avoine', '40 g', 6.5, 27.1, 2.6, 1], ['Lentilles', '200 g cuites', 17.9, 39.9, .8, 1], ['Pomme de terre', '1 moyenne', 3, 26, 0, 1], ['Patate douce', '1 moyenne', 2, 23, 0, 1], ['Pain blanc', '50 g', 5.4, 26, 1.2, 1],
  ['Banane', '1 moyenne', 1, 30, 0, 2], ['Pomme', '1 grosse', 1, 34, 0, 2], ['Fraises', '8 moyennes', 1, 11, 0, 2], ['Brocoli', '1 portion', 4, 8, .5, 2], ['Poivron', '1 moyen', 1, 6, 0, 2], ['Tomate', '1 moyenne', 1, 5, 0, 2],
  ['Amandes', '28 g', 6, 6.1, 14.2, 3], ['Beurre de cacahuète', '2 c. à soupe', 7, 7.1, 16.4, 3], ['Huile d’olive', '1 c. à soupe', 0, 0, 13.5, 3], ['Avocat', '⅕ moyen', 1, 3, 4.5, 3]
];
