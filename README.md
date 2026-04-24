# Pokemon Card Centering

Application desktop Electron pour mesurer le centrage des bordures d'une carte Pokemon a partir de deux scans:

- `Front`
- `Back`

Statut actuel: MVP en cours de construction avec Electron, React, TypeScript et Vite.

## Stack

- `Electron`
- `electron-vite`
- `React`
- `TypeScript`
- `react-konva` + `konva`
- `zustand`
- `lucide-react`
- `vitest`

## Objectif

L'utilisateur importe un scan du front et un scan du back en `PNG`, `JPG` ou `JPEG`.

Chaque scan est affiche dans son propre panneau avec:

- zoom a la molette
- deplacement de l'image
- 8 lignes de mesure deplacables
- calcul automatique des ratios
- resultat vert si valide
- resultat rouge si hors limite

Ratios appliques:

- Front: valide si le plus grand cote ne depasse pas `60%`
- Back: valide si le plus grand cote ne depasse pas `75%`

## Commandes

```bash
npm run dev
npm run build
npm run test
```

Sur Windows, si `npm` est bloque par la policy PowerShell, utiliser:

```bash
npm.cmd run dev
npm.cmd run build
npm.cmd run test
```

## Structure

```txt
src/
  main/       Process Electron principal
  preload/    API securisee exposee au renderer
  renderer/   Application React
```

## Precision

La precision depend surtout du scan fourni.

Recommandations:

- scan a plat
- `PNG` si possible
- `JPEG` accepte si compression faible
- carte bien droite
- image nette
- idealement `600 dpi` ou plus

## Docs

- [Choix techniques](./docs/stack-options.md)
- [UX et logique de mesure](./docs/ui-and-measurement.md)
