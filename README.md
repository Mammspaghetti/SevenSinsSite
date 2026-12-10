# Seven Sins — Link

https://mammspaghetti.github.io/SevenSinsSite/

# Seven Sins — Plateforme

Site vitrine (téléchargement + démo / explication) du jeu Unity 2D d'horreur *Seven Sins*, construit avec Vite, React et TypeScript.

## Développement local

```bash
npm install
npm run dev       # serveur local avec rechargement à chaud
npm run lint      # oxlint
```

## Build

```bash
npm run build     # typecheck (tsc -b) puis build Vite → dossier dist/
npm run preview   # sert le build de production en local
```

Le site est construit avec `base: './'` (voir [vite.config.ts](vite.config.ts)) : il fonctionne sous n'importe quel sous-chemin, par exemple `https://<utilisateur>.github.io/<depot>/`.

## Déploiement sur GitHub Pages

Le déploiement est automatique via [.github/workflows/deploy.yml](.github/workflows/deploy.yml) : à chaque push sur `main`, GitHub installe les dépendances, lance le lint, construit le site et le publie.

### Première mise en place

1. Créer un dépôt sur GitHub, puis y pousser le projet :
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<utilisateur>/<depot>.git
   git push -u origin main
   ```
2. Sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
3. Le workflow se lance au push ; l'URL du site apparaît dans l'onglet **Actions** (et dans Settings → Pages), au format `https://<utilisateur>.github.io/<depot>/`.

### Mises à jour

Il suffit de pousser sur `main` :

```bash
git add .
git commit -m "Description du changement"
git push
```

Le workflow peut aussi être relancé à la main depuis l'onglet **Actions → Deploy to GitHub Pages → Run workflow**.

> GitHub Pages est gratuit pour les dépôts publics ; un dépôt privé demande un plan payant.

## Lien de téléchargement

Le bouton « Télécharger » de l'accueil est désactivé tant que le jeu est en développement. Pour l'activer, remplacer le `href="#"` et retirer `aria-disabled`/`onClick` dans [src/App.tsx](src/App.tsx).
