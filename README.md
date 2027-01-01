# Planner Force

Planner de musculation en 3D : séances, charges, repas, eau, sommeil et semaine.
Adresse : https://pierreyvesmk-ops.github.io/planner-force/

Aucune étape de compilation. Ce qui est saisi reste sur le téléphone (`localStorage`, clé `planner-force-1`).

## Fichiers

- `index.html`, `style.css` : la page
- `app.js` : les écrans et les calculs
- `donnees.js` : objectifs, séances, cycle, aliments (contenu à modifier ici)
- `exercices.js` : la liste des exercices
- `corps.js`, `corps.bin` : la scène 3D et le maillage du corps
- `three.module.min.js`, `three.core.min.js` : Three.js
- `manifest.webmanifest`, `icone-*.png`, `sw.js` : installation et usage hors ligne
- `qr.svg`, `apercu.png` : partage de l'appli

À chaque mise à jour, augmenter `VERSION` dans `sw.js`.

## Crédits

- Idée, interface et scène 3D d'origine : GYM27, the gym planner, par @jafari.ai. Aucune licence n'accompagnait le fichier d'origine.
- Corps 3D : BodyParts3D, © The Database Center for Life Science, CC BY 4.0
- Three.js : licence MIT
- Contenu : cours EORM (Évaluation et Optimisation du Renforcement Musculaire)
