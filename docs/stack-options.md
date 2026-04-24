# Choix techniques

## Stack retenue

`Electron + React + TypeScript + Vite`

Pourquoi:

- `Electron` est simple a comprendre pour une app desktop basee sur des technos web.
- `React` est adapte a une UI interactive avec deux panneaux, controles et etat dynamique.
- `TypeScript` securise les calculs de mesures et ratios.
- `Vite` donne un environnement de dev rapide.
- `react-konva` gere bien l'image, le zoom, le pan et les lignes sur canvas.

## Bibliotheques

- `electron-vite`: dev server et build Electron/Vite.
- `react-konva` + `konva`: affichage image et guides de mesure.
- `zustand`: etat de l'app, scans, lignes et zoom.
- `lucide-react`: icones des boutons.
- `vitest`: tests unitaires des calculs.

## Hors scope MVP

- Pas de backend Express.
- Pas d'auto-detection OpenCV.
- Pas encore d'export PDF ou rapport.
- Pas encore de sauvegarde de session.

## Evolution possible

- snap magnetique sur les bords
- detection automatique des contours
- export d'un rapport de mesure
- sauvegarde locale des sessions
- packaging avec installateur Windows
