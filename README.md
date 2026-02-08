# De la tête aux pieds (TAP) — delatap.fr

Page web statique de l’association **De la tête aux pieds (TAP)** pour présenter le **1er Baptême São Salvador Capoeira Lyon** (28–29 mars 2026) et rediriger vers les inscriptions HelloAsso.

## Stack

- **Vite** — build et dev server
- **Tailwind CSS v4** — styles

## Commandes

```bash
npm install
npm run dev    # serveur de dev avec rechargement à chaud → http://localhost:5173
npm run build  # sortie dans dist/
npm run preview
```

### Voir les modifs en temps réel

Lance **`npm run dev`** et ouvre **http://localhost:5173** dans le navigateur. Vite recharge la page automatiquement à chaque modification (HTML, CSS, JS). Le navigateur s’ouvre tout seul au démarrage si tu l’as activé dans la config.

- **En dev** : `npm run dev` → http://localhost:5173 (live reload).
- **Comme en prod (Herd)** : `npm run build` puis consulter http://delatap.test (contenu de `dist/`).

## Laravel Herd (delatap.test)

Herd doit servir le **dossier buildé** `dist/`, pas la racine du projet. Procédure :

1. Désactiver le lien actuel (depuis la racine du projet) :
   ```bash
   cd /Users/mchev/Sites/delatap
   herd unlink delatap
   ```

2. Lancer un build à jour :
   ```bash
   npm run build
   ```

3. Lier le dossier `dist` au domaine `delatap.test` :
   ```bash
   cd dist
   herd link delatap
   cd ..
   ```

Après ça, **http://delatap.test** affichera le site. À chaque modification, refaire `npm run build` (depuis la racine du projet) pour mettre à jour le contenu servi par Herd.

## Déploiement

Après `npm run build`, déployer le contenu du dossier `dist/` sur le serveur ou l’hébergeur (Netlify, Vercel, hébergement statique, etc.) en pointant le domaine **delatap.fr** vers ce site.
