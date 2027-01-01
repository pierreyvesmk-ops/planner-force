# Planner Force

Planification et suivi de la musculation, avec un corps 3D : agenda, exercices, réglages (séries, reps, charge, tempo, repos, RIR), 1RM, cycle, geste animé de chaque exercice et suivi de plusieurs athlètes.
Adresse : https://pierreyvesmk-ops.github.io/planner-force/

Aucune étape de compilation. Ce qui est saisi reste sur le téléphone (`localStorage`) : `planner-force-1` pour soi, `planner-force-1-…` pour chaque athlète, `planner-force-commun` pour la liste d'athlètes, les modèles et les exercices créés, `planner-force-athlete` pour le mode athlète.

## Fichiers

- `index.html`, `style.css` : la page
- `app.js` : les écrans et les calculs
- `donnees.js` : objectifs, séances, cycle, filtres (contenu à modifier ici)
- `exercices.js` : les 90 exercices du guide de renforcement
- `exercices-plus.js` : les exercices ajoutés
- `corps.js`, `corps.bin` : la scène 3D et le maillage du corps
- `muscles.js`, `muscles.bin` : les 77 muscles (noms, contours, muscles profonds), tirés de BodyParts3D
- `tendons.js` : tendons et décision selon la douleur, d’après le cours « Tendinopathies du membre inférieur » ; épaule et coude : mêmes règles, repères hors du cours
- `programmes.js` : programmes par sport et par poste, placement autour des matchs, échauffement
- `graphes.js` : courbes et barres de la page Progrès
- `avantbras.bin` : relief des muscles de l'avant-bras, tiré de BodyParts3D
- `mouvement.js` : articulation du corps (os, appuis, matériel), `gestes.js` : le geste et les consignes de chaque exercice
- `enligne.js`, `config.js` : code des athlètes et rendus de séance par une base Firebase. Sans identifiants dans `config.js`, cette partie est coupée
- `three.module.min.js`, `three.core.min.js` : Three.js
- `manifest.webmanifest`, `icone-*.png`, `sw.js` : installation et usage hors ligne
- `qr.svg`, `apercu.png` : partage de l'appli

À chaque mise à jour, augmenter `VERSION` dans `sw.js`.

## Crédits

- Idée, interface et scène 3D d'origine : GYM27, the gym planner, par @jafari.ai. Aucune licence n'accompagnait le fichier d'origine.
- Corps 3D : BodyParts3D, © The Database Center for Life Science, CC BY 4.0
- Three.js : licence MIT
- Contenu : cours EORM (Évaluation et Optimisation du Renforcement Musculaire)
