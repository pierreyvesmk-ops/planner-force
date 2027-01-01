/* Les gestes : réglages successifs de chaque exercice (voir construit() dans mouvement.js), matériel, angle de vue et consignes. */
const G = {}, C = {}, O = Object.assign, c_ = Math.cos, s_ = Math.sin, r_ = Math.PI / 180;
/* ---------- consignes par famille : [départ, mouvement, erreurs à éviter] ---------- */
const K = (k, d, m, ...e) => { C[k] = [d, m, e]; };
K('squat', 'Pieds largeur d’épaules, pointes un peu ouvertes, tronc gainé.', 'Plie hanches et genoux ensemble, puis repousse le sol en gardant la charge au-dessus du milieu du pied.', 'Talons qui décollent', 'Genoux qui rentrent vers l’intérieur', 'Bas du dos qui s’arrondit en bas');
K('squat1', 'En appui sur une jambe, bassin de face, tronc gainé.', 'Descends lentement sur la jambe d’appui, puis repousse le sol sans élan.', 'Genou qui part vers l’intérieur', 'Bassin qui bascule d’un côté', 'Descente qui s’écroule en fin de course');
K('fente', 'Pieds écartés d’un grand pas, bassin de face, tronc droit.', 'Descends à la verticale, genou arrière près du sol, puis pousse dans le pied avant.', 'Genou avant qui rentre', 'Talon avant qui décolle', 'Tronc qui tombe vers l’avant');
K('fentelat', 'Debout, tronc gainé, pieds parallèles.', 'Recule les fesses et plie la jambe d’appui, l’autre reste longue, puis repousse le sol.', 'Genou qui rentre', 'Talon qui décolle', 'Dos qui s’arrondit');
K('step', 'Pied entier sur la box, tronc légèrement penché.', 'Monte avec la jambe du dessus, puis redescends en freinant.', 'Pousser avec le pied au sol', 'Genou qui rentre', 'Se laisser tomber à la descente');
K('presse', 'Dos et bassin plaqués au dossier, pieds à plat.', 'Freine la descente, puis pousse sans verrouiller brutalement les genoux.', 'Bassin qui se décolle en bas', 'Genoux qui rentrent', 'Genoux claqués en extension');
K('legext', 'Assis, dos calé, genou en face de l’axe de la machine.', 'Tends le genou complètement, puis freine le retour.', 'Fesses qui décollent', 'Élan à la montée', 'Retour relâché');
K('sissy', 'À la verticale, hanches tendues, tronc gainé.', 'Les genoux avancent et le corps recule en restant aligné, puis reviens avec les quadriceps.', 'Hanches qui se plient', 'Descente trop rapide', 'Dos qui se cambre');
K('isoq', 'Place les genoux à l’angle choisi, tronc droit.', 'Tiens la position en respirant, appuis stables.', 'Mains posées sur les cuisses', 'Angle qui change pendant la tenue', 'Souffle bloqué');
K('hinge', 'Pieds sous les hanches, barre contre les jambes, dos neutre.', 'Hanches en arrière, charge près du corps, puis étends les hanches en poussant dans le sol.', 'Dos qui s’arrondit', 'Charge qui s’éloigne des jambes', 'Cambrer en fin de montée');
K('hinge1', 'En appui sur une jambe, genou souple, bassin de face.', 'Le tronc descend pendant que l’autre jambe monte derrière, puis reviens avec la fesse.', 'Bassin qui s’ouvre', 'Dos qui s’arrondit', 'Genou d’appui verrouillé');
K('nordic', 'À genoux, chevilles bien fixées, corps aligné des genoux à la tête.', 'Freine la chute vers l’avant le plus longtemps possible, puis reviens avec les mains si besoin.', 'Hanches qui se plient', 'Chute sans freinage', 'Dos qui se cambre');
K('legcurl', 'Genou en face de l’axe de la machine, bassin calé.', 'Plie le genou à fond, puis freine le retour jusqu’à l’extension.', 'Bassin qui se décolle', 'Élan', 'Amplitude réduite');
K('pont', 'Sur le dos, talons au sol, côtes basses.', 'Monte le bassin en serrant les fessiers, puis redescends lentement.', 'Cambrer le bas du dos', 'Pousser sur les orteils', 'Bassin qui penche d’un côté');
K('dosext', 'Bassin calé sur le support, dos neutre.', 'Plie aux hanches, puis remonte jusqu’à l’alignement, pas plus haut.', 'Cambrer en haut', 'Élan', 'Dos qui s’arrondit sans contrôle');
K('swing', 'Charnière de hanche, kettlebell entre les jambes, dos neutre.', 'Tends les hanches d’un coup : la kettlebell monte par l’élan, les bras restent relâchés.', 'Faire un squat', 'Tirer avec les bras', 'Cambrer en haut');
K('quad', 'À quatre pattes, mains sous les épaules, genoux sous les hanches.', 'Bouge la hanche seule, le dos ne bouge pas, puis reviens en contrôle.', 'Cambrer le dos', 'Bassin qui tourne', 'Mouvement trop rapide');
K('hanche', 'Debout, bassin stable, appui solide.', 'Bouge la jambe sans bouger le tronc, tiens un instant, puis freine le retour.', 'Tronc qui compense', 'Élan', 'Retour relâché');
K('hanchem', 'Assis, dos calé, bassin stable.', 'Ouvre ou serre les genoux, tiens une seconde, puis freine le retour.', 'Élan', 'Bassin qui décolle', 'Retour relâché');
K('cote', 'Sur le côté, bassin empilé, tronc gainé.', 'Lève la jambe du dessus sans rouler en arrière, puis redescends lentement.', 'Bassin qui bascule vers l’arrière', 'Pied qui tourne vers le plafond', 'Élan');
K('copen', 'Avant-bras au sol, jambe du dessus sur le banc.', 'Monte le bassin à l’alignement avec l’adducteur, puis tiens ou redescends.', 'Bassin qui tombe', 'Tronc qui tourne', 'Épaule écrasée');
K('pas', 'Genoux fléchis, élastique tendu, bassin bas.', 'Fais des pas contrôlés sans relâcher l’élastique.', 'Genoux qui rentrent', 'Pieds qui se touchent', 'Bassin qui se balance');
K('mollet', 'Avant-pieds en appui, chevilles alignées.', 'Monte le plus haut possible, pause, puis descends lentement.', 'Cheville qui part vers l’extérieur', 'Rebond en bas', 'Amplitude réduite');
K('pied', 'Jambe stable, seul le pied bouge.', 'Va au bout de l’amplitude, puis freine le retour.', 'Genou qui compense', 'Retour relâché', 'Mouvement trop rapide');
K('saut', 'Pieds largeur de hanches, chevilles toniques, tronc gainé.', 'Extension complète chevilles, genoux et hanches, puis réception souple et alignée.', 'Genoux qui rentrent à la réception', 'Réception bruyante, jambes raides', 'Tronc qui s’effondre');
K('rebond', 'Chevilles verrouillées, corps grand.', 'Rebondis vite avec un contact au sol très court.', 'Talons qui s’écrasent', 'Genoux trop pliés', 'Contact au sol trop long');
K('bond1', 'En appui sur une jambe, genou souple, regard devant.', 'Pousse fort, puis réceptionne sur une jambe et tiens la position.', 'Genou qui rentre à la réception', 'Bassin qui chute', 'Enchaîner sans contrôle');
K('bench', 'Omoplates serrées et basses, pieds au sol, poignets droits.', 'Descends en contrôle vers la poitrine, puis pousse jusqu’aux bras tendus.', 'Rebond sur la poitrine', 'Coudes ouverts à 90°', 'Fesses qui décollent');
K('fly', 'Omoplates serrées, coudes légèrement pliés et fixes.', 'Ouvre en arc de cercle, puis referme comme pour entourer un tronc.', 'Coudes qui se plient et poussent', 'Descendre au-delà du confort de l’épaule', 'Épaules qui avancent');
K('pompe', 'Mains sous les épaules, corps aligné de la tête aux talons.', 'Descends d’un bloc, coudes à 45°, puis repousse le sol.', 'Bassin qui tombe ou qui monte', 'Tête qui plonge', 'Coudes à 90°');
K('dips', 'Bras tendus, épaules basses, tronc gainé.', 'Plie les coudes jusqu’à une amplitude confortable, puis pousse.', 'Épaules qui montent aux oreilles', 'Descendre trop bas', 'Élan des jambes');
K('press', 'Poignets au-dessus des coudes, fessiers et abdominaux serrés.', 'Pousse à la verticale jusqu’au-dessus de la tête, puis freine la descente.', 'Cambrer le dos', 'Charge qui part vers l’avant', 'Épaules qui bloquent sous les oreilles');
K('lat', 'Épaules basses, coudes souples, tronc fixe.', 'Monte les bras jusqu’à l’horizontale, puis redescends lentement.', 'Élan du tronc', 'Hausser les épaules', 'Retour relâché');
K('oiseau', 'Dos neutre, coudes souples, cou long.', 'Ouvre les bras avec l’arrière des épaules, puis freine le retour.', 'Élan', 'Hausser les épaules', 'Tirer avec les coudes pliés');
K('traction', 'Suspendu, bras tendus, épaules engagées.', 'Abaisse les épaules, puis tire les coudes vers le bas et freine la descente.', 'Balancer les jambes', 'Menton qui cherche la barre', 'Descente relâchée');
K('tirage', 'Assis ou debout, tronc fixe, bras tendus vers la poulie.', 'Tire les coudes vers le bas sans élan, puis freine la remontée.', 'Se pencher en arrière pour tirer', 'Épaules qui montent', 'Retour relâché');
K('row', 'Tronc fixe, dos neutre, bras tendus.', 'Tire les coudes vers l’arrière, serre les omoplates, puis freine le retour.', 'Élan du tronc', 'Dos qui s’arrondit', 'Épaules qui montent');
K('coiffe', 'Coude fixe, épaule basse, poignet droit.', 'Tourne l’avant-bras autour du coude, lentement dans les deux sens.', 'Coude qui bouge', 'Tronc qui tourne', 'Charge trop lourde');
K('scap', 'Cou long, tronc gainé, bras dans la position choisie.', 'Bouge les omoplates en contrôle, sans compenser avec le dos.', 'Cambrer le dos', 'Hausser les épaules', 'Mouvement trop rapide');
K('curl', 'Coudes le long du corps, poignets droits.', 'Plie les coudes sans les avancer, puis freine la descente jusqu’aux bras tendus.', 'Élan du tronc', 'Coudes qui avancent', 'Descente relâchée');
K('tri', 'Coudes fixes, épaules basses, poignets droits.', 'Tends les coudes complètement, puis freine le retour.', 'Coudes qui s’écartent', 'Épaules qui aident', 'Amplitude réduite');
K('shrug', 'Bras tendus, tronc droit.', 'Monte les épaules vers les oreilles, tiens une seconde, puis redescends.', 'Rouler les épaules', 'Plier les coudes', 'Tête qui avance');
K('cou', 'Nuque longue, regard fixe, épaules relâchées.', 'Mouvement lent, de faible amplitude, sans à-coup.', 'Charge trop lourde', 'À-coups', 'Menton qui part vers l’avant');
K('poignet', 'Avant-bras posé, seule la main bouge.', 'Va au bout de l’amplitude, puis freine le retour.', 'Avant-bras qui décolle', 'Amplitude réduite', 'Mouvement trop rapide');
K('porter', 'Tronc droit, épaules basses, charge serrée.', 'Marche à petits pas réguliers sans te pencher.', 'Tronc qui penche', 'Épaules qui tombent', 'Pas trop grands');
K('gain', 'Corps aligné, abdominaux et fessiers serrés.', 'Garde l’alignement en respirant calmement.', 'Bassin qui tombe', 'Épaules qui s’affaissent', 'Souffle bloqué');
K('anti', 'Lombaires stables, côtes basses, souffle régulier.', 'Bouge bras et jambes sans que le tronc bouge.', 'Dos qui se cambre', 'Bassin qui tourne', 'Mouvement trop rapide');
K('abdo', 'Côtes basses, nuque longue.', 'Enroule le tronc ou le bassin en expirant, puis reviens lentement.', 'Tirer sur la nuque', 'Élan', 'Dos qui se cambre au retour');
K('rot', 'Appuis larges, tronc grand, bras presque tendus.', 'Tourne avec les hanches et le tronc ensemble, en contrôle.', 'Tourner seulement avec les bras', 'Dos qui s’arrondit', 'Pied arrière bloqué au sol');
K('lancer', 'Appuis stables, ballon bien tenu.', 'Charge avec les hanches, puis lance de toute ta puissance.', 'Lancer seulement avec les bras', 'Dos qui s’arrondit', 'Perdre l’équilibre après le lancer');
K('tgu', 'Sur le dos, bras tendu vers le plafond, genou du même côté plié.', 'Passe sur le coude, la main, le genou, puis debout. Redescends en sens inverse.', 'Quitter la charge des yeux', 'Coude qui se plie', 'Sauter une étape');
K('halt', 'Barre au-dessus du milieu du pied, dos neutre, bras tendus.', 'Accélère avec les jambes et les hanches, barre proche du corps, puis passe sous la barre.', 'Tirer avec les bras trop tôt', 'Barre qui s’éloigne du corps', 'Dos qui s’arrondit au départ');
K('traineau', 'Corps gainé, appuis sur l’avant-pied.', 'Pousse le sol à petits pas réguliers.', 'Dos qui s’arrondit', 'Pas trop grands', 'Hanches trop hautes');
K('isot', 'Prends la position à l’angle choisi, prise solide.', 'Monte la force progressivement, pousse ou tire au maximum sans que la barre bouge, puis relâche.', 'À-coup au départ', 'Dos qui s’arrondit', 'Changer d’angle pendant l’effort');

/* ---------- outils d'écriture ---------- */
const def = (noms, c, g) => noms.split('|').forEach(n => { G[n] = { c, ...g }; });
const ex = (b, a, z, o) => ({ cles: [{ ...b, ...a }, { ...b, ...z }], t: [1.9, 1.1], p: [.45, .3], ...o }); /* freiner puis pousser */
const co = (b, a, z, o) => ({ cles: [{ ...b, ...a }, { ...b, ...z }], t: [1.1, 1.9], p: [.4, .45], ...o }); /* pousser ou tirer puis freiner */
const sq = (b, k, t, p, o) => ({ cles: k.map(x => ({ ...b, ...x })), t, p: p ?? t.map(() => 0), ...o });
const iso = (b, z, o) => ({ cles: [b, { ...b, ...z }], t: [1.6, 1.6], p: [.3, .8], iso: 1, ...o });
const pend = (tr, l = .59) => ({ mf: 'T', my: -l * c_(tr * r_), mz: l * s_(tr * r_) });
const P3 = .8, PROFIL = 1.35;

/* ---------- bases ---------- */
const DOS = { mf: 'T', mx: .19, my: .05, mz: -.125, cp: [.15, -1, -.35], gr: [0, .25, 1] }, mDOS = [['barre', .225, [.315, -.092]]];
const AV = { mf: 'T', mx: .05, my: .08, mz: .1, cp: [.25, -1, .15], gr: [0, 1, -.1], dm: [0, -.1, -1] }, mAV = [['barre', .225]];
const COTE = { el: 9, az: 95, ef: 8, gr: 'neu' }, HAL = [['hal']];
const GOB = { mf: 'T', mx: -.115, my: -.1, mz: .2, cp: [.5, -1, .1], gr: 'neu' };
const BRAS_AV = { el: 85, az: 5, ef: 6, gr: [0, -1, 0], po: .15 }, HANCHES = { mf: 'T', mx: .05, my: -.34, mz: .07, cp: [1, 0, -.4], gr: [-1, 0, -.3], po: .6 }, CROISE = { mf: 'T', mx: -.2, my: -.08, mz: .14, cp: [.5, -1, .2], gr: [0, 0, -1], po: .4 };
const HAUT = { tib: 3, fem: 4 }, sol = { mf: 'T', mx: .16, my: -.5, mz: -.1, cp: [1, 0, 0], gr: 'neu', po: .2 };
const S = (bras, e, mat, o = {}, bas = {}) => ex({ fx: .15, ou: 18, ge: 22, ...bras, eq: e }, HAUT, { tib: 33, fem: 88, ...bas }, { mat, v: P3, ...o });
const eD = [.44, -.1], eA = [.42, .11], e0 = [.36, .02];
/* ---------- quadriceps ---------- */
def('Squat', 'squat', S(DOS, eD, mDOS));
def('Squat avec pause', 'squat', S(DOS, eD, mDOS, { p: [.4, 2.2] }));
def('Squat barre basse', 'squat', S({ ...DOS, my: .0, mz: -.14 }, [.38, -.13], [['barre', .225, [.265, -.11]]], {}, { tib: 25, fem: 88 }));
def('Squat barre devant', 'squat', S(AV, eA, mAV, {}, { tib: 36, fem: 92 }));
def('Squat barre de sécurité', 'squat', S({ mf: 'T', mx: -.03, my: -.0, mz: .2, cp: [.2, -1, .1], gr: 'neu' }, [.44, -.06], [...mDOS, ['poignees', [.15, .33, .02]]]));
def('Squat gobelet', 'squat', S(GOB, e0, [['gob', 'kb']], {}, { tib: 35, fem: 94 }));
def('Squat haltères', 'squat', S({ mf: 'E', mx: .1, my: -.585, mz: .0, gr: 'neu' }, e0, HAL, {}, { tib: 30, fem: 78 }));
def('Squat ceinture', 'squat', S({ ...GOB, mx: -.06 }, [.2, .04], [['elast', 'h', [0, .06, .06]], ['boite', 0, .03, .04, .5, .05, .4, 0, 'noir']], {}, { tib: 30, fem: 86 }));
def('Squat au poids du corps|Squat iso', 'squat', S(BRAS_AV, [.36, .06], []));
def('Squat iso', 'isot', iso({ fx: .15, ou: 18, ge: 22, ...DOS, eq: eD, tib: 24, fem: 55 }, { tib: 23.4, fem: 54 }, { mat: [['barre', 0, [.315, -.092]], ['barrefixe', [1.36, -.16]]], v: P3 }));
def('Squat sur box', 'squat', S(DOS, eD, [...mDOS, ['boite', 0, .2, -.49, .42, .4, .34, 0, 'bois']], { p: [.4, .9] }, { tib: 14, fem: 84 }));
def('Squat Anderson', 'squat', sq({ fx: .15, ou: 18, ge: 22, ...DOS, eq: eD }, [{ tib: 30, fem: 82 }, HAUT], [1, 2], [1.2, .4], { v: P3, mat: [...mDOS, ['boite', -.52, .42, 0, .06, .84, .5, 0, 'noir'], ['boite', .52, .42, 0, .06, .84, .5, 0, 'noir']] }));
const SMITH = [['barre', .2, [.315, -.092]], ['elast', [-.62, 2.1, -.1], [-.62, .05, -.1]], ['elast', [.62, 2.1, -.1], [.62, .05, -.1]]];
const RAIL = z => [['boite', -.53, 1.05, z, .04, 2.1, .04, 0, 'acier'], ['boite', .53, 1.05, z, .04, 2.1, .04, 0, 'acier']];
def('Squat Smith machine', 'squat', S({ ...DOS, fz: .08 }, eD, [...mDOS, ...RAIL(-.06)], {}, { tib: 16, fem: 88 }));
for (const k in { 'Squat Smith machine': 1 }) G[k].cles.forEach(x => { x.ez = -.1; });
def('Squat au-dessus de la tête', 'squat', S({ mf: 'E', mx: .3, my: .53, mz: -.03, cp: [1, .2, -.5], gr: [0, 0, 1] }, [.5, -.02], mAV, {}, { tib: 35, fem: 90 }));
def('Squat Zercher', 'squat', S({ mf: 'T', mx: -.06, my: -.06, mz: .3, cp: [.4, -1, .1], gr: [0, 0, -1] }, [.2, .2], [['barre', .225, 'ee']], {}, { tib: 34, fem: 88 }));
def('Squat hack|Squat pendulum', 'presse', ex({ fx: .14, fz: .28, ou: 12, ly: 0, ...{ mf: 'T', mx: .02, my: .1, mz: .06, cp: [.3, -1, .2], gr: 'neu' } }, { by: .9, bz: -.02, tr: -22 }, { by: .5, bz: -.18, tr: -22 }, { v: PROFIL, mat: [['boite', 0, .9, -.33, .42, 1.3, .06, -22, 'cuir'], ['boite', 0, .02, .3, .6, .04, .4, 0, 'acier']] }));
def('Squat fendu|Fente tenue', 'fente', ex({ fz0: .32, fz1: -.5, ta1: 52, fx: .11, ou: 4, tr: 6, ...HANCHES }, { tib: -12, fem: 26 }, { tib: 6, fem: 84 }, { v: PROFIL }));
def('Fente tenue', 'fente', iso({ fz0: .32, fz1: -.5, ta1: 52, fx: .11, ou: 4, tr: 6, ...HANCHES, tib: 5, fem: 80 }, { fem: 78 }, { v: PROFIL }));
def('Squat fendu bulgare', 'fente', ex({ fz0: .3, ou0: 4, fy1: .46, fz1: -.62, fi1: 75, tr: 14, ...COTE }, { tib: 0, fem: 14 }, { tib: 12, fem: 82, tr: 20 }, { v: PROFIL, mat: [...HAL, ['boite', 0, .22, -.72, .9, .44, .3]] }));
const MAR = { tr: 5, fx: .1, ou: 4 }, FB = { by: .575, bz: .29, fz0: .65, ta1: 56, tr: 7 };
const fenteAv = (bras, mat, noms) => def(noms, 'fente', sq({ ...MAR, ...bras }, [{ by: .925, bz: -.02 }, { by: .87, bz: .12, fz0: .38, fy0: .12, ta1: 20 }, FB, { by: .86, bz: .1, fz0: .36, fy0: .12, ta1: 20 }], [.6, .9, .55, .6], [.35, 0, .35, 0], { mat, v: PROFIL }));
fenteAv(HANCHES, [], 'Fente avant'); fenteAv(DOS, mDOS, 'Fente avant barre');
def('Fente arrière', 'fente', sq({ ...MAR, ...HANCHES }, [{ by: .925, bz: -.02 }, { by: .87, bz: -.1, fz1: -.4, fy1: .12, ta1: 20 }, { by: .575, bz: -.35, fz1: -.76, fz0: -.01, ta1: 56 }, { by: .87, bz: -.1, fz1: -.38, fy1: .1, ta1: 20 }], [.6, .9, .55, .6], [.35, 0, .35, 0], { v: PROFIL }));
def('Fente glissée', 'fente', ex({ ...MAR, ...HANCHES }, { by: .92, bz: -.03 }, { by: .575, bz: -.33, fz1: -.78, ta1: 56, tr: 14 }, { v: PROFIL }));
const marche = (bras, mat, noms, ck = 'fente') => def(noms, ck, sq({ ...MAR, ...bras, bz: 0 }, [{ by: .58, fz0: .33, fz1: -.37, ta1: 56 }, { by: .88, fz0: 0, fz1: -.05, fy1: .16, ta1: 30 }, { by: .58, fz0: -.37, fz1: .33, ta0: 56 }, { by: .88, fz0: -.05, fz1: 0, fy0: .16, ta0: 30 }], [.8, .8, .8, .8], [.2, 0, .2, 0], { mat, v: PROFIL }));
marche(HANCHES, [], 'Fentes alternées marchées'); marche(COTE, HAL, 'Fente marchée haltères');
def('Fente latérale', 'fentelat', sq({ ...GOB, ou: 8 }, [{ by: .925, bz: -.02, fx: .1 }, { by: .87, bx: -.12, fx0: .4, fy0: .1, fx1: .1 }, { by: .63, bx: -.42, bz: -.22, fx0: .58, fx1: .1, tr: 32, ge0: 15 }, { by: .87, bx: -.12, fx0: .36, fy0: .1 }], [.6, .9, .6, .6], [.3, 0, .3, 0], { v: .25, mat: [] }));
def('Squat cosaque', 'fentelat', sq({ ...GOB, ou: 14, fx: .52, bz: -.1 }, [{ by: .76, bx: 0 }, { by: .5, bx: -.38, bz: -.2, tr: 30, ge0: 25 }, { by: .76, bx: 0 }, { by: .5, bx: .38, bz: -.2, tr: 30, ge1: 25 }], [1.3, 1, 1.3, 1], [.1, .3, .1, .3], { v: .25 }));
def('Glissement adducteur', 'fentelat', ex({ ...GOB, ou: 6, fx1: .1 }, { by: .92, bx: 0, fx0: .1 }, { by: .66, bx: .06, bz: -.16, fx0: .74, tr: 26 }, { v: .25, mat: [['boite', -.8, .01, 0, .9, .015, .5, 0, 'acier']] }));
def('Fente croisée', 'fente', sq({ ...HANCHES, ou: 6, tr: 6 }, [{ by: .925, bz: -.02 }, { by: .86, bz: -.08, fz1: -.35, fy1: .1, fx1: .0, ta1: 20 }, { by: .6, bz: -.28, bx: -.06, fz0: 0, fz1: -.58, fx1: -.28, ta1: 55, tr: 14 }, { by: .86, bz: -.08, fz1: -.35, fy1: .1, fx1: .0, ta1: 20 }], [.6, .9, .6, .6], [.3, 0, .3, 0], { v: .5 }));
const BOX = (h, z, w = .55, d = .42) => ['boite', 0, h / 2, z, w, h, d, 0, 'bois'];
const step = (bras, mat, h, noms) => def(noms, 'step', sq({ ...bras, ou: 4 }, [{ by: .87, bz: -.24, fz0: .08, fy0: h, fz1: -.34, tr: 20, ta1: 18 }, { by: .93 + h, bz: .08, fz0: .08, fy0: h, fz1: .06, fy1: h + .01, tr: 2 }], [1.2, 1.7], [.3, .3], { mat: [...mat, BOX(h, .13)], v: PROFIL }));
step(HANCHES, [], .3, 'Montée sur step'); step(COTE, HAL, .38, 'Montée sur box haltères');
def('Descente de step', 'step', ex({ ...HANCHES, ou: 4, fy0: .25, fz0: -.05 }, { tib: 3, fem: 4, tr: 2, fy1: .25, fz1: .1 }, { tib: 24, fem: 48, tr: 14, fy1: .03, fz1: .22, fi1: -8 }, { t: [2.4, 1.1], mat: [BOX(.25, -.1)], v: PROFIL }));
def('Squat pistol', 'squat1', ex({ ...BRAS_AV, ou: 4, fx0: .03, bx: -.04 }, { tib: 3, fem: 4, tr: 2, hf1: 28, kf1: 6 }, { tib: 38, fem: 108, tr: 34, hf1: 112, kf1: 6 }, { v: PROFIL, t: [2.2, 1.2] }));
def('Skater squat', 'squat1', ex({ ou: 4, fx0: .04, bx: -.04 }, { tib: 3, fem: 4, tr: 4, hf1: -4, kf1: 30, el: 20, az: 0, ef: 5 }, { tib: 30, fem: 86, tr: 42, hf1: 48, kf1: 96, el: 95, az: 5, ef: 5 }, { v: PROFIL }));
def('Presse à jambes', 'presse', ex({ tr: -52, ap: [.36, -.12, -.05, -.11], fx: .16, fi: -62, ou: 6, gp: [.25, 1, .3], mf: 'T', mx: .12, my: -.42, mz: .0, gr: 'neu' }, { fz: .58, fy: .62 }, { fz: .28, fy: .46 }, { v: PROFIL, mat: [['boite', 0, .58, -.47, .46, .9, .08, -52, 'cuir'], ['boite', 0, .26, -.05, .46, .08, .36], ['plateau', .62, .46]] }));
def('Presse à jambes unilatérale', 'presse', { ...G['Presse à jambes'], cles: G['Presse à jambes'].cles.map(x => ({ ...x, fi1: 0, fy1: 0, fz1: .42, gp1: [.3, 1, .5] })), mat: [...G['Presse à jambes'].mat.slice(0, 2), ['plateau', .4, .36, 0]] });
const ASS = (y = .5) => ({ tr: -8, ap: [y, 0, -.125, -.02], ou: 5 }), POIGN = { mf: 'T', mx: .07, my: -.5, mz: .03, gr: 'neu', cp: [.4, 0, -1] };
const SIEGE = (y = .5, d = 1, zf = .22) => [['boite', 0, y - .04, (zf - .2) / 2, .42, .08, zf + .2, 0, 'cuir'], ['boite', 0, (y - .08) / 2, 0, .1, y - .08, .1, 0, 'noir'], ...(d ? [['boite', 0, y + .36, -.2, .38, .62, .07, -8, 'cuir']] : [])];
def('Extension de jambe machine', 'legext', co({ ...ASS(), ...POIGN, hf: 82, hr: 0 }, { kf: 95, pf: -5 }, { kf: 4, pf: -5 }, { v: PROFIL, mat: [...SIEGE(.5), ['boudin', 9, -.32, .09]] }));
def('Extension de jambe unilatérale', 'legext', co({ ...ASS(), ...POIGN, hf: 82, kf1: 92 }, { kf0: 95, pf: -5 }, { kf0: 4, pf: -5 }, { v: -PROFIL, mat: [...SIEGE(.5), ['boudin', 9, -.32, .09, .2]] }));
G['Extension de jambe unilatérale'].mat = SIEGE(.5);
def('Extension de jambe iso', 'isot', iso({ ...ASS(), ...POIGN, hf: 82, kf: 75, pf: -5 }, { kf: 73.5 }, { v: PROFIL, mat: [...SIEGE(.5), ['boudin', 9, -.32, .09]] }));
def('Squat sissy', 'sissy', sq({ ...CROISE, fx: .1, ta: 42, ou: 3 }, [{ tib: 8, fem: 2, tr: 2 }, { tib: 62, fem: 32, tr: -32 }], [2.2, 1.2], [.4, .2], { v: PROFIL }));
def('Curl nordique inversé', 'sissy', ex({ ...CROISE, gn: 1, pf: 85 }, { fem: 0, tr: 0 }, { fem: 48, tr: -48 }, { v: PROFIL, t: [2.6, 1.3] }));
def('Chaise murale isométrique', 'isoq', iso({ fx: .13, fz: .38, ou: 4, by: .535, bz: -.02, tr: 0, ...CROISE }, { by: .531 }, { v: P3, mat: [['boite', 0, 1, -.17, 1.2, 2, .06, 0, 'noir']] }));
const ESP = { fx: .14, ou: 8, ...CROISE, tib: 0, tr: 6 }, mESP = [['elast', [-.1, .52, .85], 'g0'], ['elast', [.1, .52, .85], 'g1']];
def('Squat espagnol', 'squat', ex(ESP, { fem: 6 }, { fem: 84, tr: 12 }, { v: PROFIL, mat: mESP }));
def('Squat espagnol iso', 'isoq', iso({ ...ESP, fem: 80, tr: 12 }, { fem: 78 }, { v: PROFIL, mat: mESP }));
def('Terminal knee extension', 'legext', co({ ...HANCHES, ref: 0, fz0: 0, fz1: -.12, ou: 4, tr: 3 }, { tib: 22, fem: 18, ta0: 14 }, { tib: 2, fem: 2, ta0: 0 }, { v: PROFIL, mat: [['elast', 'g0', [-.1, .5, .95]]] }));
const PAS = (b, mat, o) => sq(b, [{ fz0: .22, fz1: -.38, ta1: 40, ta0: 0, fy0: 0, fy1: 0 }, { fz0: -.1, fz1: -.02, fy1: .1, ta0: 5, ta1: 25, fy0: 0 }, { fz0: -.38, fz1: .22, ta0: 40, ta1: 0, fy0: 0, fy1: 0 }, { fz0: -.02, fz1: -.1, fy0: .1, ta1: 5, ta0: 25, fy1: 0 }], [.45, .45, .45, .45], null, { mat, v: PROFIL, lin: 1, ...o });
def('Poussée de traîneau', 'traineau', PAS({ tr: 48, by: .8, bz: -.28, ou: 2, ge: 2, mf: 'W', mx: .22, my: .95, mz: .52, cp: [.4, -1, 0], gr: 'neu' }, [['boite', 0, .08, .78, .7, .1, .8, 0, 'noir'], ['boite', -.22, .6, .55, .04, 1.05, .04, 0, 'acier'], ['boite', .22, .6, .55, .04, 1.05, .04, 0, 'acier'], ['boite', 0, .2, .85, .4, .14, .4, 0, 'bleu']]));
G['Poussée de traîneau'].cles.forEach(x => { x.fz0 -= .42; x.fz1 -= .42; x.ta0 += 25; x.ta1 += 25; });
def('Traîneau en marche arrière', 'traineau', { ...PAS({ tr: -8, by: .76, bz: -.2, ou: 3, ge: 3, el: 70, az: 2, ef: 4, gr: 'neu' }, [['elast', 'm0', [-.15, .15, 1.25]], ['elast', 'm1', [.15, .15, 1.25]], ['boite', 0, .1, 1.5, .6, .12, .5, 0, 'noir'], ['boite', 0, .22, 1.5, .34, .12, .34, 0, 'bleu']]) });
G['Traîneau en marche arrière'].cles.reverse();

{ const f = (n, a, b) => { const g = G[n].cles; for (const x of g) delete x.eq; g[0].tr = a; g[1].tr = b; }; f('Squat Zercher', 2, 24); f('Squat ceinture', 2, 18); }
/* ---------- ischio-jambiers ---------- */
const TIR = { mf: 'E', mx: .05, my: -.59, mz: -.02, gr: 'pro' }, eT = [.385, .01], mB = [['barre', .225]];
const SDT = (o = {}, h = {}, mat = mB, x = {}) => co({ fx: .11, ou: 10, ge: 14, ...TIR, eq: eT, ...o }, { tib: 19, fem: 70, ez: .085, ...h }, { tib: 1, fem: 1, ez: -.0, mz: .07 }, { mat, v: PROFIL, p: [.5, .4], t: [1.3, 1.9], ...x });
def('Soulevé de terre', 'hinge', SDT()); def('Rack pull', 'hinge', SDT({}, { tib: 6, fem: 40, ez: .1 }, [...mB, ['boite', -.5, .2, .03, .06, .4, .4, 0, 'noir'], ['boite', .5, .2, .03, .06, .4, .4, 0, 'noir']]));
def('Soulevé de terre en déficit', 'hinge', SDT({ fy: .06 }, { tib: 23, fem: 78 }, [...mB, ['boite', 0, .03, .0, .6, .06, .42, 0, 'bois']]));
def('Soulevé de terre sumo', 'hinge', SDT({ fx: .42, ou: 38, ge: 42, mx: -.02 }, { by: .58, bz: -.16, tr: 44, tib: undefined, fem: undefined }, mB));
{ const g = G['Soulevé de terre sumo'].cles; for (const k of g) { delete k.eq; delete k.tib; delete k.fem; } O(g[0], { by: .60, bz: -.19, tr: 52, my: -.59, mz: -.01 }); O(g[1], { by: .85, bz: -.03, tr: 0, mz: .09 }); g.forEach(k => { k.fz = -.05; }); }
def('Soulevé de terre barre hexagonale', 'hinge', SDT({ mx: .11, gr: 'neu', mz: 0 }, { tib: 24, fem: 74, ez: .03 }, [['hex']])); G['Soulevé de terre barre hexagonale'].cles[1].mz = 0;
const RDL = (o, mat, bas = {}, x = {}) => ex({ fx: .1, ou: 6, ...TIR, ...o }, { tib: 1, fem: 2, tr: 1, mz: .07 }, { tib: 3, fem: 40, tr: 66, mz: -.1, ...bas }, { mat, v: PROFIL, t: [2.2, 1.2], ...x });
def('Soulevé de terre roumain', 'hinge', RDL({}, mB)); def('Soulevé de terre roumain haltères', 'hinge', RDL({ mx: 0 }, HAL));
def('Soulevé de terre jambes tendues', 'hinge', RDL({}, mB, { tib: -4, fem: 24, tr: 78, mz: -.1 }));
def('Soulevé de terre roumain pieds décalés', 'hinge', RDL({ mx: 0, fz1: -.32, ta1: 42, ref: 0 }, HAL, { ta1: 52 }));
def('Good morning', 'hinge', ex({ fx: .12, ou: 8, ...DOS }, { tib: 2, fem: 3, tr: 3 }, { tib: 1, fem: 30, tr: 66 }, { mat: mDOS, v: PROFIL, t: [2.2, 1.2] }));
const UNI = (o, mat, z = {}, x = {}) => ex({ fx0: .05, bx: -.03, ou: 3, ref: 0, mf: 'E', my: -.59, mz: 0, gr: 'neu', ...o }, { tib: 1, fem: 2, tr: 3, hf1: 2, kf1: 12, mz: .05 }, { tib: 6, fem: 20, tr: 74, hf1: -6, kf1: 8, ...z }, { mat, v: PROFIL, t: [2.2, 1.2], ...x });
def('Soulevé de terre unipodal', 'hinge1', UNI({}, HAL)); def('Soulevé de terre roumain unilatéral à la poulie', 'hinge1', UNI({ el0: 20, az0: 90 }, [['cable', [.15, .18, 1.15], ['m1'], null]], { mz1: .22 }));
G['Soulevé de terre roumain unilatéral à la poulie'].cles.forEach(x => { O(x, { mf0: 'E', bf0: 'W' }); });
def('Hip airplane', 'hinge1', sq({ fx0: .04, bx: -.03, ou0: 3, ref: 0, tib: 6, fem: 18, tr: 72, hf1: -6, kf1: 8, el: 88, az: 90, ef: 4, gr: 'neu', po: .1, te: -20 }, [{ rl: 0 }, { rl: -32 }, { rl: 0 }, { rl: 18 }], [1.6, 1.6, 1.3, 1.3], [.1, .4, .1, .4], { v: .6 }));
def('Curl nordique', 'nordic', ex({ gn: 1, pf: 85, gz: 0, el: 30, az: 20, ef: 110, gr: [0, 0, 1], po: 0 }, { fem: 0, tr: 0 }, { fem: -58, tr: 58 }, { v: PROFIL, t: [3.2, 1.4], p: [.5, .15], mat: [['boite', 0, .025, -.1, .5, .05, .7], ['boite', 0, .16, -.36, .5, .07, .09, 0, 'noir']] }));
def('Glute ham raise', 'nordic', ex({ gn: 1, pf: 60, gz: 0, sy: .62, ...CROISE }, { fem: 0, tr: 0 }, { fem: -80, tr: 82 }, { v: PROFIL, t: [2.6, 1.4], mat: [['ballon', .17, [0, .55, .06], 'cuir'], ['boite', 0, .2, .04, .12, .42, .12, 0, 'noir'], ['boite', 0, .7, -.47, .5, .6, .05, 0, 'noir']] }));
const PRONE = (y = .5) => ({ tr: 90, te: -25, ap: [y, 0, 0, .1] }), VENTRE = y => ['boite', 0, y - .04, .22, .42, .08, 1.05];
def('Curl ischio-jambiers allongé', 'legcurl', co({ ...PRONE(.55), hf: 2, mf: 'W', mx: .2, my: .42, mz: .6, cp: [1, 0, -.2], gr: 'neu' }, { kf: 6 }, { kf: 112 }, { v: PROFIL, mat: [VENTRE(.55), ['boite', 0, .24, .2, .1, .48, .6, 0, 'noir'], ['boudin', 9, -.33, -.1]] }));
def('Curl ischio-jambiers assis', 'legcurl', co({ ...ASS(), ...POIGN, hf: 80, pf: -5 }, { kf: 8 }, { kf: 108 }, { v: PROFIL, mat: [...SIEGE(.5), ['boudin', 9, -.33, -.1], ['boudin', 9, -.06, .11]] }));
const DEBA = { fx: .08, ref: 0, ou: 3, tib: 2, fem: 3, tr: 8, mf: 'W', mx: .18, my: 1.05, mz: .42, cp: [.5, -1, -.2], gr: 'neu' }, APPUI = [['boite', 0, 1.02, .44, .5, .05, .05, 0, 'acier'], ['boite', 0, .5, .46, .06, 1, .06, 0, 'noir']];
def('Curl ischio-jambiers debout', 'legcurl', co(DEBA, { hf1: 2, kf1: 6 }, { hf1: 0, kf1: 108 }, { v: PROFIL, mat: APPUI }));
def('Curl ischio-jambiers élastique', 'legcurl', co(DEBA, { hf1: 2, kf1: 12 }, { hf1: 0, kf1: 105 }, { v: PROFIL, mat: [...APPUI, ['elast', 'c1', [.08, .1, .75]]] }));
def('Ischios iso 90°/30°', 'isot', sq({ tr: -90, te: 8, ap: [0, -.1, 0, -.11], ...sol }, [{ hf: 90, kf: 90, pf: -5 }, { hf: 90, kf: 88, pf: -5 }, { hf: 40, kf: 30, pf: -5 }, { hf: 40, kf: 28, pf: -5 }], [.6, 1, .6, 1], [.4, 1.4, .4, 1.4], { v: PROFIL }));
G['Ischios iso 90°/30°'] = { c: 'isot', ...iso({ tr: -90, te: 8, ap: [0, -.1, 0, -.11], ...sol, hf: 90, kf: 90, pf: -5 }, { kf: 91.5 }, { v: PROFIL, mat: [['boite', 0, .24, .5, .6, .47, .42, 0, 'bois']] }) };
const DOSSOL = { tr: -90, ...sol, te: 8 }, hipthr = (a, y, z) => ({ tr: a, by: y, bz: z });
const PONT = (o, bas, haut, x) => co({ ...sol, mf: 'W', mx: .3, my: .05, mz: -.02, gr: [0, -1, 0], cp: [1, 0, 0], po: 0, ou: 5, fx: .11, ...o }, { tr: -90, te: 5, by: .115, bz: -.03, ...bas }, { tr: -117, te: 30, by: .33, bz: .06, ...haut }, { v: PROFIL, ...x });
def('Pont fessier', 'pont', PONT({ fz: .44 }));
def('Pont fessier unilatéral', 'pont', PONT({ fz: .44, fx0: .07, hf1: 50, kf1: 10 }, { hf1: 55 }, { hf1: 30 }));
def('Frog pump', 'pont', PONT({ fz: .36, fx: .03, ou: 60, gp: [1, .55, .1], fi: 0 }, {}, { by: .28, tr: -110 }, { v: .9 }));
def('Pont ischios jambes longues', 'pont', PONT({ fz: .76, fi: -35 }, {}, { by: .27, tr: -109, bz: .02 }, { p: [.3, 1.6] }));
def('Curl ischio-jambiers swiss ball', 'legcurl', co({ ...PONT({}).cles[0], fi: 5 }, { by: .4, tr: -122, te: 32, bz: .05, fz: .84, fy: .5 }, { by: .5, tr: -133, te: 40, bz: .1, fz: .38, fy: .5 }, { v: PROFIL, mat: [['ballon', .24, 'cc', 'bleu', [0, -.33, 0]]] }));
def('Curl ischio-jambiers glissé', 'legcurl', ex({ ...PONT({}).cles[0], fi: -25 }, { by: .32, tr: -116, te: 30, bz: .05, fz: .46, fi: 0 }, { by: .2, tr: -101, te: 15, bz: 0, fz: .82, fi: -35 }, { v: PROFIL, t: [2.6, 1.4] }));
const BANCD = ['boite', 0, .21, -.5, .9, .42, .32], HT = (o = {}, bar = 1, x = {}) => co({ fx: .15, fz: .47, ou: 12, mf: 'E', mx: .07, gr: 'pro', cp: [1, 0, -.4], ...o }, { tr: -48, by: .22, bz: -.1, te: 30, my: -.34, mz: .42 }, { tr: -88, by: .46, bz: .02, te: 38, my: .07, mz: .44 }, { v: PROFIL, mat: [BANCD, ...(bar ? [['barre', .225]] : [])], ...x });
def('Hip thrust', 'pont', HT()); def('Hip thrust iso', 'isot', iso({ ...HT().cles[1] }, { by: .455 }, { v: PROFIL, mat: [BANCD, ['barre', 0], ['boite', -.5, .3, .07, .05, .6, .05, 0, 'noir'], ['boite', .5, .3, .07, .05, .6, .05, 0, 'noir']] }));
def('Hip thrust machine', 'pont', HT({}, 0, { mat: [BANCD, ['boudin', 0, .0, .15, .62, .06]] })); def('Hip thrust unilatéral', 'pont', HT({ fx0: .08, hf1: 60, kf1: 70, mf: 'W', mx: .5, my: .46, mz: -.42, gr: [0, -1, 0] }, 0));
G['Hip thrust unilatéral'].cles.forEach((x, i) => { delete x.cp; x.cp = [.3, 1, 0]; x.my = .46; x.mz = -.44; x.hf1 = i ? 62 : 95; });
def('Tirage câble entre les jambes', 'hinge', ex({ fx: .2, ou: 14, mf: 'E', gr: 'neu', mx: -.13 }, { tib: 3, fem: 3, tr: 0, my: -.53, mz: .16 }, { tib: 6, fem: 46, tr: 64, my: -.47, mz: -.32 }, { v: PROFIL, mat: [['cable', [0, .22, -1.15], ['mm'], 'corde']] }));
const swing = (w, mat) => sq({ fx: .18, ou: 12, mf: 'E', gr: w ? 'neu' : 'pro', mx: -.13 }, [{ tib: 8, fem: 46, tr: 62, my: -.47, mz: -.3 }, { tib: 2, fem: 1, tr: -2, my: -.06, mz: .56 }], [.62, .68], [.05, .05], { v: PROFIL, mat });
def('Kettlebell swing', 'swing', swing(0, [['kb', 'm', 2]]));
const GHD = [['boite', 0, .74, -.2, .46, .1, .3, 0, 'cuir'], ['boite', 0, .34, -.2, .1, .68, .12, 0, 'noir'], ['boite', 0, .72, -.72, .46, .07, .07, 0, 'noir'], ['boite', 0, .35, -.76, .08, .7, .06, 0, 'noir']];
const LOMB = (o, x) => co({ ...CROISE, by: .9, bz: .0, ...o }, { tr: 155, hf: 68, kf: 4, fl: 8, te: 0 }, { tr: 90, hf: 3, kf: 4, te: -10 }, { v: PROFIL, mat: GHD, ...x });
def('Extension lombaire au banc', 'dosext', LOMB({})); def('Extension lombaire unipodale', 'dosext', LOMB({})); G['Extension lombaire unipodale'].cles.forEach((x, i) => { x.kf1 = 85; });
def('Reverse hyper', 'dosext', co({ tr: 90, te: -15, by: .98, bz: 0, mf: 'W', mx: .2, my: .8, mz: .5, cp: [1, .1, 0], gr: 'neu' }, { hf: 82, kf: 8 }, { hf: 2, kf: 4 }, { v: PROFIL, mat: [['boite', 0, .82, .34, .46, .1, .8], ['boite', 0, .4, .34, .1, .78, .6, 0, 'noir']] }));

/* ---------- fessiers, adducteurs, abducteurs ---------- */
const QUA = { gn: 1, fem: 0, tr: 78, te: -20, gz: -.1, pf: 85, mf: 'W', mx: .18, my: .03, mz: .36, gr: 'plat', po: 0, cp: [.4, 0, -1], fx: .1 };
def('Extension hanche en quadrupédie', 'quad', co(QUA, { hf1: 78, kf1: 90 }, { hf1: -6, kf1: 90 }, { v: PROFIL }));
def('Coup de pied d\'âne', 'quad', co(QUA, { hf1: 95, kf1: 100 }, { hf1: -8, kf1: 8 }, { v: PROFIL, t: [.7, 1.4] }));
def('Fire hydrant', 'quad', co(QUA, { hf1: 78, kf1: 90 }, { hf1: 68, ha1: 52, kf1: 90 }, { v: 2.5 }));
def('Bird dog', 'anti', co(QUA, { hf1: 78, kf1: 90 }, { hf1: -3, kf1: 4, mx0: .17, my0: .6, mz0: .98 }, { v: PROFIL, p: [.4, 1] }));
G['Bird dog'].cles.forEach((x, i) => { x.gr0 = [0, -1, 0]; x.dg = [.1, 0, 1]; });
const DB = { ...DEBA, tr: 4, mx: .18 };
def('Extension de hanche à la poulie', 'hanche', co(DB, { hf1: 18, kf1: 8 }, { hf1: -26, kf1: 8, tr: 10 }, { v: PROFIL, mat: [['cable', [.08, .12, .78], ['c1'], null], APPUI[0]] }));
def('Abduction de hanche à la poulie', 'hanche', co({ ...DB, bx: -.02 }, { hf1: 4, ha1: -8, kf1: 4 }, { hf1: 0, ha1: 36, kf1: 4 }, { v: .2, mat: [['cable', [-.9, .12, 0], ['c1'], null], ...APPUI] }));
def('Adduction à la poulie', 'hanche', co({ ...DB, bx: -.02 }, { hf1: 4, ha1: 34, kf1: 4 }, { hf1: 10, ha1: -16, kf1: 4 }, { v: .2, mat: [['cable', [1.05, .12, 0], ['c1'], null], ...APPUI] }));
def('Flexion de hanche élastique', 'hanche', co({ ref: 0, fx0: .07, ou: 3, tib: 2, fem: 2, tr: 0, ...HANCHES }, { hf1: 0, kf1: 10, pf: -5 }, { hf1: 100, kf1: 95, pf: -5 }, { v: PROFIL, mat: [['elast', 'c1', [.08, .08, -.75]]] }));
def('Abduction de hanche machine', 'hanchem', co({ ...ASS(), ...POIGN, hf: 84, kf: 88 }, { ha: -2 }, { ha: 34 }, { v: .45, mat: SIEGE(.5) })); def('Adduction machine', 'hanchem', co({ ...ASS(), ...POIGN, hf: 84, kf: 88 }, { ha: 34 }, { ha: -3 }, { v: .45, mat: SIEGE(.5) }));
def('Adducteur squeeze', 'hanchem', iso({ ...DOSSOL, ap: [0, -.25, 0, -.11], fz: .3, fx: .11, ou: 2, gp: [.45, 1, .2] }, { gp: [.38, 1, .2] }, { v: .75, mat: [['ballon', .1, 'gg']] }));
const LAT = { rl: 90, tr: 0, te: 0, by: .175, bx: 0, bz: 0, mf: 'W', mx0: .66, my0: .05, mz0: .16, cp0: [.2, 0, 1], mx1: .28, my1: .05, mz1: .3, cp1: [0, 1, .3], gr: [0, -1, 0], po: .1 };
def('Abduction couché sur le côté', 'cote', co({ ...LAT, hf0: 22, kf0: 40 }, { hf1: -2, ha1: -4, kf1: 3 }, { hf1: -6, ha1: 36, kf1: 3 }, { v: .45 }));
def('Clamshell élastique', 'cote', co({ ...LAT, hf: 45, kf: 90 }, { hr1: 0, ha1: -4 }, { hr1: 55, ha1: 30 }, { v: .45, mat: [['elast', 'g0', 'g1']] }));
const PLAT = { rl: 76, tr: 0, te: 0, by: .30, bx: 0, bz: 0, hf: 0, kf: 2, el0: 2, bf0: 'W', bv0: [0, 0, 1], ef0: 90, gr0: [0, -1, 0], po0: .6, el1: 6, az1: 90, gr1: 'neu' };
def('Planche latérale', 'gain', iso(PLAT, { by: .306 }, { v: .35 }));
def('Planche de Copenhague', 'copen', co({ ...PLAT, rl: 88, ha0: 0 }, { by: .36, rl: 78, ha1: 12, ha0: 18 }, { by: .43, rl: 88, ha1: 2, ha0: -4 }, { v: .35, p: [.4, 1], mat: [['boite', .74, .22, 0, .4, .44, .34]] }));
def('Pas latéraux avec élastique', 'pas', sq({ by: .8, bz: -.12, tr: 22, ou: 4, ...GOB }, [{ bx: -.12, fx0: .28, fx1: .05 }, { bx: 0, fx0: .28, fx1: .05 + .1, fy0: 0 }, { bx: .0, fx0: .14, fx1: .14 }, { bx: -.08, fx0: .22, fy0: .07, fx1: .1 }], [.5, .5, .5, .5], [.2, 0, .2, 0], { v: .2, mat: [['elast', 'g0', 'g1']] }));
{ const g = G['Pas latéraux avec élastique']; g.cles = [{ bx: 0, fx0: .14, fx1: .14 }, { bx: .03, fx0: .28, fy0: .07, fx1: .14 }, { bx: 0, fx0: .32, fx1: .14 }, { bx: -.03, fx0: .2, fx1: .2, fy1: .07 }].map(x => ({ by: .8, bz: -.12, tr: 22, ou: 4, ...GOB, ...x })); g.cles[3].fx0 = .22; }
def('Monster walk', 'pas', sq({ by: .8, bz: -.1, tr: 20, ou: 6, fx: .24, ...GOB }, [{ fz0: .12, fz1: -.24 }, { fz0: -.06, fz1: -.06, fy1: .08 }, { fz0: -.24, fz1: .12 }, { fz0: -.06, fz1: -.06, fy0: .08 }], [.5, .5, .5, .5], [.1, 0, .1, 0], { v: .6, mat: [['elast', 'g0', 'g1']] }));
def('Squat sumo haltère', 'squat', ex({ fx: .38, ou: 38, ge: 42, mf: 'E', mx: -.14, gr: 'neu', my: -.56 }, { by: .87, bz: -.03, tr: 2, mz: .12 }, { by: .58, bz: -.12, tr: 20, mz: .04 }, { v: .5, mat: [['gob', 'hal']] }));

/* ---------- mollets ---------- */
const MOL = (bras, mat, o = {}, x = {}) => co({ fx: .1, ou: 4, tib: 2, fem: 2, tr: 1, fy: .1, ...bras, ...o }, { ta: -14 }, { ta: 40 }, { v: PROFIL, mat: [...mat, ['boite', 0, .05, .12, .6, .1, .2, 0, 'bois']], p: [.3, .6], ...x });
def('Élévation des talons', 'mollet', MOL({ ...HANCHES }, [], { fy: 0 }, { mat: [] })); G['Élévation des talons'].cles[0].ta = 0;
def('Mollets debout machine', 'mollet', MOL({ mf: 'T', mx: .04, my: .1, mz: .12, cp: [.3, -1, .3], gr: 'neu' }, [['boite', -.16, 1.52, .0, .12, .07, .34], ['boite', .16, 1.52, .0, .12, .07, .34]]));
G['Mollets debout machine'].mat = [['boite', 0, .05, .12, .6, .1, .2, 0, 'bois'], ['barre', 0, [.33, -.1], .4], ['poignees', [.14, .33, .04]]];
def('Mollets à la barre', 'mollet', MOL(DOS, mDOS)); def('Mollets iso', 'isot', iso({ fx: .1, ou: 4, tib: 2, fem: 2, tr: 1, ...DOS, ta: 16 }, { ta: 18 }, { v: PROFIL, mat: [['barre', 0, [.315, -.092]], ['barrefixe', [1.43, -.13]]] }));
def('Mollets unipodal sur marche', 'mollet', MOL({ ...DEBA }, [], { ref: 0, hf1: 20, kf1: 70 })); G['Mollets unipodal sur marche'].mat.push(...APPUI);
const MAS = { ...ASS(.46), tr: 2, fx: .12, fz: .38, ou: 3, mf: 'E', mx: -.02, my: -.28, mz: .32, gr: [0, -1, 0], cp: [1, 0, -.4] }, mMAS = [['boite', 0, .42, 0, .42, .08, .4], ['boite', 0, .2, 0, .1, .4, .1, 0, 'noir'], ['boudin', 8, -.34, .1, .46, .05]];
def('Mollets assis', 'mollet', co({ ...MAS, fy: .08 }, { ta: -12 }, { ta: 34 }, { v: PROFIL, p: [.3, .6], mat: [...mMAS, ['boite', 0, .04, .52, .5, .08, .16, 0, 'bois']] }));
def('Soléaire iso assis', 'isot', iso({ ...MAS, ta: 12 }, { ta: 14 }, { v: PROFIL, mat: mMAS }));
def('Mollets à la presse', 'mollet', co({ ...G['Presse à jambes'].cles[0], fz: .6, fy: .63 }, { fi: -74 }, { fi: -28 }, { v: PROFIL, p: [.3, .6], mat: [...G['Presse à jambes'].mat.slice(0, 2), ['boite', 0, .74, .69, .6, .5, .05, 28, 'acier']] }));
def('Tibialis raise', 'pied', co({ fx: .09, ou: 2, by: .905, bz: -.1, tr: -1, el: 8, az: 90, gr: 'neu', po: .2, fz: .12 }, { fi: 0 }, { fi: -32 }, { v: PROFIL, mat: [['boite', 0, 1, -.27, 1.2, 2, .06, 0, 'noir']] }));
def('Éversion de cheville élastique', 'pied', co({ ...ASS(.46), ...POIGN, mx: .12, fx: .12, fz: .5, fi: 0 }, { ou1: -18 }, { ou1: 34 }, { v: .5, mat: [['boite', 0, .42, 0, .42, .08, .4], ['boite', 0, .2, 0, .1, .4, .1, 0, 'noir'], ['elast', 't0', 't1']] }));

/* ---------- pliométrie ---------- */
const DEP = { el: -42, az: 0, ef: 20, gr: 'neu', po: .4 }, VOL = { el: 150, az: 12, ef: 14, gr: 'neu', po: .2 }, LOAD = { tib: 26, fem: 64, tr: 42 }, EXT = { tib: 2, fem: 1, tr: 2 }, AMO = { tib: 26, fem: 56, tr: 34, el: 40, az: 15, ef: 25 };
const jb = { fx: .13, ou: 6, gr: 'neu', po: .3, el: 8, az: 30, ef: 15 };
const JUMP = (h, o = {}, x = {}) => sq({ ...jb, ...o }, [{ ...HAUT, tr: 0 }, { ...LOAD, ...DEP }, { ...EXT, ta: 32, ...VOL, el: 110 }, { ...EXT, ta: 45, sy: h, ...VOL }, { ...EXT, tib: 8, fem: 12, ta: 24, ...VOL, el: 110 }, AMO], [.5, .24, .26, .26, .2, .55], [.5, .02, 0, 0, 0, .3], { v: PROFIL, ...x });
def('Saut contre-mouvement', 'saut', JUMP(.38));
def('Squat jump', 'saut', { ...JUMP(.34, {}, { p: [.3, 1, 0, 0, 0, .3] }), cles: JUMP(.34, HANCHES).cles.map(x => { const y = { ...x }; for (const k of ['el', 'az', 'ef']) delete y[k]; return y; }) });
def('Jump squat barre', 'saut', { ...JUMP(.2), cles: JUMP(.2).cles.map(x => { const y = { ...x, ...DOS, po: 1, eq: eD }; for (const k of ['el', 'az', 'ef', 'tr']) delete y[k]; return y; }), mat: mDOS });
def('Saut barre hexagonale', 'saut', { ...JUMP(.2), cles: JUMP(.2).cles.map(x => { const y = { ...x, mf: 'E', mx: .11, my: -.585, mz: .02, gr: 'neu', po: 1 }; for (const k of ['el', 'az', 'ef']) delete y[k]; return y; }), mat: [['hex']] });
def('Saut genoux-poitrine', 'saut', sq(jb, [{ ...LOAD, ...DEP }, { ...EXT, ta: 32, ...VOL, el: 90 }, { by: 1.38, bz: 0, tr: 16, hf: 112, kf: 110, el: 70, az: 10, ef: 50 }, { ...EXT, ta: 30, el: 70, az: 20, ef: 30 }], [.24, .28, .28, .25], [.1, 0, .03, 0], { v: PROFIL }));
{ const g = G['Saut genoux-poitrine']; const J = (y, r) => ({ ...jb, by: y, bz: -.02, ...r }); g.cles = [J(.72, { bz: -.24, tr: 40, ...DEP }), J(.99, { ta: 34, tr: 4, el: 90, az: 10 }), J(1.36, { tr: 14, fy: .78, fz: .22, el: 62, ef: 40 }), J(.97, { ta: 30, tr: 4, el: 60 })]; }
const BXZ = .55;
def('Saut sur box', 'saut', sq({ ...jb, fix: 0 }, [{ by: .92 }, { by: .72, bz: -.24, tr: 42, ...DEP }, { by: 1.0, bz: .05, ta: 36, tr: 8, ...VOL, el: 115 }, { by: 1.34, bz: .4, fy: .62, fz: .46, tr: 20, el: 95, az: 10 }, { by: 1.16, bz: .38, fy: .45, fz: .52, tr: 36, el: 50, az: 10 }, { by: 1.38, bz: .5, fy: .45, fz: .52 }], [.5, .24, .28, .22, .5, 1.1], [.4, .02, 0, 0, .25, .5], { v: PROFIL, mat: [BOX(.45, .62, .7, .55)] }));
def('Saut en longueur', 'saut', sq(jb, [{ by: .92, bz: -.62, fz: -.65 }, { by: .7, bz: -.82, fz: -.65, tr: 48, ...DEP }, { by: .92, bz: -.34, fz: -.65, ta: 52, tr: 30, ...VOL, el: 120 }, { by: 1.05, bz: .1, fz: .22, fy: .32, tr: 28, el: 120 }, { by: .66, bz: .38, fz: .58, tr: 42, el: 60, az: 10 }, { by: .92, bz: .62, fz: .58 }], [.5, .24, .26, .24, .5, .9], [.4, .02, 0, 0, .3, .4], { v: PROFIL }));
def('Drop jump', 'rebond', sq(jb, [{ by: 1.27, bz: -.47, fy: .35, fz: -.5 }, { by: 1.24, bz: -.25, fy: .35, fy1: .37, fz0: -.5, fz1: -.15, el: 30 }, { by: .97, bz: .02, fz: 0, ta: 30, el: 20, tr: 4 }, { by: .84, bz: -.03, fz: 0, tr: 18, ta: 8, ...DEP }, { by: .99, bz: .02, fz: 0, ta: 36, tr: 2, el: 110 }, { by: 1.4, bz: .02, fz: 0, fy: .42, ta: 42, el: 155 }, { by: .97, bz: .02, fz: 0, ta: 26, el: 90 }, { by: .78, bz: -.14, fz: 0, tr: 30, el: 40 }], [.5, .32, .12, .12, .28, .28, .25, 1], [.6, 0, 0, 0, 0, 0, 0, .3], { v: PROFIL, mat: [BOX(.35, -.52, .6, .36)] }));
def('Pogos', 'rebond', sq({ ...HANCHES, fx: .08, ou: 3, by: .93, ef: 20 }, [{ tib: 9, fem: 9, ta: 12 }, { tib: 2, fem: 2, ta: 34, sy: .16 }], [.24, .24], null, { v: PROFIL }));
def('Saut à la corde', 'rebond', sq({ fx: .07, ou: 3, el: 14, az: 80, ef: 42, bv: [.75, 0, .7], gr: [0, 0, 1] }, [{ tib: 8, fem: 8, ta: 14 }, { tib: 3, fem: 3, ta: 34, sy: .1 }], [.3, .3], null, { v: .5, mat: [['corde']] }));
def('Sauts de haies', 'rebond', sq({ ...jb, bz: 0 }, [{ by: .86, tr: 14, ta: 10, ...DEP, fz: -.05 }, { by: .99, ta: 36, tr: 4, el: 90, fz: -.1 }, { by: 1.36, tr: 16, fy: .74, fz: .16, el: 70, ef: 40 }, { by: .97, ta: 26, tr: 4, el: 30, fz: .02 }], [.14, .26, .26, .14], null, { v: PROFIL, mat: [['boite', 0, .4, .0, .9, .03, .03, 0, 'jaune'], ['boite', -.45, .2, 0, .03, .4, .03, 0, 'noir'], ['boite', .45, .2, 0, .03, .4, .03, 0, 'noir']] }));
{ const g = G['Sauts de haies'], z = [-.48, -.34, .0, .42]; g.cles.forEach((x, i) => { x.bz = z[i]; x.fz = [-.5, -.44, .14, .44][i]; }); g.cles.push({ ...g.cles[3], by: .84, bz: .44, tr: 22, ta: 4, fz: .46, el: 10 }, { ...g.cles[0], by: .92, bz: -.5, tr: 2, fz: -.5, el: 10, ta: 0 }); g.t = [.14, .26, .26, .14, .01, .3]; g.p = [0, 0, 0, 0, .5, .3]; }
const U = { fx0: .05, ou: 3, ...jb, hf1: 20, kf1: 70 };
def('Saut unipodal', 'bond1', sq(U, [{ bx: -.04, by: .76, bz: -.17, tr: 32, ...DEP }, { bx: -.04, by: .98, ta0: 34, tr: 6, el: 110, hf1: 70, kf1: 80 }, { bx: -.04, by: 1.25, fy0: .3, ta0: 30, tr: 4, el: 130, hf1: 70, kf1: 80 }, { bx: -.04, by: .96, ta0: 24, tr: 8, el: 70 }, { bx: -.04, by: .76, bz: -.15, tr: 30, el: 40 }], [.26, .26, .26, .2, .7], [.2, 0, 0, 0, .6], { v: PROFIL }));
def('Triple saut unipodal', 'bond1', sq({ ...U, bx: -.04 }, [0, 1, 2].flatMap(i => { const z = -.9 + i * .6; return [{ by: .78, bz: z - .08, fz0: z, tr: 26, ...DEP, hf1: 0 }, { by: .97, bz: z + .16, fz0: z, ta0: 44, tr: 14, el: 90, hf1: 70 }, { by: 1.1, bz: z + .36, fz0: z + .38, fy0: .24, tr: 12, el: 80, hf1: 40 }]; }).concat([{ by: .74, bz: .78, fz0: .9, tr: 32, el: 45 }]), [.2, .2, .2, .2, .2, .2, .2, .2, .22, .6], [.3, 0, 0, 0, 0, 0, 0, 0, 0, .9], { v: PROFIL }));
const LATB = (o = {}) => sq({ ...jb, tr: 24, ou: 4 }, [{ by: .76, bx: -.5, bz: -.16, fx0: .52, fx1: .18, fy1: .22, fz1: -.38, fi1: 50, el0: 30, el1: 40 }, { by: .95, bx: -.2, bz: -.02, fx0: .52, ta0: 28, fx1: -.1, fy1: .2, fz1: -.1, tr: 14, el: 50, az: 50 }, { by: 1.0, bx: .2, fx1: .36, fy1: .14, fx0: .1, fy0: .24, fz0: -.2, tr: 14, el: 50, az: 50 }, { by: .76, bx: .5, bz: -.16, fx1: .52, fx0: .18, fy0: .22, fz0: -.38, fi0: 50, el1: 30, el0: 40 }, { by: .95, bx: .2, bz: -.02, fx1: .52, ta1: 28, fx0: -.1, fy0: .2, fz0: -.1, tr: 14, el: 50, az: 50 }, { by: 1.0, bx: -.2, fx0: .36, fy0: .14, fx1: .1, fy1: .24, fz1: -.2, tr: 14, el: 50, az: 50 }], [.28, .26, .24, .28, .26, .24], [.5, 0, 0, .5, 0, 0], { v: .15, ...o });
{ const g = LATB(); g.cles.forEach(x => { for (const s of [0, 1]) { const w = 'fx' + s; if (x['fi' + s]) { delete x['fi' + s]; x['ta' + s] = 50; } } }); g.cles[0].fx1 = -.2; g.cles[3].fx0 = -.2; g.cles[1].fx1 = .1; g.cles[4].fx0 = .1; g.cles[2].fx0 = .0; g.cles[5].fx1 = .0; def('Bond latéral|Saut de patineur', 'bond1', g); }
def('Foulées bondissantes', 'bond1', sq({ ...jb, tr: 10 }, [{ by: .86, fz0: .12, fz1: -.45, fy1: .28, ta1: 60, el0: -30, el1: 35, ef: 80 }, { by: .97, bz: .1, fz0: -.32, ta0: 52, fz1: .34, fy1: .46, el0: 35, el1: -30, ef: 80 }, { by: 1.14, fz0: -.5, fy0: .4, ta0: 60, fz1: .42, fy1: .34, el0: 38, el1: -35, ef: 80 }, { by: .86, fz1: .12, fz0: -.45, fy0: .28, ta0: 60, el1: -30, el0: 35, ef: 80 }, { by: .97, bz: .1, fz1: -.32, ta1: 52, fz0: .34, fy0: .46, el1: 35, el0: -30, ef: 80 }, { by: 1.14, fz1: -.5, fy1: .4, ta1: 60, fz0: .42, fy0: .34, el1: 38, el0: -35, ef: 80 }], [.24, .24, .3, .24, .24, .3], null, { v: PROFIL }));
def('Fente sautée', 'saut', sq({ ...jb, tr: 8, bz: 0, ef: 70 }, [{ by: .62, fz0: .3, fz1: -.42, ta1: 54, el0: -30, el1: 40 }, { by: 1.0, fz0: .16, fz1: -.28, ta: 40, el: 25 }, { by: 1.12, fz0: -.1, fz1: .05, fy: .22, ta: 30, el: 30 }, { by: .96, fz0: -.3, fz1: .22, fy: .05, ta0: 45, el: 20 }, { by: .62, fz1: .3, fz0: -.42, ta0: 54, el1: -30, el0: 40 }, { by: 1.0, fz1: .16, fz0: -.28, ta: 40, el: 25 }, { by: 1.12, fz1: -.1, fz0: .05, fy: .22, ta: 30, el: 30 }, { by: .96, fz1: -.3, fz0: .22, fy: .05, ta1: 45, el: 20 }], [.28, .2, .2, .28, .28, .2, .2, .28], [.25, 0, 0, 0, .25, 0, 0, 0], { v: PROFIL }));

/* ---------- poussées horizontales ---------- */
const COU = (y = .42) => ({ tr: -90, te: 0, ap: [y, 0, 0, -.115], fx: .27, fz: .36, ou: 14, gp: [.25, 1, .45], mf: 'E' }), BANC = ['banc', -.85, .12, .42, 0, .0];
const DC = { cp: [1, -.5, .5], gr: 'pro' };
const benchG = (mx, x = {}, b = COU(), mat = [BANC, ['barre', .225]], bas = {}) => ex({ ...b, ...DC, mx }, { my: .57, mz: .02 }, { my: .155, mz: .11, ...bas }, { v: P3 + .25, mat, ...x });
def('Développé couché', 'bench', benchG(.24)); def('Développé couché avec pause', 'bench', benchG(.24, { p: [.4, 1.7] })); def('Développé prise serrée', 'bench', { ...benchG(.03), cles: benchG(.03).cles.map(x => ({ ...x, cp: [.35, -.5, .8] })) });
def('Développé Smith machine', 'bench', benchG(.24, {}, COU(), [BANC, ['barre', .225], ...RAIL(-.3)], { mz: .07 }));
def('Développé couché iso', 'isot', iso({ ...COU(), ...DC, mx: .24, my: .34, mz: .06 }, { my: .343 }, { v: P3 + .25, mat: [BANC, ['barre', 0], ['boite', -.52, .5, -.32, .05, 1, .05, 0, 'noir'], ['boite', .52, .5, -.32, .05, 1, .05, 0, 'noir']] }));
const INC = (a = 32, y = .47) => ({ ...COU(), tr: -90 + a, ap: [y, -.06, -.03, -.115] }), BINC = (a = 32) => ['banc', -.85, .2, .42, a, -.02];
const incG = (mx, mat, o = {}, a = 32) => ex({ ...INC(a), ...DC, mx, ...o }, { my: .575, mz: .03 }, { my: .1, mz: .16 }, { v: P3 + .25, mat: [BINC(a), ...mat] });
def('Développé incliné barre', 'bench', incG(.23, [['barre', .225]]));
def('Développé incliné haltères', 'bench', { ...incG(.1, HAL), cles: [{ ...INC(), ...DC, mx: .03, my: .58, mz: .03 }, { ...INC(), ...DC, mx: .2, my: .08, mz: .13 }] });
def('Développé décliné', 'bench', ex({ tr: -108, te: 15, by: .62, bz: .1, fx: .14, fy: .34, fz: .66, fi: 20, gp: [.1, 1, .3], mf: 'E', ...DC, mx: .24 }, { my: .57, mz: .04 }, { my: .14, mz: .14 }, { v: P3 + .25, mat: [['banc', -.85, .14, .53, -18, .12], ['barre', .225], ['boite', 0, .36, .56, .4, .08, .08, 0, 'noir']] }));
const dbB = (h, b, x = {}) => ({ ...ex({ ...COU(), ...DC }, h, b, { v: P3 + .25, mat: [BANC, ...HAL], ...x }) });
def('Développé couché haltères', 'bench', dbB({ mx: .03, my: .585, mz: .02 }, { mx: .2, my: .1, mz: .09 }));
def('Développé couché prise neutre haltères', 'bench', dbB({ mx: 0, my: .585, mz: .02, gr: 'neu', cp: [.3, -.5, 1] }, { mx: .07, my: .1, mz: .14, gr: 'neu', cp: [.3, -.5, 1] }));
def('Développé couché unilatéral', 'bench', dbB({ mx: .03, my: .585, mz: .02 }, { mx0: .2, my0: .1, mz0: .09 }, { mat: [BANC, ['hal', 0]] }));
{ const g = G['Développé couché unilatéral']; g.cles.forEach(x => O(x, { mx1: -.1, my1: .1, mz1: .32, gr1: [0, -1, 0], cp1: [1, 0, .2] })); O(g.cles[0], { mx0: .03, my0: .585, mz0: .02 }); }
def('Développé au sol', 'bench', ex({ ...COU(0), ap: [0, 0, 0, -.115], fx: .16, fz: .42, ...DC, mx: .18 }, { my: .58, mz: .02 }, { my: .2, mz: .1, mx: .22 }, { v: P3 + .25, mat: [['barre', .225]] }));
const fly = (b, mat) => ex({ ...b, gr: 'neu', bf: 'T', bv: [-.6, 0, 1] }, { el: 88, az: 4, ef: 12 }, { el: 86, az: 92, ef: 28 }, { v: .9, mat });
def('Écarté couché haltères', 'fly', fly(COU(), [BANC, ...HAL])); def('Écarté incliné haltères', 'fly', fly(INC(), [BINC(), ...HAL]));
const SEA = { ...ASS(.46), fx: .15, fz: .4, ou: 8, gp: [.2, 1, .8] };
def('Développé machine assis', 'bench', ex({ ...SEA, mf: 'T', gr: [0, -1, .2], cp: [1, -.5, -.2] }, { mx: .05, my: -.06, mz: .57 }, { mx: .14, my: -.1, mz: .17 }, { v: 1, mat: [...SIEGE(.46, 1, .18), ['elast', 'm0', 'm1']] })); G['Développé machine assis'].mat.pop(); G['Développé machine assis'].mat.push(['barre', 0, null, .42]);
def('Pec deck', 'fly', ex({ ...SEA, el: 88, ef: 18, gr: 'neu', bv: [-.6, 0, 1] }, { az: 6 }, { az: 84 }, { v: .5, mat: [...SIEGE(.46, 1, .18), ['elast', 'm0', [-.0, 1.9, -.25]], ['elast', 'm1', [0, 1.9, -.25]]] })); G['Pec deck'].mat = SIEGE(.46, 1, .18);
const SPLIT = { fz0: .24, fz1: -.3, ta1: 22, fx: .11, ou: 5, by: .88, bz: -.05, tr: 10 };
def('Écarté à la poulie vis-à-vis', 'fly', co({ ...SPLIT, gr: 'neu', bv: [-.6, 0, 1] }, { el: 82, az: 82, ef: 26 }, { el: 72, az: 0, ef: 14 }, { v: .35, mat: [['cable', [-1.15, 1.5, -.25], ['m0'], null], ['cable', [1.15, 1.5, -.25], ['m1'], null]] }));
def('Poussée debout à la poulie', 'bench', co({ ...SPLIT, mf: 'T', gr: [0, -1, .2], cp: [.8, -.7, -.2] }, { mx: .1, my: -.1, mz: .14 }, { mx: -.03, my: -.02, mz: .58 }, { v: 1, mat: [['cable', [-.25, 1.3, -1.0], ['m0'], null], ['cable', [.25, 1.3, -1.0], ['m1'], null]] }));
const POM = { te: -14, fx: .07, ou: 0, fz: -1.07, ta: 72, mf: 'W', mx: .28, my: .03, mz: .27, gr: 'plat', po: 0, cp: [.9, .5, -.8] }, ph = { pl: 24.5 }, pb = { pl: 9 };
def('Pompes', 'pompe', ex(POM, ph, pb, { v: PROFIL - .2 })); def('Pompes lestées', 'pompe', ex(POM, ph, pb, { v: PROFIL - .2, mat: [['ballon', .001, [0, 0, 0]]] })); G['Pompes lestées'].disque = 1; G['Pompes lestées'].mat = [['dos']];
def('Pompes prise serrée', 'pompe', ex({ ...POM, mx: .12, cp: [.2, .6, -1], mz: .24 }, ph, { pl: 10.5 }, { v: PROFIL - .2 }));
def('Pompes pieds surélevés', 'pompe', ex({ ...POM, fy: .42, cr: 0 }, { pl: 7 }, { pl: -9.5 }, { v: PROFIL - .2, mat: [['boite', 0, .21, -1.02, .9, .42, .32]] }));
def('Pompes pliométriques', 'pompe', sq(POM, [{ pl: 24 }, { pl: 9 }, { pl: 26 }, { pl: 31, my: .17 }, { pl: 24 }], [.7, .28, .2, .2, .2], [.2, 0, 0, 0, 0], { v: PROFIL - .2 }));
def('Pompes scapulaires', 'scap', co(POM, { pl: 22.5, av: -.03 }, { pl: 26, av: .035 }, { v: PROFIL - .2, t: [1, 1.2] }));
def('Pompes piquées', 'press', ex({ ...POM, mx: .26, mz: .1 }, { tr: 128, by: .82, bz: -.42, fz: -.78, ta: 45, te: 0 }, { tr: 138, by: .72, bz: -.38, fz: -.78, ta: 50, te: 10 }, { v: PROFIL }));
def('Pompes en appui renversé', 'press', ex({ tr: 180, te: 0, hf: 0, kf: 2, pf: 20, mf: 'W', mx: .28, my: .03, gr: 'plat', po: 0, cp: [.8, .3, 1], mz: -.12, dg: [.1, 0, -1] }, { by: 1.04, bz: -.13 }, { by: .72, bz: -.16 }, { v: PROFIL, mat: [['boite', 0, 1, .08, 1.2, 2, .05, 0, 'noir']] }));
G['Pompes en appui renversé'].cles.forEach((x, i) => { x.mz = -.14; x.bz = -.12; x.dg = [.1, 0, 1]; }); G['Pompes en appui renversé'].mat = [['boite', 0, 1.1, -.33, 1.2, 2.2, .05, 0, 'noir']];
const DIP = (o, mat) => ex({ hf: 8, kf: 72, mf: 'W', mx: .27, my: 1.05, mz: .0, gr: 'neu', cp: [.35, .3, -1], ...o }, { by: 1.25, bz: -.02, tr: 8 }, { by: .99, bz: -.07, tr: 26 }, { v: PROFIL - .3, mat: [['paralleles', 1.05, .27, 0], ...mat] });
def('Dips', 'dips', DIP({}, [])); def('Dips lestés', 'dips', DIP({}, [['lest']]));
def('Dips sur banc', 'dips', ex({ fx: .1, fz: .78, fi: -22, mf: 'W', mx: .24, my: .47, mz: -.06, gr: 'plat', po: .2, cp: [.2, .2, -1], dg: [0, -.2, 1] }, { by: .6, bz: .1, tr: 0 }, { by: .35, bz: .13, tr: 2 }, { v: PROFIL, mat: [['boite', 0, .21, -.1, .9, .42, .3]] }));
def('Pull-over haltère', 'fly', ex({ ...COU(), mf: 'E', mx: -.12, gr: [-.3, 1, 0], cp: [.8, 0, -.4] }, { my: .55, mz: .04 }, { my: .1, mz: -.52 }, { v: PROFIL, mat: [BANC, ['gob', 'hal']] }));
def('Landmine press', 'press', co({ ...SPLIT, mf: 'T' }, { mx1: -.02, my1: -.02, mz1: .2 }, { mx1: -.08, my1: .3, mz1: .48 }, { v: 1, mat: [['levier', 'un']] })); G['Landmine press'].cles.forEach(x => O(x, { gr1: [-.3, 0, 1], cp1: [.3, -1, 0], ...Object.fromEntries(Object.entries(HANCHES).map(([k, v]) => [k + '0', v])) }));

/* ---------- poussées verticales et épaules ---------- */
const DEBO = { fx: .13, ou: 8, tib: 1, fem: 1, tr: -2, te: 0 }, PR = { cp: [.5, -1, .25], gr: [0, 0, 1] };
const OH = (b, a, z, mat, x = {}) => co({ ...DEBO, mf: 'E', ...PR, ...b }, a, z, { v: P3, mat, ...x });
def('Développé militaire', 'press', OH({}, { mx: .07, my: .02, mz: .15 }, { mx: .09, my: .59, mz: .0 }, mB));
const DOSS = ['banc', -.75, .2, .46, 82, -.16], SE = { ...SEA, tib: undefined, fem: undefined, tr: -6 };
const SEAT = b => { const x = { ...DEBO, ...b, ...SEA, tr: -6 }; delete x.tib; delete x.fem; return x; };
const OHS = (a, z, mat, b = {}, x = {}) => co(SEAT({ mf: 'E', ...PR, ...b }), a, z, { v: P3, mat: [...SIEGE(.46, 1, .18), ...mat], ...x });
def('Développé militaire assis', 'press', OHS({ mx: .07, my: .02, mz: .16 }, { mx: .09, my: .59, mz: .0 }, mB));
def('Développé épaules assis haltères|Développé épaules machine', 'press', OHS({ mx: .13, my: .09, mz: .05 }, { mx: 0, my: .6, mz: .0 }, HAL));
def('Développé épaules machine', 'press', OHS({ mx: .12, my: .07, mz: .08 }, { mx: .08, my: .58, mz: .03 }, [['barre', 0, null, .5]]));
def('Développé Arnold', 'press', sq(SEAT({ mf: 'E', cp: [.3, -1, .6] }), [{ mx: -.05, my: .02, mz: .2, gr: [0, 0, -1] }, { mx: .1, my: .16, mz: .14, gr: [-1, 0, 0], cp: [.8, -1, .3] }, { mx: 0, my: .6, mz: 0, gr: [0, 0, 1], cp: [.6, -1, .2] }, { mx: .1, my: .16, mz: .14, gr: [-1, 0, 0], cp: [.8, -1, .3] }], [.6, .6, .9, .9], [.4, 0, .4, 0], { v: .5, mat: [...SIEGE(.46, 1, .18), ...HAL] }));
def('Push press', 'press', sq({ ...DEBO, mf: 'E', ...PR }, [{ mx: .07, my: .02, mz: .15, tib: 1, fem: 1 }, { mx: .07, my: .02, mz: .15, tib: 16, fem: 24, tr: 2 }, { mx: .07, my: .1, mz: .14, ta: 18, tr: -2 }, { mx: .09, my: .59, mz: 0 }], [.5, .22, .35, 1.3], [.4, .02, 0, .5], { v: P3, mat: mB }));
const MONO = { ...Object.fromEntries(Object.entries({ el: 30, az: 85, ef: 10, gr: 'neu', po: .2 }).map(([k, v]) => [k + '0', v])) };
def('Développé épaule unilatéral kettlebell', 'press', OH(MONO, { mx1: .03, my1: .02, mz1: .12 }, { mx1: 0, my1: .59, mz1: 0 }, [['kb', 1, 1]], { v: .5 }));
def('Bottom-up press', 'press', OH(MONO, { mx1: .06, my1: .03, mz1: .18 }, { mx1: 0, my1: .59, mz1: .02 }, [['kb', 1, -1]], { v: .5, t: [1.8, 2.2] }));
const LATR = (a, z, mat, x = {}, b = {}) => co({ ...DEBO, tr: 3, gr: [0, -1, 0], ef: 12, bv: [0, 0, 1], ...b }, a, z, { v: .45, mat, ...x });
def('Élévation latérale haltères', 'lat', LATR({ el: 10, az: 88 }, { el: 88, az: 86 }, HAL, {}, { gr: 'neu' })); G['Élévation latérale haltères'].cles.forEach((x, i) => { x.gr = i ? [0, -1, 0] : [-1, -.15, 0]; });
def('Élévation latérale à la poulie', 'lat', LATR({ el: 8, az: 88 }, { el: 88, az: 86 }, [['cable', [-.95, .15, .05], ['m1'], null]])); { const g = G['Élévation latérale à la poulie']; g.cles.forEach((x, i) => { O(x, { el1: x.el, el0: 9, gr0: 'neu', gr1: i ? [0, -1, 0] : [-1, -.15, 0] }); }); g.cles[0].el1 = 5; }
def('Élévation latérale machine', 'lat', co({ ...SEAT({}), ef: 88, bv: [0, 0, 1], gr: 'neu', az: 90 }, { el: 12 }, { el: 86 }, { v: .45, mat: SIEGE(.46, 1, .18) }));
def('Élévation frontale haltères', 'lat', LATR({ el: 8, az: 10 }, { el: 90, az: 4 }, HAL, { v: 1 })); G['Élévation frontale haltères'].cles.forEach((x, i) => { x.gr = i ? [0, -1, 0] : [0, 0, -1]; });
def('Élévation dans le plan de la scapula', 'lat', LATR({ el: 10, az: 55 }, { el: 100, az: 55 }, HAL, {}, { gr: 'neu', ef: 6 })); G['Élévation dans le plan de la scapula'].cles.forEach(x => { x.gr = [-.5, 0, .8]; });
const PEN = { fx: .12, ou: 6, tib: 8, fem: 42, tr: 66 };
const OIS = (b, mat, x) => co({ gr: 'neu', bv: [-.5, 0, 1], ef: 18, ...b }, { az: 4, el: 84 }, { az: 92, el: 84 }, { v: .5, mat, ...x });
def('Oiseau haltères', 'oiseau', OIS({ ...PEN, el: 70 }, HAL)); G['Oiseau haltères'].cles[0].el = 66;
def('Oiseau machine', 'oiseau', OIS({ ...SEA, tr: 4 }, [...SIEGE(.46, 0, .18), ['boite', 0, .86, .27, .3, .5, .07]])); def('Oiseau à la poulie', 'oiseau', OIS(DEBO, [['cable', [-1.05, 1.35, .6], ['m1'], null], ['cable', [1.05, 1.35, .6], ['m0'], null]]));

/* ---------- tirages verticaux ---------- */
const BF = 2.12, TRA = (mx, gr, mat = [], x = {}, o = {}) => co({ hf: 6, kf: 62, mf: 'W', mx, my: BF, mz: 0, gr, cp: [1, -.6, .1], ...o }, { by: 1.165, bz: -.03, tr: 0, te: 0 }, { by: 1.61, bz: -.13, tr: -12, te: -6 }, { v: 2.5, mat: [['barrefixe', [BF, 0]], ...mat], ...x });
def('Traction pronation', 'traction', TRA(.34, [0, 0, 1])); def('Traction supination', 'traction', TRA(.2, [0, 0, -1], [], { v: .7 }, { cp: [.2, -1, .6] }));
def('Traction prise neutre', 'traction', TRA(.16, 'neu', [], { v: .7 }, { cp: [.3, -1, .6] })); G['Traction prise neutre'].mat = [['paralleles', BF, .16, 0]];
def('Traction lestée', 'traction', TRA(.34, [0, 0, 1], [['lest']])); def('Traction assistée', 'traction', TRA(.34, [0, 0, 1], [['elast', [0, BF, 0], 'g0'], ['elast', [0, BF, 0], 'g1']])); def('Traction excentrique', 'traction', { ...TRA(.34, [0, 0, 1]), t: [.9, 4.5] });
def('Traction scapulaire', 'traction', co({ hf: 2, kf: 50, mf: 'W', mx: .32, my: BF, mz: 0, gr: [0, 0, 1], cp: [1, -.4, 0], tr: 0, bz: -.03 }, { by: 1.185, hs: .03 }, { by: 1.245, hs: -.03, tr: -5 }, { v: 2.5, mat: [['barrefixe', [BF, 0]]] }));
def('Suspension à la barre', 'traction', iso({ hf: 2, kf: 50, mf: 'W', mx: .32, my: BF, mz: 0, gr: [0, 0, 1], cp: [1, -.4, 0], tr: 0, bz: -.03, by: 1.17 }, { by: 1.178 }, { v: .7, mat: [['barrefixe', [BF, 0]]] }));
def('Relevé de jambes suspendu', 'abdo', co({ mf: 'W', mx: .28, my: BF, mz: 0, gr: [0, 0, 1], cp: [1, -.4, 0], kf: 6, by: 1.17 }, { bz: -.03, hf: 0, tr: 0 }, { bz: -.06, hf: 78, tr: -12, fl: 14 }, { v: PROFIL, mat: [['barrefixe', [BF, 0]]] }));
def('Relevé de genoux suspendu', 'abdo', co({ mf: 'W', mx: .28, my: BF, mz: 0, gr: [0, 0, 1], cp: [1, -.4, 0], by: 1.17 }, { bz: -.03, hf: 0, kf: 10, tr: 0 }, { bz: -.06, hf: 92, kf: 105, tr: -14, fl: 18 }, { v: PROFIL, mat: [['barrefixe', [BF, 0]]] }));
const TV = (mx, gr, h, x = {}, o = {}) => co({ ...SEA, mf: 'E', gr, cp: [1, -.8, .0], ...o }, { mx, my: .57, mz: .18, tr: -2 }, { mx: mx * .95, my: .03, mz: .17, tr: -12 }, { v: 2.4, mat: [...SIEGE(.46, 0, .16), ['cable', [0, 2.1, .36], ['mm'], h], ['boudin', 8, -.27, .1, .46, .05]], ...x });
def('Tirage vertical poulie haute', 'tirage', TV(.2, [0, 0, 1], 'barre', { v: 2.3 })); def('Tirage vertical prise serrée', 'tirage', TV(-.1, 'neu', 'barre', { v: 1 }, { cp: [.3, -1, .3] }));
def('Tirage vertical unilatéral', 'tirage', TV(0, 'neu', null, { v: 1 }, { cp: [.5, -1, .1] })); { const g = G['Tirage vertical unilatéral']; g.cles.forEach(x => { for (const k of ['mx', 'my', 'mz']) { x[k + '1'] = x[k]; } O(x, { mx0: .02, my0: -.3, mz0: .28, gr0: [0, -1, 0], cp0: [1, 0, -.4] }); }); g.cles[1].mx1 = .07; g.mat[3] = ['cable', [.16, 2.1, .36], ['m1'], null]; }
def('Tirage poulie bras tendus', 'tirage', co({ ...DEBO, tr: 22, tib: 8, fem: 20, gr: [0, -1, 0], ef: 10, bv: [0, 0, 1], az: 6 }, { el: 128 }, { el: 22, tr: 14, gr: [0, 0, -1] }, { v: PROFIL, mat: [['cable', [0, 2, .95], ['mm'], 'barre']] }));
def('Montée de corde', 'traction', sq({ hf: 50, kf: 80, mf: 'W', bz: -.16, tr: 0, gr: 'neu', cp: [.5, -1, -.2], ha: -2 }, [{ by: 1.3, mx0: .0, my0: 1.95, mz0: .06, mx1: 0, my1: 1.6, mz1: .06 }, { by: 1.42, mx0: 0, my0: 1.72, mz0: .06, mx1: 0, my1: 2.02, mz1: .06, hf: 70, kf: 95 }, { by: 1.3, mx0: 0, my0: 1.6, mz0: .06, mx1: 0, my1: 1.95, mz1: .06 }, { by: 1.42, mx1: 0, my1: 1.72, mz1: .06, mx0: 0, my0: 2.02, mz0: .06, hf: 70, kf: 95 }], [.6, .5, .6, .5], [.1, .1, .1, .1], { v: 1, mat: [['boite', 0, 1.25, .06, .034, 2.5, .034, 0, 'jaune']] }));

/* ---------- tirages horizontaux ---------- */
const ROW = (tr, bar, mat, o = {}, x = {}) => co({ fx: .12, ou: 6, tib: 9, fem: 42, tr, te: -18, gr: 'pro', cp: [.55, .2, -1], ...o }, { ...pend(tr), mx: .07 }, { mf: 'T', mx: .07, my: bar[0], mz: bar[1] }, { v: PROFIL - .2, mat, ...x });
def('Rowing barre', 'row', ROW(50, [-.27, .15], mB)); def('Rowing Pendlay', 'row', ROW(78, [-.19, .16], mB, { tib: 12, fem: 54 }, { p: [.6, .1] }));
def('Rowing barre T', 'row', ROW(50, [-.22, .17], [['levier']], { gr: 'neu', cp: [.3, .2, -1] })); G['Rowing barre T'].cles.forEach(x => { x.mx = -.1; });
def('Rowing iso', 'isot', iso({ ...ROW(50, [-.27, .15], mB).cles[1], my: -.33, mz: .28 }, { mz: .277 }, { v: PROFIL - .2, mat: [['barre', 0], ['boite', -.54, .3, .2, .05, .6, .4, 0, 'noir'], ['boite', .54, .3, .2, .05, .6, .4, 0, 'noir']] }));
const unR = (o, x = {}) => co({ by: .8, bz: -.3, tr: 72, te: -15, ou: 4, mf: 'T', ...o }, {}, {}, { v: PROFIL - .2, ...x });
{ const appui = { mf0: 'W', mx0: .12, my0: .46, mz0: .18, gr0: 'plat', po0: 0, cp0: [.5, 0, -1], gn: 1, gn1: 0, gz: -.28, sy: .42, fem: 0, fix1: 1, fx0: .06, fx1: .26, fz1: -.42, tr: 74, te: -15, ou: 4 }, p = pend(74, .58); def('Rowing haltère unilatéral', 'row', co(appui, { mf1: 'T', mx1: .0, my1: p.my, mz1: p.mz }, { mf1: 'T', mx1: .05, my1: -.26, mz1: .04, cp1: [.15, .1, -1] }, { v: -PROFIL + .2, mat: [['boite', -.08, .21, -.02, .3, .42, 1.05], ['hal', 1]] })); G['Rowing haltère unilatéral'].cles.forEach(x => { x.mfix0 = 1; x.v = 0; }); G['Rowing haltère unilatéral'].v = PROFIL; }
{ const p = pend(52, .58), b = { ...SPLIT, tr: 52, by: .82, bz: -.16, te: -15, ...Object.fromEntries(Object.entries({ mf: 'W', mx: .14, my: .74, mz: .14, gr: 'plat', po: .2, cp: [1, .2, -.3] }).map(([k, v]) => [k + '0', v])), fz0: .2, fz1: -.42 }; def('Rowing Meadows', 'row', co(b, { mf1: 'T', mx1: .05, my1: p.my, mz1: p.mz, gr1: 'pro' }, { mf1: 'T', mx1: .14, my1: -.2, mz1: .08, gr1: 'pro', cp1: [.5, .1, -1] }, { v: PROFIL - .2, mat: [['levier', 'un']] })); }
def('Tirage horizontal poulie basse', 'row', co({ tr: 0, ap: [.36, -.1, -.125, -.02], fx: .13, fy: .22, fz: .62, fi: -12, gp: [.1, 1, .1], mf: 'E', gr: 'neu', mx: -.1, cp: [.25, -.3, -1] }, { my: -.2, mz: .54, tr: 8 }, { my: -.27, mz: .17, tr: -5 }, { v: PROFIL, mat: [['boite', 0, .32, -.1, .4, .08, .5], ['boite', 0, .14, -.1, .1, .28, .4, 0, 'noir'], ['boite', 0, .3, .74, .5, .36, .05, -12, 'acier'], ['cable', [0, .62, 1.2], ['mm'], 'barre']] }));
def('Rowing machine', 'row', co({ ...SEA, tr: 2, mf: 'T', gr: 'neu', cp: [.35, -.3, -1] }, { mx: .03, my: -.1, mz: .55 }, { mx: .06, my: -.2, mz: .1 }, { v: PROFIL, mat: [...SIEGE(.46, 0, .18), ['boite', 0, .9, .18, .22, .32, .07], ['boite', 0, .45, .3, .08, .9, .08, 0, 'noir']] })); G['Rowing machine'].cles.forEach(x => { x.cp = [.35, -.3, -1]; });
def('Face pull', 'row', co({ ...SPLIT, tr: 0, mf: 'E', gr: 'neu', cp: [1, -.05, -.3] }, { mx: -.1, my: .12, mz: .55 }, { mx: .08, my: .17, mz: .17 }, { v: .8, mat: [['cable', [0, 1.62, 1.15], ['m0', 'm1'], null]] }));
def('Rowing australien', 'row', co({ te: -4, mf: 'W', mx: .28, my: 1.0, mz: -.27, gr: [0, 0, 1], cp: [.8, -1, .3], fx: .1, fi: -38 }, { tr: -66, by: .32, bz: .10, fz: .92 }, { tr: -52, by: .58, bz: .15, fz: .92 }, { v: PROFIL - .1, mat: [['barrefixe', [1, -.27]]] }));
const SUPP = (a = 38) => ({ tr: 90 - a, te: -12, by: .76, bz: -.1, fx: .13, fz: -.62, ta: 42 }), BSUP = (a = 38) => [['boite', 0, .72, .13, .3, .07, .78, -a, 'cuir'], ['boite', 0, .3, .1, .08, .6, .08, 0, 'noir']];
def('Rowing buste appuyé', 'row', co({ ...SUPP(), gr: 'neu', cp: [.4, 0, -1], mf: 'T' }, { mx: .05, ...pend(52, .58) }, { mx: .1, my: -.22, mz: .07 }, { v: PROFIL, mat: [...BSUP(), ...HAL] }));
def('Curl araignée', 'curl', co({ ...SUPP(), cp: [.1, -.5, -.4], bf: 'W', el: 4, az: 0, bv: [0, 0, 1] }, { ef: 8 }, { ef: 128 }, { v: PROFIL, mat: [...BSUP(), ['barre', .15]] })); G['Curl araignée'].cles.forEach((x, i) => { x.gr = i ? [0, .2, -1] : [0, 0, 1]; });
def('Élévation en Y incliné', 'scap', co({ ...SUPP(), gr: 'neu', ef: 5 }, { el: 52, az: 2 }, { el: 158, az: 42 }, { v: 1, mat: [...BSUP(), ...HAL] }));
def('Rowing planche', 'row', co({ ...PRONE(.92), hf: 0, kf: 3, pf: 30, mf: 'E', gr: 'pro', cp: [.7, .8, -.4] }, { mx: .08, my: -.58, mz: -.02 }, { mx: .08, my: -.27, mz: -.18 }, { v: PROFIL, mat: [['boite', 0, .88, .1, .32, .07, 1.5], ['boite', 0, .42, -.5, .3, .84, .08, 0, 'noir'], ['boite', 0, .42, .75, .3, .84, .08, 0, 'noir'], ['barre', .18]] }));
def('Rowing unilatéral à la poulie', 'row', co({ ...SPLIT, tr: 6, ...Object.fromEntries(Object.entries(HANCHES).map(([k, v]) => [k + '0', v])) }, { mf1: 'E', mx1: -.04, my1: -.14, mz1: .56, gr1: 'neu' }, { mf1: 'E', mx1: .05, my1: -.26, mz1: .06, gr1: 'neu', cp1: [.2, -.1, -1] }, { v: PROFIL, mat: [['cable', [.12, 1.05, 1.2], ['m1'], null]] }));
def('Renegade row', 'row', sq({ ...POM, fx: .2, pl: 27, my: .1, mx: .2, mz: .2, gr: 'neu', po: 1, dg: undefined, cp: [.3, .6, -1] }, [{}, { my1: .42, mz1: .0, mx1: .22 }, {}, { my0: .42, mz0: .0, mx0: .22 }], [1, 1.3, 1, 1.3], [.2, .2, .2, .2], { v: PROFIL - .2, mat: HAL })); G['Renegade row'].cles.forEach(x => delete x.dg);
def('Tirage élastique', 'row', co({ ...DEBO, tr: -2, tib: 6, fem: 12, mf: 'E', gr: 'neu', cp: [.35, -.3, -1] }, { mx: -.06, my: -.14, mz: .55 }, { mx: .06, my: -.24, mz: .08 }, { v: PROFIL, mat: [['elast', 'm0', [0, 1.15, 1.2], 'm1']] }));
def('Band pull-apart', 'oiseau', co({ ...DEBO, el: 84, ef: 6, gr: [0, -1, 0], bv: [-.4, 0, 1] }, { az: 2 }, { az: 84 }, { v: .5, mat: [['elast', 'm0', 'm1']] }));

/* ---------- épaule : coiffe et omoplates ---------- */
const un = (b, c) => Object.fromEntries(Object.entries(b).map(([k, v]) => [k + c, v]));
const RET = (a, z, mat, v) => co({ ...DEBO, ...un({ ...COTE, po: .3 }, 0), el1: 6, az1: 90, ef1: 90, gr1: 'neu' }, { bv1: a }, { bv1: z }, { v, t: [1.5, 2], mat });
def('Rotation externe épaule', 'coiffe', RET([-.8, 0, .6], [.75, 0, .7], [['cable', [-1.0, 1.05, .25], ['m1'], null]], .35)); def('Rotation interne épaule', 'coiffe', RET([.75, 0, .7], [-.8, 0, .6], [['cable', [1.15, 1.05, .25], ['m1'], null]], .35));
def('Rotation externe à 90° d’abduction', 'coiffe', co({ ...DEBO, ...un({ ...COTE, po: .3 }, 0), el1: 88, az1: 78, ef1: 90 }, { bv1: [0, -.1, 1], gr1: [0, -1, 0] }, { bv1: [0, 1, .1], gr1: [0, 0, 1] }, { v: .5, t: [1.5, 2], mat: [['cable', [.45, 1.25, 1.15], ['m1'], null]] }));
def('Rotation externe couché haltère', 'coiffe', co({ ...LAT, hf: 30, kf: 50, mx1: undefined, el1: 4, az1: 90, ef1: 90, bf1: 'T' }, { bv1: [-.55, 0, .8], gr1: 'neu' }, { bv1: [.6, 0, .8], gr1: 'neu' }, { v: .4, t: [1.5, 2], mat: [['hal', 1]] })); G['Rotation externe couché haltère'].cles.forEach((x, i) => { x.gr1 = i ? [0, 0, -.1] : [0, -1, 0]; if (i) x.gr1 = [-.6, -.1, -.8]; });
def('Glissement scapulaire mural', 'scap', co({ ...DEBO, fz: .12, by: .9, bz: -.1, tr: 0, bv: [0, 1, 0], gr: [0, 0, 1], po: 0 }, { el: 72, az: 88, ef: 92 }, { el: 138, az: 88, ef: 46 }, { v: .4, mat: [['boite', 0, 1, -.28, 1.4, 2.2, .05, 0, 'noir']] })); G['Glissement scapulaire mural'].cles.forEach(x => { delete x.tib; delete x.fem; });
const YT = { ...PRONE(.0), ap: [0, -.1, 0, .11], te: -12, hf: 0, kf: 3, pf: 75, ef: 5, gr: 'neu', po: .3 };
def('Y-T-W en décubitus ventral', 'scap', sq(YT, [{ el: 140, az: 88, el0: 140 }, { el: 148, az: 100 }, { el: 90, az: 90 }, { el: 92, az: 104 }, { el: 62, az: 92, ef: 88, bv: [0, 1, 0] }, { el: 62, az: 106, ef: 88, bv: [0, 1, 0] }], [.8, .8, .8, .8, .8, .9], [.1, .6, .1, .6, .1, .6], { v: 1 }));
G['Y-T-W en décubitus ventral'].cles.forEach(x => { delete x.el0; if (!x.bv) x.bv = [0, 1, 0]; });
def('Iso épaule en I-Y-T', 'isot', sq({ ...YT, gr: [0, -1, 0], po: 0, bv: [0, 1, 0], ...un({ el: 8, az: 90, gr: 'neu' }, 0) }, [{ el1: 172, az1: 86 }, { el1: 172, az1: 87 }, { el1: 135, az1: 88 }, { el1: 135, az1: 89 }, { el1: 90, az1: 89 }, { el1: 90, az1: 90 }], [.5, .7, .5, .7, .5, .9], [.4, .9, .4, .9, .4, .9], { v: .9 }));

/* ---------- biceps et triceps ---------- */
const CU = (gr2, mat, o = {}, x = {}) => co({ ...DEBO, el: 6, az: 20, bv: [.05, 0, 1], ...o }, { ef: 8, gr: gr2[0] }, { ef: 132, gr: gr2[1] }, { v: 1, mat, ...x }), SUP = [[0, 0, 1], [0, .2, -1]], PRO = [[0, 0, -1], [0, .2, 1]], NEU = ['neu', 'neu'];
def('Curl biceps barre', 'curl', CU(SUP, [['barre', .18]])); def('Curl barre EZ', 'curl', CU(SUP, [['barre', .15, null, .65]])); def('Curl biceps haltères', 'curl', CU([[-1, 0, .25], [0, .2, -1]], HAL, { az: 80 })); def('Curl marteau', 'curl', CU(NEU, HAL, { az: 80 }));
def('Curl inversé', 'curl', CU(PRO, [['barre', .15, null, .65]])); def('Curl à la poulie basse', 'curl', CU(SUP, [['cable', [0, .15, .75], ['mm'], 'barre']]));
def('Curl haltères incliné', 'curl', CU(SUP, [['banc', -.85, .2, .42, 55, -.02], ...HAL], {}, {})); G['Curl haltères incliné'].cles = G['Curl haltères incliné'].cles.map(x => { const y = { ...INC(55), ...x, tr: -35, bf: 'W', el: 4, az: 90, ap: [.47, -.06, -.03, -.115], fx: .2, fz: .36 }; for (const k of ['tib', 'fem', 'mf']) delete y[k]; return y; });
def('Curl pupitre', 'curl', CU(SUP, [['barre', .15, null, .65], ...SIEGE(.46, 0, .12), ['boite', 0, .8, .32, .5, .06, .42, 42, 'cuir'], ['boite', 0, .36, .32, .08, .74, .08, 0, 'noir']])); G['Curl pupitre'].cles = G['Curl pupitre'].cles.map(x => { const y = { ...SEAT({}), ...x, tr: 12, ap: [.46, -.05, -.125, -.02], el: 58, bf: 'W', az: 0, bv: [0, 1, .8], fx: .24, fz: .32 }; delete y.tib; delete y.fem; return y; });
def('Curl concentré', 'curl', co({ ap: [.46, 0, -.125, -.02], tr: 38, te: -5, fx: .28, fz: .36, ou: 20, gp: [.6, 1, .8], ...un({ mf: 'E', mx: .07, my: -.38, mz: .2, gr: [0, -1, 0], cp: [1, 0, 0] }, 0), bf1: 'W', el1: 12, az1: -5, bv1: [-.5, 0, .8] }, { ef1: 10, gr1: [0, 0, 1] }, { ef1: 128, gr1: [0, .2, -1] }, { v: .6, mat: [['boite', 0, .42, -.05, .8, .08, .32], ['boite', 0, .19, -.05, .5, .38, .1, 0, 'noir'], ['hal', 1]] }));
const PD = (a, b, mat, o = {}) => co({ ...DEBO, tr: 14, tib: 6, fem: 12, el: 12, az: 20, bv: [0, 0, 1], ...o }, { ef: 102, gr: a }, { ef: 6, gr: b }, { v: PROFIL, mat });
def('Extension triceps poulie haute', 'tri', PD([0, -1, .1], [0, 0, -1], [['cable', [0, 2, .62], ['mm'], 'barre']])); def('Extension triceps à la corde', 'tri', PD('neu', 'neu', [['cable', [0, 2, .62], ['m0', 'm1'], null]]));
def('Barre au front', 'tri', ex({ ...COU(), bf: 'W', el: 176, az: 0, bv: [0, 0, -1], gr: 'pro' }, { ef: 5 }, { ef: 108, el: 168 }, { v: PROFIL, mat: [BANC, ['barre', .15, null, .65]] })); G['Barre au front'].cles.forEach((x, i) => { x.bf = 'W'; x.el = i ? 186 : 180; x.gr = i ? [0, 1, 0] : [0, 0, 1]; });
def('Extension triceps au-dessus de la tête', 'tri', co({ ...DEBO, mf: 'E', mx: -.13, gr: 'neu', cp: [.25, 1, .6] }, { my: .2, mz: -.17, gr: [-.5, .5, -.2] }, { my: .57, mz: .0, gr: [-.5, .5, -.2] }, { v: PROFIL, mat: [['gob', 'hal']] })); G['Extension triceps au-dessus de la tête'].cles.forEach(x => { x.gr = 'neu'; });
def('Extension triceps à la poulie au-dessus de la tête', 'tri', co({ ...SPLIT, tr: 26, mf: 'T', mx: -.1, gr: 'neu', cp: [.25, .8, .7] }, { my: .2, mz: -.16 }, { my: .5, mz: .3 }, { v: PROFIL, mat: [['cable', [0, 1.5, -1.05], ['m0', 'm1'], null]] }));
def('Kickback triceps', 'tri', co({ ...PEN, tr: 62, te: -15, bf: 'T', el: -12, az: 0, bv: [0, 0, 1], gr: 'neu' }, { ef: 96 }, { ef: 6 }, { v: PROFIL, mat: HAL }));

/* ---------- trapèzes, cou, avant-bras, portés ---------- */
def('Haussements d\'épaules barre', 'shrug', co({ ...DEBO, mf: 'E', mx: .05, mz: .09, gr: 'pro' }, { my: -.575 }, { my: -.575, hs: .065 }, { v: .6, mat: mB })); G['Haussements d\'épaules barre'].cles[1].my = -.51;
def('Haussements d’épaules haltères', 'shrug', co({ ...DEBO, mf: 'E', mx: .09, mz: .0, gr: 'neu' }, { my: -.575 }, { my: -.51, hs: .065 }, { v: .6, mat: HAL }));
def('Rowing vertical', 'shrug', co({ ...DEBO, mf: 'E', mx: -.04, gr: [0, 0, -1], cp: [1, .7, .1] }, { my: -.56, mz: .1 }, { my: -.06, mz: .15, hs: .02 }, { v: .5, mat: [['barre', .15, null, .65]] }));
def('Flexion du cou', 'cou', co({ tr: -90, ap: [0, -.2, 0, -.11], ...sol, fx: .11, fz: .3, gp: [.1, 1, .1] }, { te: 0 }, { te: 32 }, { v: PROFIL }));
def('Extension du cou harnais', 'cou', co({ ap: [.46, 0, -.125, -.02], tr: 42, fx: .16, fz: .38, gp: [.2, 1, .8], mf: 'E', mx: .0, my: -.38, mz: .2, gr: [0, -1, 0], cp: [1, 0, -.2] }, { te: 24 }, { te: -28 }, { v: PROFIL, mat: [['boite', 0, .42, -.05, .8, .08, .32], ['boite', 0, .19, -.05, .5, .38, .1, 0, 'noir'], ['harnais']] }));
def('Cou iso 4 directions', 'cou', sq(SEAT({ tr: 0, ...un({ mf: 'E', mx: .02, my: -.33, mz: .28, gr: [0, -1, 0], cp: [1, 0, -.4] }, 0) }), [{ mx1: -.14, my1: .27, mz1: .16, gr1: [0, 0, -1], cp1: [1, -.4, .5] }, { mx1: -.05, my1: .27, mz1: .04, gr1: [-1, 0, 0], cp1: [1, -.2, .3] }, { mx1: -.15, my1: .27, mz1: -.13, gr1: [0, 0, 1], cp1: [1, .2, 0] }, { mx1: -.05, my1: .27, mz1: .04, gr1: [-1, 0, 0], cp1: [1, -.2, .3] }], [.6, .6, .6, .6], [1, 1, 1, 1], { v: .5, mat: SIEGE(.46, 0, .18) })); G['Cou iso 4 directions'].cles.forEach(x => { x.tr = 0; x.po1 = .15; x.ab1 = 0; });
const POI = { ap: [.46, 0, -.125, -.02], tr: 40, te: -5, fx: .17, fz: .36, gp: [.1, 1, .8], mf: 'E', mx: .0, my: -.33, mz: .27, cp: [.2, -.6, -1] }, mPOI = [['boite', 0, .42, -.05, .8, .08, .32], ['boite', 0, .19, -.05, .5, .38, .1, 0, 'noir']];
def('Curl de poignet', 'poignet', co({ ...POI, gr: 'sup' }, { wf: -40 }, { wf: 45 }, { v: PROFIL, mat: [...mPOI, ['barre', .11, null, .55]] })); def('Extension de poignet', 'poignet', co({ ...POI, gr: 'pro' }, { wf: 40 }, { wf: -45 }, { v: PROFIL, mat: [...mPOI, ['barre', .11, null, .55]] }));
def('Pronation-supination haltère', 'poignet', sq({ ...POI, ...un({ gr: [0, -1, 0] }, 0) }, [{ gr1: [-.2, 1, 0] }, { gr1: [-1, 0, 0] }, { gr1: [-.2, -1, 0] }, { gr1: [-1, 0, 0] }], [.8, .8, .8, .8], [.3, 0, .3, 0], { v: .5, mat: [...mPOI, ['hal', 1]] }));
def('Flexion des doigts', 'poignet', co({ ...DEBO, ...un({ ...COTE, po: .3 }, 0), el1: 10, az1: 30, ef1: 85, gr1: 'neu' }, { po1: .25 }, { po1: 1.1 }, { v: .5, mat: [['pince']] }));
def('Pince disque', 'poignet', iso({ ...DEBO, el: 10, az: 92, ef: 6, gr: 'neu', po: .45 }, { el: 10.5 }, { v: .7, mat: [['disques']] }));
const MARCHE = (o, mat) => { const g = PAS({ tr: 2, by: .9, bz: -.02, ou: 4, fx: .09, ...o }, mat, { v: .8 }); g.cles.forEach((x, i) => { for (const k of ['fz0', 'fz1']) x[k] *= .72; x.by = i % 2 ? .92 : .895; }); return g; };
def('Marche du fermier', 'porter', MARCHE({ ...COTE, el: 11 }, HAL)); def('Marche valise', 'porter', MARCHE({ ...COTE, el: 11, po0: .2 }, [['hal', 1]]));

/* ---------- tronc ---------- */
const AB = { bf: 'W', el: 4, az: 0, bv: [0, 0, 1], ef: 88, gr: 'neu' };
def('Planche', 'gain', iso({ ...POM, mf: undefined, ...AB, pl: 13.5 }, { pl: 14 }, { v: PROFIL - .2 })); G['Planche'].cles.forEach(x => { for (const k of ['mx', 'my', 'mz', 'mf', 'cp']) delete x[k]; });
def('Stir the pot', 'gain', sq({ ...G['Planche'].cles[0], pl: 32 }, [{ el: 8, az: 0 }, { el: 8, az: 90 }, { el: -8, az: 0 }, { el: 8, az: -90 }], [.7, .7, .7, .7], null, { lin: 1, v: PROFIL - .2, mat: [['ballon', .25, 'ee', 'bleu', [0, -.29, .1]]] }));
def('Dead bug', 'anti', sq({ tr: -90, ap: [0, -.05, 0, -.112], te: 6, bf: 'T', ef: 5, gr: 'neu', po: .1 }, [{ hf: 90, kf: 90, el: 90, az: 3 }, { hf: 90, kf: 90, el: 90, az: 3, hf1: 12, kf1: 8, el0: 168, az0: 5 }, { hf: 90, kf: 90, el: 90, az: 3 }, { hf: 90, kf: 90, el: 90, az: 3, hf0: 12, kf0: 8, el1: 168, az1: 5 }], [1.5, 1.2, 1.5, 1.2], [.2, .3, .2, .3], { v: PROFIL - .2 }));
for (const x of G['Dead bug'].cles) for (const k of ['hf', 'kf', 'el', 'az']) for (const s of [0, 1]) x[k + s] ??= x[k];
def('Hollow hold', 'gain', iso({ tr: -90, ap: [0, -.05, 0, -.112], fl: 22, te: 18, hf: 22, kf: 4, pf: 40, el: 168, az: 5, ef: 4, gr: 'neu', po: .1 }, { hf: 24, fl: 24 }, { v: PROFIL }));
def('Crunch', 'abdo', co({ tr: -90, ap: [0, -.1, 0, -.112], fx: .12, fz: .36, gp: [.1, 1, .1], ...{ mf: 'T', mx: -.02, my: .2, mz: .07, cp: [1, .2, .4], gr: [-.5, 0, -1], po: .2 } }, { fl: 0, te: 5 }, { fl: 34, te: 14 }, { v: PROFIL }));
def('Crunch inversé', 'abdo', co({ te: 6, mf: 'W', mx: .28, my: .05, gr: [0, -1, 0], cp: [1, 0, 0], po: 0, kf: 95 }, { tr: -90, by: .112, bz: 0, hf: 85, mz: .05 }, { tr: -128, by: .25, bz: -.07, fl: 34, hf: 118, mz: .05 }, { v: PROFIL }));
def('Sit-up lesté', 'abdo', co({ ...CROISE, mx: -.1, mz: .17, fx: .13, fz: .44, gp: [.1, 1, .1] }, { tr: -90, by: .115, bz: 0, te: 5 }, { tr: -12, fl: 24, by: .135, bz: .02, te: 0 }, { v: PROFIL, mat: [['gob', 'disque']] }));
def('Russian twist', 'rot', sq({ tr: -38, fl: 14, te: 10, ap: [.0, 0, -.06, -.1], hf: 62, kf: 82, mf: 'T', mx: -.13, my: -.2, mz: .36, gr: 'neu', cp: [.8, -1, 0] }, [{ ro: 42 }, { ro: -42 }], [.9, .9], [.15, .15], { v: .6, mat: [['ballon', .13, 'mm', 'noir']] }));
def('Crunch à la poulie', 'abdo', co({ gn: 1, pf: 80, mf: 'T', mx: -.07, my: .24, mz: .17, gr: 'neu', cp: [.5, -.4, 1] }, { fem: 14, tr: 22, fl: 0, te: 0 }, { fem: 24, tr: 38, fl: 46, te: 20 }, { v: PROFIL, mat: [['cable', [0, 2, .75], ['m0', 'm1'], null]] }));
def('Pallof press', 'anti', co({ ...DEBO, fx: .17, tib: 8, fem: 14, tr: 6, mf: 'E', gr: 'neu', mx: -.15, cp: [1, -.7, 0] }, { my: -.14, mz: .16 }, { my: -.1, mz: .55 }, { v: .5, p: [.5, 1], mat: [['cable', [-1.15, 1.2, .2], ['mm'], null]] }));
def('Roulette abdominale', 'anti', ex({ gn: 1, pf: 80, gz: -.35, mf: 'W', mx: .12, my: .09, gr: [0, -1, 0], cp: [.5, 0, -1], te: -10 }, { fem: 6, tr: 70, fl: 14, mz: .22 }, { fem: -48, tr: 76, fl: 4, mz: .82 }, { v: PROFIL, mat: [['roue']] }));
def('Woodchop à la poulie', 'rot', co({ ...DEBO, fx: .22, mf: 'T', mx: -.13, gr: 'neu', cp: [.8, -.4, 0] }, { ro: 48, my: .3, mz: .44, tib: 4, fem: 6, ta1: 18 }, { ro: -48, my: -.42, mz: .38, tib: 16, fem: 32, tr: 22, ta0: 24 }, { v: .25, mat: [['cable', [1.15, 2, .1], ['mm'], null]] }));
def('Rotation landmine', 'rot', sq({ ...DEBO, fx: .2, tib: 8, fem: 14, tr: 8, mf: 'T', mx: -.14, my: .0, mz: .52, gr: [-.6, 0, 1], cp: [1, -.5, 0] }, [{ ro: 40, my: -.22, la: 0, ta1: 20 }, { ro: 0, my: .2 }, { ro: -40, my: -.22, ta0: 20 }, { ro: 0, my: .2 }], [.7, .7, .7, .7], [.1, 0, .1, 0], { v: .4, mat: [['levier']] }));
def('Mountain climbers', 'anti', sq({ ...POM, mx: .18, pl: 25 }, [{ hf1: 105, kf1: 105, pf1: 30, hf0: 0, kf0: 3, pf0: -15 }, { hf0: 105, kf0: 105, pf0: 30, hf1: 0, kf1: 3, pf1: -15 }], [.45, .45], null, { v: PROFIL - .2 }));
const BAL = ['ballon', .13, 'mm', 'noir'];
const jet = (b, k, t, p, v, vol) => ({ ...sq(b, k, t, p, { v }), mat: [BAL], vol });
def('Lancer rotatif medecine ball', 'lancer', jet({ ...DEBO, fx: .22, mf: 'T', mx: -.06, my: -.3, gr: 'neu', cp: [.8, -.5, -.2] }, [{ ro: 0, mz: .32, tib: 6, fem: 10 }, { ro: 58, mz: .36, tib: 16, fem: 30, tr: 18, bx: .08 }, { ro: -52, mz: .5, my: -.16, tib: 6, fem: 8, ta1: 26, tr: 6, bx: -.06 }, { ro: -56, mz: .5, my: -.16, tib: 6, fem: 8, ta1: 26, tr: 6, bx: -.06 }], [.7, .32, .4, .7], [.3, .1, 0, .2], .3, [2, [-1, .1, .15]]));
def('Medecine ball slam', 'lancer', jet({ ...DEBO, mf: 'E', mx: -.06, gr: 'neu', cp: [.8, -.3, .4] }, [{ my: -.3, mz: .28 }, { my: .55, mz: .02, ta: 30, tr: -4 }, { my: -.4, mz: .36, tib: 18, fem: 50, tr: 46 }, { my: -.4, mz: .36, tib: 18, fem: 52, tr: 48 }], [.6, .32, .4, .7], [.2, .1, 0, .2], PROFIL, [2, [0, -1, .15]]));
def('Passe poitrine medecine ball', 'lancer', jet({ ...DEBO, mf: 'E', mx: -.05, gr: 'neu', cp: [.9, -.6, -.2], tib: 8, fem: 14, tr: 8 }, [{ my: -.12, mz: .24 }, { my: -.12, mz: .2, tib: 12, fem: 24, tr: 12 }, { my: -.03, mz: .55, tib: 3, fem: 4, ta: 10 }, { my: -.03, mz: .55, tib: 3, fem: 4, ta: 6 }], [.5, .26, .4, .7], [.3, .1, 0, .2], PROFIL, [2, [0, .1, 1]]));
def('Lancer arrière medecine ball', 'lancer', jet({ ...DEBO, fx: .2, mf: 'E', mx: -.06, gr: 'neu', cp: [.9, -.2, .4] }, [{ my: -.5, mz: .2 }, { my: -.52, mz: -.06, tib: 20, fem: 66, tr: 52 }, { my: .54, mz: -.1, ta: 34, tr: -14 }, { my: .54, mz: -.1, ta: 30, tr: -14 }], [.7, .36, .4, .8], [.3, .1, 0, .2], PROFIL, [2, [0, .8, -1]]));
const K1 = { ...un({ bf: 'W', el: 180, az: 90, ef: 3, gr: 'neu' }, 1) };
def('Turkish get-up', 'tgu', sq({ ...K1, te: 0 }, [
  { tr: -90, by: .115, bz: 0, fx0: .28, fz0: .78, fi0: -25, fx1: .16, fz1: .4, gp: [.1, 1, .2], ...un({ mf: 'W', mx: .62, my: .05, mz: -.3, gr: 'plat', po: 0 }, 0) },
  { tr: -42, ro: 14, by: .135, bz: 0, fx0: .28, fz0: .78, fi0: -25, fx1: .16, fz1: .4, gp: [.1, 1, .2], ...un({ mf: 'W', mx: .5, my: .05, mz: -.3, gr: 'plat', po: 0 }, 0) },
  { tr: -12, by: .34, bz: .02, fx0: .26, fz0: .66, fi0: -15, fx1: .16, fz1: .4, gp: [.1, 1, .2], ...un({ mf: 'W', mx: .46, my: .05, mz: -.28, gr: 'plat', po: 0 }, 0) },
  { tr: 4, by: .52, bz: .02, fx0: .1, fz0: -.36, fy0: 0, ta0: 60, fi0: 60, fx1: .14, fz1: .36, gp: [.1, .3, 1], ...un({ mf: 'W', mx: .5, my: .6, mz: .1, gr: 'plat', po: 0 }, 0) },
  { tr: 0, by: .93, bz: 0, fx0: .12, fz0: 0, fi0: 0, fx1: .12, fz1: 0, gp: [.1, .1, 1], ...un({ mf: 'W', mx: .5, my: .8, mz: .05, gr: 'plat', po: 0 }, 0) }], [1.2, 1.1, 1.3, 1.3, 2.6], [.5, .3, .3, .3, .7], { v: .8, mat: [['kb', 1, 1]] }));

/* ---------- haltérophilie ---------- */
const FL = { tib: 19, fem: 70, tr: 58, my: -.59, mz: -.03 }, GE = { tib: 4, fem: 40, tr: 56, my: -.59, mz: -.05 }, HA = { tib: 14, fem: 22, tr: 12, my: -.58, mz: .1 }, TX = { tib: 1, fem: 1, tr: -6, ta: 32, hs: .04, my: -.53, mz: .11 };
const E_ = { dm: [0, -.1, -1], dw: 0, fx: .13, ou: 12, ge: 16, mf: 'E', mx: .06, gr: [0, 0, -1], cp: [1, .2, -.3] }, RA = { dw: 1, mx: .05, my: .08, mz: .1, cp: [.25, -1, .15], gr: [0, 1, -.1], dm: [0, -.1, -1] };
const HP = { tib: 2, fem: 3, tr: 0, ta: 28, my: -.14, mz: .15, cp: [1, .6, .1], gr: [0, -.3, -1] }, TO = { tib: 10, fem: 20, tr: 4, my: -.02, mz: .22, cp: [1, -.1, .7], gr: [0, .6, -.5] };
const CB = { tib: 34, fem: 88, tr: 24, ...RA }, CH = { tib: 20, fem: 42, tr: 10, ...RA }, CD = { ...HAUT, tr: 0, ...RA }, RESET = { ...HA, my: -.58 };
const CL = (k, t, p, x = {}) => sq(E_, k, t, p, { v: PROFIL - .15, mat: mB, ...x });
def('Épaulé', 'halt', CL([FL, GE, HA, TX, HP, TO, CB, CD, HA], [.6, .35, .2, .18, .18, .28, .9, .9, 1.1], [.6, 0, 0, 0, 0, 0, .25, .5, 0])); def('Épaulé debout', 'halt', CL([FL, GE, HA, TX, HP, TO, CH, CD, HA], [.6, .35, .2, .18, .18, .22, .6, .9, 1.1], [.6, 0, 0, 0, 0, 0, .2, .5, 0]));
def('Épaulé suspendu', 'halt', CL([{ ...CD, ...{ my: -.58, mz: .08, cp: E_.cp, gr: E_.gr, mx: .06, dw: 0 } }, GE, HA, TX, HP, TO, CB, CD], [.7, .3, .18, .18, .18, .28, .9, 1.2], [.4, .1, 0, 0, 0, 0, .25, .5]));
const JT = { dw: 0, mx: .09, my: .58, mz: 0, cp: [1, -.2, .2], gr: [0, 0, 1] }, JM = { dw: .3, mx: .07, my: .2, mz: .14, cp: [.6, -1, .6], gr: [0, .7, .6] };
const SPL = { by: .8, bz: 0, tr: 0 };
const jete = [CD, { ...CD, tib: 18, fem: 28, tr: 2 }, { ...CD, ...JM, tib: 1, fem: 1, ta: 30 }, { ...JT, tib: 20, fem: 34, tr: 4 }, { ...JT, ...HAUT, tr: 0 }];
def('Jeté', 'halt', CL(jete, [.45, .2, .24, .8, 1.3], [.4, .02, 0, .3, .6], { v: P3 })); def('Épaulé-jeté', 'halt', CL([FL, GE, HA, TX, HP, TO, CB, ...jete, CD, HA], [.6, .35, .2, .18, .18, .28, .9, .45, .2, .24, .8, .9, .7, 1], [.5, 0, 0, 0, 0, 0, .2, .4, .02, 0, .3, .6, 0, 0]));
const LA = { mx: .3 }, a_ = x => ({ ...x, ...LA, my: x.my + .075, mz: x.mz }), SHP = { tib: 2, fem: 3, tr: 0, ta: 30, mx: .3, my: -.1, mz: .17, cp: [1, .6, .1], gr: [0, -.5, -1] }, ST1 = { tib: 10, fem: 18, tr: 4, mx: .3, my: .26, mz: .24, cp: [1, -.2, .2], gr: [0, -1, .2] }, SOH = { mx: .3, my: .53, mz: -.03, cp: [1, -.1, -.2], gr: [0, 0, 1] };
const SF = { ...a_(FL), fem: 78, tib: 23, tr: 60 }, SG = a_(GE), SH_ = a_(HA), SX = a_(TX);
const SN = (k, t, p) => CL(k, t, p);
def('Arraché', 'halt', SN([SF, SG, SH_, SX, SHP, ST1, { tib: 35, fem: 92, tr: 28, ...SOH }, { ...HAUT, tr: 0, ...SOH }, ST1, SH_], [.6, .35, .2, .18, .18, .28, .9, .7, .6, 1], [.6, 0, 0, 0, 0, 0, .25, .5, 0, 0])); def('Arraché debout', 'halt', SN([SF, SG, SH_, SX, SHP, ST1, { tib: 20, fem: 42, tr: 12, ...SOH }, { ...HAUT, tr: 0, ...SOH }, ST1, SH_], [.6, .35, .2, .18, .18, .24, .6, .7, .6, 1], [.6, 0, 0, 0, 0, 0, .2, .5, 0, 0]));
def('Arraché suspendu', 'halt', SN([{ ...SH_, tib: 2, fem: 3, tr: 0 }, SG, SH_, SX, SHP, ST1, { tib: 35, fem: 92, tr: 28, ...SOH }, { ...HAUT, tr: 0, ...SOH }, ST1], [.7, .3, .18, .18, .18, .28, .9, .7, .7], [.4, .1, 0, 0, 0, 0, .25, .5, 0]));
def('Tirage d’épaulé', 'halt', CL([FL, GE, HA, TX], [.6, .35, .22, 1.2], [.6, 0, 0, .35])); def('High pull', 'halt', CL([FL, GE, HA, TX, HP], [.6, .35, .2, .2, 1.3], [.6, 0, 0, 0, .15]));
const CALE = [['boite', -.52, .26, .1, .1, .52, .5, 0, 'bois'], ['boite', .52, .26, .1, .1, .52, .5, 0, 'bois']];
def('Tirage mi-cuisse', 'halt', CL([{ ...HA, tib: 16, fem: 30, tr: 10 }, TX], [.35, 1], [.7, .25])); def('Tirage mi-cuisse iso', 'isot', iso({ ...E_, ...HA, tib: 18, fem: 32, tr: 8 }, { fem: 31, tib: 17.5 }, { v: PROFIL - .15, mat: [['barre', 0], ['boite', -.56, .9, .05, .06, 1.8, .06, 0, 'noir'], ['boite', .56, .9, .05, .06, 1.8, .06, 0, 'noir']] }));
def('Thruster', 'halt', CL([CD, CB, { ...CD, ...JM, ta: 8 }, { ...JT, ...HAUT, tr: 0 }], [1.5, .8, .4, 1], [.3, .05, 0, .4], { v: P3 }));
const KS = un({ el: 25, az: 80, ef: 8, gr: 'neu', po: .2 }, 0), kb1 = (o) => un(o, 1);
const KL = { tib: 8, fem: 46, tr: 60, ...kb1({ mf: 'E', mx: -.14, my: -.47, mz: -.28, gr: [0, 0, -1] }) }, KT = { ...HAUT, tr: 0, ta: 12, ...kb1({ mf: 'E', mx: -.06, my: -.3, mz: .3, gr: [0, -.6, -.7], cp: [1, .2, -.5] }) };
def('Épaulé kettlebell', 'halt', { ...sq({ ...KS, fx: .18, ou: 10 }, [KL, KT, { ...HAUT, tr: 0, ...kb1({ mf: 'E', mx: -.02, my: .0, mz: .14, gr: [-1, 0, 0], cp: [.4, -1, .1] }) }, KT], [.42, .36, .8, .5], [.15, 0, .6, 0], { v: .8 }), mat: [['kb', 1, 2]] });
def('Arraché kettlebell', 'halt', { ...sq({ ...KS, fx: .18, ou: 10 }, [KL, KT, { ...HAUT, tr: 0, ...kb1({ mf: 'E', mx: 0, my: .25, mz: .3, gr: [-.3, -.5, .8], cp: [1, .2, -.3] }) }, { ...HAUT, tr: 0, ...kb1({ mf: 'E', mx: 0, my: .59, mz: 0, gr: [0, 0, 1], cp: [1, 0, 0] }) }, KT], [.42, .26, .3, .9, .5], [.15, 0, 0, .6, 0], { v: .8 }), mat: [['kb', 1, 1]] });

/* machines : des poignées là où les mains se ferment */
for (const n of ['Presse à jambes', 'Presse à jambes unilatérale', 'Mollets à la presse', 'Extension de jambe machine', 'Extension de jambe unilatérale', 'Extension de jambe iso', 'Squat hack', 'Squat pendulum', 'Curl ischio-jambiers assis', 'Curl ischio-jambiers allongé', 'Reverse hyper', 'Hip thrust machine', 'Abduction de hanche machine', 'Adduction machine', 'Mollets assis', 'Soléaire iso assis', 'Éversion de cheville élastique', 'Pec deck', 'Élévation latérale machine', 'Oiseau machine', 'Rowing machine']) G[n] = { ...G[n], mat: [...G[n].mat, ['poignees']] };

/* ballon : paumes à plat de chaque côté */
for (const g of Object.values(G)) if (g.mat?.some(x => x[0] === 'ballon' && x[2] === 'mm')) g.cles = g.cles.map(k => ({ ...k, mx: -.064, po: .12 }));
G['Sit-up lesté'].cles = G['Sit-up lesté'].cles.map(k => ({ ...k, mx: -.01, po: .15, gr: 'neu' }));
/* montants verticaux */
for (const [n, mz] of [['Poussée de traîneau', .55], ['Montée de corde', null]]) G[n].cles = G[n].cles.map(k => ({ ...k, axe: [0, 1, 0], ...(mz ? { mz } : {}) }));

/* mains sur une barre : sens de la barre, pour que la paume l'entoure vraiment */
for (const g of Object.values(G)) { const m = g.mat ?? [], b = m.find(x => x[0] === 'barre' || x[0] === 'barrefixe' || x[0] === 'roue' || x[0] === 'cable' && x[3] && x[3] !== 'corde'), z = m.some(x => x[0] === 'paralleles' || x[0] === 'hex'); if ((b || z) && !g.cles.some(k => k.axe)) g.cles = g.cles.map(k => ({ ...k, axe: z ? [0, 0, 1] : [1, 0, 0], ...(b?.[0] === 'barre' && b[2] ? { axeT: 1 } : {}) })); }

export const GESTES = G, CONSIGNES = C;
export const geste = nom => G[nom] ?? G[nom.replace(/’/g, '\'')] ?? G[nom.replace(/'/g, '’')] ?? null;
