/* Programmes par sport et par poste, échauffement, exercices un côté à la fois.
   Les priorités de chaque sport (force max, réactivité, puissance…) et les zones de prévention viennent du cours EORM (voir SPORTS dans donnees.js).
   Le choix des exercices, le placement autour des matchs et l'échauffement sont des propositions de l'appli, à valider par le kiné. */

/* Exercices faits un côté après l'autre */
const UNILAT = /unilat|unipodal|bulgare|squat fendu|pistol|skater squat|(montee|descente) (de|sur) (step|box)|^fente (avant|arriere|croisee|laterale)/;

/* Une ligne : [exercice, séries, répétitions (ou [fois, secondes] pour une tenue), % de 1RM, 1 : enchaîné avec le suivant] */
const TYPES = { A: ['Force bas du corps', 'fmax'], B: ['Haut du corps', 'hyp'], C: ['Puissance', 'exp'], M: ['Maintien', 'fmax'] };
const PROGRAMMES = {
  Football: {
    A: [['Squat', 4, 4, 85], ['Soulevé de terre roumain', 3, 6, 75], ['Curl nordique', 3, 5], ['Mollets debout machine', 3, 8]],
    B: [['Développé couché', 3, 6, 75, 1], ['Tirage horizontal poulie basse', 3, 8], ['Planche de Copenhague', 3, [1, 20], 0, 1], ['Pallof press', 3, 10]],
    C: [['Jump squat barre', 4, 4, 30], ['Saut contre-mouvement', 3, 4], ['Pogos', 3, 10]],
    M: [['Squat', 2, 3, 85], ['Pont ischios jambes longues', 2, [1, 20]], ['Planche de Copenhague', 2, [1, 20]], ['Mollets iso', 2, [3, 6]]],
    postes: {
      'Gardien': { A: ['Fente latérale', 3, 6], B: ['Rotation externe épaule', 3, 12], C: ['Bond latéral', 3, 4] },
      'Défenseur central': { A: ['Hip thrust', 3, 5, 80], B: ['Cou iso 4 directions', 3, [1, 10]], C: ['Saut sur box', 3, 4] },
      'Latéral ou ailier': { A: ['Hip thrust unilatéral', 3, 6], B: ['Planche latérale', 3, [1, 30]], C: ['Foulées bondissantes', 3, 6] },
      'Milieu': { A: ['Squat fendu bulgare', 3, 6], B: ['Adducteur squeeze', 3, [3, 10]], C: ['Saut de patineur', 3, 5] },
      'Attaquant': { A: ['Hip thrust', 3, 5, 80], B: ['Cou iso 4 directions', 3, [1, 10]], C: ['Saut en longueur', 3, 4] }
    }
  },
  Rugby: {
    A: [['Squat', 4, 4, 85], ['Soulevé de terre barre hexagonale', 3, 4, 85], ['Curl nordique', 3, 5], ['Mollets debout machine', 3, 8]],
    B: [['Développé couché', 4, 4, 85, 1], ['Traction pronation', 4, 6], ['Développé militaire', 3, 6, 75, 1], ['Rotation externe épaule', 3, 12]],
    C: [['Épaulé suspendu', 4, 3, 70], ['Jump squat barre', 3, 4, 30], ['Passe poitrine medecine ball', 3, 5]],
    M: [['Squat', 2, 3, 85], ['Tirage mi-cuisse iso', 2, [3, 3]], ['Développé couché', 2, 3, 85], ['Cou iso 4 directions', 2, [1, 10]]],
    postes: {
      'Première ligne': { A: ['Squat iso', 3, [4, 3]], B: ['Cou iso 4 directions', 3, [1, 10]], C: ['Poussée de traîneau', 3, [1, 15]] },
      'Deuxième et troisième ligne': { A: ['Hip thrust', 3, 5, 80], B: ['Cou iso 4 directions', 3, [1, 10]], C: ['Saut sur box', 3, 4] },
      'Demis': { A: ['Squat fendu bulgare', 3, 6], B: ['Pallof press', 3, 10], C: ['Bond latéral', 3, 4] },
      'Centres, ailiers et arrière': { A: ['Hip thrust', 3, 5, 80], B: ['Cou iso 4 directions', 3, [1, 10]], C: ['Foulées bondissantes', 3, 6] }
    }
  },
  Basketball: {
    A: [['Squat', 4, 4, 85], ['Soulevé de terre roumain', 3, 6, 75], ['Descente de step', 3, 8], ['Mollets assis', 3, 10]],
    B: [['Développé couché haltères', 3, 8, 70, 1], ['Tirage vertical poulie haute', 3, 8], ['Rotation externe épaule', 3, 12, 0, 1], ['Pallof press', 3, 10]],
    C: [['Jump squat barre', 4, 4, 30], ['Drop jump', 3, 4], ['Pogos', 3, 10]],
    M: [['Squat', 2, 3, 85], ['Squat espagnol iso', 3, [1, 45]], ['Mollets iso', 2, [3, 6]]],
    postes: {
      'Meneur et arrière': { A: ['Squat fendu bulgare', 3, 6], B: ['Planche latérale', 3, [1, 30]], C: ['Bond latéral', 3, 4] },
      'Ailier': { A: ['Hip thrust', 3, 5, 80], B: ['Planche de Copenhague', 3, [1, 20]], C: ['Saut unipodal', 3, 4] },
      'Intérieur': { A: ['Hip thrust', 3, 5, 80], B: ['Développé militaire', 3, 6, 75], C: ['Saut sur box', 3, 4] }
    }
  },
  Handball: {
    A: [['Squat', 4, 4, 85], ['Soulevé de terre roumain', 3, 6, 75], ['Curl nordique', 3, 5], ['Descente de step', 3, 8]],
    B: [['Développé couché', 3, 5, 80, 1], ['Rowing barre', 3, 6, 75], ['Rotation externe à 90° d’abduction', 3, 10, 0, 1], ['Y-T-W en décubitus ventral', 3, 8]],
    C: [['Jump squat barre', 4, 4, 30], ['Lancer rotatif medecine ball', 3, 5], ['Medecine ball slam', 3, 5]],
    M: [['Squat', 2, 3, 85], ['Pont ischios jambes longues', 2, [1, 20]], ['Rotation externe épaule', 2, 12]],
    postes: {
      'Gardien': { A: ['Squat cosaque', 3, 6], B: ['Planche de Copenhague', 3, [1, 20]], C: ['Saut de patineur', 3, 5] },
      'Ailier': { A: ['Hip thrust unilatéral', 3, 6], B: ['Pallof press', 3, 10], C: ['Saut unipodal', 3, 4] },
      'Arrière et demi-centre': { A: ['Hip thrust', 3, 5, 80], B: ['Pull-over haltère', 3, 8], C: ['Saut contre-mouvement', 3, 4] },
      'Pivot': { A: ['Hip thrust', 3, 5, 80], B: ['Haussements d’épaules haltères', 3, 8], C: ['Saut sur box', 3, 4] }
    }
  }
};

/* Où placer les séances d'une semaine. J : ses 7 jours, match(j) et libre(j) : vrai ou faux, plus(j, n) : n jours après.
   0 ou 1 match : force à J-4, haut du corps à J-3, puissance à J-2. 2 matchs et plus : un maintien court et un haut du corps, s'il reste des jours.
   Jamais de séance la veille d'un match, et pas de travail des jambes le lendemain. */
function placeSemaine(J, match, libre, plus) {
  const nb = J.filter(match).length, voulu = nb < 2 ? ['A', 'B', 'C'] : ['M', 'B'];
  const NOTE = { A: { 4: 12, 3: 8 }, B: { 4: 5, 3: 12, 2: 6 }, C: { 4: 4, 3: 6, 2: 12 }, M: { 4: 10, 3: 11, 2: 8 } }, CIBLE = { A: 0, B: 2, C: 4, M: 2 }, pris = {};
  for (const s of voulu) { let top = 0, ou = null;
    J.forEach((j, i) => { if (pris[j] || match(j) || !libre(j)) return; let av = 0; for (let k = 4; k; k--) if (match(plus(j, k))) av = k; const lendemain = match(plus(j, -1));
      if (av === 1 || lendemain && s !== 'B') return; const n = (av ? NOTE[s][av] ?? 0 : Math.max(1, 10 - 3 * Math.abs(i - CIBLE[s]))) - (lendemain ? 4 : 0); if (n > top) { top = n; ou = j; } });
    if (ou != null) pris[ou] = s; }
  return pris;
}

/* Échauffement : d'abord général, puis selon les zones de la séance, puis des séries de montée en charge (part de la charge de travail, répétitions) */
const ECHAUF = {
  general: [['Cardio léger', '5 min, sans essoufflement']],
  bas: [['Squat au poids du corps', '10 reps lentes'], ['Pont fessier', '10 reps'], ['Fente arrière', '6 par jambe']],
  haut: [['Band pull-apart', '15 reps'], ['Pompes scapulaires', '10 reps'], ['Rotation externe épaule', '10 par côté']],
  saut: [['Pogos', '2 × 10, de plus en plus toniques']],
  montee: [[.4, 8], [.6, 5], [.8, 2]], lourd: [.9, 1]
};
