# Portfolio personnel — Luca

Portfolio multipage réalisé dans le cadre du projet de mi-semestre en HTML et CSS, avec JavaScript pour les interactions.

## Pages
- `index.html` : accueil et présentation
- `pages/projets.html` : présentation de trois projets et tableau des technologies
- `pages/contact.html` : coordonnées et formulaire de contact

## Technologies
- HTML5 sémantique
- CSS3, Flexbox, Grid, responsive design et animations
- JavaScript : thème clair/sombre, menu mobile, hexagones animés et formulaire de démonstration

## Lancer le site
Ouvrir `index.html` dans un navigateur ou utiliser l'extension Live Server de VS Code.

## Personnalisation avant publication
1. Remplacer les coordonnées d'exemple dans `pages/contact.html`.
2. Dans `js/script.js`, remplacer `luca.exemple@email.com` par l'adresse de réception.
3. Ajouter ta vraie photo dans `images/` si tu souhaites l'utiliser.
4. Si tu possèdes légalement la police Glass Houses au format `.ttf` ou `.woff2`, la placer dans `fonts/` et ajouter la règle `@font-face` indiquée dans les commentaires de `style.css`.

## Git
```bash
git init
git add .
git commit -m "Initialisation du portfolio Luca"
```

Effectuer au moins 8 commits clairs pendant le développement, puis pousser le dépôt public sur GitHub.

## Déploiement Vercel
Importer le dépôt GitHub dans Vercel. Pour ce site statique, aucun framework ni commande de build n'est nécessaire. Le fichier `index.html` est à la racine.


## Mise à jour visuelle
- Arrière-plan plus dense : 105 hexagones animés générés en JavaScript.
- Mode clair bleu ciel avec halos lilas et jaune doux.
- Hexagones qui flottent et changent d'intensité lumineuse.
