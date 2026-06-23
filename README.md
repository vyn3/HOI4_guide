# HOI4 — Guide Stratégique

Site web local (HTML/CSS/JS, sans dépendance, hors-ligne) regroupant des guides
pour **Hearts of Iron IV**, à jour pour le **patch 1.19 « Thunder at our Gates »**
(juin 2026), **tous DLC**.

Deux modes accessibles via le **sélecteur sur l'accueil** :
- **Vanilla** (jeu de base, sans mod)
- **Road to 56** (le mod overhaul « vanilla+ »)

## Lancer le site

Double-clique simplement sur **`index.html`** → il s'ouvre dans ton navigateur.
Tout fonctionne en local, sans serveur ni connexion internet.

> Astuce : tu peux le garder ouvert dans un onglet pendant que tu joues (Alt+Tab).

## Ce qu'il contient

- **Accueil** (`index.html`) : sélecteur de mode (Vanilla / Road to 56), puis la
  grille des 7 pays majeurs + accès aux guides généraux du mode choisi.
- **7 pages pays Vanilla** (`pays/`) et **7 pages pays Road to 56** (`pays-r56/`) :
  Allemagne, URSS, USA, Royaume-Uni, Japon, Italie, France.
  Chaque page = vue d'ensemble, forces/faiblesses, situation de départ, ordre des
  focus, priorités de recherche, ordre de construction, templates recommandés,
  doctrines, stratégie de guerre, conseils & pièges.
- **Voies idéologiques (Vanilla ET Road to 56)** : chaque page pays propose un
  **sélecteur de voie** groupé par idéologie (démocratique / communiste / fasciste /
  non-aligné), avec un guide dédié par voie (historique + voies alt-history :
  monarchiste, communiste, fasciste, etc.) et des fondamentaux militaires communs.
  Les voies Vanilla reflètent les arbres réels du patch 1.19 + tous DLC
  (Götterdämmerung, No Step Back, Man the Guns, By Blood Alone, La Résistance) ;
  les voies RT56 reflètent l'alt-history étendue du mod.
- **Guides généraux** (`general/`) : Templates & Combat Width, Construction &
  Économie, Priorités de recherche, Doctrines, **Guide de la marine** (communs aux
  deux modes), + Mécaniques & nouveautés 1.19 (vanilla) et Spécificités Road to 56 (mod).
- **Outils interactifs** (`outils/`) : builder de template (stats recalculées en
  direct), calculateur de combat width, planificateur de construction.
- **Recherche globale** : barre dans l'en-tête (sur toutes les pages), insensible
  aux accents, qui indexe pays, voies, guides et outils.

## Structure des fichiers

```
HOI4/
├── index.html            ← accueil + sélecteur de mode
├── pays/                 ← pages pays VANILLA (coquilles légères)
│   ├── allemagne.html  urss.html  usa.html  royaume-uni.html
│   └── japon.html  italie.html  france.html
├── pays-r56/             ← pages pays ROAD TO 56 (mêmes 7 pays)
│   └── allemagne.html  …  france.html
├── general/              ← guides généraux
│   ├── templates.html  construction.html  recherche.html  doctrines.html
│   ├── marine.html       ← guide de la marine détaillé
│   ├── mecaniques.html   ← nouveautés patch 1.19 (vanilla)
│   └── r56.html          ← spécificités du mod Road to 56
├── outils/               ← outils interactifs (builder, combat width, construction)
│   └── index.html
└── assets/
    ├── data.js           ← contenu + données outils (countries, countriesR56,
    │                        vanillaPaths, r56Paths, general, toolData)
    ├── render.js         ← moteur : pages, voies, outils, recherche globale
    └── style.css         ← thème visuel
```

**Le contenu vit dans `assets/data.js`.** Les guides Vanilla sont dans `countries`,
ceux de Road to 56 dans `countriesR56`, les guides généraux dans `general`. Pour
corriger une info ou enrichir un guide, on édite ce seul fichier — pas le HTML.

## Étendre (prochaines étapes possibles)

- **Ajouter un pays** : ajouter une entrée dans `data.js` (objet `countries`),
  l'ajouter au tableau `order`, et créer un fichier `pays/<nom>.html` (copier une
  coquille existante en changeant `renderCountry("<clé>")`).
- **Ajouter un guide général** : entrée dans `data.js` (objet `general`) + un
  fichier dans `general/`.
- Idées futures : nations mineures, builds alt-history, designs de navires
  détaillés, calculateur de templates, mode multijoueur.

## Source des données

Recherche basée sur le wiki officiel Paradox, les guides communautaires Steam et
les forums Paradox, recoupés et adaptés à la méta du patch 1.19. À réviser après
chaque gros patch (les templates et focus peuvent changer).
