# PathCraft – Portfolio d'Aurore Skowronski

Portfolio personnel réalisé dans le cadre du projet **PathCraft** (module C2W-CBI1, ETNA). C'est un site statique de trois pages, responsive (ordinateur, tablette, mobile), qui présente mon parcours d'étudiante en administration systèmes et réseaux et mes projets publiés sur GitHub.

## Pages

| Page | Fichier | Contenu |
|------|---------|---------|
| Accueil | `index.html` | Présentation, accès rapide vers « À propos » et « Portfolio », formulaire de contact |
| À propos | `apropos.html` | Bio, photo, liens GitHub / LinkedIn, compétences sous forme de badges, CV en PDF (affichage et téléchargement) |
| Portfolio | `portfolio.html` | Cartes de projets, fenêtres « En savoir plus », galerie d'images (carrousel) |

## Fonctionnalités

- **Navigation** commune aux trois pages, avec menu burger sur mobile.
- **Cartes de projets** (compose-ton-vote, quizify, breakout-pygame, automatisation-environnement, exercices Bash et Python) avec capture d'écran, tags et bouton « En savoir plus ».
- **Popups « En savoir plus »** : description détaillée du projet (README), lien « Voir sur GitHub ». Elles défilent si le contenu est long, se ferment avec la croix, un clic à côté ou la touche Échap.
- **Carrousel** d'images avec flèches et points de navigation.
- **Formulaire de contact** (nom, email, message) : le message de confirmation est simulé, rien n'est réellement envoyé.
- **CV PDF** intégré dans la page « À propos », avec bouton de téléchargement.
- **Thème violet** minimaliste, polices Inter et Source Serif 4 (Google Fonts).

## Structure du dépôt

```
.
├── index.html        # Page d'accueil
├── apropos.html      # Page « À propos »
├── portfolio.html    # Page « Portfolio »
├── style.css         # Styles communs aux trois pages (thème, grille, cartes, popups, responsive)
├── script.js         # Menu mobile, carrousel, popups, formulaire
├── ressource/
│   ├── photo proc.jpg, photo pro.jpg      # Photos
│   ├── Aurore Skowronski.pdf              # CV
│   └── screen/                            # Captures d'écran des projets
├── C2W-CBI1 - pathcraft.html              # Sujet du projet
└── AdobeColor-Mon thème de couleurs(1).jpeg  # Palette de couleurs
```

## Lancer le site en local

Aucune installation n'est nécessaire.

1. Récupérer le dépôt : `git clone <url-du-dépôt>`
2. Ouvrir `index.html` dans un navigateur (double-clic, ou « Ouvrir avec » le navigateur).

Option : lancer un petit serveur local depuis le dossier du projet, puis aller sur <http://localhost:8000> :

```bash
python3 -m http.server 8000
```

> Une connexion internet est utile pour charger les polices Google Fonts. Sans connexion, le site s'affiche avec des polices de secours.

## Technologies

- HTML5
- CSS3 (variables CSS, Grid, Flexbox, media queries pour le responsive)
- JavaScript (sans framework ni bibliothèque)

## Auteure

**Aurore Skowronski** – étudiante en administration systèmes et réseaux à l'ETNA

- GitHub : <https://github.com/auroreskowronski-rgb>
- LinkedIn : <https://www.linkedin.com/in/aurore-skowronski-388665415/>
