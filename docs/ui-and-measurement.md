# UX et logique de mesure

## Interface

L'app utilise une vue principale en deux panneaux:

- gauche: `Front`
- droite: `Back`

Chaque panneau contient:

- import d'image
- canvas interactif
- bouton fit image
- bouton reset guides
- panneau de resultats

## Guides

Chaque image a 8 lignes:

- 2 verticales a gauche
- 2 verticales a droite
- 2 horizontales en haut
- 2 horizontales en bas

Les lignes externes representent le bord exterieur de la carte. Les lignes internes representent le debut de la zone imprimee visible.

## Calcul

Mesures:

- `left = abs(leftInner - leftOuter)`
- `right = abs(rightOuter - rightInner)`
- `top = abs(topInner - topOuter)`
- `bottom = abs(bottomOuter - bottomInner)`

Ratios:

- horizontal = `left / (left + right)` et `right / (left + right)`
- vertical = `top / (top + bottom)` et `bottom / (top + bottom)`

Validation:

- `Front`: OK si le plus grand cote horizontal et vertical ne depasse pas `60%`
- `Back`: OK si le plus grand cote horizontal et vertical ne depasse pas `75%`

## Parcours utilisateur

1. importer le scan front
2. importer le scan back
3. ajuster les lignes
4. lire les ratios et le statut
5. reset les guides si besoin

## Limites connues

La precision depend du scan. Un scan flou, tourne, compresse ou avec perspective produira des mesures moins fiables.
