# TP - Mon CV en Ligne

## Objectif

Créer un site web personnel présentant votre CV en ligne avec des interactions dynamiques gérées par JavaScript. Le site doit être responsive et inclure un menu burger, une galerie de projets, et diverses animations CSS déclenchées par JavaScript.

## Structure du projet

Organisez votre projet de la manière suivante :

```
TPMONCVENLIGNE/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Contenu HTML requis

Votre fichier `index.html` doit contenir les sections suivantes :

1. **En-tête (Header)**
   - Nom et prénom
   - Titre professionnel (ex: "Développeur Web", "Designer", etc.)
   - Menu de navigation avec un bouton burger

2. **Section À propos**
   - Photo de profil
   - Description personnelle et professionnelle
   - Informations de contact

3. **Section Compétences**
   - Liste de vos compétences techniques et professionnelles
   - Présentation visuelle des compétences

4. **Section Expériences professionnelles**
   - Liste chronologique de vos expériences
   - Dates, postes occupés, entreprises

5. **Section Formation**
   - Parcours académique
   - Diplômes obtenus

6. **Section Galerie de projets**
   - Grille d'images représentant vos projets
   - Chaque projet doit avoir une image, un titre, et une description

7. **Pied de page (Footer)**
   - Liens vers vos réseaux sociaux ou portfolio
   - Copyright

## Fonctionnalités JavaScript à implémenter

### 1. Menu Burger

Le menu burger doit permettre de :
- Afficher/masquer le menu de navigation sur mobile et tablette
- Basculer entre l'icône hamburger et l'icône croix lors de l'ouverture/fermeture
- Fermer automatiquement le menu lors du clic sur un lien de navigation
- Ajouter/supprimer une classe CSS pour l'animation (ex: `menu-open`)

**Contraintes techniques :**
- Utiliser `addEventListener` pour gérer les événements
- Manipuler les classes CSS avec `classList.add()`, `classList.remove()`, ou `classList.toggle()`
- Le code doit être dans le fichier `js/script.js`

### 2. Galerie de projets

La galerie doit permettre de :
- Afficher une grille de projets au chargement de la page
- Ouvrir une modal ou une vue agrandie lors du clic sur une image de projet
- Naviguer entre les projets dans la modal (précédent/suivant)
- Fermer la modal avec un bouton de fermeture ou en cliquant en dehors
- Afficher le titre et la description du projet dans la modal

**Contraintes techniques :**
- Créer dynamiquement les éléments de la modal avec JavaScript
- Gérer les événements de clic pour l'ouverture et la fermeture
- Implémenter la navigation entre projets avec des boutons précédent/suivant
- Utiliser des tableaux ou objets pour stocker les données des projets

### 3. Interactions et animations

Implémenter les interactions suivantes :

- **Scroll smooth** (optionnel) : Navigation fluide vers les sections lors du clic sur les liens du menu
- **Apparition au scroll** (optionnel) : Les sections apparaissent progressivement lors du défilement de la page (effet fade-in)
- **Barre de progression des compétences** (optionnel) : Animation des barres de progression au scroll vers la section compétences
- **Bouton retour en haut** (optionnel) : Afficher un bouton "retour en haut" qui apparaît après un certain scroll et permet de remonter en haut de la page

**Contraintes techniques (pour les fonctionnalités optionnelles liées au scroll) :**
- Utiliser `window.scrollTo()` pour le scroll smooth (optionnel)
- Ajouter/supprimer des classes CSS pour déclencher les animations
- Gérer l'événement `scroll` pour afficher/masquer le bouton retour en haut (optionnel)
- Détecter le scroll vers les sections pour déclencher les animations (optionnel) :
  - **Option recommandée** : Utiliser `IntersectionObserver` (voir note technique ci-dessous)
  - **Option alternative** : Utiliser l'événement `scroll` avec `getBoundingClientRect()`

## Styles CSS requis

### Organisation

Tous les styles doivent être dans le fichier `css/style.css`.

### Responsive Design

- Le site doit être responsive (mobile, tablette, desktop)
- Utiliser les media queries pour adapter la mise en page
- Le menu burger doit être visible uniquement sur mobile et tablette
- Le menu horizontal doit être visible sur desktop

### Animations et transitions

Implémenter les animations CSS suivantes qui seront déclenchées par JavaScript :

1. **Animation du menu burger**
   - Transition pour l'ouverture/fermeture du menu
   - Animation de transformation des lignes du burger en croix
   - Slide-in du menu depuis le côté (mobile)

2. **Animation des sections au scroll** (optionnel)
   - Fade-in avec translation légère depuis le bas
   - Durée de transition : 0.6s à 1s

3. **Animation des barres de compétences** (optionnel)
   - Animation de remplissage de gauche à droite
   - Utiliser `transform: scaleX()` ou `width` avec transition

4. **Animation de la galerie**
   - Overlay visible sur les images de projet
   - Animation d'ouverture de la modal (scale + fade)

5. **Animation du bouton retour en haut** (optionnel)
   - Apparition/disparition avec fade
   - Hover avec légère transformation

### Thème et design

- Choisir une palette de couleurs cohérente et professionnelle
- Utiliser des polices lisibles (Google Fonts recommandé)
- Espacement cohérent entre les sections
- Design moderne et épuré adapté à un CV professionnel

## Contraintes techniques

1. **Séparation des préoccupations**
   - HTML : structure uniquement
   - CSS : présentation uniquement
   - JavaScript : comportement et interactions uniquement

2. **Code JavaScript**
   - Utiliser des fonctions nommées et bien structurées
   - Commenter le code pour expliquer les fonctionnalités complexes
   - Éviter le code dupliqué (utiliser des fonctions réutilisables)
   - Gérer les erreurs potentielles (vérifier l'existence des éléments avant manipulation)

3. **Performance**
   - Optimiser les animations pour éviter les ralentissements
   - Utiliser `requestAnimationFrame` si nécessaire pour les animations fluides (optionnel)
   - Éviter les requêtes répétées au DOM (stocker les éléments dans des variables)

4. **Accessibilité**
   - Utiliser les balises sémantiques HTML5
   - Ajouter les attributs `alt` aux images
   - Gérer la navigation au clavier pour le menu burger


## Ressources utiles

- Documentation MDN pour JavaScript, HTML et CSS
- Documentation sur les animations CSS
- Documentation sur les événements JavaScript
- Documentation MDN sur IntersectionObserver : https://developer.mozilla.org/fr/docs/Web/API/IntersectionObserver