/* Exercices ajoutés au guide des 90 et au cours. Écriture courte : nom | groupes (voir MU dans donnees.js, le premier est le principal) | anglais | exécution | muscles | matériel */
const PLUS = {
'Quadriceps dominant': `
Squat barre basse|5,7,6|Low Bar Squat|Barre sur les deltoïdes postérieurs, tronc plus penché, hanches en arrière|Quadriceps, Grand fessier, Ischio-jambiers|Barre
Squat sur box|5,7,6|Box Squat|S’asseoir sur la box en contrôle, puis remonter sans élan|Quadriceps, Grand fessier|Barre
Squat avec pause|5,7|Pause Squat|Tenir 2 à 3 s en bas, gainage constant, puis remonter|Quadriceps, Grand fessier|Barre
Squat Anderson|5,7|Anderson Squat|Départ barre posée en bas sur les sécurités, remonter sans élan|Quadriceps, Grand fessier|Barre
Squat Smith machine|5,7|Smith Machine Squat|Barre guidée, pieds légèrement en avant, descente contrôlée|Quadriceps, Grand fessier|Machine
Squat haltères|5,7|Dumbbell Squat|Un haltère dans chaque main, bras le long du corps|Quadriceps, Grand fessier|Haltères
Squat ceinture|5,7|Belt Squat|Charge accrochée à la ceinture, tronc droit, dos déchargé|Quadriceps, Grand fessier|Machine
Squat barre de sécurité|5,7,1|Safety Bar Squat|Barre à poignées devant les épaules, tronc droit|Quadriceps, Grand fessier|Barre
Squat pendulum|5|Pendulum Squat|Dos calé sur la machine, grande amplitude de genou|Quadriceps|Machine
Squat espagnol|5|Spanish Squat|Élastique derrière les genoux, tibias verticaux, descendre en position assise|Quadriceps|Élastique
Squat au poids du corps|5,7|Air Squat|Pieds largeur d’épaules, descente contrôlée, talons au sol|Quadriceps, Grand fessier|Poids du corps
Presse à jambes unilatérale|5,7|Single Leg Press|Une jambe à la fois, bassin plaqué au dossier|Quadriceps, Grand fessier|Machine
Extension de jambe unilatérale|5|Single Leg Extension|Une jambe à la fois, extension complète, retour lent|Quadriceps|Machine
Fente marchée haltères|5,7|Dumbbell Walking Lunge|Grands pas enchaînés, haltères le long du corps|Quadriceps, Grand fessier|Haltères
Fente avant barre|5,7|Barbell Lunge|Barre sur les trapèzes, pas en avant, retour contrôlé|Quadriceps, Grand fessier|Barre
Montée sur box haltères|5,7|Dumbbell Step-Up|Monter sans pousser avec la jambe au sol, descente lente|Quadriceps, Grand fessier|Haltères
Terminal knee extension|5|Terminal Knee Extension|Élastique derrière le genou, verrouiller les derniers degrés d’extension|Quadriceps|Élastique
Poussée de traîneau|5,7,9|Sled Push|Corps incliné, bras tendus, pousser à petits pas puissants|Quadriceps, Grand fessier, Mollets|Autre
Traîneau en marche arrière|5|Backward Sled Drag|Reculer genoux fléchis en tirant le traîneau|Quadriceps|Autre`,
'Ischio-jambiers dominant': `
Soulevé de terre barre hexagonale|5,7,6,1|Trap Bar Deadlift|Au centre de la barre, poignées neutres, pousser dans le sol|Quadriceps, Grand fessier, Ischio-jambiers, Érecteurs|Barre
Soulevé de terre en déficit|6,7,1|Deficit Deadlift|Pieds surélevés de quelques centimètres, dos neutre|Ischio-jambiers, Grand fessier, Érecteurs|Barre
Rack pull|1,7,6|Rack Pull|Barre posée à hauteur de genou, tirer jusqu’au verrouillage|Érecteurs, Trapèzes, Grand fessier|Barre
Soulevé de terre roumain haltères|6,7|Dumbbell Romanian Deadlift|Genoux souples, haltères le long des cuisses, hanches en arrière|Ischio-jambiers, Grand fessier|Haltères
Soulevé de terre roumain pieds décalés|6,7|B-Stance Romanian Deadlift|Poids sur la jambe avant, pied arrière en simple appui|Ischio-jambiers, Grand fessier|Haltères
Soulevé de terre roumain unilatéral à la poulie|6,7|Single Leg Cable RDL|Appui sur une jambe, bassin de face, dos neutre|Ischio-jambiers, Grand fessier|Poulie
Curl ischio-jambiers allongé|6|Lying Leg Curl|Bassin plaqué au banc, flexion complète, retour lent|Ischio-jambiers|Machine
Curl ischio-jambiers swiss ball|6,7|Swiss Ball Leg Curl|Bassin haut, ramener le ballon vers les fesses|Ischio-jambiers, Grand fessier|Autre
Curl ischio-jambiers glissé|6,7|Slider Leg Curl|Sur le dos, bassin haut, glisser les talons en freinant|Ischio-jambiers, Grand fessier|Autre
Curl ischio-jambiers élastique|6|Band Leg Curl|Élastique à la cheville, flexion contrôlée|Ischio-jambiers|Élastique
Glute ham raise|6,7|Glute Ham Raise|Genoux sur le support, descendre corps aligné, remonter avec les ischios|Ischio-jambiers, Grand fessier|Machine
Extension lombaire au banc|1,7,6|Back Extension|Bassin sur le support, dos neutre, remonter jusqu’à l’alignement|Érecteurs, Grand fessier, Ischio-jambiers|Machine
Extension lombaire unipodale|6,7,1|Single Leg Back Extension|Une seule cheville calée, bassin de face|Ischio-jambiers, Grand fessier, Érecteurs|Machine
Reverse hyper|7,6,1|Reverse Hyperextension|Tronc sur le banc, lever les jambes sans cambrer|Grand fessier, Ischio-jambiers, Érecteurs|Machine
Pont ischios jambes longues|6,7|Long Lever Bridge|Talons loin du bassin, monter les hanches et tenir|Ischio-jambiers, Grand fessier|Poids du corps
Kettlebell swing|7,6,1|Kettlebell Swing|Charnière de hanche rapide, bras relâchés, gainage en haut|Grand fessier, Ischio-jambiers, Érecteurs|Kettlebell`,
'Fessiers dominant': `
Hip thrust unilatéral|7,6|Single Leg Hip Thrust|Dos sur banc, une jambe au sol, bassin de face|Grand fessier, Ischio-jambiers|Poids du corps
Hip thrust machine|7,6|Hip Thrust Machine|Extension complète de hanche, menton rentré|Grand fessier, Ischio-jambiers|Machine
Extension de hanche à la poulie|7|Cable Kickback|Sangle à la cheville, pousser en arrière sans cambrer|Grand fessier|Poulie
Abduction de hanche machine|7|Hip Abduction Machine|Ouvrir les genoux, tenir 1 s, retour lent|Moyen fessier, Petit fessier|Machine
Abduction de hanche à la poulie|7|Cable Hip Abduction|Sangle à la cheville, tronc stable|Moyen fessier|Poulie
Abduction couché sur le côté|7|Side Lying Hip Abduction|Jambe tendue, bassin empilé, lever sans rouler en arrière|Moyen fessier|Poids du corps
Clamshell élastique|7|Banded Clamshell|Sur le côté, pieds joints, ouvrir le genou du dessus|Moyen fessier, Rotateurs externes|Élastique
Fire hydrant|7|Fire Hydrant|À quatre pattes, ouvrir la hanche genou fléchi|Moyen fessier|Poids du corps
Hip airplane|7|Hip Airplane|Appui unipodal tronc penché, ouvrir et fermer le bassin|Moyen fessier, Rotateurs de hanche|Poids du corps
Frog pump|7|Frog Pump|Sur le dos, plantes de pieds jointes, monter le bassin|Grand fessier|Poids du corps`,
'Adducteurs / abducteurs': `
Adduction machine|8|Hip Adduction Machine|Serrer les genoux, tenir 1 s, retour lent|Adducteurs|Machine
Adduction à la poulie|8|Cable Hip Adduction|Sangle à la cheville, ramener la jambe devant l’appui|Adducteurs|Poulie
Adducteur squeeze|8|Adductor Squeeze|Ballon entre les genoux, serrer fort sans bouger|Adducteurs|Autre
Squat cosaque|8,5,7|Cossack Squat|Appui large, descendre sur une jambe, l’autre tendue|Adducteurs, Quadriceps, Grand fessier|Poids du corps
Squat sumo haltère|8,7,5|Sumo Dumbbell Squat|Pieds larges, haltère entre les jambes, tronc droit|Adducteurs, Grand fessier, Quadriceps|Haltères
Flexion de hanche élastique|4,5|Banded Hip Flexion|Élastique au pied, monter le genou, tronc stable|Psoas-iliaque, Droit fémoral, Gainage|Élastique`,
'Mollets / triceps sural': `
Mollets debout machine|9|Standing Calf Raise Machine|Genoux tendus, grande amplitude, pause en haut|Gastrocnémiens, Soléaire|Machine
Mollets assis|9|Seated Calf Raise|Genoux fléchis à 90°, montée complète, descente lente|Soléaire|Machine
Mollets à la presse|9|Leg Press Calf Raise|Avant-pieds en bas du plateau, genoux presque tendus|Gastrocnémiens, Soléaire|Machine
Mollets unipodal sur marche|9|Single Leg Calf Raise|Talon sous la marche, monter haut, descente lente|Gastrocnémiens, Soléaire|Poids du corps
Mollets à la barre|9|Barbell Calf Raise|Barre sur les trapèzes, avant-pieds surélevés|Gastrocnémiens, Soléaire|Barre
Tibialis raise|9|Tibialis Raise|Dos au mur, lever les avant-pieds, descente lente|Tibial antérieur|Poids du corps
Éversion de cheville élastique|9|Banded Ankle Eversion|Élastique à l’avant-pied, tourner le pied vers l’extérieur|Fibulaires|Élastique`,
'Poussée horizontale (pectoraux / triceps)': `
Développé incliné haltères|0,2,3|Incline Dumbbell Press|Banc à 30°, descente contrôlée, coudes à 45°|Grand pectoral (haut), Deltoïde antérieur, Triceps|Haltères
Développé couché avec pause|0,2,3|Paused Bench Press|Barre immobile 1 à 2 s sur la poitrine, puis pousser|Grand pectoral, Deltoïde antérieur, Triceps|Barre
Développé au sol|0,3|Floor Press|Allongé au sol, les bras touchent le sol avant de pousser|Grand pectoral, Triceps|Barre
Développé couché prise neutre haltères|0,3|Neutral Grip Dumbbell Press|Paumes face à face, coudes près du corps|Grand pectoral, Triceps|Haltères
Développé couché unilatéral|0,2,4|Single Arm Dumbbell Press|Un haltère, résister à la rotation du tronc|Grand pectoral, Deltoïde antérieur, Gainage|Haltères
Développé machine assis|0,2,3|Chest Press Machine|Dos calé, pousser sans décoller les épaules|Grand pectoral, Deltoïde antérieur, Triceps|Machine
Développé Smith machine|0,2,3|Smith Machine Bench Press|Barre guidée, descente au milieu de la poitrine|Grand pectoral, Deltoïde antérieur, Triceps|Machine
Écarté à la poulie vis-à-vis|0|Cable Crossover|Coudes souples, ramener les mains devant soi|Grand pectoral|Poulie
Écarté incliné haltères|0|Incline Dumbbell Fly|Banc à 30°, grande ouverture, coudes souples|Grand pectoral (haut)|Haltères
Pec deck|0|Pec Deck|Dos calé, rapprocher les bras, retour lent|Grand pectoral|Machine
Poussée debout à la poulie|0,2,4|Standing Cable Press|Debout en fente, pousser devant soi, tronc stable|Grand pectoral, Deltoïde antérieur, Gainage|Poulie
Pompes lestées|0,3,2|Weighted Push-Up|Disque ou gilet lesté, corps aligné|Grand pectoral, Triceps, Deltoïde antérieur|Poids du corps
Pompes pieds surélevés|0,2,3|Decline Push-Up|Pieds sur un banc, corps gainé|Grand pectoral (haut), Deltoïde antérieur, Triceps|Poids du corps
Pompes prise serrée|3,0|Close Grip Push-Up|Mains sous la poitrine, coudes près du corps|Triceps, Grand pectoral|Poids du corps
Pompes pliométriques|0,3|Plyo Push-Up|Pousser assez fort pour décoller les mains|Grand pectoral, Triceps|Poids du corps
Pull-over haltère|0,1|Dumbbell Pullover|Allongé, haltère derrière la tête, coudes souples|Grand pectoral, Grand dorsal|Haltères
Landmine press|2,0,3|Landmine Press|Pousser l’extrémité de la barre vers le haut et l’avant|Deltoïde antérieur, Grand pectoral, Triceps|Barre`,
'Poussée verticale (épaules / triceps)': `
Développé militaire assis|2,3|Seated Barbell Press|Dos calé, barre devant, pousser à la verticale|Deltoïde, Triceps|Barre
Push press|2,3,5|Push Press|Petite flexion de genoux, puis pousser la barre avec les jambes|Deltoïde, Triceps, Quadriceps|Barre
Développé épaules machine|2,3|Shoulder Press Machine|Dos calé, pousser sans hausser les épaules|Deltoïde, Triceps|Machine
Développé épaule unilatéral kettlebell|2,3,4|Kettlebell Press|Kettlebell sur l’avant-bras, pousser sans incliner le tronc|Deltoïde, Triceps, Gainage|Kettlebell
Bottom-up press|2,3|Bottoms-Up Press|Kettlebell à l’envers, poignet stable, monter lentement|Deltoïde, Coiffe (infra-épineux), Triceps|Kettlebell
Élévation latérale à la poulie|2|Cable Lateral Raise|Poulie basse, monter jusqu’à l’horizontale|Deltoïde moyen|Poulie
Élévation latérale machine|2|Lateral Raise Machine|Pousser avec les coudes, retour lent|Deltoïde moyen|Machine
Élévation dans le plan de la scapula|2|Scaption|Bras à 30° vers l’avant, pouces en haut|Deltoïde, Supra-épineux|Haltères
Oiseau haltères|2,1|Rear Delt Fly|Tronc penché, ouvrir les bras, coudes souples|Deltoïde postérieur, Rhomboïdes|Haltères
Oiseau machine|2,1|Reverse Pec Deck|Face au dossier, ouvrir les bras, retour lent|Deltoïde postérieur, Rhomboïdes|Machine
Oiseau à la poulie|2,1|Cable Rear Delt Fly|Poulies croisées, ouvrir les bras à hauteur d’épaule|Deltoïde postérieur, Rhomboïdes|Poulie
Pompes piquées|2,3|Pike Push-Up|Hanches hautes, tête vers le sol entre les mains|Deltoïde, Triceps|Poids du corps
Pompes en appui renversé|2,3|Handstand Push-Up|Pieds au mur, corps gainé, descente contrôlée|Deltoïde, Triceps|Poids du corps`,
'Tirage vertical (grand dorsal / biceps)': `
Traction prise neutre|1,3|Neutral Grip Pull-Up|Paumes face à face, menton au-dessus des mains|Grand dorsal, Biceps, Brachial|Poids du corps
Traction lestée|1,3|Weighted Pull-Up|Charge à la ceinture, amplitude complète|Grand dorsal, Biceps|Poids du corps
Traction assistée|1,3|Assisted Pull-Up|Élastique ou machine pour alléger, descente lente|Grand dorsal, Biceps|Élastique
Traction excentrique|1,3|Eccentric Pull-Up|Partir en haut, descendre en 4 à 6 s|Grand dorsal, Biceps|Poids du corps
Traction scapulaire|1|Scapular Pull-Up|Bras tendus, abaisser les épaules sans plier les coudes|Trapèze inférieur, Grand dorsal|Poids du corps
Tirage vertical prise serrée|1,3|Close Grip Pulldown|Poignée neutre serrée, tirer vers le haut de la poitrine|Grand dorsal, Biceps|Poulie
Tirage vertical unilatéral|1,3|Single Arm Pulldown|Un bras à la fois, coude vers la hanche|Grand dorsal, Biceps|Poulie
Montée de corde|1,3|Rope Climb|Monter à la force des bras, descente contrôlée|Grand dorsal, Biceps, Avant-bras|Poids du corps`,
'Tirage horizontal (dos / biceps)': `
Rowing Pendlay|1,3|Pendlay Row|Barre au sol à chaque répétition, tronc horizontal|Grand dorsal, Rhomboïdes, Biceps|Barre
Rowing buste appuyé|1,3|Chest Supported Row|Poitrine sur un banc incliné, tirer les coudes en arrière|Rhomboïdes, Trapèzes, Grand dorsal, Biceps|Haltères
Rowing planche|1,3|Bench Pull|Allongé sur un banc haut, tirer la barre vers le banc|Grand dorsal, Rhomboïdes, Biceps|Barre
Rowing machine|1,3|Row Machine|Poitrine calée, tirer sans élan|Grand dorsal, Rhomboïdes, Biceps|Machine
Rowing unilatéral à la poulie|1,3,4|Single Arm Cable Row|Debout ou en fente, tirer sans tourner le bassin|Grand dorsal, Biceps, Gainage|Poulie
Rowing Meadows|1,3|Meadows Row|Barre en landmine, tirer l’extrémité d’une main|Grand dorsal, Rhomboïdes, Biceps|Barre
Renegade row|1,4,3|Renegade Row|En appui de pompe sur haltères, tirer sans tourner|Grand dorsal, Gainage, Biceps|Haltères
Tirage élastique|1,3|Band Row|Élastique fixé devant, tirer les coudes en arrière|Rhomboïdes, Grand dorsal, Biceps|Élastique
Band pull-apart|2,1|Band Pull-Apart|Bras tendus devant, écarter l’élastique|Deltoïde postérieur, Rhomboïdes|Élastique`,
'Coiffe des rotateurs / prévention épaule': `
Rotation externe couché haltère|2|Side Lying External Rotation|Sur le côté, coude contre le corps, monter l’avant-bras|Infra-épineux, Petit rond|Haltères
Rotation externe à 90° d’abduction|2|External Rotation at 90|Bras à l’horizontale, tourner l’avant-bras vers le haut|Infra-épineux, Petit rond, Deltoïde postérieur|Poulie
Pompes scapulaires|1|Push-Up Plus|Bras tendus, arrondir puis serrer les omoplates|Dentelé antérieur (scapula)|Poids du corps
Élévation en Y incliné|1,2|Incline Y Raise|Poitrine sur banc incliné, bras en Y, pouces en haut|Trapèze inférieur, Deltoïde|Haltères
Iso épaule en I-Y-T|2,1|ASH Test Iso|À plat ventre, pousser la main dans le sol bras en I, Y ou T|Deltoïde, Coiffe, Trapèzes|Poids du corps`,
'Biceps / triceps': `
Curl barre EZ|3|EZ Bar Curl|Coudes fixes, montée sans élan|Biceps|Barre
Curl pupitre|3|Preacher Curl|Bras calés sur le pupitre, descente lente|Biceps, Brachial|Barre
Curl à la poulie basse|3|Cable Curl|Coudes le long du corps, tension continue|Biceps|Poulie
Curl concentré|3|Concentration Curl|Assis, coude contre la cuisse|Biceps|Haltères
Curl inversé|3|Reverse Curl|Prise pronation, poignets droits|Brachio-radial, Brachial, Biceps|Barre
Curl araignée|3|Spider Curl|Poitrine sur banc incliné, bras à la verticale|Biceps|Haltères
Extension triceps à la corde|3|Rope Pushdown|Écarter la corde en bas, coudes fixes|Triceps|Poulie
Extension triceps à la poulie au-dessus de la tête|3|Cable Overhead Extension|Dos à la poulie, coudes hauts, extension complète|Triceps (long chef)|Poulie
Kickback triceps|3|Triceps Kickback|Tronc penché, coude haut, extension complète|Triceps|Haltères
Dips sur banc|3,0|Bench Dips|Mains sur le banc, descente limitée à l’amplitude confortable|Triceps, Grand pectoral|Poids du corps
Dips lestés|0,3,2|Weighted Dips|Charge à la ceinture, descente contrôlée|Grand pectoral, Triceps, Deltoïde antérieur|Poids du corps`,
'Trapèzes / élévateurs de scapula': `
Haussements d’épaules haltères|1|Dumbbell Shrug|Monter les épaules sans rouler, tenir 1 s|Trapèze supérieur|Haltères
Flexion du cou|1|Neck Flexion|Sur le dos, rentrer le menton et lever la tête|Fléchisseurs du cou|Poids du corps
Extension du cou harnais|1|Neck Harness Extension|Charge légère, mouvement lent et contrôlé|Extenseurs du cou, Trapèze supérieur|Autre
Cou iso 4 directions|1|4-Way Neck Isometric|Résister à la main ou à l’élastique, tête immobile|Muscles du cou, Trapèze supérieur|Élastique`,
'Avant-bras / poignet / préhension': `
Suspension à la barre|3,1|Dead Hang|Bras tendus, épaules engagées, tenir|Avant-bras, Grand dorsal|Poids du corps
Marche valise|4,3|Suitcase Carry|Une charge d’un seul côté, tronc droit|Gainage latéral, Avant-bras|Kettlebell
Pronation-supination haltère|3|Pronation Supination|Avant-bras posé, tourner lentement la charge|Avant-bras (pronateurs, supinateurs)|Haltères
Flexion des doigts|3|Gripper|Serrer la pince à fond, relâcher lentement|Avant-bras (fléchisseurs des doigts)|Autre`,
'Tronc': `
Planche latérale|4|Side Plank|Appui avant-bras, bassin haut, corps aligné|Obliques, Gainage latéral|Poids du corps
Dead bug|4|Dead Bug|Sur le dos, bras et jambe opposés, lombaires au sol|Transverse, Gainage antérieur|Poids du corps
Bird dog|4,1|Bird Dog|À quatre pattes, bras et jambe opposés, bassin stable|Gainage, Érecteurs|Poids du corps
Pallof press|4|Pallof Press|Poulie de côté, tendre les bras sans tourner|Obliques, Gainage anti-rotation|Poulie
Roulette abdominale|4|Ab Wheel Rollout|Avancer sans cambrer, revenir par les abdominaux|Grand droit, Gainage antérieur|Autre
Relevé de jambes suspendu|4|Hanging Leg Raise|Suspendu, monter les jambes en enroulant le bassin|Grand droit, Psoas-iliaque|Poids du corps
Relevé de genoux suspendu|4|Hanging Knee Raise|Suspendu, monter les genoux sans balancer|Grand droit, Psoas-iliaque|Poids du corps
Crunch|4|Crunch|Décoller les omoplates, expirer en montant|Grand droit|Poids du corps
Crunch à la poulie|4|Cable Crunch|À genoux, enrouler le tronc, hanches fixes|Grand droit|Poulie
Crunch inversé|4|Reverse Crunch|Ramener les genoux et décoller le bassin|Grand droit|Poids du corps
Sit-up lesté|4|Weighted Sit-Up|Disque sur la poitrine, remonter sans élan|Grand droit, Psoas-iliaque|Autre
Russian twist|4|Russian Twist|Assis tronc incliné, tourner les épaules en contrôle|Obliques|Autre
Woodchop à la poulie|4|Cable Woodchop|Tirer en diagonale, rotation par les hanches et le tronc|Obliques|Poulie
Rotation landmine|4,2|Landmine Rotation|Barre en arc de cercle, bras tendus, tronc gainé|Obliques, Deltoïde|Barre
Hollow hold|4|Hollow Hold|Sur le dos, lombaires au sol, bras et jambes décollés|Grand droit, Gainage antérieur|Poids du corps
Mountain climbers|4|Mountain Climber|En appui de pompe, alterner les genoux|Gainage, Psoas-iliaque|Poids du corps
Stir the pot|4|Stir the Pot|Avant-bras sur swiss ball, dessiner des cercles|Gainage antérieur|Autre
Lancer rotatif medecine ball|4|Rotational Med Ball Throw|De profil au mur, lancer avec les hanches|Obliques, Gainage|Autre
Turkish get-up|4,2,7|Turkish Get-Up|Se lever bras tendu sous la charge, étape par étape|Gainage, Deltoïde, Grand fessier|Kettlebell`,
'Haltérophilie': `
Épaulé|7,5,6,1|Clean|Tirer la barre du sol et la recevoir en squat devant|Grand fessier, Quadriceps, Ischio-jambiers, Trapèzes|Barre
Épaulé debout|7,5,6,1|Power Clean|Réception haute, cuisses au-dessus de l’horizontale|Grand fessier, Quadriceps, Ischio-jambiers, Trapèzes|Barre
Épaulé suspendu|7,6,5,1|Hang Clean|Départ barre au-dessus du genou|Grand fessier, Ischio-jambiers, Quadriceps, Trapèzes|Barre
Épaulé-jeté|7,5,2,1|Clean and Jerk|Épaulé, puis jeté au-dessus de la tête|Grand fessier, Quadriceps, Deltoïde, Trapèzes|Barre
Jeté|2,5,3|Jerk|Impulsion des jambes, réception bras verrouillés|Deltoïde, Quadriceps, Triceps|Barre
Arraché|7,5,6,1|Snatch|Du sol à bout de bras en un seul temps|Grand fessier, Quadriceps, Ischio-jambiers, Trapèzes|Barre
Arraché debout|7,5,6,1|Power Snatch|Arraché avec réception haute|Grand fessier, Quadriceps, Ischio-jambiers, Trapèzes|Barre
Arraché suspendu|7,6,5,1|Hang Snatch|Départ barre au-dessus du genou|Grand fessier, Ischio-jambiers, Quadriceps, Trapèzes|Barre
Tirage d’épaulé|7,6,1,5|Clean Pull|Extension complète sans passer sous la barre|Grand fessier, Ischio-jambiers, Trapèzes, Quadriceps|Barre
Tirage mi-cuisse|7,1,5|Mid-Thigh Pull|Barre à mi-cuisse sur blocs, extension explosive|Grand fessier, Trapèzes, Quadriceps|Barre
High pull|1,2,7|High Pull|Extension de hanche, puis coudes hauts|Trapèzes, Deltoïde, Grand fessier|Barre
Thruster|5,2,7,3|Thruster|Squat devant enchaîné avec un développé|Quadriceps, Deltoïde, Grand fessier, Triceps|Barre
Arraché kettlebell|7,6,2|Kettlebell Snatch|Extension de hanche, finir bras tendu au-dessus de la tête|Grand fessier, Ischio-jambiers, Deltoïde|Kettlebell
Épaulé kettlebell|7,6,3|Kettlebell Clean|Extension de hanche, kettlebell posée sur l’avant-bras|Grand fessier, Ischio-jambiers, Biceps|Kettlebell`,
'Pliométrie / puissance explosive': `
Jump squat barre|5,7,9|Barbell Jump Squat|Charge légère, sauter le plus haut possible, réception souple|Quadriceps, Grand fessier, Mollets|Barre
Saut barre hexagonale|5,7,9|Trap Bar Jump|Au centre de la barre, sauter avec une charge légère|Quadriceps, Grand fessier, Mollets|Barre
Squat jump|5,7,9|Squat Jump|Départ arrêté en bas, sans contre-mouvement|Quadriceps, Grand fessier, Mollets|Poids du corps
Saut contre-mouvement|5,7,9|Countermovement Jump|Descente rapide, puis sauter le plus haut possible|Quadriceps, Grand fessier, Mollets|Poids du corps
Sauts de haies|9,5,7|Hurdle Hops|Enchaîner les haies, contact au sol court|Mollets, Quadriceps, Grand fessier|Autre
Foulées bondissantes|7,6,9|Bounding|Grandes foulées, temps de suspension long|Grand fessier, Ischio-jambiers, Mollets|Poids du corps
Triple saut unipodal|5,7,9|Triple Hop|Trois bonds sur la même jambe, réception tenue|Quadriceps, Grand fessier, Mollets|Poids du corps
Saut à la corde|9|Jump Rope|Petits rebonds, chevilles toniques|Mollets|Autre
Saut de patineur|7,8,5|Skater Jump|Bond latéral d’une jambe à l’autre, réception stable|Moyen fessier, Adducteurs, Quadriceps|Poids du corps
Saut genoux-poitrine|5,7,9|Tuck Jump|Sauter et monter les genoux, contact court|Quadriceps, Grand fessier, Mollets|Poids du corps
Medecine ball slam|4,1|Med Ball Slam|Bras hauts, projeter le ballon au sol|Gainage, Grand dorsal|Autre
Passe poitrine medecine ball|0,3|Med Ball Chest Pass|Lancer explosif contre un mur|Grand pectoral, Triceps|Autre
Lancer arrière medecine ball|7,6,2|Overhead Back Toss|Extension de hanche, lancer par-dessus la tête|Grand fessier, Ischio-jambiers, Deltoïde|Autre`,
'Isométrie': `
Développé couché iso|0,3,2|Isometric Bench Press|Pousser contre une barre fixe à l’angle choisi|Grand pectoral, Triceps, Deltoïde antérieur|Barre
Rowing iso|1,3|Isometric Row|Tirer contre une barre ou une sangle fixe|Grand dorsal, Rhomboïdes, Biceps|Barre
Hip thrust iso|7,6|Isometric Hip Thrust|Pousser la barre contre un appui fixe|Grand fessier, Ischio-jambiers|Barre
Extension de jambe iso|5|Isometric Leg Extension|Genou à 60–90° de flexion, pousser contre la charge fixe|Quadriceps|Machine
Soléaire iso assis|9|Seated Soleus Isometric|Genou fléchi, pousser sur l’avant-pied contre une charge fixe|Soléaire|Machine
Squat espagnol iso|5|Spanish Squat Hold|Élastique derrière les genoux, tenir à 70–90° de flexion|Quadriceps|Élastique`
};
const AJOUTS = Object.entries(PLUS).flatMap(([fam, t]) => t.trim().split('\n').map(l => { const [n, m, en, ex, mu, mat] = l.split('|'); return [n, m.split(',').map(Number), fam, en, ex, mu, '', mat]; }));
