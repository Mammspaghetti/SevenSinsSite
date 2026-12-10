# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projet

SevenSinsPlatform : site web de téléchargement + démo / explication pour un jeu Unity 2D en cours de développement (thème horreur, ambiance sobre). Ce dépôt ne contient **que la plateforme web**, pas le projet Unity.

État actuel : le scaffold Vite + React + TypeScript est encore intact — `src/App.tsx` est la page d'exemple « Get started » de Vite (logos, compteur, liens Vite/Discord). Elle est à remplacer, pas à étendre. Pas de routeur, pas de tests, pas de backend, pas de dépôt git initialisé pour l'instant.

## Commandes

```
npm run dev       # serveur Vite avec HMR
npm run build     # tsc -b && vite build (le typecheck fait partie du build)
npm run lint      # oxlint (pas ESLint)
npm run preview   # sert le build de production
```

Aucun test runner n'est configuré.

## Stack et configuration

- React 19, Vite 8 (`@vitejs/plugin-react`), TypeScript 7 (`~7.0.2`), oxlint.
- `tsconfig.json` référence `tsconfig.app.json` (code dans `src/`) et `tsconfig.node.json` (config Vite).
- `tsconfig.app.json` est strict sur : `verbatimModuleSyntax` (utiliser `import type` pour les types), `erasableSyntaxOnly` (pas d'`enum` ni de `namespace`, pas de parameter properties), `noUnusedLocals`/`noUnusedParameters` (cassent le build).
- `.oxlintrc.json` : plugins react/typescript/oxc ; `react/rules-of-hooks` en erreur, `react/only-export-components` en warning (un fichier de composant ne doit exporter que des composants).
- Les assets statiques servis à la racine (`/icons.svg`, `/favicon.svg`) vivent dans `public/` ; les assets importés dans `src/assets/`.
